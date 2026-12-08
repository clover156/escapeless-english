import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_152 = buildWeekLessons({
  weekNumber: 152,
  level: 'Level A2→B1',
  weekTitleVi: 'Giao thông xanh & Thành phố tương lai',
  weekTitleEn: 'Green Transport & Future Cities',
  days: [
    {
      dayNumber: 1,
      slug: 'clean-commuting-options',
      title: { vi: 'Di chuyển xanh: Xe đạp, Metro & Xe điện', en: 'Clean Commuting: Bikes, Rail & EVs' },
      subtitle: { vi: 'electric vehicle, bike lane, emissions, congestion', en: 'Rethink how we move through cities' },
      goal: {
        vi: 'Trình bày lợi ích của làn đường xe đạp, tàu điện và xe điện trong việc giảm kẹt xe và khí thải.',
        en: 'Explain how bike lanes, rail, and EVs cut congestion and emissions.',
      },
      intro: {
        vi: 'Tuần 152 đưa bạn vào chủ đề giao thông xanh và đô thị thông minh: làm thế nào để đi lại nhanh, sạch và bớt ùn tắc ("congestion")?',
        en: 'Week 152 explores green transport and future cities—moving faster and cleaner while reducing urban congestion.',
      },
      vocab: [
        { en: 'emissions', ipa: '/ɪˈmɪʃ.ənz/', vi: 'khí thải', example: 'Electric buses help cut urban carbon emissions.', exampleVi: 'Xe buýt điện giúp cắt giảm khí thải carbon đô thị.' },
        { en: 'congestion', ipa: '/kənˈdʒes.tʃən/', vi: 'sự ùn tắc giao thông', example: 'Better subway lines ease rush-hour congestion.', exampleVi: 'Các tuyến tàu điện tốt hơn giúp giảm ùn tắc giờ cao điểm.' },
        { en: 'bike lane', ipa: '/ˈbaɪk leɪn/', vi: 'làn đường dành riêng cho xe đạp', example: 'Protected bike lanes make cycling safe for commuters.', exampleVi: 'Làn xe đạp có dải phân cách giúp việc đạp xe đi làm an toàn.' },
        { en: 'electric vehicle', ipa: '/ɪˈlek.trɪk ˈviː.ə.kəl/', vi: 'xe chạy điện (EV)', example: 'More drivers are switching to electric vehicles.', exampleVi: 'Ngày càng nhiều tài xế chuyển sang dùng xe điện.' },
      ],
      patterns: [
        {
          en: 'Expanding [protected bike lanes] would encourage commuters to [leave their cars at home].',
          vi: 'Mở rộng [làn xe đạp an toàn] sẽ khuyến khích người đi làm [để ô tô ở nhà].',
        },
        {
          en: 'Switching to [electric buses] cuts [air pollution and traffic noise].',
          vi: 'Chuyển sang [xe buýt điện] giúp giảm [ô nhiễm không khí và tiếng ồn giao thông].',
        },
      ],
      pronunciation: [
        {
          sound: 'congestion /kənˈdʒes.tʃən/',
          ipa: '/kənˈdʒes.tʃən/',
          tip: { vi: 'Nhấn âm 2 JÉS: kần-JÉS-chần.', en: 'Stress JES: kuhn-JES-chuhn.' },
          example: 'congestion · emissions · vehicle',
        },
      ],
      audioLines: [
        'Every morning, rush-hour congestion slows down the whole city.',
        'If we build more protected bike lanes, short trips become fast and safe.',
        'Cities are also replacing old diesel buses with quiet electric vehicles.',
        'Together, these changes lower emissions and make streets pleasant to walk on.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý câu điều kiện loại 1 "If we build...".', en: 'Listen to the 4 lines, noting "If we build...".' },
        { vi: 'Nói 2 câu về giải pháp giao thông xanh ở thành phố bạn.', en: 'Suggest 2 green transport ideas for your city.' },
      ],
      voicePromptEn: 'Building protected bike lanes and switching to electric buses will ease congestion and cut emissions.',
      voicePromptVi: 'Xây dựng làn xe đạp an toàn và chuyển sang xe buýt điện sẽ giảm ùn tắc và cắt giảm khí thải.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận về khu phố đi bộ & 15-minute city!', en: 'Day 2: Walkable neighborhoods & 15-minute cities!' },
    },
    {
      dayNumber: 2,
      slug: 'walkable-future-cities',
      title: { vi: 'Thành phố đi bộ & Khái niệm "15-Minute City"', en: 'Walkable Streets & 15-Minute Cities' },
      subtitle: { vi: 'pedestrian-only, walkable, green space, urban planner', en: 'Design neighborhoods around people, not cars' },
      goal: {
        vi: 'Nghe hiểu khái niệm khu phố đi bộ và thành phố mà mọi tiện ích thiết yếu chỉ cách 15 phút đi bộ hoặc đạp xe.',
        en: 'Understand walkable urban design and the 15-minute city concept.',
      },
      intro: {
        vi: 'Các nhà quy hoạch đô thị ("urban planners") đang thiết kế lại thành phố sao cho trường học, chợ, công viên đều nằm trong bán kính 15 phút đi bộ.',
        en: 'Urban planners are redesigning cities so schools, markets, and parks sit within a 15-minute walk or bike ride.',
      },
      vocab: [
        { en: 'walkable', ipa: '/ˈwɑː.kə.bəl/', vi: 'thuận tiện để đi bộ', example: 'A walkable neighborhood keeps residents active and connected.', exampleVi: 'Khu phố thuận tiện đi bộ giúp cư dân năng động và gắn kết.' },
        { en: 'pedestrian-only', ipa: '/pəˌdes.tri.ənˈoʊn.li/', vi: 'chỉ dành cho người đi bộ', example: 'They turned the central square into a pedestrian-only zone.', exampleVi: 'Họ biến quảng trường trung tâm thành khu vực chỉ dành cho người đi bộ.' },
        { en: 'green space', ipa: '/ˈɡriːn speɪs/', vi: 'không gian xanh (công viên, hàng cây)', example: 'Every district needs accessible green space.', exampleVi: 'Mỗi quận đều cần không gian xanh dễ tiếp cận.' },
        { en: 'urban planner', ipa: '/ˈɝː.bən ˈplæn.ɚ/', vi: 'nhà quy hoạch đô thị', example: 'Urban planners are adding shaded sidewalks.', exampleVi: 'Các nhà quy hoạch đô thị đang bổ sung vỉa hè có bóng mát.' },
      ],
      patterns: [
        {
          en: 'When a city becomes more [walkable], residents rely less on [private cars].',
          vi: 'Khi thành phố [dễ đi bộ] hơn, cư dân ít phụ thuộc vào [xe cá nhân] hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'pedestrian /pəˈdes.tri.ən/',
          ipa: '/pəˈdes.tri.ən/',
          tip: { vi: 'Nhấn âm 2 DÉS: pờ-DÉS-tri-ần.', en: 'Stress DES: puh-DES-tree-uhn.' },
          example: 'pedestrian-only · walkable · green space',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you heard about the new "15-minute city" project in our district?' },
        { speaker: 'B', text: 'Sort of—is that where urban planners put groceries, parks, and clinics within a 15-minute walk?' },
        { speaker: 'A', text: 'Exactly! They are also creating pedestrian-only streets and planting more trees for shade.' },
        { speaker: 'B', text: 'That sounds amazing. More walkable streets and green space would make weekends so relaxing.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 câu về điều bạn muốn thêm vào khu phố mình ở.', en: 'Say 1 thing you would add to your neighborhood.' },
      ],
      voicePromptEn: 'Making neighborhoods more walkable with pedestrian-only streets and green space reduces car use.',
      voicePromptVi: 'Làm cho khu phố dễ đi bộ hơn với phố đi bộ và không gian xanh giúp giảm việc dùng ô tô.',
      nextDayTeaser: { vi: 'Ngày 3: Công nghệ thông minh trong thành phố tương lai!', en: 'Day 3: Smart technology in future cities!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w152d2-q1',
            question: { vi: 'Dự án "15-minute city" hướng tới điều gì?', en: 'What is the goal of a 15-minute city?' },
            options: ['Driving faster on highways', 'Putting daily essentials within a 15-minute walk', 'Building taller parking garages'],
            correctIndex: 1,
            explanation: { vi: 'Đặt cửa hàng, công viên, phòng khám trong phạm vi 15 phút đi bộ.', en: 'Groceries, parks, and clinics within a 15-minute walk.' },
          },
          {
            id: 'w152d2-q2',
            question: { vi: 'Họ đang làm gì với đường phố để người đi bộ thoải mái hơn?', en: 'What are they adding for walkers?' },
            options: ['Pedestrian-only streets and shade trees', 'More toll booths', 'Wider car lanes'],
            correctIndex: 0,
            explanation: { vi: 'Tạo phố đi bộ và trồng thêm cây lấy bóng mát.', en: 'Pedestrian-only streets and trees for shade.' },
          },
          {
            id: 'w152d2-q3',
            question: { vi: 'Người B nghĩ sao về ý tưởng này?', en: 'How does Speaker B feel about the project?' },
            options: ['It sounds relaxing', 'It is impossible', 'It will cause traffic'],
            correctIndex: 0,
            explanation: { vi: 'Người B thấy cuối tuần sẽ rất thư giãn.', en: 'Weekends would be so relaxing.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'smart-city-infrastructure',
      title: { vi: 'Hạ tầng thông minh & Năng lượng sạch', en: 'Smart Infrastructure & Clean Power' },
      subtitle: { vi: 'charging station, smart traffic light, solar-powered, reliable', en: 'How tech supports greener cities' },
      goal: {
        vi: 'Nghe hiểu cách đèn giao thông thông minh, trạm sạc và điện mặt trời vận hành thành phố tương lai.',
        en: 'Understand how smart lights, charging stations, and solar power modernize cities.',
      },
      intro: {
        vi: 'Thành phố tương lai không chỉ cần xe điện mà còn cần trạm sạc ("charging stations") phủ khắp và hệ thống giao thông thông minh đồng bộ.',
        en: 'Future cities need more than EVs—they need reliable charging stations and smart traffic management.',
      },
      vocab: [
        { en: 'charging station', ipa: '/ˈtʃɑːr.dʒɪŋ ˈsteɪ.ʃən/', vi: 'trạm sạc (xe điện)', example: 'Every supermarket lot now has fast charging stations.', exampleVi: 'Bãi xe siêu thị nào giờ cũng có trạm sạc nhanh.' },
        { en: 'solar-powered', ipa: '/ˈsoʊ.lɚˌpaʊ.ɚd/', vi: 'chạy bằng năng lượng mặt trời', example: 'The bus shelters are solar-powered at night.', exampleVi: 'Nhà chờ xe buýt dùng điện mặt trời vào ban đêm.' },
        { en: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy, ổn định', example: 'People will ditch cars only if public transit is reliable.', exampleVi: 'Mọi người chỉ bỏ xe riêng nếu giao thông công cộng ổn định đáng tin.' },
      ],
      patterns: [
        {
          en: 'People will switch to [public transit] only if it is [reliable, clean, and affordable].',
          vi: 'Mọi người sẽ chuyển sang [giao thông công cộng] chỉ khi nó [ổn định, sạch và hợp túi tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'reliable /rɪˈlaɪ.ə.bəl/',
          ipa: '/rɪˈlaɪ.ə.bəl/',
          tip: { vi: 'Nhấn âm 2 LAI: rì-LAI-ờ-bồl.', en: 'Stress LY: rih-LY-uh-buhl.' },
          example: 'reliable · solar-powered · charging station',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Would you consider buying an electric scooter or car next year?' },
        { speaker: 'B', text: 'I would, as long as there are enough charging stations near my apartment.' },
        { speaker: 'A', text: 'True. Our city is also testing smart traffic lights that adjust to bus arrivals.' },
        { speaker: 'B', text: 'Nice! Making buses more reliable is even better than adding more cars.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Nói 1 điều kiện để bạn dùng phương tiện công cộng thường xuyên hơn.', en: 'State 1 condition for you to use public transit more.' },
      ],
      voicePromptEn: 'More commuters will switch to electric vehicles once fast charging stations become reliable everywhere.',
      voicePromptVi: 'Nhiều người đi làm sẽ chuyển sang xe điện hơn khi các trạm sạc nhanh phổ biến và ổn định.',
      nextDayTeaser: { vi: 'Ngày 4: Thách thức khi chuyển đổi sang giao thông xanh!', en: 'Day 4: Challenges of green urban transit!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w152d3-q1',
            question: { vi: 'Điều kiện để người B cân nhắc mua xe điện là gì?', en: 'What condition does Speaker B have for buying an EV?' },
            options: ['Free parking forever', 'Enough charging stations near the apartment', 'Faster highways'],
            correctIndex: 1,
            explanation: { vi: 'Miễn là có đủ trạm sạc gần căn hộ.', en: 'Enough charging stations near the apartment.' },
          },
          {
            id: 'w152d3-q2',
            question: { vi: 'Thành phố đang thử nghiệm công nghệ gì?', en: 'What is the city testing?' },
            options: ['Flying taxis', 'Smart traffic lights that adjust to bus arrivals', 'Underground bike tunnels'],
            correctIndex: 1,
            explanation: { vi: 'Đèn giao thông thông minh điều chỉnh theo giờ xe buýt đến.', en: 'Smart traffic lights adjusting to bus arrivals.' },
          },
          {
            id: 'w152d3-q3',
            question: { vi: 'Người B cho rằng điều gì tốt hơn việc thêm ô tô?', en: 'What does Speaker B think is better than adding more cars?' },
            options: ['Making buses more reliable', 'Building wider roads', 'Lowering fuel taxes'],
            correctIndex: 0,
            explanation: { vi: 'Làm cho xe buýt đáng tin cậy, đúng giờ hơn.', en: 'Making buses more reliable.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'overcoming-transit-barriers',
      title: { vi: 'Tháo gỡ rào cản khi chuyển sang giao thông xanh', en: 'Overcoming Green Transit Barriers' },
      subtitle: { vi: 'upfront cost, incentive, infrastructure, mindset', en: 'Why change takes both policy and habit' },
      goal: {
        vi: 'Phân tích lý do người dân còn ngại đổi xe điện hoặc đi xe buýt, và đề xuất giải pháp thực tế.',
        en: 'Explain barriers to green transit and suggest practical incentives.',
      },
      intro: {
        vi: 'Chi phí đầu tư ban đầu ("upfront cost") và thói quen dùng xe máy/ô tô cá nhân là hai rào cản lớn. Chính sách hỗ trợ ("incentives") có thể tạo cú hích.',
        en: 'High upfront costs and old habits slow down change, which is where smart incentives and better infrastructure help.',
      },
      vocab: [
        { en: 'upfront cost', ipa: '/ˌʌpˈfrʌnt kɑːst/', vi: 'chi phí ban đầu', example: 'Electric bikes have a higher upfront cost, though they save fuel later.', exampleVi: 'Xe đạp điện có chi phí mua ban đầu cao hơn nhưng sau đó tiết kiệm xăng.' },
        { en: 'incentive', ipa: '/ɪnˈsen.t̬ɪv/', vi: 'chính sách khuyến khích, ưu đãi', example: 'Discounted transit passes are a great incentive for students.', exampleVi: 'Vé tháng giảm giá là ưu đãi tuyệt vời cho sinh viên.' },
        { en: 'infrastructure', ipa: '/ˈɪn.frəˌstrʌk.tʃɚ/', vi: 'cơ sở hạ tầng', example: 'Safe sidewalks are basic urban infrastructure.', exampleVi: 'Vỉa hè an toàn là cơ sở hạ tầng đô thị cơ bản.' },
      ],
      patterns: [
        {
          en: 'Although the [upfront cost] is high, government [incentives] can speed up the shift.',
          vi: 'Mặc dù [chi phí ban đầu] cao, các [chính sách ưu đãi] của nhà nước có thể đẩy nhanh quá trình chuyển đổi.',
        },
      ],
      pronunciation: [
        {
          sound: 'infrastructure /ˈɪn.frəˌstrʌk.tʃɚ/',
          ipa: '/ˈɪn.frəˌstrʌk.tʃɚ/',
          tip: { vi: 'Nhấn chính ở IN: IN-frờ-strấc-chờ.', en: 'Main stress on IN: IN-fruh-struk-cher.' },
          example: 'infrastructure · incentive · upfront cost',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why do you think more people still drive solo to work?' },
        { speaker: 'B', text: 'Two reasons: weak bus infrastructure in outer districts and the high upfront cost of electric cars.' },
        { speaker: 'A', text: 'What could fix that?' },
        { speaker: 'B', text: 'Offering monthly pass incentives and connecting shuttle vans to metro stations.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Đề xuất 1 ưu đãi để khuyến khích người dân đi metro/xe buýt.', en: 'Propose 1 incentive to encourage transit use.' },
      ],
      voicePromptEn: 'Offering monthly pass incentives and improving bus infrastructure will help commuters leave cars behind.',
      voicePromptVi: 'Cung cấp ưu đãi vé tháng và cải thiện hạ tầng xe buýt sẽ giúp người đi làm bớt dùng ô tô.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây phác họa Thành phố Tương lai lý tưởng!', en: 'Day 5: 60-second Future City vision talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Choose the right answer based on the audio.' },
        items: [
          {
            id: 'w152d4-q1',
            question: { vi: 'Theo người B, một trong hai lý do mọi người vẫn tự lái xe đi làm là gì?', en: 'What is one reason people still drive solo?' },
            options: ['Buses are too quiet', 'Weak bus infrastructure in outer districts', 'Bikes are banned'],
            correctIndex: 1,
            explanation: { vi: 'Hạ tầng xe buýt ở các quận ngoài còn yếu.', en: 'Weak bus infrastructure in outer districts.' },
          },
          {
            id: 'w152d4-q2',
            question: { vi: 'Rào cản thứ hai với xe điện là gì?', en: 'What is the second barrier mentioned for electric cars?' },
            options: ['High upfront cost', 'Too many colors', 'No air conditioning'],
            correctIndex: 0,
            explanation: { vi: 'Chi phí mua ban đầu cao (high upfront cost).', en: 'High upfront cost.' },
          },
          {
            id: 'w152d4-q3',
            question: { vi: 'Người B gợi ý giải pháp gì?', en: 'What solution does Speaker B suggest?' },
            options: ['Monthly pass incentives and shuttle vans to metro stations', 'Raising bus fares', 'Closing outer roads'],
            correctIndex: 0,
            explanation: { vi: 'Ưu đãi vé tháng và xe trung chuyển kết nối ga metro.', en: 'Monthly pass incentives and shuttle vans.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'future-city-vision-talk',
      title: { vi: 'Phác họa Thành phố Tương lai lý tưởng (60s)', en: 'My Vision of a Future Green City (60s)' },
      subtitle: { vi: 'Bài nói 60 giây: Giao thông → Không gian → Lợi ích', en: 'Transit → Walkable spaces → Impact' },
      goal: {
        vi: 'Trình bày tầm nhìn 60 giây về một thành phố tương lai sạch, dễ đi bộ và kết nối thông minh.',
        en: 'Present a cohesive 60-second vision of a green, walkable future city.',
      },
      intro: {
        vi: 'Hãy kết hợp toàn bộ từ vựng Tuần 152 để mô tả thành phố bạn muốn sống trong 15 năm tới.',
        en: 'Combine Week 152 vocabulary to describe the city you want to live in 15 years from now.',
      },
      vocab: [
        { en: 'zero-emission', ipa: '/ˌzɪr.oʊ.ɪˈmɪʃ.ən/', vi: 'không phát thải', example: 'We are aiming for a zero-emission downtown zone.', exampleVi: 'Chúng tôi hướng tới khu trung tâm không phát thải.' },
      ],
      patterns: [
        { en: 'In my ideal future city, [public transit is reliable] and [downtown is pedestrian-only].', vi: 'Ở thành phố tương lai lý tưởng của tôi, [giao thông công cộng rất ổn định] và [khu trung tâm chỉ dành cho người đi bộ].' },
      ],
      pronunciation: [
        {
          sound: 'zero-emission · pedestrian',
          ipa: '/ˌzɪr.oʊ.ɪˈmɪʃ.ən · pəˈdes.tri.ən/',
          tip: { vi: 'Đọc rõ ZIR-ô-i-MI-shần và pờ-DÉS-tri-ần.', en: 'Keep stress sharp on MIS and DES.' },
          example: 'zero-emission · pedestrian-only',
        },
      ],
      audioLines: [
        'In my vision of a future city, getting around is clean, quiet, and stress-free.',
        'Instead of traffic congestion, reliable electric trains and solar-powered buses connect every district.',
        'Protected bike lanes run alongside shaded sidewalks, making short trips safe for everyone.',
        'Historic downtown streets are pedestrian-only, filled with parks and green space.',
        'With smart infrastructure and clean transit, cities can be both lively and zero-emission.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60 giây về thành phố tương lai bạn mong muốn.', en: 'Record your 60-second future city vision.' },
      ],
      voicePromptEn: 'In my ideal future city, reliable electric transit and shaded bike lanes replace traffic congestion.',
      voicePromptVi: 'Ở thành phố tương lai lý tưởng của tôi, tàu điện ổn định và làn xe đạp rợp bóng cây thay thế ùn tắc.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về giao thông xanh!', en: 'Day 6: Green Transport Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week152-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giao thông xanh', en: 'Speed Drill: Green Transport' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Quick, confident B1 answers' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về kẹt xe, xe điện, phố đi bộ và hạ tầng xanh.',
        en: 'Answer B1 questions on congestion, EVs, walkability, and infrastructure.',
      },
      intro: {
        vi: 'Dùng ngay 1 từ khóa Tuần 152 trong mỗi câu trả lời!',
        en: 'Drop at least one Week 152 keyword into every answer!',
      },
      vocab: [
        { en: 'car-free', ipa: '/ˈkɑːr.friː/', vi: 'không có xe ô tô', example: 'Car-free Sundays are hugely popular.', exampleVi: 'Ngày Chủ Nhật không ô tô rất được ưa chuộng.' },
      ],
      patterns: [
        { en: 'To reduce [congestion], cities should invest in...', vi: 'Để giảm [ùn tắc], các thành phố nên đầu tư vào...' },
      ],
      pronunciation: [
        {
          sound: 'congestion · infrastructure',
          ipa: '/kənˈdʒes.tʃən · ˈɪn.frəˌstrʌk.tʃɚ/',
          tip: { vi: 'Nhấn JÉS và IN rõ ràng.', en: 'Hit JES and IN cleanly.' },
          example: 'congestion · infrastructure · emissions',
        },
      ],
      audioLines: ['How can cities cut emissions? By investing in electric buses and protected bike lanes!'],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Protected bike lanes and reliable metro lines are the fastest way to ease urban congestion.',
      voicePromptVi: 'Làn xe đạp an toàn và tuyến metro ổn định là cách nhanh nhất để giảm ùn tắc đô thị.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp cộng đồng đề xuất tuyến phố đi bộ!', en: 'Day 7: Role-play pitching a green street plan!' },
      speedDrill: [
        {
          id: 'w152-sd1',
          questionEn: 'How can cities reduce rush-hour congestion?',
          questionVi: 'Thành phố có thể giảm ùn tắc giờ cao điểm bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Cities can expand reliable metro lines and build protected bike lanes.',
          hintVi: 'Dùng "reliable" và "bike lanes".',
        },
        {
          id: 'w152-sd2',
          questionEn: 'What makes a neighborhood walkable?',
          questionVi: 'Điều gì khiến một khu phố thuận tiện để đi bộ?',
          responseSeconds: 4,
          modelAnswerEn: 'Shaded sidewalks, green space, and pedestrian-only zones make it walkable.',
          hintVi: 'Dùng "green space" hoặc "pedestrian-only".',
        },
        {
          id: 'w152-sd3',
          questionEn: 'What stops some drivers from buying electric vehicles?',
          questionVi: 'Điều gì khiến một số tài xế còn ngại mua xe điện?',
          responseSeconds: 5,
          modelAnswerEn: 'The high upfront cost and a lack of charging stations.',
          hintVi: 'Dùng "upfront cost" và "charging stations".',
        },
        {
          id: 'w152-sd4',
          questionEn: 'What incentive would encourage more people to ride buses?',
          questionVi: 'Ưu đãi nào sẽ khuyến khích mọi người đi xe buýt nhiều hơn?',
          responseSeconds: 4,
          modelAnswerEn: 'Discounted monthly passes and faster express bus lanes.',
          hintVi: 'Dùng "incentive".',
        },
        {
          id: 'w152-sd5',
          questionEn: 'Why are solar-powered streetlights useful for future cities?',
          questionVi: 'Tại sao đèn đường năng lượng mặt trời hữu ích cho thành phố tương lai?',
          responseSeconds: 4,
          modelAnswerEn: 'They cut electricity bills and lower carbon emissions.',
          hintVi: 'Dùng "emissions".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week152-roleplay',
      title: { vi: 'Nhập vai: Đề xuất Dự án Giao thông Xanh', en: 'Role-Play: Pitching a Green Street Plan' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng nhà quy hoạch đô thị Priya', en: '8-turn civic discussion with Priya' },
      goal: {
        vi: 'Trình bày ý tưởng cải tạo tuyến phố trung tâm thành phố đi bộ & làn xe đạp, đồng thời giải đáp băn khoăn thực tế.',
        en: 'Pitch a walkable, bike-friendly street plan and address practical concerns.',
      },
      intro: {
        vi: 'Priya đang thu thập ý kiến cư dân để cải tạo trục đường chính của quận. Hãy đưa ra đề xuất thuyết phục!',
        en: 'Priya is gathering resident feedback on redesigning your district’s main avenue. Pitch your green ideas!',
      },
      vocab: [
        { en: 'pilot project', ipa: '/ˈpaɪ.lət ˈprɑː.dʒekt/', vi: 'dự án thí điểm', example: 'Let us test a car-free Sunday as a pilot project.', exampleVi: 'Hãy thử nghiệm Chủ Nhật không ô tô như một dự án thí điểm.' },
      ],
      patterns: [
        { en: 'We could start with a [weekend pilot project] before making it permanent.', vi: 'Chúng ta có thể bắt đầu bằng [dự án thí điểm cuối tuần] trước khi áp dụng cố định.' },
      ],
      pronunciation: [
        {
          sound: 'pilot project · infrastructure',
          ipa: '/ˈpaɪ.lət ˈprɑː.dʒekt · ˈɪn.frəˌstrʌk.tʃɚ/',
          tip: { vi: 'Nhấn PAI trong pilot và PRÁ trong project.', en: 'Stress PI and PROJ.' },
          example: 'pilot project · infrastructure · walkable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for joining our city planning session! What is your biggest transit wish?' },
        { speaker: 'B', text: 'I would love protected bike lanes and pedestrian-only weekends to ease congestion.' },
        { speaker: 'A', text: 'Shop owners worry that fewer cars might hurt business.' },
        { speaker: 'B', text: 'Actually, walkable streets with green space attract more foot traffic—we could run a pilot project first!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Priya và tự chấm điểm.', en: 'Complete the 8-turn role-play with Priya and self-rate.' },
      ],
      voicePromptEn: 'Starting with a weekend pilot project for pedestrian-only streets will boost foot traffic and cut emissions.',
      voicePromptVi: 'Bắt đầu bằng dự án thí điểm phố đi bộ cuối tuần sẽ tăng lượng khách đi bộ và giảm khí thải.',
      nextDayTeaser: { vi: 'Tuần 153: Biến đổi khí hậu & Hành động cộng đồng!', en: 'Week 153: Climate Change & Community Action!' },
      rolePlay: {
        scenario: { vi: 'Góp ý quy hoạch tuyến phố xanh cùng nhà quy hoạch đô thị Priya.', en: 'Sharing green transit proposals with urban planner Priya.' },
        partnerName: 'Priya',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Welcome to our neighborhood planning session! What is the biggest traffic issue you notice here?', vi: 'Chào mừng bạn đến buổi góp ý quy hoạch khu phố! Vấn đề giao thông lớn nhất bạn thấy ở đây là gì?' },
          { speaker: 'learner', en: 'Rush-hour congestion and exhaust emissions are really heavy, and we need safer protected bike lanes.', vi: 'Ùn tắc giờ cao điểm và khí thải khá nặng, và chúng mình cần làn xe đạp có dải phân cách an toàn hơn.', hint: { vi: 'Nhắc "congestion", "emissions", "bike lanes".', en: 'Mention congestion, emissions, and bike lanes.' } },
          { speaker: 'partner', en: 'Good point. Some local shopkeepers worry a pedestrian-only street would reduce their customers.', vi: 'Ý hay đấy. Một số chủ tiệm lo phố đi bộ sẽ làm giảm lượng khách của họ.' },
          { speaker: 'learner', en: 'Actually, walkable streets with shaded green space attract more foot traffic! We could test it as a weekend pilot project.', vi: 'Thật ra đường phố dễ đi bộ có không gian xanh mát lại thu hút thêm khách! Mình có thể thí điểm vào cuối tuần trước.', hint: { vi: 'Dùng "walkable", "green space", "pilot project".', en: 'Use "walkable", "green space", and "pilot project".' } },
          { speaker: 'partner', en: 'A pilot project makes sense! What about commuters coming from outer districts?', vi: 'Thí điểm nghe hợp lý đấy! Thế còn người đi làm từ các quận ngoài thì sao?' },
          { speaker: 'learner', en: 'If we make electric buses more reliable and offer discounted pass incentives, more people will leave cars at home.', vi: 'Nếu xe buýt điện chạy ổn định hơn và có ưu đãi vé tháng, nhiều người sẽ để ô tô ở nhà.', hint: { vi: 'Dùng "reliable" và "incentives".', en: 'Mention reliable electric buses and incentives.' } },
          { speaker: 'partner', en: 'Great idea—and should we add electric vehicle charging stations near the park?', vi: 'Ý tuyệt vời—và mình có nên lắp thêm trạm sạc xe điện gần công viên không?' },
          { speaker: 'learner', en: 'Yes! Better charging infrastructure will lower barriers for drivers ready to switch to zero-emission vehicles.', vi: 'Có chứ! Hạ tầng trạm sạc tốt hơn sẽ giúp các tài xế dễ dàng chuyển sang xe không phát thải.', hint: { vi: 'Dùng "infrastructure" và "zero-emission".', en: 'Mention infrastructure and zero-emission vehicles.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w152-c1', label: { vi: 'Đề xuất giải pháp giao thông xanh cụ thể', en: 'Specific green transit proposals' }, description: { vi: 'Nêu rõ bike lanes, pedestrian-only, reliable buses.', en: 'Proposed concrete urban improvements.' }, maxPoints: 5 },
        { id: 'w152-c2', label: { vi: 'Phản hồi khéo léo băn khoăn thực tế', en: 'Addressed practical concerns well' }, description: { vi: 'Dùng pilot project, incentives, charging infrastructure.', en: 'Offered realistic rollout ideas.' }, maxPoints: 5 },
        { id: 'w152-c3', label: { vi: 'Phát âm chuẩn từ vựng đô thị B1', en: 'Clear pronunciation of urban terms' }, description: { vi: 'Đúng trọng âm congestion, infrastructure, reliable.', en: 'Accurate stress and smooth pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_153 = buildWeekLessons({
  weekNumber: 153,
  level: 'Level A2→B1',
  weekTitleVi: 'Biến đổi khí hậu & Hành động cộng đồng',
  weekTitleEn: 'Climate Change & Community Action',
  days: [
    {
      dayNumber: 1,
      slug: 'climate-impacts-around-us',
      title: { vi: 'Dấu hiệu biến đổi khí hậu quanh ta', en: 'Climate Impacts in Daily Life' },
      subtitle: { vi: 'heatwave, extreme weather, drought, sea level', en: 'Talk clearly about climate trends' },
      goal: {
        vi: 'Mô tả các hiện tượng thời tiết cực đoan như nắng nóng kỷ lục, hạn hán, ngập lụt bằng từ vựng B1 chuẩn xác.',
        en: 'Describe extreme weather events and climate shifts accurately.',
      },
      intro: {
        vi: 'Biến đổi khí hậu không còn là chuyện xa vời—từ những đợt nắng nóng ("heatwaves") đến mưa bão thất thường. Tuần 153 giúp bạn bàn luận chủ đề này tự tin và tích cực.',
        en: 'Climate change shows up in heatwaves and unpredictable storms. Week 153 equips you to discuss both impacts and community action.',
      },
      vocab: [
        { en: 'heatwave', ipa: '/ˈhiːt.weɪv/', vi: 'đợt nắng nóng kéo dài', example: 'Last summer’s heatwave broke temperature records.', exampleVi: 'Đợt nắng nóng mùa hè vừa rồi phá vỡ mọi kỷ lục nhiệt độ.' },
        { en: 'extreme weather', ipa: '/ɪkˈstriːm ˈweð.ɚ/', vi: 'thời tiết cực đoan', example: 'Extreme weather events are becoming more frequent.', exampleVi: 'Các hiện tượng thời tiết cực đoan đang xảy ra thường xuyên hơn.' },
        { en: 'drought', ipa: '/draʊt/', vi: 'hạn hán', example: 'Prolonged droughts hurt local rice farmers.', exampleVi: 'Hạn hán kéo dài gây thiệt hại cho nông dân trồng lúa.' },
        { en: 'renewable energy', ipa: '/rɪˈnuː.ə.bəl ˈen.ɚ.dʒi/', vi: 'năng lượng tái tạo', example: 'Expanding renewable energy slows global warming.', exampleVi: 'Mở rộng năng lượng tái tạo làm chậm sự nóng lên toàn cầu.' },
      ],
      patterns: [
        {
          en: 'Over the past decade, [extreme weather events] such as [heatwaves and droughts] have become more common.',
          vi: 'Trong thập kỷ qua, [các hiện tượng thời tiết cực đoan] như [nắng nóng và hạn hán] trở nên phổ biến hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'drought /draʊt/',
          ipa: '/draʊt/',
          tip: { vi: 'Đọc là DRAO-t, phần "ough" đọc như /aʊ/ trong "out".', en: 'Rhymes with "out": DROWT.' },
          example: 'drought · heatwave · extreme weather',
        },
      ],
      audioLines: [
        'In recent years, we have noticed sharper shifts in local weather patterns.',
        'Summers bring longer heatwaves, while the rainy season often causes sudden street flooding.',
        'In rural provinces, severe droughts also threaten fresh water supplies and crops.',
        'That is why shifting toward renewable energy and community action matters more than ever.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách phát âm "drought".', en: 'Listen to the 4 lines, noting "drought".' },
        { vi: 'Nói 2 câu về sự thay đổi thời tiết bạn nhận thấy ở nơi mình sống.', en: 'Describe 2 weather changes you have noticed locally.' },
      ],
      voicePromptEn: 'Extreme weather events like longer heatwaves and severe droughts show why renewable energy matters.',
      voicePromptVi: 'Thời tiết cực đoan như nắng nóng kéo dài và hạn hán cho thấy vì sao năng lượng tái tạo rất quan trọng.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hoạt động cộng đồng giảm rác & trồng cây!', en: 'Day 2: Community cleanups & tree planting!' },
    },
    {
      dayNumber: 2,
      slug: 'grassroots-community-projects',
      title: { vi: 'Hành động từ cộng đồng địa phương', en: 'Grassroots Community Projects' },
      subtitle: { vi: 'grassroots, cleanup, compost, raise awareness', en: 'Small local groups make real change' },
      goal: {
        vi: 'Nghe hiểu các sáng kiến cộng đồng như dọn rác bãi biển, ủ phân hữu cơ và nâng cao nhận thức.',
        en: 'Understand grassroots projects like neighborhood cleanups and composting.',
      },
      intro: {
        vi: 'Chính phủ cần làm nhiều việc, nhưng phong trào từ người dân ("grassroots action") như đổi rác lấy cây hay ủ phân hữu cơ tạo sức lan tỏa cực lớn.',
        en: 'Policy matters, and grassroots community projects—like neighborhood cleanups and composting—spark immediate action.',
      },
      vocab: [
        { en: 'grassroots', ipa: '/ˈɡræs.ruːts/', vi: 'từ cơ sở, do người dân khởi xướng', example: 'It started as a grassroots cleanup group on social media.', exampleVi: 'Nó bắt đầu như một nhóm dọn rác do người dân khởi xướng trên mạng xã hội.' },
        { en: 'compost', ipa: '/ˈkɑːm.poʊst/', vi: 'ủ phân hữu cơ (từ rác thực phẩm)', example: 'Our building started a shared compost bin for kitchen scraps.', exampleVi: 'Tòa nhà chúng tôi bắt đầu đặt thùng ủ phân hữu cơ chung.' },
        { en: 'raise awareness', ipa: '/reɪz əˈwer.nəs/', vi: 'nâng cao nhận thức', example: 'Workshops at schools help raise awareness about waste sorting.', exampleVi: 'Các buổi chia sẻ ở trường giúp nâng cao nhận thức về phân loại rác.' },
      ],
      patterns: [
        {
          en: 'Our [grassroots group] organizes monthly cleanups to [raise awareness] and [reduce plastic waste].',
          vi: '[Nhóm cộng đồng] của chúng tôi tổ chức dọn dẹp hằng tháng để [nâng cao nhận thức] và [giảm rác thải nhựa].',
        },
      ],
      pronunciation: [
        {
          sound: 'awareness /əˈwer.nəs/',
          ipa: '/əˈwer.nəs/',
          tip: { vi: 'Nhấn âm 2 WER: ờ-WE-nờs.', en: 'Stress WEAR: uh-WAIR-nuhs.' },
          example: 'raise awareness · grassroots · compost',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I saw photos of your neighborhood park cleanup! How many people showed up?' },
        { speaker: 'B', text: 'Around forty neighbors! It is a grassroots group we started last spring.' },
        { speaker: 'A', text: 'Awesome! What else are you working on?' },
        { speaker: 'B', text: 'We set up a community compost bin and hold short talks to raise awareness about sorting waste.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 hoạt động môi trường cộng đồng bạn muốn tham gia.', en: 'Mention 1 community eco-activity you would join.' },
      ],
      voicePromptEn: 'Our grassroots group organizes park cleanups and community compost bins to raise awareness.',
      voicePromptVi: 'Nhóm cộng đồng của chúng tôi tổ chức dọn công viên và ủ phân hữu cơ để nâng cao nhận thức.',
      nextDayTeaser: { vi: 'Ngày 3: Kinh tế tuần hoàn & Giảm lãng phí thực phẩm!', en: 'Day 3: Circular economy & cutting food waste!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w153d2-q1',
            question: { vi: 'Có khoảng bao nhiêu người tham gia buổi dọn công viên?', en: 'About how many people joined the park cleanup?' },
            options: ['Fourteen', 'Forty', 'Four hundred'],
            correctIndex: 1,
            explanation: { vi: 'Khoảng 40 người hàng xóm đã tham gia.', en: 'Around forty neighbors showed up.' },
          },
          {
            id: 'w153d2-q2',
            question: { vi: 'Nhóm này còn làm thêm hoạt động gì?', en: 'What else is the group doing?' },
            options: ['Building a parking lot', 'Running a community compost bin and sorting talks', 'Selling plastic bags'],
            correctIndex: 1,
            explanation: { vi: 'Họ đặt thùng ủ phân hữu cơ chung và chia sẻ về phân loại rác.', en: 'A community compost bin and talks on sorting waste.' },
          },
          {
            id: 'w153d2-q3',
            question: { vi: 'Nhóm được thành lập từ khi nào?', en: 'When was the grassroots group started?' },
            options: ['Last spring', 'Ten years ago', 'Yesterday'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "we started last spring".', en: 'Last spring.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'circular-habits-and-food-waste',
      title: { vi: 'Sống tuần hoàn & Cắt giảm lãng phí thực phẩm', en: 'Circular Habits & Cutting Food Waste' },
      subtitle: { vi: 'repair, donate, food waste, eco-anxiety', en: 'Practical habits that empower instead of overwhelm' },
      goal: {
        vi: 'Thảo luận cách giảm lãng phí thực phẩm, sửa chữa đồ cũ và biến lo âu khí hậu thành hành động nhỏ.',
        en: 'Discuss reducing food waste, repairing items, and turning eco-anxiety into action.',
      },
      intro: {
        vi: 'Nhiều bạn trẻ gặp "eco-anxiety" (lo âu trước biến đổi khí hậu). Cách vượt qua tốt nhất là bắt đầu từ việc trong tầm tay: sửa đồ thay vì vứt, giảm thức ăn thừa.',
        en: 'Many people feel eco-anxiety; focusing on concrete habits like repairing goods and cutting food waste brings back agency.',
      },
      vocab: [
        { en: 'food waste', ipa: '/ˈfuːd weɪst/', vi: 'lãng phí thực phẩm', example: 'Planning weekly meals cuts household food waste in half.', exampleVi: 'Lên thực đơn tuần giúp giảm một nửa lượng thực phẩm lãng phí.' },
        { en: 'repair café', ipa: '/rɪˈper kæˈfeɪ/', vi: 'câu lạc bộ/quán sửa chữa đồ miễn phí', example: 'Volunteers at the repair café fixed my broken toaster.', exampleVi: 'Tình nguyện viên ở repair café đã sửa giúp tôi cái máy nướng bánh hỏng.' },
        { en: 'eco-anxiety', ipa: '/ˌiː.koʊ.æŋˈzaɪ.ə.t̬i/', vi: 'nỗi lo âu về biến đổi khí hậu', example: 'Taking local action helps ease eco-anxiety.', exampleVi: 'Hành động tại địa phương giúp giảm bớt nỗi lo âu khí hậu.' },
      ],
      patterns: [
        {
          en: 'Instead of throwing away [broken electronics], we can [fix them at a repair café].',
          vi: 'Thay vì vứt bỏ [đồ điện hỏng], chúng ta có thể [sửa chúng tại repair café].',
        },
      ],
      pronunciation: [
        {
          sound: 'eco-anxiety /ˌiː.koʊ.æŋˈzaɪ.ə.t̬i/',
          ipa: '/ˌiː.koʊ.æŋˈzaɪ.ə.t̬i/',
          tip: { vi: 'Nhấn ZAI: i-kô-æng-ZAI-ờ-ti.', en: 'Stress ZY: ee-koh-ang-ZY-uh-tee.' },
          example: 'eco-anxiety · repair café · food waste',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Sometimes climate news gives me real eco-anxiety—I feel like one person cannot do enough.' },
        { speaker: 'B', text: 'I get that, but focusing on small circular habits helps a lot.' },
        { speaker: 'A', text: 'Like what?' },
        { speaker: 'B', text: 'Cutting food waste at home, donating clothes, and joining our monthly repair café.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 1 thói quen tuần hoàn bạn đang áp dụng ở nhà.', en: 'Share 1 circular habit you practice at home.' },
      ],
      voicePromptEn: 'Taking small steps like cutting food waste and repairing broken items helps ease eco-anxiety.',
      voicePromptVi: 'Thực hiện những bước nhỏ như giảm lãng phí thực phẩm và sửa đồ hỏng giúp giảm bớt lo âu khí hậu.',
      nextDayTeaser: { vi: 'Ngày 4: Trách nhiệm cá nhân vs. Chính sách doanh nghiệp!', en: 'Day 4: Individual habits vs. corporate action!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w153d3-q1',
            question: { vi: 'Người A cảm thấy thế nào khi đọc tin tức khí hậu?', en: 'How does climate news make Speaker A feel?' },
            options: ['Excited', 'Gives them eco-anxiety', 'Sleepy'],
            correctIndex: 1,
            explanation: { vi: 'Người A cảm thấy lo âu khí hậu (eco-anxiety).', en: 'Gives them eco-anxiety.' },
          },
          {
            id: 'w153d3-q2',
            question: { vi: 'Người B gợi ý làm gì để bớt cảm giác bất lực?', en: 'What does Speaker B suggest to feel better?' },
            options: ['Ignoring all news', 'Focusing on small circular habits', 'Buying brand-new gadgets'],
            correctIndex: 1,
            explanation: { vi: 'Tập trung vào các thói quen sống tuần hoàn nhỏ.', en: 'Focusing on small circular habits.' },
          },
          {
            id: 'w153d3-q3',
            question: { vi: 'Ví dụ nào KHÔNG được người B nhắc tới?', en: 'Which example is NOT mentioned by Speaker B?' },
            options: ['Cutting food waste', 'Joining a repair café', 'Installing rooftop solar panels'],
            correctIndex: 2,
            explanation: { vi: 'Người B nhắc giảm food waste, tặng quần áo và repair café.', en: 'Rooftop solar panels are not mentioned.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'individual-vs-collective-impact',
      title: { vi: 'Hành động cá nhân vs. Trách nhiệm tập thể', en: 'Individual Habits vs. Collective Impact' },
      subtitle: { vi: 'collective action, hold accountable, policy, ripple effect', en: 'Why both personal choices and policy matter' },
      goal: {
        vi: 'Trình bày lập luận B1 cân bằng: thói quen cá nhân tạo hiệu ứng lan tỏa, đồng thời chính sách và doanh nghiệp phải thay đổi.',
        en: 'Argue how personal habits create a ripple effect alongside policy change.',
      },
      intro: {
        vi: 'Một câu hỏi kinh điển ở trình độ B1: "Hành động cá nhân có đủ giải quyết biến đổi khí hậu không?" Hãy học cách trả lời sắc sảo!',
        en: 'A classic B1 question: "Can individual habits alone solve climate change?" Learn to answer with nuance!',
      },
      vocab: [
        { en: 'collective action', ipa: '/kəˈlek.tɪv ˈæk.ʃən/', vi: 'hành động tập thể', example: 'Collective action pushes leaders to pass greener laws.', exampleVi: 'Hành động tập thể thúc đẩy lãnh đạo ban hành luật xanh hơn.' },
        { en: 'ripple effect', ipa: '/ˈrɪp.əl ɪˈfekt/', vi: 'hiệu ứng lan tỏa', example: 'One zero-waste café can create a ripple effect on the whole street.', exampleVi: 'Một quán cà phê không rác thải có thể tạo hiệu ứng lan tỏa cả con phố.' },
        { en: 'accountable', ipa: '/əˈkaʊn.t̬ə.bəl/', vi: 'chịu trách nhiệm', example: 'Consumers can hold big brands accountable.', exampleVi: 'Người tiêu dùng có thể buộc các thương hiệu lớn chịu trách nhiệm.' },
      ],
      patterns: [
        {
          en: 'Personal habits alone are not enough, yet they create a [ripple effect] that drives [collective action].',
          vi: 'Thói quen cá nhân một mình chưa đủ, nhưng chúng tạo [hiệu ứng lan tỏa] thúc đẩy [hành động tập thể].',
        },
      ],
      pronunciation: [
        {
          sound: 'accountable /əˈkaʊn.t̬ə.bəl/',
          ipa: '/əˈkaʊn.t̬ə.bəl/',
          tip: { vi: 'Nhấn âm 2 KAO: ờ-KAO-n-tờ-bồl.', en: 'Stress COUN: uh-KOUN-tuh-buhl.' },
          example: 'accountable · collective action · ripple effect',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you think individual recycling really makes a dent in climate change?' },
        { speaker: 'B', text: 'Alone, no—big factories and energy policies matter much more.' },
        { speaker: 'A', text: 'So why bother sorting trash at home?' },
        { speaker: 'B', text: 'Because personal habits create a ripple effect and show leaders that citizens care about collective action.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 1 câu dùng cụm "ripple effect" hoặc "collective action".', en: 'Speak 1 sentence using "ripple effect" or "collective action".' },
      ],
      voicePromptEn: 'Personal choices alone cannot fix climate change, yet they create a ripple effect that fuels collective action.',
      voicePromptVi: 'Lựa chọn cá nhân một mình không thể giải quyết biến đổi khí hậu, nhưng chúng tạo hiệu ứng lan tỏa thúc đẩy hành động tập thể.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây kêu gọi hành động xanh tại địa phương!', en: 'Day 5: 60-second community climate action pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Select the right answer.' },
        items: [
          {
            id: 'w153d4-q1',
            question: { vi: 'Theo người B, điều gì tác động lớn hơn việc tái chế cá nhân?', en: 'What matters more than individual recycling alone?' },
            options: ['Big factories and energy policies', 'Buying more bins', 'Weather forecasts'],
            correctIndex: 0,
            explanation: { vi: 'Các nhà máy lớn và chính sách năng lượng tác động lớn hơn.', en: 'Big factories and energy policies.' },
          },
          {
            id: 'w153d4-q2',
            question: { vi: 'Tại sao vẫn nên duy trì thói quen xanh cá nhân?', en: 'Why still keep personal eco-habits?' },
            options: ['They create a ripple effect and show leaders citizens care', 'They make trash heavier', 'They replace laws completely'],
            correctIndex: 0,
            explanation: { vi: 'Tạo hiệu ứng lan tỏa và cho lãnh đạo thấy người dân quan tâm.', en: 'Create a ripple effect and show leaders citizens care.' },
          },
          {
            id: 'w153d4-q3',
            question: { vi: 'Cụm từ nào chỉ sức mạnh hành động chung của nhiều người?', en: 'Which phrase refers to group action?' },
            options: ['Eco-anxiety', 'Collective action', 'Upfront cost'],
            correctIndex: 1,
            explanation: { vi: 'Collective action (hành động tập thể).', en: 'Collective action.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'community-climate-pitch',
      title: { vi: 'Kêu gọi Hành động Khí hậu tại Địa phương (60s)', en: 'Pitching a Local Climate Initiative (60s)' },
      subtitle: { vi: 'Bài nói 60 giây: Vấn đề → Giải pháp → Lời kêu gọi', en: 'Problem → Local solution → Call to action' },
      goal: {
        vi: 'Trình bày 60 giây thuyết phục về một dự án xanh nhỏ tại khu phố hoặc nơi làm việc.',
        en: 'Deliver a persuasive 60-second pitch for a local green project.',
      },
      intro: {
        vi: 'Một bài kêu gọi hay cần ngắn gọn, thực tế và chỉ rõ mọi người có thể tham gia ngay cuối tuần này như thế nào.',
        en: 'A strong pitch stays practical and shows neighbors how they can pitch in right away.',
      },
      vocab: [
        { en: 'pitch in', ipa: '/pɪtʃ ɪn/', vi: 'chung tay góp sức', example: 'Everyone can pitch in for just one hour on Sunday.', exampleVi: 'Ai cũng có thể chung tay góp sức chỉ một tiếng vào Chủ Nhật.' },
      ],
      patterns: [
        { en: 'If every household pitches in, we can [cut food waste and cool our streets].', vi: 'Nếu mỗi hộ gia đình chung tay, chúng ta có thể [giảm rác thực phẩm và làm mát đường phố].' },
      ],
      pronunciation: [
        {
          sound: 'initiative /ɪˈnɪʃ.ə.t̬ɪv/',
          ipa: '/ɪˈnɪʃ.ə.t̬ɪv/',
          tip: { vi: 'Nhấn âm 2 NI: ì-NÍ-shờ-tịv.', en: 'Stress NI: ih-NISH-uh-tiv.' },
          example: 'initiative · pitch in · ripple effect',
        },
      ],
      audioLines: [
        'After last summer’s record heatwaves, our neighborhood decided to take practical action.',
        'Instead of feeling helpless with eco-anxiety, we launched a grassroots tree-planting and compost initiative.',
        'Every Sunday morning, neighbors pitch in for one hour to plant shade trees and sort organic waste.',
        'We also hold a monthly repair café to cut down on broken electronics.',
        'Small steps like these create a ripple effect and remind us that collective action works.',
      ],
      missionSteps: [
        { vi: 'Nghe bài kêu gọi mẫu 2 lần.', en: 'Listen to the sample pitch twice.' },
        { vi: 'Thu âm bài nói 60 giây kêu gọi 1 hoạt động xanh ở khu bạn.', en: 'Record a 60-second pitch for a green activity in your area.' },
      ],
      voicePromptEn: 'If every household pitches in for just one hour, grassroots initiatives can create a lasting ripple effect.',
      voicePromptVi: 'Nếu mỗi gia đình chung tay chỉ một giờ, các sáng kiến cộng đồng sẽ tạo hiệu ứng lan tỏa bền vững.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về biến đổi khí hậu!', en: 'Day 6: Climate Action Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week153-speed-drill',
      title: { vi: 'Phản xạ nhanh: Khí hậu & Cộng đồng', en: 'Speed Drill: Climate & Community' },
      subtitle: { vi: 'Trả lời rõ ràng trong 4–5 giây', en: 'Clear B1 answers in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về thời tiết cực đoan, năng lượng sạch và hành động cộng đồng.',
        en: 'Respond promptly to questions on climate impacts and community solutions.',
      },
      intro: {
        vi: 'Giữ câu trả lời tích cực, thực tế và dùng đúng từ khóa Tuần 153!',
        en: 'Keep answers constructive and use Week 153 keywords!',
      },
      vocab: [
        { en: 'organic waste', ipa: '/ɔːrˈɡæn.ɪk weɪst/', vi: 'rác hữu cơ', example: 'Composting turns organic waste into rich soil.', exampleVi: 'Ủ phân biến rác hữu cơ thành đất màu mỡ.' },
      ],
      patterns: [
        { en: 'To tackle [extreme weather], communities can...', vi: 'Để ứng phó với [thời tiết cực đoan], cộng đồng có thể...' },
      ],
      pronunciation: [
        {
          sound: 'drought · renewable · awareness',
          ipa: '/draʊt · rɪˈnuː.ə.bəl · əˈwer.nəs/',
          tip: { vi: 'Đọc rõ DRAO-t và nhấn đúng âm 2 ở hai từ sau.', en: 'Keep "drought" crisp and hit second-syllable stress on the others.' },
          example: 'drought · renewable · awareness',
        },
      ],
      audioLines: ['How can neighborhoods help? By starting compost bins and planting shade trees!'],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Community cleanups and repair cafés raise awareness and turn eco-anxiety into action.',
      voicePromptVi: 'Các buổi dọn dẹp cộng đồng và câu lạc bộ sửa đồ giúp nâng cao nhận thức và biến lo âu thành hành động.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai rủ bạn tham gia dự án cộng đồng xanh!', en: 'Day 7: Role-play inviting a friend to a green project!' },
      speedDrill: [
        {
          id: 'w153-sd1',
          questionEn: 'What signs of extreme weather have you noticed recently?',
          questionVi: 'Bạn nhận thấy dấu hiệu thời tiết cực đoan nào gần đây?',
          responseSeconds: 5,
          modelAnswerEn: 'We have seen longer heatwaves and heavier, more sudden rainstorms.',
          hintVi: 'Dùng "heatwaves" hoặc "extreme weather".',
        },
        {
          id: 'w153-sd2',
          questionEn: 'How can a neighborhood reduce food waste?',
          questionVi: 'Một khu phố có thể giảm lãng phí thực phẩm bằng cách nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Neighbors can set up a shared compost bin for kitchen scraps.',
          hintVi: 'Dùng "compost".',
        },
        {
          id: 'w153-sd3',
          questionEn: 'What helps ease eco-anxiety?',
          questionVi: 'Điều gì giúp giảm bớt nỗi lo âu khí hậu?',
          responseSeconds: 4,
          modelAnswerEn: 'Joining grassroots community action helps turn worry into progress.',
          hintVi: 'Dùng "grassroots" hoặc "collective action".',
        },
        {
          id: 'w153-sd4',
          questionEn: 'Why are repair cafés useful for the environment?',
          questionVi: 'Tại sao các câu lạc bộ sửa đồ hữu ích cho môi trường?',
          responseSeconds: 5,
          modelAnswerEn: 'They keep broken items out of landfills and teach useful skills.',
          hintVi: 'Nói về việc sửa thay vì vứt.',
        },
        {
          id: 'w153-sd5',
          questionEn: 'Do small personal habits really matter?',
          questionVi: 'Những thói quen nhỏ của cá nhân có thực sự tạo khác biệt không?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, they create a ripple effect and encourage collective action.',
          hintVi: 'Dùng "ripple effect" và "collective action".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week153-roleplay',
      title: { vi: 'Nhập vai: Rủ bạn tham gia Ngày hội Sống Xanh', en: 'Role-Play: Joining a Climate Action Day' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Jordan', en: '8-turn community invite with Jordan' },
      goal: {
        vi: 'Giải thích ý nghĩa hoạt động cộng đồng và thuyết phục bạn bè cùng tham gia cuối tuần.',
        en: 'Explain a local green event and persuade a friend to pitch in.',
      },
      intro: {
        vi: 'Jordan đang thấy nản vì tin tức biến đổi khí hậu và nghĩ một buổi dọn rác nhỏ chẳng thay đổi được gì. Hãy truyền cảm hứng cho bạn ấy!',
        en: 'Jordan feels discouraged by climate news and doubts a small cleanup matters. Encourage them!',
      },
      vocab: [
        { en: 'make a dent', ipa: '/meɪk ə dent/', vi: 'tạo ra tác động đáng kể', example: 'Every small project helps make a dent.', exampleVi: 'Mỗi dự án nhỏ đều góp phần tạo ra thay đổi.' },
      ],
      patterns: [
        { en: 'Even if one afternoon seems small, it raises awareness and builds momentum.', vi: 'Dù một buổi chiều có vẻ nhỏ, nó giúp nâng cao nhận thức và tạo đà lan tỏa.' },
      ],
      pronunciation: [
        {
          sound: 'grassroots · ripple effect',
          ipa: '/ˈɡræs.ruːts · ˈrɪp.əl ɪˈfekt/',
          tip: { vi: 'Nhấn âm đầu ở grassroots và RIP ở ripple.', en: 'Stress GRASS and RIP.' },
          example: 'grassroots · ripple effect · pitch in',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you really going to the park cleanup on Sunday? Does it even make a dent?' },
        { speaker: 'B', text: 'Definitely! Grassroots events ease eco-anxiety and create a ripple effect.' },
        { speaker: 'A', text: 'What else will people do besides picking up trash?' },
        { speaker: 'B', text: 'We are also setting up a repair café and a compost workshop—come pitch in for an hour!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Jordan và tự đánh giá.', en: 'Complete the 8-turn role-play with Jordan and self-rate.' },
      ],
      voicePromptEn: 'Come pitch in for an hour on Sunday—grassroots action eases eco-anxiety and creates a ripple effect.',
      voicePromptVi: 'Chủ Nhật này qua góp sức một tiếng đi—hành động cộng đồng giúp bớt lo âu khí hậu và tạo hiệu ứng lan tỏa.',
      nextDayTeaser: { vi: 'Tuần 154: Tình nguyện & Đóng góp xã hội!', en: 'Week 154: Volunteering & Social Impact!' },
      rolePlay: {
        scenario: { vi: 'Thuyết phục bạn Jordan tham gia Ngày hội Hành động Xanh của khu phố.', en: 'Inviting your friend Jordan to a neighborhood Climate Action Day.' },
        partnerName: 'Jordan',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! I saw your post about the neighborhood Climate Action Day. Honestly, climate news just gives me eco-anxiety lately.', vi: 'Chào bạn! Mình thấy bài đăng về Ngày hội Hành động Xanh. Thú thật dạo này đọc tin khí hậu mình thấy lo âu quá.' },
          { speaker: 'learner', en: 'I totally understand, and that is exactly why joining a grassroots event helps turn worry into real action.', vi: 'Mình hiểu lắm, và đó chính là lý do tham gia hoạt động cộng đồng giúp biến nỗi lo thành hành động thực tế.', hint: { vi: 'Dùng "grassroots".', en: 'Mention how grassroots action helps.' } },
          { speaker: 'partner', en: 'Do small local cleanups really make a dent compared to big factory emissions?', vi: 'Những buổi dọn dẹp nhỏ có thực sự tạo khác biệt so với khí thải nhà máy lớn không?' },
          { speaker: 'learner', en: 'Personal habits alone are not enough, yet they raise awareness and create a ripple effect that pushes for collective action.', vi: 'Thói quen cá nhân một mình chưa đủ, nhưng nó nâng cao nhận thức và tạo hiệu ứng lan tỏa thúc đẩy hành động tập thể.', hint: { vi: 'Dùng "raise awareness", "ripple effect", "collective action".', en: 'Use "raise awareness", "ripple effect", and "collective action".' } },
          { speaker: 'partner', en: 'That makes sense. So what are you guys actually doing this Sunday?', vi: 'Nghe hợp lý đấy. Chủ Nhật này mọi người làm những gì thế?' },
          { speaker: 'learner', en: 'We are planting shade trees for summer heatwaves, starting a compost bin, and running a small repair café.', vi: 'Tụi mình trồng cây lấy bóng mát cho đợt nắng nóng, làm thùng ủ phân hữu cơ và mở góc sửa đồ hỏng.', hint: { vi: 'Nhắc "heatwaves", "compost", "repair café".', en: 'Mention heatwaves, compost, and repair café.' } },
          { speaker: 'partner', en: 'Oh, a repair café sounds cool! I have an old lamp that needs fixing.', vi: 'Ồ, góc sửa đồ nghe hay đấy! Mình có cái đèn cũ đang cần sửa.' },
          { speaker: 'learner', en: 'Awesome—bring it along and pitch in for an hour! Every pair of hands helps.', vi: 'Tuyệt quá—mang theo rồi qua góp sức một tiếng nhé! Có thêm một người là thêm sức mạnh.', hint: { vi: 'Dùng "pitch in".', en: 'Invite them to pitch in.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w153-c1', label: { vi: 'Giải đáp tâm lý lo âu khí hậu khéo léo', en: 'Empathetic response to eco-anxiety' }, description: { vi: 'Kết nối được hành động nhỏ với ripple effect và collective action.', en: 'Connected local habits to broader impact.' }, maxPoints: 5 },
        { id: 'w153-c2', label: { vi: 'Giới thiệu hoạt động cụ thể, hấp dẫn', en: 'Clear, inviting event details' }, description: { vi: 'Nêu rõ compost, repair café, heatwaves, pitch in.', en: 'Described practical activities clearly.' }, maxPoints: 5 },
        { id: 'w153-c3', label: { vi: 'Phát âm rõ ràng, ngữ điệu khích lệ', en: 'Clear pronunciation and encouraging tone' }, description: { vi: 'Đọc chuẩn grassroots, awareness, collective.', en: 'Accurate stress and warm delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_154 = buildWeekLessons({
  weekNumber: 154,
  level: 'Level A2→B1',
  weekTitleVi: 'Tình nguyện & Đóng góp xã hội',
  weekTitleEn: 'Volunteering & Social Impact',
  days: [
    {
      dayNumber: 1,
      slug: 'causes-and-giving-back',
      title: { vi: 'Đóng góp xã hội & Tìm hoạt động phù hợp', en: 'Giving Back & Finding Your Cause' },
      subtitle: { vi: 'volunteer, give back, non-profit, cause', en: 'Connect your skills to community needs' },
      goal: {
        vi: 'Nói về các lĩnh vực tình nguyện (giáo dục, người cao tuổi, môi trường) và động lực đóng góp cho xã hội.',
        en: 'Discuss volunteering causes and why giving back matters.',
      },
      intro: {
        vi: 'Tình nguyện không chỉ là quyên góp tiền—bạn có thể đóng góp thời gian hoặc kỹ năng ("skill-based volunteering") để tạo tác động xã hội bền vững.',
        en: 'Volunteering is not just donating money—giving your time and skills creates lasting social impact.',
      },
      vocab: [
        { en: 'give back', ipa: '/ɡɪv bæk/', vi: 'đóng góp lại cho cộng đồng', example: 'Tutoring kids is my favorite way to give back.', exampleVi: 'Dạy kèm trẻ em là cách tôi thích nhất để đóng góp cho cộng đồng.' },
        { en: 'non-profit', ipa: '/ˌnɑːnˈprɑː.fɪt/', vi: 'tổ chức phi lợi nhuận', example: 'She works with a local non-profit supporting elderly residents.', exampleVi: 'Cô ấy làm việc với một tổ chức phi lợi nhuận hỗ trợ người cao tuổi.' },
        { en: 'cause', ipa: '/kɑːz/', vi: 'mục đích, lý tưởng xã hội', example: 'Choose a cause you genuinely care about.', exampleVi: 'Hãy chọn một mục đích xã hội mà bạn thực sự quan tâm.' },
        { en: 'rewarding', ipa: '/rɪˈwɔːr.dɪŋ/', vi: 'bổ ích, mang lại niềm vui ý nghĩa', example: 'Seeing students gain confidence is deeply rewarding.', exampleVi: 'Thấy học sinh tự tin hơn thật sự rất ý nghĩa.' },
      ],
      patterns: [
        {
          en: 'I have always wanted to [give back to the community] by [supporting a local non-profit].',
          vi: 'Tôi luôn muốn [đóng góp cho cộng đồng] bằng cách [hỗ trợ một tổ chức phi lợi nhuận địa phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'rewarding /rɪˈwɔːr.dɪŋ/',
          ipa: '/rɪˈwɔːr.dɪŋ/',
          tip: { vi: 'Nhấn âm 2 WOR: rì-WÓR-đing.', en: 'Stress WAR: rih-WOR-ding.' },
          example: 'rewarding · non-profit · cause',
        },
      ],
      audioLines: [
        'Volunteering is one of the most rewarding ways to spend a weekend.',
        'You do not need lots of money to give back to your community.',
        'Many non-profits look for everyday skills like teaching, translating, or organizing events.',
        'When you care about a cause, even two hours a week can make a real difference.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cụm "give back to your community".', en: 'Listen to the 4 lines, noting "give back".' },
        { vi: 'Nói 2 câu về một hoạt động xã hội bạn quan tâm.', en: 'Describe 1 social cause you care about.' },
      ],
      voicePromptEn: 'Supporting a local non-profit is a rewarding way to give back to the community.',
      voicePromptVi: 'Hỗ trợ một tổ chức phi lợi nhuận địa phương là cách đầy ý nghĩa để đóng góp cho cộng đồng.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phỏng vấn đăng ký làm tình nguyện viên!', en: 'Day 2: Volunteering sign-up & interview!' },
    },
    {
      dayNumber: 2,
      slug: 'signing-up-to-volunteer',
      title: { vi: 'Đăng ký tình nguyện & Trao đổi lịch cam kết', en: 'Signing Up & Committing Your Time' },
      subtitle: { vi: 'commit, mentor, shelter, shift', en: 'Match your schedule and skills to a role' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi đăng ký tình nguyện: yêu cầu kỹ năng, ca trực và mức độ cam kết.',
        en: 'Understand volunteer onboarding details like shifts, skills, and commitment.',
      },
      intro: {
        vi: 'Trước khi tham gia tổ chức xã hội, điều phối viên thường hỏi bạn có thể cam kết ("commit") bao nhiêu giờ mỗi tuần và mạnh ở kỹ năng nào.',
        en: 'Coordinators usually ask how many hours you can commit per week and which role fits your strengths.',
      },
      vocab: [
        { en: 'commit', ipa: '/kəˈmɪt/', vi: 'cam kết dành thời gian', example: 'Can you commit to three hours every Saturday?', exampleVi: 'Bạn có thể cam kết 3 tiếng mỗi thứ Bảy không?' },
        { en: 'mentor', ipa: '/ˈmen.tɔːr/', vi: 'người cố vấn, hướng dẫn', example: 'Volunteers mentor high school students on career skills.', exampleVi: 'Tình nguyện viên cố vấn kỹ năng nghề nghiệp cho học sinh cấp ba.' },
        { en: 'shelter', ipa: '/ˈʃel.tɚ/', vi: 'nhà tạm trú / trạm cứu hộ', example: 'He helps walk dogs at the animal shelter.', exampleVi: 'Anh ấy giúp dắt chó đi dạo ở trạm cứu hộ động vật.' },
      ],
      patterns: [
        {
          en: 'I can commit to [two hours a week], and I would love to [mentor younger students].',
          vi: 'Tôi có thể cam kết [hai giờ mỗi tuần], và tôi rất muốn [hướng dẫn các em học sinh].',
        },
      ],
      pronunciation: [
        {
          sound: 'commit /kəˈmɪt/',
          ipa: '/kəˈmɪt/',
          tip: { vi: 'Nhấn âm 2 MIT: kờ-MÍT.', en: 'Stress MIT: kuh-MIT.' },
          example: 'commit · mentor · shelter',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for applying to our youth literacy non-profit! What drew you to this cause?' },
        { speaker: 'B', text: 'I love reading and want to give back by mentoring middle school students.' },
        { speaker: 'A', text: 'Wonderful! Can you commit to one two-hour shift on Saturday mornings?' },
        { speaker: 'B', text: 'Yes, Saturday mornings fit my schedule perfectly.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 câu nêu lịch bạn có thể cam kết tham gia tình nguyện.', en: 'State when you could commit to volunteering.' },
      ],
      voicePromptEn: 'I can commit to one two-hour shift on Saturday mornings to mentor middle school students.',
      voicePromptVi: 'Tôi có thể cam kết một ca hai tiếng vào sáng thứ Bảy để hướng dẫn học sinh cấp hai.',
      nextDayTeaser: { vi: 'Ngày 3: Gây quỹ & Chiến dịch cộng đồng!', en: 'Day 3: Fundraising & community campaigns!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w154d2-q1',
            question: { vi: 'Tổ chức phi lợi nhuận này hoạt động về lĩnh vực gì?', en: 'What does this non-profit focus on?' },
            options: ['Animal rescue', 'Youth literacy', 'Beach cleanups'],
            correctIndex: 1,
            explanation: { vi: 'Hỗ trợ đọc viết cho thanh thiếu niên (youth literacy).', en: 'Youth literacy.' },
          },
          {
            id: 'w154d2-q2',
            question: { vi: 'Người B muốn đóng góp bằng cách nào?', en: 'How does Speaker B want to give back?' },
            options: ['By mentoring middle school students', 'By driving a van', 'By cooking lunch'],
            correctIndex: 0,
            explanation: { vi: 'Hướng dẫn/cố vấn cho học sinh cấp hai.', en: 'Mentoring middle school students.' },
          },
          {
            id: 'w154d2-q3',
            question: { vi: 'Người B có thể cam kết ca nào?', en: 'Which shift can Speaker B commit to?' },
            options: ['Friday nights', 'Two-hour shift on Saturday mornings', 'Every weekday afternoon'],
            correctIndex: 1,
            explanation: { vi: 'Ca 2 tiếng vào sáng thứ Bảy.', en: 'One two-hour shift on Saturday mornings.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'fundraising-and-social-impact',
      title: { vi: 'Gây quỹ sáng tạo & Đo lường tác động', en: 'Fundraising & Measuring Impact' },
      subtitle: { vi: 'fundraiser, donate, transparent, impact', en: 'How charities build trust and results' },
      goal: {
        vi: 'Hiểu cách tổ chức sự kiện gây quỹ (chạy bộ, bán đồ cũ) và tầm quan trọng của sự minh bạch.',
        en: 'Understand fundraising events and why transparency builds donor trust.',
      },
      intro: {
        vi: 'Các chiến dịch gây quỹ ("fundraisers") hiệu quả khi người đóng góp thấy rõ tiền và công sức của mình tạo ra tác động thực tế và minh bạch ("transparent").',
        en: 'Fundraisers thrive when supporters see transparent, measurable social impact.',
      },
      vocab: [
        { en: 'fundraiser', ipa: '/ˈfʌndˌreɪ.zɚ/', vi: 'sự kiện/chiến dịch gây quỹ', example: 'Our charity bake sale fundraiser raised five hundred dollars.', exampleVi: 'Buổi bán bánh gây quỹ từ thiện đã thu được 500 đô la.' },
        { en: 'transparent', ipa: '/trænsˈper.ənt/', vi: 'minh bạch, rõ ràng', example: 'Donors trust charities that share transparent budget reports.', exampleVi: 'Người quyên góp tin tưởng các tổ chức chia sẻ báo cáo tài chính minh bạch.' },
        { en: 'social impact', ipa: '/ˈsoʊ.ʃəl ˈɪm.pækt/', vi: 'tác động xã hội', example: 'Teaching job skills creates long-term social impact.', exampleVi: 'Dạy kỹ năng nghề tạo ra tác động xã hội lâu dài.' },
      ],
      patterns: [
        {
          en: 'Being [transparent] about how funds are used builds [long-term trust].',
          vi: 'Việc [minh bạch] về cách sử dụng quỹ giúp xây dựng [niềm tin lâu dài].',
        },
      ],
      pronunciation: [
        {
          sound: 'transparent /trænsˈper.ənt/',
          ipa: '/trænsˈper.ənt/',
          tip: { vi: 'Nhấn âm 2 PE: træns-PE-rầnt.', en: 'Stress PAIR: trans-PAIR-uhnt.' },
          example: 'transparent · fundraiser · social impact',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We are planning a charity run fundraiser to buy laptops for a rural school.' },
        { speaker: 'B', text: 'Great cause! How will you show supporters the social impact afterward?' },
        { speaker: 'A', text: 'We will post transparent receipts and photos of the new computer lab.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Nói 1 ý tưởng gây quỹ sáng tạo mà bạn thấy thú vị.', en: 'Share 1 creative fundraiser idea.' },
      ],
      voicePromptEn: 'Sharing transparent updates after a fundraiser shows donors the real social impact.',
      voicePromptVi: 'Chia sẻ cập nhật minh bạch sau sự kiện gây quỹ cho nhà tài trợ thấy tác động xã hội thực tế.',
      nextDayTeaser: { vi: 'Ngày 4: Tình nguyện mang lại lợi ích gì cho chính bạn?', en: 'Day 4: How volunteering shapes you too!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w154d3-q1',
            question: { vi: 'Sự kiện gây quỹ chạy bộ nhằm mục đích gì?', en: 'What is the charity run raising money for?' },
            options: ['New sports shoes', 'Laptops for a rural school', 'Park benches'],
            correctIndex: 1,
            explanation: { vi: 'Để mua máy tính xách tay cho một trường học vùng nông thôn.', en: 'Laptops for a rural school.' },
          },
          {
            id: 'w154d3-q2',
            question: { vi: 'Họ sẽ chứng minh tác động xã hội bằng cách nào?', en: 'How will they show the social impact?' },
            options: ['Posting transparent receipts and photos of the lab', 'Sending a secret letter', 'Hosting another race'],
            correctIndex: 0,
            explanation: { vi: 'Đăng hóa đơn minh bạch và ảnh phòng máy tính mới.', en: 'Transparent receipts and photos of the computer lab.' },
          },
          {
            id: 'w154d3-q3',
            question: { vi: 'Từ nào có nghĩa là rõ ràng, công khai tài chính?', en: 'Which word means open and clear about funds?' },
            options: ['Rewarding', 'Transparent', 'Committed'],
            correctIndex: 1,
            explanation: { vi: 'Transparent (minh bạch).', en: 'Transparent.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'empathy-and-personal-growth',
      title: { vi: 'Sự đồng cảm & Trưởng thành qua tình nguyện', en: 'Empathy & Growth Through Service' },
      subtitle: { vi: 'empathy, perspective, teamwork, fulfilling', en: 'Giving back teaches us just as much' },
      goal: {
        vi: 'Phản ánh những giá trị bạn nhận lại khi làm tình nguyện: sự đồng cảm, góc nhìn mới và kỹ năng làm việc nhóm.',
        en: 'Reflect on how volunteering builds empathy, perspective, and teamwork.',
      },
      intro: {
        vi: 'Người đi tình nguyện thường nói: mình đến để giúp người khác, nhưng cuối cùng chính mình lại học được nhiều nhất về sự đồng cảm ("empathy").',
        en: 'Volunteers often say they came to help others, yet ended up gaining empathy and a broader perspective.',
      },
      vocab: [
        { en: 'empathy', ipa: '/ˈem.pə.θi/', vi: 'sự đồng cảm, thấu cảm', example: 'Listening to seniors taught me deep empathy.', exampleVi: 'Lắng nghe người cao tuổi dạy tôi sự đồng cảm sâu sắc.' },
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn, cách nhìn nhận cuộc sống', example: 'Volunteering broadened my perspective on daily challenges.', exampleVi: 'Làm tình nguyện mở rộng góc nhìn của tôi về những khó khăn thường ngày.' },
        { en: 'fulfilling', ipa: '/fʊlˈfɪl.ɪŋ/', vi: 'mang lại cảm giác trọn vẹn, mãn nguyện', example: 'Helping at the food bank was tiring yet fulfilling.', exampleVi: 'Phụ giúp ở ngân hàng thực phẩm tuy mệt nhưng rất mãn nguyện.' },
      ],
      patterns: [
        {
          en: 'Not only did it [help the shelter], but it also [broadened my perspective].',
          vi: 'Việc đó không chỉ [giúp trạm cứu hộ], mà còn [mở rộng góc nhìn của tôi].',
        },
      ],
      pronunciation: [
        {
          sound: 'empathy /ˈem.pə.θi/',
          ipa: '/ˈem.pə.θi/',
          tip: { vi: 'Nhấn âm đầu EM và thổi nhẹ /θ/ ở cuối: EM-pờ-thi.', en: 'Stress EM and end with soft /θ/: EM-puh-thee.' },
          example: 'empathy · perspective · fulfilling',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You have been volunteering at the community kitchen for a year now. What keeps you going?' },
        { speaker: 'B', text: 'Honestly, it is exhausting sometimes, yet deeply fulfilling.' },
        { speaker: 'A', text: 'What is the biggest thing you have learned?' },
        { speaker: 'B', text: 'It broadened my perspective and taught me real empathy for neighbors facing tough times.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 1 câu dùng cấu trúc "Not only did it..., but it also...".', en: 'Make 1 sentence with "Not only did it..., but it also...".' },
      ],
      voicePromptEn: 'Volunteering not only supports local families, but also teaches us empathy and broadens our perspective.',
      voicePromptVi: 'Làm tình nguyện không chỉ hỗ trợ các gia đình địa phương, mà còn dạy chúng ta sự đồng cảm và mở rộng góc nhìn.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây kể về trải nghiệm tình nguyện đáng nhớ!', en: 'Day 5: 60-second volunteering story!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Select the right answer.' },
        items: [
          {
            id: 'w154d4-q1',
            question: { vi: 'Người B đã tình nguyện ở bếp ăn cộng đồng bao lâu?', en: 'How long has Speaker B volunteered at the kitchen?' },
            options: ['One month', 'One year', 'Five years'],
            correctIndex: 1,
            explanation: { vi: 'Được một năm rồi (for a year now).', en: 'For a year now.' },
          },
          {
            id: 'w154d4-q2',
            question: { vi: 'Người B mô tả công việc đó thế nào?', en: 'How does Speaker B describe the work?' },
            options: ['Boring and easy', 'Exhausting sometimes, yet deeply fulfilling', 'Too expensive'],
            correctIndex: 1,
            explanation: { vi: 'Đôi khi mệt nhưng rất mãn nguyện (deeply fulfilling).', en: 'Exhausting sometimes, yet deeply fulfilling.' },
          },
          {
            id: 'w154d4-q3',
            question: { vi: 'Bài học lớn nhất người B nhận được là gì?', en: 'What is the biggest lesson Speaker B learned?' },
            options: ['Cooking faster', 'Broader perspective and real empathy', 'Public speaking'],
            correctIndex: 1,
            explanation: { vi: 'Mở rộng góc nhìn và học được sự đồng cảm thực sự.', en: 'Broader perspective and real empathy.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'volunteering-story-monologue',
      title: { vi: 'Kể về một hoạt động Tình nguyện ý nghĩa (60s)', en: 'A Rewarding Volunteer Experience (60s)' },
      subtitle: { vi: 'Bài nói 60 giây: Động lực → Công việc → Giá trị nhận lại', en: 'Motivation → Action → Personal takeaway' },
      goal: {
        vi: 'Trình bày 60 giây mạch lạc về một hoạt động tình nguyện bạn từng tham gia hoặc muốn thử.',
        en: 'Deliver a 60-second talk on a volunteer experience you had or want to try.',
      },
      intro: {
        vi: 'Hãy kết hợp động từ chỉ đóng góp (give back, mentor, commit) và cảm xúc (rewarding, empathy) vào bài nói 60 giây.',
        en: 'Blend action verbs (give back, mentor, commit) with personal reflection (rewarding, empathy).',
      },
      vocab: [
        { en: 'hands-on help', ipa: '/ˌhændzˈɑːn help/', vi: 'sự hỗ trợ trực tiếp bằng hành động', example: 'Sometimes hands-on help means more than money.', exampleVi: 'Đôi khi sự giúp đỡ trực tiếp còn quý hơn tiền bạc.' },
      ],
      patterns: [
        { en: 'I joined [this cause] to give back, and it turned out to be deeply fulfilling.', vi: 'Tôi tham gia [hoạt động này] để đóng góp, và hóa ra nó vô cùng mãn nguyện.' },
      ],
      pronunciation: [
        {
          sound: 'fulfilling · rewarding · empathy',
          ipa: '/fʊlˈfɪl.ɪŋ · rɪˈwɔːr.dɪŋ · ˈem.pə.θi/',
          tip: { vi: 'Đọc rõ trọng âm FIL, WOR và EM.', en: 'Keep stress sharp on FIL, WAR, and EM.' },
          example: 'fulfilling · rewarding · empathy',
        },
      ],
      audioLines: [
        'Last year, I joined a weekend non-profit program that mentors primary school kids in reading.',
        'At first, I was nervous because I had only committed two hours every Saturday morning.',
        'However, helping a shy student finish her first storybook was incredibly rewarding.',
        'Not only did I give back to the neighborhood, but I also gained patience and empathy.',
        'That experience proved to me that small, consistent actions create real social impact.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60 giây về trải nghiệm hoặc dự định tình nguyện của bạn.', en: 'Record your 60-second volunteering story or plan.' },
      ],
      voicePromptEn: 'Not only did volunteering help me give back, but it also taught me patience and empathy.',
      voicePromptVi: 'Làm tình nguyện không chỉ giúp tôi đóng góp cho xã hội, mà còn dạy tôi sự kiên nhẫn và đồng cảm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về tình nguyện!', en: 'Day 6: Volunteering Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week154-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tình nguyện & Tác động xã hội', en: 'Speed Drill: Volunteering & Impact' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Crisp answers in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về lý do tình nguyện, minh bạch gây quỹ và bài học bản thân.',
        en: 'Respond swiftly to questions on causes, fundraising, and personal growth.',
      },
      intro: {
        vi: 'Trả lời tự tin và dùng 1 từ khóa Tuần 154 trong mỗi câu!',
        en: 'Answer confidently with one Week 154 keyword per prompt!',
      },
      vocab: [
        { en: 'time bank', ipa: '/ˈtaɪm bæŋk/', vi: 'ngân hàng thời gian trao đổi hỗ trợ', example: 'Neighbors trade skills through a local time bank.', exampleVi: 'Hàng xóm trao đổi kỹ năng qua ngân hàng thời gian địa phương.' },
      ],
      patterns: [
        { en: 'My favorite way to give back is...', vi: 'Cách tôi thích nhất để đóng góp cho cộng đồng là...' },
      ],
      pronunciation: [
        {
          sound: 'non-profit · transparent · empathy',
          ipa: '/ˌnɑːnˈprɑː.fɪt · trænsˈper.ənt · ˈem.pə.θi/',
          tip: { vi: 'Nhấn đúng trọng âm PRÁ, PE và EM.', en: 'Hit stress cleanly on all three.' },
          example: 'non-profit · transparent · empathy',
        },
      ],
      audioLines: ['Why do you volunteer? Because giving back is rewarding and builds empathy!'],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I would love to mentor students at a non-profit because education creates lasting social impact.',
      voicePromptVi: 'Tôi muốn cố vấn cho học sinh tại một tổ chức phi lợi nhuận vì giáo dục tạo tác động xã hội lâu dài.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phỏng vấn ứng viên tình nguyện!', en: 'Day 7: Role-play a volunteer coordinator chat!' },
      speedDrill: [
        {
          id: 'w154-sd1',
          questionEn: 'What social cause do you care most about?',
          questionVi: 'Mục đích xã hội nào bạn quan tâm nhất?',
          responseSeconds: 4,
          modelAnswerEn: 'I care deeply about youth education and mentoring students.',
          hintVi: 'Dùng "cause" hoặc "mentor".',
        },
        {
          id: 'w154-sd2',
          questionEn: 'How can busy people still give back?',
          questionVi: 'Người bận rộn vẫn có thể đóng góp cho cộng đồng bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'They can commit just two hours a month or donate useful skills.',
          hintVi: 'Dùng "commit" hoặc "give back".',
        },
        {
          id: 'w154-sd3',
          questionEn: 'Why should charities stay transparent about funds?',
          questionVi: 'Tại sao các tổ chức từ thiện cần minh bạch tài chính?',
          responseSeconds: 5,
          modelAnswerEn: 'Because transparent reports build long-term trust with donors.',
          hintVi: 'Dùng "transparent".',
        },
        {
          id: 'w154-sd4',
          questionEn: 'What personal skill can volunteering teach you?',
          questionVi: 'Làm tình nguyện có thể dạy bạn kỹ năng hay phẩm chất gì?',
          responseSeconds: 4,
          modelAnswerEn: 'It teaches empathy, teamwork, and broadens your perspective.',
          hintVi: 'Dùng "empathy" hoặc "perspective".',
        },
        {
          id: 'w154-sd5',
          questionEn: 'What is a fun fundraiser idea for a neighborhood?',
          questionVi: 'Ý tưởng gây quỹ thú vị cho một khu phố là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'A charity run or a weekend community bake sale fundraiser.',
          hintVi: 'Dùng "fundraiser".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week154-roleplay',
      title: { vi: 'Nhập vai: Trao đổi cùng Điều phối viên Tình nguyện', en: 'Role-Play: Volunteer Onboarding Chat' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng điều phối viên Hannah', en: '8-turn onboarding chat with Hannah' },
      goal: {
        vi: 'Trình bày lý do muốn đóng góp, kỹ năng thế mạnh, thời gian cam kết và đề xuất ý tưởng gây quỹ.',
        en: 'Share your motivation, strengths, time commitment, and a fundraising idea.',
      },
      intro: {
        vi: 'Hannah—điều phối viên của trung tâm cộng đồng—đang trò chuyện để xếp vị trí phù hợp nhất cho bạn.',
        en: 'Hannah, a community center coordinator, is matching you to the right volunteer role.',
      },
      vocab: [
        { en: 'make a difference', ipa: '/meɪk ə ˈdɪf.ɚ.əns/', vi: 'tạo nên sự khác biệt tích cực', example: 'Even small efforts make a difference.', exampleVi: 'Ngay cả những nỗ lực nhỏ cũng tạo nên sự khác biệt.' },
      ],
      patterns: [
        { en: 'I am excited to [join your team] and make a difference in [local education].', vi: 'Tôi rất hào hứng [gia nhập đội ngũ] và tạo sự khác biệt cho [giáo dục địa phương].' },
      ],
      pronunciation: [
        {
          sound: 'rewarding · commit · transparent',
          ipa: '/rɪˈwɔːr.dɪŋ · kəˈmɪt · trænsˈper.ənt/',
          tip: { vi: 'Nhấn âm 2 ở cả ba từ.', en: 'Stress the second syllable in all three.' },
          example: 'rewarding · commit · transparent',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome! What kind of volunteer work are you looking for?' },
        { speaker: 'B', text: 'I want to give back by mentoring teenagers on English and study skills.' },
        { speaker: 'A', text: 'How many hours can you commit each week?' },
        { speaker: 'B', text: 'I can commit to three hours every Sunday afternoon—it feels really rewarding!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Hannah và tự chấm điểm.', en: 'Complete the 8-turn role-play with Hannah and self-rate.' },
      ],
      voicePromptEn: 'I can commit to three hours on Sundays to mentor students and help organize a transparent fundraiser.',
      voicePromptVi: 'Tôi có thể cam kết ba tiếng vào Chủ Nhật để cố vấn học sinh và hỗ trợ tổ chức gây quỹ minh bạch.',
      nextDayTeaser: { vi: 'Tuần 155: Cuốn sách hoặc bộ phim thay đổi góc nhìn của bạn!', en: 'Week 155: A Book or Film That Changed Your View!' },
      rolePlay: {
        scenario: { vi: 'Phỏng vấn xếp vị trí tình nguyện cùng điều phối viên Hannah.', en: 'Volunteer placement chat with coordinator Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks for stopping by our non-profit center. What inspired you to volunteer with us?', vi: 'Chào bạn! Cảm ơn đã ghé trung tâm phi lợi nhuận của tụi mình. Điều gì truyền cảm hứng cho bạn tham gia tình nguyện?' },
          { speaker: 'learner', en: 'I want to give back to the neighborhood, and supporting youth education is a cause I deeply care about.', vi: 'Mình muốn đóng góp cho khu phố, và hỗ trợ giáo dục thanh thiếu niên là mục đích mình rất quan tâm.', hint: { vi: 'Dùng "give back" và "cause".', en: 'Use "give back" and "cause".' } },
          { speaker: 'partner', en: 'Love that! Would you prefer helping behind the scenes or mentoring students directly?', vi: 'Tuyệt quá! Bạn thích hỗ trợ hậu cần hay cố vấn trực tiếp cho học sinh?' },
          { speaker: 'learner', en: 'I would love to mentor students directly—it sounds so rewarding and helps build real empathy.', vi: 'Mình rất muốn cố vấn trực tiếp cho các em—nghe thật ý nghĩa và giúp rèn sự đồng cảm.', hint: { vi: 'Dùng "mentor", "rewarding", "empathy".', en: 'Use "mentor", "rewarding", and "empathy".' } },
          { speaker: 'partner', en: 'We always need mentors! How much time can you commit each week?', vi: 'Tụi mình luôn cần người cố vấn! Mỗi tuần bạn cam kết được bao nhiêu thời gian?' },
          { speaker: 'learner', en: 'I can reliably commit to a three-hour shift every Sunday morning.', vi: 'Mình có thể cam kết đều đặn một ca ba tiếng vào mỗi sáng Chủ Nhật.', hint: { vi: 'Dùng "commit to".', en: 'State your shift with "commit to".' } },
          { speaker: 'partner', en: 'Perfect. Also, we are planning a spring fundraiser for new library books—any ideas?', vi: 'Chuẩn luôn. À tụi mình đang lên kế hoạch gây quỹ mùa xuân mua sách thư viện—bạn có ý tưởng gì không?' },
          { speaker: 'learner', en: 'How about a weekend book-and-bake sale, with transparent updates showing donors the exact social impact?', vi: 'Hay là mở hội chợ sách và bánh cuối tuần, kèm cập nhật minh bạch để nhà tài trợ thấy rõ tác động xã hội nhé?', hint: { vi: 'Dùng "transparent" và "social impact".', en: 'Mention transparent updates and social impact.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w154-c1', label: { vi: 'Nêu rõ động lực, vai trò và thời gian cam kết', en: 'Clear motivation, role, and commitment' }, description: { vi: 'Dùng đúng give back, cause, mentor, commit.', en: 'Stated goals and schedule clearly.' }, maxPoints: 5 },
        { id: 'w154-c2', label: { vi: 'Đề xuất gây quỹ sáng tạo và minh bạch', en: 'Creative, transparent fundraiser idea' }, description: { vi: 'Vận dụng transparent, social impact tự nhiên.', en: 'Connected fundraising with donor trust.' }, maxPoints: 5 },
        { id: 'w154-c3', label: { vi: 'Phát âm chuẩn và thái độ nhiệt huyết', en: 'Clear pronunciation and warm enthusiasm' }, description: { vi: 'Đọc rõ rewarding, empathy, transparent.', en: 'Accurate stress and natural tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_155 = buildWeekLessons({
  weekNumber: 155,
  level: 'Level A2→B1',
  weekTitleVi: 'Cuốn sách hoặc bộ phim thay đổi góc nhìn',
  weekTitleEn: 'A Book or Film That Changed Your View',
  days: [
    {
      dayNumber: 1,
      slug: 'story-elements-and-genres',
      title: { vi: 'Tóm tắt cốt truyện không làm lộ kết (No Spoilers!)', en: 'Summarizing Plots Without Spoilers' },
      subtitle: { vi: 'plot, protagonist, documentary, eye-opening', en: 'Set up a story cleanly in English' },
      goal: {
        vi: 'Giới thiệu thể loại, nhân vật chính và bối cảnh một cuốn sách hoặc bộ phim bằng thì hiện tại đơn kể chuyện.',
        en: 'Introduce genre, protagonist, and plot using narrative present tense.',
      },
      intro: {
        vi: 'Khi tóm tắt phim hay sách bằng tiếng Anh, người bản xứ dùng thì HIỆN TẠI ĐƠN ("The story follows...", "She discovers...") để tạo cảm giác sống động.',
        en: 'When summarizing a book or film, use the present tense ("The story follows...") to keep it vivid.',
      },
      vocab: [
        { en: 'protagonist', ipa: '/prəˈtæɡ.ə.nɪst/', vi: 'nhân vật chính', example: 'The protagonist struggles to balance duty and freedom.', exampleVi: 'Nhân vật chính vật lộn giữa bổn phận và tự do.' },
        { en: 'plot', ipa: '/plɑːt/', vi: 'cốt truyện', example: 'The plot is simple, yet emotionally powerful.', exampleVi: 'Cốt truyện đơn giản nhưng giàu cảm xúc.' },
        { en: 'documentary', ipa: '/ˌdɑːk.jəˈmen.t̬ɚ.i/', vi: 'phim tài liệu', example: 'That ocean documentary completely changed how I shop.', exampleVi: 'Bộ phim tài liệu đại dương đó thay đổi hoàn toàn cách tôi mua sắm.' },
        { en: 'spoiler', ipa: '/ˈspɔɪ.lɚ/', vi: 'tiết lộ trước nội dung kết', example: 'No spoilers—just watch the final ten minutes!', exampleVi: 'Không tiết lộ trước đâu—cứ xem 10 phút cuối nhé!' },
      ],
      patterns: [
        {
          en: 'Set in [1990s Hanoi], the story follows [a young artist] who [discovers a hidden diary].',
          vi: 'Lấy bối cảnh [Hà Nội thập niên 90], câu chuyện theo chân [một họa sĩ trẻ] tình cờ [phát hiện cuốn nhật ký].',
        },
      ],
      pronunciation: [
        {
          sound: 'protagonist /prəˈtæɡ.ə.nɪst/',
          ipa: '/prəˈtæɡ.ə.nɪst/',
          tip: { vi: 'Nhấn âm 2 TÆG: prờ-TÆ-gờ-nịst.', en: 'Stress TAG: pruh-TAG-uh-nist.' },
          example: 'protagonist · documentary · plot',
        },
      ],
      audioLines: [
        'One documentary that really stayed with me is "My Octopus Teacher."',
        'Set along the rocky coast of South Africa, it follows a tired filmmaker.',
        'Through daily dives, he forms an unexpected bond with a wild octopus.',
        'Without giving away spoilers, the film shows how intelligent sea creatures truly are.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý thì hiện tại đơn khi kể cốt truyện.', en: 'Listen to the 4 lines, noting narrative present tense.' },
        { vi: 'Tóm tắt ngắn gọn 1 cuốn sách hoặc bộ phim bạn thích (không spoiler!).', en: 'Summarize 1 book or film briefly without spoilers.' },
      ],
      voicePromptEn: 'Set along the coast, this documentary follows a filmmaker whose view of nature changes completely.',
      voicePromptVi: 'Lấy bối cảnh vùng biển, bộ phim tài liệu này theo chân một nhà làm phim có góc nhìn về thiên nhiên thay đổi hoàn toàn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hai người bạn bàn luận thông điệp sâu sắc của một cuốn sách!', en: 'Day 2: Discussing a book’s deeper message!' },
    },
    {
      dayNumber: 2,
      slug: 'themes-and-deeper-messages',
      title: { vi: 'Thông điệp & Góc nhìn mới từ tác phẩm', en: 'Themes & Shifting Perspectives' },
      subtitle: { vi: 'theme, resonate, perspective, relatable', en: 'Explain why a story touched you' },
      goal: {
        vi: 'Nghe hiểu cách diễn đạt chủ đề ("theme") và lý do một tác phẩm chạm đến cảm xúc người đọc.',
        en: 'Understand how speakers explain themes and why a story resonates.',
      },
      intro: {
        vi: 'Đừng chỉ nói "It was good"—hãy nói tác phẩm đó "resonated with me" (chạm đến tôi) vì nhân vật rất "relatable" (gần gũi, dễ đồng cảm).',
        en: 'Instead of "It was good," explain how a story resonated with you or felt deeply relatable.',
      },
      vocab: [
        { en: 'resonate with', ipa: '/ˈrez.ə.neɪt wɪð/', vi: 'chạm đến cảm xúc, đồng điệu với', example: 'The book’s message about slow living resonated with me.', exampleVi: 'Thông điệp sống chậm của cuốn sách rất đồng điệu với tôi.' },
        { en: 'relatable', ipa: '/rɪˈleɪ.t̬ə.bəl/', vi: 'gần gũi, dễ liên hệ bản thân', example: 'The main character’s doubts felt super relatable.', exampleVi: 'Những trăn trở của nhân vật chính rất gần gũi dễ đồng cảm.' },
        { en: 'shift my perspective', ipa: '/ʃɪft maɪ pɚˈspek.tɪv/', vi: 'thay đổi góc nhìn của tôi', example: 'That chapter shifted my perspective on failure.', exampleVi: 'Chương sách đó đã thay đổi góc nhìn của tôi về thất bại.' },
      ],
      patterns: [
        {
          en: 'What resonated with me most was [how relatable the protagonist’s struggles were].',
          vi: 'Điều chạm đến tôi nhất là [những trăn trở của nhân vật chính quá đỗi gần gũi].',
        },
      ],
      pronunciation: [
        {
          sound: 'resonate /ˈrez.ə.neɪt/',
          ipa: '/ˈrez.ə.neɪt/',
          tip: { vi: 'Nhấn âm đầu REZ: RÉ-zờ-nây-t.', en: 'Stress REZ: REZ-uh-nayt.' },
          example: 'resonate with · relatable · perspective',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You finished "Atomic Habits" already? How was it?' },
        { speaker: 'B', text: 'Amazing! It really shifted my perspective on setting goals.' },
        { speaker: 'A', text: 'Which idea resonated with you the most?' },
        { speaker: 'B', text: 'The part about focusing on tiny daily systems instead of huge overnight changes—it felt super relatable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 câu về điều chạm đến bạn nhất trong một cuốn sách/bộ phim.', en: 'Say what resonated with you in a book or film.' },
      ],
      voicePromptEn: 'What resonated with me most was how the story shifted my perspective on small daily habits.',
      voicePromptVi: 'Điều chạm đến tôi nhất là cách câu chuyện thay đổi góc nhìn của tôi về những thói quen nhỏ hằng ngày.',
      nextDayTeaser: { vi: 'Ngày 3: Phim chuyển thể vs. Sách gốc & Diễn xuất!', en: 'Day 3: Book-to-film adaptations & acting!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w155d2-q1',
            question: { vi: 'Cuốn sách đã thay đổi góc nhìn của người B về điều gì?', en: 'What did the book shift Speaker B’s perspective on?' },
            options: ['Cooking meals', 'Setting goals', 'Saving money'],
            correctIndex: 1,
            explanation: { vi: 'Thay đổi góc nhìn về việc đặt mục tiêu (setting goals).', en: 'Setting goals.' },
          },
          {
            id: 'w155d2-q2',
            question: { vi: 'Ý tưởng nào chạm đến người B nhất?', en: 'Which idea resonated most with Speaker B?' },
            options: ['Tiny daily systems instead of huge overnight changes', 'Waking up at 4 a.m.', 'Working 12 hours a day'],
            correctIndex: 0,
            explanation: { vi: 'Tập trung vào hệ thống thói quen nhỏ hằng ngày.', en: 'Focusing on tiny daily systems.' },
          },
          {
            id: 'w155d2-q3',
            question: { vi: 'Người B dùng tính từ nào để mô tả ý tưởng đó?', en: 'How did Speaker B describe that idea?' },
            options: ['Confusing', 'Relatable', 'Unrealistic'],
            correctIndex: 1,
            explanation: { vi: 'Rất gần gũi dễ áp dụng (super relatable).', en: 'Super relatable.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'adaptations-and-critique',
      title: { vi: 'Phim chuyển thể & Nhận xét tinh tế', en: 'Adaptations & Thoughtful Critique' },
      subtitle: { vi: 'adaptation, cinematography, predictable, masterpiece', en: 'Praise strengths and critique fairly' },
      goal: {
        vi: 'So sánh sách gốc và phim chuyển thể, đồng thời đưa ra lời khen chê cân bằng.',
        en: 'Compare books with film adaptations and give balanced critiques.',
      },
      intro: {
        vi: 'Một bài nhận xét B1 thuyết phục luôn có hai chiều: khen điểm mạnh (quay phim đẹp, diễn xuất tự nhiên) và chỉ nhẹ điểm trừ (nhịp hơi chậm, kết dễ đoán).',
        en: 'A strong B1 review balances praise (cinematography, acting) with fair critique (slow pacing, predictable ending).',
      },
      vocab: [
        { en: 'adaptation', ipa: '/ˌæd.æpˈteɪ.ʃən/', vi: 'bản chuyển thể', example: 'The film adaptation left out several subplots.', exampleVi: 'Bản phim chuyển thể đã lược bỏ vài tuyến truyện phụ.' },
        { en: 'cinematography', ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi/', vi: 'kỹ thuật quay phim, hình ảnh', example: 'The cinematography made every landscape look like a painting.', exampleVi: 'Góc quay đẹp khiến mọi khung cảnh như một bức tranh.' },
        { en: 'predictable', ipa: '/prɪˈdɪk.tə.bəl/', vi: 'dễ đoán trước', example: 'The ending was a bit predictable, though the acting was great.', exampleVi: 'Cái kết hơi dễ đoán nhưng diễn xuất rất tuyệt.' },
      ],
      patterns: [
        {
          en: 'Although the [pacing felt a bit slow], the [cinematography and acting] were unforgettable.',
          vi: 'Mặc dù [nhịp phim hơi chậm], [hình ảnh và diễn xuất] thực sự khó quên.',
        },
      ],
      pronunciation: [
        {
          sound: 'cinematography /ˌsɪn.ə.məˈtɑː.ɡrə.fi/',
          ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi/',
          tip: { vi: 'Nhấn chính ở TÓ: sì-nờ-mờ-TÓ-grờ-fi.', en: 'Main stress on TOG: sin-uh-muh-TOG-ruh-fee.' },
          example: 'cinematography · adaptation · predictable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you like the film adaptation better than the novel?' },
        { speaker: 'B', text: 'Not quite—the book goes deeper into the characters, though the film’s cinematography was breathtaking.' },
        { speaker: 'A', text: 'Was the plot predictable?' },
        { speaker: 'B', text: 'A little in the middle, yet the ending still surprised me.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Nhận xét 1 bộ phim bạn mới xem bằng cấu trúc "Although..., ...".', en: 'Critique a recent film using "Although..., ...".' },
      ],
      voicePromptEn: 'Although the middle felt a bit predictable, the cinematography and acting were unforgettable.',
      voicePromptVi: 'Mặc dù đoạn giữa hơi dễ đoán, kỹ thuật quay phim và diễn xuất thực sự khó quên.',
      nextDayTeaser: { vi: 'Ngày 4: Thói quen đọc sách & Nghe podcast thời hiện đại!', en: 'Day 4: Reading habits & audiobooks!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w155d3-q1',
            question: { vi: 'Người B thích bản nào hơn—sách hay phim?', en: 'Which did Speaker B prefer—the book or the film?' },
            options: ['The novel', 'The film adaptation', 'Neither'],
            correctIndex: 0,
            explanation: { vi: 'Người B thích cuốn tiểu thuyết hơn vì khắc họa nhân vật sâu sắc hơn.', en: 'The novel, because it goes deeper into characters.' },
          },
          {
            id: 'w155d3-q2',
            question: { vi: 'Người B khen điểm nào của bộ phim?', en: 'What did Speaker B praise about the film?' },
            options: ['The ticket price', 'The cinematography', 'The popcorn'],
            correctIndex: 1,
            explanation: { vi: 'Kỹ thuật quay phim/hình ảnh rất mãn nhãn (breathtaking).', en: 'The cinematography.' },
          },
          {
            id: 'w155d3-q3',
            question: { vi: 'Cái kết của bộ phim thế nào?', en: 'How was the ending?' },
            options: ['Totally predictable', 'Still surprising', 'Cut short'],
            correctIndex: 1,
            explanation: { vi: 'Cái kết vẫn gây bất ngờ (still surprised me).', en: 'Still surprising.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'how-stories-shape-us',
      title: { vi: 'Sách và Phim thay đổi hành động thực tế thế nào', en: 'From Screen & Page to Real Change' },
      subtitle: { vi: 'inspire, reflect on, take action, perspective', en: 'Connect art to real-life habits' },
      goal: {
        vi: 'Giải thích một cuốn sách hoặc bộ phim đã thôi thúc bạn thay đổi thói quen hay suy nghĩ ngoài đời thực như thế nào.',
        en: 'Explain how a book or film inspired a real-life change in your habits or mindset.',
      },
      intro: {
        vi: 'Câu hỏi "Cuốn sách/bộ phim nào thay đổi góc nhìn của bạn?" là đề bài nói B1 rất hay gặp. Bí quyết là gắn tác phẩm với một thay đổi cụ thể của chính bạn.',
        en: 'A classic B1 prompt asks how a story changed your view—the secret is linking it to one real habit or mindset shift.',
      },
      vocab: [
        { en: 'reflect on', ipa: '/rɪˈflekt ɑːn/', vi: 'suy ngẫm lại về', example: 'The ending made me reflect on how I spend my weekends.', exampleVi: 'Cái kết khiến tôi suy ngẫm lại cách mình sử dụng cuối tuần.' },
        { en: 'stick with someone', ipa: '/stɪk wɪð ˈsʌm.wʌn/', vi: 'đọng lại mãi trong tâm trí ai đó', example: 'One quote from that novel stuck with me for years.', exampleVi: 'Một câu nói trong tiểu thuyết đó đọng lại trong tâm trí tôi nhiều năm.' },
      ],
      patterns: [
        {
          en: 'Watching/Reading [title] made me reflect on [my habits] and inspired me to [start X].',
          vi: 'Xem/Đọc [tác phẩm] khiến tôi suy ngẫm về [thói quen của mình] và thôi thúc tôi [bắt đầu X].',
        },
      ],
      pronunciation: [
        {
          sound: 'reflect on /rɪˈflekt ɑːn/',
          ipa: '/rɪˈflekt ɑːn/',
          tip: { vi: 'Nhấn FLÉKT và nối /t/ sang "on": rì-FLÉK-ton.', en: 'Stress FLECT and link /t/ into "on".' },
          example: 'reflect on · stick with me · inspire',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Has a film ever actually changed your daily habits?' },
        { speaker: 'B', text: 'Yes! A minimalism documentary made me reflect on how much unused stuff I owned.' },
        { speaker: 'A', text: 'What did you do afterward?' },
        { speaker: 'B', text: 'I donated half my closet and stopped impulse-buying clothes—that message really stuck with me.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 1 thay đổi nhỏ bạn từng làm sau khi đọc sách hoặc xem phim.', en: 'Share 1 small change inspired by a book or film.' },
      ],
      voicePromptEn: 'That documentary made me reflect on my daily habits and inspired me to donate what I do not use.',
      voicePromptVi: 'Bộ phim tài liệu đó khiến tôi suy ngẫm về thói quen hằng ngày và thôi thúc tôi quyên góp những món không dùng tới.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây giới thiệu cuốn sách/bộ phim thay đổi góc nhìn!', en: 'Day 5: 60-second life-changing story talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Choose the right answer.' },
        items: [
          {
            id: 'w155d4-q1',
            question: { vi: 'Bộ phim tài liệu người B xem nói về chủ đề gì?', en: 'What was the documentary about?' },
            options: ['Space travel', 'Minimalism', 'Street food'],
            correctIndex: 1,
            explanation: { vi: 'Chủ nghĩa tối giản (minimalism).', en: 'Minimalism.' },
          },
          {
            id: 'w155d4-q2',
            question: { vi: 'Nó khiến người B suy ngẫm về điều gì?', en: 'What did it make Speaker B reflect on?' },
            options: ['How much unused stuff they owned', 'Their job title', 'Their commute'],
            correctIndex: 0,
            explanation: { vi: 'Lượng đồ đạc không dùng đến mà họ đang giữ.', en: 'How much unused stuff they owned.' },
          },
          {
            id: 'w155d4-q3',
            question: { vi: 'Người B đã hành động gì sau đó?', en: 'What action did Speaker B take afterward?' },
            options: ['Bought a bigger closet', 'Donated half their closet and stopped impulse-buying', 'Wrote a novel'],
            correctIndex: 1,
            explanation: { vi: 'Quyên góp một nửa tủ đồ và ngừng mua sắm bốc đồng.', en: 'Donated half their closet and stopped impulse-buying.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'life-changing-book-or-film-talk',
      title: { vi: 'Bài nói 60s: Tác phẩm thay đổi góc nhìn của tôi', en: 'A Book or Film That Changed My View (60s)' },
      subtitle: { vi: 'Giới thiệu → Cốt truyện ngắn → Góc nhìn mới', en: 'Title → Brief plot → How it changed you' },
      goal: {
        vi: 'Trình bày bài nói 60 giây hoàn chỉnh về một cuốn sách hoặc bộ phim tạo dấu ấn sâu sắc.',
        en: 'Deliver a polished 60-second talk on a book or film that shifted your view.',
      },
      intro: {
        vi: 'Hãy giữ phần tóm tắt cốt truyện khoảng 20 giây (không spoiler!) và dành 40 giây nói về thông điệp cùng sự thay đổi của bản thân.',
        en: 'Keep the spoiler-free plot to 20 seconds and spend 40 seconds on the message and personal impact.',
      },
      vocab: [
        { en: 'must-read / must-watch', ipa: '/ˈmʌst.riːd · ˈmʌst.wɑːtʃ/', vi: 'tác phẩm nhất định phải đọc/xem', example: 'It is a must-watch for anyone feeling burned out.', exampleVi: 'Đây là bộ phim nhất định phải xem cho ai đang thấy kiệt sức.' },
      ],
      patterns: [
        { en: 'It is a must-read/must-watch because it [shifts how you see everyday life].', vi: 'Đây là tác phẩm rất đáng đọc/xem vì nó [thay đổi cách bạn nhìn cuộc sống thường ngày].' },
      ],
      pronunciation: [
        {
          sound: 'protagonist · resonate · perspective',
          ipa: '/prəˈtæɡ.ə.nɪst · ˈrez.ə.neɪt · pɚˈspek.tɪv/',
          tip: { vi: 'Nhấn TÆG, RÉZ và SPÉK rõ ràng.', en: 'Stress TAG, REZ, and SPEC cleanly.' },
          example: 'protagonist · resonate · perspective',
        },
      ],
      audioLines: [
        'A film that truly changed my perspective is "The Secret Life of Walter Mitty."',
        'The story follows a quiet photo editor who daydreams about adventure but rarely takes risks.',
        'When an important photo goes missing, he travels across Iceland and the Himalayas to find it.',
        'What resonated with me was seeing him step out of his comfort zone—and the cinematography is stunning.',
        'It made me reflect on my own excuses and inspired me to say yes to new experiences.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60 giây về cuốn sách hoặc bộ phim thay đổi góc nhìn của bạn.', en: 'Record your 60-second talk on a book or film that changed your view.' },
      ],
      voicePromptEn: 'What resonated with me most was how the film made me reflect on stepping out of my comfort zone.',
      voicePromptVi: 'Điều chạm đến tôi nhất là cách bộ phim khiến tôi suy ngẫm về việc bước ra khỏi vùng an toàn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về sách & phim!', en: 'Day 6: Books & Films Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week155-speed-drill',
      title: { vi: 'Phản xạ nhanh: Sách & Điện ảnh', en: 'Speed Drill: Books & Cinema' },
      subtitle: { vi: 'Trả lời tự nhiên trong 4–5 giây', en: 'Natural answers in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi được hỏi về thể loại yêu thích, review phim và thông điệp tác phẩm.',
        en: 'Answer B1 questions on genres, reviews, and takeaways promptly.',
      },
      intro: {
        vi: 'Nhớ dùng thì hiện tại đơn khi kể cốt truyện ngắn và lồng từ khóa Tuần 155!',
        en: 'Use present tense for plot summaries and drop in Week 155 keywords!',
      },
      vocab: [
        { en: 'page-turner', ipa: '/ˈpeɪdʒˌtɝː.nɚ/', vi: 'cuốn sách hấp dẫn không thể đặt xuống', example: 'That mystery novel was a real page-turner.', exampleVi: 'Cuốn tiểu thuyết trinh thám đó thực sự lôi cuốn từng trang.' },
      ],
      patterns: [
        { en: 'The story follows [character] who...', vi: 'Câu chuyện theo chân [nhân vật] người mà...' },
      ],
      pronunciation: [
        {
          sound: 'documentary · cinematography',
          ipa: '/ˌdɑːk.jəˈmen.t̬ɚ.i · ˌsɪn.ə.məˈtɑː.ɡrə.fi/',
          tip: { vi: 'Nhấn MEN và TÓ rõ ràng.', en: 'Hit MEN and TOG cleanly.' },
          example: 'documentary · cinematography · spoiler',
        },
      ],
      audioLines: ['What is the film about? Without spoilers, it follows a chef rebuilding her life!'],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Although the ending was slightly predictable, the relatable characters and cinematography made it a must-watch.',
      voicePromptVi: 'Dù cái kết hơi dễ đoán, nhân vật gần gũi và hình ảnh đẹp khiến bộ phim rất đáng xem.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai câu lạc bộ sách & phim cuối tuần!', en: 'Day 7: Role-play at a book & film club!' },
      speedDrill: [
        {
          id: 'w155-sd1',
          questionEn: 'How do you start summarizing a movie without spoilers?',
          questionVi: 'Bạn bắt đầu tóm tắt một bộ phim không làm lộ kết thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Without spoilers, the story follows a protagonist who faces an unexpected challenge.',
          hintVi: 'Dùng "Without spoilers" và "protagonist".',
        },
        {
          id: 'w155-sd2',
          questionEn: 'What makes a main character relatable?',
          questionVi: 'Điều gì khiến nhân vật chính trở nên gần gũi dễ đồng cảm?',
          responseSeconds: 4,
          modelAnswerEn: 'Realistic flaws and everyday struggles make a character relatable.',
          hintVi: 'Dùng "relatable".',
        },
        {
          id: 'w155-sd3',
          questionEn: 'Do you usually prefer books or their film adaptations?',
          questionVi: 'Bạn thường thích sách gốc hay phim chuyển thể hơn?',
          responseSeconds: 5,
          modelAnswerEn: 'I usually prefer books for depth, though film adaptations have great cinematography.',
          hintVi: 'Dùng "adaptation" và "cinematography".',
        },
        {
          id: 'w155-sd4',
          questionEn: 'What kind of story usually resonates with you?',
          questionVi: 'Kiểu câu chuyện nào thường chạm đến cảm xúc của bạn?',
          responseSeconds: 4,
          modelAnswerEn: 'Documentaries or novels about personal growth really resonate with me.',
          hintVi: 'Dùng "resonate with".',
        },
        {
          id: 'w155-sd5',
          questionEn: 'How can a book change someone’s real-life habits?',
          questionVi: 'Một cuốn sách có thể thay đổi thói quen thực tế thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'It makes you reflect on your routine and inspires small daily actions.',
          hintVi: 'Dùng "reflect on".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week155-roleplay',
      title: { vi: 'Nhập vai: Câu lạc bộ Sách & Phim cuối tuần', en: 'Role-Play: Book & Film Club Swap' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Mia', en: '8-turn story swap with Mia' },
      goal: {
        vi: 'Giới thiệu một cuốn sách hoặc bộ phim bạn tâm đắc, nhận xét công bằng và giải thích nó đã thay đổi góc nhìn của bạn ra sao.',
        en: 'Recommend a favorite book or film, critique it fairly, and explain its impact on you.',
      },
      intro: {
        vi: 'Trong buổi gặp mặt câu lạc bộ sách & phim, Mia vừa giới thiệu xong và đang hỏi về tác phẩm đã thay đổi góc nhìn của bạn!',
        en: 'At your weekend book & film club, Mia asks you to share a story that shifted your perspective.',
      },
      vocab: [
        { en: 'stay with you', ipa: '/steɪ wɪð juː/', vi: 'ở lại mãi trong tâm trí bạn', example: 'Great stories stay with you long after the credits roll.', exampleVi: 'Những câu chuyện hay ở lại mãi trong tâm trí bạn rất lâu sau khi hết phim.' },
      ],
      patterns: [
        { en: 'It is the kind of story that stays with you and shifts how you see [the world].', vi: 'Đó là kiểu câu chuyện đọng lại rất lâu và thay đổi cách bạn nhìn [thế giới].' },
      ],
      pronunciation: [
        {
          sound: 'protagonist · cinematography',
          ipa: '/prəˈtæɡ.ə.nɪst · ˌsɪn.ə.məˈtɑː.ɡrə.fi/',
          tip: { vi: 'Giữ nhịp tự nhiên khi nói các từ dài.', en: 'Keep steady rhythm on longer B1 words.' },
          example: 'protagonist · cinematography · relatable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your turn! What is a book or film that really shifted your perspective?' },
        { speaker: 'B', text: 'I would pick "My Octopus Teacher"—no spoilers, it follows a diver bonding with a wild octopus.' },
        { speaker: 'A', text: 'What made it resonate with you?' },
        { speaker: 'B', text: 'The cinematography is stunning, and it made me reflect on respecting ocean life.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Mia và tự chấm điểm.', en: 'Complete the 8-turn role-play with Mia and self-rate.' },
      ],
      voicePromptEn: 'Without spoilers, the protagonist feels super relatable, and the message really stays with you.',
      voicePromptVi: 'Không tiết lộ kết đâu, nhân vật chính rất gần gũi và thông điệp thực sự đọng lại rất lâu.',
      nextDayTeaser: { vi: 'Tuần 156: Checkpoint 14 · Tổng ôn tập Mô-đun 7 (Tuần 147–155)!', en: 'Week 156: Checkpoint 14 · Module 7 Review!' },
      rolePlay: {
        scenario: { vi: 'Chia sẻ tác phẩm thay đổi góc nhìn tại Câu lạc bộ Sách & Phim cùng Mia.', en: 'Recommending a perspective-shifting story to Mia at your Book & Film Club.' },
        partnerName: 'Mia',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Okay, your turn at the club! What is one book or film that really changed your view?', vi: 'Tới lượt bạn ở câu lạc bộ rồi! Cuốn sách hoặc bộ phim nào thực sự thay đổi góc nhìn của bạn?' },
          { speaker: 'learner', en: 'I would choose a documentary about minimalism—without spoilers, it follows people simplifying their daily lives.', vi: 'Mình chọn một bộ phim tài liệu về lối sống tối giản—không lộ kết đâu, phim theo chân những người đơn giản hóa cuộc sống.', hint: { vi: 'Dùng "documentary" và "without spoilers".', en: 'Mention a documentary or book without spoilers.' } },
          { speaker: 'partner', en: 'Ooh, sounds interesting! What did you think of the pacing and visuals?', vi: 'Ồ nghe thú vị đấy! Bạn thấy nhịp phim và hình ảnh thế nào?' },
          { speaker: 'learner', en: 'Although a few interviews felt slightly predictable, the cinematography was clean and the stories felt super relatable.', vi: 'Mặc dù vài đoạn phỏng vấn hơi dễ đoán, hình ảnh quay rất đẹp và các câu chuyện cực kỳ gần gũi.', hint: { vi: 'Dùng "predictable", "cinematography", "relatable".', en: 'Give a balanced critique.' } },
          { speaker: 'partner', en: 'Why did its message resonate with you so much?', vi: 'Tại sao thông điệp của nó lại chạm đến bạn nhiều vậy?' },
          { speaker: 'learner', en: 'It shifted my perspective on shopping and made me reflect on how much unused stuff I kept around.', vi: 'Nó thay đổi góc nhìn của mình về mua sắm và khiến mình suy ngẫm về đống đồ không dùng đến.', hint: { vi: 'Dùng "shifted my perspective" và "reflect on".', en: 'Use "shifted my perspective" and "reflect on".' } },
          { speaker: 'partner', en: 'Did it actually change any of your habits afterward?', vi: 'Sau đó nó có thực sự làm thay đổi thói quen nào của bạn không?' },
          { speaker: 'learner', en: 'Yes! I donated half my closet and stopped impulse-buying—it is definitely a must-watch that stays with you.', vi: 'Có chứ! Mình quyên góp nửa tủ đồ và ngừng mua bốc đồng—đúng là phim rất đáng xem và đọng lại lâu.', hint: { vi: 'Dùng "must-watch" hoặc "stays with you".', en: 'Share the real habit change and recommend it.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w155-c1', label: { vi: 'Tóm tắt tác phẩm gọn gàng không lộ kết', en: 'Clean, spoiler-free summary' }, description: { vi: 'Dùng đúng thì hiện tại đơn và từ vựng plot/protagonist.', en: 'Used narrative present tense cleanly.' }, maxPoints: 5 },
        { id: 'w155-c2', label: { vi: 'Nhận xét cân bằng & nêu rõ tác động cá nhân', en: 'Balanced critique & personal impact' }, description: { vi: 'Vận dụng cinematography, relatable, shifted my perspective, reflect on.', en: 'Connected story themes to real change.' }, maxPoints: 5 },
        { id: 'w155-c3', label: { vi: 'Phát âm chuẩn từ vựng điện ảnh/sách', en: 'Clear pronunciation of B1 media terms' }, description: { vi: 'Đọc rõ protagonist, documentary, cinematography.', en: 'Accurate stress and smooth flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_156 = buildWeekLessons({
  weekNumber: 156,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 14 · Ôn tập Tuần 147–155',
  weekTitleEn: 'Checkpoint 14 · Weeks 147–155 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint14-travel-and-culture-review',
      title: { vi: 'Ôn tập 1: Du lịch xanh, Ẩm thực & Di sản', en: 'Review 1: Travel, Cuisine & Heritage' },
      subtitle: { vi: 'Tổng hợp Tuần 147–149', en: 'Consolidate Weeks 147–149' },
      goal: {
        vi: 'Liên kết mượt mà chủ đề du lịch bền vững, mô tả hương vị món ăn và lễ hội văn hóa.',
        en: 'Connect sustainable travel, flavor descriptions, and cultural heritage smoothly.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 14! Hôm nay chúng ta ôn lại bộ ba chủ đề văn hóa–du lịch (Tuần 147–149) trước khi bước sang giao tiếp và cộng đồng.',
        en: 'Welcome to Checkpoint 14! Today we review Weeks 147–149: eco-travel, world flavors, and living heritage.',
      },
      vocab: [
        { en: 'cultural immersion', ipa: '/ˈkʌl.tʃɚ.əl ɪˈmɝː.ʒən/', vi: 'sự đắm mình trải nghiệm văn hóa bản địa', example: 'Homestays and street food offer true cultural immersion.', exampleVi: 'Ở homestay và ăn đồ đường phố mang lại trải nghiệm văn hóa chân thực.' },
        { en: 'culinary', ipa: '/ˈkʌl.ə.ner.i/', vi: 'thuộc về ẩm thực', example: 'Every region has its own culinary heritage.', exampleVi: 'Mỗi vùng đều có di sản ẩm thực riêng.' },
      ],
      patterns: [
        {
          en: 'Traveling during [shoulder season] lets you enjoy [local hospitality, aromatic street food, and vibrant festivals].',
          vi: 'Đi vào [mùa giao mùa] giúp bạn tận hưởng [lòng hiếu khách, ẩm thực thơm ngon và lễ hội rực rỡ].',
        },
      ],
      pronunciation: [
        {
          sound: 'culinary · sustainable · hospitality',
          ipa: '/ˈkʌl.ə.ner.i · səˈsteɪ.nə.bəl · ˌhɑː.spɪˈtæl.ə.ti/',
          tip: { vi: 'Nhấn KẤ trong culinary, STAY trong sustainable, TÆL trong hospitality.', en: 'Keep stress sharp on CUL, STAY, and TAL.' },
          example: 'culinary · sustainable · hospitality',
        },
      ],
      audioLines: [
        'When I travel sustainably, I choose shoulder season to avoid overtourism.',
        'Staying at a locally owned homestay lets me enjoy warm hospitality and authentic, savory dishes.',
        'My favorite trips also include vibrant heritage festivals where traditional crafts are passed down.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tổng hợp và kiểm tra phát âm các từ khóa.', en: 'Listen to the 3 review lines and check keyword stress.' },
        { vi: 'Thu âm 3 câu kết nối du lịch xanh + ẩm thực + lễ hội.', en: 'Record 3 sentences linking eco-travel, food, and festivals.' },
      ],
      voicePromptEn: 'Sustainable travel in shoulder season lets you enjoy savory local cuisine and vibrant cultural heritage.',
      voicePromptVi: 'Du lịch bền vững vào mùa giao mùa giúp bạn thưởng thức ẩm thực đậm đà và di sản văn hóa rực rỡ.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Giao tiếp đa văn hóa & Đô thị vs Nông thôn!', en: 'Day 2: Cross-cultural skills & City vs. Country review!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint14-communication-and-lifestyle',
      title: { vi: 'Ôn tập 2: Giao tiếp đa văn hóa & Lối sống', en: 'Review 2: Culture & Living Styles' },
      subtitle: { vi: 'Tổng hợp Tuần 150–151', en: 'Consolidate Weeks 150–151' },
      goal: {
        vi: 'Nghe hiểu và phân biệt phong cách giao tiếp trực tiếp/gián tiếp cũng như ưu nhược điểm đô thị/nông thôn.',
        en: 'Review direct vs. indirect communication and urban vs. rural trade-offs.',
      },
      intro: {
        vi: 'Cùng nghe lại một đoạn hội thoại tổng hợp giữa hai người bạn bàn về việc chuyển đến một thành phố mới ở nước ngoài.',
        en: 'Listen to two friends discussing moving to a new city abroad and adapting to its culture.',
      },
      vocab: [
        { en: 'settle in', ipa: '/ˈset̬.əl ɪn/', vi: 'ổn định, làm quen với nơi mới', example: 'Friendly neighbors helped me settle in quickly.', exampleVi: 'Hàng xóm thân thiện giúp tôi nhanh chóng quen với nơi ở mới.' },
      ],
      patterns: [
        {
          en: 'On the one hand, [adaptation takes patience]; on the other hand, [staying open-minded builds mutual respect].',
          vi: 'Một mặt, [việc thích nghi cần kiên nhẫn]; mặt khác, [cởi mở giúp xây dựng sự tôn trọng lẫn nhau].',
        },
      ],
      pronunciation: [
        {
          sound: 'misunderstanding · amenities',
          ipa: '/ˌmɪs.ʌn.dɚˈstæn.dɪŋ · əˈmen.ə.t̬iz/',
          tip: { vi: 'Nhấn STÆN và MEN rõ ràng.', en: 'Stress STAN and MEN cleanly.' },
          example: 'misunderstanding · amenities · open-minded',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How are you settling in after moving to the suburbs?' },
        { speaker: 'B', text: 'Great! It is tranquil and affordable, yet still close to city amenities—truly the best of both worlds.' },
        { speaker: 'A', text: 'And how is your new international team?' },
        { speaker: 'B', text: 'Awesome. At first their direct feedback felt blunt, but clarifying expectations prevented misunderstandings.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi ôn tập.', en: 'Listen and answer the 3 review questions.' },
        { vi: 'Nói 2 câu về môi trường sống và làm việc lý tưởng của bạn.', en: 'Describe your ideal living and working environment in 2 sentences.' },
      ],
      voicePromptEn: 'Staying open-minded prevents misunderstandings, and living in green suburbs offers the best of both worlds.',
      voicePromptVi: 'Giữ tâm thế cởi mở giúp tránh hiểu lầm, và sống ở ngoại ô xanh mang lại lợi thế của cả hai phía.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Thành phố xanh, Khí hậu & Tình nguyện!', en: 'Day 3: Green cities, climate & volunteering review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w156d2-q1',
            question: { vi: 'Người B thấy cuộc sống ở ngoại ô thế nào?', en: 'How does Speaker B find suburban life?' },
            options: ['Noisy and expensive', 'Tranquil, affordable, and close to amenities', 'Too isolated'],
            correctIndex: 1,
            explanation: { vi: 'Yên bình, hợp túi tiền và vẫn gần tiện ích thành phố.', en: 'Tranquil, affordable, and close to city amenities.' },
          },
          {
            id: 'w156d2-q2',
            question: { vi: 'Ban đầu người B cảm thấy thế nào về góp ý thẳng thắn của nhóm?', en: 'How did the team’s direct feedback feel at first?' },
            options: ['A bit blunt', 'Too slow', 'Confusingly indirect'],
            correctIndex: 0,
            explanation: { vi: 'Ban đầu hơi thấy thẳng/cộc (a bit blunt).', en: 'A bit blunt.' },
          },
          {
            id: 'w156d2-q3',
            question: { vi: 'Điều gì giúp tránh hiểu lầm trong nhóm?', en: 'What prevented misunderstandings?' },
            options: ['Staying silent', 'Clarifying expectations', 'Working alone'],
            correctIndex: 1,
            explanation: { vi: 'Làm rõ kỳ vọng (clarifying expectations).', en: 'Clarifying expectations.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint14-civic-action-review',
      title: { vi: 'Ôn tập 3: Đô thị xanh, Khí hậu & Cộng đồng', en: 'Review 3: Green Cities & Civic Action' },
      subtitle: { vi: 'Tổng hợp Tuần 152–154', en: 'Consolidate Weeks 152–154' },
      goal: {
        vi: 'Nghe hiểu mối liên kết giữa giao thông xanh, hành động khí hậu và hoạt động tình nguyện.',
        en: 'Review how green transit, climate initiatives, and volunteering connect.',
      },
      intro: {
        vi: 'Hôm nay chúng ta tổng hợp Tuần 152–154: từ làn xe đạp và phố đi bộ đến các dự án tình nguyện tạo tác động xã hội.',
        en: 'Today we connect Weeks 152–154: green transit, grassroots climate action, and rewarding volunteer work.',
      },
      vocab: [
        { en: 'civic pride', ipa: '/ˈsɪv.ɪk praɪd/', vi: 'niềm tự hào công dân / trách nhiệm với cộng đồng', example: 'Clean parks and reliable transit build civic pride.', exampleVi: 'Công viên sạch và giao thông ổn định tạo niềm tự hào cộng đồng.' },
      ],
      patterns: [
        {
          en: 'Combining [reliable green transit] with [grassroots volunteering] creates [lasting social impact].',
          vi: 'Kết hợp [giao thông xanh ổn định] với [tình nguyện cộng đồng] tạo ra [tác động xã hội bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'infrastructure · transparent · collective',
          ipa: '/ˈɪn.frəˌstrʌk.tʃɚ · trænsˈper.ənt · kəˈlek.tɪv/',
          tip: { vi: 'Đọc rõ trọng âm từng từ.', en: 'Keep stress sharp on IN, PAIR, and LEC.' },
          example: 'infrastructure · transparent · collective',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our city just opened two protected bike lanes and a weekend pedestrian-only street!' },
        { speaker: 'B', text: 'That is awesome—it will cut congestion and lower emissions.' },
        { speaker: 'A', text: 'Plus, our non-profit is hosting a park cleanup and repair café fundraiser this Sunday.' },
        { speaker: 'B', text: 'Count me in! I can commit to two hours to pitch in and give back.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi ôn tập.', en: 'Listen and answer the 3 review questions.' },
        { vi: 'Nói 1 câu kết nối giao thông xanh và đóng góp cộng đồng.', en: 'Connect green transit and community action in 1 sentence.' },
      ],
      voicePromptEn: 'Protected bike lanes cut emissions, while grassroots cleanups and volunteering create real social impact.',
      voicePromptVi: 'Làn xe đạp an toàn giúp giảm khí thải, còn dọn dẹp cộng đồng và tình nguyện tạo tác động xã hội thực tế.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Tác phẩm truyền cảm hứng & Tư duy phản biện B1!', en: 'Day 4: Stories & critical thinking review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w156d3-q1',
            question: { vi: 'Thành phố vừa mở thêm công trình giao thông xanh nào?', en: 'What green transit features just opened?' },
            options: ['A new highway', 'Two protected bike lanes and a pedestrian-only street', 'A private airport'],
            correctIndex: 1,
            explanation: { vi: 'Hai làn xe đạp an toàn và một phố đi bộ cuối tuần.', en: 'Two protected bike lanes and a pedestrian-only street.' },
          },
          {
            id: 'w156d3-q2',
            question: { vi: 'Tổ chức phi lợi nhuận sẽ làm gì vào Chủ Nhật?', en: 'What is the non-profit hosting on Sunday?' },
            options: ['A park cleanup and repair café fundraiser', 'A car show', 'A film festival'],
            correctIndex: 0,
            explanation: { vi: 'Dọn công viên và gây quỹ kết hợp repair café.', en: 'A park cleanup and repair café fundraiser.' },
          },
          {
            id: 'w156d3-q3',
            question: { vi: 'Người B cam kết tham gia bao lâu?', en: 'How long can Speaker B commit?' },
            options: ['Two hours', 'All weekend', 'Ten minutes'],
            correctIndex: 0,
            explanation: { vi: 'Cam kết 2 tiếng để chung tay đóng góp.', en: 'Two hours.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint14-stories-and-synthesis',
      title: { vi: 'Ôn tập 4: Sách, Phim & Kết nối toàn Mô-đun', en: 'Review 4: Stories & Module Synthesis' },
      subtitle: { vi: 'Tổng hợp Tuần 155 & Kỹ năng lập luận B1', en: 'Review Week 155 & B1 synthesis' },
      goal: {
        vi: 'Nghe hiểu cách một tác phẩm nghệ thuật kết nối nhiều chủ đề lớn như văn hóa, môi trường và sự đồng cảm.',
        en: 'See how a book or film ties together culture, environment, and empathy.',
      },
      intro: {
        vi: 'Một câu trả lời B1 xuất sắc biết nối nhiều chủ đề lại với nhau: ví dụ một bộ phim tài liệu vừa có hình ảnh đẹp, vừa nâng cao nhận thức môi trường.',
        en: 'Strong B1 speaking connects themes naturally—like a documentary with stunning cinematography that also sparks climate action.',
      },
      vocab: [
        { en: 'tie together', ipa: '/taɪ təˈɡeð.ɚ/', vi: 'kết nối lại với nhau', example: 'The final chapter ties all the themes together.', exampleVi: 'Chương cuối kết nối toàn bộ các chủ đề lại với nhau.' },
      ],
      patterns: [
        {
          en: 'Not only was [the cinematography] impressive, but [the theme] also inspired me to [take action].',
          vi: 'Không chỉ [hình ảnh quay phim] ấn tượng, [chủ đề] còn truyền cảm hứng để tôi [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'protagonist · resonate · perspective',
          ipa: '/prəˈtæɡ.ə.nɪst · ˈrez.ə.neɪt · pɚˈspek.tɪv/',
          tip: { vi: 'Đọc chắc nhịp và nhấn đúng trọng âm.', en: 'Keep steady rhythm and clear stress.' },
          example: 'protagonist · resonate · perspective',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Which film or book from our club discussions stayed with you longest?' },
        { speaker: 'B', text: 'Definitely the coastal documentary—the protagonist felt so relatable, and the cinematography was gorgeous.' },
        { speaker: 'A', text: 'Did it change any of your habits?' },
        { speaker: 'B', text: 'Yes! It shifted my perspective on single-use plastic and inspired me to join local beach cleanups.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 câu kết nối sách/phim với một hành động xanh hoặc xã hội.', en: 'Link a book/film to a green or social action in 1 sentence.' },
      ],
      voicePromptEn: 'Not only was the documentary visually stunning, but it also shifted my perspective on single-use plastic.',
      voicePromptVi: 'Bộ phim tài liệu không chỉ đẹp mãn nhãn mà còn thay đổi góc nhìn của tôi về nhựa dùng một lần.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng kết 60–90 giây về "Thế giới quanh tôi"!', en: 'Day 5: Capstone 60-second B1 reflection!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Choose the right answer.' },
        items: [
          {
            id: 'w156d4-q1',
            question: { vi: 'Tác phẩm nào đọng lại lâu nhất với người B?', en: 'Which work stayed longest with Speaker B?' },
            options: ['A fantasy novel', 'The coastal documentary', 'A comedy series'],
            correctIndex: 1,
            explanation: { vi: 'Bộ phim tài liệu về vùng biển.', en: 'The coastal documentary.' },
          },
          {
            id: 'w156d4-q2',
            question: { vi: 'Người B khen hai điểm nào của bộ phim?', en: 'What two things did Speaker B praise?' },
            options: ['Relatable protagonist and gorgeous cinematography', 'Short length and loud music', 'Fast cars'],
            correctIndex: 0,
            explanation: { vi: 'Nhân vật gần gũi và hình ảnh quay tuyệt đẹp.', en: 'Relatable protagonist and gorgeous cinematography.' },
          },
          {
            id: 'w156d4-q3',
            question: { vi: 'Bộ phim đã truyền cảm hứng cho người B làm gì?', en: 'What did it inspire Speaker B to do?' },
            options: ['Join local beach cleanups', 'Buy a yacht', 'Move to the mountains'],
            correctIndex: 0,
            explanation: { vi: 'Tham gia các buổi dọn rác bãi biển địa phương.', en: 'Join local beach cleanups.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint14-capstone-monologue',
      title: { vi: 'Bài nói tổng kết: Góc nhìn Công dân Toàn cầu (60s)', en: 'Capstone Talk: Global & Local Citizen (60s)' },
      subtitle: { vi: 'Tổng hợp từ vựng & cấu trúc B1 Mô-đun 7', en: 'Module 7 B1 synthesis talk' },
      goal: {
        vi: 'Trình bày bài nói 60 giây tự tin kết hợp ít nhất 3 chủ đề của Mô-đun 7.',
        en: 'Deliver a confident 60-second talk weaving at least 3 Module 7 themes.',
      },
      intro: {
        vi: 'Đây là bài nói tổng kết của Mô-đun 7! Hãy chọn 3 điểm bạn tâm đắc nhất—du lịch xanh, văn hóa đa dạng, thành phố tương lai hoặc tình nguyện—và nói liền mạch.',
        en: 'Your Module 7 capstone! Weave together three favorite themes—eco-travel, cultural openness, green cities, or volunteering.',
      },
      vocab: [
        { en: 'global citizen', ipa: '/ˈɡloʊ.bəl ˈsɪt̬.ə.zən/', vi: 'công dân toàn cầu', example: 'Being a global citizen starts with local respect.', exampleVi: 'Làm công dân toàn cầu bắt đầu từ sự tôn trọng tại địa phương.' },
      ],
      patterns: [
        { en: 'Looking back across these topics, being a [global citizen] means [staying open-minded and pitching in locally].', vi: 'Nhìn lại các chủ đề này, làm [công dân toàn cầu] nghĩa là [cởi mở và chung tay tại địa phương].' },
      ],
      pronunciation: [
        {
          sound: 'global citizen · sustainable',
          ipa: '/ˈɡloʊ.bəl ˈsɪt̬.ə.zən · səˈsteɪ.nə.bəl/',
          tip: { vi: 'Giữ nhịp nói đĩnh đạc, ngắt nghỉ rõ sau từng mệnh đề.', en: 'Keep a calm, steady pace with clear pauses.' },
          example: 'global citizen · sustainable · mutual respect',
        },
      ],
      audioLines: [
        'Over the past nine weeks, I have realized how deeply travel, culture, and community connect.',
        'When we travel sustainably and taste local cuisine, we learn to appreciate different traditions.',
        'In daily life and work, staying open-minded helps us bridge cultural gaps with mutual respect.',
        'At home, choosing green transport and pitching in at local cleanups creates a real ripple effect.',
        'Being a thoughtful global citizen always begins with small, consistent action in our own neighborhood.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói tổng kết mẫu 2 lần.', en: 'Listen to the capstone talk twice.' },
        { vi: 'Tự thu âm bài nói 60 giây tổng kết điều bạn tâm đắc nhất ở Mô-đun 7.', en: 'Record your 60-second Module 7 capstone talk.' },
      ],
      voicePromptEn: 'Being a thoughtful global citizen begins with staying open-minded and pitching in locally.',
      voicePromptVi: 'Làm một công dân toàn cầu sâu sắc bắt đầu từ việc giữ tâm thế cởi mở và chung tay tại địa phương.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng ôn toàn Mô-đun 7!', en: 'Day 6: Module 7 Mega Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week156-speed-drill',
      title: { vi: 'Phản xạ tổng hợp: Checkpoint 14 Speed Drill', en: 'Speed Drill: Module 7 Mega Review' },
      subtitle: { vi: '5 câu hỏi bất kỳ từ Tuần 147–155 trong 4–5 giây', en: '5 rapid-fire B1 prompts across Weeks 147–155' },
      goal: {
        vi: 'Phản xạ linh hoạt qua mọi chủ đề của Mô-đun 7 không ngập ngừng.',
        en: 'Switch topics smoothly across all Module 7 themes under time pressure.',
      },
      intro: {
        vi: 'Thử thách tổng hợp! Mỗi câu hỏi đến từ một tuần khác nhau trong Mô-đun 7—hãy bật phản xạ ngay lập tức!',
        en: 'Mega review challenge! Each prompt jumps to a different week in Module 7—stay sharp!',
      },
      vocab: [
        { en: 'mindset shift', ipa: '/ˈmaɪnd.set ʃɪft/', vi: 'sự thay đổi tư duy', example: 'Every new topic brings a positive mindset shift.', exampleVi: 'Mỗi chủ đề mới mang lại một sự thay đổi tư duy tích cực.' },
      ],
      patterns: [
        { en: 'In my view, [X] matters because...', vi: 'Theo góc nhìn của tôi, [X] quan trọng vì...' },
      ],
      pronunciation: [
        {
          sound: 'sustainable · savory · contemporary',
          ipa: '/səˈsteɪ.nə.bəl · ˈseɪ.vɚ.i · kənˈtem.pə.rer.i/',
          tip: { vi: 'Kiểm tra trọng âm chuẩn ở cả 3 từ.', en: 'Keep word stress accurate across all three.' },
          example: 'sustainable · savory · contemporary',
        },
      ],
      audioLines: ['Ready for Module 7 rapid-fire? Switch topics cleanly and speak with confidence!'],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng hợp đúng thời gian.', en: 'Complete all 5 mega review prompts on time.' },
      ],
      voicePromptEn: 'From sustainable travel to grassroots volunteering, small choices create a lasting ripple effect.',
      voicePromptVi: 'Từ du lịch bền vững đến tình nguyện cộng đồng, những lựa chọn nhỏ tạo hiệu ứng lan tỏa bền lâu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phỏng vấn B1 tổng hợp cùng host podcast quốc tế!', en: 'Day 7: Capstone B1 podcast interview!' },
      speedDrill: [
        {
          id: 'w156-sd1',
          questionEn: 'How can you make your next trip more sustainable?',
          questionVi: 'Bạn có thể làm chuyến đi tới bền vững hơn bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I can travel in shoulder season, take trains, and stay at locally owned homestays.',
          hintVi: 'Tuần 147: shoulder season, locally owned.',
        },
        {
          id: 'w156-sd2',
          questionEn: 'Describe your favorite street food without saying "delicious."',
          questionVi: 'Mô tả món ăn đường phố bạn thích mà không dùng "delicious".',
          responseSeconds: 5,
          modelAnswerEn: 'It is crispy on the outside, savory inside, with a tangy herb sauce.',
          hintVi: 'Tuần 148: crispy, savory, tangy.',
        },
        {
          id: 'w156-sd3',
          questionEn: 'How do you avoid misunderstandings with international teammates?',
          questionVi: 'Làm sao tránh hiểu lầm với đồng nghiệp quốc tế?',
          responseSeconds: 5,
          modelAnswerEn: 'I stay open-minded and ask polite questions to clarify expectations.',
          hintVi: 'Tuần 150: open-minded, clarify.',
        },
        {
          id: 'w156-sd4',
          questionEn: 'What makes a future city greener and more livable?',
          questionVi: 'Điều gì làm thành phố tương lai xanh và đáng sống hơn?',
          responseSeconds: 5,
          modelAnswerEn: 'Protected bike lanes, walkable streets, and reliable electric transit.',
          hintVi: 'Tuần 152: bike lanes, walkable, reliable.',
        },
        {
          id: 'w156-sd5',
          questionEn: 'Why should people pitch in for grassroots community projects?',
          questionVi: 'Tại sao mọi người nên chung tay vào các dự án cộng đồng?',
          responseSeconds: 5,
          modelAnswerEn: 'Because volunteering builds empathy and creates a positive ripple effect.',
          hintVi: 'Tuần 153–154: empathy, ripple effect.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week156-roleplay',
      title: { vi: 'Nhập vai Checkpoint 14: Khách mời Podcast B1', en: 'Role-Play: Global Living Podcast Guest' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng host podcast Marcus', en: '8-turn capstone interview with Marcus' },
      goal: {
        vi: 'Trả lời phỏng vấn podcast tự nhiên, kết nối du lịch, ẩm thực, văn hóa, đô thị xanh và tác phẩm truyền cảm hứng.',
        en: 'Complete a capstone podcast interview weaving Module 7 themes naturally.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi hết Mô-đun 7! Hôm nay bạn là khách mời đặc biệt trên podcast "Global Living" cùng host Marcus.',
        en: 'Congratulations on reaching the end of Module 7! Today you are the featured guest on Marcus’s "Global Living" podcast.',
      },
      vocab: [
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'điều đọng lại, bài học rút ra', example: 'My biggest takeaway is to stay curious.', exampleVi: 'Bài học lớn nhất của tôi là luôn giữ sự tò mò học hỏi.' },
      ],
      patterns: [
        { en: 'My biggest takeaway is that [small local choices] connect to [a healthier, kinder world].', vi: 'Điều đọng lại lớn nhất với tôi là [những lựa chọn nhỏ tại địa phương] kết nối tới [một thế giới xanh và nhân ái hơn].' },
      ],
      pronunciation: [
        {
          sound: 'hospitality · infrastructure · perspective',
          ipa: '/ˌhɑː.spɪˈtæl.ə.ti · ˈɪn.frəˌstrʌk.tʃɚ · pɚˈspek.tɪv/',
          tip: { vi: 'Nói trôi chảy, nhấn trọng âm tự tin như khách mời thật!', en: 'Speak smoothly with confident B1 stress!' },
          example: 'hospitality · infrastructure · perspective',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to Global Living! You travel sustainably and volunteer locally—how do those connect?' },
        { speaker: 'B', text: 'Both are about mutual respect—supporting local artisans abroad and pitching in at home.' },
        { speaker: 'A', text: 'And what kind of city do you hope to live in ten years from now?' },
        { speaker: 'B', text: 'A walkable city with green space, reliable transit, and vibrant cultural heritage!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt phỏng vấn cùng Marcus và tự đánh giá Checkpoint 14.', en: 'Complete the 8-turn interview with Marcus and self-rate.' },
      ],
      voicePromptEn: 'My biggest takeaway is that sustainable travel, open-minded communication, and local volunteering all build mutual respect.',
      voicePromptVi: 'Điều đọng lại lớn nhất với tôi là du lịch bền vững, giao tiếp cởi mở và tình nguyện địa phương đều xây dựng sự tôn trọng lẫn nhau.',
      nextDayTeaser: { vi: 'Hoàn thành Mô-đun 7! Sẵn sàng bước vào Mô-đun 8 (Tuần 157+)!', en: 'Module 7 complete! Ready for Module 8!' },
      rolePlay: {
        scenario: { vi: 'Trả lời phỏng vấn khách mời trên podcast Global Living cùng Marcus.', en: 'Featured guest interview on the Global Living podcast with Marcus.' },
        partnerName: 'Marcus',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Welcome to Global Living! First off, how do you experience a new place authentically when you travel?', vi: 'Chào mừng bạn đến với Global Living! Đầu tiên, bạn làm thế nào để trải nghiệm một vùng đất mới thật chân thực?' },
          { speaker: 'learner', en: 'I travel during shoulder season, stay at locally owned homestays, and taste savory street food with locals.', vi: 'Mình đi vào mùa giao mùa, ở homestay địa phương và thưởng thức ẩm thực đường phố đậm đà cùng người bản xứ.', hint: { vi: 'Kết hợp Tuần 147–148: shoulder season, homestay, savory.', en: 'Blend Weeks 147–148.' } },
          { speaker: 'partner', en: 'Love that! And when working or chatting across cultures, what helps prevent misunderstandings?', vi: 'Tuyệt quá! Còn khi làm việc hay trò chuyện đa văn hóa, điều gì giúp tránh hiểu lầm?' },
          { speaker: 'learner', en: 'Staying open-minded and asking polite questions to clarify expectations builds real mutual respect.', vi: 'Giữ tâm thế cởi mở và hỏi lại lịch sự để làm rõ kỳ vọng giúp xây dựng sự tôn trọng lẫn nhau.', hint: { vi: 'Ôn Tuần 150: open-minded, clarify, mutual respect.', en: 'Use Week 150 phrases.' } },
          { speaker: 'partner', en: 'Great advice. Shifting to cities—what would make your neighborhood greener and happier?', vi: 'Lời khuyên hay quá. Chuyển sang chủ đề đô thị—điều gì sẽ làm khu phố của bạn xanh và hạnh phúc hơn?' },
          { speaker: 'learner', en: 'Protected bike lanes, walkable streets with green space, and reliable electric buses to ease congestion.', vi: 'Làn xe đạp an toàn, đường phố dễ đi bộ nhiều cây xanh và xe buýt điện ổn định để giảm ùn tắc.', hint: { vi: 'Ôn Tuần 151–152: bike lanes, walkable, reliable.', en: 'Use Weeks 151–152 terms.' } },
          { speaker: 'partner', en: 'Finally, what book, film, or community project inspired you most this year?', vi: 'Cuối cùng, cuốn sách, bộ phim hay dự án cộng đồng nào truyền cảm hứng cho bạn nhất năm nay?' },
          { speaker: 'learner', en: 'A climate documentary shifted my perspective and inspired me to pitch in at a grassroots cleanup—it is so rewarding!', vi: 'Một bộ phim tài liệu khí hậu đã thay đổi góc nhìn của mình và thôi thúc mình góp sức dọn dẹp cộng đồng—thật sự rất ý nghĩa!', hint: { vi: 'Kết hợp Tuần 153–155: shifted my perspective, pitch in, grassroots, rewarding.', en: 'Weave Weeks 153–155 together.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w156-c1', label: { vi: 'Vận dụng tổng hợp từ vựng Tuần 147–155', en: 'Cross-module B1 vocabulary range' }, description: { vi: 'Kết nối mượt du lịch, ẩm thực, giao tiếp, đô thị xanh, cộng đồng.', en: 'Wove terms from all Module 7 themes naturally.' }, maxPoints: 5 },
        { id: 'w156-c2', label: { vi: 'Trả lời phỏng vấn mạch lạc, có quan điểm rõ', en: 'Coherent, thoughtful interview answers' }, description: { vi: 'Đưa ra ví dụ và lý do thuyết phục ở mỗi lượt.', en: 'Gave clear reasons and examples in every turn.' }, maxPoints: 5 },
        { id: 'w156-c3', label: { vi: 'Phát âm chuẩn xác, ngữ điệu tự tin B1', en: 'Confident B1 pronunciation and pacing' }, description: { vi: 'Đọc rõ trọng âm các từ dài và nối âm tự nhiên.', en: 'Clear word stress and natural conversational flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_152_TO_156: LessonDay[] = [
  ...WEEK_152,
  ...WEEK_153,
  ...WEEK_154,
  ...WEEK_155,
  ...WEEK_156,
];
