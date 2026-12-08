import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_322 = buildWeekLessons({
  weekNumber: 322,
  level: 'Level B2→C1',
  weekTitleVi: 'Khám phá không gian & Kinh tế vũ trụ hiện đại',
  weekTitleEn: 'Space Exploration & Modern Space Economy',
  days: [
    {
      dayNumber: 1,
      slug: 'reusable-launch-economics',
      title: {
        vi: 'Từ độc quyền nhà nước đến kinh tế phóng tên lửa tái sử dụng',
        en: 'From State Monopolies to Reusable Launch Economics',
      },
      subtitle: {
        vi: 'payload, reusability, launch cadence, commercialize',
        en: 'Explain how falling launch costs reshaped orbital access',
      },
      goal: {
        vi: 'Phân tích cách công nghệ tên lửa tái sử dụng làm giảm chi phí đưa tải trọng lên quỹ đạo và mở đường cho thương mại hóa vũ trụ.',
        en: 'Analyze how reusable boosters lowered payload costs and catalyzed commercial spaceflight.',
      },
      intro: {
        vi: 'Trong suốt nhiều thập kỷ, việc đưa vệ tinh lên quỹ đạo chỉ nằm trong tay các cơ quan không gian quốc gia với chi phí khổng lồ. Tuần 322 mở đầu bằng cách diễn đạt chuẩn C1 về kinh tế phóng tàu vũ trụ (launch economics) và vai trò của khả năng tái sử dụng.',
        en: 'For decades, orbital access belonged solely to state agencies operating expendable rockets. Week 322 opens with C1 vocabulary for explaining reusable launch economics and private-sector entry.',
      },
      vocab: [
        {
          en: 'payload',
          ipa: '/ˈpeɪ.loʊd/',
          vi: 'tải trọng hữu ích (vệ tinh, thiết bị hoặc hàng hóa tên lửa mang theo)',
          example: 'Lowering the cost per kilogram of payload unlocked entirely new orbital business models.',
          exampleVi: 'Việc giảm chi phí trên mỗi kilôgam tải trọng đã mở ra những mô hình kinh doanh quỹ đạo hoàn toàn mới.',
        },
        {
          en: 'reusability',
          ipa: '/ˌriː.juː.zəˈbɪl.ə.t̬i/',
          vi: 'khả năng tái sử dụng',
          example: 'Booster reusability turned rockets from single-use hardware into repeatable transport assets.',
          exampleVi: 'Khả năng tái sử dụng tầng đẩy đã biến tên lửa từ thiết bị dùng một lần thành phương tiện vận tải lặp lại.',
        },
        {
          en: 'launch cadence',
          ipa: '/lɔːntʃ ˈkeɪ.dəns/',
          vi: 'tần suất / nhịp độ phóng tên lửa',
          example: 'A high launch cadence allows operators to replenish satellite networks within weeks rather than years.',
          exampleVi: 'Nhịp độ phóng cao cho phép các nhà vận hành bổ sung mạng vệ tinh trong vài tuần thay vì nhiều năm.',
        },
        {
          en: 'commercialize',
          ipa: '/kəˈmɝː.ʃə.laɪz/',
          vi: 'thương mại hóa',
          example: 'Public agencies increasingly contract private firms to commercialize routine cargo delivery.',
          exampleVi: 'Các cơ quan công ngày càng ký hợp đồng với doanh nghiệp tư nhân để thương mại hóa việc vận chuyển hàng hóa định kỳ.',
        },
      ],
      patterns: [
        {
          en: 'Whereas [expendable rockets] treated hardware as [sunk cost], [reusability] drove down [payload] expenses and accelerated [launch cadence].',
          vi: 'Trong khi [tên lửa dùng một lần] coi phần cứng là [chi phí chìm], [khả năng tái sử dụng] đã kéo giảm chi phí [tải trọng] và đẩy nhanh [nhịp độ phóng].',
        },
        {
          en: 'Once [orbital access] was [commercialized], smaller startups could finally [justify] building dedicated missions.',
          vi: 'Một khi [quyền tiếp cận quỹ đạo] được [thương mại hóa], các công ty khởi nghiệp nhỏ cuối cùng đã có thể [biện minh về mặt chi phí] cho các sứ mệnh chuyên biệt.',
        },
      ],
      pronunciation: [
        {
          sound: 'reusability /ˌriː.juː.zəˈbɪl.ə.t̬i/ · commercialize /kəˈmɝː.ʃə.laɪz/',
          ipa: '/ˌriː.juː.zəˈbɪl.ə.t̬i · kəˈmɝː.ʃə.laɪz/',
          tip: {
            vi: 'Nhấn âm BIL trong "reusability" và âm MER (/mɝː/) trong "commercialize".',
            en: 'Place primary stress on BIL in "reusability" and MER in "commercialize".',
          },
          example: 'reusability · commercialize · payload · launch cadence',
        },
      ],
      audioLines: [
        'For half a century, launching a satellite meant discarding an entire rocket into the ocean.',
        'Booster reusability upended that equation by slashing the marginal cost per kilogram of payload.',
        'With a weekly launch cadence, private providers began to commercialize routine orbital transport.',
        'As a result, space shifted from a prestige race into an investable infrastructure sector.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng lời của bạn tại sao khả năng tái sử dụng làm thay đổi kinh tế vũ trụ.',
          en: 'Listen to the 4 lines and explain in your own words why reusability transformed space economics.',
        },
        {
          vi: 'Thu âm câu mẫu mục tiêu với nhịp điệu rành mạch ở tốc độ tự nhiên.',
          en: 'Record the target prompt clearly at a natural C1 speaking pace.',
        },
      ],
      voicePromptEn: 'Booster reusability lowered payload costs and accelerated launch cadence enough to commercialize orbital transport.',
      voicePromptVi: 'Khả năng tái sử dụng tầng đẩy đã hạ chi phí tải trọng và tăng nhịp độ phóng đủ để thương mại hóa vận tải quỹ đạo.',
      nextDayTeaser: {
        vi: 'Ngày 2: Quỹ đạo tầm thấp (LEO), chùm vệ tinh & bài kiểm tra nghe hiểu!',
        en: 'Day 2: Low Earth Orbit, satellite constellations & listening comprehension!',
      },
    },
    {
      dayNumber: 2,
      slug: 'low-earth-orbit-satellite-constellations',
      title: {
        vi: 'Quỹ đạo tầm thấp (LEO) & Chùm vệ tinh kết nối toàn cầu',
        en: 'Low Earth Orbit & Satellite Constellations',
      },
      subtitle: {
        vi: 'constellation, latency, orbital congestion, broadband',
        en: 'Evaluate the promise and trade-offs of mega-constellations',
      },
      goal: {
        vi: 'Nghe hiểu phân tích chuyên sâu về ưu điểm độ trễ thấp và thách thức tắc nghẽn quỹ đạo của các chùm vệ tinh LEO.',
        en: 'Follow expert analysis on low-latency broadband benefits versus orbital congestion risks.',
      },
      intro: {
        vi: 'Các chùm vệ tinh ở quỹ đạo Trái Đất tầm thấp (LEO) hứa hẹn phủ sóng internet băng thông rộng tới những vùng xa xôi nhất. Tuy nhiên, hàng nghìn vệ tinh đồng nghĩa với nguy cơ tắc nghẽn quỹ đạo và cản trở thiên văn học. Hôm nay bạn luyện nghe phân tích đa chiều này.',
        en: 'Mega-constellations in Low Earth Orbit promise global broadband with minimal latency, yet they crowd shared skies and complicate astronomy. Today you train C1 listening on these competing trade-offs.',
      },
      vocab: [
        {
          en: 'constellation',
          ipa: '/ˌkɑːn.stəˈleɪ.ʃən/',
          vi: 'chùm vệ tinh phối hợp hoạt động trên quỹ đạo',
          example: 'A synchronized satellite constellation provides continuous coverage across remote maritime routes.',
          exampleVi: 'Một chùm vệ tinh đồng bộ mang lại vùng phủ sóng liên tục trên các tuyến hàng hải xa xôi.',
        },
        {
          en: 'latency',
          ipa: '/ˈleɪ.tən.si/',
          vi: 'độ trễ truyền tín hiệu',
          example: 'Orbiting closer to Earth cuts signal latency to a fraction of traditional geostationary links.',
          exampleVi: 'Bay ở quỹ đạo gần Trái Đất hơn giúp cắt giảm độ trễ tín hiệu xuống chỉ còn một phần nhỏ so với vệ tinh địa tĩnh truyền thống.',
        },
        {
          en: 'orbital congestion',
          ipa: '/ˈɔːr.bɪ.t̬əl kənˈdʒes.tʃən/',
          vi: 'sự tắc nghẽn trên quỹ đạo',
          example: 'Unchecked deployment raises orbital congestion and forces operators into frequent collision-avoidance maneuvers.',
          exampleVi: 'Việc triển khai thiếu kiểm soát làm tăng tắc nghẽn quỹ đạo và buộc các nhà vận hành phải thường xuyên điều chỉnh tránh va chạm.',
        },
        {
          en: 'broadband',
          ipa: '/ˈbrɔːd.bænd/',
          vi: 'băng thông rộng',
          example: 'Rural clinics rely on satellite broadband when laying fiber-optic cable proves economically unviable.',
          exampleVi: 'Các phòng khám vùng sâu phụ thuộc vào băng thông rộng vệ tinh khi việc kéo cáp quang không khả thi về kinh tế.',
        },
      ],
      patterns: [
        {
          en: 'While [LEO constellations] dramatically reduce [latency] for rural [broadband], they simultaneously intensify [orbital congestion].',
          vi: 'Mặc dù [các chùm vệ tinh LEO] giảm mạnh [độ trễ] cho [băng thông rộng] nông thôn, chúng đồng thời làm gia tăng [tắc nghẽn quỹ đạo].',
        },
      ],
      pronunciation: [
        {
          sound: 'constellation /ˌkɑːn.stəˈleɪ.ʃən/ · latency /ˈleɪ.tən.si/',
          ipa: '/ˌkɑːn.stəˈleɪ.ʃən · ˈleɪ.tən.si/',
          tip: {
            vi: 'Nhấn âm LAY trong "constellation" và LAY trong "latency"; tránh đọc nhầm thành "lat-ency".',
            en: 'Stress LAY in both "constellation" and "latency", keeping the /eɪ/ vowel long and clear.',
          },
          example: 'constellation · latency · orbital congestion',
        },
      ],
      audioLines: [
        'Traditional geostationary satellites sit thirty-six thousand kilometers up, creating noticeable signal latency.',
        'By flying hundreds of kilometers above Earth, a modern LEO constellation delivers near-fiber broadband speeds.',
        'Yet packing tens of thousands of spacecraft into narrow altitude shells worsens orbital congestion.',
        'Regulators must balance universal connectivity against astronomers’ warnings about light pollution and collision risk.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn trích và hoàn thành bài kiểm tra nghe hiểu 3 câu hỏi.',
          en: 'Listen to the excerpts and complete the 3-item comprehension check.',
        },
        {
          vi: 'Nói lại sự đánh đổi giữa độ trễ thấp và tắc nghẽn quỹ đạo trong 2 câu.',
          en: 'Summarize the trade-off between low latency and orbital congestion in 2 sentences.',
        },
      ],
      voicePromptEn: 'Although a low-Earth-orbit constellation slashes broadband latency, rapid deployment heightens orbital congestion.',
      voicePromptVi: 'Dù chùm vệ tinh quỹ đạo tầm thấp giảm mạnh độ trễ băng thông rộng, việc triển khai ồ ạt lại làm tăng tắc nghẽn quỹ đạo.',
      nextDayTeaser: {
        vi: 'Ngày 3: Rác vũ trụ, hiệu ứng Kessler & trách nhiệm pháp lý!',
        en: 'Day 3: Space debris, Kessler syndrome & orbital liability!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn phân tích ngắn và chọn đáp án phản ánh chính xác nhất lập luận của diễn giả.',
          en: 'Listen to each short briefing and select the option that accurately captures the speaker’s point.',
        },
        items: [
          {
            id: 'w322d2-q1',
            audioText: 'Because LEO satellites orbit roughly sixty times closer than geostationary craft, round-trip latency drops sharply, making real-time telemedicine viable in remote communities.',
            question: {
              vi: 'Theo đoạn audio, lợi thế chính của vệ tinh LEO đối với vùng sâu vùng xa là gì?',
              en: 'According to the audio, what is the primary advantage of LEO satellites for remote communities?',
            },
            options: [
              'They eliminate the need for ground antennas entirely',
              'Lower altitude sharply cuts latency, enabling real-time applications like telemedicine',
              'They remain stationary over one point on the equator',
              'They last three times longer than geostationary satellites',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Vì bay gần Trái Đất hơn khoảng 60 lần, độ trễ giảm mạnh nên các ứng dụng thời gian thực như khám bệnh từ xa trở nên khả thi.',
              en: 'Orbiting much closer to Earth cuts round-trip latency, supporting real-time services such as telemedicine.',
            },
          },
          {
            id: 'w322d2-q2',
            audioText: 'What worries planetary scientists is not any single satellite, but the sheer density of overlapping constellations competing for the same narrow orbital bands.',
            question: {
              vi: 'Mối lo ngại cốt lõi của các nhà khoa học trong đoạn trích là gì?',
              en: 'What is the scientists’ core concern in this excerpt?',
            },
            options: [
              'Individual satellites consuming too much solar power',
              'High launch costs preventing future missions',
              'Extreme crowding of multiple constellations inside the same orbital bands',
              'Customers refusing to pay for satellite broadband',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Vấn đề nằm ở mật độ dày đặc của nhiều chùm vệ tinh chồng lấn trong cùng các dải quỹ đạo hẹp.',
              en: 'They are worried about the sheer density of overlapping constellations sharing narrow orbital bands.',
            },
          },
          {
            id: 'w322d2-q3',
            audioText: 'Even when operators automate collision avoidance, each unexpected maneuver burns precious fuel and can shorten a satellite’s commercial lifespan.',
            question: {
              vi: 'Hệ quả của việc phải điều chỉnh quỹ đạo tránh va chạm thường xuyên là gì?',
              en: 'What consequence follows from frequent collision-avoidance maneuvers?',
            },
            options: [
              'It consumes fuel reserves and may reduce the spacecraft’s operational lifespan',
              'It boosts broadband upload speeds for maritime users',
              'It permanently clears all nearby orbital debris',
              'It lowers insurance premiums for satellite operators',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Mỗi lần né tránh đều tiêu tốn nhiên liệu quý giá và có thể rút ngắn tuổi thọ thương mại của vệ tinh.',
              en: 'Frequent maneuvers burn fuel and can shorten the satellite’s commercial lifespan.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'space-debris-kessler-mitigation',
      title: {
        vi: 'Rác vũ trụ, Hội chứng Kessler & Quản trị quỹ đạo',
        en: 'Orbital Debris, Kessler Syndrome & Space Governance',
      },
      subtitle: {
        vi: 'debris, cascading collision, deorbit, liability',
        en: 'Discuss systemic risk and accountability in crowded orbits',
      },
      goal: {
        vi: 'Diễn đạt rõ ràng cơ chế va chạm dây chuyền (cascading collision) và các giải pháp giảm thiểu rác vũ trụ ở cấp độ C1.',
        en: 'Articulate cascading collision risks and active debris mitigation strategies at C1 precision.',
      },
      intro: {
        vi: 'Một mảnh sơn nhỏ bay với vận tốc hơn 28.000 km/h có thể xuyên thủng tấm pin mặt trời của tàu vũ trụ. Ngày 3 giúp bạn phân tích rủi ro hệ thống mang tên Hội chứng Kessler và vấn đề trách nhiệm pháp lý khi hết vòng đời vệ tinh.',
        en: 'At orbital velocity, even a fleck of paint carries destructive kinetic energy. Day 3 equips you to explain Kessler syndrome, end-of-life deorbiting rules, and legal liability.',
      },
      vocab: [
        {
          en: 'debris',
          ipa: '/dəˈbriː/',
          vi: 'mảnh vỡ, rác vũ trụ (danh từ không đếm được)',
          example: 'Untracked orbital debris poses a persistent hazard to crewed space stations.',
          exampleVi: 'Rác vũ trụ chưa được theo dõi tạo ra mối nguy thường trực cho các trạm không gian có người lái.',
        },
        {
          en: 'cascading collision',
          ipa: '/kæsˈkeɪ.dɪŋ kəˈlɪʒ.ən/',
          vi: 'va chạm dây chuyền',
          example: 'Kessler syndrome describes a cascading collision scenario where each impact breeds thousands of new fragments.',
          exampleVi: 'Hội chứng Kessler mô tả kịch bản va chạm dây chuyền mà mỗi cú va đập tạo ra hàng nghìn mảnh vỡ mới.',
        },
        {
          en: 'deorbit',
          ipa: '/diːˈɔːr.bɪt/',
          vi: 'rời quỹ đạo (để bốc cháy trong khí quyển hoặc về nghĩa địa quỹ đạo)',
          example: 'Updated licensing rules mandate that defunct satellites deorbit within five years of mission completion.',
          exampleVi: 'Quy định cấp phép mới bắt buộc các vệ tinh ngừng hoạt động phải rời quỹ đạo trong vòng năm năm sau khi kết thúc sứ mệnh.',
        },
        {
          en: 'liability',
          ipa: '/ˌlaɪ.əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm pháp lý',
          example: 'Assigning strict liability for stray fragments remains contentious when attribution is uncertain.',
          exampleVi: 'Việc quy định trách nhiệm pháp lý nghiêm ngặt cho các mảnh vỡ trôi nổi vẫn gây tranh cãi khi khó xác định nguồn gốc.',
        },
      ],
      patterns: [
        {
          en: 'Left unchecked, a single impact could trigger a [cascading collision], multiplying [debris] until key orbits become unusable.',
          vi: 'Nếu không được kiểm soát, một cú va chạm đơn lẻ có thể kích hoạt [va chạm dây chuyền], nhân lên lượng [rác vũ trụ] cho tới khi các quỹ đạo trọng yếu không thể sử dụng được nữa.',
        },
        {
          en: 'Unless operators commit to timely [deorbit]ing, enforcing cross-border [liability] will remain an uphill battle.',
          vi: 'Trừ phi các nhà vận hành cam kết [rời quỹ đạo] đúng hạn, việc thực thi [trách nhiệm pháp lý] xuyên biên giới vẫn sẽ vô cùng gian nan.',
        },
      ],
      pronunciation: [
        {
          sound: 'debris /dəˈbriː/ · liability /ˌlaɪ.əˈbɪl.ə.t̬i/',
          ipa: '/dəˈbriː · ˌlaɪ.əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Chữ "s" ở cuối "debris" là âm câm (/dəˈbriː/), tuyệt đối không đọc /s/.',
            en: 'Keep the final "s" completely silent in "debris" (/dəˈbriː/).',
          },
          example: 'debris · cascading · deorbit · liability',
        },
      ],
      audioLines: [
        'At seven kilometers per second, millimeter-sized orbital debris strikes with the force of a rifle bullet.',
        'Scientists warn of a cascading collision threshold in which debris fragments generate even more debris.',
        'To curb that risk, regulators now push operators to build passive drag sails so dead craft deorbit faster.',
        'Still, proving legal liability when two unattributed shards collide remains a thorn in space law.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý cách phát âm không có âm /s/ ở cuối từ "debris".',
          en: 'Listen to all 4 lines, checking that your "debris" pronunciation drops the silent final "s".',
        },
      ],
      voicePromptEn: 'Without mandatory deorbit timelines and clear liability rules, orbital debris could trigger a cascading collision.',
      voicePromptVi: 'Nếu thiếu lộ trình rời quỹ đạo bắt buộc và quy định trách nhiệm pháp lý rõ ràng, rác vũ trụ có thể kích hoạt va chạm dây chuyền.',
      nextDayTeaser: {
        vi: 'Ngày 4: Kinh tế cận Mặt Trăng (Cislunar) & khai thác tài nguyên tại chỗ!',
        en: 'Day 4: Cislunar logistics & in-situ resource utilization!',
      },
    },
    {
      dayNumber: 4,
      slug: 'lunar-cis-lunar-resource-economy',
      title: {
        vi: 'Hậu cần cận Mặt Trăng & Khai thác tài nguyên tại chỗ (ISRU)',
        en: 'Cislunar Logistics & In-Situ Resource Utilization',
      },
      subtitle: {
        vi: 'cislunar, propellant, extraction, sovereign',
        en: 'Discuss lunar water ice, fuel depots, and resource rights',
      },
      goal: {
        vi: 'Trình bày logic kinh tế của việc sản xuất nhiên liệu từ băng nước trên Mặt Trăng thay vì phóng toàn bộ từ Trái Đất.',
        en: 'Explain why sourcing propellant in cislunar space alters deep-space mission economics.',
      },
      intro: {
        vi: 'Phóng nước và nhiên liệu từ giếng trọng lực sâu của Trái Đất tốn kém gấp bội so với việc tinh chế ngay ngoài không gian. Ngày 4 đưa bạn vào chủ đề kinh tế cận Mặt Trăng (cislunar) và bài toán chủ quyền tài nguyên.',
        en: 'Hauling fuel out of Earth’s deep gravity well is extraordinarily expensive. Day 4 explores cislunar propellant depots, lunar ice extraction, and competing sovereign claims.',
      },
      vocab: [
        {
          en: 'cislunar',
          ipa: '/ˌsɪsˈluː.nɚ/',
          vi: 'thuộc không gian giữa Trái Đất và Mặt Trăng',
          example: 'Planners envision a thriving cislunar economy anchored by lunar communications and fuel stations.',
          exampleVi: 'Các nhà hoạch định hình dung một nền kinh tế cận Mặt Trăng sôi động dựa trên các trạm liên lạc và tiếp nhiên liệu.',
        },
        {
          en: 'propellant',
          ipa: '/prəˈpel.ənt/',
          vi: 'chất đẩy / nhiên liệu tên lửa',
          example: 'Splitting lunar water ice into hydrogen and oxygen yields rocket propellant far more cheaply than Earth launches.',
          exampleVi: 'Tách băng nước trên Mặt Trăng thành hydro và oxy tạo ra nhiên liệu tên lửa rẻ hơn nhiều so với việc phóng từ Trái Đất.',
        },
        {
          en: 'extraction',
          ipa: '/ɪkˈstræk.ʃən/',
          vi: 'sự khai thác, chiết xuất tài nguyên',
          example: 'Autonomous rovers must endure extreme temperature swings before ice extraction becomes commercially viable.',
          exampleVi: 'Các xe tự hành phải chịu được biến động nhiệt độ khắc nghiệt trước khi việc khai thác băng trở nên khả thi về thương mại.',
        },
        {
          en: 'sovereign',
          ipa: '/ˈsɑːv.rɪn/',
          vi: 'có chủ quyền (quốc gia)',
          example: 'The Outer Space Treaty bars any nation from making sovereign territorial claims over celestial bodies.',
          exampleVi: 'Hiệp ước Ngoài Không gian cấm mọi quốc gia đưa ra yêu sách chủ quyền lãnh thổ đối với các thiên thể.',
        },
      ],
      patterns: [
        {
          en: 'Rather than hauling every ton of [propellant] from Earth, [cislunar] refueling relies on local ice [extraction].',
          vi: 'Thay vì chở từng tấn [nhiên liệu đẩy] từ Trái Đất, việc tiếp nhiên liệu [cận Mặt Trăng] dựa vào [khai thác] băng tại chỗ.',
        },
      ],
      pronunciation: [
        {
          sound: 'propellant /prəˈpel.ənt/ · sovereign /ˈsɑːv.rɪn/',
          ipa: '/prəˈpel.ənt · ˈsɑːv.rɪn/',
          tip: {
            vi: 'Từ "sovereign" chỉ có 2 âm tiết /ˈsɑːv.rɪn/, không đọc chữ "e" và "g" ở giữa.',
            en: '"Sovereign" has two syllables (/ˈsɑːv.rɪn/); keep the middle "e" and "g" silent.',
          },
          example: 'cislunar · propellant · extraction · sovereign',
        },
      ],
      audioLines: [
        'Escaping Earth’s gravity burns over ninety percent of a rocket’s liftoff mass just in propellant.',
        'That physics penalty explains why engineers are eyeing permanently shadowed lunar craters for water extraction.',
        'If cislunar fuel depots work, spacecraft bound for Mars could refuel in lunar orbit rather than starting heavy.',
        'However, mining ice near prized landing zones tests treaties that forbid sovereign ownership of the Moon.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt vì sao "tiếp nhiên liệu trên quỹ đạo" mang tính bước ngoặt.',
          en: 'Listen and summarize why in-space refueling is a strategic breakthrough.',
        },
      ],
      voicePromptEn: 'Sourcing propellant via lunar ice extraction could anchor a cislunar economy without violating rules against sovereign claims.',
      voicePromptVi: 'Tạo nhiên liệu đẩy từ khai thác băng trên Mặt Trăng có thể đặt nền móng cho kinh tế cận Mặt Trăng mà không vi phạm quy định cấm đòi chủ quyền.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp tranh luận – Không gian là tài sản chung hay mặt trận thương mại?',
        en: 'Day 5: Policy synthesis – Global commons or commercial frontier?',
      },
    },
    {
      dayNumber: 5,
      slug: 'ethical-governance-deep-space',
      title: {
        vi: 'Tổng hợp chính sách: Ai sở hữu tài nguyên ngoài vũ trụ?',
        en: 'Synthesizing Policy: Who Owns Space Resources?',
      },
      subtitle: {
        vi: 'treaty, commons, multilateral, commercialization',
        en: 'Deliver a 1-minute C1 policy brief balancing innovation and equity',
      },
      goal: {
        vi: 'Tổng hợp góc nhìn kinh tế, môi trường quỹ đạo và công bằng quốc tế thành một bài phân tích chính sách 60 giây mạch lạc.',
        en: 'Synthesize economic incentives, orbital stewardship, and international equity into a cohesive 60-second brief.',
      },
      intro: {
        vi: 'Hiệp ước Ngoài Không gian năm 1967 ra đời khi chỉ có hai siêu cường chạy đua. Ngày nay, hàng chục quốc gia và công ty tư nhân cùng hiện diện trên quỹ đạo. Ngày 5 giúp bạn lập luận cân bằng như một chuyên gia chính sách vũ trụ.',
        en: 'The 1967 Outer Space Treaty predates commercial mega-constellations and private lunar landers. Today you weave law, innovation, and global stewardship into a polished C1 spoken synthesis.',
      },
      vocab: [
        {
          en: 'treaty',
          ipa: '/ˈtriː.t̬i/',
          vi: 'hiệp ước quốc tế',
          example: 'Legal scholars debate whether a Cold War-era treaty adequately governs private asteroid mining.',
          exampleVi: 'Các học giả pháp lý tranh luận liệu một hiệp ước thời Chiến tranh Lạnh có đủ điều chỉnh hoạt động khai thác tiểu hành tinh tư nhân hay không.',
        },
        {
          en: 'commons',
          ipa: '/ˈkɑː.mənz/',
          vi: 'tài sản chung của nhân loại',
          example: 'Low Earth orbit functions as a fragile global commons that no single operator can safely monopolize.',
          exampleVi: 'Quỹ đạo Trái Đất tầm thấp vận hành như một tài sản chung toàn cầu mong manh mà không một đơn vị nào có thể độc chiếm an toàn.',
        },
        {
          en: 'multilateral',
          ipa: '/ˌmʌl.t̬iˈlæt̬.ɚ.əl/',
          vi: 'đa phương (nhiều quốc gia cùng tham gia)',
          example: 'Preventing orbital gridlock requires binding multilateral traffic standards rather than voluntary pledges.',
          exampleVi: 'Ngăn chặn ùn tắc quỹ đạo đòi hỏi các tiêu chuẩn điều phối đa phương mang tính ràng buộc thay vì cam kết tự nguyện.',
        },
        {
          en: 'commercialization',
          ipa: '/kəˌmɝː.ʃə.ləˈzeɪ.ʃən/',
          vi: 'quá trình thương mại hóa',
          example: 'Healthy commercialization depends on predictable rules that reward investment without eroding safety.',
          exampleVi: 'Sự thương mại hóa lành mạnh phụ thuộc vào các quy tắc ổn định vừa khuyến khích đầu tư vừa không làm suy giảm an toàn.',
        },
      ],
      patterns: [
        {
          en: 'To prevent a tragedy of the [commons], rapid [commercialization] must be paired with enforceable [multilateral] [treaties].',
          vi: 'Để ngăn bi kịch [tài sản chung], tốc độ [thương mại hóa] nhanh cần đi kèm các [hiệp ước] [đa phương] có hiệu lực thực thi.',
        },
      ],
      pronunciation: [
        {
          sound: 'multilateral /ˌmʌl.t̬iˈlæt̬.ɚ.əl/ · treaty /ˈtriː.t̬i/',
          ipa: '/ˌmʌl.t̬iˈlæt̬.ɚ.əl · ˈtriː.t̬i/',
          tip: {
            vi: 'Nhấn âm LAT trong "multilateral" và giữ âm t nhẹ kiểu Mỹ (/t̬/) ở "treaty".',
            en: 'Stress LAT in "multilateral" and use a soft American flap /t̬/ in "treaty".',
          },
          example: 'multilateral · treaty · commons · commercialization',
        },
      ],
      audioLines: [
        'Space is transitioning from a symbolic Cold War arena into a trillion-dollar logistics network.',
        'While commercialization fuels breakthroughs from climate monitoring to medicine, orbits remain a shared commons.',
        'Updating a 1967 treaty is slow, yet unilateral rules risk fragmenting safety standards across rival blocs.',
        'Ultimately, durable multilateral traffic governance is what keeps commercial ambition sustainable.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và tự trình bày lại trong 60 giây chỉ nhìn 4 từ khóa.',
          en: 'Listen to the 4-line synthesis and deliver a 60-second brief using only keywords.',
        },
      ],
      voicePromptEn: 'Because orbit is a fragile commons, space commercialization needs updated multilateral treaties to stay sustainable.',
      voicePromptVi: 'Vì quỹ đạo là tài sản chung mong manh, thương mại hóa vũ trụ cần các hiệp ước đa phương cập nhật để phát triển bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill – Phản xạ nhanh 8 giây về kinh tế và quản trị vũ trụ!',
        en: 'Day 6: Speed Drill – 8-second rapid responses on space economics & governance!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week322-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Kinh tế vũ trụ & Quản trị quỹ đạo',
        en: 'Speed Drill: Space Economics & Orbital Governance',
      },
      subtitle: {
        vi: 'amortize, bottleneck, stewardship, viable',
        en: 'Answer C1 space-policy prompts crisply in 8 seconds',
      },
      goal: {
        vi: 'Rút ngắn thời gian tổ chức ý khi trả lời câu hỏi chuyên sâu về chi phí phóng, rác vũ trụ và luật không gian.',
        en: 'Respond decisively within 8 seconds to analytical prompts on launch costs, debris, and space law.',
      },
      intro: {
        vi: 'Ngày 6 là bài tập phản xạ tốc độ cao! Hãy kích hoạt toàn bộ từ vựng kinh tế vũ trụ bạn đã học trong tuần để trả lời ngắn gọn, súc tích và đúng trọng tâm trong vòng 8 giây.',
        en: 'Day 6 tests your rapid-fire C1 synthesis! Compress complex aerospace economics and orbital-policy trade-offs into crisp 8-second answers.',
      },
      vocab: [
        {
          en: 'amortize',
          ipa: '/ˈæm.ɚ.taɪz/',
          vi: 'khấu hao / phân bổ chi phí đầu tư qua nhiều lần sử dụng',
          example: 'Reusing a first-stage booster ten times lets operators amortize manufacturing costs dramatically.',
          exampleVi: 'Tái sử dụng tầng đẩy đầu tiên mười lần giúp nhà vận hành phân bổ chi phí sản xuất đáng kể.',
        },
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.t̬əl.nek/',
          vi: 'nút thắt cổ chai, điểm nghẽn',
          example: 'Ground-station bandwidth, rather than rocket availability, is emerging as the next industry bottleneck.',
          exampleVi: 'Băng thông trạm mặt đất, chứ không phải số lượng tên lửa, đang nổi lên thành nút thắt tiếp theo của ngành.',
        },
        {
          en: 'stewardship',
          ipa: '/ˈstuː.ɚd.ʃɪp/',
          vi: 'trách nhiệm quản lý và gìn giữ bền vững',
          example: 'Orbital stewardship demands that profit motives never override long-term collision prevention.',
          exampleVi: 'Trách nhiệm gìn giữ quỹ đạo đòi hỏi động lực lợi nhuận không bao giờ lấn át việc phòng ngừa va chạm dài hạn.',
        },
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'khả thi (về mặt kỹ thuật hoặc thương mại)',
          example: 'In-orbit satellite servicing becomes viable once launch costs drop below replacement thresholds.',
          exampleVi: 'Dịch vụ bảo trì vệ tinh trên quỹ đạo trở nên khả thi khi chi phí phóng giảm xuống dưới ngưỡng thay mới.',
        },
      ],
      patterns: [
        {
          en: 'By [amortizing] hardware across flights, operators eliminate the launch [bottleneck] while upholding orbital [stewardship].',
          vi: 'Nhờ [khấu hao] phần cứng qua nhiều chuyến bay, các hãng xóa bỏ [nút thắt] phóng trong khi vẫn giữ vững [trách nhiệm gìn giữ] quỹ đạo.',
        },
      ],
      pronunciation: [
        {
          sound: 'amortize /ˈæm.ɚ.taɪz/ · stewardship /ˈstuː.ɚd.ʃɪp/',
          ipa: '/ˈæm.ɚ.taɪz · ˈstuː.ɚd.ʃɪp/',
          tip: {
            vi: 'Nhấn âm đầu AM trong "amortize" và đọc nhẹ âm /ɚ/ ở giữa.',
            en: 'Stress the first syllable AM in "amortize" and keep the middle vowel reduced.',
          },
          example: 'amortize · bottleneck · stewardship · viable',
        },
      ],
      audioLines: [
        'Speed drills train you to state a clear thesis before adding technical nuance.',
        'Lead with the core mechanism—such as amortizing hardware or clearing a bottleneck—then give one concrete consequence.',
        'Keep your voice steady through the final word without trailing off.',
        'Ready? Answer each space-economy prompt within eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong thời gian giới hạn 8 giây mỗi câu.',
          en: 'Complete all 3 Speed Drill prompts within the 8-second target window.',
        },
      ],
      voicePromptEn: 'Reusability lets operators amortize boosters, making orbital servicing viable if paired with strong stewardship.',
      voicePromptVi: 'Khả năng tái sử dụng giúp doanh nghiệp khấu hao tầng đẩy, khiến bảo trì quỹ đạo trở nên khả thi nếu đi kèm trách nhiệm quản lý bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai thuyết trình dự án hậu cần quỹ đạo với nhà đầu tư!',
        en: 'Day 7: Role-play pitching an orbital logistics venture to an investor!',
      },
      speedDrill: [
        {
          id: 'w322-sd1',
          promptEn: 'How did booster reusability alter the economics of launching payloads?',
          promptVi: 'Khả năng tái sử dụng tầng đẩy đã thay đổi kinh tế phóng tải trọng như thế nào?',
          sampleAnswerEn: 'Operators amortize hardware across multiple flights, slashing payload costs and raising launch cadence.',
          sampleAnswerVi: 'Nhà vận hành khấu hao phần cứng qua nhiều chuyến bay, cắt giảm chi phí tải trọng và tăng nhịp độ phóng.',
          targetSeconds: 8,
        },
        {
          id: 'w322-sd2',
          promptEn: 'What is the central risk of overcrowding Low Earth Orbit with mega-constellations?',
          promptVi: 'Rủi ro trung tâm khi nhồi nhét quá nhiều chùm vệ tinh lớn vào quỹ đạo tầm thấp là gì?',
          sampleAnswerEn: 'Orbital congestion raises collision odds and could trigger cascading debris unless craft deorbit promptly.',
          sampleAnswerVi: 'Tắc nghẽn quỹ đạo làm tăng xác suất va chạm và có thể gây rác vũ trụ dây chuyền nếu tàu không rời quỹ đạo kịp thời.',
          targetSeconds: 8,
        },
        {
          id: 'w322-sd3',
          promptEn: 'Why is lunar ice extraction strategically valuable for deep-space missions?',
          promptVi: 'Tại sao khai thác băng trên Mặt Trăng lại có giá trị chiến lược cho các sứ mệnh không gian sâu?',
          sampleAnswerEn: 'Refining propellant in cislunar space avoids hauling heavy fuel out of Earth’s gravity well.',
          sampleAnswerVi: 'Tinh chế nhiên liệu ở vùng cận Mặt Trăng giúp tránh phải mang theo nhiên liệu nặng vượt qua trọng lực Trái Đất.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week322-roleplay',
      title: {
        vi: 'Nhập vai: Thuyết trình dự án hậu cần quỹ đạo trước nhà đầu tư',
        en: 'Role-Play: Pitching an Orbital Logistics Venture',
      },
      subtitle: {
        vi: 'arbitrage, capital-intensive, contingency, unit economics',
        en: 'Defend commercial viability and debris compliance in 6 turns',
      },
      goal: {
        vi: 'Bảo vệ tính khả thi thương mại, kế hoạch tuân thủ rác vũ trụ và bài toán đơn vị kinh tế của một dự án dịch vụ quỹ đạo.',
        en: 'Defend unit economics, orbital stewardship, and regulatory risk in a live investor pitch.',
      },
      intro: {
        vi: 'Chào mừng đến Ngày 7 Tuần 322! Bạn đang thuyết trình dự án tàu kéo vệ tinh và tiếp nhiên liệu trên quỹ đạo trước Tiến sĩ Maya Patel—một nhà đầu tư công nghệ hàng không vũ trụ khó tính. Hãy thể hiện sự sắc bén ở chuẩn C1!',
        en: 'Welcome to Week 322 Finale! You are pitching an in-orbit servicing and refueling venture to Dr. Maya Patel, a seasoned aerospace investor. Defend both your unit economics and debris compliance.',
      },
      vocab: [
        {
          en: 'unit economics',
          ipa: '/ˈjuː.nɪt ˌiː.kəˈnɑː.mɪks/',
          vi: 'kinh tế học đơn vị (doanh thu và chi phí trên mỗi đơn vị sản phẩm/sứ mệnh)',
          example: 'Our unit economics turn profitable once each orbital tug services four satellites per mission.',
          exampleVi: 'Kinh tế đơn vị của chúng tôi bắt đầu có lãi khi mỗi tàu kéo quỹ đạo phục vụ bốn vệ tinh mỗi sứ mệnh.',
        },
        {
          en: 'capital-intensive',
          ipa: '/ˈkæp.ə.t̬əl ɪnˈten.sɪv/',
          vi: 'thâm dụng vốn (đòi hỏi vốn đầu tư ban đầu cực lớn)',
          example: 'Because space hardware is capital-intensive, staggered milestones reduce early investor exposure.',
          exampleVi: 'Vì phần cứng vũ trụ thâm dụng vốn lớn, việc chia nhỏ cột mốc giúp giảm rủi ro sớm cho nhà đầu tư.',
        },
        {
          en: 'contingency',
          ipa: '/kənˈtɪn.dʒən.si/',
          vi: 'phương án dự phòng rủi ro',
          example: 'Every launch contract incorporates a launch-delay contingency alongside orbital insurance.',
          exampleVi: 'Mọi hợp đồng phóng đều tích hợp phương án dự phòng trễ lịch cùng bảo hiểm quỹ đạo.',
        },
        {
          en: 'regulatory compliance',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i kəmˈplaɪ.əns/',
          vi: 'sự tuân thủ quy định pháp lý',
          example: 'Early regulatory compliance on deorbiting differentiates credible operators from speculative startups.',
          exampleVi: 'Tuân thủ sớm quy định về rời quỹ đạo giúp phân biệt nhà vận hành uy tín với startup thiếu nền tảng.',
        },
      ],
      patterns: [
        {
          en: 'While aerospace is undeniably [capital-intensive], servicing multiple satellites per flight stabilizes our [unit economics] and meets [regulatory compliance].',
          vi: 'Dù hàng không vũ trụ chắc chắn [thâm dụng vốn], việc phục vụ nhiều vệ tinh mỗi chuyến bay giúp ổn định [kinh tế đơn vị] và đáp ứng [tuân thủ pháp lý].',
        },
      ],
      pronunciation: [
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/ · compliance /kəmˈplaɪ.əns/',
          ipa: '/kənˈtɪn.dʒən.si · kəmˈplaɪ.əns/',
          tip: {
            vi: 'Nhấn âm TIN trong "contingency" và PLI trong "compliance", giữ âm cuối /s/ rõ ràng.',
            en: 'Stress TIN in "contingency" and PLI in "compliance", finishing with a crisp /s/.',
          },
          example: 'unit economics · capital-intensive · contingency · regulatory compliance',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Dr. Maya Patel', text: 'Your orbital tug concept is intriguing, yet space infrastructure remains notoriously capital-intensive.' },
        { speaker: 'B', speakerLabel: 'Founder', text: 'True, though falling launch costs let us amortize each tug across six satellite-relocation contracts.' },
        { speaker: 'A', speakerLabel: 'Dr. Maya Patel', text: 'What if a client satellite loses attitude control and increases collision liability?' },
        { speaker: 'B', speakerLabel: 'Founder', text: 'We have built a strict contingency protocol using autonomous LiDAR inspection before any physical grapple.' },
        { speaker: 'A', speakerLabel: 'Dr. Maya Patel', text: 'And how do you satisfy tighter five-year deorbit mandates?' },
        { speaker: 'B', speakerLabel: 'Founder', text: 'Full regulatory compliance is baked into our hardware—our tugs actually help clients deorbit responsibly.' },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại mẫu 6 lượt và đóng vai Nhà sáng lập phản hồi sắc bén trước câu hỏi của nhà đầu tư.',
          en: 'Listen to the 6-turn dialogue and complete the role-play defending your orbital venture.',
        },
      ],
      voicePromptEn: 'Although orbital servicing is capital-intensive, multi-client missions stabilize unit economics and ensure regulatory compliance.',
      voicePromptVi: 'Mặc dù dịch vụ quỹ đạo thâm dụng vốn lớn, các sứ mệnh đa khách hàng giúp ổn định kinh tế đơn vị và bảo đảm tuân thủ pháp lý.',
      nextDayTeaser: {
        vi: 'Tuần 323: Tư duy hệ thống & Đánh giá bằng chứng khoa học!',
        en: 'Week 323: Systems Thinking & Scientific Evidence!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi thẩm định dự án khởi nghiệp hậu cần quỹ đạo với Tiến sĩ Maya Patel (nhà đầu tư mạo hiểm hàng không vũ trụ).',
          en: 'Series-A due-diligence pitch for an orbital servicing venture with aerospace VC Dr. Maya Patel.',
        },
        partnerName: 'Dr. Maya Patel',
        learnerRole: 'Nhà sáng lập dự án hậu cần quỹ đạo (Orbital Venture Founder)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for coming in. Launch costs have fallen, sure, but orbital hardware is still capital-intensive. Why do your unit economics work?',
            vi: 'Cảm ơn bạn đã đến. Chi phí phóng đã giảm thật, nhưng phần cứng quỹ đạo vẫn rất thâm dụng vốn. Tại sao kinh tế đơn vị của bạn lại khả thi?',
          },
          {
            speaker: 'learner',
            en: 'Fair question. By servicing multiple payloads per flight on rideshare launches, we amortize each tug and achieve profitable unit economics within eighteen months.',
            vi: 'Câu hỏi rất xác đáng. Nhờ phục vụ nhiều tải trọng mỗi chuyến trên các đợt phóng ghép, chúng tôi khấu hao từng tàu kéo và đạt kinh tế đơn vị có lãi trong 18 tháng.',
            hint: {
              vi: 'Dùng "payloads", "amortize" và "unit economics".',
              en: 'Use "payloads", "amortize", and "unit economics".',
            },
          },
          {
            speaker: 'partner',
            en: 'Interesting. Still, orbital congestion is getting worse. What contingency do you have if a docking attempt generates stray debris?',
            vi: 'Thú vị đấy. Tuy nhiên tắc nghẽn quỹ đạo đang tệ hơn. Bạn có phương án dự phòng gì nếu việc ghép nối tạo ra mảnh vỡ trôi nổi?',
          },
          {
            speaker: 'learner',
            en: 'Our contingency relies on non-contact LiDAR diagnostics first, plus passive deorbit sails so neither craft lingers in congested lanes.',
            vi: 'Phương án dự phòng của chúng tôi dựa vào chẩn đoán LiDAR không tiếp xúc trước, cộng với buồm rời quỹ đạo thụ động để không tàu nào kẹt lại ở làn đông đúc.',
            hint: {
              vi: 'Dùng "contingency" và "deorbit".',
              en: 'Use "contingency" and "deorbit".',
            },
          },
          {
            speaker: 'partner',
            en: 'And legally, how do you shield the company from cross-border liability under existing treaties?',
            vi: 'Còn về mặt pháp lý, bạn bảo vệ công ty khỏi trách nhiệm xuyên biên giới theo các hiệp ước hiện hành ra sao?',
          },
          {
            speaker: 'learner',
            en: 'We embed strict regulatory compliance and verified telemetry logs into every contract, turning orbital stewardship into a competitive moat.',
            vi: 'Chúng tôi tích hợp tuân thủ quy định nghiêm ngặt và nhật ký dữ liệu đo đạc vào mọi hợp đồng, biến trách nhiệm giữ gìn quỹ đạo thành lợi thế cạnh tranh.',
            hint: {
              vi: 'Dùng "regulatory compliance" và "stewardship".',
              en: 'Use "regulatory compliance" and "stewardship".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w322-c1',
          label: { vi: 'Từ vựng kinh tế & quản trị vũ trụ', en: 'Space economy & governance lexis' },
          description: { vi: 'Dùng chính xác payload, amortize, unit economics, deorbit, regulatory compliance.', en: 'Used payload, amortize, unit economics, deorbit, and regulatory compliance accurately.' },
          maxPoints: 5,
        },
        {
          id: 'w322-c2',
          label: { vi: 'Lập luận cân bằng & thực tế', en: 'Balanced commercial & safety reasoning' },
          description: { vi: 'Giải thích rõ cách dung hòa lợi nhuận với an toàn quỹ đạo và phương án dự phòng.', en: 'Reconciled profitability with orbital stewardship and contingency planning.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_323 = buildWeekLessons({
  weekNumber: 323,
  level: 'Level B2→C1',
  weekTitleVi: 'Tư duy hệ thống & Đánh giá bằng chứng khoa học',
  weekTitleEn: 'Systems Thinking & Scientific Evidence',
  days: [
    {
      dayNumber: 1,
      slug: 'feedback-loops-emergent-behavior',
      title: {
        vi: 'Vòng phản hồi, Độ trễ & Hành vi nổi sinh trong hệ thống',
        en: 'Feedback Loops, Delays & Emergent Behavior',
      },
      subtitle: {
        vi: 'feedback loop, emergent, nonlinear, tipping point',
        en: 'Explain why complex systems resist simple cause-and-effect fixes',
      },
      goal: {
        vi: 'Mô tả cách các vòng phản hồi khuếch đại hoặc tự cân bằng tạo ra hành vi nổi sinh phi tuyến trong hệ thống phức tạp.',
        en: 'Describe how reinforcing and balancing feedback loops produce nonlinear emergent outcomes.',
      },
      intro: {
        vi: 'Nhiều chính sách thất bại không phải vì thiếu thiện chí, mà vì người thiết kế nhìn thế giới như đường thẳng thay vì một hệ thống đan xen. Tuần 323 trang bị cho bạn ngôn ngữ C1 về tư duy hệ thống và đánh giá bằng chứng khoa học.',
        en: 'Well-intentioned interventions often backfire when planners treat complex networks as linear machines. Week 323 builds your C1 toolkit for systems thinking and scientific scrutiny.',
      },
      vocab: [
        {
          en: 'feedback loop',
          ipa: '/ˈfiːd.bæk luːp/',
          vi: 'vòng phản hồi (tự khuếch đại hoặc tự cân bằng)',
          example: 'Melting Arctic ice creates a reinforcing feedback loop by reducing sunlight reflection and warming oceans further.',
          exampleVi: 'Băng Bắc Cực tan chảy tạo ra vòng phản hồi khuếch đại khi làm giảm khả năng phản xạ ánh nắng và khiến đại dương ấm lên thêm.',
        },
        {
          en: 'emergent',
          ipa: '/ɪˈmɝː.dʒənt/',
          vi: 'nổi sinh (đặc tính chỉ xuất hiện khi các thành phần tương tác ở cấp hệ thống)',
          example: 'Traffic jams are often an emergent phenomenon caused by slight braking ripples rather than a single accident.',
          exampleVi: 'Ùn tắc giao thông thường là hiện tượng nổi sinh do những gợn phanh nhỏ lan truyền chứ không hẳn do một vụ tai nạn đơn lẻ.',
        },
        {
          en: 'nonlinear',
          ipa: '/ˌnɑːnˈlɪn.i.ɚ/',
          vi: 'phi tuyến tính (tác động tăng vọt không tỷ lệ thuận với nguyên nhân)',
          example: 'Ecosystems respond in nonlinear ways, absorbing stress quietly before collapsing abruptly.',
          exampleVi: 'Các hệ sinh thái phản ứng theo cách phi tuyến tính, âm thầm chịu áp lực trước khi suy sụp đột ngột.',
        },
        {
          en: 'tipping point',
          ipa: '/ˈtɪp.ɪŋ pɔɪnt/',
          vi: 'điểm bùng phát / ngưỡng chuyển pha không thể đảo ngược dễ dàng',
          example: 'Once a coral reef crosses a thermal tipping point, recovery slows dramatically.',
          exampleVi: 'Một khi rạn san hô vượt qua điểm bùng phát nhiệt, khả năng phục hồi chậm đi rõ rệt.',
        },
      ],
      patterns: [
        {
          en: 'Because [complex systems] exhibit [nonlinear] dynamics, a minor shift can trigger a reinforcing [feedback loop] past a [tipping point].',
          vi: 'Vì [các hệ thống phức tạp] thể hiện động lực [phi tuyến tính], một thay đổi nhỏ có thể kích hoạt [vòng phản hồi] khuếch đại vượt qua [điểm bùng phát].',
        },
        {
          en: 'What looks like an isolated glitch is frequently an [emergent] property of delayed incentives across the network.',
          vi: 'Điều trông giống một trục trặc đơn lẻ thường lại là đặc tính [nổi sinh] từ các động lực có độ trễ trong toàn mạng lưới.',
        },
      ],
      pronunciation: [
        {
          sound: 'emergent /ɪˈmɝː.dʒənt/ · nonlinear /ˌnɑːnˈlɪn.i.ɚ/',
          ipa: '/ɪˈmɝː.dʒənt · ˌnɑːnˈlɪn.i.ɚ/',
          tip: {
            vi: 'Nhấn âm MER (/ˈmɝː/) trong "emergent" và âm LIN trong "nonlinear".',
            en: 'Stress MER in "emergent" and LIN in "nonlinear".',
          },
          example: 'feedback loop · emergent · nonlinear · tipping point',
        },
      ],
      audioLines: [
        'Linear intuition assumes that doubling an input will neatly double the output.',
        'Real-world ecosystems and economies rarely behave that politely because of nested feedback loops.',
        'Delayed effects create emergent patterns—such as supply-chain whiplash long after demand normalizes.',
        'Recognizing nonlinear thresholds helps leaders intervene well before a system hits an irreversible tipping point.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và lấy một ví dụ đời thực (giao thông, khí hậu hoặc mạng xã hội) về vòng phản hồi.',
          en: 'Listen and name one real-world example of a reinforcing feedback loop.',
        },
      ],
      voicePromptEn: 'Because networks follow nonlinear dynamics, a reinforcing feedback loop can produce emergent shocks past a tipping point.',
      voicePromptVi: 'Do các mạng lưới vận hành theo động lực phi tuyến, vòng phản hồi khuếch đại có thể tạo ra cú sốc nổi sinh khi vượt ngưỡng bùng phát.',
      nextDayTeaser: {
        vi: 'Ngày 2: Phân biệt tương quan với nhân quả & nhận diện biến nhiễu (confounders)!',
        en: 'Day 2: Separating correlation from causation & spotting confounders!',
      },
    },
    {
      dayNumber: 2,
      slug: 'correlation-causation-confounders',
      title: {
        vi: 'Tương quan vs. Nhân quả & Nhận diện biến nhiễu',
        en: 'Separating Correlation from Causation & Confounders',
      },
      subtitle: {
        vi: 'confounder, spurious, causal inference, counterfactual',
        en: 'Critique misleading headlines and noisy observational data',
      },
      goal: {
        vi: 'Nghe hiểu và phản biện những suy diễn nhân quả vội vàng từ dữ liệu quan sát bằng tư duy phản chứng (counterfactual).',
        en: 'Spot hidden confounders and spurious correlations in observational claims.',
      },
      intro: {
        vi: 'Truyền thông rất thích giật tít kiểu "Uống X giúp tăng Y 30%", nhưng phần lớn là nghiên cứu quan sát đầy biến nhiễu (confounders). Ngày 2 luyện tai nghe và tư duy suy luận nhân quả chuẩn khoa học.',
        en: 'Headlines routinely turn observational associations into causal claims. Today you practice spotting confounders, spurious trends, and counterfactual logic in spoken briefings.',
      },
      vocab: [
        {
          en: 'confounder',
          ipa: '/kənˈfaʊn.dɚ/',
          vi: 'biến nhiễu (yếu tố ẩn tác động lên cả nguyên nhân giả định lẫn kết quả)',
          example: 'Household income acted as a major confounder linking music lessons to higher math scores.',
          exampleVi: 'Thu nhập gia đình đóng vai trò biến nhiễu lớn liên kết việc học nhạc với điểm toán cao hơn.',
        },
        {
          en: 'spurious',
          ipa: '/ˈspjʊr.i.əs/',
          vi: 'giả tạo, ngụy tạo (mối liên hệ trùng hợp không có cơ chế thật)',
          example: 'Plotting two unrelated rising trends often produces a visually dramatic yet spurious correlation.',
          exampleVi: 'Vẽ hai xu hướng cùng tăng không liên quan thường tạo ra mối tương quan giả tạo dù nhìn rất ấn tượng.',
        },
        {
          en: 'causal inference',
          ipa: '/ˈkɔː.zəl ˈɪn.fɚ.əns/',
          vi: 'suy luận nhân quả',
          example: 'Rigorous causal inference requires ruling out reverse causation and selection effects.',
          exampleVi: 'Suy luận nhân quả chặt chẽ đòi hỏi phải loại trừ quan hệ nhân quả đảo ngược và sai lệch chọn mẫu.',
        },
        {
          en: 'counterfactual',
          ipa: '/ˌkaʊn.t̬ɚˈfæk.tʃu.əl/',
          vi: 'giả định phản chứng (điều gì sẽ xảy ra nếu không có tác động đó)',
          example: 'Without a credible counterfactual baseline, claiming a policy caused recovery is premature.',
          exampleVi: 'Nếu thiếu mốc đối chứng phản chứng đáng tin cậy, việc khẳng định chính sách tạo ra sự phục hồi là quá vội vàng.',
        },
      ],
      patterns: [
        {
          en: 'Before jumping to [causal inference], ask whether an unmeasured [confounder] explains this seemingly [spurious] link.',
          vi: 'Trước khi vội đi đến [suy luận nhân quả], hãy hỏi liệu một [biến nhiễu] chưa được đo lường có giải thích mối liên hệ có vẻ [giả tạo] này không.',
        },
      ],
      pronunciation: [
        {
          sound: 'spurious /ˈspjʊr.i.əs/ · counterfactual /ˌkaʊn.t̬ɚˈfæk.tʃu.əl/',
          ipa: '/ˈspjʊr.i.əs · ˌkaʊn.t̬ɚˈfæk.tʃu.əl/',
          tip: {
            vi: 'Đọc rõ âm /j/ trong "spurious" (SPYUHR-ee-us) và nhấn âm FAC trong "counterfactual".',
            en: 'Include the /j/ glide in "spurious" and stress FAC in "counterfactual".',
          },
          example: 'confounder · spurious · causal inference · counterfactual',
        },
      ],
      audioLines: [
        'Observational studies can flag intriguing patterns, yet association alone never proves causality.',
        'Often an unmeasured confounder—such as baseline wealth or health habits—drives both variables simultaneously.',
        'At other times, two metrics drift upward together over time, generating a purely spurious correlation.',
        'Solid causal inference asks a disciplined counterfactual question: what would have happened without the intervention?',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn kiểm tra và hoàn thành bài trắc nghiệm phân tích bằng chứng.',
          en: 'Listen to the 3 audio snippets and complete the evidence-evaluation quiz.',
        },
      ],
      voicePromptEn: 'Without a counterfactual baseline, a correlation may be spurious or driven by a hidden confounder rather than true causality.',
      voicePromptVi: 'Nếu thiếu mốc đối chứng phản chứng, mối tương quan có thể chỉ là giả tạo hoặc do biến nhiễu ẩn chứ không phải nhân quả thật.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đánh giá chất lượng nghiên cứu – Thiên lệch, Cỡ mẫu & Khả năng tái lập!',
        en: 'Day 3: Evaluating study quality – Bias, power & replicability!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn nhận định khoa học và chọn câu đánh giá phương pháp luận chính xác nhất.',
          en: 'Listen to each scientific critique and choose the most accurate methodological takeaway.',
        },
        items: [
          {
            id: 'w323d2-q1',
            audioText: 'A wellness blog claims espresso drinkers live longer, but the underlying survey never adjusted for smoking rates or healthcare access among participants.',
            question: {
              vi: 'Thiếu sót phương pháp luận chính trong tuyên bố trên là gì?',
              en: 'What is the main methodological flaw in the claim?',
            },
            options: [
              'Participants drank tea instead of espresso',
              'Major confounders like smoking and healthcare access were left uncontrolled',
              'The study lasted too many decades',
              'The researchers used a randomized controlled trial',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Tỷ lệ hút thuốc và khả năng tiếp cận y tế là các biến nhiễu lớn chưa được kiểm soát.',
              en: 'Smoking rates and healthcare access act as unadjusted confounders.',
            },
          },
          {
            id: 'w323d2-q2',
            audioText: 'City crime fell six months after a new app launched, yet neighboring towns without the app saw the exact same seasonal decline.',
            question: {
              vi: 'Dữ liệu từ các thị trấn lân cận giúp chỉ ra điều gì?',
              en: 'What do the neighboring towns reveal?',
            },
            options: [
              'The app caused crime to drop regionally',
              'Neighboring towns serve as a counterfactual showing the decline happened anyway',
              'The app only works during winter months',
              'Crime statistics were fabricated by journalists',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Các thị trấn không dùng ứng dụng đóng vai trò mốc phản chứng (counterfactual), cho thấy mức giảm theo mùa tự nhiên.',
              en: 'The neighboring towns act as a counterfactual baseline, indicating the app did not drive the drop.',
            },
          },
          {
            id: 'w323d2-q3',
            audioText: 'When analysts mined five hundred economic indicators against rainfall, twenty-five looked statistically significant purely by random chance.',
            question: {
              vi: 'Vì sao các mối liên hệ này nhiều khả năng là ngẫu nhiên giả tạo (spurious)?',
              en: 'Why are those twenty-five findings likely spurious?',
            },
            options: [
              'Testing hundreds of variables guarantees false positives by chance alone',
              'Rainfall cannot be measured quantitatively',
              'Economic indicators always move linearly',
              'Five hundred variables is too small a dataset to test',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Khi thử hàng trăm biến cùng lúc, một tỷ lệ nhất định sẽ có vẻ có ý nghĩa thống kê hoàn toàn do ngẫu nhiên.',
              en: 'Testing hundreds of variables at once produces false positives by sheer chance.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'study-design-statistical-power',
      title: {
        vi: 'Đọc vị chất lượng nghiên cứu: Thiên lệch, Cỡ mẫu & Tái lập',
        en: 'Evaluating Study Quality: Bias, Power & Replication',
      },
      subtitle: {
        vi: 'sample bias, statistical power, replicability, peer review',
        en: 'Separate robust findings from fragile one-off studies',
      },
      goal: {
        vi: 'Đánh giá độ tin cậy của một bài báo khoa học dựa vào tính đại diện của mẫu, lực thống kê và khả năng tái lập.',
        en: 'Judge scientific reliability using sample representativeness, statistical power, and replication records.',
      },
      intro: {
        vi: 'Không phải mọi nghiên cứu "được bình duyệt" (peer-reviewed) đều có sức nặng như nhau. Một thử nghiệm cỡ mẫu nhỏ dễ phóng đại hiệu ứng. Ngày 3 giúp bạn đọc vị chất lượng bằng chứng như một nhà nghiên cứu.',
        en: 'Not every peer-reviewed paper deserves equal weight. Small, underpowered trials frequently exaggerate effect sizes. Day 3 teaches the C1 language of experimental rigor and replication.',
      },
      vocab: [
        {
          en: 'sample bias',
          ipa: '/ˈsæm.pəl ˈbaɪ.əs/',
          vi: 'sai lệch chọn mẫu',
          example: 'Recruiting volunteers exclusively from university campuses introduces severe sample bias.',
          exampleVi: 'Việc tuyển tình nguyện viên hoàn toàn từ khuôn viên đại học gây ra sai lệch chọn mẫu nghiêm trọng.',
        },
        {
          en: 'statistical power',
          ipa: '/stəˈtɪs.tɪ.kəl ˈpaʊ.ɚ/',
          vi: 'lực thống kê (khả năng phát hiện hiệu ứng thật nhờ cỡ mẫu đủ lớn)',
          example: 'Trials with low statistical power often miss real effects or inflate false positives.',
          exampleVi: 'Các thử nghiệm có lực thống kê thấp thường bỏ sót tác động thật hoặc thổi phồng dương tính giả.',
        },
        {
          en: 'replicability',
          ipa: '/ˌrep.lɪ.kəˈbɪl.ə.t̬i/',
          vi: 'khả năng tái lập kết quả bởi nhóm độc lập',
          example: 'Independent replicability remains the gold standard before translating lab results into public policy.',
          exampleVi: 'Khả năng tái lập độc lập vẫn là chuẩn mực vàng trước khi chuyển kết quả phòng thí nghiệm thành chính sách công.',
        },
        {
          en: 'peer review',
          ipa: '/pɪr rɪˈvjuː/',
          vi: 'phản biện đồng cấp',
          example: 'Peer review filters out obvious errors, yet it cannot guarantee that raw data are flawless.',
          exampleVi: 'Phản biện đồng cấp giúp lọc các lỗi hiển nhiên, nhưng không thể bảo đảm dữ liệu thô hoàn hảo tuyệt đối.',
        },
      ],
      patterns: [
        {
          en: 'Even after passing [peer review], a small trial lacking [statistical power] awaits independent [replicability] before we generalize.',
          vi: 'Ngay cả khi đã qua [phản biện đồng cấp], một thử nghiệm nhỏ thiếu [lực thống kê] vẫn cần [khả năng tái lập] độc lập trước khi ta khái quát hóa.',
        },
      ],
      pronunciation: [
        {
          sound: 'statistical /stəˈtɪs.tɪ.kəl/ · replicability /ˌrep.lɪ.kəˈbɪl.ə.t̬i/',
          ipa: '/stəˈtɪs.tɪ.kəl · ˌrep.lɪ.kəˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm TIS trong "statistical" và BIL trong "replicability".',
            en: 'Stress TIS in "statistical" and BIL in "replicability".',
          },
          example: 'sample bias · statistical power · replicability · peer review',
        },
      ],
      audioLines: [
        'When reading a headline study, inspect who participated before trusting the headline numbers.',
        'If an online poll skews toward enthusiasts, sample bias invalidates broad population claims.',
        'Similarly, low statistical power makes dramatic early findings fragile when larger labs retest them.',
        'Treat peer review as a starting filter rather than the final word—true confidence grows through replicability.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 3 câu hỏi kiểm tra nhanh khi đọc một nghiên cứu mới.',
          en: 'Listen and list 3 quick audit questions for evaluating any new study.',
        },
      ],
      voicePromptEn: 'Although peer review catches obvious flaws, low statistical power and sample bias undermine replicability.',
      voicePromptVi: 'Mặc dù phản biện đồng cấp phát hiện các lỗi rõ ràng, lực thống kê thấp và sai lệch chọn mẫu vẫn làm suy yếu khả năng tái lập.',
      nextDayTeaser: {
        vi: 'Ngày 4: Diễn đạt bất định & cập nhật niềm tin theo tư duy Bayes!',
        en: 'Day 4: Communicating uncertainty & Bayesian belief updating!',
      },
    },
    {
      dayNumber: 4,
      slug: 'uncertainty-bayesian-updating',
      title: {
        vi: 'Diễn đạt sự bất định & Cập nhật nhận thức theo bằng chứng mới',
        en: 'Communicating Uncertainty & Updating Beliefs',
      },
      subtitle: {
        vi: 'probabilistic, Bayesian, caveat, consensus',
        en: 'Speak accurately about confidence intervals without sounding vague',
      },
      goal: {
        vi: 'Trình bày nhận định theo xác suất (probabilistic) và điều chỉnh quan điểm một cách điềm tĩnh khi có dữ liệu mới.',
        en: 'Express probabilistic confidence and update positions calmly as new evidence arrives.',
      },
      intro: {
        vi: 'Khoa học hiếm khi nói "chắc chắn 100%" hay "vô dụng hoàn toàn". Người sử dụng tiếng Anh chuẩn C1 biết diễn đạt ranh giới bất định (caveat) và đồng thuận khoa học (consensus) mà vẫn giữ được sự thuyết phục.',
        en: 'Science operates in probabilities rather than absolutes. Today you master C1 phrasing for stating caveats, expressing probabilistic estimates, and updating priors transparently.',
      },
      vocab: [
        {
          en: 'probabilistic',
          ipa: '/ˌprɑː.bə.bəˈlɪs.tɪk/',
          vi: 'mang tính xác suất (thay vì khẳng định tuyệt đối)',
          example: 'Climate projections are inherently probabilistic, offering ranges rather than single fixed dates.',
          exampleVi: 'Các dự báo khí hậu vốn mang tính xác suất, đưa ra khoảng dao động thay vì một ngày cố định duy nhất.',
        },
        {
          en: 'Bayesian',
          ipa: '/ˈbeɪ.zi.ən/',
          vi: 'theo tư duy Bayes (cập nhật xác suất dựa trên bằng chứng mới)',
          example: 'Taking a Bayesian approach means adjusting your prior estimate proportionally when solid data arrive.',
          exampleVi: 'Tiếp cận theo tư duy Bayes nghĩa là điều chỉnh ước lượng ban đầu tương xứng khi có dữ liệu vững chắc mới.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.ɑːt/',
          vi: 'điều kiện lưu ý, ngoại lệ giới hạn phạm vi kết luận',
          example: 'The vaccine trial showed strong efficacy, with the caveat that long-term immunity data are still maturing.',
          exampleVi: 'Thử nghiệm vắc-xin cho thấy hiệu quả cao, với lưu ý rằng dữ liệu miễn dịch dài hạn vẫn đang tiếp tục được theo dõi.',
        },
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận (của đa số giới chuyên môn)',
          example: 'Scientific consensus emerges when independent lines of evidence converge on the same conclusion.',
          exampleVi: 'Sự đồng thuận khoa học hình thành khi nhiều hướng bằng chứng độc lập cùng hội tụ về một kết luận.',
        },
      ],
      patterns: [
        {
          en: 'While current [consensus] points toward [X], any [probabilistic] forecast carries the [caveat] that new data could shift estimates.',
          vi: 'Dù [đồng thuận] hiện tại nghiêng về [X], mọi dự báo [mang tính xác suất] đều đi kèm [lưu ý] rằng dữ liệu mới có thể làm dịch chuyển ước lượng.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.ɑːt/ · consensus /kənˈsen.səs/',
          ipa: '/ˈkæv.i.ɑːt · kənˈsen.səs/',
          tip: {
            vi: 'Đọc "caveat" 3 âm tiết: KAV-ee-aht, không đọc thành "kay-veet".',
            en: 'Pronounce "caveat" with three syllables: KAV-ee-aht.',
          },
          example: 'probabilistic · Bayesian · caveat · consensus',
        },
      ],
      audioLines: [
        'Good scientists rarely deal in binary certainties; they issue probabilistic estimates bounded by confidence intervals.',
        'Stating an explicit caveat does not weaken your argument—it signals intellectual honesty.',
        'In a Bayesian spirit, changing your mind after stronger evidence appears is a mark of rigor, not inconsistency.',
        'Over decades, converging methods solidify into a durable scientific consensus.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành thêm 1 "caveat" lịch sự vào một nhận định khoa học.',
          en: 'Listen and practice attaching one clear caveat to a scientific claim.',
        },
      ],
      voicePromptEn: 'Scientific consensus relies on probabilistic evidence and Bayesian updating, always paired with honest caveats.',
      voicePromptVi: 'Đồng thuận khoa học dựa trên bằng chứng xác suất và cập nhật theo tư duy Bayes, luôn đi kèm những lưu ý trung thực.',
      nextDayTeaser: {
        vi: 'Ngày 5: Hệ quả ngoài ý muốn & Điểm đòn bẩy trong chính sách!',
        en: 'Day 5: Unintended consequences & system leverage points!',
      },
    },
    {
      dayNumber: 5,
      slug: 'unintended-consequences-policy-systems',
      title: {
        vi: 'Hệ quả ngoài ý muốn & Điểm đòn bẩy trong hệ thống chính sách',
        en: 'Unintended Consequences in Complex Policy Systems',
      },
      subtitle: {
        vi: 'second-order effect, bottleneck, leverage point, resilience',
        en: 'Anticipate ripple effects before launching systemic reforms',
      },
      goal: {
        vi: 'Phân tích tác động bậc hai (second-order effects) và xác định điểm đòn bẩy hiệu quả để tăng sức chống chịu hệ thống.',
        en: 'Analyze second-order effects and identify high-leverage interventions that build resilience.',
      },
      intro: {
        vi: 'Mở rộng đường cao tốc có thể khiến kẹt xe tệ hơn vì kích thích thêm người lái xe—đó là tác động bậc hai. Ngày 5 giúp bạn kết nối tư duy hệ thống với bằng chứng thực nghiệm để bàn về cải cách bền vững.',
        en: 'Widening a highway often worsens congestion by inducing extra driving—a classic second-order effect. Day 5 unites systems mapping and empirical evidence to evaluate systemic reforms.',
      },
      vocab: [
        {
          en: 'second-order effect',
          ipa: '/ˌsek.əndˈɔːr.dɚ ɪˈfekt/',
          vi: 'tác động bậc hai / hệ quả gián tiếp kéo theo',
          example: 'Subsidizing water-intensive crops in arid zones creates the second-order effect of accelerating aquifer depletion.',
          exampleVi: 'Trợ cấp cây trồng tốn nước ở vùng khô hạn tạo ra tác động bậc hai là đẩy nhanh cạn kiệt tầng ngậm nước.',
        },
        {
          en: 'leverage point',
          ipa: '/ˈlev.ɚ.ɪdʒ pɔɪnt/',
          vi: 'điểm đòn bẩy (nơi tác động nhỏ tạo ra chuyển biến lớn cho cả hệ thống)',
          example: 'Transparent energy pricing often serves as a stronger leverage point than voluntary conservation flyers.',
          exampleVi: 'Định giá năng lượng minh bạch thường đóng vai trò điểm đòn bẩy mạnh hơn các tờ rơi kêu gọi tiết kiệm tự nguyện.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'khả năng phục hồi, sức chống chịu trước cú sốc',
          example: 'Hyper-efficient supply chains sometimes sacrifice resilience by eliminating buffer inventories.',
          exampleVi: 'Các chuỗi cung ứng tối ưu hóa quá mức đôi khi hy sinh sức chống chịu vì loại bỏ hoàn toàn hàng tồn kho dự phòng.',
        },
        {
          en: 'perverse incentive',
          ipa: '/pɚˈvɝːs ɪnˈsen.tɪv/',
          vi: 'động lực phản tác dụng (khen thưởng vô tình khuyến khích hành vi xấu)',
          example: 'Paying call centers solely per closed ticket creates a perverse incentive to rush customers off the phone.',
          exampleVi: 'Trả thưởng cho tổng đài viên chỉ theo số phiếu đóng tạo ra động lực phản tác dụng khiến họ vội vã cúp máy.',
        },
      ],
      patterns: [
        {
          en: 'Fixing only the visible [symptom] often triggers [second-order effects]; durable [resilience] comes from targeting the underlying [leverage point].',
          vi: 'Chỉ sửa [triệu chứng] bề nổi thường gây ra [tác động bậc hai]; [sức chống chịu] bền vững đến từ việc tác động đúng [điểm đòn bẩy] cốt lõi.',
        },
      ],
      pronunciation: [
        {
          sound: 'leverage /ˈlev.ɚ.ɪdʒ/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/ˈlev.ɚ.ɪdʒ · rɪˈzɪl.jəns/',
          tip: {
            vi: 'Giọng Mỹ đọc "leverage" là LEV-er-ij (/ˈlev.ɚ.ɪdʒ/), nhấn âm đầu.',
            en: 'In US English, stress LEV in "leverage" (/ˈlev.ɚ.ɪdʒ/).',
          },
          example: 'second-order effect · leverage point · resilience · perverse incentive',
        },
      ],
      audioLines: [
        'Short-term fixes frequently backfire because actors adapt to new rules in unexpected ways.',
        'Whenever metrics become targets, a poorly designed bonus turns into a perverse incentive.',
        'Mapping second-order effects forces teams to ask who shifts behavior once a policy goes live.',
        'True system resilience prefers modest buffers and smart leverage points over brittle optimization.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 ví dụ về "perverse incentive" hoặc "second-order effect" trong công việc.',
          en: 'Listen and record a 1-minute example of a perverse incentive or second-order effect.',
        },
      ],
      voicePromptEn: 'To build system resilience, leaders must watch for perverse incentives and second-order effects rather than chasing brittle efficiency.',
      voicePromptVi: 'Để xây dựng sức chống chịu hệ thống, lãnh đạo cần đề phòng động lực phản tác dụng và tác động bậc hai thay vì chạy theo hiệu suất mong manh.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill – Phản biện nhanh số liệu và thiết kế hệ thống!',
        en: 'Day 6: Speed Drill – Rapidly critiquing flawed evidence & systems!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week323-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Phản biện bằng chứng & Tư duy hệ thống',
        en: 'Speed Drill: Critiquing Claims & Systems Trade-Offs',
      },
      subtitle: {
        vi: 'extrapolate, robust, anecdotal, mitigate',
        en: 'Diagnose flawed causal claims in 8 seconds flat',
      },
      goal: {
        vi: 'Phát hiện và gọi tên lỗi suy luận thống kê hoặc bẫy hệ thống trong thời gian 8 giây.',
        en: 'Identify statistical fallacies and systemic traps within an 8-second response window.',
      },
      intro: {
        vi: 'Chào mừng đến Ngày 6 Tuần 323! Khi nghe một lập luận đáng ngờ trong cuộc họp hay bản tin, bạn không có 5 phút để suy nghĩ—hãy bật ngay phản xạ C1 chính xác trong 8 giây.',
        en: 'Welcome to Day 6! In live meetings, you rarely get five minutes to dissect a shaky chart. Practice naming evidentiary flaws and system risks in 8 seconds.',
      },
      vocab: [
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'ngoại suy (suy rộng vượt ra ngoài phạm vi dữ liệu quan sát)',
          example: 'You cannot safely extrapolate two weeks of pilot numbers onto a five-year national forecast.',
          exampleVi: 'Bạn không thể ngoại suy an toàn từ số liệu thử nghiệm hai tuần sang dự báo quốc gia năm năm.',
        },
        {
          en: 'robust',
          ipa: '/roʊˈbʌst/',
          vi: 'vững chắc, bền vững trước nhiễu loạn hoặc giả định khác nhau',
          example: 'Only findings that remain robust across alternative statistical models deserve major capital.',
          exampleVi: 'Chỉ những kết quả giữ vững trước các mô hình thống kê thay thế mới xứng đáng đầu tư lớn.',
        },
        {
          en: 'anecdotal',
          ipa: '/ˌæn.ɪkˈdoʊ.t̬əl/',
          vi: 'mang tính giai thoại cá biệt (không đủ tính đại diện hệ thống)',
          example: 'Anecdotal praise from three early users is encouraging, yet it cannot replace controlled testing.',
          exampleVi: 'Lời khen cá biệt từ ba người dùng đầu tiên rất đáng khích lệ, nhưng không thể thay thế thử nghiệm có đối chứng.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm thiểu tác động / rủi ro',
          example: 'Redundant suppliers help mitigate cascading delays during regional port closures.',
          exampleVi: 'Nhà cung cấp dự phòng giúp giảm thiểu sự chậm trễ dây chuyền khi cảng khu vực đóng cửa.',
        },
      ],
      patterns: [
        {
          en: 'That claim rests on [anecdotal] stories and over-[extrapolates]; we need [robust] controls to [mitigate] bias.',
          vi: 'Nhận định đó dựa trên chuyện [cá biệt] và [ngoại suy] quá đà; ta cần đối chứng [vững chắc] để [giảm thiểu] thiên lệch.',
        },
      ],
      pronunciation: [
        {
          sound: 'extrapolate /ɪkˈstræp.ə.leɪt/ · anecdotal /ˌæn.ɪkˈdoʊ.t̬əl/',
          ipa: '/ɪkˈstræp.ə.leɪt · ˌæn.ɪkˈdoʊ.t̬əl/',
          tip: {
            vi: 'Nhấn âm STRAP trong "extrapolate" và DOAT trong "anecdotal".',
            en: 'Stress STRAP in "extrapolate" and DOAT in "anecdotal".',
          },
          example: 'extrapolate · robust · anecdotal · mitigate',
        },
      ],
      audioLines: [
        'When someone waves a single success story, politely flag it as anecdotal rather than robust.',
        'Watch closely when forecasts extrapolate short-term spikes across decades.',
        'Name the exact confounder or second-order effect cleanly in one sentence.',
        'Go ahead—hit each 8-second prompt with sharp scientific clarity.',
      ],
      missionSteps: [
        {
          vi: 'Trả lời trôi chảy cả 3 câu Speed Drill trong giới hạn 8 giây.',
          en: 'Deliver crisp responses to all 3 Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Rather than extrapolating from anecdotal wins, wait for robust data to mitigate confirmation bias.',
      voicePromptVi: 'Thay vì ngoại suy từ vài thắng lợi cá biệt, hãy chờ dữ liệu vững chắc để giảm thiểu thiên kiến xác nhận.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai hội đồng thẩm định dữ liệu thử nghiệm cùng Tiến sĩ Kenji Sato!',
        en: 'Day 7: Role-play reviewing flawed trial data with Dr. Kenji Sato!',
      },
      speedDrill: [
        {
          id: 'w323-sd1',
          promptEn: 'A manager cites two glowing customer emails to claim a new workflow doubled productivity. How do you respond?',
          promptVi: 'Một quản lý dẫn hai email khen ngợi để khẳng định quy trình mới tăng gấp đôi năng suất. Bạn phản hồi sao?',
          sampleAnswerEn: 'Those emails are purely anecdotal—without a counterfactual baseline, we cannot claim causal impact.',
          sampleAnswerVi: 'Những email đó chỉ mang tính cá biệt—nếu thiếu mốc đối chứng phản chứng, ta không thể khẳng định tác động nhân quả.',
          targetSeconds: 8,
        },
        {
          id: 'w323-sd2',
          promptEn: 'Why can optimizing a single hospital metric—like emergency wait time—backfire systemically?',
          promptVi: 'Tại sao tối ưu hóa một chỉ số bệnh viện đơn lẻ—như thời gian chờ cấp cứu—lại có thể phản tác dụng hệ thống?',
          sampleAnswerEn: 'It creates a perverse incentive to rush discharges, triggering second-order effects like higher readmissions.',
          sampleAnswerVi: 'Nó tạo động lực phản tác dụng khiến xuất viện vội, kéo theo tác động bậc hai là tỷ lệ tái nhập viện tăng.',
          targetSeconds: 8,
        },
        {
          id: 'w323-sd3',
          promptEn: 'How should an analyst frame a promising pilot study that only tested thirty volunteers?',
          promptVi: 'Một nhà phân tích nên diễn đạt thế nào về nghiên cứu thử nghiệm đầy hứa hẹn nhưng chỉ có 30 tình nguyện viên?',
          sampleAnswerEn: 'Present it with an explicit caveat about low statistical power and await independent replicability.',
          sampleAnswerVi: 'Hãy trình bày kèm lưu ý rõ ràng về lực thống kê thấp và chờ khả năng tái lập độc lập.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week323-roleplay',
      title: {
        vi: 'Nhập vai: Thẩm định dữ liệu nghiên cứu trước khi công bố',
        en: 'Role-Play: Reviewing Flawed Trial Data in a Research Panel',
      },
      subtitle: {
        vi: 'pre-registration, cherry-pick, methodological, revise',
        en: 'Push back diplomatically on weak evidence in 6 turns',
      },
      goal: {
        vi: 'Phản biện khéo léo một bản báo cáo thử nghiệm có thiên lệch chọn mẫu và thiếu đối chứng mà vẫn giữ tinh thần hợp tác khoa học.',
        en: 'Critique sample bias, missing counterfactuals, and premature extrapolation diplomatically in a research review.',
      },
      intro: {
        vi: 'Trong buổi họp hội đồng nghiên cứu cùng Tiến sĩ Kenji Sato, nhóm truyền thông muốn công bố ngay kết quả thử nghiệm đầy phấn khích nhưng còn nhiều lỗ hổng. Hãy vận dụng toàn bộ tư duy phản biện C1 để bảo vệ chuẩn mực khoa học.',
        en: 'In today’s review panel with Dr. Kenji Sato, colleagues want to publicize an exciting pilot result despite glaring methodological holes. Use diplomatic C1 precision to uphold evidentiary standards.',
      },
      vocab: [
        {
          en: 'cherry-pick',
          ipa: '/ˈtʃer.i.pɪk/',
          vi: 'chọn lọc thiên lệch (chỉ nhặt dữ liệu có lợi cho giả thuyết)',
          example: 'Reporting only the three best weeks of sales is a textbook way to cherry-pick favorable noise.',
          exampleVi: 'Chỉ báo cáo ba tuần doanh số cao nhất là cách điển hình để chọn lọc thiên lệch nhiễu có lợi.',
        },
        {
          en: 'methodological',
          ipa: '/ˌmeθ.ə.dəˈlɑː.dʒɪ.kəl/',
          vi: 'thuộc về phương pháp luận nghiên cứu',
          example: 'Before praising the headline, the panel flagged three methodological gaps in participant randomization.',
          exampleVi: 'Trước khi ca ngợi kết quả nổi bật, hội đồng đã chỉ ra ba lỗ hổng phương pháp luận trong khâu phân nhóm ngẫu nhiên.',
        },
        {
          en: 'pre-registration',
          ipa: '/ˌpriː.redʒ.əˈstreɪ.ʃən/',
          vi: 'đăng ký trước giả thuyết và phương pháp (trước khi thu thập/chạy dữ liệu)',
          example: 'Study pre-registration prevents researchers from quietly shifting hypotheses after inspecting the numbers.',
          exampleVi: 'Việc đăng ký trước nghiên cứu ngăn các nhà nghiên cứu âm thầm đổi giả thuyết sau khi đã nhìn số liệu.',
        },
        {
          en: 'warranted',
          ipa: '/ˈwɔːr.ən.t̬ɪd/',
          vi: 'có cơ sở chính đáng, hợp lý để kết luận',
          example: 'Broad policy mandates are scarcely warranted until larger trials confirm the effect.',
          exampleVi: 'Các quy định bắt buộc diện rộng khó có cơ sở chính đáng cho đến khi thử nghiệm lớn hơn xác nhận hiệu quả.',
        },
      ],
      patterns: [
        {
          en: 'While the preliminary trend is encouraging, a sweeping claim isn’t [warranted] until we resolve these [methodological] [caveats].',
          vi: 'Mặc dù xu hướng sơ bộ rất đáng khích lệ, một khẳng định rộng lớn chưa [có cơ sở] cho tới khi ta giải quyết các [lưu ý] [phương pháp luận] này.',
        },
      ],
      pronunciation: [
        {
          sound: 'methodological /ˌmeθ.ə.dəˈlɑː.dʒɪ.kəl/ · warranted /ˈwɔːr.ən.t̬ɪd/',
          ipa: '/ˌmeθ.ə.dəˈlɑː.dʒɪ.kəl · ˈwɔːr.ən.t̬ɪd/',
          tip: {
            vi: 'Nhấn âm LODGE trong "methodological" và giữ âm /r/ rõ ở "warranted".',
            en: 'Stress LODGE in "methodological" and keep the initial /wɔːr/ rounded in "warranted".',
          },
          example: 'cherry-pick · methodological · pre-registration · warranted',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Dr. Kenji Sato', text: 'PR wants to announce a forty-percent productivity jump from our pilot—are you comfortable signing off?' },
        { speaker: 'B', speakerLabel: 'Lead Reviewer', text: 'Honestly, a forty-percent headline isn’t warranted yet given the sample bias in volunteer sign-ups.' },
        { speaker: 'A', speakerLabel: 'Dr. Kenji Sato', text: 'What if we frame it around the top-performing subgroup that hit that mark?' },
        { speaker: 'B', speakerLabel: 'Lead Reviewer', text: 'That risks looking like we cherry-picked outcomes outside our pre-registration plan.' },
        { speaker: 'A', speakerLabel: 'Dr. Kenji Sato', text: 'Good catch. Should we delay release until the control group finishes?' },
        { speaker: 'B', speakerLabel: 'Lead Reviewer', text: 'Yes—let’s wait for the counterfactual baseline and publish with transparent methodological caveats.' },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại mẫu và đóng vai Người thẩm định chính bảo vệ chuẩn mực bằng chứng qua 6 lượt đối thoại.',
          en: 'Listen to the 6-line dialogue and complete the role-play defending scientific rigor.',
        },
      ],
      voicePromptEn: 'Sweeping claims are not warranted when a study lacks a counterfactual baseline and shows methodological caveats.',
      voicePromptVi: 'Những khẳng định rộng lớn không có cơ sở chính đáng khi nghiên cứu thiếu mốc phản chứng và còn nhiều lưu ý về phương pháp luận.',
      nextDayTeaser: {
        vi: 'Tuần 324: Quy hoạch đô thị thông minh & Kiến trúc bền vững!',
        en: 'Week 324: Smart Urban Planning & Sustainable Architecture!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp thẩm định nghiên cứu nội bộ cùng Tiến sĩ Kenji Sato trước khi phát hành thông cáo báo chí.',
          en: 'Internal evidence-review meeting with Dr. Kenji Sato prior to issuing a public press release.',
        },
        partnerName: 'Dr. Kenji Sato',
        learnerRole: 'Trưởng nhóm Thẩm định Phương pháp (Lead Methodology Reviewer)',
        lines: [
          {
            speaker: 'partner',
            en: 'Communications is eager to publish our pilot showing a forty-percent drop in burnout. Ready to sign off on the release?',
            vi: 'Bộ phận truyền thông rất muốn công bố kết quả thử nghiệm giảm 40% kiệt sức. Bạn sẵn sàng duyệt thông cáo chưa?',
          },
          {
            speaker: 'learner',
            en: 'Not quite yet—I think that headline isn’t warranted until we address sample bias and add a proper counterfactual control group.',
            vi: 'Vẫn chưa hẳn—tôi cho rằng tít bài đó chưa có cơ sở cho tới khi ta xử lý sai lệch chọn mẫu và bổ sung nhóm đối chứng phản chứng chuẩn.',
            hint: {
              vi: 'Dùng "warranted", "sample bias" và "counterfactual".',
              en: 'Use "warranted", "sample bias", and "counterfactual".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair point, though the executive team loves that number. Could we just highlight the two departments where the drop was steepest?',
            vi: 'Có lý, nhưng ban lãnh đạo rất thích con số đó. Ta chỉ nêu nổi bật hai phòng ban có mức giảm sâu nhất được không?',
          },
          {
            speaker: 'learner',
            en: 'Doing that would look like we cherry-picked favorable noise and deviated from our pre-registration protocol, which weakens credibility.',
            vi: 'Làm vậy sẽ trông như chúng ta chọn lọc thiên lệch kết quả có lợi và đi chệch khỏi kế hoạch đăng ký trước, làm giảm uy tín.',
            hint: {
              vi: 'Dùng "cherry-picked" và "pre-registration".',
              en: 'Use "cherry-picked" and "pre-registration".',
            },
          },
          {
            speaker: 'partner',
            en: 'True—we definitely want the findings to survive peer review. How should we frame the interim summary instead?',
            vi: 'Đúng vậy—chúng ta chắc chắn muốn kết quả đứng vững qua phản biện đồng cấp. Vậy ta nên diễn đạt tóm tắt tạm thời thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Present the figures as probabilistic interim trends, attach clear methodological caveats, and wait for full replication before scaling.',
            vi: 'Hãy trình bày số liệu như xu hướng tạm thời mang tính xác suất, gắn kèm lưu ý phương pháp luận rõ ràng và chờ tái lập đầy đủ trước khi nhân rộng.',
            hint: {
              vi: 'Dùng "probabilistic", "methodological caveats" và "replication".',
              en: 'Use "probabilistic", "methodological caveats", and "replication".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w323-c1',
          label: { vi: 'Thuật ngữ phương pháp luận khoa học', en: 'Methodological & systems vocabulary' },
          description: { vi: 'Dùng chuẩn xác sample bias, counterfactual, cherry-pick, pre-registration, probabilistic.', en: 'Applied sample bias, counterfactual, cherry-pick, pre-registration, and probabilistic cleanly.' },
          maxPoints: 5,
        },
        {
          id: 'w323-c2',
          label: { vi: 'Phản biện khéo léo & giải pháp xây dựng', en: 'Diplomatic pushback & constructive framing' },
          description: { vi: 'Từ chối công bố vội vàng một cách tôn trọng và đề xuất cách trình bày minh bạch.', en: 'Pushed back tactfully while proposing a transparent interim alternative.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_324 = buildWeekLessons({
  weekNumber: 324,
  level: 'Level B2→C1',
  weekTitleVi: 'Quy hoạch đô thị thông minh & Kiến trúc bền vững',
  weekTitleEn: 'Smart Urban Planning & Sustainable Architecture',
  days: [
    {
      dayNumber: 1,
      slug: 'fifteen-minute-city-transit-oriented',
      title: {
        vi: 'Đô thị định hướng giao thông công cộng & Mô hình 15 phút',
        en: 'Transit-Oriented Development & the 15-Minute City',
      },
      subtitle: {
        vi: 'zoning, mixed-use, walkability, transit-oriented',
        en: 'Analyze how land-use rules shape daily mobility and carbon footprints',
      },
      goal: {
        vi: 'Giải thích cách quy hoạch sử dụng đất hỗn hợp (mixed-use) và định hướng giao thông công cộng giúp giảm phụ thuộc xe cá nhân.',
        en: 'Explain how mixed-use zoning and transit-oriented planning curb car dependency.',
      },
      intro: {
        vi: 'Tắc đường không chỉ là bài toán mở rộng mặt đường mà là hệ quả của quy hoạch tách biệt khu ở khỏi nơi làm việc. Tuần 324 đưa bạn khám phá ngôn ngữ C1 về quy hoạch đô thị bền vững và kiến trúc xanh.',
        en: 'Gridlock is rarely cured by wider highways alone; it stems from separating homes from jobs and shops. Week 324 explores C1 vocabulary for urban form, climate resilience, and sustainable architecture.',
      },
      vocab: [
        {
          en: 'zoning',
          ipa: '/ˈzoʊ.nɪŋ/',
          vi: 'quy hoạch phân khu sử dụng đất',
          example: 'Outdated single-family zoning locks neighborhoods into long car commutes.',
          exampleVi: 'Quy hoạch phân khu nhà đơn lập lỗi thời trói buộc các khu dân cư vào những chuyến đi làm dài bằng ô tô.',
        },
        {
          en: 'mixed-use',
          ipa: '/ˌmɪkstˈjuːs/',
          vi: 'đa chức năng / hỗn hợp (kết hợp nhà ở, thương mại, dịch vụ)',
          example: 'Mixed-use blocks place clinics, grocers, and offices within walking distance of apartments.',
          exampleVi: 'Các khu phố đa chức năng đặt phòng khám, cửa hàng thực phẩm và văn phòng trong tầm đi bộ từ căn hộ.',
        },
        {
          en: 'walkability',
          ipa: '/ˌwɔː.kəˈbɪl.ə.t̬i/',
          vi: 'mức độ thân thiện cho người đi bộ',
          example: 'Shaded sidewalks and safe crossings boost neighborhood walkability while supporting street-level shops.',
          exampleVi: 'Vỉa hè có bóng râm và điểm sang đường an toàn nâng cao tính đi bộ và hỗ trợ cửa hàng mặt phố.',
        },
        {
          en: 'transit-oriented',
          ipa: '/ˈtræn.zɪtˌɔːr.i.en.t̬ɪd/',
          vi: 'định hướng xoay quanh trục giao thông công cộng',
          example: 'Transit-oriented development concentrates housing density directly around rail and bus rapid transit hubs.',
          exampleVi: 'Phát triển định hướng giao thông công cộng tập trung mật độ nhà ở ngay quanh các ga tàu và trạm buýt nhanh.',
        },
      ],
      patterns: [
        {
          en: 'Reforming rigid [zoning] to favor [mixed-use], [transit-oriented] corridors directly elevates [walkability] and cuts household emissions.',
          vi: 'Cải cách [quy hoạch phân khu] cứng nhắc sang các hành lang [đa chức năng], [định hướng giao thông công cộng] giúp nâng trực tiếp [tính đi bộ] và giảm phát thải hộ gia đình.',
        },
      ],
      pronunciation: [
        {
          sound: 'zoning /ˈzoʊ.nɪŋ/ · walkability /ˌwɔː.kəˈbɪl.ə.t̬i/',
          ipa: '/ˈzoʊ.nɪŋ · ˌwɔː.kəˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Giữ âm /z/ rung rõ ở đầu "zoning" và nhấn âm BIL trong "walkability".',
            en: 'Keep the voiced /z/ strong at the start of "zoning" and stress BIL in "walkability".',
          },
          example: 'zoning · mixed-use · walkability · transit-oriented',
        },
      ],
      audioLines: [
        'For decades, postwar zoning separated quiet residential cul-de-sacs from commercial districts.',
        'That sprawl forced households to drive for every errand, inflating congestion and infrastructure costs.',
        'By contrast, transit-oriented neighborhoods cluster mixed-use buildings around reliable rail lines.',
        'High walkability turns daily errands into pleasant ten-minute strolls instead of stressful commutes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đánh giá mức độ "walkability" tại khu phố bạn đang sống.',
          en: 'Listen and evaluate the walkability and zoning mix of your own neighborhood.',
        },
      ],
      voicePromptEn: 'Replacing rigid zoning with mixed-use, transit-oriented blocks improves walkability and curbs car dependency.',
      voicePromptVi: 'Thay thế phân khu cứng nhắc bằng các khu đa chức năng định hướng giao thông công cộng giúp cải thiện khả năng đi bộ và giảm lệ thuộc ô tô.',
      nextDayTeaser: {
        vi: 'Ngày 2: Giảm đảo nhiệt đô thị, đô thị bọt biển & bài kiểm tra nghe!',
        en: 'Day 2: Urban heat islands, sponge cities & listening comprehension!',
      },
    },
    {
      dayNumber: 2,
      slug: 'urban-heat-island-climate-resilience',
      title: {
        vi: 'Chống đảo nhiệt đô thị & Đô thị bọt biển thích ứng khí hậu',
        en: 'Mitigating Urban Heat Islands & Flood Resilience',
      },
      subtitle: {
        vi: 'heat island, permeable, canopy, sponge city',
        en: 'Understand nature-based infrastructure against extreme weather',
      },
      goal: {
        vi: 'Nghe hiểu cách vật liệu thấm nước, tán cây xanh và thiết kế đô thị bọt biển làm mát thành phố và giảm ngập úng.',
        en: 'Follow technical explanations of permeable surfaces, urban canopies, and sponge-city flood mitigation.',
      },
      intro: {
        vi: 'Bê tông và nhựa đường tích tụ nhiệt ban ngày rồi tỏa ra vào ban đêm, biến thành phố thành "đảo nhiệt" nóng hơn vùng quê tới vài độ. Ngày 2 bạn luyện nghe hiểu về các giải pháp hạ tầng xanh chống nóng và chống ngập.',
        en: 'Asphalt and concrete trap daytime heat and repel rainwater, amplifying both summer heatwaves and flash floods. Today you train C1 listening on sponge-city engineering and urban cooling.',
      },
      vocab: [
        {
          en: 'heat island',
          ipa: '/ˈhiːt ˌaɪ.lənd/',
          vi: 'hiệu ứng đảo nhiệt (khu đô thị nóng hơn hẳn vùng nông thôn xung quanh)',
          example: 'Dense dark rooftops intensify the urban heat island effect during prolonged summer heatwaves.',
          exampleVi: 'Mái nhà tối màu dày đặc làm trầm trọng thêm hiệu ứng đảo nhiệt đô thị trong các đợt nắng nóng kéo dài.',
        },
        {
          en: 'permeable',
          ipa: '/ˈpɝː.mi.ə.bəl/',
          vi: 'thấm nước được (vỉa hè/bề mặt cho nước mưa thấm xuống đất)',
          example: 'Replacing sealed asphalt alleys with permeable pavers reduces storm-drain overflow.',
          exampleVi: 'Thay thế các con hẻm trải nhựa kín bằng gạch lát thấm nước giúp giảm quá tải cống thoát mưa.',
        },
        {
          en: 'canopy',
          ipa: '/ˈkæn.ə.pi/',
          vi: 'tán cây xanh che phủ',
          example: 'Expanding the street-level tree canopy lowers pavement temperatures by several degrees.',
          exampleVi: 'Mở rộng tán cây xanh dọc đường phố giúp hạ nhiệt độ mặt đường xuống vài độ.',
        },
        {
          en: 'sponge city',
          ipa: '/ˈspʌndʒ ˈsɪt̬.i/',
          vi: 'đô thị bọt biển (hấp thụ, lưu giữ và tái sử dụng nước mưa tự nhiên)',
          example: 'A sponge city integrates wetland parks and bioswales rather than relying solely on concrete pipes.',
          exampleVi: 'Một đô thị bọt biển tích hợp công viên ngập nước và rãnh sinh học thay vì chỉ dựa vào ống cống bê tông.',
        },
      ],
      patterns: [
        {
          en: 'Combining [permeable] pavements with a continuous tree [canopy] counters the [heat island] effect while advancing [sponge city] goals.',
          vi: 'Kết hợp mặt đường [thấm nước] với [tán cây] liên hoàn giúp chống hiệu ứng [đảo nhiệt] đồng thời thúc đẩy mục tiêu [đô thị bọt biển].',
        },
      ],
      pronunciation: [
        {
          sound: 'permeable /ˈpɝː.mi.ə.bəl/ · canopy /ˈkæn.ə.pi/',
          ipa: '/ˈpɝː.mi.ə.bəl · ˈkæn.ə.pi/',
          tip: {
            vi: 'Nhấn âm PER (/ˈpɝː/) trong "permeable" và âm đầu CAN trong "canopy".',
            en: 'Stress PER in "permeable" and CAN in "canopy".',
          },
          example: 'heat island · permeable · canopy · sponge city',
        },
      ],
      audioLines: [
        'Sealed concrete turns sudden cloudbursts into fast-moving runoff that overwhelms legacy storm sewers.',
        'Sponge-city planners flip that model by weaving permeable plazas and sunken rain gardens directly into streetscapes.',
        'At the same time, reflective roofs and a broader tree canopy directly cool the urban heat island.',
        'Crucially, green infrastructure costs less to maintain over thirty years than oversized concrete culverts.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn trích chuyên đề và hoàn thành bài kiểm tra nghe hiểu.',
          en: 'Listen to the 3 briefing clips and complete the listening quiz.',
        },
      ],
      voicePromptEn: 'Permeable streets and an expanded tree canopy cool the urban heat island while turning districts into a sponge city.',
      voicePromptVi: 'Đường phố thấm nước và tán cây mở rộng giúp làm mát đảo nhiệt đô thị đồng thời biến các quận thành đô thị bọt biển.',
      nextDayTeaser: {
        vi: 'Ngày 3: Carbon hàm ẩn, gỗ khối kỹ thuật & tái sử dụng thích ứng công trình!',
        en: 'Day 3: Embodied carbon, mass timber & adaptive reuse!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn phân tích về quy hoạch thích ứng khí hậu và chọn đáp án đúng.',
          en: 'Listen to each urban-resilience clip and select the correct answer.',
        },
        items: [
          {
            id: 'w324d2-q1',
            audioText: 'Unlike bare asphalt that pushes peak afternoon temperatures upward, shaded streets with an unbroken tree canopy cool air through both shade and evapotranspiration.',
            question: {
              vi: 'Tán cây xanh giúp hạ nhiệt đô thị thông qua hai cơ chế nào?',
              en: 'Through which two mechanisms does a tree canopy cool streets?',
            },
            options: [
              'Reflecting moonlight and blocking winter winds',
              'Providing direct shade and releasing moisture via evapotranspiration',
              'Absorbing noise pollution and generating solar electricity',
              'Sealing soil layers to speed up stormwater runoff',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Cây xanh làm mát không khí vừa nhờ tạo bóng râm trực tiếp vừa nhờ quá trình thoát hơi nước (evapotranspiration).',
              en: 'Trees cool streets through direct shade and moisture-releasing evapotranspiration.',
            },
          },
          {
            id: 'w324d2-q2',
            audioText: 'Instead of rushing every drop of storm rain straight into rivers, sponge-city wetlands capture water on-site to recharge depleted groundwater.',
            question: {
              vi: 'Mục tiêu chính của vùng ngập nước trong mô hình đô thị bọt biển là gì?',
              en: 'What is the main purpose of wetlands in a sponge-city layout?',
            },
            options: [
              'To divert rainwater as rapidly as possible into concrete tunnels',
              'To replace all pedestrian sidewalks with open canals',
              'To retain stormwater locally and replenish underground water tables',
              'To increase surface temperatures during dry seasons',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Công viên ngập nước giữ nước mưa tại chỗ để bổ cập cho mạch nước ngầm đang cạn kiệt.',
              en: 'They capture stormwater on-site to recharge depleted groundwater.',
            },
          },
          {
            id: 'w324d2-q3',
            audioText: 'Low-income districts frequently suffer higher heat-island exposure because historic underinvestment left them with fewer parks and more industrial asphalt.',
            question: {
              vi: 'Vì sao các khu dân cư thu nhập thấp thường chịu hiệu ứng đảo nhiệt nặng hơn?',
              en: 'Why do lower-income districts often experience stronger heat-island exposure?',
            },
            options: [
              'They have higher rooftop altitudes than business centers',
              'Past underinvestment left fewer green parks and heavier asphalt coverage',
              'Residents prefer reflective roofs over shaded streets',
              'Permeable pavers trap more heat than regular asphalt',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thiếu đầu tư hạ tầng xanh trong quá khứ khiến các khu này ít công viên và nhiều bề mặt nhựa đường hơn.',
              en: 'Historic underinvestment left fewer parks and more heat-trapping asphalt.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'embodied-carbon-circular-materials',
      title: {
        vi: 'Carbon hàm ẩn, Gỗ khối kỹ thuật & Tái sử dụng thích ứng',
        en: 'Embodied Carbon, Mass Timber & Adaptive Reuse',
      },
      subtitle: {
        vi: 'embodied carbon, adaptive reuse, lifecycle, retrofit',
        en: 'Evaluate the full climate footprint of building materials',
      },
      goal: {
        vi: 'Phân biệt phát thải vận hành với carbon hàm ẩn trong vật liệu xây dựng và bảo vệ giải pháp cải tạo, tái sử dụng công trình cũ.',
        en: 'Distinguish operational emissions from embodied carbon and argue for retrofitting or adaptive reuse.',
      },
      intro: {
        vi: 'Một tòa nhà lắp pin mặt trời vẫn có thể gây phát thải khổng lồ nếu người ta phá bỏ công trình cũ để đổ hàng nghìn tấn bê tông mới. Ngày 3 trang bị từ vựng C1 về kiến trúc tuần hoàn và vòng đời vật liệu.',
        en: 'A gleaming solar-powered tower can still carry an enormous climate debt if crews demolish a sound structure and pour fresh concrete. Day 3 explores embodied carbon, retrofitting, and adaptive reuse.',
      },
      vocab: [
        {
          en: 'embodied carbon',
          ipa: '/ɪmˈbɑː.did ˈkɑːr.bən/',
          vi: 'carbon hàm ẩn (phát thải từ khai thác, sản xuất, vận chuyển và thi công vật liệu)',
          example: 'Steel and cement account for a massive share of a skyscraper’s upfront embodied carbon.',
          exampleVi: 'Thép và xi măng chiếm tỷ trọng khổng lồ trong lượng carbon hàm ẩn ban đầu của một tòa nhà chọc trời.',
        },
        {
          en: 'adaptive reuse',
          ipa: '/əˈdæp.tɪv riːˈjuːs/',
          vi: 'tái sử dụng thích ứng (chuyển đổi công năng công trình cũ thay vì đập bỏ)',
          example: 'Transforming obsolete brick warehouses into affordable studios is a textbook example of adaptive reuse.',
          exampleVi: 'Biến các nhà kho gạch cũ kỹ thành căn hộ studio giá phải chăng là ví dụ điển hình của tái sử dụng thích ứng.',
        },
        {
          en: 'lifecycle',
          ipa: '/ˈlaɪf.saɪ.kəl/',
          vi: 'vòng đời toàn phần (từ chế tạo, sử dụng đến tháo dỡ tái chế)',
          example: 'Full lifecycle assessments weigh upfront manufacturing emissions alongside decades of heating and cooling.',
          exampleVi: 'Đánh giá vòng đời toàn phần cân đo phát thải sản xuất ban đầu cùng nhiều thập kỷ sưởi ấm và làm mát.',
        },
        {
          en: 'retrofit',
          ipa: '/ˈret.roʊ.fɪt/',
          vi: 'cải tạo nâng cấp (lắp thêm hệ thống tiết kiệm năng lượng cho công trình hiện hữu)',
          example: 'A deep thermal retrofit with triple-glazed windows slashes energy bills without demolishing historic facades.',
          exampleVi: 'Cải tạo cách nhiệt sâu bằng cửa kính ba lớp cắt giảm mạnh hóa đơn năng lượng mà không cần phá bỏ mặt tiền lịch sử.',
        },
      ],
      patterns: [
        {
          en: 'When you account for [embodied carbon] across a building’s [lifecycle], an energy [retrofit] or [adaptive reuse] often beats new construction.',
          vi: 'Khi tính đến [carbon hàm ẩn] xuyên suốt [vòng đời] công trình, việc [cải tạo nâng cấp] năng lượng hoặc [tái sử dụng thích ứng] thường vượt trội hơn xây mới.',
        },
      ],
      pronunciation: [
        {
          sound: 'embodied /ɪmˈbɑː.did/ · retrofit /ˈret.roʊ.fɪt/',
          ipa: '/ɪmˈbɑː.did · ˈret.roʊ.fɪt/',
          tip: {
            vi: 'Nhấn âm BOD trong "embodied" và RET trong "retrofit".',
            en: 'Stress BOD in "embodied" and RET in "retrofit".',
          },
          example: 'embodied carbon · adaptive reuse · lifecycle · retrofit',
        },
      ],
      audioLines: [
        'Green architecture used to obsess solely over operational efficiency—lights, elevators, and air conditioning.',
        'Today architects scrutinize embodied carbon locked into concrete slabs and steel beams before opening day.',
        'Preserving an existing structural frame through adaptive reuse saves decades of carbon payback.',
        'Where demolition is avoided, a smart mechanical retrofit delivers net-zero performance across the full lifecycle.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu lý do vì sao "tòa nhà xanh nhất chính là tòa nhà đã được xây sẵn".',
          en: 'Listen and explain the saying "the greenest building is the one already built."',
        },
      ],
      voicePromptEn: 'Across a building’s full lifecycle, adaptive reuse and thermal retrofits preserve embodied carbon far better than demolition.',
      voicePromptVi: 'Xuyên suốt vòng đời công trình, tái sử dụng thích ứng và cải tạo cách nhiệt bảo toàn carbon hàm ẩn tốt hơn nhiều so với phá dỡ xây mới.',
      nextDayTeaser: {
        vi: 'Ngày 4: Lưới điện thông minh, bản sao số & quyền riêng tư dữ liệu đô thị!',
        en: 'Day 4: Smart grids, digital twins & civic data privacy!',
      },
    },
    {
      dayNumber: 4,
      slug: 'smart-grids-civic-sensor-ethics',
      title: {
        vi: 'Lưới điện thông minh, Bản sao số & Đạo đức dữ liệu đô thị',
        en: 'Smart Grids, Digital Twins & Civic Data Privacy',
      },
      subtitle: {
        vi: 'digital twin, grid load, surveillance, interoperability',
        en: 'Weigh efficiency gains against civic transparency and privacy',
      },
      goal: {
        vi: 'Trình bày lợi ích mô phỏng của bản sao số (digital twin) và lưới điện thông minh, đồng thời cảnh báo rủi ro giám sát quá mức.',
        en: 'Explain how digital twins optimize grid loads while guarding against over-surveillance and vendor lock-in.',
      },
      intro: {
        vi: '"Thành phố thông minh" không chỉ là lắp hàng nghìn camera và cảm biến. Ngày 4 giúp bạn thảo luận về bản sao số (digital twin), cân bằng tải lưới điện và chuẩn tương thích mở để tránh lệ thuộc nhà cung cấp.',
        en: 'A "smart city" is more than sensor hype. Day 4 gives you the C1 vocabulary to debate digital twins, dynamic grid management, interoperability, and privacy safeguards.',
      },
      vocab: [
        {
          en: 'digital twin',
          ipa: '/ˈdɪdʒ.ə.t̬əl twɪn/',
          vi: 'bản sao số (mô hình ảo thời gian thực phản chiếu hạ tầng thật)',
          example: 'Engineers test flood scenarios on a city’s digital twin before breaking ground on pricey seawalls.',
          exampleVi: 'Kỹ sư thử nghiệm các kịch bản ngập lụt trên bản sao số của thành phố trước khi khởi công đê biển đắt đỏ.',
        },
        {
          en: 'grid load',
          ipa: '/ɡrɪd loʊd/',
          vi: 'phụ tải lưới điện',
          example: 'Smart EV chargers stagger overnight top-ups so neighborhood grid load stays well below peak limits.',
          exampleVi: 'Bộ sạc xe điện thông minh giãn thời gian nạp qua đêm để phụ tải lưới điện khu phố luôn dưới ngưỡng đỉnh.',
        },
        {
          en: 'surveillance',
          ipa: '/sɚˈveɪ.ləns/',
          vi: 'sự giám sát',
          example: 'Civic groups demand strict anonymity rules so traffic cameras never morph into dragnet surveillance.',
          exampleVi: 'Các nhóm dân sự yêu cầu quy tắc ẩn danh nghiêm ngặt để camera giao thông không biến tướng thành giám sát đại trà.',
        },
        {
          en: 'interoperability',
          ipa: '/ˌɪn.t̬ɚ.ɑː.pɚ.əˈbɪl.ə.t̬i/',
          vi: 'khả năng tương thích và trao đổi dữ liệu liên hệ thống',
          example: 'Without open interoperability standards, municipal transit sensors cannot share live alerts with emergency crews.',
          exampleVi: 'Nếu thiếu tiêu chuẩn tương thích mở, cảm biến giao thông đô thị không thể chia sẻ cảnh báo trực tiếp cho lực lượng cứu hộ.',
        },
      ],
      patterns: [
        {
          en: 'While a [digital twin] helps balance [grid load], cities need open [interoperability] and clear guardrails against [surveillance].',
          vi: 'Dù [bản sao số] giúp cân bằng [phụ tải lưới điện], các thành phố cần tính [tương thích mở] và hàng rào bảo vệ rõ ràng chống [giám sát].',
        },
      ],
      pronunciation: [
        {
          sound: 'surveillance /sɚˈveɪ.ləns/ · interoperability /ˌɪn.t̬ɚ.ɑː.pɚ.əˈbɪl.ə.t̬i/',
          ipa: '/sɚˈveɪ.ləns · ˌɪn.t̬ɚ.ɑː.pɚ.əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm VEIL trong "surveillance" và BIL trong "interoperability".',
            en: 'Stress VEIL in "surveillance" and BIL in "interoperability".',
          },
          example: 'digital twin · grid load · surveillance · interoperability',
        },
      ],
      audioLines: [
        'A municipal digital twin merges weather feeds, transit telemetry, and power meters into one live simulation.',
        'During heatwaves, utilities dynamically shift grid load by rewarding commercial buildings that pre-cool before noon.',
        'Yet sensor networks fail citizens if proprietary software blocks interoperability across city departments.',
        'Equally vital is public oversight ensuring anonymized environmental tracking never slides into invasive surveillance.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 nguyên tắc bảo vệ quyền riêng tư khi triển khai cảm biến đô thị.',
          en: 'Listen and state one privacy safeguard for civic sensor deployments.',
        },
      ],
      voicePromptEn: 'Open interoperability lets a digital twin balance grid load without turning civic sensors into intrusive surveillance.',
      voicePromptVi: 'Khả năng tương thích mở giúp bản sao số cân bằng phụ tải lưới điện mà không biến cảm biến đô thị thành công cụ giám sát xâm phạm.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài toán công bằng – Nhà ở vừa túi tiền & Chỉnh trang đô thị!',
        en: 'Day 5: Equity in planning – Affordability & green gentrification!',
      },
    },
    {
      dayNumber: 5,
      slug: 'inclusive-housing-gentrification-tradeoffs',
      title: {
        vi: 'Cân bằng mật độ, Nhà ở vừa túi tiền & Chỉnh trang xanh',
        en: 'Balancing Density, Affordability & Green Gentrification',
      },
      subtitle: {
        vi: 'gentrification, inclusionary, displacement, civic commons',
        en: 'Address social equity in sustainable urban redevelopment',
      },
      goal: {
        vi: 'Thảo luận hiện tượng "chỉnh trang xanh" (green gentrification) và các cơ chế chính sách giúp giữ chân cư dân lâu năm.',
        en: 'Analyze green gentrification and policy tools that prevent resident displacement.',
      },
      intro: {
        vi: 'Khi một tuyến tàu điện hoặc công viên ven sông mới mọc lên, giá thuê nhà xung quanh thường tăng vọt, đẩy người lao động thu nhập thấp rời đi. Ngày 5 tổng hợp khía cạnh công bằng xã hội trong quy hoạch đô thị C1.',
        en: 'New parks and light-rail stations often spike local rents, pricing out longtime working families—a paradox called green gentrification. Day 5 prepares you to debate equitable urban design.',
      },
      vocab: [
        {
          en: 'gentrification',
          ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən/',
          vi: 'sự chỉnh trang đô thị làm tăng giá sống và thay đổi thành phần cư dân',
          example: 'Without rent protections, waterfront parks can inadvertently accelerate green gentrification.',
          exampleVi: 'Nếu thiếu biện pháp bảo vệ tiền thuê, các công viên ven sông có thể vô tình đẩy nhanh quá trình chỉnh trang làm tăng giá sống.',
        },
        {
          en: 'inclusionary',
          ipa: '/ɪnˈkluː.ʒən.er.i/',
          vi: 'mang tính hòa nhập (yêu cầu dành tỷ lệ căn hộ giá vừa phải trong dự án mới)',
          example: 'Inclusionary zoning requires developers to reserve twenty percent of new units for moderate-income households.',
          exampleVi: 'Quy hoạch hòa nhập yêu cầu chủ đầu tư dành 20% số căn hộ mới cho các hộ gia đình thu nhập trung bình thấp.',
        },
        {
          en: 'displacement',
          ipa: '/dɪsˈpleɪs.mənt/',
          vi: 'sự bị đẩy bật khỏi nơi sinh sống cũ do chi phí tăng',
          example: 'Community land trusts help insulate longtime shopkeepers and tenants from rapid economic displacement.',
          exampleVi: 'Quỹ đất cộng đồng giúp bảo vệ các chủ tiệm và người thuê lâu năm khỏi nguy cơ bị đẩy khỏi khu vực do chi phí tăng nhanh.',
        },
        {
          en: 'civic commons',
          ipa: '/ˈsɪv.ɪk ˈkɑː.mənz/',
          vi: 'không gian công cộng chung của cộng đồng đô thị',
          example: 'Libraries, shaded plazas, and waterfront promenades thrive as inclusive civic commons open to everyone.',
          exampleVi: 'Thư viện, quảng trường râm mát và lối dạo ven sông phát huy giá trị như những không gian công cộng chung mở cửa cho mọi người.',
        },
      ],
      patterns: [
        {
          en: 'To ensure green investments don’t fuel [gentrification] and [displacement], cities must pair parks with [inclusionary] housing.',
          vi: 'Để bảo đảm các khoản đầu tư xanh không châm ngòi cho [tăng giá đẩy dân] và [mất chỗ ở], thành phố cần ghép công viên với nhà ở [hòa nhập].',
        },
      ],
      pronunciation: [
        {
          sound: 'gentrification /ˌdʒen.trə.fəˈkeɪ.ʃən/ · inclusionary /ɪnˈkluː.ʒən.er.i/',
          ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən · ɪnˈkluː.ʒən.er.i/',
          tip: {
            vi: 'Nhấn âm KAY trong "gentrification" và CLOO trong "inclusionary".',
            en: 'Stress KAY in "gentrification" and CLOO in "inclusionary".',
          },
          example: 'gentrification · inclusionary · displacement · civic commons',
        },
      ],
      audioLines: [
        'Green upgrades frequently raise neighborhood desirability—and unfortunately trigger sharp rent hikes.',
        'If longtime teachers and transit workers suffer displacement, sustainability starts feeling exclusionary.',
        'Pairing light-rail expansion with inclusionary housing quotas preserves socioeconomic diversity near stations.',
        'Well-funded libraries and parks remain vital civic commons where every resident belongs.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm đoạn trình bày 1 phút về cách giữ công bằng khi xanh hóa khu phố.',
          en: 'Listen and record a 1-minute talk on keeping green urban upgrades equitable.',
        },
      ],
      voicePromptEn: 'Inclusionary housing policies ensure transit upgrades and civic commons do not trigger gentrification and displacement.',
      voicePromptVi: 'Chính sách nhà ở hòa nhập bảo đảm việc nâng cấp giao thông và không gian chung không gây ra chỉnh trang tăng giá và đẩy bật cư dân.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill – Bảo vệ đề xuất kiến trúc & quy hoạch trong 8 giây!',
        en: 'Day 6: Speed Drill – Defending urban sustainability proposals in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week324-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Quy hoạch đô thị & Kiến trúc bền vững',
        en: 'Speed Drill: Defending Urban Sustainability Proposals',
      },
      subtitle: {
        vi: 'decarbonize, density, permeable, equitable',
        en: 'Respond sharply to urban-planning pushback in 8 seconds',
      },
      goal: {
        vi: 'Phản hồi nhanh các câu phản biện phổ biến về mật độ xây dựng, chi phí cải tạo xanh và dữ liệu đô thị.',
        en: 'Counter common pushback on urban density, retrofit costs, and smart-city privacy within 8 seconds.',
      },
      intro: {
        vi: 'Các cuộc họp hội đồng đô thị thường đầy những câu hỏi hóc búa về ngân sách, kẹt xe hay giá nhà. Ngày 6 rèn cho bạn khả năng phản xạ C1 rõ ràng chỉ trong 8 giây.',
        en: 'City council hearings move fast and demand sharp trade-off framing. Practice defending density, embodied-carbon choices, and green resilience in 8-second bursts.',
      },
      vocab: [
        {
          en: 'decarbonize',
          ipa: '/diːˈkɑːr.bə.naɪz/',
          vi: 'khử carbon / giảm mạnh phát thải khí nhà kính',
          example: 'District heating networks help dense neighborhoods decarbonize faster than isolated boilers.',
          exampleVi: 'Mạng lưới sưởi ấm khu vực giúp các khu phố đông đúc khử carbon nhanh hơn nồi hơi đơn lẻ.',
        },
        {
          en: 'density',
          ipa: '/ˈden.sə.t̬i/',
          vi: 'mật độ dân cư / xây dựng',
          example: 'Thoughtful mid-rise density makes frequent transit routes financially self-sustaining.',
          exampleVi: 'Mật độ nhà tầm trung hợp lý giúp các tuyến giao thông công cộng tần suất cao tự cân đối tài chính.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wɪ.t̬ə.bəl/',
          vi: 'công bằng, phân bổ lợi ích hợp lý cho mọi nhóm cư dân',
          example: 'Equitable shade-tree planting prioritizes heat-stressed blocks first.',
          exampleVi: 'Việc trồng cây che bóng công bằng ưu tiên các khu nhà chịu nắng nóng gay gắt trước.',
        },
        {
          en: 'lifecycle cost',
          ipa: '/ˈlaɪf.saɪ.kəl kɔːst/',
          vi: 'tổng chi phí trọn vòng đời',
          example: 'Though green roofs cost more upfront, lower cooling bills improve total lifecycle cost.',
          exampleVi: 'Dù mái xanh tốn kém hơn ban đầu, hóa đơn làm mát thấp hơn giúp cải thiện tổng chi phí vòng đời.',
        },
      ],
      patterns: [
        {
          en: 'Upfront price aside, mid-rise [density] and green [retrofits] cut [lifecycle costs] while keeping growth [equitable].',
          vi: 'Bỏ qua chi phí ban đầu, [mật độ] tầm trung và [cải tạo] xanh cắt giảm [chi phí vòng đời] đồng thời giữ sự tăng trưởng [công bằng].',
        },
      ],
      pronunciation: [
        {
          sound: 'decarbonize /diːˈkɑːr.bə.naɪz/ · equitable /ˈek.wɪ.t̬ə.bəl/',
          ipa: '/diːˈkɑːr.bə.naɪz · ˈek.wɪ.t̬ə.bəl/',
          tip: {
            vi: 'Nhấn âm CAR trong "decarbonize" và âm đầu EK trong "equitable".',
            en: 'Stress CAR in "decarbonize" and the first syllable EK in "equitable".',
          },
          example: 'decarbonize · density · equitable · lifecycle cost',
        },
      ],
      audioLines: [
        'When critics equate density with crowding, reframe it around walkability and transit viability.',
        'When budgets tighten, compare upfront construction fees against thirty-year lifecycle costs.',
        'Connect environmental upgrades directly to public health and equitable cooling.',
        'Take a breath and deliver each 8-second rebuttal crisply.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu phản xạ Speed Drill trong giới hạn 8 giây.',
          en: 'Complete all 3 urban-planning Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Thoughtful mid-rise density helps cities decarbonize while lowering lifecycle costs in an equitable way.',
      voicePromptVi: 'Mật độ tầm trung hợp lý giúp các thành phố khử carbon đồng thời giảm chi phí vòng đời một cách công bằng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai thẩm định thiết kế khu đô thị Net-Zero cùng Kiến trúc sư Claire Dubois!',
        en: 'Day 7: Role-play a municipal design review for a Net-Zero district!',
      },
      speedDrill: [
        {
          id: 'w324-sd1',
          promptEn: 'A resident worries that rezoning for mid-rise apartments will worsen traffic. How do you reply?',
          promptVi: 'Một cư dân lo ngại việc điều chỉnh phân khu cho căn hộ tầm trung sẽ làm kẹt xe nặng hơn. Bạn trả lời sao?',
          sampleAnswerEn: 'Pairing mixed-use density with transit-oriented hubs improves walkability and reduces daily car trips.',
          sampleAnswerVi: 'Kết hợp mật độ đa chức năng với đầu mối giao thông công cộng giúp tăng khả năng đi bộ và giảm số chuyến ô tô hằng ngày.',
          targetSeconds: 8,
        },
        {
          id: 'w324-sd2',
          promptEn: 'Why might renovating an aging concrete warehouse beat tearing it down for a sleek new glass tower?',
          promptVi: 'Tại sao cải tạo một nhà kho bê tông cũ có thể tốt hơn đập bỏ để xây tháp kính mới bóng bẩy?',
          sampleAnswerEn: 'Adaptive reuse and thermal retrofits avoid massive upfront embodied carbon while lowering lifecycle costs.',
          sampleAnswerVi: 'Tái sử dụng thích ứng và cải tạo cách nhiệt tránh được lượng carbon hàm ẩn khổng lồ ban đầu và giảm chi phí vòng đời.',
          targetSeconds: 8,
        },
        {
          id: 'w324-sd3',
          promptEn: 'How can a city keep a new riverside park from driving longtime tenants out of the neighborhood?',
          promptVi: 'Làm sao thành phố ngăn một công viên ven sông mới khỏi việc đẩy người thuê lâu năm rời khỏi khu phố?',
          sampleAnswerEn: 'Pair the park with inclusionary zoning and community land trusts to prevent green gentrification and displacement.',
          sampleAnswerVi: 'Hãy ghép công viên với quy hoạch hòa nhập và quỹ đất cộng đồng để ngăn chỉnh trang tăng giá và mất chỗ ở.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week324-roleplay',
      title: {
        vi: 'Nhập vai: Hội đồng thẩm định thiết kế Khu đô thị Net-Zero',
        en: 'Role-Play: Municipal Design Review for a Net-Zero District',
      },
      subtitle: {
        vi: 'passive cooling, stakeholder, modular, resilient',
        en: 'Negotiate architecture, flood resilience, and equity in 6 turns',
      },
      goal: {
        vi: 'Thảo luận và chốt phương án thiết kế khu đô thị bền vững cân bằng giữa carbon hàm ẩn, chống ngập và tính hòa nhập.',
        en: 'Negotiate a net-zero district plan balancing embodied carbon, sponge-city drainage, and affordable housing.',
      },
      intro: {
        vi: 'Bạn là Trưởng dự án Quy hoạch Đô thị đang rà soát bản thiết kế khu phố không phát thải ròng (Net-Zero) cùng Kiến trúc sư trưởng Claire Dubois. Hãy phối hợp hài hòa giữa kỹ thuật, chi phí và cộng đồng!',
        en: 'You are the Urban Planning Lead reviewing a net-zero district blueprint with Chief Architect Claire Dubois. Align on low-carbon materials, flood resilience, and social equity.',
      },
      vocab: [
        {
          en: 'passive cooling',
          ipa: '/ˈpæs.ɪv ˈkuː.lɪŋ/',
          vi: 'làm mát thụ động (tận dụng hướng gió, che nắng, thông gió tự nhiên không tốn điện)',
          example: 'Deep overhangs and cross-ventilation deliver passive cooling before mechanical chillers ever turn on.',
          exampleVi: 'Mái đua sâu và thông gió chéo mang lại khả năng làm mát thụ động trước khi máy lạnh cần khởi động.',
        },
        {
          en: 'modular',
          ipa: '/ˈmɑː.dʒə.lɚ/',
          vi: 'theo mô-đun lắp ghép',
          example: 'Prefabricated modular mass-timber panels cut site waste and speed up assembly.',
          exampleVi: 'Các tấm gỗ khối lắp ghép theo mô-đun chế tạo sẵn giúp giảm rác thải công trường và đẩy nhanh thi công.',
        },
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɑːf/',
          vi: 'sự đánh đổi (giữa hai mục tiêu cạnh tranh)',
          example: 'Every facade choice involves a trade-off between daylight gain and summer glare.',
          exampleVi: 'Mọi lựa chọn mặt dựng đều đòi hỏi sự đánh đổi giữa ánh sáng tự nhiên và độ chói mùa hè.',
        },
        {
          en: 'resilient',
          ipa: '/rɪˈzɪl.jənt/',
          vi: 'có sức chống chịu cao trước biến đổi khí hậu',
          example: 'Elevated electrical rooms make riverside apartment blocks far more flood-resilient.',
          exampleVi: 'Phòng kỹ thuật điện đặt trên cao giúp các tòa chung cư ven sông chống chịu lũ tốt hơn nhiều.',
        },
      ],
      patterns: [
        {
          en: 'To resolve that [trade-off], combining [passive cooling] with [modular] timber cuts [embodied carbon] and keeps the block [resilient].',
          vi: 'Để giải quyết [sự đánh đổi] đó, việc kết hợp [làm mát thụ động] với gỗ [mô-đun] giúp cắt giảm [carbon hàm ẩn] và giữ cho khu phố [chống chịu tốt].',
        },
      ],
      pronunciation: [
        {
          sound: 'modular /ˈmɑː.dʒə.lɚ/ · resilient /rɪˈzɪl.jənt/',
          ipa: '/ˈmɑː.dʒə.lɚ · rɪˈzɪl.jənt/',
          tip: {
            vi: 'Đọc rõ âm /dʒ/ (như chữ j) ở giữa "modular": MOD-juh-ler.',
            en: 'Articulate the /dʒ/ sound cleanly in "modular": MOD-juh-ler.',
          },
          example: 'passive cooling · modular · trade-off · resilient',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Claire Dubois', text: 'Our initial plaza used all-glass towers, yet summer heat modeling flagged serious cooling loads.' },
        { speaker: 'B', speakerLabel: 'Planning Lead', text: 'Let’s shift to shaded facades with passive cooling and modular mass timber to cut embodied carbon too.' },
        { speaker: 'A', speakerLabel: 'Claire Dubois', text: 'Agreed—and how should we handle extreme monsoon runoff along the central avenue?' },
        { speaker: 'B', speakerLabel: 'Planning Lead', text: 'Sponge-city bioswales paired with permeable pavers will keep the district flood-resilient.' },
        { speaker: 'A', speakerLabel: 'Claire Dubois', text: 'One last concern: won’t those green amenities push rents out of reach for local families?' },
        { speaker: 'B', speakerLabel: 'Planning Lead', text: 'Not if we lock in inclusionary zoning alongside transit-oriented access from day one.' },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại mẫu 6 lượt và nhập vai Trưởng nhóm Quy hoạch phối hợp cùng Claire Dubois.',
          en: 'Listen to the 6-turn review and complete the role-play with Architect Claire Dubois.',
        },
      ],
      voicePromptEn: 'Combining passive cooling, modular timber, and permeable sponge-city streets keeps the district resilient and equitable.',
      voicePromptVi: 'Kết hợp làm mát thụ động, gỗ mô-đun và đường phố thấm nước kiểu đô thị bọt biển giúp khu phố chống chịu tốt và công bằng.',
      nextDayTeaser: {
        vi: 'Tuần 325: Thiết kế sản phẩm lấy con người làm trung tâm!',
        en: 'Week 325: Human-Centered Product & UX Design!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi rà soát bản thiết kế khu đô thị Net-Zero giữa bạn và Kiến trúc sư trưởng Claire Dubois.',
          en: 'Municipal design review for a net-zero waterfront district with Chief Architect Claire Dubois.',
        },
        partnerName: 'Claire Dubois',
        learnerRole: 'Trưởng nhóm Quy hoạch Đô thị (Urban Planning Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to the design review. Our first draft features sleek glass facades, though energy models warn of intense summer cooling loads.',
            vi: 'Chào mừng đến buổi rà soát thiết kế. Bản nháp đầu có mặt dựng kính rất đẹp, nhưng mô hình năng lượng cảnh báo tải làm mát mùa hè rất cao.',
          },
          {
            speaker: 'learner',
            en: 'Glass creates a tough trade-off with heat islands. Let’s incorporate passive cooling overhangs and modular timber to lower embodied carbon as well.',
            vi: 'Kính tạo ra sự đánh đổi lớn với hiệu ứng đảo nhiệt. Hãy đưa vào mái che làm mát thụ động và gỗ mô-đun để giảm cả carbon hàm ẩn nữa.',
            hint: {
              vi: 'Dùng "trade-off", "passive cooling", "modular" và "embodied carbon".',
              en: 'Use "trade-off", "passive cooling", "modular", and "embodied carbon".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart adjustment. Next, heavy storms flooded this waterfront twice last decade—how do we keep drainage resilient without giant concrete walls?',
            vi: 'Điều chỉnh rất hay. Tiếp theo, bão lớn từng làm ngập khu ven sông này hai lần thập kỷ qua—làm sao giữ thoát nước bền vững mà không xây tường bê tông khổng lồ?',
          },
          {
            speaker: 'learner',
            en: 'We can apply sponge-city principles: install permeable plazas, rain gardens, and an expanded tree canopy to absorb runoff naturally.',
            vi: 'Ta có thể áp dụng nguyên tắc đô thị bọt biển: lắp quảng trường thấm nước, vườn mưa và tán cây mở rộng để hấp thụ nước chảy tràn tự nhiên.',
            hint: {
              vi: 'Dùng "sponge-city", "permeable" và "tree canopy".',
              en: 'Use "sponge-city", "permeable", and "tree canopy".',
            },
          },
          {
            speaker: 'partner',
            en: 'Love that vision. Still, neighborhood activists worry a green, walkable district will spark gentrification and price out residents.',
            vi: 'Rất thích tầm nhìn đó. Tuy vậy các nhà hoạt động địa phương lo khu phố xanh, dễ đi bộ sẽ làm tăng giá nhà và đẩy cư dân đi.',
          },
          {
            speaker: 'learner',
            en: 'We will prevent displacement by tying the transit-oriented zoning permit to binding inclusionary housing quotas from day one.',
            vi: 'Chúng ta sẽ ngăn việc đẩy bật cư dân bằng cách gắn giấy phép quy hoạch định hướng giao thông công cộng với hạn mức nhà ở hòa nhập bắt buộc ngay từ đầu.',
            hint: {
              vi: 'Dùng "displacement", "transit-oriented" và "inclusionary".',
              en: 'Use "displacement", "transit-oriented", and "inclusionary".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w324-c1',
          label: { vi: 'Thuật ngữ quy hoạch & kiến trúc xanh', en: 'Urban planning & green architecture lexis' },
          description: { vi: 'Dùng đúng passive cooling, embodied carbon, permeable, inclusionary, displacement.', en: 'Used passive cooling, embodied carbon, permeable, inclusionary, and displacement naturally.' },
          maxPoints: 5,
        },
        {
          id: 'w324-c2',
          label: { vi: 'Tư duy dung hòa kỹ thuật & công bằng', en: 'Integrating engineering with social equity' },
          description: { vi: 'Kết hợp giải pháp môi trường với cơ chế bảo vệ cộng đồng địa phương.', en: 'Connected climate resilience directly to affordability safeguards.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_325 = buildWeekLessons({
  weekNumber: 325,
  level: 'Level B2→C1',
  weekTitleVi: 'Thiết kế sản phẩm lấy con người làm trung tâm',
  weekTitleEn: 'Human-Centered Product & UX Design',
  days: [
    {
      dayNumber: 1,
      slug: 'problem-framing-ethnographic-discovery',
      title: {
        vi: 'Khám phá dân tộc học & Tái định khung vấn đề cốt lõi',
        en: 'Ethnographic Discovery & Reframing the Core Problem',
      },
      subtitle: {
        vi: 'ethnographic, mental model, latent need, cognitive load',
        en: 'Uncover unspoken user habits before sketching features',
      },
      goal: {
        vi: 'Mô tả cách quan sát thực tế giúp phát hiện nhu cầu tiềm ẩn, hiểu mô hình tư duy của người dùng và giảm tải nhận thức.',
        en: 'Explain how field observation reveals latent needs, user mental models, and cognitive load bottlenecks.',
      },
      intro: {
        vi: 'Nhiều sản phẩm công nghệ thất bại không phải vì lập trình kém, mà vì giải quyết sai vấn đề. Tuần 325 đưa bạn vào thế giới thiết kế sản phẩm lấy con người làm trung tâm (HCD) với ngôn ngữ chuyên sâu của UX Researcher và Product Designer chuẩn C1.',
        en: 'Great products rarely start with feature checklists—they start by observing real human friction. Week 325 builds your C1 fluency in human-centered discovery, inclusive UX, and ethical product strategy.',
      },
      vocab: [
        {
          en: 'ethnographic',
          ipa: '/ˌeθ.nəˈɡræf.ɪk/',
          vi: 'thuộc về nghiên cứu dân tộc học (quan sát người dùng trong bối cảnh thật)',
          example: 'Ethnographic shadowing revealed that nurses wrote medication notes on paper tape before typing them later.',
          exampleVi: 'Việc quan sát thực địa cho thấy y tá ghi chú thuốc lên băng dính giấy rồi mới nhập máy sau.',
        },
        {
          en: 'mental model',
          ipa: '/ˈmen.t̬əl ˈmɑː.dəl/',
          vi: 'mô hình tư duy (cách người dùng hình dung hệ thống vận hành)',
          example: 'When navigation labels clash with a user’s mental model, even clean interfaces feel baffling.',
          exampleVi: 'Khi nhãn điều hướng xung đột với mô hình tư duy của người dùng, ngay cả giao diện đẹp cũng trở nên khó hiểu.',
        },
        {
          en: 'latent need',
          ipa: '/ˈleɪ.tənt niːd/',
          vi: 'nhu cầu tiềm ẩn (người dùng chưa tự diễn đạt thành lời)',
          example: 'Watching workarounds exposed a latent need for offline syncing during hospital elevator rides.',
          exampleVi: 'Quan sát các mẹo xử lý tạm thời đã phơi bày nhu cầu tiềm ẩn về đồng bộ ngoại tuyến khi đi thang máy bệnh viện.',
        },
        {
          en: 'cognitive load',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv loʊd/',
          vi: 'tải nhận thức (lượng nỗ lực trí óc phải bỏ ra để xử lý thông tin)',
          example: 'Consolidating twelve settings into three smart presets dramatically lowers cognitive load.',
          exampleVi: 'Gộp mười hai tùy chỉnh thành ba cấu hình thông minh giúp giảm mạnh tải nhận thức.',
        },
      ],
      patterns: [
        {
          en: 'By conducting [ethnographic] observation rather than leading surveys, teams uncover [latent needs] and align with users’ [mental models].',
          vi: 'Nhờ thực hiện quan sát [thực địa] thay vì khảo sát định hướng, nhóm phát hiện [nhu cầu tiềm ẩn] và đồng bộ với [mô hình tư duy] của người dùng.',
        },
        {
          en: 'Trimming redundant choices isn’t dumbing down design—it protects [cognitive load] at critical moments.',
          vi: 'Cắt bớt lựa chọn thừa không phải làm tầm thường hóa thiết kế—mà là bảo vệ [tải nhận thức] vào những thời điểm then chốt.',
        },
      ],
      pronunciation: [
        {
          sound: 'ethnographic /ˌeθ.nəˈɡræf.ɪk/ · cognitive /ˈkɑːɡ.nə.t̬ɪv/',
          ipa: '/ˌeθ.nəˈɡræf.ɪk · ˈkɑːɡ.nə.t̬ɪv/',
          tip: {
            vi: 'Đặt lưỡi giữa hai răng cho âm /θ/ trong "ethnographic" và nhấn âm GRAF.',
            en: 'Keep /θ/ crisp in "ethnographic" and stress GRAF.',
          },
          example: 'ethnographic · mental model · latent need · cognitive load',
        },
      ],
      audioLines: [
        'Asking users "what feature do you want?" often yields polite guesses rather than behavioral truth.',
        'Ethnographic research watches what people actually do—especially the sticky-note workarounds around broken tools.',
        'Those improvised habits signal a latent need that standard analytics dashboards completely miss.',
        'Matching a user’s existing mental model cuts cognitive load far more effectively than adding tooltips.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và mô tả một lần bạn gặp ứng dụng gây quá tải nhận thức (cognitive load).',
          en: 'Listen and describe one app or tool that imposed unnecessary cognitive load on you.',
        },
      ],
      voicePromptEn: 'Ethnographic shadowing uncovers latent needs and aligns interfaces with real mental models to reduce cognitive load.',
      voicePromptVi: 'Quan sát thực địa giúp phát hiện nhu cầu tiềm ẩn và điều chỉnh giao diện khớp mô hình tư duy thật để giảm tải nhận thức.',
      nextDayTeaser: {
        vi: 'Ngày 2: Thiết kế tiếp cận (Accessibility), ca biên & bài kiểm tra nghe!',
        en: 'Day 2: Designing for accessibility, edge cases & listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'inclusive-accessibility-edge-cases',
      title: {
        vi: 'Thiết kế hòa nhập, Khả năng tiếp cận & Trường hợp biên',
        en: 'Designing for Accessibility & Edge-Case Users',
      },
      subtitle: {
        vi: 'accessibility, screen reader, friction, edge case',
        en: 'See why designing for edge cases improves the experience for all',
      },
      goal: {
        vi: 'Nghe hiểu lập luận rằng thiết kế hỗ trợ người khuyết tật và trường hợp biên thực chất nâng cao trải nghiệm cho toàn bộ người dùng.',
        en: 'Understand how accessibility standards and edge-case empathy elevate usability for everyone.',
      },
      intro: {
        vi: 'Lối vỉa hè hạ thấp (curb cut) ban đầu làm cho xe lăn, nhưng lại giúp ích cho người đẩy xe nôi, kéo vali và người đi xe đạp. Ngày 2 bạn luyện nghe hiểu về khả năng tiếp cận số (digital accessibility) và thiết kế hòa nhập.',
        en: 'Sidewalk curb cuts were built for wheelchair users yet immediately helped parents with strollers and travelers with luggage. Today you train listening on digital accessibility and inclusive edge-case design.',
      },
      vocab: [
        {
          en: 'accessibility',
          ipa: '/əkˌses.əˈbɪl.ə.t̬i/',
          vi: 'khả năng tiếp cận (cho mọi người dùng, bao gồm người khuyết tật)',
          example: 'Building accessibility into early wireframes is ten times cheaper than patching compliance before launch.',
          exampleVi: 'Tích hợp khả năng tiếp cận ngay từ bản phác thảo đầu rẻ hơn gấp mười lần so với vá lỗi trước khi ra mắt.',
        },
        {
          en: 'screen reader',
          ipa: '/ˈskriːn ˌriː.dɚ/',
          vi: 'trình đọc màn hình (phần mềm đọc to giao diện cho người khiếm thị)',
          example: 'Unlabeled icon buttons confuse a screen reader and leave blind shoppers stranded at checkout.',
          exampleVi: 'Các nút biểu tượng không gắn nhãn khiến trình đọc màn hình bối rối và làm người mua sắm khiếm thị mắc kẹt ở bước thanh toán.',
        },
        {
          en: 'friction',
          ipa: '/ˈfrɪk.ʃən/',
          vi: 'ma sát trải nghiệm / trở ngại gây khó chịu hoặc bỏ cuộc',
          example: 'Removing tiny touch targets eliminated accidental taps and cut checkout friction for older adults.',
          exampleVi: 'Loại bỏ các vùng chạm quá nhỏ đã giảm thao tác nhầm và cắt giảm trở ngại thanh toán cho người lớn tuổi.',
        },
        {
          en: 'edge case',
          ipa: '/ˈedʒ keɪs/',
          vi: 'trường hợp biên / tình huống ít gặp nhưng có tác động lớn',
          example: 'Designing error messages for slow rural connections is an edge case that protects every commuter underground.',
          exampleVi: 'Thiết kế thông báo lỗi cho mạng nông thôn chậm là một trường hợp biên giúp bảo vệ cả người đi tàu điện ngầm.',
        },
      ],
      patterns: [
        {
          en: 'Treating [accessibility] as an afterthought compounds [friction] for [screen-reader] users and ignores vital [edge cases].',
          vi: 'Coi [khả năng tiếp cận] là việc làm sau cùng sẽ nhân lên [trở ngại] cho người dùng [trình đọc màn hình] và bỏ qua các [trường hợp biên] quan trọng.',
        },
      ],
      pronunciation: [
        {
          sound: 'accessibility /əkˌses.əˈbɪl.ə.t̬i/ · friction /ˈfrɪk.ʃən/',
          ipa: '/əkˌses.əˈbɪl.ə.t̬i · ˈfrɪk.ʃən/',
          tip: {
            vi: 'Nhấn âm BIL trong "accessibility" và đọc rõ /kʃ/ trong "friction".',
            en: 'Stress BIL in "accessibility" and articulate /kʃ/ cleanly in "friction".',
          },
          example: 'accessibility · screen reader · friction · edge case',
        },
      ],
      audioLines: [
        'Closed captions were engineered for deaf viewers, yet millions now rely on them on noisy trains.',
        'In software, designing for edge cases—low vision, one-handed use, patchy Wi-Fi—fortifies the entire product.',
        'If buttons lack semantic HTML labels, a screen reader merely announces "unlabeled button" repeatedly.',
        'Embedding accessibility from sprint one cuts usability friction long before launch pressure hits.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn kiểm tra và hoàn thành bài trắc nghiệm về thiết kế hòa nhập.',
          en: 'Listen to the 3 clips and complete the inclusive-design comprehension check.',
        },
      ],
      voicePromptEn: 'Solving accessibility and edge cases early removes hidden friction for screen-reader users and mainstream customers alike.',
      voicePromptVi: 'Giải quyết sớm khả năng tiếp cận và trường hợp biên giúp xóa bỏ trở ngại ẩn cho cả người dùng trình đọc màn hình lẫn khách hàng phổ thông.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thiết kế thuyết phục có đạo đức vs. Bẫy giao diện (Dark Patterns)!',
        en: 'Day 3: Ethical persuasion vs. deceptive dark patterns!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định của chuyên gia UX và chọn đáp án đúng nhất.',
          en: 'Listen to each UX specialist’s remark and choose the best answer.',
        },
        items: [
          {
            id: 'w325d2-q1',
            audioText: 'We often call this the curb-cut effect: high-contrast typography helps someone with low vision, yet it also saves a driver glancing at directions in bright sunlight.',
            question: {
              vi: 'Khái niệm "hiệu ứng hạ thấp vỉa hè" (curb-cut effect) minh họa điều gì?',
              en: 'What does the "curb-cut effect" illustrate?',
            },
            options: [
              'Accessibility features slow down interface rendering',
              'Accommodations built for disabled users frequently benefit everyone else too',
              'Typography contrast matters only for printed maps',
              'Drivers should never use navigation apps',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Các cải tiến hỗ trợ người khuyết tật (như chữ độ tương phản cao) thường mang lại lợi ích cho số đông trong nhiều hoàn cảnh.',
              en: 'Accessibility upgrades designed for specific needs end up improving usability for everyone.',
            },
          },
          {
            id: 'w325d2-q2',
            audioText: 'Instead of treating screen-reader testing as a final legal checkbox, our designers run keyboard-only audits while components are still rough prototypes.',
            question: {
              vi: 'Nhóm thiết kế thay đổi quy trình kiểm thử tiếp cận như thế nào?',
              en: 'How does the design team handle accessibility testing?',
            },
            options: [
              'They outsource compliance checks after public release',
              'They run keyboard-only audits early during rough prototyping',
              'They remove keyboard shortcuts from mobile web apps',
              'They test only color palettes, not navigation order',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Họ kiểm thử chỉ bằng bàn phím ngay từ giai đoạn nguyên mẫu thô thay vì để tới phút chót.',
              en: 'They test keyboard navigation early while prototypes are still rough.',
            },
          },
          {
            id: 'w325d2-q3',
            audioText: 'Supporting non-Latin names with hyphens and apostrophes seems like an edge case until valid customers are locked out of flight check-in.',
            question: {
              vi: 'Bài học về "trường hợp biên" (edge case) ở đây là gì?',
              en: 'What is the lesson about edge cases here?',
            },
            options: [
              'Strict form validation prevents all user typos',
              'Overlooking edge cases in forms can block real customers from core tasks',
              'Airlines should forbid hyphenated surnames',
              'Edge cases rarely affect revenue-generating flows',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Bỏ qua các trường hợp biên như tên có dấu gạch nối có thể chặn nhầm khách hàng thật khỏi thao tác quan trọng.',
              en: 'Ignoring edge cases in validation rules can lock genuine customers out of essential workflows.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'dark-patterns-persuasive-ethics',
      title: {
        vi: 'Thuyết phục có đạo đức vs. Bẫy giao diện (Dark Patterns)',
        en: 'Ethical Persuasion vs. Deceptive Dark Patterns',
      },
      subtitle: {
        vi: 'dark pattern, informed consent, frictionless, autonomy',
        en: 'Draw the line between helpful nudges and manipulative UX',
      },
      goal: {
        vi: 'Phân biệt rạch ròi giữa thiết kế mượt mà hợp đạo đức với thủ thuật thao túng tâm lý người dùng (dark patterns).',
        en: 'Distinguish ethical defaults from deceptive dark patterns that erode user autonomy.',
      },
      intro: {
        vi: 'Đăng ký gói dùng thử chỉ mất một cú chạm, nhưng nút hủy gói lại giấu sâu qua năm màn hình chữ mờ—đó là dark pattern. Ngày 3 giúp bạn tranh luận sắc bén về đạo đức thiết kế và quyền tự chủ người dùng.',
        en: 'Signing up takes one effortless tap, yet canceling hides behind five vague menus—the "roach motel" dark pattern. Day 3 equips you to critique manipulative UX and champion informed consent.',
      },
      vocab: [
        {
          en: 'dark pattern',
          ipa: '/dɑːrk ˈpæt̬.ɚn/',
          vi: 'mô thức tối / bẫy giao diện đánh lừa người dùng hành động trái ý muốn',
          example: 'Pre-ticked add-on insurance boxes at checkout are a classic dark pattern banned in many jurisdictions.',
          exampleVi: 'Các ô bảo hiểm tự động đánh dấu sẵn lúc thanh toán là bẫy giao diện điển hình đã bị cấm ở nhiều nơi.',
        },
        {
          en: 'informed consent',
          ipa: '/ɪnˈfɔːrmd kənˈsent/',
          vi: 'sự đồng thuận trên cơ sở hiểu rõ thông tin',
          example: 'Plain-language privacy summaries enable genuine informed consent rather than buried legal jargon.',
          exampleVi: 'Bản tóm tắt quyền riêng tư bằng ngôn ngữ dễ hiểu tạo ra sự đồng thuận thực sự thay vì thuật ngữ pháp lý chôn sâu.',
        },
        {
          en: 'frictionless',
          ipa: '/ˈfrɪk.ʃən.ləs/',
          vi: 'trơn tru không trở ngại',
          example: 'Healthy products keep cancellation just as frictionless as initial onboarding.',
          exampleVi: 'Sản phẩm lành mạnh giữ cho việc hủy đăng ký trơn tru tương đương lúc đăng ký ban đầu.',
        },
        {
          en: 'autonomy',
          ipa: '/ɑːˈtɑː.nə.mi/',
          vi: 'quyền tự chủ lựa chọn của người dùng',
          example: 'Respecting user autonomy builds long-term brand trust that manipulative guilt prompts quickly destroy.',
          exampleVi: 'Tôn trọng quyền tự chủ của người dùng xây dựng niềm tin dài hạn mà các thông báo gây cảm giác tội lỗi nhanh chóng phá hủy.',
        },
      ],
      patterns: [
        {
          en: 'Whenever sign-up is [frictionless] while exit is buried, the interface crosses into a [dark pattern] that violates user [autonomy].',
          vi: 'Bất cứ khi nào việc đăng ký thật [trơn tru] còn lối thoát bị chôn vùi, giao diện đó bước sang [bẫy giao diện] xâm phạm [quyền tự chủ] người dùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'autonomy /ɑːˈtɑː.nə.mi/ · frictionless /ˈfrɪk.ʃən.ləs/',
          ipa: '/ɑːˈtɑː.nə.mi · ˈfrɪk.ʃən.ləs/',
          tip: {
            vi: 'Nhấn âm TON trong "autonomy" và giữ âm cuối /ləs/ nhẹ gọn ở "frictionless".',
            en: 'Stress TON in "autonomy" and keep the suffix /ləs/ crisp in "frictionless".',
          },
          example: 'dark pattern · informed consent · frictionless · autonomy',
        },
      ],
      audioLines: [
        'Persuasive design uses timely reminders to help people finish goals they chose themselves.',
        'A dark pattern, by contrast, exploits urgency timers or confirm-shaming copy like "No thanks, I hate saving money."',
        'Such tricks may spike quarterly conversion metrics, yet they trigger chargebacks, regulatory fines, and churn.',
        'True informed consent treats transparency and symmetric exit paths as pillars of user autonomy.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 bẫy giao diện bạn từng gặp cùng cách thiết kế lại minh bạch hơn.',
          en: 'Listen and redesign one dark pattern you have encountered into a transparent flow.',
        },
      ],
      voicePromptEn: 'Ethical UX protects user autonomy through informed consent, keeping exit paths just as frictionless as sign-up rather than using dark patterns.',
      voicePromptVi: 'UX có đạo đức bảo vệ quyền tự chủ người dùng qua sự đồng thuận minh bạch, giữ lối thoát trơn tru như lúc đăng ký thay vì dùng bẫy giao diện.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tạo mẫu nhanh, kiểm thử khả dụng & tổng hợp tín hiệu người dùng!',
        en: 'Day 4: Rapid prototyping, usability testing & signal synthesis!',
      },
    },
    {
      dayNumber: 4,
      slug: 'prototyping-usability-synthesis',
      title: {
        vi: 'Tạo mẫu nhanh, Kiểm thử khả dụng & Tổng hợp tín hiệu UX',
        en: 'Rapid Prototyping, Usability Testing & Signal Synthesis',
      },
      subtitle: {
        vi: 'heuristic, iteration, usability, survivorship bias',
        en: 'Spot false signals and iterate prototypes with discipline',
      },
      goal: {
        vi: 'Phân tích kết quả kiểm thử khả dụng một cách khách quan, tránh thiên kiến sống sót và dẫn dắt người dùng.',
        en: 'Synthesize usability sessions objectively while avoiding leading questions and survivorship bias.',
      },
      intro: {
        vi: 'Hỏi người dùng "Bạn thấy màn hình mới này có đẹp không?" gần như vô ích. Ngày 4 giúp bạn thảo luận về đánh giá theo quy tắc kinh nghiệm (heuristic evaluation), vòng lặp cải tiến và cách lọc nhiễu trong phản hồi người dùng.',
        en: 'Asking testers "Do you like this layout?" invites polite flattery rather than truth. Day 4 covers heuristic evaluation, disciplined iteration, and avoiding survivorship bias in product feedback.',
      },
      vocab: [
        {
          en: 'heuristic',
          ipa: '/hjʊˈrɪs.tɪk/',
          vi: 'quy tắc kinh nghiệm đánh giá nhanh (ví dụ: hiển thị trạng thái hệ thống rõ ràng)',
          example: 'A quick heuristic audit caught inconsistent error states before we spent a week coding prototypes.',
          exampleVi: 'Một đợt kiểm tra theo quy tắc kinh nghiệm nhanh đã phát hiện trạng thái lỗi thiếu nhất quán trước khi chúng tôi mất cả tuần lập trình mẫu thử.',
        },
        {
          en: 'iteration',
          ipa: '/ˌɪt̬.əˈreɪ.ʃən/',
          vi: 'vòng lặp cải tiến dựa trên phản hồi thực tế',
          example: 'Each lightweight paper iteration shaved thirty seconds off task completion during lab sessions.',
          exampleVi: 'Mỗi vòng lặp cải tiến trên bản giấy nhẹ nhàng đã rút ngắn 30 giây hoàn thành tác vụ trong buổi thử nghiệm.',
        },
        {
          en: 'usability',
          ipa: '/ˌjuː.zəˈbɪl.ə.t̬i/',
          vi: 'tính khả dụng (dễ học, dễ dùng, ít sai sót)',
          example: 'High usability shows up when first-time testers complete core workflows silently without asking for hints.',
          exampleVi: 'Tính khả dụng cao thể hiện khi người thử nghiệm lần đầu hoàn tất luồng chính trôi chảy mà không cần hỏi gợi ý.',
        },
        {
          en: 'survivorship bias',
          ipa: '/sɚˈvaɪ.vɚ.ʃɪp ˈbaɪ.əs/',
          vi: 'thiên kiến người sống sót (chỉ lắng nghe người ở lại mà bỏ qua người đã bỏ đi)',
          example: 'Surveying only power users creates survivorship bias by ignoring everyone who abandoned onboarding.',
          exampleVi: 'Chỉ khảo sát người dùng lâu năm tạo ra thiên kiến sống sót vì bỏ qua tất cả những người đã bỏ cuộc ngay bước đầu.',
        },
      ],
      patterns: [
        {
          en: 'Before the next design [iteration], pair [heuristic] reviews with silent [usability] tasks so [survivorship bias] doesn’t skew priorities.',
          vi: 'Trước [vòng lặp cải tiến] tiếp theo, hãy kết hợp rà soát [quy tắc kinh nghiệm] với các tác vụ [khả dụng] không gợi ý để [thiên kiến sống sót] không làm lệch ưu tiên.',
        },
      ],
      pronunciation: [
        {
          sound: 'heuristic /hjʊˈrɪs.tɪk/ · iteration /ˌɪt̬.əˈreɪ.ʃən/',
          ipa: '/hjʊˈrɪs.tɪk · ˌɪt̬.əˈreɪ.ʃən/',
          tip: {
            vi: 'Đọc âm /hjʊ/ nhẹ ở đầu "heuristic" (hyoo-RIS-tik) và nhấn âm RAY trong "iteration".',
            en: 'Start "heuristic" with /hjʊ/ (hyoo-RIS-tik) and stress RAY in "iteration".',
          },
          example: 'heuristic · iteration · usability · survivorship bias',
        },
      ],
      audioLines: [
        'Low-fidelity prototypes are powerful precisely because testers feel comfortable criticizing rough sketches.',
        'Start with a heuristic check for basic clarity, then watch users attempt unscripted tasks in silence.',
        'If your feedback pool excludes dropouts who quit on screen two, survivorship bias will flatter weak flows.',
        'Synthesize recurring hesitation points into focused changes for the next rapid iteration.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích tại sao chỉ hỏi ý kiến khách hàng trung thành có thể đánh lừa đội sản phẩm.',
          en: 'Listen and explain why polling only loyal users misleads product teams.',
        },
      ],
      voicePromptEn: 'Combining heuristic checks with task-based usability tests guards against survivorship bias in every iteration.',
      voicePromptVi: 'Kết hợp kiểm tra theo quy tắc kinh nghiệm với thử nghiệm tác vụ khả dụng giúp tránh thiên kiến sống sót trong mỗi vòng lặp cải tiến.',
      nextDayTeaser: {
        vi: 'Ngày 5: Dung hòa trải nghiệm người dùng với chỉ số kinh doanh bền vững!',
        en: 'Day 5: Aligning user outcomes with sustainable business metrics!',
      },
    },
    {
      dayNumber: 5,
      slug: 'aligning-ux-business-metrics',
      title: {
        vi: 'Dung hòa Giá trị người dùng & Chỉ số kinh doanh bền vững',
        en: 'Aligning User Outcomes with Sustainable Business Metrics',
      },
      subtitle: {
        vi: 'retention, North Star metric, trade-off, qualitative',
        en: 'Bridge UX research and executive product roadmaps at C1 level',
      },
      goal: {
        vi: 'Trình bày thuyết phục mối liên hệ giữa chất lượng trải nghiệm người dùng (dữ liệu định tính) và tỷ lệ giữ chân bền vững (chỉ số định lượng).',
        en: 'Connect qualitative UX insights to long-term retention and North Star business outcomes.',
      },
      intro: {
        vi: 'Nhóm thiết kế thường nói về "sự thấu cảm", còn ban điều hành lại nhìn "doanh thu và tỷ lệ giữ chân". Ngày 5 giúp bạn nói thành thạo cả hai ngôn ngữ để bảo vệ chất lượng trải nghiệm trong lộ trình sản phẩm.',
        en: 'Designers talk empathy while executives watch revenue and churn. Day 5 teaches you to translate qualitative usability wins into durable retention and North Star metrics.',
      },
      vocab: [
        {
          en: 'retention',
          ipa: '/rɪˈten.ʃən/',
          vi: 'tỷ lệ giữ chân người dùng quay lại',
          example: 'Short-term clickbait boosts sign-ups briefly, whereas transparent onboarding drives ninety-day retention.',
          exampleVi: 'Mồi nhử giật tít tăng lượt đăng ký ngắn hạn, còn hướng dẫn minh bạch thúc đẩy tỷ lệ giữ chân 90 ngày.',
        },
        {
          en: 'North Star metric',
          ipa: '/nɔːrθ stɑːr ˈmet.rɪk/',
          vi: 'chỉ số Sao Bắc Đẩu (thước đo cốt lõi phản ánh giá trị thật mang lại cho người dùng và doanh nghiệp)',
          example: 'Choosing weekly resolved patient inquiries as our North Star metric discouraged superficial page-view chasing.',
          exampleVi: 'Chọn số ca hỏi đáp bệnh nhân được giải quyết hằng tuần làm chỉ số Sao Bắc Đẩu giúp tránh chạy theo lượt xem trang hời hợt.',
        },
        {
          en: 'qualitative',
          ipa: '/ˈkwɑː.lə.t̬eɪ.t̬ɪv/',
          vi: 'định tính (giải thích lý do "tại sao" qua phỏng vấn, quan sát)',
          example: 'Analytics pinpointed where users dropped off, while qualitative interviews explained why they panicked.',
          exampleVi: 'Phân tích số liệu chỉ ra nơi người dùng rời bỏ, còn phỏng vấn định tính giải thích tại sao họ hoảng hốt.',
        },
        {
          en: 'churn',
          ipa: '/tʃɝːn/',
          vi: 'tỷ lệ rời bỏ dịch vụ / hủy thuê bao',
          example: 'Hidden billing fees quietly inflated six-month churn despite strong top-of-funnel ads.',
          exampleVi: 'Phí ẩn khi thanh toán âm thầm thổi phồng tỷ lệ rời bỏ sau sáu tháng bất chấp quảng cáo đầu phễu mạnh.',
        },
      ],
      patterns: [
        {
          en: 'Quantitative funnels show where [churn] spikes, while [qualitative] insights reveal how fixing UX lifts [retention] and our [North Star metric].',
          vi: 'Phễu định lượng cho thấy [tỷ lệ rời bỏ] tăng vọt ở đâu, còn dữ liệu [định tính] chỉ ra cách sửa UX nâng [tỷ lệ giữ chân] và [chỉ số Sao Bắc Đẩu].',
        },
      ],
      pronunciation: [
        {
          sound: 'qualitative /ˈkwɑː.lə.t̬eɪ.t̬ɪv/ · retention /rɪˈten.ʃən/',
          ipa: '/ˈkwɑː.lə.t̬eɪ.t̬ɪv · rɪˈten.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu KWAL trong "qualitative" và âm TEN trong "retention".',
            en: 'Stress KWAL in "qualitative" and TEN in "retention".',
          },
          example: 'retention · North Star metric · qualitative · churn',
        },
      ],
      audioLines: [
        'Vanity metrics like raw downloads celebrate noise without proving anyone gained lasting value.',
        'A sound North Star metric measures successful user outcomes alongside sustainable revenue.',
        'Pairing quantitative funnel telemetry with qualitative field notes shows exactly which friction drives churn.',
        'When executives see that clearer workflows cut support tickets and boost retention, UX earns a seat at strategy tables.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 phút giải thích sự khác nhau giữa chỉ số ảo (vanity metric) và North Star metric.',
          en: 'Listen and record a 1-minute explanation contrasting vanity metrics with a North Star metric.',
        },
      ],
      voicePromptEn: 'Qualitative UX research explains the friction behind churn, turning clearer design into durable retention and North Star growth.',
      voicePromptVi: 'Nghiên cứu UX định tính giải thích trở ngại đằng sau tỷ lệ rời bỏ, biến thiết kế rõ ràng thành giữ chân bền vững và tăng trưởng chỉ số Sao Bắc Đẩu.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill – Phản biện sản phẩm & bảo vệ quyết định thiết kế trong 8 giây!',
        en: 'Day 6: Speed Drill – Product critique & design rationale in 8 seconds!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week325-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Phản biện Thiết kế & Lý giải UX',
        en: 'Speed Drill: Product Critique & Design Rationale',
      },
      subtitle: {
        vi: 'discoverability, affordance, onboard, validate',
        en: 'Deliver crisp UX design rationales under an 8-second clock',
      },
      goal: {
        vi: 'Trình bày lý do thiết kế (design rationale) ngắn gọn, gắn với nhu cầu người dùng và dữ liệu kiểm chứng trong 8 giây.',
        en: 'State sharp, evidence-backed design rationales within 8 seconds.',
      },
      intro: {
        vi: 'Trong buổi Design Critique, câu hỏi kiểu "Tại sao không thêm nút đó ra trang chủ?" xuất hiện liên tục. Ngày 6 luyện phản xạ bảo vệ sự tinh gọn và đạo đức UX chỉ trong 8 giây.',
        en: 'Design critiques move quickly when stakeholders push for extra buttons or aggressive pop-ups. Practice crisp 8-second UX rationales today.',
      },
      vocab: [
        {
          en: 'discoverability',
          ipa: '/dɪˌskʌv.ɚ.əˈbɪl.ə.t̬i/',
          vi: 'khả năng người dùng tự tìm thấy tính năng dễ dàng',
          example: 'Burying keyboard shortcuts behind unlabeled menus hurts feature discoverability.',
          exampleVi: 'Giấu phím tắt sau các menu không nhãn làm giảm khả năng người dùng tự khám phá tính năng.',
        },
        {
          en: 'affordance',
          ipa: '/əˈfɔːr.dəns/',
          vi: 'tính gợi ý hành động (hình dáng/hiển thị cho biết cách tương tác ngay lập tức)',
          example: 'Raised button shadows provide clear visual affordance that an element is clickable.',
          exampleVi: 'Đổ bóng nút nổi tạo ra tính gợi ý trực quan rõ ràng rằng thành phần đó có thể bấm vào.',
        },
        {
          en: 'onboard',
          ipa: '/ˈɑːn.bɔːrd/',
          vi: 'hướng dẫn làm quen sản phẩm ở bước đầu',
          example: 'Progressive tips onboard newcomers contextually instead of dumping a ten-slide tutorial.',
          exampleVi: 'Các gợi ý từng bước hướng dẫn người mới đúng ngữ cảnh thay vì nhồi nhét bài hướng dẫn mười trang.',
        },
        {
          en: 'validate',
          ipa: '/ˈvæl.ə.deɪt/',
          vi: 'kiểm chứng (bằng hành vi thực tế của người dùng)',
          example: 'Always validate navigation changes with five task-based usability tests before engineering handoff.',
          exampleVi: 'Luôn kiểm chứng thay đổi điều hướng bằng năm buổi thử nghiệm tác vụ trước khi bàn giao lập trình.',
        },
      ],
      patterns: [
        {
          en: 'Rather than crowding the screen, let’s improve [affordance] and [discoverability], then [validate] it during [onboarding].',
          vi: 'Thay vì nhồi nhét màn hình, hãy cải thiện [tính gợi ý hành động] và [khả năng tự khám phá], rồi [kiểm chứng] ở bước [làm quen].',
        },
      ],
      pronunciation: [
        {
          sound: 'affordance /əˈfɔːr.dəns/ · validate /ˈvæl.ə.deɪt/',
          ipa: '/əˈfɔːr.dəns · ˈvæl.ə.deɪt/',
          tip: {
            vi: 'Nhấn âm FOR trong "affordance" và VAL trong "validate".',
            en: 'Stress FOR in "affordance" and VAL in "validate".',
          },
          example: 'discoverability · affordance · onboard · validate',
        },
      ],
      audioLines: [
        'In a design critique, never say "I just like how it looks"—anchor every choice in user behavior.',
        'Point directly to cognitive load, visual affordance, or accessibility.',
        'Propose a lightweight prototype test to validate disagreements objectively.',
        'Ready? Answer each product-design challenge in eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill phản biện thiết kế trong 8 giây mỗi câu.',
          en: 'Complete all 3 UX Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Clear visual affordance and contextual onboarding raise discoverability, which we can validate quickly in usability tests.',
      voicePromptVi: 'Tính gợi ý trực quan rõ ràng và hướng dẫn đúng ngữ cảnh giúp tăng khả năng tự khám phá, điều ta có thể kiểm chứng nhanh qua thử nghiệm khả dụng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp phản biện sản phẩm cùng Phó chủ tịch Sản phẩm Marcus Reid!',
        en: 'Day 7: Role-play a product design critique with VP of Product Marcus Reid!',
      },
      speedDrill: [
        {
          id: 'w325-sd1',
          promptEn: 'A stakeholder asks why your team spent days watching users work instead of sending a quick survey.',
          promptVi: 'Một đối tác hỏi tại sao nhóm tốn nhiều ngày quan sát người dùng làm việc thay vì gửi khảo sát nhanh.',
          sampleAnswerEn: 'Ethnographic shadowing reveals latent needs and workarounds that surveys miss, helping us lower cognitive load.',
          sampleAnswerVi: 'Quan sát thực địa phơi bày nhu cầu tiềm ẩn và mẹo xử lý mà khảo sát bỏ sót, giúp chúng tôi giảm tải nhận thức.',
          targetSeconds: 8,
        },
        {
          id: 'w325-sd2',
          promptEn: 'Marketing suggests hiding the "Cancel Plan" button inside three submenus to cut monthly churn.',
          promptVi: 'Bộ phận Marketing đề xuất giấu nút "Hủy gói" sâu trong ba menu phụ để giảm tỷ lệ rời bỏ hằng tháng.',
          sampleAnswerEn: 'That is a deceptive dark pattern—it erodes user autonomy and destroys trust, hurting long-term retention.',
          sampleAnswerVi: 'Đó là bẫy giao diện đánh lừa—nó xâm phạm quyền tự chủ và phá hủy niềm tin, làm hại tỷ lệ giữ chân dài hạn.',
          targetSeconds: 8,
        },
        {
          id: 'w325-sd3',
          promptEn: 'How do you handle loud praise from five loyal beta fans who say the complex menu is "super easy"?',
          promptVi: 'Bạn xử lý thế nào khi năm người dùng thử trung thành khen menu phức tạp là "siêu dễ dùng"?',
          sampleAnswerEn: 'Watch out for survivorship bias—validate discoverability with first-time users and screen-reader accessibility checks.',
          sampleAnswerVi: 'Hãy cẩn trọng với thiên kiến sống sót—kiểm chứng khả năng tự khám phá với người dùng mới và kiểm tra trình đọc màn hình.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week325-roleplay',
      title: {
        vi: 'Nhập vai: Phản biện Thiết kế Sản phẩm với Phó chủ tịch Sản phẩm',
        en: 'Role-Play: Product Design Critique with a VP of Product',
      },
      subtitle: {
        vi: 'compromise, prioritization, telemetry, user trust',
        en: 'Defend accessible, ethical UX against short-term growth pressure in 6 turns',
      },
      goal: {
        vi: 'Bảo vệ phương án thiết kế nhân bản, dễ tiếp cận và minh bạch trước áp lực tăng trưởng ngắn hạn từ lãnh đạo sản phẩm.',
        en: 'Advocate for accessible, transparent UX while aligning with executive retention goals.',
      },
      intro: {
        vi: 'Ngày 7 Tuần 325! Bạn là Trưởng nhóm Thiết kế Sản phẩm đang bảo vệ bản thiết kế lại quy trình thanh toán và quản lý gói cước trước Phó chủ tịch Sản phẩm Marcus Reid. Hãy kết hợp thấu cảm người dùng với tư duy kinh doanh sắc sảo.',
        en: 'It is Product Critique Day! As Lead Product Designer, you are reviewing a subscription & checkout redesign with VP of Product Marcus Reid. Defend accessibility and user trust while speaking business metrics.',
      },
      vocab: [
        {
          en: 'prioritization',
          ipa: '/praɪˌɔːr.ə.t̬əˈzeɪ.ʃən/',
          vi: 'sự sắp xếp thứ tự ưu tiên',
          example: 'Smart prioritization fixes high-impact onboarding friction before adding niche customization.',
          exampleVi: 'Sắp xếp ưu tiên khôn ngoan sẽ sửa trở ngại bước đầu có tác động lớn trước khi thêm tùy biến ngách.',
        },
        {
          en: 'telemetry',
          ipa: '/təˈlem.ə.tri/',
          vi: 'dữ liệu đo đạc hành vi tự động từ sản phẩm',
          example: 'Funnel telemetry pinpointed a forty-percent drop on the shipping-address step.',
          exampleVi: 'Dữ liệu đo đạc phễu hành vi đã chỉ rõ mức sụt giảm 40% ở bước nhập địa chỉ giao hàng.',
        },
        {
          en: 'user trust',
          ipa: '/ˈjuː.zɚ trʌst/',
          vi: 'niềm tin của người dùng',
          example: 'Clear pricing breakdowns compound user trust and drive organic referrals.',
          exampleVi: 'Bảng kê giá minh bạch bồi đắp niềm tin người dùng và thúc đẩy giới thiệu tự nhiên.',
        },
        {
          en: 'alignment',
          ipa: '/əˈlaɪn.mənt/',
          vi: 'sự đồng thuận định hướng giữa các bộ phận',
          example: 'Sharing live usability clips created instant alignment between engineering and marketing.',
          exampleVi: 'Chia sẻ các đoạn ghi hình thử nghiệm khả dụng tạo ra sự đồng thuận tức thì giữa kỹ thuật và tiếp thị.',
        },
      ],
      patterns: [
        {
          en: 'Our [telemetry] and [qualitative] tests show that cutting [friction] protects [user trust] while lifting ninety-day [retention].',
          vi: '[Dữ liệu đo đạc] và thử nghiệm [định tính] của chúng tôi cho thấy cắt giảm [trở ngại] vừa bảo vệ [niềm tin người dùng] vừa nâng [tỷ lệ giữ chân] 90 ngày.',
        },
      ],
      pronunciation: [
        {
          sound: 'prioritization /praɪˌɔːr.ə.t̬əˈzeɪ.ʃən/ · telemetry /təˈlem.ə.tri/',
          ipa: '/praɪˌɔːr.ə.t̬əˈzeɪ.ʃən · təˈlem.ə.tri/',
          tip: {
            vi: 'Nhấn âm ZAY trong "prioritization" và LEM trong "telemetry".',
            en: 'Stress ZAY in "prioritization" and LEM in "telemetry".',
          },
          example: 'prioritization · telemetry · user trust · alignment',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Marcus Reid', text: 'I like the cleaner checkout, though Growth asked why we removed the pre-checked annual upgrade box.' },
        { speaker: 'B', speakerLabel: 'Lead Designer', text: 'Pre-checked add-ons act as a dark pattern that triggers refund complaints and damages user trust.' },
        { speaker: 'A', speakerLabel: 'Marcus Reid', text: 'Fair enough—what replaces that lost upgrade revenue without hurting conversion?' },
        { speaker: 'B', speakerLabel: 'Lead Designer', text: 'We added a clear side-by-side comparison card so annual savings gain transparent informed consent.' },
        { speaker: 'A', speakerLabel: 'Marcus Reid', text: 'And why allocate two sprint days to screen-reader labels right before launch?' },
        { speaker: 'B', speakerLabel: 'Lead Designer', text: 'Fixing accessibility early lowers cognitive load for everyone and keeps retention strong across edge cases.' },
      ],
      missionSteps: [
        {
          vi: 'Nghe hội thoại mẫu 6 lượt và nhập vai Trưởng nhóm Thiết kế bảo vệ giải pháp trước Marcus Reid.',
          en: 'Listen to the 6-line dialogue and complete the product critique role-play with Marcus Reid.',
        },
      ],
      voicePromptEn: 'Removing dark patterns and investing in accessibility protects user trust while supporting long-term retention.',
      voicePromptVi: 'Loại bỏ bẫy giao diện và đầu tư vào khả năng tiếp cận giúp bảo vệ niềm tin người dùng đồng thời hỗ trợ giữ chân dài hạn.',
      nextDayTeaser: {
        vi: 'Tuần 326: Checkpoint 29 · Ôn tập C1 Tuần 317–325!',
        en: 'Week 326: Checkpoint 29 · C1 Weeks 317–325 Review!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi phản biện thiết kế luồng thanh toán và đăng ký gói với Phó chủ tịch Sản phẩm Marcus Reid.',
          en: 'Executive product design critique of the checkout and subscription flow with VP Marcus Reid.',
        },
        partnerName: 'Marcus Reid',
        learnerRole: 'Trưởng nhóm Thiết kế Sản phẩm (Lead Product Designer)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for walking us through the redesign. Quick pushback: Growth is worried that removing the pre-ticked warranty box will dip short-term revenue.',
            vi: 'Cảm ơn bạn đã trình bày bản thiết kế lại. Phản biện nhanh chút: Nhóm Tăng trưởng lo việc bỏ ô bảo hành đánh dấu sẵn sẽ làm giảm doanh thu ngắn hạn.',
          },
          {
            speaker: 'learner',
            en: 'I hear that concern, yet pre-ticked add-ons are a classic dark pattern. Relying on informed consent prevents chargebacks and protects long-term user trust and retention.',
            vi: 'Tôi hiểu mối lo đó, nhưng ô chọn sẵn là bẫy giao diện điển hình. Dựa vào sự đồng thuận minh bạch giúp tránh khiếu nại hoàn tiền và bảo vệ niềm tin cũng như giữ chân dài hạn.',
            hint: {
              vi: 'Dùng "dark pattern", "informed consent", "user trust" và "retention".',
              en: 'Use "dark pattern", "informed consent", "user trust", and "retention".',
            },
          },
          {
            speaker: 'partner',
            en: 'Makes sense. Still, our telemetry shows mobile users pause for twelve seconds on the plan-selection screen. How did you diagnose that?',
            vi: 'Hợp lý đấy. Tuy nhiên dữ liệu đo đạc cho thấy người dùng di động khựng lại 12 giây ở màn hình chọn gói. Bạn chẩn đoán việc đó thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Qualitative usability tests showed heavy cognitive load from dense jargon—aligning labels with users’ mental models cut hesitation in half during our latest iteration.',
            vi: 'Thử nghiệm khả dụng định tính cho thấy tải nhận thức nặng do thuật ngữ dày đặc—điều chỉnh nhãn khớp mô hình tư duy người dùng đã giảm một nửa sự chần chừ ở vòng lặp mới nhất.',
            hint: {
              vi: 'Dùng "qualitative", "cognitive load", "mental models" và "iteration".',
              en: 'Use "qualitative", "cognitive load", "mental models", and "iteration".',
            },
          },
          {
            speaker: 'partner',
            en: 'Great proof. One last prioritization question: can screen-reader accessibility wait until after launch so we ship faster?',
            vi: 'Bằng chứng thuyết phục đấy. Câu hỏi ưu tiên cuối: phần tiếp cận cho trình đọc màn hình có thể đợi sau khi ra mắt để giao hàng nhanh hơn không?',
          },
          {
            speaker: 'learner',
            en: 'Retrofitting accessibility later costs far more engineering time. Validating keyboard and screen-reader flows now removes edge-case friction for every customer.',
            vi: 'Sửa bổ sung khả năng tiếp cận về sau tốn thời gian kỹ thuật hơn nhiều. Kiểm chứng luồng bàn phím và trình đọc màn hình ngay lúc này giúp xóa trở ngại trường hợp biên cho mọi khách hàng.',
            hint: {
              vi: 'Dùng "accessibility", "validating" và "edge-case friction".',
              en: 'Use "accessibility", "validating", and "edge-case friction".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w325-c1',
          label: { vi: 'Ngôn ngữ UX & Chiến lược sản phẩm', en: 'HCD & product strategy vocabulary' },
          description: { vi: 'Vận dụng chuẩn xác dark pattern, cognitive load, mental model, accessibility, retention.', en: 'Applied dark pattern, cognitive load, mental model, accessibility, and retention naturally.' },
          maxPoints: 5,
        },
        {
          id: 'w325-c2',
          label: { vi: 'Kết nối thấu cảm với chỉ số kinh doanh', en: 'Bridging user empathy & business value' },
          description: { vi: 'Thuyết phục lãnh đạo bằng cả bằng chứng định tính lẫn lập luận ROI dài hạn.', en: 'Backed design ethics with qualitative evidence and long-term business metrics.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_326 = buildWeekLessons({
  weekNumber: 326,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 29 · Ôn tập C1 Tuần 317–325',
  weekTitleEn: 'Checkpoint 29 · C1 Weeks 317–325 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint29-space-and-systems-synthesis',
      title: {
        vi: 'Ôn tập C1 (1/5): Kinh tế vũ trụ & Động lực hệ thống',
        en: 'C1 Review 1: Space Economics & Systems Dynamics',
      },
      subtitle: {
        vi: 'orchestrate, externality, cascading, viable',
        en: 'Connect orbital commercialization with nonlinear system risks',
      },
      goal: {
        vi: 'Liên kết bài toán kinh tế phóng tàu vũ trụ với tư duy hệ thống về tác động ngoại ứng (externalities) và quản trị rủi ro dây chuyền.',
        en: 'Link commercial space economics to systems-thinking concepts such as externalities and cascading thresholds.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 29 (Tuần 326)—tuần tổng ôn chuẩn C1 cho chặng Tuần 317–325! Thay vì học tách rời từng chủ đề, tuần này giúp bạn kết nối xuyên lĩnh vực: từ không gian, bằng chứng khoa học đến đô thị xanh và thiết kế sản phẩm.',
        en: 'Welcome to Checkpoint 29! Week 326 consolidates C1 Weeks 317–325 by weaving together space economics, scientific rigor, urban sustainability, and human-centered design into unified executive fluency.',
      },
      vocab: [
        {
          en: 'externality',
          ipa: '/ˌek.stɝːˈnæl.ə.t̬i/',
          vi: 'tác động ngoại ứng (chi phí hoặc lợi ích phát sinh cho bên thứ ba không tính vào giá thị trường)',
          example: 'Orbital debris is a textbook negative externality when private launches pass collision risks onto everyone.',
          exampleVi: 'Rác vũ trụ là một ngoại ứng tiêu cực điển hình khi các vụ phóng tư nhân đẩy rủi ro va chạm cho tất cả mọi người.',
        },
        {
          en: 'orchestrate',
          ipa: '/ˈɔːr.kə.streɪt/',
          vi: 'điều phối nhịp nhàng nhiều thành phần phức tạp',
          example: 'Global regulators must orchestrate spectrum allocation alongside mandatory five-year deorbit rules.',
          exampleVi: 'Các cơ quan quản lý toàn cầu phải điều phối việc phân bổ tần số song song với quy tắc rời quỹ đạo năm năm bắt buộc.',
        },
        {
          en: 'feedback loop',
          ipa: '/ˈfiːd.bæk luːp/',
          vi: 'vòng phản hồi hệ thống',
          example: 'Each unmitigated orbital impact feeds a reinforcing feedback loop of smaller, harder-to-track shards.',
          exampleVi: 'Mỗi vụ va chạm quỹ đạo không được kiểm soát nuôi dưỡng một vòng phản hồi khuếch đại tạo thêm mảnh vỡ nhỏ khó theo dõi.',
        },
        {
          en: 'leverage point',
          ipa: '/ˈlev.ɚ.ɪdʒ pɔɪnt/',
          vi: 'điểm đòn bẩy chiến lược',
          example: 'Tying launch licenses to verified disposal deposits offers a high-impact leverage point.',
          exampleVi: 'Gắn giấy phép phóng với tiền ký quỹ xử lý cuối đời đã được kiểm chứng tạo ra một điểm đòn bẩy tác động lớn.',
        },
      ],
      patterns: [
        {
          en: 'When commercial growth generates a negative [externality], policy must target a [leverage point] before a reinforcing [feedback loop] turns irreversible.',
          vi: 'Khi tăng trưởng thương mại tạo ra [ngoại ứng] tiêu cực, chính sách phải nhắm vào một [điểm đòn bẩy] trước khi [vòng phản hồi] khuếch đại trở nên không thể đảo ngược.',
        },
      ],
      pronunciation: [
        {
          sound: 'externality /ˌek.stɝːˈnæl.ə.t̬i/ · orchestrate /ˈɔːr.kə.streɪt/',
          ipa: '/ˌek.stɝːˈnæl.ə.t̬i · ˈɔːr.kə.streɪt/',
          tip: {
            vi: 'Nhấn âm NAL trong "externality" và OR trong "orchestrate".',
            en: 'Stress NAL in "externality" and OR in "orchestrate".',
          },
          example: 'externality · orchestrate · feedback loop · leverage point',
        },
      ],
      audioLines: [
        'Reusable launch economics proved that private enterprise can lower payload costs faster than state monopolies.',
        'Yet cheap orbital access also creates a classic externality whenever crowded constellations strain a shared commons.',
        'Through a systems lens, orbital debris behaves like a nonlinear feedback loop racing toward a tipping point.',
        'Multilateral treaties must orchestrate clear liability rules and smart leverage points before congestion locks down key orbits.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và luyện nối ý giữa kinh tế vũ trụ với khái niệm ngoại ứng hệ thống.',
          en: 'Listen and practice connecting space economics to systemic externalities.',
        },
      ],
      voicePromptEn: 'Orbital debris is a negative externality that demands smart leverage points before reinforcing feedback loops close key orbits.',
      voicePromptVi: 'Rác vũ trụ là một ngoại ứng tiêu cực đòi hỏi các điểm đòn bẩy thông minh trước khi vòng phản hồi khuếch đại đóng sập các quỹ đạo trọng yếu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ôn tập đánh giá bằng chứng khoa học & bài kiểm tra nghe Checkpoint 29!',
        en: 'Day 2: Reviewing scientific evidence & Checkpoint 29 listening assessment!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint29-evidence-and-critical-listening',
      title: {
        vi: 'Ôn tập C1 (2/5): Kiểm chứng bằng chứng & Nghe hiểu phản biện',
        en: 'C1 Review 2: Scrutinizing Evidence & Critical Listening',
      },
      subtitle: {
        vi: 'corroborate, methodological, extrapolate, warrant',
        en: 'Catch hedged claims, confounders, and spurious links at full speed',
      },
      goal: {
        vi: 'Vượt qua bài kiểm tra nghe Checkpoint 29: nhận diện biến nhiễu, đánh giá lực thống kê và tách biệt sự thật khỏi thổi phồng.',
        en: 'Pass the Checkpoint 29 listening check by spotting confounders, weak baselines, and over-extrapolation.',
      },
      intro: {
        vi: 'Ngày 2 của Checkpoint 29 tập trung vào kỹ năng nghe phản biện chuẩn C1: bắt được sắc thái rào đón (hedging), điều kiện lưu ý (caveats) và những lỗ hổng phương pháp luận ẩn sau các bản tin công nghệ hay chính sách.',
        en: 'Day 2 of Checkpoint 29 sharpens critical C1 listening: catching subtle caveats, methodological flaws, and unwarranted extrapolations across fast-paced expert commentary.',
      },
      vocab: [
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'củng cố, xác thực chéo (bằng chứng độc lập khác cùng xác nhận)',
          example: 'Independent satellite telemetry helped corroborate ground-station reports of urban cooling.',
          exampleVi: 'Dữ liệu vệ tinh độc lập đã giúp xác thực chéo các báo cáo trạm mặt đất về hiện tượng làm mát đô thị.',
        },
        {
          en: 'methodological',
          ipa: '/ˌmeθ.ə.dəˈlɑː.dʒɪ.kəl/',
          vi: 'thuộc phương pháp luận',
          example: 'Ignoring baseline differences introduces a fatal methodological flaw into policy comparisons.',
          exampleVi: 'Bỏ qua khác biệt ở mốc xuất phát đưa vào một sai sót phương pháp luận nghiêm trọng khi so sánh chính sách.',
        },
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'ngoại suy vượt phạm vi dữ liệu',
          example: 'Analysts hesitated to extrapolate six-month pilot savings onto a twenty-year municipal bond.',
          exampleVi: 'Các nhà phân tích do dự khi ngoại suy mức tiết kiệm thử nghiệm sáu tháng sang trái phiếu đô thị hai mươi năm.',
        },
        {
          en: 'warrant',
          ipa: '/ˈwɔːr.ənt/',
          vi: 'bảo chứng, làm cho hợp lý / chính đáng',
          example: 'Preliminary correlations scarcely warrant shutting down an entire transit program overnight.',
          exampleVi: 'Những mối tương quan sơ bộ khó có thể làm chính đáng cho việc dừng cả một chương trình giao thông chỉ sau một đêm.',
        },
      ],
      patterns: [
        {
          en: 'Until independent datasets [corroborate] the pilot, [methodological] caveats prevent us from [extrapolating] claims that [warrant] sweeping reform.',
          vi: 'Cho đến khi các bộ dữ liệu độc lập [xác thực chéo] thử nghiệm, các lưu ý [phương pháp luận] ngăn ta [ngoại suy] những tuyên bố đủ sức [bảo chứng] cải cách diện rộng.',
        },
      ],
      pronunciation: [
        {
          sound: 'corroborate /kəˈrɑː.bə.reɪt/ · warrant /ˈwɔːr.ənt/',
          ipa: '/kəˈrɑː.bə.reɪt · ˈwɔːr.ənt/',
          tip: {
            vi: 'Nhấn âm ROB trong "corroborate": kuh-ROB-uh-rayt.',
            en: 'Stress ROB in "corroborate": kuh-ROB-uh-rayt.',
          },
          example: 'corroborate · methodological · extrapolate · warrant',
        },
      ],
      audioLines: [
        'Across space ventures, urban trials, and product launches, hype routinely races ahead of evidence.',
        'Whenever someone cites a dramatic percentage jump, ask what counterfactual baseline they compared against.',
        'Independent datasets must corroborate early findings before leaders extrapolate them across whole populations.',
        'Honest caveats and pre-registration separate durable truth from statistical noise.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn kiểm tra Checkpoint 29 và hoàn thành bài trắc nghiệm nghe hiểu.',
          en: 'Listen to the 3 Checkpoint 29 audio checks and complete the comprehension quiz.',
        },
      ],
      voicePromptEn: 'Unless independent studies corroborate the baseline, early correlations rarely warrant extrapolating into sweeping mandates.',
      voicePromptVi: 'Trừ phi các nghiên cứu độc lập xác thực chéo mốc đối chứng, tương quan ban đầu hiếm khi đủ cơ sở để ngoại suy thành quy định diện rộng.',
      nextDayTeaser: {
        vi: 'Ngày 3: Ôn tập quy hoạch đô thị thông minh & đánh đổi kiến trúc xanh!',
        en: 'Day 3: Reviewing smart urban planning & green architecture trade-offs!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Bài kiểm tra nghe Checkpoint 29: Nghe từng đoạn phân tích xuyên chủ đề và chọn đáp án đúng nhất.',
          en: 'Checkpoint 29 Listening Check: Listen to each cross-topic clip and choose the most accurate option.',
        },
        items: [
          {
            id: 'w326d2-q1',
            audioText: 'Yes, tree-lined avenues saw fewer heatstroke hospitalizations, yet those districts also had newer apartment insulation and better clinic access—two confounders the report barely mentioned.',
            question: {
              vi: 'Điểm yếu nào trong báo cáo làm suy yếu kết luận nhân quả về hàng cây xanh?',
              en: 'What flaw weakens the report’s causal claim about tree-lined avenues?',
            },
            options: [
              'Tree canopies actually raise nighttime temperatures',
              'Apartment insulation and clinic access acted as unaddressed confounders',
              'Hospital records are never reliable for heatstroke data',
              'The report surveyed too many neighborhoods over ten years',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khả năng cách nhiệt căn hộ và tiếp cận phòng khám là hai biến nhiễu chưa được báo cáo xử lý.',
              en: 'Newer insulation and better clinic access are unaddressed confounders.',
            },
          },
          {
            id: 'w326d2-q2',
            audioText: 'After our app simplified checkout, conversion climbed six percent, yet follow-up interviews exposed that confused shoppers were clicking "Subscribe" thinking it meant "Continue as Guest."',
            question: {
              vi: 'Phỏng vấn định tính đã phát hiện vấn đề gì đằng sau mức tăng 6% chuyển đổi?',
              en: 'What did qualitative interviews reveal behind the six-percent conversion bump?',
            },
            options: [
              'Guest checkout was completely broken on desktop browsers',
              'Ambiguous button labeling tricked confused users into unintended subscriptions',
              'Customers genuinely preferred annual plans over single purchases',
              'Telemetry tools miscounted page visits by six percent',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Nhãn nút gây hiểu nhầm khiến người dùng bấm "Đăng ký gói" vì tưởng là "Tiếp tục với tư cách khách".',
              en: 'Confusing labeling led shoppers to click "Subscribe" when they meant "Continue as Guest."',
            },
          },
          {
            id: 'w326d2-q3',
            audioText: 'Because our pilot satellite tug serviced cooperative test craft in an empty orbit, extrapolating those docking times to tumbling debris would be reckless.',
            question: {
              vi: 'Vì sao nhóm kỹ sư phản đối việc ngoại suy thời gian ghép nối của đợt thử nghiệm?',
              en: 'Why do the engineers warn against extrapolating the pilot docking times?',
            },
            options: [
              'Test satellites cooperated in empty orbit, unlike uncontrolled tumbling debris',
              'Fuel costs in empty orbits are higher than in crowded lanes',
              'LiDAR sensors stop working after five docking cycles',
              'Tumbling debris falls out of orbit within twenty-four hours',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Vệ tinh thử nghiệm hợp tác trong quỹ đạo trống khác hẳn với rác vũ trụ xoay mất kiểm soát.',
              en: 'Cooperative test targets in empty orbit do not match tumbling, uncontrolled debris.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint29-urban-and-architectural-tradeoffs',
      title: {
        vi: 'Ôn tập C1 (3/5): Đô thị thông minh & Đánh đổi kiến trúc bền vững',
        en: 'C1 Review 3: Urban Resilience & Architectural Trade-Offs',
      },
      subtitle: {
        vi: 'decarbonize, retrofitting, equitable, infrastructural',
        en: 'Balance embodied carbon, flood resilience, and housing fairness',
      },
      goal: {
        vi: 'Tổng hợp mạch lạc các đánh đổi trong quy hoạch đô thị: khử carbon, chống ngập bọt biển và bảo vệ người dân khỏi áp lực giá nhà.',
        en: 'Articulate urban trade-offs uniting decarbonization, sponge-city drainage, and equitable housing.',
      },
      intro: {
        vi: 'Ngày 3 ôn tập Tuần 324 và các chủ đề hạ tầng-môi trường trước đó: làm sao để thành phố vừa thông minh, vừa chống chịu khí hậu, vừa công bằng với người lao động?',
        en: 'Day 3 consolidates Week 324’s urban sustainability principles: lowering embodied carbon, cooling heat islands, and guarding against green gentrification.',
      },
      vocab: [
        {
          en: 'decarbonize',
          ipa: '/diːˈkɑːr.bə.naɪz/',
          vi: 'khử carbon, giảm phát thải',
          example: 'Mixed-use transit corridors help municipalities decarbonize transport and heating simultaneously.',
          exampleVi: 'Các hành lang giao thông đa chức năng giúp đô thị khử carbon đồng thời cho vận tải và sưởi ấm.',
        },
        {
          en: 'retrofitting',
          ipa: '/ˌret.roʊˈfɪt̬.ɪŋ/',
          vi: 'việc cải tạo nâng cấp công trình hiện hữu',
          example: 'Retrofitting aging civic blocks saves far more embodied carbon than razing them for glass towers.',
          exampleVi: 'Việc cải tạo các khối nhà công cũ tiết kiệm carbon hàm ẩn hơn nhiều so với san phẳng để xây tháp kính.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wɪ.t̬ə.bəl/',
          vi: 'công bằng xã hội',
          example: 'Equitable urban cooling directs canopy funding first to asphalt-heavy, low-income wards.',
          exampleVi: 'Làm mát đô thị công bằng hướng ngân sách trồng cây xanh trước tiên tới các phường thu nhập thấp nhiều nhựa đường.',
        },
        {
          en: 'infrastructural',
          ipa: '/ˌɪn.frəˈstrʌk.tʃɚ.əl/',
          vi: 'thuộc về cơ sở hạ tầng',
          example: 'Permeable streets and bioswales deliver dual infrastructural payoffs for flood control and urban shade.',
          exampleVi: 'Đường thấm nước và rãnh sinh học mang lại lợi ích hạ tầng kép cho kiểm soát ngập và che mát đô thị.',
        },
      ],
      patterns: [
        {
          en: 'True [infrastructural] progress means [retrofitting] cities to [decarbonize] rapidly while keeping green neighborhoods [equitable].',
          vi: 'Tiến bộ [hạ tầng] thực sự nghĩa là [cải tạo] đô thị để [khử carbon] nhanh chóng đồng thời giữ cho các khu phố xanh [công bằng].',
        },
      ],
      pronunciation: [
        {
          sound: 'infrastructural /ˌɪn.frəˈstrʌk.tʃɚ.əl/ · retrofitting /ˌret.roʊˈfɪt̬.ɪŋ/',
          ipa: '/ˌɪn.frəˈstrʌk.tʃɚ.əl · ˌret.roʊˈfɪt̬.ɪŋ/',
          tip: {
            vi: 'Nhấn âm STRUC trong "infrastructural" và giữ âm t nhẹ kiểu Mỹ ở "retrofitting".',
            en: 'Stress STRUC in "infrastructural" and use a light flap /t̬/ in "retrofitting".',
          },
          example: 'decarbonize · retrofitting · equitable · infrastructural',
        },
      ],
      audioLines: [
        'Green architecture begins by respecting the embodied carbon already standing in existing neighborhoods.',
        'Deep thermal retrofitting and adaptive reuse outperform demolition on almost every lifecycle scorecard.',
        'Outside, sponge-city wetlands and expanded tree canopies cool heat islands without locking streets in concrete.',
        'Yet infrastructural upgrades remain incomplete unless inclusionary housing keeps longtime residents rooted.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và trình bày lại 3 trụ cột của một khu phố Net-Zero công bằng.',
          en: 'Listen and summarize the 3 pillars of an equitable net-zero neighborhood.',
        },
      ],
      voicePromptEn: 'Retrofitting existing blocks to decarbonize cities works best when sponge-city parks remain equitable through inclusionary zoning.',
      voicePromptVi: 'Cải tạo các khu nhà hiện hữu để khử carbon đô thị hiệu quả nhất khi công viên bọt biển vẫn công bằng nhờ quy hoạch hòa nhập.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập chiến lược sản phẩm nhân bản & đạo đức dữ liệu!',
        en: 'Day 4: Reviewing ethical UX design & digital trust!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint29-human-centered-product-ethics',
      title: {
        vi: 'Ôn tập C1 (4/5): Chiến lược Sản phẩm Nhân bản & Đạo đức UX',
        en: 'C1 Review 4: Ethical Product Strategy & User Autonomy',
      },
      subtitle: {
        vi: 'coercive, transparent, inclusive, validate',
        en: 'Contrast manipulative growth hacks with accessible, human-centered UX',
      },
      goal: {
        vi: 'Tổng hợp chuẩn C1 về thiết kế lấy con người làm trung tâm: khám phá thực địa, tiếp cận đa dạng, chống thao túng và đo lường bền vững.',
        en: 'Synthesize ethnographic discovery, inclusive accessibility, anti-dark-pattern ethics, and retention metrics.',
      },
      intro: {
        vi: 'Ngày 4 kết nối Tuần 325 với các chủ đề công nghệ có trách nhiệm: khi giao diện chạm tới hàng triệu người mỗi ngày, thiết kế không chỉ là thẩm mỹ mà là lựa chọn đạo đức.',
        en: 'Day 4 links Week 325’s human-centered UX principles to broader digital ethics: clear mental models, edge-case empathy, and rejecting coercive funnels.',
      },
      vocab: [
        {
          en: 'coercive',
          ipa: '/koʊˈɝː.sɪv/',
          vi: 'mang tính ép buộc / thao túng tâm lý',
          example: 'Guilt-tripping pop-ups represent coercive UX that undermines genuine user loyalty.',
          exampleVi: 'Các cửa sổ bật lên gây mặc cảm tội lỗi thể hiện UX mang tính ép buộc làm suy yếu lòng trung thành thật sự của người dùng.',
        },
        {
          en: 'transparent',
          ipa: '/trænsˈper.ənt/',
          vi: 'minh bạch, rõ ràng không che giấu',
          example: 'Transparent pricing and frictionless exit buttons actually reduce costly customer-support escalations.',
          exampleVi: 'Bảng giá minh bạch và nút thoát trơn tru thực tế giúp giảm mạnh các ca khiếu nại hỗ trợ tốn kém.',
        },
        {
          en: 'inclusive',
          ipa: '/ɪnˈkluː.sɪv/',
          vi: 'hòa nhập, bao trùm mọi đối tượng người dùng',
          example: 'Inclusive design considers low-bandwidth phones, color blindness, and screen readers from sprint one.',
          exampleVi: 'Thiết kế hòa nhập tính đến điện thoại mạng yếu, mù màu và trình đọc màn hình ngay từ tuần phát triển đầu tiên.',
        },
        {
          en: 'validate',
          ipa: '/ˈvæl.ə.deɪt/',
          vi: 'kiểm chứng thực tế',
          example: 'Validate every redesign against real user behavior rather than internal assumptions or survivorship bias.',
          exampleVi: 'Kiểm chứng mọi bản thiết kế lại dựa trên hành vi người dùng thật thay vì giả định nội bộ hay thiên kiến sống sót.',
        },
      ],
      patterns: [
        {
          en: 'Replacing [coercive] funnels with [transparent], [inclusive] flows lets teams [validate] real value and earn lasting retention.',
          vi: 'Thay thế phễu [ép buộc] bằng luồng [minh bạch], [hòa nhập] giúp nhóm [kiểm chứng] giá trị thật và đạt tỷ lệ giữ chân bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'coercive /koʊˈɝː.sɪv/ · inclusive /ɪnˈkluː.sɪv/',
          ipa: '/koʊˈɝː.sɪv · ɪnˈkluː.sɪv/',
          tip: {
            vi: 'Nhấn âm ER (/ˈɝː/) trong "coercive" và CLOO trong "inclusive".',
            en: 'Stress ER in "coercive" and CLOO in "inclusive".',
          },
          example: 'coercive · transparent · inclusive · validate',
        },
      ],
      audioLines: [
        'Human-centered design starts in the field, uncovering latent needs before engineering locks in features.',
        'Cutting cognitive load and building inclusive accessibility help edge-case users and power users alike.',
        'When growth teams reject coercive dark patterns, transparent consent becomes a durable trust advantage.',
        'Pair qualitative interviews with telemetry to validate changes against your North Star metric.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm tóm tắt 60 giây về tiêu chuẩn của một sản phẩm công nghệ nhân bản.',
          en: 'Listen and record a 60-second summary of what defines a human-centered product.',
        },
      ],
      voicePromptEn: 'Rejecting coercive dark patterns in favor of inclusive, transparent workflows lets product teams validate genuine value.',
      voicePromptVi: 'Từ chối bẫy giao diện ép buộc để chọn luồng minh bạch, hòa nhập giúp đội ngũ sản phẩm kiểm chứng giá trị đích thực.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tinh chỉnh sắc thái C1 – Rào đón, Nhượng bộ & Khung lập luận học thuật!',
        en: 'Day 5: C1 rhetorical precision – Hedging, concession & framing!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint29-c1-rhetorical-precision',
      title: {
        vi: 'Làm chủ sắc thái C1: Rào đón, Nhượng bộ & Khung lập luận',
        en: 'C1 Mastery: Hedging, Concession & Academic Framing',
      },
      subtitle: {
        vi: 'nuanced, caveat, arguably, underpin',
        en: 'Upgrade blunt opinions into measured, authoritative C1 arguments',
      },
      goal: {
        vi: 'Nâng cấp các câu phát biểu thẳng thừng mức B2 thành lập luận chuẩn C1 có rào đón tinh tế, nhượng bộ chiến lược và cấu trúc sắc bén.',
        en: 'Elevate blunt claims into calibrated C1 arguments using hedging, strategic concession, and precision framing.',
      },
      intro: {
        vi: 'Sự khác biệt lớn nhất giữa B2 và C1 không nằm ở việc nói dài hơn, mà ở độ chuẩn xác của sắc thái: biết khi nào nên khẳng định, khi nào cần rào đón (arguably), và cách thừa nhận điểm hợp lý của phe đối lập (concession) để lập luận của mình vững chắc hơn.',
        en: 'What separates C1 fluency from B2 isn’t wordiness—it is rhetorical precision: calibrating certainty, conceding fair counterpoints gracefully, and anchoring claims in clear mechanisms.',
      },
      vocab: [
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'tinh tế, đa chiều sắc thái (tránh trắng đen cực đoan)',
          example: 'A nuanced policy recognizes that commercial innovation and public oversight need not be adversaries.',
          exampleVi: 'Một chính sách đa chiều tinh tế nhận ra rằng đổi mới thương mại và giám sát công không nhất thiết đối đầu nhau.',
        },
        {
          en: 'arguably',
          ipa: '/ˈɑːrɡ.ju.ə.bli/',
          vi: 'có thể lập luận là (cách nói rào đón chuẩn C1 khi nêu nhận định mạnh)',
          example: 'Embodied carbon is arguably the most overlooked blind spot in contemporary skyscraper codes.',
          exampleVi: 'Carbon hàm ẩn có thể nói là điểm mù bị bỏ sót nhiều nhất trong quy chuẩn nhà cao tầng đương đại.',
        },
        {
          en: 'underpin',
          ipa: '/ˌʌn.dɚˈpɪn/',
          vi: 'làm nền tảng nâng đỡ cho',
          example: 'Transparent incentives underpin every resilient civic and digital system.',
          exampleVi: 'Các cơ chế khuyến khích minh bạch làm nền tảng nâng đỡ cho mọi hệ thống đô thị và số bền vững.',
        },
        {
          en: 'notwithstanding',
          ipa: '/ˌnɑːt.wɪθˈstæn.dɪŋ/',
          vi: 'mặc dù / bất chấp (trang trọng, chuẩn C1)',
          example: 'Initial capital hurdles notwithstanding, reusable launch architecture transformed global telecom economics.',
          exampleVi: 'Bất chấp rào cản vốn ban đầu, kiến trúc tên lửa tái sử dụng đã biến đổi kinh tế viễn thông toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'While [counterargument] holds merit, [X] is [arguably] the factor that [underpins] long-term resilience—[caveat] notwithstanding.',
          vi: 'Mặc dù [luận điểm phản biện] có phần hợp lý, [X] [có thể nói là] yếu tố [làm nền tảng] cho sức chống chịu dài hạn—bất chấp [lưu ý].',
        },
      ],
      pronunciation: [
        {
          sound: 'nuanced /ˈnuː.ɑːnst/ · arguably /ˈɑːrɡ.ju.ə.bli/',
          ipa: '/ˈnuː.ɑːnst · ˈɑːrɡ.ju.ə.bli/',
          tip: {
            vi: 'Đọc "nuanced" 2 âm tiết NOO-ahnst với âm /st/ rõ ở cuối; nhấn AR trong "arguably".',
            en: 'Pronounce "nuanced" as two syllables (NOO-ahnst) with a crisp /st/ ending.',
          },
          example: 'nuanced · arguably · underpin · notwithstanding',
        },
      ],
      audioLines: [
        'Sweeping generalizations like "always" or "never" make complex arguments easy to dismantle.',
        'At C1 level, hedging with "arguably" or "to a large extent" signals disciplined analytical judgment.',
        'Similarly, acknowledging strong counterpoints early makes your final synthesis far more persuasive.',
        'Whether discussing lunar fuel depots or UX ethics, nuanced framing lets sound evidence speak clearly.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và viết/nói lại một quan điểm cá nhân có dùng "arguably" và một vế nhượng bộ.',
          en: 'Listen and reframe one personal opinion using "arguably" and a strategic concession.',
        },
      ],
      voicePromptEn: 'A nuanced synthesis recognizes valid caveats while identifying the core incentives that underpin resilient systems.',
      voicePromptVi: 'Một tổng hợp tinh tế biết ghi nhận các lưu ý hợp lý đồng thời chỉ ra những động lực cốt lõi nâng đỡ các hệ thống bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 6: Checkpoint 29 Speed Drill – Phản xạ C1 xuyên suốt các lĩnh vực!',
        en: 'Day 6: Checkpoint 29 Speed Drill – Cross-domain C1 fluency!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week326-speed-drill',
      title: {
        vi: 'Phản xạ nhanh Checkpoint 29: Tổng hợp liên ngành C1',
        en: 'Checkpoint 29 Speed Drill: Cross-Domain C1 Fluency',
      },
      subtitle: {
        vi: 'synthesize, reconcile, counterbalance, trajectory',
        en: 'Connect space, science, cities, and UX under an 8-second timer',
      },
      goal: {
        vi: 'Phản hồi lưu loát trong 8 giây trước các câu hỏi tổng hợp liên ngành của Checkpoint 29 (Tuần 317–325).',
        en: 'Deliver cohesive, cross-disciplinary C1 answers within 8 seconds across Checkpoint 29 themes.',
      },
      intro: {
        vi: 'Bài Speed Drill tổng kết của Checkpoint 29! Mỗi câu hỏi hôm nay thử thách khả năng kết nối nhanh giữa công nghệ, bằng chứng, đô thị và con người trong đúng 8 giây.',
        en: 'Checkpoint 29 Speed Drill! Each prompt tests your ability to connect technology, scientific evidence, urban policy, and human-centered design in 8 decisive seconds.',
      },
      vocab: [
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp thành chỉnh thể mạch lạc',
          example: 'Strong briefings synthesize technical constraints and human impacts into one clear decision path.',
          exampleVi: 'Các báo cáo sắc bén tổng hợp ràng buộc kỹ thuật và tác động con người thành một hướng quyết định rõ ràng.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa hai mục tiêu hoặc nguồn dữ liệu tưởng chừng mâu thuẫn',
          example: 'Planners must reconcile rapid housing growth with permeable flood protection.',
          exampleVi: 'Các nhà quy hoạch phải dung hòa tốc độ tăng trưởng nhà ở với giải pháp chống ngập thấm nước.',
        },
        {
          en: 'counterbalance',
          ipa: '/ˌkaʊn.t̬ɚˈbæl.əns/',
          vi: 'tạo đối trọng cân bằng',
          example: 'Inclusionary housing quotas counterbalance the rent spikes triggered by new transit hubs.',
          exampleVi: 'Hạn mức nhà ở hòa nhập tạo đối trọng cân bằng cho đợt tăng giá thuê do đầu mối giao thông mới gây ra.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát triển / xu hướng vận động',
          example: 'Small early design defaults often alter a platform’s ethical trajectory for years.',
          exampleVi: 'Những thiết lập mặc định nhỏ ban đầu thường làm thay đổi quỹ đạo đạo đức của một nền tảng trong nhiều năm.',
        },
      ],
      patterns: [
        {
          en: 'To [reconcile] competing priorities, leaders must [synthesize] empirical [caveats] and [counterbalance] short-term speed with long-term [trajectory].',
          vi: 'Để [dung hòa] các ưu tiên cạnh tranh, lãnh đạo cần [tổng hợp] các [lưu ý] thực chứng và [cân bằng đối trọng] giữa tốc độ ngắn hạn với [quỹ đạo] dài hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/ · trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/ˈsɪn.θə.saɪz · trəˈdʒek.tɚ.i/',
          tip: {
            vi: 'Giữ âm /θ/ ở "synthesize" và nhấn âm JEC trong "trajectory".',
            en: 'Keep /θ/ crisp in "synthesize" and stress JEC in "trajectory".',
          },
          example: 'synthesize · reconcile · counterbalance · trajectory',
        },
      ],
      audioLines: [
        'Checkpoint drills test whether high-level vocabulary flows naturally when topics switch suddenly.',
        'Anchor every 8-second reply around one verb—reconcile, corroborate, mitigate, or validate.',
        'Maintain calm pacing without rushing your ending consonants.',
        'Let’s run the final three cross-domain C1 speed prompts.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 câu Speed Drill tổng hợp trong thời gian 8 giây mỗi câu.',
          en: 'Complete all 3 cross-domain Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'To keep innovation on a sustainable trajectory, we must synthesize solid evidence and counterbalance private speed with public stewardship.',
      voicePromptVi: 'Để giữ đổi mới sáng tạo trên quỹ đạo bền vững, ta cần tổng hợp bằng chứng vững chắc và cân bằng tốc độ tư nhân với trách nhiệm công.',
      nextDayTeaser: {
        vi: 'Ngày 7: Hội thảo tổng kết Checkpoint 29 cùng Điều phối viên Tiến sĩ Nadia Brooks!',
        en: 'Day 7: Checkpoint 29 Cross-Disciplinary Symposium with Dr. Nadia Brooks!',
      },
      speedDrill: [
        {
          id: 'w326-sd1',
          promptEn: 'What single systems-thinking lesson links orbital space debris and urban traffic planning?',
          promptVi: 'Bài học tư duy hệ thống nào kết nối giữa rác vũ trụ trên quỹ đạo và quy hoạch giao thông đô thị?',
          sampleAnswerEn: 'Both suffer negative externalities in a shared commons unless smart leverage points curb reinforcing feedback loops.',
          sampleAnswerVi: 'Cả hai đều chịu ngoại ứng tiêu cực trong tài sản chung trừ khi các điểm đòn bẩy thông minh kiềm chế vòng phản hồi khuếch đại.',
          targetSeconds: 8,
        },
        {
          id: 'w326-sd2',
          promptEn: 'How should a team verify whether a bold new feature or green policy actually worked?',
          promptVi: 'Một nhóm nên kiểm chứng thế nào xem một tính năng mới hay chính sách xanh có thực sự hiệu quả không?',
          sampleAnswerEn: 'Compare against a counterfactual baseline, check for confounders, and corroborate telemetry with qualitative field evidence.',
          sampleAnswerVi: 'Hãy so với mốc đối chứng phản chứng, kiểm tra biến nhiễu và xác thực chéo số liệu với bằng chứng thực địa định tính.',
          targetSeconds: 8,
        },
        {
          id: 'w326-sd3',
          promptEn: 'Reconcile commercial urgency with long-term trust in either space ventures or UX design.',
          promptVi: 'Hãy dung hòa áp lực thương mại khẩn trương với niềm tin dài hạn trong dự án vũ trụ hoặc thiết kế UX.',
          sampleAnswerEn: 'Transparent compliance and inclusive, frictionless design protect long-term retention far better than coercive shortcuts.',
          sampleAnswerVi: 'Tuân thủ minh bạch và thiết kế hòa nhập, trơn tru bảo vệ tỷ lệ giữ chân dài hạn tốt hơn nhiều so với đường tắt ép buộc.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week326-roleplay',
      title: {
        vi: 'Hội thảo Checkpoint 29: Diễn đàn Liên ngành Chuẩn C1',
        en: 'Checkpoint 29 Panel: Cross-Disciplinary C1 Symposium',
      },
      subtitle: {
        vi: 'interdisciplinary, benchmark, accountability, synthesize',
        en: 'Demonstrate full Weeks 317–325 C1 mastery across 6 symposium turns',
      },
      goal: {
        vi: 'Hoàn thành xuất sắc buổi tọa đàm liên ngành Checkpoint 29 cùng Tiến sĩ Nadia Brooks, kết nối nhuần nhuyễn vũ trụ, khoa học thực chứng, đô thị bền vững và thiết kế nhân bản.',
        en: 'Complete a 6-turn C1 symposium panel weaving space governance, evidence rigor, urban resilience, and human-centered UX.',
      },
      intro: {
        vi: 'Chào mừng đến Ngày 7 Tuần 326—chốt chặng Checkpoint 29! Bạn được mời tham gia diễn đàn liên ngành do Tiến sĩ Nadia Brooks điều phối để chia sẻ góc nhìn C1 về cách xây dựng công nghệ, hạ tầng và thành phố phục vụ con người.',
        en: 'Welcome to the Checkpoint 29 Finale! You are a guest panelist at an interdisciplinary symposium moderated by Dr. Nadia Brooks, synthesizing Weeks 317–325 into crisp, authoritative C1 responses.',
      },
      vocab: [
        {
          en: 'interdisciplinary',
          ipa: '/ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i/',
          vi: 'liên ngành (kết nối nhiều lĩnh vực chuyên môn)',
          example: 'Solving urban climate resilience requires interdisciplinary collaboration across engineers, sociologists, and designers.',
          exampleVi: 'Giải quyết khả năng chống chịu khí hậu đô thị đòi hỏi hợp tác liên ngành giữa kỹ sư, nhà xã hội học và nhà thiết kế.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình minh bạch',
          example: 'Clear accountability prevents shared orbital corridors or civic sensor grids from becoming neglected commons.',
          exampleVi: 'Trách nhiệm giải trình rõ ràng giúp ngăn các hành lang quỹ đạo chung hay mạng cảm biến đô thị bị bỏ mặc.',
        },
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'chuẩn mực tham chiếu',
          example: 'Independent replicability sets the benchmark for distinguishing genuine breakthroughs from marketing spin.',
          exampleVi: 'Khả năng tái lập độc lập đặt ra chuẩn mực để phân biệt đột phá thật sự với chiêu trò tiếp thị.',
        },
        {
          en: 'steward',
          ipa: '/ˈstuː.ɚd/',
          vi: 'người gìn giữ, quản lý có trách nhiệm dài hạn',
          example: 'Modern innovators must act as long-term stewards of both digital attention and shared physical environments.',
          exampleVi: 'Những người đổi mới hiện đại phải hành động như người gìn giữ dài hạn cho cả sự chú ý số lẫn môi trường vật lý chung.',
        },
      ],
      patterns: [
        {
          en: 'From an [interdisciplinary] standpoint, durable progress sets evidence as its [benchmark] and treats innovators as [stewards] with clear [accountability].',
          vi: 'Từ góc độ [liên ngành], tiến bộ bền vững lấy bằng chứng làm [chuẩn mực] và coi người đổi mới là [người gìn giữ] có [trách nhiệm giải trình] rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'interdisciplinary /ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i/ · accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/ˌɪn.t̬ɚˈdɪs.ə.plə.ner.i · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm DIS trong "interdisciplinary" và BIL trong "accountability".',
            en: 'Stress DIS in "interdisciplinary" and BIL in "accountability".',
          },
          example: 'interdisciplinary · accountability · benchmark · steward',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Dr. Nadia Brooks', text: 'Welcome to our interdisciplinary symposium. What single principle connects space ventures, cities, and digital products?' },
        { speaker: 'B', speakerLabel: 'Panelist', text: 'Arguably, every complex system needs clear accountability so private speed never degrades a shared commons.' },
        { speaker: 'A', speakerLabel: 'Dr. Nadia Brooks', text: 'And when leaders pitch bold promises—like smart-city grids or AI UX—how do we separate substance from hype?' },
        { speaker: 'B', speakerLabel: 'Panelist', text: 'Make counterfactual evidence and independent replicability our benchmark, while checking closely for confounders.' },
        { speaker: 'A', speakerLabel: 'Dr. Nadia Brooks', text: 'Finally, what keeps technological progress aligned with everyday human dignity?' },
        { speaker: 'B', speakerLabel: 'Panelist', text: 'Ethnographic discovery, inclusive accessibility, and acting as long-term stewards of user trust and equitable communities.' },
      ],
      missionSteps: [
        {
          vi: 'Nghe tọa đàm mẫu 6 lượt và hoàn thành phần nhập vai diễn giả liên ngành Checkpoint 29.',
          en: 'Listen to the 6-turn panel and complete the Checkpoint 29 symposium role-play.',
        },
      ],
      voicePromptEn: 'Across space, cities, and UX, interdisciplinary stewardship sets rigorous evidence as its benchmark and protects human accountability.',
      voicePromptVi: 'Từ vũ trụ, đô thị đến UX, tinh thần gìn giữ liên ngành lấy bằng chứng chặt chẽ làm chuẩn mực và bảo vệ trách nhiệm giải trình vì con người.',
      nextDayTeaser: {
        vi: 'Hoàn thành Checkpoint 29! Sẵn sàng bước vào Tuần 327 với nền tảng C1 vững vàng!',
        en: 'Checkpoint 29 complete! Ready to advance into Week 327 with sharp C1 mastery!',
      },
      rolePlay: {
        scenario: {
          vi: 'Diễn đàn liên ngành tổng kết Checkpoint 29 do Tiến sĩ Nadia Brooks điều phối.',
          en: 'Checkpoint 29 interdisciplinary symposium panel moderated by Dr. Nadia Brooks.',
        },
        partnerName: 'Dr. Nadia Brooks',
        learnerRole: 'Diễn giả Khách mời Liên ngành (Interdisciplinary Panelist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to our Checkpoint 29 panel! Looking across commercial spaceflight and smart urban planning, what systemic risk worries you most?',
            vi: 'Chào mừng đến tọa đàm Checkpoint 29! Nhìn xuyên suốt từ hàng không vũ trụ thương mại đến quy hoạch đô thị thông minh, rủi ro hệ thống nào khiến bạn lo ngại nhất?',
          },
          {
            speaker: 'learner',
            en: 'Arguably, unpriced negative externalities. Whether it is orbital debris or urban displacement, rapid growth harms a shared commons unless clear accountability and leverage points are enforced.',
            vi: 'Có thể nói là các ngoại ứng tiêu cực chưa được định giá. Dù là rác quỹ đạo hay việc đẩy bật cư dân đô thị, tăng trưởng nhanh sẽ làm hại tài sản chung nếu thiếu trách nhiệm giải trình và điểm đòn bẩy rõ ràng.',
            hint: {
              vi: 'Dùng "arguably", "negative externalities", "commons" và "accountability".',
              en: 'Use "arguably", "negative externalities", "commons", and "accountability".',
            },
          },
          {
            speaker: 'partner',
            en: 'Well put. Now, when city officials or startups present glowing pilot data, how should an evidence-minded leader respond?',
            vi: 'Diễn đạt rất hay. Vậy khi lãnh đạo thành phố hay startup đưa ra số liệu thử nghiệm rực rỡ, người có tư duy bằng chứng nên phản hồi thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Keep independent replicability as our benchmark—check for confounders, demand a counterfactual baseline, and avoid extrapolating anecdotal wins.',
            vi: 'Hãy giữ khả năng tái lập độc lập làm chuẩn mực—kiểm tra biến nhiễu, đòi hỏi mốc đối chứng phản chứng và tránh ngoại suy từ các thắng lợi cá biệt.',
            hint: {
              vi: 'Dùng "replicability", "benchmark", "confounders", "counterfactual" và "extrapolating".',
              en: 'Use "replicability", "benchmark", "confounders", "counterfactual", and "extrapolating".',
            },
          },
          {
            speaker: 'partner',
            en: 'And finally, how do human-centered design principles tie this whole interdisciplinary picture together?',
            vi: 'Và cuối cùng, các nguyên tắc thiết kế lấy con người làm trung tâm gắn kết bức tranh liên ngành này ra sao?',
          },
          {
            speaker: 'learner',
            en: 'By acting as ethical stewards—pairing ethnographic discovery and inclusive accessibility with transparent, non-coercive choices that earn lasting human trust.',
            vi: 'Bằng việc đóng vai trò người gìn giữ có đạo đức—kết hợp quan sát thực địa và khả năng tiếp cận hòa nhập với các lựa chọn minh bạch, không ép buộc để giành niềm tin bền lâu của con người.',
            hint: {
              vi: 'Dùng "stewards", "ethnographic", "accessibility", "transparent" và "non-coercive".',
              en: 'Use "stewards", "ethnographic", "accessibility", "transparent", and "non-coercive".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w326-c1',
          label: { vi: 'Tổng hợp từ vựng liên ngành C1', en: 'Cross-domain C1 lexical synthesis' },
          description: { vi: 'Kết nối tự nhiên các từ khóa Tuần 322–325 cùng sắc thái rào đón và chuẩn mực bằng chứng.', en: 'Wove space, evidence, urban, and UX lexis seamlessly with C1 hedging.' },
          maxPoints: 5,
        },
        {
          id: 'w326-c2',
          label: { vi: 'Tư duy hệ thống & sắc thái lập luận', en: 'Systems framing & rhetorical nuance' },
          description: { vi: 'Trả lời sâu sắc, cân bằng giữa đổi mới, bằng chứng khoa học và trách nhiệm xã hội.', en: 'Balanced innovation, empirical rigor, and public accountability persuasively.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_322_TO_326: LessonDay[] = [
  ...WEEK_322,
  ...WEEK_323,
  ...WEEK_324,
  ...WEEK_325,
  ...WEEK_326,
];
