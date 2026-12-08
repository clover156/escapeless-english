import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_237 = buildWeekLessons({
  weekNumber: 237,
  level: 'Level B1→B2',
  weekTitleVi: 'Đô thị hóa & Thách thức nhà ở',
  weekTitleEn: 'Urbanization & Housing Challenges',
  days: [
    {
      dayNumber: 1,
      slug: 'urbanization-housing-affordability',
      title: { vi: 'Đô thị hóa & Khủng hoảng khả năng chi trả nhà ở', en: 'Urbanization & the Housing Affordability Crunch' },
      subtitle: { vi: 'urban sprawl, affordability, gentrification, infrastructure, density', en: 'Analyze why rapid city growth strains housing supply' },
      goal: {
        vi: 'Phân tích nguyên nhân và hệ quả của quá trình đô thị hóa nhanh đối với giá nhà và hạ tầng ở trình độ B2.',
        en: 'Analyze causes and consequences of rapid urbanization on housing prices and infrastructure at B2 level.',
      },
      intro: {
        vi: 'Bước vào Module 7 (Society, Media & Ethics), Tuần 237 mở đầu bằng bài toán lớn của các siêu đô thị: làm sao cân bằng giữa tăng trưởng dân số, hạ tầng và quyền tiếp cận nhà ở giá hợp lý.',
        en: 'Welcome to Module 7 (Society, Media & Ethics)! Week 237 opens with a defining urban dilemma: balancing population growth, infrastructure, and affordable housing.',
      },
      vocab: [
        { en: 'urban sprawl', ipa: '/ˈɝː.bən sprɑːl/', vi: 'sự mở rộng đô thị dàn trải thiếu quy hoạch', example: 'Unchecked urban sprawl has forced commuters to travel two hours each way.', exampleVi: 'Sự mở rộng đô thị thiếu kiểm soát đã buộc người đi làm phải di chuyển hai tiếng mỗi chiều.' },
        { en: 'affordability', ipa: '/əˌfɔːr.dəˈbɪl.ə.t̬i/', vi: 'khả năng chi trả', example: 'Housing affordability has become a top concern for young professionals.', exampleVi: 'Khả năng chi trả nhà ở đã trở thành mối lo hàng đầu của người trẻ đi làm.' },
        { en: 'gentrification', ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən/', vi: 'quá trình đô thị hóa làm tăng giá và thay đổi cư dân khu vực', example: 'Gentrification brought new cafés, yet displaced long-term residents.', exampleVi: 'Quá trình tái thiết khu phố mang lại quán xá mới nhưng lại đẩy cư dân lâu năm rời đi.' },
        { en: 'infrastructure', ipa: '/ˈɪn.frə.strʌk.tʃɚ/', vi: 'cơ sở hạ tầng', example: 'Public infrastructure rarely expands as quickly as private apartment blocks.', exampleVi: 'Hạ tầng công cộng hiếm khi mở rộng nhanh bằng các tòa chung cư tư nhân.' },
        { en: 'high-density', ipa: '/ˌhaɪˈden.sə.t̬i/', vi: 'mật độ cao', example: 'High-density housing near transit hubs can reduce car dependency.', exampleVi: 'Nhà ở mật độ cao gần trạm giao thông công cộng có thể giảm sự phụ thuộc vào ô tô.' },
        { en: 'zoning laws', ipa: '/ˈzoʊ.nɪŋ lɑːz/', vi: 'quy định phân vùng quy hoạch', example: 'Outdated zoning laws often restrict the construction of multi-family homes.', exampleVi: 'Quy định phân vùng lỗi thời thường hạn chế việc xây dựng nhà ở đa hộ gia đình.' },
      ],
      patterns: [
        {
          en: 'Not only does [rapid urbanization] strain [public infrastructure], but it also drives up [living costs].',
          vi: '[Đô thị hóa nhanh] không chỉ gây áp lực lên [hạ tầng công cộng] mà còn đẩy [chi phí sinh hoạt] tăng cao.',
          note: { vi: 'Đảo ngữ với "Not only + trợ động từ + S + V" tạo lập luận B2 sắc bén.', en: 'Inversion after "Not only" adds formal B2 emphasis.' },
        },
        {
          en: 'Unless [zoning laws] are updated, [affordability] will continue to worsen.',
          vi: 'Trừ phi [quy định phân vùng] được cập nhật, [khả năng chi trả] sẽ tiếp tục xấu đi.',
        },
        {
          en: 'While [gentrification] revitalizes neglected areas, it often comes at the expense of [low-income tenants].',
          vi: 'Dù [tái thiết khu phố] làm hồi sinh các khu vực xuống cấp, nó thường gây thiệt thòi cho [người thuê thu nhập thấp].',
        },
      ],
      pronunciation: [
        {
          sound: 'infrastructure /ˈɪn.frə.strʌk.tʃɚ/',
          ipa: '/ˈɪn.frə.strʌk.tʃɚ/',
          tip: { vi: 'Nhấn âm đầu IN, âm đuôi -ture đọc /tʃɚ/ (trờ), không đọc "tu-rơ".', en: 'Stress IN; pronounce -ture as /tʃɚ/.' },
          example: 'infrastructure · gentrification · affordability',
        },
        {
          sound: 'gentrification /ˌdʒen.trə.fəˈkeɪ.ʃən/',
          ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn chính vào âm -CA-: jen-trờ-fờ-KAY-shần.', en: 'Primary stress falls on -CA-: jen-truh-fuh-KAY-shun.' },
          example: 'gentrification · urban sprawl',
        },
      ],
      audioLines: [
        'Over the past two decades, rapid urbanization has reshaped both skylines and daily commutes.',
        'Not only does unchecked urban sprawl strain public infrastructure, but it also widens social inequality.',
        'In many historic districts, gentrification brings investment while pricing out long-term residents.',
        'Urban planners argue that high-density housing near transit hubs offers a sustainable alternative.',
        'Unless zoning laws evolve to allow mixed-income neighborhoods, housing affordability will remain out of reach.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu phân tích và chú ý cấu trúc đảo ngữ "Not only does...".', en: 'Listen to the 5 analytical lines and note the "Not only does..." inversion.' },
        { vi: 'Thu âm 3 câu nhận định về tình trạng nhà ở và hạ tầng tại thành phố của bạn.', en: 'Record 3 sentences evaluating housing and infrastructure in your city.' },
      ],
      voicePromptEn: 'Not only does rapid urbanization strain public infrastructure, but it also undermines housing affordability.',
      voicePromptVi: 'Đô thị hóa nhanh không chỉ gây áp lực lên hạ tầng công cộng mà còn làm suy giảm khả năng chi trả nhà ở.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận giữa chuyên gia quy hoạch và đại diện cư dân!', en: 'Day 2: Listening to a debate between an urban planner and a resident!' },
    },
    {
      dayNumber: 2,
      slug: 'city-planning-rent-debate',
      title: { vi: 'Thảo luận quy hoạch & Kiểm soát giá thuê', en: 'City Planning & Rent Control Debate' },
      subtitle: { vi: 'rent control, tenant, developer, subsidy, mixed-income', en: 'Evaluate competing solutions to urban housing shortages' },
      goal: {
        vi: 'Nghe hiểu các quan điểm trái chiều về kiểm soát giá thuê và trợ cấp nhà ở.',
        en: 'Understand contrasting arguments on rent control and housing subsidies.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ nghe cuộc trao đổi giữa một nhà quy hoạch đô thị và một đại diện cộng đồng về việc liệu trần giá thuê có thực sự giải quyết được khủng hoảng nhà ở hay không.',
        en: 'Today you will hear an urban planner and a community advocate debate whether rent caps actually solve housing shortages.',
      },
      vocab: [
        { en: 'rent control', ipa: '/ˈrent kənˌtroʊl/', vi: 'chính sách kiểm soát trần giá thuê nhà', example: 'Economists remain divided on the long-term effects of rent control.', exampleVi: 'Các nhà kinh tế vẫn chia rẽ về tác động dài hạn của việc kiểm soát giá thuê.' },
        { en: 'tenant', ipa: '/ˈten.ənt/', vi: 'người thuê nhà', example: 'Stronger legal protections help tenants avoid sudden evictions.', exampleVi: 'Bảo vệ pháp lý chặt chẽ hơn giúp người thuê tránh bị đuổi nhà đột ngột.' },
        { en: 'developer', ipa: '/dɪˈvel.ə.pɚ/', vi: 'chủ đầu tư bất động sản', example: 'Developers often prefer luxury units because profit margins are higher.', exampleVi: 'Các chủ đầu tư thường thích xây căn hộ cao cấp vì biên lợi nhuận cao hơn.' },
        { en: 'subsidy', ipa: '/ˈsʌb.sə.di/', vi: 'khoản trợ cấp của nhà nước', example: 'Targeted housing subsidies can assist families without freezing new construction.', exampleVi: 'Trợ cấp nhà ở có mục tiêu có thể hỗ trợ các gia đình mà không làm đóng băng xây dựng mới.' },
        { en: 'mixed-income', ipa: '/ˌmɪkst ˈɪn.kʌm/', vi: 'đa dạng mức thu nhập', example: 'Mixed-income developments prevent neighborhoods from becoming segregated.', exampleVi: 'Các khu nhà ở đa dạng thu nhập giúp khu phố không bị phân tầng tách biệt.' },
      ],
      patterns: [
        {
          en: 'From a [short-term] perspective, [rent control] protects [tenants], whereas in the long run it may discourage [new supply].',
          vi: 'Ở góc độ [ngắn hạn], [kiểm soát giá thuê] bảo vệ [người thuê], nhưng về lâu dài có thể làm nản lòng [nguồn cung mới].',
          note: { vi: '"Whereas" dùng để đối chiếu hai vế cân bằng rất chuẩn B2.', en: '"Whereas" cleanly contrasts two balanced clauses.' },
        },
        {
          en: 'A more viable approach would be to combine [subsidies] with [incentives for developers].',
          vi: 'Một hướng tiếp cận khả thi hơn là kết hợp [trợ cấp] với [ưu đãi cho chủ đầu tư].',
        },
      ],
      pronunciation: [
        {
          sound: 'subsidy /ˈsʌb.sə.di/',
          ipa: '/ˈsʌb.sə.di/',
          tip: { vi: 'Nhấn âm đầu SUB: SẮB-sờ-đi, không đọc thành "sub-SAI-đi".', en: 'Stress SUB: SUB-suh-dee.' },
          example: 'subsidy · tenant · developer',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'If cities want to stop displacement, strict rent control seems like the fastest tool available.' },
        { speaker: 'B', text: 'In the short term, it certainly shields current tenants from steep hikes, whereas over time some developers may hesitate to build.' },
        { speaker: 'A', text: 'That is a fair concern, though waiting years for market supply does not help families facing eviction this month.' },
        { speaker: 'B', text: 'True. That is why many planners favor pairing targeted subsidies with faster permits for mixed-income housing.' },
        { speaker: 'A', text: 'So the goal is protecting vulnerable renters while still expanding overall supply?' },
        { speaker: 'B', text: 'Exactly—balancing immediate relief with long-term construction.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tranh luận chính sách và hoàn thành quiz 3 câu.', en: 'Listen to the policy dialogue and complete the 3-question quiz.' },
        { vi: 'Tóm tắt lại ưu và nhược điểm của kiểm soát giá thuê bằng 2 câu.', en: 'Summarize one pro and one con of rent control in 2 sentences.' },
      ],
      voicePromptEn: 'While rent control protects tenants immediately, pairing subsidies with mixed-income supply is more sustainable.',
      voicePromptVi: 'Dù kiểm soát giá thuê bảo vệ người thuê ngay lập tức, việc kết hợp trợ cấp với nguồn cung đa thu nhập sẽ bền vững hơn.',
      nextDayTeaser: { vi: 'Ngày 3: Thành phố 15 phút & Giao thông bền vững!', en: 'Day 3: The 15-minute city & sustainable transit!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w237d2-q1',
            question: { vi: 'Người B lo ngại điều gì về kiểm soát giá thuê trong dài hạn?', en: 'What is Speaker B’s long-term concern about rent control?' },
            options: ['It raises taxes on tenants', 'Developers may hesitate to build new housing', 'Public transit becomes overcrowded'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói về lâu dài một số chủ đầu tư có thể ngần ngại xây dựng thêm.', en: 'Speaker B notes developers may hesitate to build over time.' },
          },
          {
            id: 'w237d2-q2',
            question: { vi: 'Người A phản biện điểm gì?', en: 'What counterpoint does Speaker A make?' },
            options: ['Waiting for new supply does not help families facing eviction now', 'Subsidies are always too expensive', 'Developers prefer small apartments'],
            correctIndex: 0,
            explanation: { vi: 'Người A nhấn mạnh chờ nguồn cung mất nhiều năm không cứu được các gia đình sắp bị đuổi nhà.', en: 'Speaker A says waiting years for supply does not help families facing eviction this month.' },
          },
          {
            id: 'w237d2-q3',
            question: { vi: 'Giải pháp kết hợp mà hai người đồng thuận là gì?', en: 'What combined approach do they agree on?' },
            options: ['Banning luxury apartments', 'Targeted subsidies plus faster permits for mixed-income housing', 'Moving all offices to suburbs'],
            correctIndex: 1,
            explanation: { vi: 'Họ đồng ý kết hợp trợ cấp có mục tiêu và cấp phép nhanh cho nhà ở đa thu nhập.', en: 'They agree on targeted subsidies and faster permits for mixed-income housing.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'fifteen-minute-city-transit',
      title: { vi: 'Đô thị 15 phút & Giao thông bền vững', en: 'The 15-Minute City & Sustainable Transit' },
      subtitle: { vi: 'commuter, walkable, congestion, green belt, livability', en: 'Explore human-centered urban design and mobility' },
      goal: {
        vi: 'Trình bày mô hình đô thị 15 phút và cách thiết kế đường phố ảnh hưởng đến chất lượng sống.',
        en: 'Explain the 15-minute city concept and how street design shapes livability.',
      },
      intro: {
        vi: 'Nhà ở không tách rời việc đi lại. Hôm nay ta tìm hiểu khái niệm "15-minute city" — nơi trường học, chợ, trạm y tế và công viên đều nằm trong tầm đi bộ hoặc xe đạp.',
        en: 'Housing is inseparable from mobility. Today we explore the 15-minute city, where daily essentials sit within a short walk or bike ride.',
      },
      vocab: [
        { en: 'walkable', ipa: '/ˈwɑː.kə.bəl/', vi: 'thân thiện cho người đi bộ', example: 'Walkable neighborhoods encourage local commerce and daily exercise.', exampleVi: 'Các khu phố thân thiện với người đi bộ thúc đẩy buôn bán địa phương và vận động hằng ngày.' },
        { en: 'congestion', ipa: '/kənˈdʒes.tʃən/', vi: 'sự ùn tắc giao thông', example: 'Congestion pricing has noticeably reduced peak-hour traffic in several capitals.', exampleVi: 'Thu phí ùn tắc đã làm giảm rõ rệt lượng xe giờ cao điểm ở nhiều thủ đô.' },
        { en: 'livability', ipa: '/ˌlɪv.əˈbɪl.ə.t̬i/', vi: 'mức độ đáng sống', example: 'Tree-lined streets and quiet parks dramatically boost a city’s livability.', exampleVi: 'Đường phố nhiều cây xanh và công viên yên tĩnh nâng cao đáng kể mức độ đáng sống.' },
        { en: 'commuter', ipa: '/kəˈmjuː.t̬ɚ/', vi: 'người đi làm hằng ngày từ xa', example: 'Rail expansion gave suburban commuters a reliable alternative to driving.', exampleVi: 'Việc mở rộng đường sắt mang lại cho người đi làm ngoại ô lựa chọn đáng tin cậy thay vì lái xe.' },
        { en: 'green belt', ipa: '/ˈɡriːn belt/', vi: 'vành đai xanh bao quanh đô thị', example: 'Preserving a green belt prevents cities from swallowing nearby farmland.', exampleVi: 'Giữ gìn vành đai xanh ngăn thành phố nuốt chửng đất nông nghiệp lân cận.' },
      ],
      patterns: [
        {
          en: 'Were cities to invest more in [walkable streets], [congestion] would decline significantly.',
          vi: 'Nếu các thành phố đầu tư nhiều hơn vào [đường phố đi bộ], [tình trạng ùn tắc] sẽ giảm đáng kể.',
          note: { vi: 'Đảo ngữ câu điều kiện loại 2 "Were + S + to V" rất trang trọng ở B2.', en: 'Inverted second conditional "Were + S + to V" elevates formal arguments.' },
        },
        {
          en: 'The primary appeal of [the 15-minute model] lies in [putting daily essentials within reach].',
          vi: 'Sức hút chính của [mô hình 15 phút] nằm ở việc [đưa các nhu cầu thiết yếu vào tầm tay].',
        },
      ],
      pronunciation: [
        {
          sound: 'congestion /kənˈdʒes.tʃən/',
          ipa: '/kənˈdʒes.tʃən/',
          tip: { vi: 'Nhấn âm 2 JES: kần-JÉS-chần.', en: 'Stress JES: kuhn-JES-chuhn.' },
          example: 'congestion · livability · commuter',
        },
      ],
      audioLines: [
        'A city’s livability depends as much on how people move as on where they sleep.',
        'When neighborhoods are walkable, residents rely less on private cars for short errands.',
        'Were municipalities to prioritize reliable rail and bike lanes, traffic congestion would drop dramatically.',
        'Equally important is protecting a green belt so urban growth does not erase natural cooling zones.',
        'Ultimately, the 15-minute city aims to return wasted commuting hours back to community life.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo câu điều kiện đảo ngữ "Were municipalities to prioritize...".', en: 'Listen and shadow the inverted conditional "Were municipalities to prioritize...".' },
        { vi: 'Nói 3 câu mô tả một thay đổi giao thông giúp khu bạn sống đáng sống hơn.', en: 'Speak 3 sentences describing one transit change that would improve livability near you.' },
      ],
      voicePromptEn: 'Were cities to invest in walkable streets and reliable rail, congestion would drop and livability would rise.',
      voicePromptVi: 'Nếu các thành phố đầu tư vào đường đi bộ và đường sắt đáng tin cậy, ùn tắc sẽ giảm và mức độ đáng sống sẽ tăng.',
      nextDayTeaser: { vi: 'Ngày 4: Nhà ở xã hội & Bài học từ các đô thị trên thế giới!', en: 'Day 4: Social housing models & global lessons!' },
    },
    {
      dayNumber: 4,
      slug: 'social-housing-global-models',
      title: { vi: 'Nhà ở xã hội & Bài học quốc tế', en: 'Social Housing & Global Policy Lessons' },
      subtitle: { vi: 'public housing, stigma, co-op, long-term lease, equity', en: 'Compare how different cities treat housing as a social right' },
      goal: {
        vi: 'So sánh mô hình nhà ở xã hội và xóa bỏ định kiến về nhà ở công.',
        en: 'Compare social housing models and address stigma around public housing.',
      },
      intro: {
        vi: 'Ở một số thành phố như Vienna hay Singapore, nhà ở công không chỉ dành cho người thu nhập rất thấp mà phục vụ đông đảo tầng lớp lao động. Cùng khám phá cách tiếp cận này.',
        en: 'In cities like Vienna and Singapore, public housing serves a broad middle class without stigma. Let us examine why.',
      },
      vocab: [
        { en: 'public housing', ipa: '/ˌpʌb.lɪk ˈhaʊ.zɪŋ/', vi: 'nhà ở công / nhà ở xã hội', example: 'Well-maintained public housing stabilizes neighborhoods for generations.', exampleVi: 'Nhà ở công được bảo trì tốt giúp ổn định khu dân cư qua nhiều thế hệ.' },
        { en: 'stigma', ipa: '/ˈstɪɡ.mə/', vi: 'sự kỳ thị, định kiến xã hội', example: 'Good architectural design helps remove the stigma attached to subsidized flats.', exampleVi: 'Thiết kế kiến trúc đẹp giúp xóa bỏ định kiến gắn với căn hộ trợ giá.' },
        { en: 'housing co-op', ipa: '/ˈhaʊ.zɪŋ ˈkoʊ.ɑːp/', vi: 'hợp tác xã nhà ở', example: 'In a housing co-op, residents jointly manage building maintenance and rules.', exampleVi: 'Trong hợp tác xã nhà ở, cư dân cùng quản lý bảo trì và nội quy tòa nhà.' },
        { en: 'long-term lease', ipa: '/ˌlɑːŋ.tɝːm ˈliːs/', vi: 'hợp đồng thuê dài hạn', example: 'Secure long-term leases give families confidence to invest in local schools.', exampleVi: 'Hợp đồng thuê dài hạn an toàn giúp các gia đình yên tâm gắn bó với trường học địa phương.' },
        { en: 'equity', ipa: '/ˈek.wə.t̬i/', vi: 'sự công bằng xã hội', example: 'Urban equity requires treating shelter as a basic need rather than pure speculation.', exampleVi: 'Công bằng đô thị đòi hỏi coi chỗ ở là nhu cầu thiết yếu thay vì chỉ là công cụ đầu cơ.' },
      ],
      patterns: [
        {
          en: 'Rather than viewing [housing] purely as [a financial asset], [successful cities] treat it as [essential civic infrastructure].',
          vi: 'Thay vì xem [nhà ở] thuần túy như [tài sản tài chính], [các thành phố thành công] coi đó là [hạ tầng dân sinh thiết yếu].',
        },
        {
          en: 'What sets [Vienna’s model] apart is [its focus on quality and social mix].',
          vi: 'Điều làm [mô hình Vienna] khác biệt là [sự chú trọng vào chất lượng và đa dạng tầng lớp].',
        },
      ],
      pronunciation: [
        {
          sound: 'stigma · equity',
          ipa: '/ˈstɪɡ.mə · ˈek.wə.t̬i/',
          tip: { vi: 'Trong "equity", nhấn âm đầu EK: ÉK-wờ-ti.', en: 'Stress EK in equity: EK-wuh-tee.' },
          example: 'stigma · equity · housing co-op',
        },
      ],
      audioLines: [
        'In many countries, public housing carries an unfair stigma because of past underfunding.',
        'Yet cities like Vienna and Singapore prove that well-designed social housing can attract diverse residents.',
        'What sets these models apart is treating shelter as civic infrastructure rather than a speculative asset.',
        'Secure long-term leases and housing co-ops also empower residents to care for shared spaces.',
        'When families enjoy housing stability, educational outcomes and neighborhood trust improve together.',
      ],
      missionSteps: [
        { vi: 'Nghe bài phân tích và chú ý mệnh đề danh ngữ "What sets ... apart is ...".', en: 'Listen and notice the cleft clause "What sets ... apart is ...".' },
        { vi: 'Nói 2 câu về lợi ích của hợp đồng thuê ổn định đối với cộng đồng.', en: 'Say 2 sentences on how stable leases benefit a neighborhood.' },
      ],
      voicePromptEn: 'What sets successful housing models apart is treating shelter as civic infrastructure rather than pure speculation.',
      voicePromptVi: 'Điều làm các mô hình nhà ở thành công khác biệt là coi chỗ ở như hạ tầng dân sinh thay vì đầu cơ thuần túy.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút tổng hợp giải pháp cho đô thị tương lai!', en: 'Day 5: 1-minute structured talk on future urban housing!' },
    },
    {
      dayNumber: 5,
      slug: 'urban-housing-monologue',
      title: { vi: 'Bài nói 1 phút: Tương lai của đô thị đáng sống', en: '1-Minute Talk: Building Livable Cities' },
      subtitle: { vi: 'on the one hand, consequently, in the long run, viable', en: 'Deliver a cohesive B2 policy summary without notes' },
      goal: {
        vi: 'Trình bày bài nói mạch lạc 1 phút kết hợp từ nối B2 để đề xuất giải pháp đô thị.',
        en: 'Deliver a cohesive 1-minute talk using B2 discourse markers to propose urban solutions.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ từ vựng Tuần 237 thành một bài thuyết trình ngắn chuẩn B2: nêu vấn đề, cân bằng hai chiều và chốt giải pháp khả thi.',
        en: 'Day 5 pulls Week 237 together into a structured B2 mini-talk: framing the issue, weighing trade-offs, and proposing a viable path forward.',
      },
      vocab: [
        { en: 'speculation', ipa: '/ˌspek.jəˈleɪ.ʃən/', vi: 'sự đầu cơ', example: 'Unchecked real estate speculation pushes prices far beyond local wages.', exampleVi: 'Đầu cơ bất động sản không kiểm soát đẩy giá vượt xa mức lương địa phương.' },
        { en: 'viable', ipa: '/ˈvaɪ.ə.bəl/', vi: 'khả thi, có thể thực hiện được', example: 'A viable housing plan must balance supply, transit, and tenant protection.', exampleVi: 'Một kế hoạch nhà ở khả thi phải cân bằng nguồn cung, giao thông và bảo vệ người thuê.' },
      ],
      patterns: [
        {
          en: 'On the one hand, [cities need economic growth]; on the other hand, [unchecked speculation prices out essential workers].',
          vi: 'Một mặt, [thành phố cần tăng trưởng kinh tế]; mặt khác, [đầu cơ thiếu kiểm soát đẩy người lao động thiết yếu ra ngoài].',
        },
        {
          en: 'Consequently, a viable path forward requires [investing in transit alongside mixed-income housing].',
          vi: 'Do đó, một hướng đi khả thi đòi hỏi [đầu tư giao thông song song với nhà ở đa thu nhập].',
        },
      ],
      pronunciation: [
        {
          sound: 'consequently · viable',
          ipa: '/ˈkɑːn.sə.kwent.li · ˈvaɪ.ə.bəl/',
          tip: { vi: 'Trong "viable", giữ rõ nguyên âm đôi /aɪ/: VAI-ờ-bồl.', en: 'Keep the /aɪ/ diphthong clear in VI-uh-buhl.' },
          example: 'viable · consequently · speculation',
        },
      ],
      audioLines: [
        'Rapid urbanization offers undeniable economic opportunity, yet it has created a severe affordability crisis.',
        'On the one hand, booming cities attract talent and investment; on the other hand, speculation and outdated zoning laws push essential workers into exhausting commutes.',
        'Not only does this urban sprawl worsen traffic congestion, but it also erodes community livability.',
        'Consequently, a viable solution requires updating zoning rules for high-density, mixed-income neighborhoods near public transit.',
        'In the long run, cities thrive most when housing is treated as shared civic infrastructure rather than a luxury commodity.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý nhịp ngắt ở "On the one hand" và "Consequently".', en: 'Listen twice, noting pauses around "On the one hand" and "Consequently".' },
        { vi: 'Thu âm bài nói 1 phút của riêng bạn chỉ nhìn từ khóa.', en: 'Record your own 1-minute talk using keywords only.' },
      ],
      voicePromptEn: 'Consequently, a viable solution requires high-density, mixed-income housing connected to reliable public transit.',
      voicePromptVi: 'Do đó, giải pháp khả thi đòi hỏi nhà ở mật độ cao, đa thu nhập kết nối với giao thông công cộng đáng tin cậy.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Phản xạ nhanh B2!', en: 'Day 6: Pronunciation clinic & B2 Speed Q&A Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week237-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Trả lời nhanh 5 câu hỏi lập luận về đô thị hóa', en: 'Rapid B2 responses on urbanization and housing' },
      goal: {
        vi: 'Chuẩn hóa trọng âm các danh từ dài (-tion, -ity) và phản xạ lập luận trong 5–6 giây.',
        en: 'Master stress in long nouns (-tion, -ity) and respond with B2 reasoning in 5–6 seconds.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện phát âm các từ học thuật dễ sai trọng âm rồi bước vào 5 câu hỏi phản xạ nhanh về chính sách đô thị.',
        en: 'Today we polish stress in academic nouns before running 5 rapid-fire policy questions.',
      },
      vocab: [
        { en: 'displacement', ipa: '/dɪsˈpleɪs.mənt/', vi: 'sự phải rời bỏ nơi ở cũ', example: 'Preventing displacement should be central to any urban renewal project.', exampleVi: 'Ngăn ngừa việc cư dân bị đẩy đi phải là trọng tâm của mọi dự án chỉnh trang đô thị.' },
      ],
      patterns: [
        {
          en: 'The root cause is less about [land scarcity] and more about [how land is zoned and taxed].',
          vi: 'Nguyên nhân gốc rễ không hẳn nằm ở [sự thiếu đất] mà ở [cách đất đai được quy hoạch và đánh thuế].',
        },
      ],
      pronunciation: [
        {
          sound: 'affordability · livability · gentrification',
          ipa: '/əˌfɔːr.dəˈbɪl.ə.t̬i · ˌlɪv.əˈbɪl.ə.t̬i · ˌdʒen.trə.fəˈkeɪ.ʃən/',
          tip: { vi: 'Quy tắc vàng: từ kết thúc bằng -ity luôn nhấn ngay trước âm đó (-BIL-i-ty); từ -tion nhấn ngay trước -tion (-CA-tion).', en: 'Golden rule: stress the syllable right before -ity and -tion.' },
          example: 'affordability · livability · gentrification',
        },
      ],
      audioLines: [
        'Urban sprawl increases infrastructure costs per resident.',
        'Gentrification can revitalize streets while displacing low-income tenants.',
        'Mixed-income neighborhoods near transit improve overall livability.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với cấu trúc lý do + ví dụ ngắn.', en: 'Complete all 5 Speed Drill prompts with a reason plus brief example.' },
      ],
      voicePromptEn: 'Preventing displacement requires pairing transit expansion with mixed-income housing.',
      voicePromptVi: 'Ngăn ngừa việc cư dân bị đẩy đi đòi hỏi kết hợp mở rộng giao thông với nhà ở đa thu nhập.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp hội đồng thành phố cùng cố vấn quy hoạch Maya!', en: 'Day 7: Role-play a city council consultation with planner Maya!' },
      speedDrill: [
        {
          id: 'w237-sd1',
          questionEn: 'Why does rapid urbanization often create a housing affordability crisis?',
          questionVi: 'Tại sao đô thị hóa nhanh thường gây ra khủng hoảng khả năng chi trả nhà ở?',
          responseSeconds: 6,
          modelAnswerEn: 'Because population growth outpaces housing supply, while speculation and outdated zoning laws push prices up.',
          hintVi: 'Nêu tốc độ tăng dân số vs nguồn cung + "zoning laws".',
        },
        {
          id: 'w237-sd2',
          questionEn: 'What is one downside of gentrification in older neighborhoods?',
          questionVi: 'Một mặt trái của gentrification tại các khu phố cũ là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Although it brings new investment, rising rents often displace long-term, lower-income residents.',
          hintVi: 'Dùng "Although..." và "displace long-term residents".',
        },
        {
          id: 'w237-sd3',
          questionEn: 'How can a city reduce traffic congestion without banning cars completely?',
          questionVi: 'Thành phố có thể giảm ùn tắc thế nào mà không cần cấm ô tô hoàn toàn?',
          responseSeconds: 6,
          modelAnswerEn: 'By investing in reliable public transit, walkable streets, and high-density housing near stations.',
          hintVi: 'Dùng "walkable streets" và "high-density housing".',
        },
        {
          id: 'w237-sd4',
          questionEn: 'Why do some economists warn against strict rent control alone?',
          questionVi: 'Tại sao một số nhà kinh tế cảnh báo nếu chỉ áp dụng kiểm soát giá thuê cứng nhắc?',
          responseSeconds: 6,
          modelAnswerEn: 'Because while it protects current tenants, it may discourage developers from building new supply.',
          hintVi: 'Dùng "while it protects..., it may discourage...".',
        },
        {
          id: 'w237-sd5',
          questionEn: 'What makes a 15-minute city attractive to families?',
          questionVi: 'Điều gì khiến mô hình đô thị 15 phút hấp dẫn đối với các gia đình?',
          responseSeconds: 6,
          modelAnswerEn: 'Daily essentials like schools, parks, and clinics are within walking distance, cutting stressful commutes.',
          hintVi: 'Nhấn mạnh "within walking distance" và giảm thời gian di chuyển.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week237-roleplay',
      title: { vi: 'Nhập vai: Tham vấn quy hoạch khu dân cư mới', en: 'Role-Play: City Housing Consultation' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng cố vấn quy hoạch Maya', en: '8-turn policy discussion with urban planner Maya' },
      goal: {
        vi: 'Trình bày quan điểm cân bằng về phát triển nhà ở, hạ tầng và bảo vệ cư dân trong buổi tham vấn cộng đồng.',
        en: 'Present balanced arguments on housing density, transit, and tenant protection in a public consultation.',
      },
      intro: {
        vi: 'Thành phố đang lấy ý kiến cho dự án tái thiết một khu công nghiệp cũ gần ga tàu. Bạn đại diện cho nhóm cư dân trẻ trao đổi với cố vấn quy hoạch Maya.',
        en: 'The city is consulting residents on redeveloping an old industrial site near a rail station. You represent local residents speaking with planner Maya.',
      },
      vocab: [
        { en: 'redevelopment', ipa: '/ˌriː.dɪˈvel.əp.mənt/', vi: 'sự tái phát triển, chỉnh trang khu vực', example: 'Thoughtful redevelopment should benefit existing residents as well as newcomers.', exampleVi: 'Việc tái phát triển chu đáo cần mang lại lợi ích cho cả cư dân cũ lẫn người mới đến.' },
      ],
      patterns: [
        {
          en: 'We welcome [the new transit link], provided that [a fair share of units remain affordable].',
          vi: 'Chúng tôi hoan nghênh [tuyến giao thông mới], với điều kiện là [một tỷ lệ hợp lý căn hộ vẫn ở mức giá phải chăng].',
        },
      ],
      pronunciation: [
        {
          sound: 'redevelopment · consultation',
          ipa: '/ˌriː.dɪˈvel.əp.mənt · ˌkɑːn.səlˈteɪ.ʃən/',
          tip: { vi: 'Giữ giọng điềm tĩnh, nhấn rõ điều kiện "provided that".', en: 'Use a measured tone and stress "provided that".' },
          example: 'redevelopment · consultation · affordability',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for joining our neighborhood consultation. What is your main priority for the old station site?' },
        { speaker: 'B', text: 'We strongly support high-density housing near the rail hub, provided that at least a third of units are mixed-income.' },
        { speaker: 'A', text: 'And what about traffic and local services?' },
        { speaker: 'B', text: 'Infrastructure must expand alongside the apartments so walkable streets and clinics are not overwhelmed.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Maya và tự chấm điểm theo rubric.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'We welcome high-density redevelopment near the station, provided that mixed-income affordability and green spaces are guaranteed.',
      voicePromptVi: 'Chúng tôi hoan nghênh tái phát triển mật độ cao gần nhà ga, miễn là đảm bảo khả năng chi trả đa thu nhập và không gian xanh.',
      nextDayTeaser: { vi: 'Tuần 238: Hệ thống giáo dục & Học tập suốt đời!', en: 'Week 238: Education Systems & Lifelong Learning!' },
      rolePlay: {
        scenario: { vi: 'Buổi tham vấn quy hoạch dự án nhà ở mới gần ga tàu cùng cố vấn Maya.', en: 'Public consultation on a new transit-oriented housing project with planner Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Đại diện cư dân địa phương (Local Resident Representative)',
        lines: [
          { speaker: 'partner', en: 'Welcome to the planning consultation. Our team proposes turning the old warehouse district into modern apartments. What is your initial reaction?', vi: 'Chào mừng bạn đến buổi tham vấn quy hoạch. Nhóm tôi đề xuất chuyển khu nhà kho cũ thành chung cư hiện đại. Phản ứng ban đầu của bạn thế nào?' },
          { speaker: 'learner', en: 'We welcome the redevelopment near the rail station, provided that high-density housing includes a fair share of mixed-income units.', vi: 'Chúng tôi hoan nghênh việc tái phát triển gần ga tàu, với điều kiện nhà ở mật độ cao phải có tỷ lệ hợp lý căn hộ đa thu nhập.', hint: { vi: 'Dùng "provided that", "high-density", "mixed-income".', en: 'Use "provided that", "high-density", and "mixed-income".' } },
          { speaker: 'partner', en: 'That makes sense. Some developers worry that affordability rules might slow down construction, though.', vi: 'Điều đó hợp lý. Tuy nhiên một số chủ đầu tư lo quy định giá phải chăng có thể làm chậm tiến độ xây dựng.' },
          { speaker: 'learner', en: 'While developer concerns matter, unchecked speculation would trigger gentrification and displace long-term residents.', vi: 'Dù mối lo của chủ đầu tư đáng cân nhắc, việc đầu cơ thiếu kiểm soát sẽ gây ra gentrification và đẩy cư dân lâu năm rời đi.', hint: { vi: 'Dùng "While...", "gentrification", "displace".', en: 'Use a "While..." concession with "gentrification" and "displace".' } },
          { speaker: 'partner', en: 'Fair point. How else can we make the neighborhood genuinely livable once new residents move in?', vi: 'Ý kiến xác đáng. Còn cách nào khác để khu phố thực sự đáng sống khi cư dân mới chuyển đến?' },
          { speaker: 'learner', en: 'Not only should the city invest in walkable streets and bike lanes, but it should also protect a green belt nearby.', vi: 'Thành phố không chỉ nên đầu tư vào đường phố đi bộ và làn xe đạp, mà còn cần bảo vệ vành đai xanh gần đó.', hint: { vi: 'Dùng đảo ngữ "Not only should...".', en: 'Use "Not only should..." inversion.' } },
          { speaker: 'partner', en: 'And for current renters worried about sudden price jumps during construction?', vi: 'Còn với người thuê hiện tại đang lo giá tăng đột ngột trong thời gian xây dựng thì sao?' },
          { speaker: 'learner', en: 'Pairing temporary tenant subsidies with secure long-term leases would give families stability without halting new supply.', vi: 'Việc kết hợp trợ cấp tạm thời cho người thuê với hợp đồng dài hạn an toàn sẽ giúp các gia đình ổn định mà không làm đình trệ nguồn cung mới.', hint: { vi: 'Đề xuất kết hợp "subsidies" và "long-term leases".', en: 'Propose pairing subsidies with long-term leases.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w237-c1', label: { vi: 'Lập luận cân bằng & cấu trúc B2', en: 'Balanced B2 argumentation' }, description: { vi: 'Sử dụng được "Not only...", "While...", "provided that" để nêu điều kiện và nhượng bộ.', en: 'Used concession, conditions, and inversion naturally.' }, maxPoints: 5 },
        { id: 'w237-c2', label: { vi: 'Vận dụng từ vựng chính sách đô thị', en: 'Accurate urban policy vocabulary' }, description: { vi: 'Dùng đúng ngữ cảnh "gentrification", "mixed-income", "walkable", "subsidies".', en: 'Applied housing and transit terms accurately.' }, maxPoints: 5 },
        { id: 'w237-c3', label: { vi: 'Trọng âm & ngữ điệu thuyết phục', en: 'Stress & persuasive delivery' }, description: { vi: 'Nhấn chuẩn trọng âm các từ -ity/-tion và giữ giọng hợp tác.', en: 'Clear stress on multi-syllable nouns and calm tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_238 = buildWeekLessons({
  weekNumber: 238,
  level: 'Level B1→B2',
  weekTitleVi: 'Hệ thống giáo dục & Học tập suốt đời',
  weekTitleEn: 'Education Systems & Lifelong Learning',
  days: [
    {
      dayNumber: 1,
      slug: 'rote-learning-vs-critical-thinking',
      title: { vi: 'Học vẹt hay Tư duy phản biện?', en: 'Rote Learning vs. Critical Thinking' },
      subtitle: { vi: 'rote memorization, curriculum, standardized testing, critical thinking, pedagogy', en: 'Critique traditional schooling and exam-driven systems' },
      goal: {
        vi: 'Phân tích ưu nhược điểm của thi cử chuẩn hóa và giáo dục phát triển tư duy phản biện.',
        en: 'Evaluate the strengths and limits of standardized testing versus critical thinking.',
      },
      intro: {
        vi: 'Tuần 238 bàn về giáo dục hiện đại: khi AI và công nghệ thay đổi thị trường lao động từng ngày, nhà trường cần dạy cách nhớ kiến thức hay cách đặt câu hỏi?',
        en: 'Week 238 examines modern education: as technology reshapes careers, should schools prioritize memorization or inquiry?',
      },
      vocab: [
        { en: 'rote memorization', ipa: '/roʊt ˌmem.ə.rəˈzeɪ.ʃən/', vi: 'học thuộc lòng máy móc (học vẹt)', example: 'Overreliance on rote memorization leaves students unprepared for ambiguous problems.', exampleVi: 'Quá phụ thuộc vào học vẹt khiến học sinh lúng túng trước các vấn đề mở.' },
        { en: 'critical thinking', ipa: '/ˈkrɪt̬.ɪ.kəl ˈθɪŋ.kɪŋ/', vi: 'tư duy phản biện', example: 'Universities expect applicants to demonstrate independent critical thinking.', exampleVi: 'Các trường đại học kỳ vọng ứng viên thể hiện được tư duy phản biện độc lập.' },
        { en: 'standardized testing', ipa: '/ˈstæn.dɚ.daɪzd ˈtes.tɪŋ/', vi: 'hình thức kiểm tra chuẩn hóa', example: 'Standardized testing offers comparability, yet narrows what teachers cover in class.', exampleVi: 'Kiểm tra chuẩn hóa giúp dễ so sánh nhưng lại thu hẹp nội dung giáo viên giảng dạy.' },
        { en: 'curriculum', ipa: '/kəˈrɪk.jə.ləm/', vi: 'chương trình giảng dạy', example: 'Reforming the national curriculum takes years of teacher training.', exampleVi: 'Cải cách chương trình giảng dạy quốc gia đòi hỏi nhiều năm đào tạo giáo viên.' },
        { en: 'pedagogy', ipa: '/ˈped.ə.ɡɑː.dʒi/', vi: 'phương pháp sư phạm', example: 'Project-based pedagogy encourages collaboration over passive note-taking.', exampleVi: 'Phương pháp sư phạm theo dự án khuyến khích hợp tác thay vì chép bài thụ động.' },
      ],
      patterns: [
        {
          en: 'To the extent that [standardized tests] ensure [fairness], they remain useful; however, they should not dominate [the entire curriculum].',
          vi: 'Ở mức độ mà [các kỳ thi chuẩn hóa] đảm bảo [tính công bằng], chúng vẫn hữu ích; tuy nhiên chúng không nên chi phối [toàn bộ chương trình].',
          note: { vi: '"To the extent that..." là cấu trúc rào đón (hedging) rất hay ở trình độ B2.', en: '"To the extent that..." adds precise B2 nuance.' },
        },
        {
          en: 'Instead of treating [mistakes] as [failures], modern pedagogy views them as [feedback].',
          vi: 'Thay vì xem [sai sót] như [thất bại], sư phạm hiện đại coi đó là [phản hồi].',
        },
      ],
      pronunciation: [
        {
          sound: 'curriculum /kəˈrɪk.jə.ləm/',
          ipa: '/kəˈrɪk.jə.ləm/',
          tip: { vi: 'Nhấn âm 2 RIK: kờ-RÍK-yờ-lầm.', en: 'Stress RIK: kuh-RIK-yuh-luhm.' },
          example: 'curriculum · pedagogy · standardized',
        },
      ],
      audioLines: [
        'Education debates often pit traditional discipline against creative exploration.',
        'To the extent that standardized testing creates a common benchmark, it helps universities compare applicants fairly.',
        'However, excessive focus on rote memorization often leaves graduates struggling when real-world problems have no answer key.',
        'Updating the curriculum therefore requires shifting pedagogy toward critical thinking and collaborative projects.',
        'When students learn how to evaluate evidence, they retain knowledge far longer than when they cram for exams.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách dùng "To the extent that..." để lập luận cân bằng.', en: 'Listen to the 5 lines and note how "To the extent that..." balances the claim.' },
        { vi: 'Thu âm 3 câu nhận xét về cách học hiệu quả nhất mà bạn từng trải nghiệm.', en: 'Record 3 sentences reflecting on the most effective learning method you experienced.' },
      ],
      voicePromptEn: 'To the extent that standardized tests provide a benchmark, they help, yet pedagogy must prioritize critical thinking.',
      voicePromptVi: 'Ở mức độ các bài thi chuẩn hóa tạo thước đo chung, chúng hữu ích, nhưng phương pháp sư phạm phải ưu tiên tư duy phản biện.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về học nghề vs đại học!', en: 'Day 2: Listening to a dialogue on vocational training vs. university!' },
    },
    {
      dayNumber: 2,
      slug: 'vocational-vs-university-paths',
      title: { vi: 'Đào tạo nghề & Con đường đại học', en: 'Vocational Training & University Paths' },
      subtitle: { vi: 'vocational, apprenticeship, credential, employability, stigma', en: 'Listen to perspectives on practical skills versus degrees' },
      goal: {
        vi: 'Nghe hiểu lập luận về giá trị của đào tạo nghề và bằng cấp thực hành.',
        en: 'Understand arguments about the value of vocational education and apprenticeships.',
      },
      intro: {
        vi: 'Không phải ai cũng cần một tấm bằng cử nhân lý thuyết. Hôm nay bạn nghe hai người bạn bàn về việc xã hội nên nhìn nhận trường nghề và chương trình học việc thế nào.',
        en: 'Not every career starts with a four-year theory degree. Today two speakers discuss how society values vocational paths and apprenticeships.',
      },
      vocab: [
        { en: 'vocational', ipa: '/voʊˈkeɪ.ʃən.əl/', vi: 'thuộc về đào tạo nghề', example: 'Vocational colleges train technicians who are in high demand.', exampleVi: 'Các trường cao đẳng nghề đào tạo những kỹ thuật viên đang rất được săn đón.' },
        { en: 'apprenticeship', ipa: '/əˈpren.tɪs.ʃɪp/', vi: 'chương trình học việc có hướng dẫn', example: 'Paid apprenticeships let young people earn a living while mastering a trade.', exampleVi: 'Chương trình học việc có lương giúp người trẻ vừa kiếm sống vừa thành thạo một nghề.' },
        { en: 'credential', ipa: '/krəˈden.ʃəl/', vi: 'chứng chỉ, bằng cấp xác nhận năng lực', example: 'Employers increasingly look beyond formal credentials to portfolio projects.', exampleVi: 'Nhà tuyển dụng ngày càng nhìn xa hơn bằng cấp chính quy để xem dự án thực tế.' },
        { en: 'employability', ipa: '/ɪmˌplɔɪ.əˈbɪl.ə.t̬i/', vi: 'khả năng được tuyển dụng', example: 'Combining theory with internships significantly boosts graduate employability.', exampleVi: 'Kết hợp lý thuyết với thực tập giúp tăng đáng kể khả năng có việc làm của sinh viên.' },
      ],
      patterns: [
        {
          en: 'It is high time [societies] stopped treating [vocational training] as [a second-best option].',
          vi: 'Đã đến lúc [xã hội] ngừng coi [đào tạo nghề] như [lựa chọn hạng hai].',
          note: { vi: '"It is high time + S + V-ed" diễn đạt điều lẽ ra phải làm từ lâu.', en: '"It is high time + past simple" expresses overdue change.' },
        },
      ],
      pronunciation: [
        {
          sound: 'vocational · credential',
          ipa: '/voʊˈkeɪ.ʃən.əl · krəˈden.ʃəl/',
          tip: { vi: 'Nhấn âm 2 ở cả hai từ: voh-KAY-shuh-nuhl, kruh-DEN-shuhl.', en: 'Stress the second syllable in both: voh-KAY-shuh-nuhl, kruh-DEN-shuhl.' },
          example: 'vocational · credential · apprenticeship',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you noticed how many graduates struggle to find jobs even after spending four years on a degree?' },
        { speaker: 'B', text: 'Definitely. Meanwhile, industries like renewable energy and healthcare are desperate for skilled technicians.' },
        { speaker: 'A', text: 'It is high time schools stopped treating vocational training as a backup plan for weaker students.' },
        { speaker: 'B', text: 'I agree. In countries with strong apprenticeship systems, students gain hands-on experience and employability without massive debt.' },
        { speaker: 'A', text: 'True, though university still matters for research and specialized professions.' },
        { speaker: 'B', text: 'Of course—the key is giving both credentials equal respect and clear career ladders.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra hiểu bài.', en: 'Listen to the dialogue and answer the 3 comprehension questions.' },
        { vi: 'Đặt 1 câu dùng cấu trúc "It is high time..." về giáo dục.', en: 'Say 1 sentence using "It is high time..." about education.' },
      ],
      voicePromptEn: 'It is high time schools stopped treating vocational training as a backup plan, since apprenticeships build real employability.',
      voicePromptVi: 'Đã đến lúc nhà trường ngừng coi đào tạo nghề là phương án dự phòng, vì học việc giúp xây dựng năng lực nghề nghiệp thực chất.',
      nextDayTeaser: { vi: 'Ngày 3: Học tập suốt đời & Tái đào tạo trong kỷ nguyên AI!', en: 'Day 3: Lifelong learning & reskilling in the AI era!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w238d2-q1',
            question: { vi: 'Ngành nào được nhắc đến là đang thiếu kỹ thuật viên lành nghề?', en: 'Which sectors are mentioned as needing skilled technicians?' },
            options: ['Banking and law', 'Renewable energy and healthcare', 'Tourism and retail'],
            correctIndex: 1,
            explanation: { vi: 'Người B nhắc đến năng lượng tái tạo và y tế đang rất cần kỹ thuật viên.', en: 'Speaker B mentions renewable energy and healthcare.' },
          },
          {
            id: 'w238d2-q2',
            question: { vi: 'Theo người B, hệ thống học việc (apprenticeship) mạnh mang lại lợi ích gì?', en: 'What benefit of strong apprenticeship systems does Speaker B highlight?' },
            options: ['Shorter school days', 'Hands-on experience and employability without massive debt', 'Guaranteed government jobs'],
            correctIndex: 1,
            explanation: { vi: 'Học viên có kinh nghiệm thực tế và khả năng tuyển dụng cao mà không mang nợ lớn.', en: 'Students gain hands-on experience and employability without massive debt.' },
          },
          {
            id: 'w238d2-q3',
            question: { vi: 'Hai người đồng thuận điều gì ở cuối hội thoại?', en: 'What do both speakers agree on at the end?' },
            options: ['Universities should close', 'Both credentials deserve equal respect and clear career ladders', 'Everyone should work abroad'],
            correctIndex: 1,
            explanation: { vi: 'Cả hai loại bằng cấp đều cần được tôn trọng ngang nhau với lộ trình nghề nghiệp rõ ràng.', en: 'Both credentials deserve equal respect and clear career ladders.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'lifelong-learning-reskilling',
      title: { vi: 'Học tập suốt đời & Tái đào tạo kỹ năng', en: 'Lifelong Learning & Workforce Reskilling' },
      subtitle: { vi: 'lifelong learning, reskill, obsolete, adaptability, micro-credential', en: 'Discuss continuous learning in fast-changing industries' },
      goal: {
        vi: 'Giải thích vì sao học tập suốt đời trở thành yêu cầu bắt buộc thay vì sở thích cá nhân.',
        en: 'Explain why lifelong learning has become an economic necessity rather than an optional hobby.',
      },
      intro: {
        vi: 'Kỹ năng chuyên môn hiện nay có vòng đời ngắn hơn trước rất nhiều. Hôm nay ta nói về reskilling (tái đào tạo) và trách nhiệm chia sẻ giữa cá nhân, doanh nghiệp và nhà nước.',
        en: 'Technical skills now expire faster than ever. Today we examine reskilling and how individuals, employers, and governments share the responsibility.',
      },
      vocab: [
        { en: 'lifelong learning', ipa: '/ˌlaɪf.lɑːŋ ˈlɝː.nɪŋ/', vi: 'học tập suốt đời', example: 'Lifelong learning keeps mid-career workers competitive when industries pivot.', exampleVi: 'Học tập suốt đời giúp người lao động trung niên giữ được sức cạnh tranh khi ngành nghề chuyển hướng.' },
        { en: 'reskill', ipa: '/ˌriːˈskɪl/', vi: 'tái đào tạo sang kỹ năng mới', example: 'Companies that reskill existing staff often save more than those constantly hiring.', exampleVi: 'Các công ty tái đào tạo nhân viên hiện có thường tiết kiệm hơn việc tuyển mới liên tục.' },
        { en: 'obsolete', ipa: '/ˌɑːb.səˈliːt/', vi: 'lỗi thời, không còn dùng nữa', example: 'Software tools that seemed essential five years ago can quickly become obsolete.', exampleVi: 'Những công cụ phần mềm tưởng chừng thiết yếu 5 năm trước có thể nhanh chóng lỗi thời.' },
        { en: 'adaptability', ipa: '/əˌdæp.təˈbɪl.ə.t̬i/', vi: 'khả năng thích nghi', example: 'Intellectual adaptability matters more than memorizing a single manual.', exampleVi: 'Khả năng thích nghi tư duy quan trọng hơn việc thuộc lòng một cuốn hướng dẫn.' },
        { en: 'micro-credential', ipa: '/ˌmaɪ.kroʊ.krəˈden.ʃəl/', vi: 'chứng chỉ kỹ năng ngắn hạn chuyên sâu', example: 'Modular micro-credentials let working adults upskill without quitting their jobs.', exampleVi: 'Các chứng chỉ ngắn hạn theo mô-đun giúp người đi làm nâng cao kỹ năng mà không cần nghỉ việc.' },
      ],
      patterns: [
        {
          en: 'Given how quickly [tools become obsolete], [adaptability] is arguably the most durable skill.',
          vi: 'Xét việc [công cụ nhanh chóng lỗi thời], [khả năng thích nghi] có lẽ là kỹ năng bền vững nhất.',
        },
        {
          en: 'Rather than placing the entire burden on [workers], employers should subsidize [ongoing training].',
          vi: 'Thay vì đặt toàn bộ gánh nặng lên [người lao động], doanh nghiệp nên hỗ trợ chi phí [đào tạo liên tục].',
        },
      ],
      pronunciation: [
        {
          sound: 'obsolete /ˌɑːb.səˈliːt/',
          ipa: '/ˌɑːb.səˈliːt/',
          tip: { vi: 'Nhấn âm cuối LEET: ob-sờ-LEET.', en: 'Stress LEET: ob-suh-LEET.' },
          example: 'obsolete · adaptability · reskill',
        },
      ],
      audioLines: [
        'A single university degree rarely lasts an entire forty-year career anymore.',
        'Given how rapidly digital tools become obsolete, lifelong learning is no longer optional.',
        'Micro-credentials allow busy adults to reskill in focused areas without pausing their income.',
        'However, adaptability should not fall solely on individual workers.',
        'Forward-thinking employers treat ongoing training as a shared investment rather than a personal expense.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "Given how rapidly...".', en: 'Listen to the 5 lines and practice "Given how rapidly...".' },
        { vi: 'Nói 2 câu về một kỹ năng mới bạn muốn học hoặc nâng cấp năm nay.', en: 'Say 2 sentences about a skill you plan to upskill in this year.' },
      ],
      voicePromptEn: 'Given how quickly tools become obsolete, employers and workers must treat lifelong learning as a shared investment.',
      voicePromptVi: 'Xét việc công cụ nhanh lỗi thời, doanh nghiệp và người lao động phải coi học tập suốt đời là khoản đầu tư chung.',
      nextDayTeaser: { vi: 'Ngày 4: Công nghệ giáo dục & Khoảng cách số (Digital Divide)!', en: 'Day 4: EdTech & the digital divide in classrooms!' },
    },
    {
      dayNumber: 4,
      slug: 'edtech-digital-divide',
      title: { vi: 'Công nghệ giáo dục & Khoảng cách tiếp cận', en: 'EdTech & Bridging the Digital Divide' },
      subtitle: { vi: 'digital divide, equity, personalized, screen fatigue, mentorship', en: 'Weigh the promise and inequality of online learning tools' },
      goal: {
        vi: 'Đánh giá mặt tích cực của EdTech lẫn nguy cơ nới rộng bất bình đẳng nếu thiếu hạ tầng.',
        en: 'Assess both the benefits of EdTech and the risk of widening inequality.',
      },
      intro: {
        vi: 'AI gia sư và lớp học trực tuyến giúp cá nhân hóa việc học, nhưng học sinh vùng sâu vùng xa hoặc thiếu thiết bị có thể bị bỏ lại phía sau.',
        en: 'AI tutors and online platforms personalize learning, yet students without reliable devices risk falling further behind.',
      },
      vocab: [
        { en: 'digital divide', ipa: '/ˈdɪdʒ.ə.t̬əl dɪˈvaɪd/', vi: 'khoảng cách tiếp cận công nghệ số', example: 'Closing the digital divide requires affordable broadband as well as laptops.', exampleVi: 'Thu hẹp khoảng cách số đòi hỏi internet giá hợp lý bên cạnh máy tính.' },
        { en: 'personalized', ipa: '/ˈpɝː.sən.ə.laɪzd/', vi: 'được cá nhân hóa', example: 'Adaptive software offers personalized practice at each student’s pace.', exampleVi: 'Phần mềm thích ứng mang lại bài tập cá nhân hóa theo tốc độ từng học sinh.' },
        { en: 'mentorship', ipa: '/ˈmen.tɔːr.ʃɪp/', vi: 'sự cố vấn, dìu dắt trực tiếp', example: 'No algorithm can fully replace human mentorship and peer encouragement.', exampleVi: 'Không thuật toán nào có thể thay thế hoàn toàn sự cố vấn của con người và động viên từ bạn bè.' },
        { en: 'screen fatigue', ipa: '/ˈskriːn fəˈtiːɡ/', vi: 'sự mệt mỏi vì nhìn màn hình quá lâu', example: 'Long video lectures often trigger screen fatigue and lower retention.', exampleVi: 'Các bài giảng video dài dễ gây mệt mỏi màn hình và giảm khả năng ghi nhớ.' },
      ],
      patterns: [
        {
          en: 'While [adaptive tools] can personalize [practice], they cannot substitute for [human mentorship].',
          vi: 'Dù [công cụ thích ứng] có thể cá nhân hóa [việc luyện tập], chúng không thể thay thế [sự cố vấn của con người].',
        },
      ],
      pronunciation: [
        {
          sound: 'personalized · mentorship',
          ipa: '/ˈpɝː.sən.ə.laɪzd · ˈmen.tɔːr.ʃɪp/',
          tip: { vi: 'Giữ âm /ɝː/ cong lưỡi trong PER-son-al-ized.', en: 'Keep the r-colored vowel /ɝː/ in PER-suh-nuh-lized.' },
          example: 'personalized · mentorship · digital divide',
        },
      ],
      audioLines: [
        'Digital platforms have made quality lectures accessible far beyond elite campuses.',
        'While adaptive tools can personalize practice, they risk widening the digital divide if rural schools lack reliable internet.',
        'Moreover, excessive online study can cause screen fatigue and isolation.',
        'Educators therefore advocate blended learning, combining digital flexibility with in-person mentorship.',
        'Technology works best when it frees teachers to focus on coaching rather than grading.',
      ],
      missionSteps: [
        { vi: 'Nghe bài ngắn và chú ý cấu trúc "cannot substitute for...".', en: 'Listen and note the phrase "cannot substitute for...".' },
        { vi: 'Nói 2 câu về vai trò của giáo viên trong lớp học có ứng dụng AI.', en: 'Say 2 sentences on the teacher’s role in an AI-assisted classroom.' },
      ],
      voicePromptEn: 'While adaptive software personalizes practice, it cannot substitute for human mentorship or close the digital divide alone.',
      voicePromptVi: 'Dù phần mềm thích ứng cá nhân hóa việc luyện tập, nó không thể thay thế cố vấn con người hay tự thu hẹp khoảng cách số.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về cải cách giáo dục!', en: 'Day 5: 1-minute structured talk on education reform!' },
    },
    {
      dayNumber: 5,
      slug: 'education-reform-monologue',
      title: { vi: 'Bài nói 1 phút: Tái thiết kế giáo dục cho tương lai', en: '1-Minute Talk: Redesigning Education' },
      subtitle: { vi: 'firstly, furthermore, nevertheless, in essence', en: 'Present a structured B2 argument on reforming schooling' },
      goal: {
        vi: 'Trình bày bài nói 1 phút về cải cách giáo dục kết hợp tư duy phản biện, học nghề và học tập suốt đời.',
        en: 'Deliver a 1-minute talk combining critical thinking, vocational respect, and lifelong learning.',
      },
      intro: {
        vi: 'Ngày 5 kết nối các ý lớn của Tuần 238 thành một bài nói mạch lạc, sử dụng từ nối học thuật chuẩn B2.',
        en: 'Day 5 weaves Week 238’s themes into a cohesive 1-minute talk using B2 academic connectors.',
      },
      vocab: [
        { en: 'in essence', ipa: '/ɪn ˈes.əns/', vi: 'về bản chất', example: 'In essence, education should cultivate curiosity rather than mere compliance.', exampleVi: 'Về bản chất, giáo dục nên nuôi dưỡng sự tò mò chứ không chỉ sự tuân thủ máy móc.' },
      ],
      patterns: [
        {
          en: 'In essence, a resilient education system balances [core literacy] with [adaptability and practical skills].',
          vi: 'Về bản chất, một hệ thống giáo dục vững vàng cân bằng giữa [nền tảng tri thức] với [khả năng thích nghi và kỹ năng thực hành].',
        },
      ],
      pronunciation: [
        {
          sound: 'in essence · nevertheless',
          ipa: '/ɪn ˈes.əns · ˌnev.ɚ.ðəˈles/',
          tip: { vi: 'Nhấn âm cuối LESS trong ne-ver-the-LESS.', en: 'Stress LESS in nev-er-the-LESS.' },
          example: 'in essence · nevertheless · adaptability',
        },
      ],
      audioLines: [
        'As industries evolve faster than textbooks, our education systems must rethink what success looks like.',
        'Firstly, schools should shift pedagogy away from rote memorization toward critical thinking and collaborative problem-solving.',
        'Furthermore, vocational training and apprenticeships deserve equal respect alongside university degrees.',
        'Nevertheless, formal schooling is only the starting line; micro-credentials and employer-supported reskilling are essential for lifelong learning.',
        'In essence, a resilient education system equips people not just for their first job, but for decades of change.',
      ],
      missionSteps: [
        { vi: 'Nghe toàn bộ bài mẫu và chú ý các từ nối Firstly, Furthermore, Nevertheless, In essence.', en: 'Listen and track the connectors Firstly, Furthermore, Nevertheless, In essence.' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted talk.' },
      ],
      voicePromptEn: 'In essence, a resilient education system equips learners not only for their first job, but for lifelong adaptability.',
      voicePromptVi: 'Về bản chất, một hệ thống giáo dục vững vàng trang bị cho người học không chỉ công việc đầu tiên mà cả sự thích nghi suốt đời.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 238!', en: 'Day 6: Pronunciation clinic & Week 238 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week238-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Luyện phát âm từ học thuật & trả lời nhanh 5 câu hỏi giáo dục', en: 'Refine academic pronunciation and answer 5 education prompts' },
      goal: {
        vi: 'Phát âm rõ các từ nhiều âm tiết về giáo dục và phản xạ trả lời mạch lạc trong 6 giây.',
        en: 'Pronounce multi-syllable education terms cleanly and respond fluently within 6 seconds.',
      },
      intro: {
        vi: 'Cùng kiểm tra phát âm các từ khóa như pedagogy, curriculum, employability rồi bước vào 5 câu hỏi phản xạ nhanh.',
        en: 'Let us sharpen tricky terms like pedagogy, curriculum, and employability, then run 5 rapid B2 questions.',
      },
      vocab: [
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'tiêu chuẩn đối chiếu, thước đo', example: 'Exams provide a useful benchmark, though not the whole picture.', exampleVi: 'Thi cử cung cấp thước đo hữu ích, dù không phản ánh toàn bộ bức tranh.' },
      ],
      patterns: [
        {
          en: 'Rather than [measuring only memory], assessments should reward [application and reasoning].',
          vi: 'Thay vì [chỉ đo trí nhớ], việc đánh giá nên khuyến khích [khả năng vận dụng và lập luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'pedagogy · employability · curriculum',
          ipa: '/ˈped.ə.ɡɑː.dʒi · ɪmˌplɔɪ.əˈbɪl.ə.t̬i · kəˈrɪk.jə.ləm/',
          tip: { vi: 'Trong "pedagogy", nhấn âm đầu PED: PE-đờ-go-ji.', en: 'Stress PED in PED-uh-goh-jee.' },
          example: 'pedagogy · employability · curriculum',
        },
      ],
      audioLines: [
        'Curriculum reform requires sustained investment in teacher training.',
        'Apprenticeships strengthen employability without leaving graduates in heavy debt.',
        'Lifelong learning relies on accessible micro-credentials and employer support.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với lý do rõ ràng.', en: 'Complete all 5 Speed Drill questions with clear reasoning.' },
      ],
      voicePromptEn: 'Rather than measuring only memory, modern assessments should reward critical thinking and practical application.',
      voicePromptVi: 'Thay vì chỉ đo trí nhớ, đánh giá hiện đại nên khuyến khích tư duy phản biện và ứng dụng thực tiễn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hội thảo cải cách giáo dục cùng Hiệu trưởng Daniel!', en: 'Day 7: Role-play an education panel with Principal Daniel!' },
      speedDrill: [
        {
          id: 'w238-sd1',
          questionEn: 'What is the main drawback of relying heavily on rote memorization?',
          questionVi: 'Nhược điểm chính của việc quá phụ thuộc vào học vẹt là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Students may pass exams yet struggle to apply knowledge when real-world problems have no single answer.',
          hintVi: 'Nhấn mạnh việc khó áp dụng vào vấn đề thực tế mở.',
        },
        {
          id: 'w238-sd2',
          questionEn: 'Why should societies value vocational training as much as university degrees?',
          questionVi: 'Tại sao xã hội nên coi trọng đào tạo nghề ngang với bằng đại học?',
          responseSeconds: 6,
          modelAnswerEn: 'Because skilled trades and apprenticeships drive essential industries and offer strong employability.',
          hintVi: 'Dùng "apprenticeships" và "employability".',
        },
        {
          id: 'w238-sd3',
          questionEn: 'How do micro-credentials support lifelong learning?',
          questionVi: 'Chứng chỉ ngắn hạn hỗ trợ học tập suốt đời như thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'They allow working adults to reskill quickly in specific areas without quitting their jobs.',
          hintVi: 'Dùng "reskill" và "working adults".',
        },
        {
          id: 'w238-sd4',
          questionEn: 'Can AI tutors replace classroom teachers?',
          questionVi: 'Gia sư AI có thể thay thế giáo viên trên lớp không?',
          responseSeconds: 6,
          modelAnswerEn: 'While AI personalizes practice, it cannot substitute for human mentorship and emotional encouragement.',
          hintVi: 'Dùng "While...", "personalize", "human mentorship".',
        },
        {
          id: 'w238-sd5',
          questionEn: 'Who should pay for workforce reskilling—workers, companies, or governments?',
          questionVi: 'Ai nên chi trả cho việc tái đào tạo lao động—người lao động, công ty hay nhà nước?',
          responseSeconds: 6,
          modelAnswerEn: 'It should be a shared investment, with employers subsidizing job-specific training and public programs supporting transitions.',
          hintVi: 'Dùng "shared investment" và "subsidize".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week238-roleplay',
      title: { vi: 'Nhập vai: Tọa đàm cải cách chương trình học', en: 'Role-Play: Curriculum Reform Panel' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Hiệu trưởng Daniel', en: '8-turn panel discussion with Principal Daniel' },
      goal: {
        vi: 'Tranh luận xây dựng về cân bằng giữa thi cử, kỹ năng nghề và công nghệ trong nhà trường.',
        en: 'Debate constructively on balancing exams, vocational pathways, and EdTech in schools.',
      },
      intro: {
        vi: 'Bạn tham gia tọa đàm giáo dục cùng Hiệu trưởng Daniel để góp ý cho kế hoạch đổi mới chương trình trung học và hướng nghiệp.',
        en: 'You are on an education panel with Principal Daniel discussing how to modernize high school curricula and career guidance.',
      },
      vocab: [
        { en: 'career readiness', ipa: '/kəˈrɪr ˈred.i.nəs/', vi: 'sự sẵn sàng cho nghề nghiệp', example: 'Career readiness includes communication and adaptability as well as technical skills.', exampleVi: 'Sự sẵn sàng nghề nghiệp bao gồm giao tiếp, thích nghi bên cạnh kỹ năng chuyên môn.' },
      ],
      patterns: [
        {
          en: 'To the extent that [exams] measure [core literacy], they are useful, provided we also assess [applied projects].',
          vi: 'Ở mức độ [thi cử] đo lường [nền tảng cơ bản], chúng hữu ích, miễn là ta cũng đánh giá [dự án ứng dụng].',
        },
      ],
      pronunciation: [
        {
          sound: 'career readiness · curriculum',
          ipa: '/kəˈrɪr ˈred.i.nəs · kəˈrɪk.jə.ləm/',
          tip: { vi: 'Giữ nhịp nói đĩnh đạc, ngắt nghỉ rõ giữa các ý đối chiếu.', en: 'Maintain a composed pace and pause cleanly between contrasting points.' },
          example: 'career readiness · curriculum · employability',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'As we redesign our high school curriculum, some parents worry that reducing standardized testing will lower academic standards.' },
        { speaker: 'B', text: 'To the extent that tests ensure a baseline, they help, yet pairing them with project-based pedagogy builds deeper critical thinking.' },
        { speaker: 'A', text: 'And what about students who prefer hands-on trades over university?' },
        { speaker: 'B', text: 'It is high time we offered respected apprenticeships and micro-credentials right alongside academic tracks.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Daniel và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Daniel and self-assess.' },
      ],
      voicePromptEn: 'Combining core academic benchmarks with vocational apprenticeships and digital literacy gives every student real career readiness.',
      voicePromptVi: 'Kết hợp chuẩn học thuật cốt lõi với học việc nghề và năng lực số giúp mọi học sinh thực sự sẵn sàng cho nghề nghiệp.',
      nextDayTeaser: { vi: 'Tuần 239: Báo chí, Thiên kiến & Phòng vang thông tin!', en: 'Week 239: Journalism, Bias & Echo Chambers!' },
      rolePlay: {
        scenario: { vi: 'Tọa đàm cải cách chương trình trung học và hướng nghiệp cùng Hiệu trưởng Daniel.', en: 'High school curriculum reform panel with Principal Daniel.' },
        partnerName: 'Daniel',
        learnerRole: 'Chuyên gia giáo dục & Đại diện phụ huynh (Education Advisor)',
        lines: [
          { speaker: 'partner', en: 'Thanks for joining our curriculum panel. Many parents worry that cutting back on standardized testing might weaken academic rigor. What is your view?', vi: 'Cảm ơn bạn đã tham gia tọa đàm. Nhiều phụ huynh lo giảm thi chuẩn hóa sẽ làm giảm chất lượng học thuật. Quan điểm của bạn thế nào?' },
          { speaker: 'learner', en: 'To the extent that standardized tests provide a fair benchmark, they are useful; however, overrelying on rote memorization hurts critical thinking.', vi: 'Ở mức độ các bài thi chuẩn hóa tạo thước đo công bằng, chúng hữu ích; tuy nhiên quá phụ thuộc vào học vẹt sẽ làm hại tư duy phản biện.', hint: { vi: 'Dùng "To the extent that...", "rote memorization", "critical thinking".', en: 'Use "To the extent that...", "rote memorization", and "critical thinking".' } },
          { speaker: 'partner', en: 'That is a balanced distinction. How should we prepare students for careers that may not even exist yet?', vi: 'Phân biệt rất hợp lý. Vậy ta nên chuẩn bị cho học sinh thế nào trước những nghề nghiệp thậm chí chưa xuất hiện?' },
          { speaker: 'learner', en: 'Given how quickly tools become obsolete, pedagogy should prioritize adaptability, problem-solving, and lifelong learning habits.', vi: 'Xét việc công cụ nhanh lỗi thời, phương pháp sư phạm nên ưu tiên khả năng thích nghi, giải quyết vấn đề và thói quen học suốt đời.', hint: { vi: 'Dùng "Given how quickly...", "obsolete", "adaptability".', en: 'Use "Given how quickly...", "obsolete", and "adaptability".' } },
          { speaker: 'partner', en: 'We are also debating whether to expand vocational pathways. Do you think families will embrace them?', vi: 'Chúng tôi cũng đang bàn mở rộng hướng đào tạo nghề. Bạn có nghĩ các gia đình sẽ đón nhận không?' },
          { speaker: 'learner', en: 'It is high time we stopped treating vocational training as second-best; paid apprenticeships build strong employability without heavy debt.', vi: 'Đã đến lúc ta ngừng coi đào tạo nghề là lựa chọn hạng hai; chương trình học việc có lương tạo năng lực nghề nghiệp vững mà không gánh nợ lớn.', hint: { vi: 'Dùng "It is high time...", "vocational", "apprenticeships".', en: 'Use "It is high time...", "vocational", and "apprenticeships".' } },
          { speaker: 'partner', en: 'Finally, should we move more classes online using AI tutors?', vi: 'Cuối cùng, chúng ta có nên chuyển nhiều lớp sang trực tuyến với gia sư AI hơn không?' },
          { speaker: 'learner', en: 'While adaptive tools personalize practice, they cannot substitute for human mentorship, and we must bridge the digital divide first.', vi: 'Dù công cụ thích ứng cá nhân hóa việc luyện tập, chúng không thể thay thế sự cố vấn của con người, và ta cần thu hẹp khoảng cách số trước.', hint: { vi: 'Dùng "While...", "human mentorship", "digital divide".', en: 'Use "While...", "human mentorship", and "digital divide".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w238-c1', label: { vi: 'Lập luận sắc bén & rào đón B2', en: 'Nuanced B2 hedging & contrast' }, description: { vi: 'Dùng chuẩn "To the extent that...", "It is high time...", "Given how...".', en: 'Used B2 hedging and conditional/time structures accurately.' }, maxPoints: 5 },
        { id: 'w238-c2', label: { vi: 'Từ vựng giáo dục học thuật', en: 'Academic education vocabulary' }, description: { vi: 'Vận dụng tự nhiên "rote memorization", "pedagogy", "apprenticeships", "digital divide".', en: 'Applied curriculum and workforce terms accurately.' }, maxPoints: 5 },
        { id: 'w238-c3', label: { vi: 'Phát âm & nhịp điệu tọa đàm', en: 'Pronunciation & panel delivery' }, description: { vi: 'Nhấn đúng trọng âm "curriculum", "vocational", "adaptability".', en: 'Accurate multi-syllable stress and confident pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_239 = buildWeekLessons({
  weekNumber: 239,
  level: 'Level B1→B2',
  weekTitleVi: 'Báo chí, Thiên kiến & Phòng vang thông tin',
  weekTitleEn: 'Journalism, Bias & Echo Chambers',
  days: [
    {
      dayNumber: 1,
      slug: 'media-bias-echo-chambers',
      title: { vi: 'Thiên kiến truyền thông & Phòng vang thông tin', en: 'Media Bias & Digital Echo Chambers' },
      subtitle: { vi: 'echo chamber, confirmation bias, algorithm, sensationalism, credibility', en: 'Analyze how algorithms shape what news we see and trust' },
      goal: {
        vi: 'Giải thích cơ chế hình thành phòng vang thông tin và cách thuật toán khuếch đại thiên kiến xác nhận.',
        en: 'Explain how echo chambers form and how algorithms amplify confirmation bias.',
      },
      intro: {
        vi: 'Tuần 239 đi sâu vào đạo đức báo chí và tiêu thụ tin tức: vì sao hai người đọc cùng một mạng xã hội lại sống trong hai thực tại thông tin hoàn toàn khác nhau?',
        en: 'Week 239 explores journalism and information ethics: why can two people on the same platform inhabit completely different news realities?',
      },
      vocab: [
        { en: 'echo chamber', ipa: '/ˈek.oʊ ˌtʃeɪm.bɚ/', vi: 'phòng vang thông tin (chỉ nghe ý kiến giống mình)', example: 'Social feeds easily trap users inside an ideological echo chamber.', exampleVi: 'Bảng tin mạng xã hội dễ nhốt người dùng vào một phòng vang ý thức hệ.' },
        { en: 'confirmation bias', ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən ˈbaɪ.əs/', vi: 'thiên kiến xác nhận (chỉ tin điều hợp ý mình)', example: 'Confirmation bias makes us share headlines that flatter our existing views.', exampleVi: 'Thiên kiến xác nhận khiến ta chia sẻ những tiêu đề củng cố quan điểm sẵn có.' },
        { en: 'sensationalism', ipa: '/senˈseɪ.ʃən.əl.ɪ.zəm/', vi: 'lối đưa tin giật gân câu view', example: 'Sensationalism boosts clicks in the short term while eroding public trust.', exampleVi: 'Lối đưa tin giật gân tăng lượt nhấp ngắn hạn nhưng làm xói mòn niềm tin công chúng.' },
        { en: 'credibility', ipa: '/ˌkred.əˈbɪl.ə.t̬i/', vi: 'độ uy tín, đáng tin cậy', example: 'A newsroom’s credibility depends on transparent corrections when errors occur.', exampleVi: 'Uy tín của một tòa soạn phụ thuộc vào việc đính chính minh bạch khi có sai sót.' },
        { en: 'algorithm', ipa: '/ˈæl.ɡə.rɪ.ðəm/', vi: 'thuật toán gợi ý nội dung', example: 'Engagement-driven algorithms tend to reward outrage over nuance.', exampleVi: 'Thuật toán tối ưu tương tác thường ưu ái sự phẫn nộ hơn là phân tích đa chiều.' },
      ],
      patterns: [
        {
          en: 'The more [an algorithm optimizes for outrage], the deeper [users sink into echo chambers].',
          vi: '[Thuật toán càng tối ưu cho sự phẫn nộ], [người dùng càng lún sâu vào phòng vang thông tin].',
          note: { vi: 'So sánh kép "The more..., the + adj-er..." rất hiệu quả khi phân tích nhân quả.', en: 'Double comparatives express clear cause-and-effect escalation.' },
        },
        {
          en: 'What appears to be [objective reporting] is often shaped by [confirmation bias].',
          vi: 'Điều tưởng như là [tường thuật khách quan] thường bị chi phối bởi [thiên kiến xác nhận].',
        },
      ],
      pronunciation: [
        {
          sound: 'credibility · algorithm',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i · ˈæl.ɡə.rɪ.ðəm/',
          tip: { vi: 'Trong "algorithm", âm "th" đọc hữu thanh /ð/: AL-gờ-ri-đầm.', en: 'Use a voiced /ð/ in AL-guh-ri-thuhm.' },
          example: 'algorithm · credibility · sensationalism',
        },
      ],
      audioLines: [
        'Modern readers have access to more information than any previous generation, yet shared facts feel harder to find.',
        'The more engagement-driven algorithms reward outrage, the deeper users sink into digital echo chambers.',
        'At the same time, confirmation bias nudges us to trust sources that confirm what we already believe.',
        'When outlets chase clicks through sensationalism, long-term journalistic credibility suffers.',
        'Breaking out of an echo chamber therefore begins with noticing our own emotional reactions to headlines.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cấu trúc so sánh kép "The more..., the deeper...".', en: 'Listen to the 5 lines and practice the double comparative.' },
        { vi: 'Thu âm 3 câu nói về cách bạn nhận diện tin giật gân trên mạng.', en: 'Record 3 sentences on how you spot sensationalism online.' },
      ],
      voicePromptEn: 'The more algorithms reward outrage and sensationalism, the deeper readers sink into echo chambers.',
      voicePromptVi: 'Thuật toán càng ưu ái sự phẫn nộ và giật gân, độc giả càng lún sâu vào phòng vang thông tin.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận giữa biên tập viên báo chí và chuyên gia kiểm chứng thông tin!', en: 'Day 2: Listening to a news editor and a fact-checker!' },
    },
    {
      dayNumber: 2,
      slug: 'fact-checking-editorial-standards',
      title: { vi: 'Kiểm chứng thông tin & Chuẩn mực tòa soạn', en: 'Fact-Checking & Editorial Standards' },
      subtitle: { vi: 'verify, anonymous source, clickbait, misinformation, accountability', en: 'Listen to how journalists balance speed with accuracy' },
      goal: {
        vi: 'Nghe hiểu quy trình kiểm chứng tin tức và sự đánh đổi giữa tốc độ đưa tin với độ chính xác.',
        en: 'Understand newsroom verification standards and the trade-off between speed and accuracy.',
      },
      intro: {
        vi: 'Trong kỷ nguyên tin nóng từng giây, một bài báo chậm 30 phút có thể mất độc giả, nhưng đăng sai sự thật sẽ mất uy tín mãi mãi.',
        en: 'In breaking-news culture, publishing thirty minutes late loses clicks, yet publishing a falsehood destroys trust.',
      },
      vocab: [
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'xác minh, kiểm chứng', example: 'Reporters must verify claims with at least two independent sources.', exampleVi: 'Phóng viên phải xác minh thông tin qua ít nhất hai nguồn độc lập.' },
        { en: 'misinformation', ipa: '/ˌmɪs.ɪn.fɚˈmeɪ.ʃən/', vi: 'thông tin sai lệch (vô ý hoặc cố ý lan truyền)', example: 'Rapid fact-checking slows down viral misinformation during elections.', exampleVi: 'Kiểm chứng nhanh giúp làm chậm thông tin sai lệch lan truyền trong kỳ bầu cử.' },
        { en: 'clickbait', ipa: '/ˈklɪk.beɪt/', vi: 'tiêu đề câu nhấp chuột', example: 'Clickbait headlines exaggerate minor studies into dramatic breakthroughs.', exampleVi: 'Tiêu đề câu view thổi phồng các nghiên cứu nhỏ thành đột phá chấn động.' },
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'trách nhiệm giải trình', example: 'Public accountability separates professional journalism from anonymous rumors.', exampleVi: 'Trách nhiệm giải trình công khai phân biệt báo chí chuyên nghiệp với tin đồn ẩn danh.' },
      ],
      patterns: [
        {
          en: 'Would that [readers] valued [verified accuracy] over [breaking speed], [clickbait] would lose its appeal.',
          vi: 'Giá mà [độc giả] coi trọng [độ chính xác được kiểm chứng] hơn [tốc độ tin nóng], [tiêu đề câu view] sẽ mất sức hút.',
        },
        {
          en: 'Before sharing [a dramatic claim], it is worth checking [who funded or originally published it].',
          vi: 'Trước khi chia sẻ [một tuyên bố gây sốc], ta nên kiểm tra [ai tài trợ hoặc đăng tải nó đầu tiên].',
        },
      ],
      pronunciation: [
        {
          sound: 'verify · accountability',
          ipa: '/ˈver.ə.faɪ · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Trong "verify", nhấn âm đầu VER: VE-rờ-fai.', en: 'Stress VER in VER-uh-fy.' },
          example: 'verify · misinformation · accountability',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'When a story breaks online, editors face huge pressure to publish first before competitors steal the traffic.' },
        { speaker: 'B', text: 'I understand the commercial pressure, yet skipping verification turns a newsroom into a rumor mill.' },
        { speaker: 'A', text: 'How do you handle fast-moving events when official data is still incomplete?' },
        { speaker: 'B', text: 'We state clearly what is verified, what remains unconfirmed, and never disguise speculation as fact.' },
        { speaker: 'A', text: 'Does that transparency actually keep readers loyal?' },
        { speaker: 'B', text: 'Yes—in a sea of clickbait, accountability is the one asset readers are willing to pay for.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 3 câu.', en: 'Listen to the dialogue and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu về thói quen kiểm chứng tin tức trước khi chia sẻ.', en: 'Say 2 sentences about checking claims before sharing.' },
      ],
      voicePromptEn: 'In a sea of clickbait and misinformation, transparent verification and accountability are what earn reader trust.',
      voicePromptVi: 'Giữa biển tin câu view và thông tin sai lệch, sự kiểm chứng minh bạch và trách nhiệm giải trình mới tạo được niềm tin độc giả.',
      nextDayTeaser: { vi: 'Ngày 3: Mô hình tài trợ báo chí & Sự độc lập biên tập!', en: 'Day 3: Media funding models & editorial independence!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w239d2-q1',
            question: { vi: 'Áp lực thương mại nào được người A nhắc đến?', en: 'What commercial pressure does Speaker A mention?' },
            options: ['Printing costs', 'Publishing first before competitors take traffic', 'Hiring younger writers'],
            correctIndex: 1,
            explanation: { vi: 'Áp lực phải đăng bài trước đối thủ để không mất lượng truy cập.', en: 'The pressure to publish first before competitors steal traffic.' },
          },
          {
            id: 'w239d2-q2',
            question: { vi: 'Người B xử lý thế nào khi dữ liệu chính thức chưa đầy đủ?', en: 'How does Speaker B handle incomplete official data?' },
            options: ['Wait a full week', 'Clearly separate verified facts from unconfirmed details', 'Use anonymous social media posts'],
            correctIndex: 1,
            explanation: { vi: 'Nêu rõ điều gì đã xác minh, điều gì chưa xác nhận và không ngụy trang suy đoán thành sự thật.', en: 'State clearly what is verified and what remains unconfirmed.' },
          },
          {
            id: 'w239d2-q3',
            question: { vi: 'Theo người B, yếu tố nào khiến độc giả sẵn sàng trả tiền?', en: 'According to Speaker B, what makes readers willing to pay?' },
            options: ['Accountability', 'Shorter articles', 'Free gifts'],
            correctIndex: 0,
            explanation: { vi: 'Trách nhiệm giải trình (accountability) là tài sản khiến độc giả sẵn sàng trả phí.', en: 'Accountability is the asset readers are willing to pay for.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'media-funding-independence',
      title: { vi: 'Tài chính báo chí & Tính độc lập biên tập', en: 'Media Funding & Editorial Independence' },
      subtitle: { vi: 'paywall, ad-driven, public broadcaster, investigative, conflict of interest', en: 'Compare subscription, advertising, and public media models' },
      goal: {
        vi: 'So sánh các mô hình tài chính báo chí và rủi ro xung đột lợi ích.',
        en: 'Compare journalism business models and conflicts of interest.',
      },
      intro: {
        vi: 'Báo chí điều tra tốn kém thời gian và tiền bạc. Vậy ai trả tiền cho tin tức: quảng cáo, tường thu phí (paywall) hay ngân sách công?',
        en: 'Investigative reporting is expensive. Who pays for quality journalism: advertisers, subscribers, or public funding?',
      },
      vocab: [
        { en: 'paywall', ipa: '/ˈpeɪ.wɑːl/', vi: 'tường thu phí đọc báo trực tuyến', example: 'Paywalls sustain quality reporting, though they can limit access for lower-income readers.', exampleVi: 'Tường thu phí nuôi sống báo chí chất lượng nhưng có thể hạn chế người đọc thu nhập thấp.' },
        { en: 'investigative', ipa: '/ɪnˈves.tɪ.ɡeɪ.t̬ɪv/', vi: 'thuộc về điều tra (báo chí)', example: 'Investigative journalism uncovers corruption that press releases never mention.', exampleVi: 'Báo chí điều tra phanh phui tham nhũng mà thông cáo báo chí không bao giờ nhắc tới.' },
        { en: 'conflict of interest', ipa: '/ˌkɑːn.flɪkt əv ˈɪn.trəst/', vi: 'xung đột lợi ích', example: 'Accepting sponsorships from firms you cover creates an obvious conflict of interest.', exampleVi: 'Nhận tài trợ từ chính công ty mình đưa tin tạo ra xung đột lợi ích rõ ràng.' },
        { en: 'public broadcaster', ipa: '/ˈpʌb.lɪk ˈbrɑːd.kæs.tɚ/', vi: 'đài truyền thông công lập', example: 'Independent public broadcasters aim to inform citizens rather than maximize ad revenue.', exampleVi: 'Đài công lập độc lập hướng tới thông tin cho công dân thay vì tối đa hóa doanh thu quảng cáo.' },
      ],
      patterns: [
        {
          en: 'Regardless of [how a newsroom is funded], [editorial independence] must remain insulated from [commercial pressure].',
          vi: 'Bất kể [tòa soạn được cấp vốn thế nào], [sự độc lập biên tập] phải được tách biệt khỏi [áp lực thương mại].',
        },
      ],
      pronunciation: [
        {
          sound: 'investigative /ɪnˈves.tɪ.ɡeɪ.t̬ɪv/',
          ipa: '/ɪnˈves.tɪ.ɡeɪ.t̬ɪv/',
          tip: { vi: 'Nhấn âm 2 VES: in-VES-tờ-gây-tiv.', en: 'Stress VES: in-VES-tuh-gay-tiv.' },
          example: 'investigative · paywall · conflict of interest',
        },
      ],
      audioLines: [
        'Quality investigative reporting takes months of research, yet advertising revenue alone rarely covers the cost.',
        'While paywalls help newsrooms survive, they also create a gap where accurate news sits behind a fee while rumors stay free.',
        'Public broadcasters can fill that gap, provided they maintain strict editorial independence.',
        'Regardless of the funding model, newsrooms must disclose any potential conflict of interest.',
        'Ultimately, an informed democracy depends on citizens valuing journalism enough to support it.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "Regardless of..., ... must remain...".', en: 'Listen and practice "Regardless of..., ... must remain...".' },
        { vi: 'Nói 2 câu so sánh ưu/nhược điểm của paywall.', en: 'Say 2 sentences weighing one pro and one con of paywalls.' },
      ],
      voicePromptEn: 'Regardless of the funding model, investigative journalism must remain free from conflicts of interest.',
      voicePromptVi: 'Bất kể mô hình tài chính nào, báo chí điều tra phải tách biệt khỏi các xung đột lợi ích.',
      nextDayTeaser: { vi: 'Ngày 4: Năng lực truyền thông (Media Literacy) cho công dân số!', en: 'Day 4: Building media literacy for everyday readers!' },
    },
    {
      dayNumber: 4,
      slug: 'media-literacy-habits',
      title: { vi: 'Năng lực đọc hiểu truyền thông (Media Literacy)', en: 'Media Literacy in Everyday Life' },
      subtitle: { vi: 'media literacy, lateral reading, primary source, framing, nuance', en: 'Practical habits to evaluate claims and framing' },
      goal: {
        vi: 'Áp dụng các kỹ năng đọc hiểu truyền thông như đọc chéo nguồn và nhận diện cách đóng khung thông tin.',
        en: 'Apply media literacy habits such as lateral reading and spotting framing.',
      },
      intro: {
        vi: 'Thay vì chỉ đòi hỏi nền tảng kiểm duyệt, bản thân người đọc cũng cần kỹ năng "lateral reading" (đọc chéo nhiều nguồn) để tự bảo vệ mình.',
        en: 'Beyond platform regulation, everyday readers need practical habits like lateral reading to evaluate claims independently.',
      },
      vocab: [
        { en: 'media literacy', ipa: '/ˈmiː.di.ə ˈlɪt̬.ɚ.ə.si/', vi: 'năng lực đọc hiểu và đánh giá truyền thông', example: 'Teaching media literacy in high school helps teens spot manipulated charts.', exampleVi: 'Dạy năng lực truyền thông ở trường trung học giúp học sinh nhận ra biểu đồ bị bóp méo.' },
        { en: 'framing', ipa: '/ˈfreɪ.mɪŋ/', vi: 'cách đóng khung, dẫn dắt góc nhìn câu chuyện', example: 'Notice how framing—calling a fee a "tax" or an "investment"—shapes public mood.', exampleVi: 'Hãy để ý cách đóng khung—gọi một khoản phí là "thuế" hay "đầu tư"—định hình tâm lý công chúng.' },
        { en: 'primary source', ipa: '/ˈpraɪ.mer.i sɔːrs/', vi: 'nguồn gốc ban đầu (văn bản gốc, dữ liệu gốc)', example: 'Reading the primary source often reveals nuances omitted by social summaries.', exampleVi: 'Đọc nguồn gốc ban đầu thường hé lộ những sắc thái bị tóm tắt mạng xã hội lược bỏ.' },
        { en: 'nuance', ipa: '/ˈnuː.ɑːns/', vi: 'sắc thái tinh tế, chi tiết đa chiều', example: 'Complex social issues rarely survive when squeezed into a ten-second clip.', exampleVi: 'Các vấn đề xã hội phức tạp hiếm khi giữ được sắc thái đa chiều khi bị nén vào clip 10 giây.' },
      ],
      patterns: [
        {
          en: 'Instead of accepting [a viral summary] at face value, [media-literate readers] trace [the primary source].',
          vi: 'Thay vì tin ngay [bản tóm tắt lan truyền], [người đọc có năng lực truyền thông] truy về [nguồn gốc ban đầu].',
        },
      ],
      pronunciation: [
        {
          sound: 'nuance /ˈnuː.ɑːns/',
          ipa: '/ˈnuː.ɑːns/',
          tip: { vi: 'Hai âm tiết rõ: NOO-ahns.', en: 'Two clear syllables: NOO-ahns.' },
          example: 'nuance · framing · media literacy',
        },
      ],
      audioLines: [
        'Media literacy is not about becoming cynical; it is about asking better questions.',
        'Instead of accepting a viral post at face value, skilled readers practice lateral reading across independent outlets.',
        'They also watch for framing—how word choice nudges us to feel anger or sympathy before we see the evidence.',
        'Checking the primary source often restores nuance that dramatic headlines strip away.',
        'In short, slowing down for thirty seconds before sharing can stop misinformation in its tracks.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "accept ... at face value".', en: 'Listen and practice the idiom "accept ... at face value".' },
        { vi: 'Nói 2 câu giải thích vì sao cần đọc nguồn gốc (primary source).', en: 'Say 2 sentences explaining why checking primary sources matters.' },
      ],
      voicePromptEn: 'Instead of accepting headlines at face value, media-literate readers check primary sources and watch for framing.',
      voicePromptVi: 'Thay vì tin ngay các tiêu đề, người đọc có năng lực truyền thông kiểm tra nguồn gốc và để ý cách đóng khung thông tin.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về đạo đức truyền thông!', en: 'Day 5: 1-minute talk on media ethics and echo chambers!' },
    },
    {
      dayNumber: 5,
      slug: 'journalism-ethics-monologue',
      title: { vi: 'Bài nói 1 phút: Thoát khỏi phòng vang thông tin', en: '1-Minute Talk: Escaping Echo Chambers' },
      subtitle: { vi: 'at face value, by contrast, equally crucial, in summary', en: 'Deliver a 1-minute B2 talk on media trust and literacy' },
      goal: {
        vi: 'Trình bày bài nói 1 phút về mối liên hệ giữa thuật toán, báo chí có trách nhiệm và năng lực đọc hiểu của công dân.',
        en: 'Deliver a 1-minute talk linking algorithms, accountable journalism, and citizen media literacy.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn tổng hợp góc nhìn cá nhân và hệ thống về báo chí và mạng xã hội thành một bài nói 1 phút sắc nét.',
        en: 'Day 5 synthesizes both platform design and personal habits into a crisp 1-minute B2 talk.',
      },
      vocab: [
        { en: 'polarize', ipa: '/ˈpoʊ.lə.raɪz/', vi: 'gây phân cực ý kiến', example: 'Sensational commentary tends to polarize communities rather than clarify policy.', exampleVi: 'Bình luận giật gân có xu hướng gây phân cực cộng đồng thay vì làm rõ chính sách.' },
      ],
      patterns: [
        {
          en: 'By contrast, [accountable journalism] slows down to [verify claims and preserve nuance].',
          vi: 'Ngược lại, [báo chí có trách nhiệm] đi chậm lại để [xác minh thông tin và giữ gìn sắc thái đa chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'polarize · by contrast',
          ipa: '/ˈpoʊ.lə.raɪz · baɪ ˈkɑːn.træst/',
          tip: { vi: 'Trong "contrast" (danh từ), nhấn âm đầu KON: by KON-trast.', en: 'Stress the first syllable in the noun: by KON-trast.' },
          example: 'polarize · by contrast · nuance',
        },
      ],
      audioLines: [
        'Digital platforms promise connection, yet they frequently polarize public debate.',
        'The more algorithms reward outrage, the easier it becomes for confirmation bias to trap us in echo chambers.',
        'By contrast, accountable journalism slows down to verify claims, disclose conflicts of interest, and preserve nuance.',
        'Equally crucial is teaching media literacy so citizens do not accept viral framing at face value.',
        'In summary, healthy public debate requires both trustworthy newsrooms and curious, skeptical readers.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý cách chuyển ý với "By contrast" và "Equally crucial".', en: 'Listen and track transitions like "By contrast" and "Equally crucial".' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted talk.' },
      ],
      voicePromptEn: 'Healthy public debate requires both accountable journalism and media-literate citizens who question viral framing.',
      voicePromptVi: 'Tranh luận công chúng lành mạnh đòi hỏi cả báo chí có trách nhiệm lẫn công dân biết đọc hiểu và đặt câu hỏi trước thông tin lan truyền.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 239!', en: 'Day 6: Pronunciation clinic & Week 239 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week239-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Chuẩn hóa phát âm & trả lời nhanh 5 câu hỏi về báo chí', en: 'Polish pronunciation and answer 5 rapid journalism questions' },
      goal: {
        vi: 'Phát âm chuẩn các từ khó về truyền thông và phản xạ trả lời B2 trong 6 giây.',
        en: 'Pronounce key media terms cleanly and deliver 6-second B2 answers.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện phát âm chính xác thuật ngữ báo chí rồi trả lời nhanh 5 câu hỏi phản xạ.',
        en: 'Today we refine media terminology before running 5 rapid-fire B2 questions.',
      },
      vocab: [
        { en: 'editorial', ipa: '/ˌed.ɪˈtɔːr.i.əl/', vi: 'thuộc về biên tập / bài xã luận', example: 'Editorial decisions should never be dictated by advertisers.', exampleVi: 'Quyết định biên tập không bao giờ nên bị nhà quảng cáo chi phối.' },
      ],
      patterns: [
        {
          en: 'While [speed] wins attention, [verification] builds lasting credibility.',
          vi: 'Trong khi [tốc độ] thu hút sự chú ý, [sự kiểm chứng] mới xây dựng uy tín lâu dài.',
        },
      ],
      pronunciation: [
        {
          sound: 'editorial · sensationalism · credibility',
          ipa: '/ˌed.ɪˈtɔːr.i.əl · senˈseɪ.ʃən.əl.ɪ.zəm · ˌkred.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Giữ rõ âm /tɔːr/ trong e-di-TOR-i-uhl.', en: 'Keep /tɔːr/ clear in ed-i-TOR-i-uhl.' },
          example: 'editorial · sensationalism · credibility',
        },
      ],
      audioLines: [
        'Confirmation bias shapes what we click and share.',
        'Paywalls protect editorial independence yet limit open access.',
        'Media literacy helps readers look past sensational framing.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với lập luận súc tích.', en: 'Complete all 5 Speed Drill prompts concisely.' },
      ],
      voicePromptEn: 'While speed wins temporary clicks, transparent verification is what builds lasting credibility.',
      voicePromptVi: 'Trong khi tốc độ mang lại lượt nhấp tạm thời, sự kiểm chứng minh bạch mới xây dựng uy tín lâu dài.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp biên tập viên cùng Tổng biên tập Elena!', en: 'Day 7: Role-play an editorial meeting with Editor Elena!' },
      speedDrill: [
        {
          id: 'w239-sd1',
          questionEn: 'How do social media algorithms contribute to echo chambers?',
          questionVi: 'Thuật toán mạng xã hội góp phần tạo ra phòng vang thông tin như thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'They feed users content similar to what they already engage with, isolating them from opposing viewpoints.',
          hintVi: 'Nhắc đến việc gợi ý nội dung tương đồng và cô lập góc nhìn đối lập.',
        },
        {
          id: 'w239-sd2',
          questionEn: 'Why is confirmation bias risky when reading breaking news?',
          questionVi: 'Tại sao thiên kiến xác nhận lại rủi ro khi đọc tin nóng?',
          responseSeconds: 6,
          modelAnswerEn: 'Because it tempts us to share unverified claims simply because they match our beliefs.',
          hintVi: 'Dùng "unverified claims" và "match our beliefs".',
        },
        {
          id: 'w239-sd3',
          questionEn: 'What is one drawback of paywalls for the general public?',
          questionVi: 'Một hạn chế của tường thu phí (paywall) đối với công chúng là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Quality reporting gets locked behind a fee while free misinformation spreads unchecked.',
          hintVi: 'Đối chiếu tin chất lượng bị thu phí với tin sai lệch miễn phí.',
        },
        {
          id: 'w239-sd4',
          questionEn: 'How can an everyday reader check whether a viral post is misleading?',
          questionVi: 'Một người đọc bình thường có thể kiểm tra bài đăng lan truyền có gây hiểu lầm không bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'By practicing lateral reading, checking primary sources, and watching for emotional framing.',
          hintVi: 'Dùng "primary sources" và "framing".',
        },
        {
          id: 'w239-sd5',
          questionEn: 'Why must newsrooms disclose potential conflicts of interest?',
          questionVi: 'Tại sao tòa soạn phải công khai các xung đột lợi ích tiềm ẩn?',
          responseSeconds: 6,
          modelAnswerEn: 'Because transparency protects editorial credibility and lets readers judge fairness for themselves.',
          hintVi: 'Dùng "transparency" và "credibility".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week239-roleplay',
      title: { vi: 'Nhập vai: Cuộc họp đạo đức tòa soạn', en: 'Role-Play: Newsroom Ethics Meeting' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Tổng biên tập Elena', en: '8-turn editorial ethics discussion with Editor Elena' },
      goal: {
        vi: 'Tranh luận về việc đăng tin nhanh hay chờ xác minh, đặt tiêu đề không câu view và minh bạch tài trợ.',
        en: 'Debate breaking-news verification, avoiding clickbait, and disclosing sponsors.',
      },
      intro: {
        vi: 'Bạn là phóng viên điều tra đang họp với Tổng biên tập Elena về một tin nóng liên quan đến một công ty công nghệ lớn—cũng là nhà tài trợ quảng cáo của báo.',
        en: 'You are an investigative reporter meeting Editor Elena about a breaking story involving a major tech firm that also advertises with your outlet.',
      },
      vocab: [
        { en: 'retraction', ipa: '/rɪˈtræk.ʃən/', vi: 'lời đính chính, rút lại bài viết sai', example: 'Publishing an unverified scoop risks an embarrassing retraction tomorrow.', exampleVi: 'Đăng tin độc quyền chưa xác minh dễ dẫn đến việc phải đính chính bẽ bàng ngày mai.' },
      ],
      patterns: [
        {
          en: 'The more we [compromise on verification], the faster we [erode our readers’ trust].',
          vi: 'Chúng ta càng [nhân nhượng trong khâu xác minh], chúng ta càng nhanh [làm xói mòn niềm tin độc giả].',
        },
      ],
      pronunciation: [
        {
          sound: 'retraction · investigative · credibility',
          ipa: '/rɪˈtræk.ʃən · ɪnˈves.tɪ.ɡeɪ.t̬ɪv · ˌkred.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Giữ giọng chuyên nghiệp, kiên quyết nhưng tôn trọng.', en: 'Keep a principled, professional tone.' },
          example: 'retraction · investigative · credibility',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Rival blogs are already posting rumors about the data leak. Should we publish our draft now?' },
        { speaker: 'B', text: 'The more we rush past verification, the faster we risk a retraction and lose credibility.' },
        { speaker: 'A', text: 'Fair enough. Also, the marketing team reminded me that the firm buys ad space here.' },
        { speaker: 'B', text: 'Regardless of ad revenue, editorial independence requires disclosing any conflict of interest and reporting fairly.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Elena và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'Regardless of commercial pressure, editorial independence and transparent verification must come before breaking-news speed.',
      voicePromptVi: 'Bất kể áp lực thương mại, sự độc lập biên tập và xác minh minh bạch phải đặt lên trước tốc độ tin nóng.',
      nextDayTeaser: { vi: 'Tuần 240: Già hóa dân số & Khoảng cách thế hệ!', en: 'Week 240: Aging Populations & Generational Shifts!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp tòa soạn về tin nóng chưa kiểm chứng và xung đột lợi ích với Tổng biên tập Elena.', en: 'Newsroom ethics meeting on verification and ad conflicts with Editor Elena.' },
        partnerName: 'Elena',
        learnerRole: 'Phóng viên điều tra (Investigative Reporter)',
        lines: [
          { speaker: 'partner', en: 'Come in. Rival sites are already running sensational posts about the data breach. Should we push our draft live now?', vi: 'Mời vào. Các trang đối thủ đã đăng bài giật gân về vụ rò rỉ dữ liệu rồi. Ta có nên đăng bản nháp ngay không?' },
          { speaker: 'learner', en: 'I know speed matters, yet the more we rush past verification, the faster we erode our long-term credibility.', vi: 'Tôi biết tốc độ quan trọng, nhưng ta càng bỏ qua khâu xác minh thì càng nhanh làm xói mòn uy tín lâu dài.', hint: { vi: 'Dùng "The more..., the faster..." và "credibility".', en: 'Use "The more..., the faster..." and "credibility".' } },
          { speaker: 'partner', en: 'True—we do not want a retraction. Still, our digital team wants a sharper headline to beat the algorithm.', vi: 'Đúng—ta không muốn phải đính chính. Dù vậy, đội số hóa muốn một tiêu đề sắc hơn để thắng thuật toán.' },
          { speaker: 'learner', en: 'Clickbait framing might trigger confirmation bias and outrage, whereas accurate headlines preserve nuance and reader trust.', vi: 'Cách giật tít câu view có thể kích hoạt thiên kiến xác nhận và phẫn nộ, trong khi tiêu đề chuẩn xác giữ được sắc thái và niềm tin.', hint: { vi: 'Đối chiếu "clickbait framing" với "nuance".', en: 'Contrast clickbait framing with nuance.' } },
          { speaker: 'partner', en: 'Good point. There is one more issue: the tech firm involved is one of our biggest advertisers this quarter.', vi: 'Ý hay. Còn một vấn đề nữa: công ty công nghệ đó là một trong những nhà quảng cáo lớn nhất quý này.' },
          { speaker: 'learner', en: 'Regardless of ad revenue, editorial independence means we cannot let sponsors soften investigative reporting—we must disclose any conflict of interest.', vi: 'Bất kể doanh thu quảng cáo, độc lập biên tập nghĩa là ta không thể để nhà tài trợ làm nhẹ bài điều tra—ta phải công khai mọi xung đột lợi ích.', hint: { vi: 'Dùng "Regardless of...", "editorial independence", "conflict of interest".', en: 'Use "Regardless of...", "editorial independence", and "conflict of interest".' } },
          { speaker: 'partner', en: 'Agreed. How can we help readers verify the technical claims themselves once we publish?', vi: 'Đồng ý. Khi đăng bài, ta giúp độc giả tự kiểm chứng các chi tiết kỹ thuật bằng cách nào?' },
          { speaker: 'learner', en: 'We can link directly to the primary sources and explain clearly what is verified versus what remains under investigation.', vi: 'Ta có thể gắn liên kết trực tiếp tới nguồn gốc ban đầu và giải thích rõ điều gì đã xác minh so với điều vẫn đang điều tra.', hint: { vi: 'Dùng "primary sources" và phân biệt đã xác minh / đang điều tra.', en: 'Mention linking primary sources and separating verified facts.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w239-c1', label: { vi: 'Lập luận đạo đức báo chí chuẩn B2', en: 'Principled B2 media ethics arguments' }, description: { vi: 'Dùng được "The more..., the...", "Regardless of...", "whereas".', en: 'Used B2 comparison and concession structures smoothly.' }, maxPoints: 5 },
        { id: 'w239-c2', label: { vi: 'Thuật ngữ truyền thông & kiểm chứng', en: 'Journalism & bias vocabulary' }, description: { vi: 'Vận dụng chuẩn "verification", "clickbait", "confirmation bias", "conflict of interest".', en: 'Applied media literacy and newsroom terms accurately.' }, maxPoints: 5 },
        { id: 'w239-c3', label: { vi: 'Phát âm & thái độ chuyên nghiệp', en: 'Pronunciation & professional tone' }, description: { vi: 'Nhấn chuẩn "credibility", "investigative", "editorial".', en: 'Accurate word stress and composed delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_240 = buildWeekLessons({
  weekNumber: 240,
  level: 'Level B1→B2',
  weekTitleVi: 'Già hóa dân số & Khoảng cách thế hệ',
  weekTitleEn: 'Aging Populations & Generational Shifts',
  days: [
    {
      dayNumber: 1,
      slug: 'demographic-shift-aging-society',
      title: { vi: 'Già hóa dân số & Áp lực nhân khẩu học', en: 'Demographic Shifts & Aging Societies' },
      subtitle: { vi: 'demographic, life expectancy, birth rate, pension, dependency ratio', en: 'Examine how longer lives and lower birth rates reshape society' },
      goal: {
        vi: 'Phân tích nguyên nhân già hóa dân số và tác động lên hệ thống hưu trí, y tế.',
        en: 'Analyze causes of demographic aging and its impact on pensions and healthcare.',
      },
      intro: {
        vi: 'Tuần 240 chuyển sang chủ đề nhân khẩu học: tuổi thọ tăng là thành tựu y học, nhưng tỷ lệ sinh giảm lại đặt gánh nặng lớn lên thế hệ lao động trẻ.',
        en: 'Week 240 explores demographics: rising life expectancy is a triumph, yet falling birth rates strain pension and care systems.',
      },
      vocab: [
        { en: 'demographic', ipa: '/ˌdem.əˈɡræf.ɪk/', vi: 'thuộc về nhân khẩu học', example: 'East Asia is experiencing one of the fastest demographic transitions in history.', exampleVi: 'Đông Á đang trải qua một trong những chuyển dịch nhân khẩu học nhanh nhất lịch sử.' },
        { en: 'life expectancy', ipa: '/ˈlaɪf ɪkˌspek.tən.si/', vi: 'tuổi thọ trung bình', example: 'Rising life expectancy means retirement often lasts twenty-five years or more.', exampleVi: 'Tuổi thọ tăng lên đồng nghĩa thời gian nghỉ hưu thường kéo dài 25 năm hoặc hơn.' },
        { en: 'birth rate', ipa: '/ˈbɝːθ reɪt/', vi: 'tỷ lệ sinh', example: 'High childcare and housing costs contribute to a declining birth rate.', exampleVi: 'Chi phí nuôi con và nhà ở cao góp phần làm tỷ lệ sinh suy giảm.' },
        { en: 'pension', ipa: '/ˈpen.ʃən/', vi: 'lương hưu, quỹ hưu trí', example: 'Fewer workers per retiree place growing pressure on public pension funds.', exampleVi: 'Ít người lao động trên mỗi người nghỉ hưu tạo áp lực ngày càng lớn lên quỹ lương hưu công.' },
        { en: 'dependency ratio', ipa: '/dɪˈpen.dən.si ˈreɪ.ʃi.oʊ/', vi: 'tỷ lệ người phụ thuộc trên lực lượng lao động', example: 'A rising dependency ratio forces governments to rethink tax and retirement policies.', exampleVi: 'Tỷ lệ phụ thuộc tăng buộc chính phủ phải xem xét lại chính sách thuế và nghỉ hưu.' },
      ],
      patterns: [
        {
          en: 'As [life expectancy] rises while [birth rates] fall, [pension systems] face unprecedented strain.',
          vi: 'Khi [tuổi thọ] tăng trong lúc [tỷ lệ sinh] giảm, [hệ thống hưu trí] đối mặt với áp lực chưa từng có.',
        },
        {
          en: 'Had [governments] invested earlier in [affordable childcare], [the demographic shift] might have been more gradual.',
          vi: 'Giá như [chính phủ] đầu tư sớm hơn vào [chăm sóc trẻ em giá hợp lý], [sự chuyển dịch nhân khẩu học] có lẽ đã diễn ra từ tốn hơn.',
          note: { vi: 'Đảo ngữ câu điều kiện loại 3 "Had + S + V3" rất đắt giá ở B2.', en: 'Inverted third conditional "Had + S + past participle" expresses past policy hindsight.' },
        },
      ],
      pronunciation: [
        {
          sound: 'demographic · pension',
          ipa: '/ˌdem.əˈɡræf.ɪk · ˈpen.ʃən/',
          tip: { vi: 'Trong "demographic", nhấn âm GRAF: đe-mờ-GRÁF-ik.', en: 'Stress GRAF: dem-uh-GRAF-ik.' },
          example: 'demographic · dependency ratio · pension',
        },
      ],
      audioLines: [
        'Longer life expectancy is one of modern medicine’s greatest achievements.',
        'Yet as life expectancy rises while birth rates decline, many countries face a steep demographic shift.',
        'A higher dependency ratio means fewer working-age taxpayers support a growing retired population.',
        'Consequently, public pension budgets and eldercare clinics face unprecedented strain.',
        'Addressing this challenge requires both family-friendly policies and healthier aging.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "face unprecedented strain".', en: 'Listen and practice "face unprecedented strain".' },
        { vi: 'Thu âm 3 câu giải thích mối liên hệ giữa tỷ lệ sinh và quỹ hưu trí.', en: 'Record 3 sentences explaining the link between birth rates and pensions.' },
      ],
      voicePromptEn: 'As life expectancy rises while birth rates fall, pension systems face unprecedented demographic strain.',
      voicePromptVi: 'Khi tuổi thọ tăng trong lúc tỷ lệ sinh giảm, hệ thống hưu trí đối mặt với áp lực nhân khẩu học chưa từng có.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận về nâng tuổi nghỉ hưu & làm việc linh hoạt cho người cao tuổi!', en: 'Day 2: Listening to a debate on raising the retirement age!' },
    },
    {
      dayNumber: 2,
      slug: 'retirement-age-phased-work',
      title: { vi: 'Tuổi nghỉ hưu & Làm việc bán thời gian cho người lớn tuổi', en: 'Retirement Age & Phased Retirement' },
      subtitle: { vi: 'retirement age, phased retirement, ageism, mentorship, manual labor', en: 'Listen to arguments for and against raising the retirement age' },
      goal: {
        vi: 'Nghe hiểu lập luận hai chiều về tăng tuổi nghỉ hưu và giải pháp nghỉ hưu từng phần.',
        en: 'Understand two-sided arguments on raising the retirement age versus phased retirement.',
      },
      intro: {
        vi: 'Tăng tuổi nghỉ hưu giúp giảm áp lực quỹ lương hưu, nhưng liệu có công bằng với người làm lao động chân tay? Hôm nay hai diễn giả tranh luận về vấn đề này.',
        en: 'Raising the retirement age eases pension budgets, yet is it fair to manual workers? Today two speakers debate flexible alternatives.',
      },
      vocab: [
        { en: 'retirement age', ipa: '/rɪˈtaɪr.mənt eɪdʒ/', vi: 'độ tuổi nghỉ hưu', example: 'Raising the statutory retirement age often sparks intense public protests.', exampleVi: 'Việc nâng tuổi nghỉ hưu theo luật thường gây ra làn sóng phản đối mạnh mẽ.' },
        { en: 'phased retirement', ipa: '/feɪzd rɪˈtaɪr.mənt/', vi: 'nghỉ hưu từng phần (giảm dần giờ làm)', example: 'Phased retirement lets experienced staff shift to three-day weeks before stopping completely.', exampleVi: 'Nghỉ hưu từng phần cho phép nhân sự giàu kinh nghiệm giảm xuống làm 3 ngày/tuần trước khi nghỉ hẳn.' },
        { en: 'ageism', ipa: '/ˈeɪ.dʒɪ.zəm/', vi: 'sự phân biệt đối xử theo tuổi tác', example: 'Workplace ageism sidelines capable older professionals who still want to contribute.', exampleVi: 'Sự kỳ thị tuổi tác nơi công sở gạt ra ngoài những chuyên gia lớn tuổi vẫn muốn đóng góp.' },
        { en: 'manual labor', ipa: '/ˈmæn.ju.əl ˈleɪ.bɚ/', vi: 'lao động chân tay', example: 'Workers in heavy manual labor cannot easily extend careers past sixty-five.', exampleVi: 'Người làm lao động chân tay nặng nhọc khó có thể kéo dài nghề nghiệp qua tuổi 65.' },
      ],
      patterns: [
        {
          en: 'A blanket increase in [the retirement age] overlooks the difference between [desk jobs] and [manual labor].',
          vi: 'Việc tăng đồng loạt [tuổi nghỉ hưu] bỏ qua sự khác biệt giữa [công việc văn phòng] và [lao động chân tay].',
        },
      ],
      pronunciation: [
        {
          sound: 'ageism · manual',
          ipa: '/ˈeɪ.dʒɪ.zəm · ˈmæn.ju.əl/',
          tip: { vi: 'Trong "ageism", đọc rõ 3 âm tiết: AY-ji-zầm.', en: 'Pronounce three syllables in ageism: AY-ji-zuhm.' },
          example: 'ageism · phased retirement · manual labor',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'With people living into their eighties, raising the retirement age to sixty-seven seems unavoidable.' },
        { speaker: 'B', text: 'For office professionals, maybe—but a blanket increase overlooks workers in heavy manual labor.' },
        { speaker: 'A', text: 'So how do we keep pension funds solvent without hurting physical workers?' },
        { speaker: 'B', text: 'One option is phased retirement: letting older employees cut back to part-time mentoring while tackling workplace ageism.' },
        { speaker: 'A', text: 'That keeps valuable knowledge inside companies while giving workers flexibility.' },
        { speaker: 'B', text: 'Exactly—and it respects that different bodies age at different speeds.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz 3 câu.', en: 'Listen to the conversation and complete the 3-question quiz.' },
        { vi: 'Nói 2 câu nêu lợi ích của nghỉ hưu từng phần (phased retirement).', en: 'Say 2 sentences on the benefits of phased retirement.' },
      ],
      voicePromptEn: 'A blanket increase in the retirement age overlooks manual labor, whereas phased retirement offers real flexibility.',
      voicePromptVi: 'Việc tăng đồng loạt tuổi nghỉ hưu bỏ qua lao động chân tay, trong khi nghỉ hưu từng phần mang lại sự linh hoạt thực sự.',
      nextDayTeaser: { vi: 'Ngày 3: Khoảng cách thế hệ tại nơi làm việc & gia đình!', en: 'Day 3: Generational shifts at work and in families!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the dialogue and choose the correct answer.' },
        items: [
          {
            id: 'w240d2-q1',
            question: { vi: 'Người B phản đối việc tăng tuổi nghỉ hưu đồng loạt vì lý do gì?', en: 'Why does Speaker B criticize a blanket retirement age increase?' },
            options: ['It costs companies too much', 'It overlooks workers in heavy manual labor', 'Younger workers want to retire early'],
            correctIndex: 1,
            explanation: { vi: 'Nó bỏ qua sự khác biệt với những người làm lao động chân tay nặng nhọc.', en: 'It overlooks workers in heavy manual labor.' },
          },
          {
            id: 'w240d2-q2',
            question: { vi: 'Nghỉ hưu từng phần (phased retirement) hoạt động ra sao?', en: 'How does phased retirement work according to Speaker B?' },
            options: ['Older staff move abroad', 'Older employees cut back to part-time mentoring', 'Everyone retires at fifty'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên lớn tuổi giảm giờ làm sang cố vấn bán thời gian.', en: 'Older employees cut back to part-time mentoring.' },
          },
          {
            id: 'w240d2-q3',
            question: { vi: 'Lợi ích cho doanh nghiệp mà người A nhắc đến là gì?', en: 'What company benefit does Speaker A note?' },
            options: ['Lower office rent', 'Keeping valuable knowledge inside companies', 'Faster hiring'],
            correctIndex: 1,
            explanation: { vi: 'Giữ lại được kinh nghiệm và tri thức quý giá trong công ty.', en: 'It keeps valuable knowledge inside companies.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'generational-shifts-workplace',
      title: { vi: 'Khoảng cách thế hệ nơi công sở & Giá trị sống', en: 'Generational Shifts in Values & Work' },
      subtitle: { vi: 'generation gap, autonomy, loyalty, stereotype, mutual respect', en: 'Move past clichés about Boomers, Millennials, and Gen Z' },
      goal: {
        vi: 'Thảo luận sự khác biệt giá trị giữa các thế hệ một cách khách quan, tránh rập khuôn.',
        en: 'Discuss generational differences in work values objectively without stereotyping.',
      },
      intro: {
        vi: 'Người lớn tuổi thường coi trọng sự ổn định và thâm niên, còn người trẻ ưu tiên tính tự chủ và ranh giới cá nhân. Nhưng liệu đó có phải do tuổi tác hay bối cảnh kinh tế?',
        en: 'Older generations often prize stability, while younger workers prioritize autonomy. Is that personality—or economic context?',
      },
      vocab: [
        { en: 'generation gap', ipa: '/ˌdʒen.əˈreɪ.ʃən ɡæp/', vi: 'khoảng cách thế hệ', example: 'The generation gap often reflects changing technology rather than opposing morals.', exampleVi: 'Khoảng cách thế hệ thường phản ánh công nghệ thay đổi chứ không hẳn đạo đức đối lập.' },
        { en: 'autonomy', ipa: '/ɑːˈtɑː.nə.mi/', vi: 'quyền tự chủ', example: 'Younger professionals often value schedule autonomy over rigid office hierarchy.', exampleVi: 'Người trẻ đi làm thường coi trọng quyền tự chủ lịch trình hơn cấp bậc công sở cứng nhắc.' },
        { en: 'stereotype', ipa: '/ˈster.i.oʊ.taɪp/', vi: 'định kiến rập khuôn', example: 'Labeling an entire generation as lazy is an unhelpful stereotype.', exampleVi: 'Gán nhãn cả một thế hệ là lười biếng là định kiến rập khuôn vô ích.' },
        { en: 'mutual respect', ipa: '/ˈmjuː.tʃu.əl rɪˈspekt/', vi: 'sự tôn trọng lẫn nhau', example: 'Cross-generational teams thrive when built on mutual respect and clear feedback.', exampleVi: 'Nhóm đa thế hệ phát triển mạnh khi dựa trên sự tôn trọng lẫn nhau và phản hồi rõ ràng.' },
      ],
      patterns: [
        {
          en: 'Rather than dismissing [younger workers] through [stereotypes], it helps to look at [the economic pressures they face].',
          vi: 'Thay vì gạt bỏ [người lao động trẻ] qua [định kiến rập khuôn], nên nhìn vào [áp lực kinh tế mà họ đối mặt].',
        },
      ],
      pronunciation: [
        {
          sound: 'autonomy /ɑːˈtɑː.nə.mi/',
          ipa: '/ɑːˈtɑː.nə.mi/',
          tip: { vi: 'Nhấn âm 2 TA: o-TO-nờ-mi.', en: 'Stress TA: aw-TAH-nuh-mee.' },
          example: 'autonomy · stereotype · mutual respect',
        },
      ],
      audioLines: [
        'Headlines love to exaggerate the generation gap between older managers and younger recruits.',
        'Yet labeling any age group as entitled or rigid relies on lazy stereotypes.',
        'Often, what looks like disloyalty is simply young workers seeking autonomy when lifelong company pensions no longer exist.',
        'Similarly, older colleagues who prefer face-to-face meetings value clarity and institutional memory.',
        'When teams practice reverse mentoring, mutual respect replaces generational friction.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện từ "autonomy" và "stereotype".', en: 'Listen and practice "autonomy" and "stereotype".' },
        { vi: 'Nói 2 câu về một điều thế hệ trẻ và thế hệ đi trước có thể học hỏi lẫn nhau.', en: 'Say 2 sentences on what younger and older colleagues can learn from each other.' },
      ],
      voicePromptEn: 'Rather than relying on stereotypes, cross-generational teams thrive when mutual respect and reverse mentoring are encouraged.',
      voicePromptVi: 'Thay vì dựa vào định kiến rập khuôn, các nhóm đa thế hệ phát triển mạnh khi sự tôn trọng lẫn nhau và cố vấn ngược được khuyến khích.',
      nextDayTeaser: { vi: 'Ngày 4: Chăm sóc người cao tuổi & Thiết kế cộng đồng gắn kết!', en: 'Day 4: Eldercare & intergenerational community design!' },
    },
    {
      dayNumber: 4,
      slug: 'eldercare-intergenerational-living',
      title: { vi: 'Chăm sóc người cao tuổi & Gắn kết cộng đồng', en: 'Eldercare & Intergenerational Living' },
      subtitle: { vi: 'eldercare, loneliness, multigenerational, caregiver, dignity', en: 'Explore how societies care for aging relatives with dignity' },
      goal: {
        vi: 'Trình bày thách thức của người chăm sóc gia đình và các mô hình sống gắn kết đa thế hệ.',
        en: 'Discuss caregiver strain and innovative intergenerational housing models.',
      },
      intro: {
        vi: 'Khi gia đình hạt nhân phổ biến hơn, nhiều người cao tuổi đối mặt với sự cô đơn, còn con cái lại kiệt sức vì vừa đi làm vừa chăm cha mẹ già.',
        en: 'As nuclear families become smaller, many seniors face loneliness while adult children juggle careers and caregiving.',
      },
      vocab: [
        { en: 'eldercare', ipa: '/ˈel.dɚ.ker/', vi: 'việc chăm sóc người cao tuổi', example: 'Affordable eldercare services relieve pressure on working daughters and sons.', exampleVi: 'Dịch vụ chăm sóc người cao tuổi giá hợp lý giảm áp lực cho con cái đang đi làm.' },
        { en: 'caregiver', ipa: '/ˈker.ɡɪv.ɚ/', vi: 'người chăm sóc (người thân cao tuổi/bệnh)', example: 'Unpaid family caregivers often experience burnout without community support.', exampleVi: 'Người thân chăm sóc không lương dễ kiệt sức nếu thiếu hỗ trợ từ cộng đồng.' },
        { en: 'multigenerational', ipa: '/ˌmʌl.t̬i.dʒen.əˈreɪ.ʃən.əl/', vi: 'đa thế hệ', example: 'Multigenerational community centers pair daycare for toddlers with senior clubs.', exampleVi: 'Trung tâm cộng đồng đa thế hệ kết hợp nhà trẻ với câu lạc bộ người cao tuổi.' },
        { en: 'dignity', ipa: '/ˈdɪɡ.nə.t̬i/', vi: 'phẩm giá, sự tôn trọng bản thân', example: 'Good senior policy aims to preserve independence and dignity for as long as possible.', exampleVi: 'Chính sách tốt cho người cao tuổi nhằm giữ sự độc lập và phẩm giá lâu nhất có thể.' },
      ],
      patterns: [
        {
          en: 'Not only do [multigenerational spaces] reduce [senior loneliness], but they also give [younger people] valuable perspective.',
          vi: '[Không gian đa thế hệ] không chỉ giảm [sự cô đơn của người già] mà còn mang lại cho [người trẻ] góc nhìn quý giá.',
        },
      ],
      pronunciation: [
        {
          sound: 'dignity · caregiver',
          ipa: '/ˈdɪɡ.nə.t̬i · ˈker.ɡɪv.ɚ/',
          tip: { vi: 'Nhấn âm đầu DIG trong DIG-nờ-ti.', en: 'Stress DIG in DIG-nuh-tee.' },
          example: 'dignity · caregiver · eldercare',
        },
      ],
      audioLines: [
        'Aging well is not only a medical question; it is also a question of social connection.',
        'Unpaid family caregivers—often women—quietly shoulder immense responsibility while holding full-time jobs.',
        'Investing in community eldercare preserves both the caregiver’s health and the senior’s dignity.',
        'Some cities now design multigenerational housing where students share buildings with retirees in exchange for company.',
        'Such initiatives show that aging societies can become more compassionate rather than merely more expensive.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm "preserve independence and dignity".', en: 'Listen and practice "preserve independence and dignity".' },
        { vi: 'Nói 2 câu về một cách giúp người cao tuổi bớt cô đơn trong khu dân cư.', en: 'Say 2 sentences on how neighborhoods can reduce senior loneliness.' },
      ],
      voicePromptEn: 'Investing in community eldercare and multigenerational spaces protects both caregiver well-being and senior dignity.',
      voicePromptVi: 'Đầu tư vào chăm sóc người cao tuổi tại cộng đồng và không gian đa thế hệ bảo vệ cả sức khỏe người chăm sóc lẫn phẩm giá người già.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về thích ứng với xã hội già hóa!', en: 'Day 5: 1-minute talk on adapting to an aging society!' },
    },
    {
      dayNumber: 5,
      slug: 'aging-society-monologue',
      title: { vi: 'Bài nói 1 phút: Biến thách thức già hóa thành cơ hội', en: '1-Minute Talk: Adapting to an Aging Society' },
      subtitle: { vi: 'fundamentally, in addition, by contrast, ultimately', en: 'Deliver a 1-minute B2 synthesis on demographic change' },
      goal: {
        vi: 'Trình bày bài nói 1 phút cân bằng giữa cải cách hưu trí, chống kỳ thị tuổi tác và chăm sóc cộng đồng.',
        en: 'Deliver a 1-minute talk linking pension reform, anti-ageism, and community care.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn nối các mảnh ghép của Tuần 240 thành bài nói 1 phút tự tin và giàu tính nhân văn.',
        en: 'Day 5 brings Week 240 together into a confident, humane 1-minute B2 talk.',
      },
      vocab: [
        { en: 'silver economy', ipa: '/ˈsɪl.vɚ ɪˈkɑː.nə.mi/', vi: 'nền kinh tế bạc (phục vụ người cao tuổi)', example: 'Accessible design and health tech are driving growth in the silver economy.', exampleVi: 'Thiết kế tiếp cận dễ dàng và công nghệ y tế đang thúc đẩy nền kinh tế bạc.' },
      ],
      patterns: [
        {
          en: 'Fundamentally, an aging population challenges us to redesign [work, cities, and care] around [longer lives].',
          vi: 'Về căn bản, dân số già hóa thách thức chúng ta thiết kế lại [công việc, đô thị và chăm sóc] xoay quanh [tuổi thọ dài hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'fundamentally /ˌfʌn.dəˈmen.t̬əl.i/',
          ipa: '/ˌfʌn.dəˈmen.t̬əl.i/',
          tip: { vi: 'Nhấn âm MEN: fân-đờ-MEN-tồ-li.', en: 'Stress MEN: fuhn-duh-MEN-tuhl-ee.' },
          example: 'fundamentally · silver economy · dignity',
        },
      ],
      audioLines: [
        'Demographic aging is often framed solely as an economic crisis, yet it also reflects welcome progress in healthcare.',
        'Fundamentally, rising life expectancy and lower birth rates push dependency ratios higher, straining traditional pension funds.',
        'Rather than forcing a blanket retirement age on manual workers, cities can promote phased retirement and tackle workplace ageism.',
        'In addition, supporting family caregivers and building multigenerational spaces protects senior dignity.',
        'Ultimately, societies that adapt early can turn the silver economy and older citizens’ wisdom into lasting strengths.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý cách chuyển ý từ vấn đề kinh tế sang giải pháp xã hội.', en: 'Listen and note the shift from economic strain to social solutions.' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted talk.' },
      ],
      voicePromptEn: 'Fundamentally, adapting to an aging society means pairing phased retirement with strong community eldercare.',
      voicePromptVi: 'Về căn bản, thích ứng với xã hội già hóa nghĩa là kết hợp nghỉ hưu từng phần với chăm sóc người cao tuổi tại cộng đồng.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 240!', en: 'Day 6: Pronunciation clinic & Week 240 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week240-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Luyện phát âm & phản xạ 5 câu hỏi về dân số và thế hệ', en: 'Refine pronunciation and answer 5 demographic prompts' },
      goal: {
        vi: 'Phát âm chuẩn các từ khóa nhân khẩu học và trả lời nhanh 5 câu hỏi B2.',
        en: 'Pronounce demographic vocabulary cleanly and respond to 5 B2 prompts.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện phát âm chính xác demographic, autonomy, multigenerational rồi trả lời 5 câu hỏi phản xạ.',
        en: 'Today we polish demographic, autonomy, and multigenerational before running 5 rapid Q&A prompts.',
      },
      vocab: [
        { en: 'solvency', ipa: '/ˈsɑːl.vən.si/', vi: 'khả năng chi trả (của quỹ)', example: 'Reforming contributions helps protect long-term pension solvency.', exampleVi: 'Cải cách mức đóng góp giúp bảo vệ khả năng chi trả dài hạn của quỹ hưu trí.' },
      ],
      patterns: [
        {
          en: 'Because [caregiving] often goes unpaid, [public support] is essential to prevent [burnout].',
          vi: 'Vì [việc chăm sóc người thân] thường không được trả lương, [hỗ trợ công] rất cần thiết để tránh [kiệt sức].',
        },
      ],
      pronunciation: [
        {
          sound: 'demographic · autonomy · multigenerational',
          ipa: '/ˌdem.əˈɡræf.ɪk · ɑːˈtɑː.nə.mi · ˌmʌl.t̬i.dʒen.əˈreɪ.ʃən.əl/',
          tip: { vi: 'Chia cụm âm tiết rõ ràng, không nuốt âm giữa.', en: 'Articulate each syllable cleanly without rushing.' },
          example: 'demographic · autonomy · multigenerational',
        },
      ],
      audioLines: [
        'Rising dependency ratios strain traditional pension budgets.',
        'Phased retirement respects both health limits and valuable experience.',
        'Mutual respect bridges the generation gap at work.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với cấu trúc rõ ràng.', en: 'Complete all 5 Speed Drill prompts clearly.' },
      ],
      voicePromptEn: 'Supporting family caregivers and tackling ageism help aging societies remain both fair and productive.',
      voicePromptVi: 'Hỗ trợ người chăm sóc gia đình và xóa bỏ kỳ thị tuổi tác giúp xã hội già hóa vừa công bằng vừa năng suất.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp chính sách nhân sự đa thế hệ cùng Giám đốc Kenji!', en: 'Day 7: Role-play a workplace policy meeting with HR Director Kenji!' },
      speedDrill: [
        {
          id: 'w240-sd1',
          questionEn: 'Why does a rising dependency ratio concern economists?',
          questionVi: 'Tại sao tỷ lệ người phụ thuộc tăng lại khiến các nhà kinh tế lo ngại?',
          responseSeconds: 6,
          modelAnswerEn: 'Because fewer working-age taxpayers have to support a growing number of retirees’ pensions and healthcare.',
          hintVi: 'Nhắc đến ít người đóng thuế hơn trên mỗi người nghỉ hưu.',
        },
        {
          id: 'w240-sd2',
          questionEn: 'Why is raising the retirement age equally for everyone controversial?',
          questionVi: 'Tại sao việc tăng tuổi nghỉ hưu đồng loạt cho mọi người lại gây tranh cãi?',
          responseSeconds: 6,
          modelAnswerEn: 'Because workers in heavy manual labor cannot easily keep working as long as office professionals.',
          hintVi: 'Đối chiếu "manual labor" với "office professionals".',
        },
        {
          id: 'w240-sd3',
          questionEn: 'How can companies reduce generational friction in teams?',
          questionVi: 'Công ty có thể giảm xung đột thế hệ trong nhóm bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'By avoiding stereotypes and encouraging mutual respect through reverse mentoring.',
          hintVi: 'Dùng "stereotypes", "mutual respect", "reverse mentoring".',
        },
        {
          id: 'w240-sd4',
          questionEn: 'What challenge do unpaid family caregivers often face?',
          questionVi: 'Người thân chăm sóc người cao tuổi không lương thường gặp thách thức gì?',
          responseSeconds: 6,
          modelAnswerEn: 'They often experience burnout while juggling full-time jobs and eldercare without community support.',
          hintVi: 'Dùng "burnout" và "eldercare".',
        },
        {
          id: 'w240-sd5',
          questionEn: 'How do multigenerational spaces benefit both seniors and young people?',
          questionVi: 'Không gian đa thế hệ mang lại lợi ích gì cho cả người già và người trẻ?',
          responseSeconds: 6,
          modelAnswerEn: 'They reduce senior loneliness while giving younger residents practical wisdom and affordable community ties.',
          hintVi: 'Nhấn mạnh giảm cô đơn và kết nối cộng đồng.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week240-roleplay',
      title: { vi: 'Nhập vai: Chính sách nhân sự đa thế hệ', en: 'Role-Play: Multigenerational Workplace Policy' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc nhân sự Kenji', en: '8-turn HR strategy chat with Director Kenji' },
      goal: {
        vi: 'Đề xuất chính sách giữ chân nhân sự lớn tuổi, hỗ trợ người chăm sóc gia đình và gắn kết các thế hệ.',
        en: 'Propose policies for phased retirement, caregiver leave, and cross-generational mentoring.',
      },
      intro: {
        vi: 'Công ty bạn đang đối mặt với làn sóng nghỉ hưu của kỹ sư kỳ cựu và tỷ lệ nghỉ việc cao ở nhân viên trẻ. Bạn trao đổi giải pháp với Giám đốc nhân sự Kenji.',
        en: 'Your company faces a wave of senior engineer retirements alongside high turnover among younger staff. You discuss solutions with HR Director Kenji.',
      },
      vocab: [
        { en: 'knowledge transfer', ipa: '/ˈnɑː.lɪdʒ ˈtræns.fɚ/', vi: 'chuyển giao tri thức, kinh nghiệm', example: 'Structured knowledge transfer prevents decades of expertise from walking out the door.', exampleVi: 'Chuyển giao tri thức bài bản giúp hàng chục năm kinh nghiệm không bị mất trắng.' },
      ],
      patterns: [
        {
          en: 'Not only would [phased retirement] retain [expertise], but it would also ease [the transition for older staff].',
          vi: '[Nghỉ hưu từng phần] không chỉ giữ lại [chuyên môn] mà còn làm nhẹ [quá trình chuyển tiếp cho nhân sự lớn tuổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'knowledge transfer · autonomy',
          ipa: '/ˈnɑː.lɪdʒ ˈtræns.fɚ · ɑːˈtɑː.nə.mi/',
          tip: { vi: 'Giữ giọng xây dựng, nhấn rõ các lợi ích đôi bên cùng thắng.', en: 'Keep a constructive tone highlighting win-win outcomes.' },
          example: 'knowledge transfer · autonomy · phased retirement',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We are losing three senior engineers to retirement this year, and younger hires feel disconnected. Where should we start?' },
        { speaker: 'B', text: 'Not only could phased retirement keep senior expertise longer, but it also supports structured knowledge transfer.' },
        { speaker: 'A', text: 'What about younger employees who say they feel micromanaged?' },
        { speaker: 'B', text: 'Pairing schedule autonomy with mutual respect and reverse mentoring would bridge the generation gap.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Kenji và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Kenji and self-rate.' },
      ],
      voicePromptEn: 'Not only does phased retirement support knowledge transfer, but caregiver leave and autonomy also retain talent across generations.',
      voicePromptVi: 'Nghỉ hưu từng phần không chỉ hỗ trợ chuyển giao tri thức, mà nghỉ phép chăm sóc gia đình và quyền tự chủ còn giữ chân nhân tài mọi thế hệ.',
      nextDayTeaser: { vi: 'Tuần 241: Không gian công cộng & Trách nhiệm công dân!', en: 'Week 241: Public Spaces & Civic Responsibility!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp xây dựng chính sách nhân sự đa thế hệ cùng Giám đốc Kenji.', en: 'Designing a multigenerational HR policy with Director Kenji.' },
        partnerName: 'Kenji',
        learnerRole: 'Trưởng nhóm văn hóa & phúc lợi (People & Culture Lead)',
        lines: [
          { speaker: 'partner', en: 'Thanks for meeting. Several veteran specialists are retiring soon, and we risk losing years of experience. What can we offer them?', vi: 'Cảm ơn bạn đã họp. Vài chuyên gia kỳ cựu sắp nghỉ hưu và ta có nguy cơ mất nhiều năm kinh nghiệm. Ta có thể đề xuất gì cho họ?' },
          { speaker: 'learner', en: 'Not only would phased retirement let them shift to part-time mentoring, but it would also ensure smooth knowledge transfer.', vi: 'Nghỉ hưu từng phần không chỉ giúp họ chuyển sang cố vấn bán thời gian mà còn đảm bảo chuyển giao tri thức suôn sẻ.', hint: { vi: 'Dùng "Not only would...", "phased retirement", "knowledge transfer".', en: 'Use "Not only would...", "phased retirement", and "knowledge transfer".' } },
          { speaker: 'partner', en: 'I like that. Some managers still assume older staff resist new software, though.', vi: 'Tôi thích ý đó. Tuy nhiên vài quản lý vẫn cho rằng nhân sự lớn tuổi ngại phần mềm mới.' },
          { speaker: 'learner', en: 'That sounds like workplace ageism; rather than relying on stereotypes, we can pair digital training with reverse mentoring.', vi: 'Nghe giống định kiến tuổi tác nơi công sở; thay vì dựa vào rập khuôn, ta có thể kết hợp đào tạo số với cố vấn ngược.', hint: { vi: 'Dùng "ageism", "stereotypes", "reverse mentoring".', en: 'Mention ageism, stereotypes, and reverse mentoring.' } },
          { speaker: 'partner', en: 'Fair point. Meanwhile, younger recruits say our rigid hours make them feel burned out.', vi: 'Ý xác đáng. Trong khi đó, nhân viên trẻ nói giờ giấc cứng nhắc khiến họ kiệt sức.' },
          { speaker: 'learner', en: 'Offering greater schedule autonomy builds mutual respect, provided expectations around outcomes remain clear.', vi: 'Trao quyền tự chủ lịch trình hơn giúp xây dựng sự tôn trọng lẫn nhau, miễn là kỳ vọng về kết quả vẫn rõ ràng.', hint: { vi: 'Dùng "autonomy", "mutual respect", "provided".', en: 'Use "autonomy", "mutual respect", and "provided".' } },
          { speaker: 'partner', en: 'One last thing: mid-career staff increasingly ask for time off to care for aging parents.', vi: 'Một điểm cuối: nhân sự trung niên ngày càng xin nghỉ để chăm sóc cha mẹ già.' },
          { speaker: 'learner', en: 'Adding flexible caregiver leave protects their dignity and prevents burnout—ultimately saving us costly turnover.', vi: 'Bổ sung chế độ nghỉ chăm sóc gia đình linh hoạt bảo vệ phẩm giá của họ và tránh kiệt sức—cuối cùng giúp ta tiết kiệm chi phí nghỉ việc.', hint: { vi: 'Dùng "caregiver", "dignity", "burnout".', en: 'Mention caregiver leave, dignity, and burnout.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w240-c1', label: { vi: 'Cấu trúc lập luận B2 đa dạng', en: 'Varied B2 argument structures' }, description: { vi: 'Dùng chuẩn "Not only would...", "rather than...", "provided...".', en: 'Used inversion, contrast, and conditional clauses naturally.' }, maxPoints: 5 },
        { id: 'w240-c2', label: { vi: 'Từ vựng nhân khẩu & công sở', en: 'Demographic & workplace vocabulary' }, description: { vi: 'Vận dụng tự nhiên "phased retirement", "ageism", "autonomy", "caregiver".', en: 'Applied generational and HR terms accurately.' }, maxPoints: 5 },
        { id: 'w240-c3', label: { vi: 'Phát âm rõ & ngữ điệu hợp tác', en: 'Clear pronunciation & collaborative tone' }, description: { vi: 'Nhấn chuẩn "autonomy", "stereotypes", "dignity".', en: 'Accurate stress and constructive delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_241 = buildWeekLessons({
  weekNumber: 241,
  level: 'Level B1→B2',
  weekTitleVi: 'Không gian công cộng & Trách nhiệm công dân',
  weekTitleEn: 'Public Spaces & Civic Responsibility',
  days: [
    {
      dayNumber: 1,
      slug: 'third-places-civic-commons',
      title: { vi: 'Không gian thứ ba & Tài sản chung đô thị', en: 'Third Places & the Civic Commons' },
      subtitle: { vi: 'third place, civic commons, inclusive, commercialize, sense of belonging', en: 'Analyze why free public spaces anchor healthy communities' },
      goal: {
        vi: 'Giải thích vai trò của không gian công cộng miễn phí (công viên, thư viện, quảng trường) đối với sự gắn kết xã hội.',
        en: 'Explain why free public spaces such as parks and libraries anchor social cohesion.',
      },
      intro: {
        vi: 'Tuần 241 khép lại nửa đầu Module 7 bằng chủ đề gần gũi: công viên, thư viện và vỉa hè. Khi mọi nơi đều đòi hỏi trả tiền mới được ngồi lại, cộng đồng mất đi điều gì?',
        en: 'Week 241 examines parks, libraries, and plazas. When every gathering spot requires buying something, what does a city lose?',
      },
      vocab: [
        { en: 'third place', ipa: '/ˈθɝːd pleɪs/', vi: 'không gian thứ ba (ngoài nhà và nơi làm việc)', example: 'Libraries and neighborhood parks serve as vital third places where anyone is welcome.', exampleVi: 'Thư viện và công viên khu phố đóng vai trò là không gian thứ ba thiết yếu nơi ai cũng được chào đón.' },
        { en: 'civic commons', ipa: '/ˈsɪv.ɪk ˈkɑː.mənz/', vi: 'tài sản / không gian chung của công dân', example: 'Protecting the civic commons ensures cities do not belong solely to shoppers.', exampleVi: 'Bảo vệ không gian chung công dân đảm bảo thành phố không chỉ thuộc về người đi mua sắm.' },
        { en: 'inclusive', ipa: '/ɪnˈkluː.sɪv/', vi: 'bao trùm, tiếp cận được cho mọi đối tượng', example: 'Inclusive plazas feature shaded seating, ramps, and safe crossings for seniors and children.', exampleVi: 'Quảng trường bao trùm có ghế ngồi râm mát, đường dốc và lối qua đường an toàn cho người già và trẻ nhỏ.' },
        { en: 'commercialize', ipa: '/kəˈmɝː.ʃə.laɪz/', vi: 'thương mại hóa', example: 'When public waterfronts are overly commercialized, residents lose free places to gather.', exampleVi: 'Khi bờ sông công cộng bị thương mại hóa quá mức, cư dân mất đi nơi tụ họp miễn phí.' },
        { en: 'sense of belonging', ipa: '/sens əv bɪˈlɑːŋ.ɪŋ/', vi: 'cảm giác thuộc về cộng đồng', example: 'Shared green spaces foster a stronger sense of belonging among diverse neighbors.', exampleVi: 'Không gian xanh chung nuôi dưỡng cảm giác thuộc về mạnh mẽ hơn giữa các hàng xóm đa dạng.' },
      ],
      patterns: [
        {
          en: 'Without [free third places], [urban life] risks becoming [segmented by income].',
          vi: 'Nếu thiếu [những không gian thứ ba miễn phí], [đời sống đô thị] có nguy cơ bị [phân tách theo thu nhập].',
        },
        {
          en: 'Only when [public spaces] are [genuinely inclusive] can they foster [a shared sense of belonging].',
          vi: 'Chỉ khi [không gian công cộng] [thực sự bao trùm], chúng mới nuôi dưỡng được [cảm giác thuộc về chung].',
          note: { vi: 'Đảo ngữ "Only when ... can they ..." nhấn mạnh điều kiện tiên quyết ở B2.', en: 'Inversion after "Only when" highlights an essential condition.' },
        },
      ],
      pronunciation: [
        {
          sound: 'commercialize · inclusive',
          ipa: '/kəˈmɝː.ʃə.laɪz · ɪnˈkluː.sɪv/',
          tip: { vi: 'Trong "commercialize", nhấn âm 2 MER: kờ-MỚR-shờ-laiz.', en: 'Stress MER in kuh-MER-shuh-lyz.' },
          example: 'commercialize · inclusive · civic commons',
        },
      ],
      audioLines: [
        'A city’s character is often visible not in its luxury malls, but in its free parks and public libraries.',
        'Sociologists call these gathering spots "third places"—anchors outside home and work.',
        'Without accessible civic commons, daily life becomes commercialized and segmented by income.',
        'Only when benches, shade, and walkways are genuinely inclusive can neighbors of all ages cross paths naturally.',
        'Ultimately, well-kept public spaces nurture a quiet sense of belonging that no private club can replicate.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện đảo ngữ "Only when ... can they ...".', en: 'Listen and practice the "Only when ... can they ..." inversion.' },
        { vi: 'Thu âm 3 câu mô tả một không gian công cộng bạn yêu thích và lý do nó quan trọng.', en: 'Record 3 sentences about a public space you value and why it matters.' },
      ],
      voicePromptEn: 'Only when public spaces remain free and inclusive can they foster a genuine sense of belonging.',
      voicePromptVi: 'Chỉ khi không gian công cộng còn miễn phí và bao trùm, chúng mới nuôi dưỡng được cảm giác thuộc về thực sự.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về giữ gìn vệ sinh và trách nhiệm công dân!', en: 'Day 2: Listening to a dialogue on civic responsibility and shared upkeep!' },
    },
    {
      dayNumber: 2,
      slug: 'civic-responsibility-shared-upkeep',
      title: { vi: 'Trách nhiệm công dân & Giữ gìn không gian chung', en: 'Civic Responsibility & Shared Upkeep' },
      subtitle: { vi: 'civic duty, littering, vandalism, enforcement, stewardship', en: 'Listen to a debate on fines versus community stewardship' },
      goal: {
        vi: 'Nghe hiểu các quan điểm về việc dùng chế tài xử phạt hay giáo dục ý thức để bảo vệ tài sản công.',
        en: 'Understand arguments comparing strict fines versus community stewardship for maintaining public spaces.',
      },
      intro: {
        vi: 'Một công viên đẹp cần ngân sách bảo trì, nhưng nếu người dân xả rác hoặc phá hoại thì sao? Hôm nay hai diễn giả bàn về cân bằng giữa phạt nặng và tinh thần làm chủ cộng đồng.',
        en: 'Beautiful parks need maintenance, yet what happens when littering or vandalism occurs? Today two speakers weigh fines against community stewardship.',
      },
      vocab: [
        { en: 'civic duty', ipa: '/ˈsɪv.ɪk ˈduː.t̬i/', vi: 'trách nhiệm công dân', example: 'Respecting quiet hours and shared facilities is part of basic civic duty.', exampleVi: 'Tôn trọng giờ yên tĩnh và tiện ích chung là một phần trách nhiệm công dân cơ bản.' },
        { en: 'vandalism', ipa: '/ˈvæn.dəl.ɪ.zəm/', vi: 'hành vi phá hoại tài sản công', example: 'Prompt repairs often discourage repeated vandalism in transit stations.', exampleVi: 'Việc sửa chữa kịp thời thường ngăn chặn hành vi phá hoại lặp lại tại các ga tàu.' },
        { en: 'enforcement', ipa: '/ɪnˈfɔːrs.mənt/', vi: 'sự thực thi quy định, xử phạt', example: 'Without consistent enforcement, anti-littering signs are easily ignored.', exampleVi: 'Nếu thiếu thực thi nhất quán, biển cấm xả rác dễ dàng bị phớt lờ.' },
        { en: 'stewardship', ipa: '/ˈstuː.ɚd.ʃɪp/', vi: 'tinh thần trông nom, gìn giữ chung', example: 'Neighborhood stewardship grows when residents help design their local park.', exampleVi: 'Tinh thần gìn giữ chung lớn lên khi cư dân được tham gia thiết kế công viên khu phố.' },
      ],
      patterns: [
        {
          en: 'While [enforcement] deters [careless behavior], lasting change depends on [fostering community stewardship].',
          vi: 'Dù [việc xử phạt] răn đe [hành vi thiếu ý thức], thay đổi bền vững phụ thuộc vào [nuôi dưỡng tinh thần gìn giữ chung].',
        },
      ],
      pronunciation: [
        {
          sound: 'stewardship · enforcement',
          ipa: '/ˈstuː.ɚd.ʃɪp · ɪnˈfɔːrs.mənt/',
          tip: { vi: 'Trong "enforcement", nhấn âm 2 FORS: in-FORS-mầnt.', en: 'Stress FORS in in-FORS-muhnt.' },
          example: 'stewardship · enforcement · vandalism',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our neighborhood park looks great after the renovation, yet trash is already piling up near the benches.' },
        { speaker: 'B', text: 'Honestly, without visible bins and consistent enforcement, polite signs rarely change habits.' },
        { speaker: 'A', text: 'Do fines really work, or do they just make people resentful?' },
        { speaker: 'B', text: 'Fines deter blatant littering, yet pairing them with community stewardship—like local volunteer cleanups—works far better.' },
        { speaker: 'A', text: 'True. People protect what they feel proud of and help maintain.' },
        { speaker: 'B', text: 'Exactly—civic duty feels less like a chore when residents feel genuine ownership.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra hiểu bài.', en: 'Listen to the dialogue and answer the 3 comprehension questions.' },
        { vi: 'Nói 2 câu về cách khuyến khích ý thức giữ gìn nơi công cộng.', en: 'Say 2 sentences on encouraging care for public spaces.' },
      ],
      voicePromptEn: 'While consistent enforcement deters littering, lasting civic duty grows out of community stewardship.',
      voicePromptVi: 'Dù thực thi nhất quán giúp răn đe xả rác, trách nhiệm công dân bền vững nảy nở từ tinh thần gìn giữ chung.',
      nextDayTeaser: { vi: 'Ngày 3: Thư viện công cộng – Pháo đài tri thức miễn phí!', en: 'Day 3: Public libraries as modern community hubs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa A và B và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w241d2-q1',
            question: { vi: 'Vấn đề gì đang xảy ra ở công viên mới cải tạo?', en: 'What problem is happening in the newly renovated park?' },
            options: ['Broken streetlights', 'Trash piling up near the benches', 'Lack of parking spaces'],
            correctIndex: 1,
            explanation: { vi: 'Rác bắt đầu chất đống gần các ghế đá.', en: 'Trash is already piling up near the benches.' },
          },
          {
            id: 'w241d2-q2',
            question: { vi: 'Theo người B, yếu tố nào cần đi cùng biển báo để thay đổi thói quen?', en: 'According to Speaker B, what is needed alongside polite signs?' },
            options: ['Security cameras everywhere', 'Visible bins and consistent enforcement', 'Closing the park at night'],
            correctIndex: 1,
            explanation: { vi: 'Thùng rác dễ thấy và việc thực thi quy định nhất quán.', en: 'Visible bins and consistent enforcement.' },
          },
          {
            id: 'w241d2-q3',
            question: { vi: 'Khi nào trách nhiệm công dân không còn giống một việc ép buộc?', en: 'When does civic duty feel less like a chore?' },
            options: ['When residents feel genuine ownership', 'When fines are tripled', 'When tourists stay away'],
            correctIndex: 0,
            explanation: { vi: 'Khi cư dân có cảm giác làm chủ thực sự đối với không gian chung.', en: 'When residents feel genuine ownership.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'public-libraries-community-hubs',
      title: { vi: 'Thư viện công cộng & Công bằng tiếp cận tri thức', en: 'Public Libraries as Modern Community Hubs' },
      subtitle: { vi: 'equalizer, digital access, underfunded, lifelong resource, sanctuary', en: 'Explore how libraries evolve beyond quiet bookshelves' },
      goal: {
        vi: 'Bảo vệ vai trò của thư viện công cộng như một trung tâm kết nối và hỗ trợ cộng đồng hiện đại.',
        en: 'Defend the role of public libraries as modern hubs for digital access and connection.',
      },
      intro: {
        vi: 'Nhiều người nghĩ thời đại Internet khiến thư viện lỗi thời. Thực tế, thư viện hiện đại là nơi dạy kỹ năng số, hỗ trợ người tìm việc và là chốn bình yên miễn phí.',
        en: 'Some assume the internet made libraries obsolete. In reality, modern libraries provide digital access, job help, and free community sanctuary.',
      },
      vocab: [
        { en: 'equalizer', ipa: '/ˈiː.kwə.laɪ.zɚ/', vi: 'nhân tố san bằng khoảng cách, tạo công bằng', example: 'Public libraries act as a social equalizer by offering free internet and books to all.', exampleVi: 'Thư viện công cộng đóng vai trò san bằng xã hội khi cung cấp internet và sách miễn phí cho mọi người.' },
        { en: 'underfunded', ipa: '/ˌʌn.dɚˈfʌn.dɪd/', vi: 'bị thiếu ngân sách đầu tư', example: 'Underfunded libraries are often forced to cut evening hours when working families need them most.', exampleVi: 'Các thư viện thiếu kinh phí thường phải cắt giờ mở cửa buổi tối khi các gia đình đi làm cần nhất.' },
        { en: 'sanctuary', ipa: '/ˈsæŋk.tʃu.er.i/', vi: 'chốn bình yên, nơi trú ẩn an toàn', example: 'During extreme heat waves, air-conditioned libraries serve as lifesaving cooling sanctuaries.', exampleVi: 'Trong các đợt nắng nóng cực đoan, thư viện có điều hòa là nơi tránh nóng cứu sinh.' },
        { en: 'digital access', ipa: '/ˈdɪdʒ.ə.t̬əl ˈæk.ses/', vi: 'quyền tiếp cận công nghệ số', example: 'Free digital access at local branches helps seniors navigate online public services.', exampleVi: 'Quyền tiếp cận số miễn phí tại chi nhánh địa phương giúp người cao tuổi sử dụng dịch vụ công trực tuyến.' },
      ],
      patterns: [
        {
          en: 'Far from being [obsolete], [public libraries] function as [an essential social equalizer].',
          vi: 'Không hề [lỗi thời], [thư viện công cộng] vận hành như [một nhân tố san bằng xã hội thiết yếu].',
        },
      ],
      pronunciation: [
        {
          sound: 'sanctuary · equalizer',
          ipa: '/ˈsæŋk.tʃu.er.i · ˈiː.kwə.laɪ.zɚ/',
          tip: { vi: 'Trong "sanctuary", nhấn âm đầu SANK: SANK-chu-e-ri.', en: 'Stress SANK in SANK-choo-er-ee.' },
          example: 'sanctuary · equalizer · underfunded',
        },
      ],
      audioLines: [
        'Whenever city budgets tighten, underfunded public libraries are often among the first services trimmed.',
        'Yet far from being obsolete, modern libraries function as an essential social equalizer.',
        'They offer free digital access, language workshops, and quiet study space without requiring anyone to buy a coffee.',
        'For seniors and newcomers alike, a neighborhood branch provides both practical support and a welcoming sanctuary.',
        'Cutting library hours therefore saves pennies today while weakening civic trust tomorrow.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cụm mở đầu "Far from being obsolete,...".', en: 'Listen and practice "Far from being obsolete,...".' },
        { vi: 'Nói 2 câu bảo vệ ngân sách cho thư viện công cộng.', en: 'Say 2 sentences defending public funding for libraries.' },
      ],
      voicePromptEn: 'Far from being obsolete, public libraries serve as a social equalizer and a welcoming community sanctuary.',
      voicePromptVi: 'Không hề lỗi thời, thư viện công cộng đóng vai trò san bằng xã hội và là không gian bình yên chào đón mọi người.',
      nextDayTeaser: { vi: 'Ngày 4: Không gian bán công cộng (POPS) & Quyền tiếp cận đô thị!', en: 'Day 4: Privately owned public spaces & urban access!' },
    },
    {
      dayNumber: 4,
      slug: 'privately-owned-public-spaces',
      title: { vi: 'Không gian công cộng do tư nhân quản lý', en: 'Privately Owned Public Spaces & Access' },
      subtitle: { vi: 'privatization, surveillance, accessibility, transparency, regulation', en: 'Question what happens when plazas are managed by private firms' },
      goal: {
        vi: 'Phân tích mặt được và rủi ro của mô hình tư nhân xây dựng và vận hành quảng trường công cộng.',
        en: 'Evaluate the benefits and risks of privately managed public plazas.',
      },
      intro: {
        vi: 'Nhiều tòa nhà văn phòng xây quảng trường xanh rất đẹp, nhưng lại đặt bảo vệ và quy định khắt khe. Liệu đó có còn là không gian công cộng thực sự?',
        en: 'Many office towers build attractive plazas, yet post private guards and strict rules. Are they still genuinely public?',
      },
      vocab: [
        { en: 'privatization', ipa: '/ˌpraɪ.və.t̬əˈzeɪ.ʃən/', vi: 'sự tư nhân hóa', example: 'Creeping privatization of plazas can quietly exclude street artists and protesters.', exampleVi: 'Sự tư nhân hóa âm thầm các quảng trường có thể lặng lẽ loại trừ nghệ sĩ đường phố và người biểu tình.' },
        { en: 'accessibility', ipa: '/əkˌses.əˈbɪl.ə.t̬i/', vi: 'tính dễ tiếp cận cho mọi người', example: 'True accessibility means clear public signage and zero arbitrary entry barriers.', exampleVi: 'Tính tiếp cận thực sự nghĩa là biển chỉ dẫn rõ ràng và không có rào cản tùy tiện.' },
        { en: 'regulation', ipa: '/ˌreɡ.jəˈleɪ.ʃən/', vi: 'quy định quản lý của nhà nước', example: 'Clear municipal regulation ensures private developers keep promised plazas open at night.', exampleVi: 'Quy định rõ ràng của thành phố đảm bảo chủ đầu tư tư nhân giữ quảng trường mở cửa theo cam kết.' },
      ],
      patterns: [
        {
          en: 'Even if [private management] keeps [a plaza spotless], [public access] should never depend on [a guard’s discretion].',
          vi: 'Ngay cả khi [quản lý tư nhân] giữ [quảng trường sạch bong], [quyền tiếp cận công cộng] không bao giờ nên phụ thuộc vào [sự tùy ý của bảo vệ].',
        },
      ],
      pronunciation: [
        {
          sound: 'privatization · accessibility',
          ipa: '/ˌpraɪ.və.t̬əˈzeɪ.ʃən · əkˌses.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn -ZA- trong pri-va-ti-ZA-tion và -BIL- trong ac-ces-si-BIL-i-ty.', en: 'Stress -ZA- in privatization and -BIL- in accessibility.' },
          example: 'privatization · accessibility · regulation',
        },
      ],
      audioLines: [
        'In dense downtowns, cities often allow developers taller towers in exchange for building ground-level plazas.',
        'Even if private management keeps these plazas spotless, subtle rules can undermine true accessibility.',
        'When security guards decide who looks "welcome," the civic commons quietly shrinks.',
        'Clear municipal regulation and visible signage are therefore needed to protect public rights.',
        'After all, a space is only public if every citizen can enter without feeling watched or questioned.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và luyện cấu trúc nhượng bộ "Even if..., ... should never...".', en: 'Listen and practice "Even if..., ... should never...".' },
        { vi: 'Nói 2 câu về lý do cần quy định rõ cho quảng trường do tư nhân quản lý.', en: 'Say 2 sentences on why clear rules are needed for private plazas.' },
      ],
      voicePromptEn: 'Even if private firms keep plazas spotless, public accessibility should never depend on arbitrary rules.',
      voicePromptVi: 'Ngay cả khi doanh nghiệp tư nhân giữ quảng trường sạch đẹp, quyền tiếp cận công cộng không bao giờ nên phụ thuộc vào quy định tùy tiện.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút về không gian chung và công dân đô thị!', en: 'Day 5: 1-minute talk on public spaces and civic life!' },
    },
    {
      dayNumber: 5,
      slug: 'public-spaces-monologue',
      title: { vi: 'Bài nói 1 phút: Thành phố thuộc về công dân', en: '1-Minute Talk: Cities Built for Citizens' },
      subtitle: { vi: 'to begin with, equally important, in other words, ultimately', en: 'Deliver a 1-minute B2 talk on public spaces and civic duty' },
      goal: {
        vi: 'Trình bày bài nói 1 phút kết nối không gian thứ ba, thư viện và trách nhiệm giữ gìn tài sản chung.',
        en: 'Deliver a 1-minute talk linking third places, libraries, and shared civic stewardship.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ Tuần 241 thành bài nói 1 phút hoàn chỉnh, sẵn sàng cho phần kiểm tra phản xạ và nhập vai cuối tuần.',
        en: 'Day 5 synthesizes Week 241 into a polished 1-minute talk ahead of the weekend drill and role-play.',
      },
      vocab: [
        { en: 'social cohesion', ipa: '/ˈsoʊ.ʃəl koʊˈhiː.ʒən/', vi: 'sự gắn kết xã hội', example: 'Parks and libraries quietly build social cohesion across income levels.', exampleVi: 'Công viên và thư viện âm thầm xây dựng sự gắn kết xã hội xuyên qua các mức thu nhập.' },
      ],
      patterns: [
        {
          en: 'In other words, [public spaces] are where [abstract civic equality] becomes [a daily lived experience].',
          vi: 'Nói cách khác, [không gian công cộng] là nơi [sự bình đẳng công dân trừu tượng] trở thành [trải nghiệm sống hằng ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesion /koʊˈhiː.ʒən/',
          ipa: '/koʊˈhiː.ʒən/',
          tip: { vi: 'Nhấn âm 2 HEE, âm cuối /ʒən/: kô-HEE-zhần.', en: 'Stress HEE with a soft /ʒ/ ending: koh-HEE-zhuhn.' },
          example: 'cohesion · inclusive · stewardship',
        },
      ],
      audioLines: [
        'Great cities are measured not only by their skyscrapers, but by the quality of their civic commons.',
        'To begin with, free third places like parks and public libraries act as social equalizers where everyone belongs.',
        'Equally important, keeping these spaces welcoming requires both clear municipal regulation and active community stewardship.',
        'In other words, public spaces are where abstract civic equality becomes a daily lived experience.',
        'Ultimately, when citizens care for shared places and cities protect them from over-commercialization, social cohesion thrives.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý các cụm nối To begin with, Equally important, In other words.', en: 'Listen and track To begin with, Equally important, and In other words.' },
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute unscripted talk.' },
      ],
      voicePromptEn: 'In other words, inclusive public spaces turn abstract civic equality into a daily lived experience.',
      voicePromptVi: 'Nói cách khác, không gian công cộng bao trùm biến sự bình đẳng công dân thành trải nghiệm sống hằng ngày.',
      nextDayTeaser: { vi: 'Ngày 6: Phòng khám phát âm & Speed Drill Tuần 241!', en: 'Day 6: Pronunciation clinic & Week 241 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week241-speed-drill',
      title: { vi: 'Phòng khám phát âm & Phản xạ nhanh B2', en: 'Pronunciation Clinic & Speed Q&A' },
      subtitle: { vi: 'Luyện phát âm & trả lời nhanh 5 câu hỏi về không gian công cộng', en: 'Polish pronunciation and answer 5 civic space prompts' },
      goal: {
        vi: 'Phát âm rõ các từ vựng công dân và trả lời nhanh 5 câu hỏi B2.',
        en: 'Pronounce civic vocabulary clearly and answer 5 B2 prompts rapidly.',
      },
      intro: {
        vi: 'Hôm nay bạn kiểm tra phát âm cohesion, privatization, sanctuary rồi luyện phản xạ 5 câu hỏi về không gian chung.',
        en: 'Today we check cohesion, privatization, and sanctuary before running 5 rapid civic-space questions.',
      },
      vocab: [
        { en: 'upkeep', ipa: '/ˈʌp.kiːp/', vi: 'việc bảo trì, giữ gìn', example: 'Consistent upkeep shows residents that a neighborhood is valued.', exampleVi: 'Việc bảo trì đều đặn cho cư dân thấy khu phố của họ được coi trọng.' },
      ],
      patterns: [
        {
          en: 'Investing in [upkeep] pays off by [deterring vandalism and boosting local pride].',
          vi: 'Đầu tư vào [bảo trì] mang lại lợi ích nhờ [ngăn phá hoại và nâng cao niềm tự hào địa phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesion · sanctuary · privatization',
          ipa: '/koʊˈhiː.ʒən · ˈsæŋk.tʃu.er.i · ˌpraɪ.və.t̬əˈzeɪ.ʃən/',
          tip: { vi: 'Giữ rõ âm /ʒ/ trong cohe-sion và /tʃu/ trong sanc-tu-ary.', en: 'Keep /ʒ/ clear in cohesion and /tʃu/ in sanctuary.' },
          example: 'cohesion · sanctuary · privatization',
        },
      ],
      audioLines: [
        'Third places anchor social cohesion across generations.',
        'Underfunded libraries still serve as essential digital equalizers.',
        'Consistent upkeep and community stewardship protect shared parks.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill với lập luận súc tích.', en: 'Complete all 5 Speed Drill questions concisely.' },
      ],
      voicePromptEn: 'Consistent upkeep and community stewardship keep third places safe, inclusive, and welcoming for everyone.',
      voicePromptVi: 'Bảo trì đều đặn và tinh thần gìn giữ chung giúp không gian thứ ba an toàn, bao trùm và chào đón mọi người.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp ủy ban công viên cùng Đại diện Sở Văn hóa Sofia!', en: 'Day 7: Role-play a city park committee meeting with Sofia!' },
      speedDrill: [
        {
          id: 'w241-sd1',
          questionEn: 'Why are free "third places" important in modern cities?',
          questionVi: 'Tại sao các "không gian thứ ba" miễn phí lại quan trọng ở đô thị hiện đại?',
          responseSeconds: 6,
          modelAnswerEn: 'Because they let people gather and build a sense of belonging without having to spend money.',
          hintVi: 'Nhấn mạnh việc tụ họp không cần trả tiền và "sense of belonging".',
        },
        {
          id: 'w241-sd2',
          questionEn: 'Why do public libraries still matter in the internet age?',
          questionVi: 'Tại sao thư viện công cộng vẫn quan trọng trong thời đại internet?',
          responseSeconds: 6,
          modelAnswerEn: 'Far from being obsolete, they act as social equalizers offering free digital access and safe study space.',
          hintVi: 'Dùng "Far from being obsolete" và "social equalizers".',
        },
        {
          id: 'w241-sd3',
          questionEn: 'How should cities balance fines and community stewardship in parks?',
          questionVi: 'Thành phố nên cân bằng giữa xử phạt và tinh thần tự quản cộng đồng ở công viên thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Enforcement deters blatant littering, while volunteer cleanups and local pride build lasting stewardship.',
          hintVi: 'Kết hợp "enforcement" với "community stewardship".',
        },
        {
          id: 'w241-sd4',
          questionEn: 'What risk comes with privately managed public plazas?',
          questionVi: 'Rủi ro nào đi kèm với các quảng trường công cộng do tư nhân quản lý?',
          responseSeconds: 6,
          modelAnswerEn: 'Strict private rules or guards can quietly exclude people and shrink genuine accessibility.',
          hintVi: 'Nhắc đến "exclude" và "accessibility".',
        },
        {
          id: 'w241-sd5',
          questionEn: 'What makes a public plaza genuinely inclusive for seniors and families?',
          questionVi: 'Điều gì làm một quảng trường công cộng thực sự bao trùm cho người già và gia đình?',
          responseSeconds: 6,
          modelAnswerEn: 'Shaded seating, step-free ramps, clean restrooms, and safe pedestrian crossings.',
          hintVi: 'Nêu các chi tiết thiết kế tiếp cận thực tế.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week241-roleplay',
      title: { vi: 'Nhập vai: Bảo vệ công viên & Thư viện khu phố', en: 'Role-Play: Defending the Civic Commons' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Đại diện Sở Quy hoạch Sofia', en: '8-turn civic committee meeting with Sofia' },
      goal: {
        vi: 'Tranh luận bảo vệ không gian công cộng miễn phí trước đề xuất thương mại hóa và cắt giảm ngân sách thư viện.',
        en: 'Advocate for free inclusive public spaces against over-commercialization and library cuts.',
      },
      intro: {
        vi: 'Thành phố đang cân nhắc cho thuê một phần công viên trung tâm làm khu ẩm thực cao cấp và cắt giờ mở cửa thư viện. Bạn trao đổi với Sofia từ Sở Quy hoạch.',
        en: 'The city is considering leasing part of a central park to upscale vendors and trimming library hours. You meet Sofia from the Planning Office.',
      },
      vocab: [
        { en: 'public mandate', ipa: '/ˈpʌb.lɪk ˈmæn.deɪt/', vi: 'sứ mệnh phục vụ công chúng', example: 'Any partnership must respect the park’s core public mandate.', exampleVi: 'Mọi hợp tác đều phải tôn trọng sứ mệnh phục vụ công chúng cốt lõi của công viên.' },
      ],
      patterns: [
        {
          en: 'Only when [funding and clear rules] are guaranteed can [public spaces] fulfill their [public mandate].',
          vi: 'Chỉ khi [kinh phí và quy định rõ ràng] được đảm bảo, [không gian công cộng] mới hoàn thành [sứ mệnh phục vụ công chúng].',
        },
      ],
      pronunciation: [
        {
          sound: 'public mandate · social cohesion',
          ipa: '/ˈpʌb.lɪk ˈmæn.deɪt · ˈsoʊ.ʃəl koʊˈhiː.ʒən/',
          tip: { vi: 'Giữ giọng kiên định, thuyết phục bằng lợi ích xã hội dài hạn.', en: 'Use a firm, persuasive tone anchored in long-term civic value.' },
          example: 'public mandate · social cohesion · civic commons',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'To cover park maintenance costs, we are considering leasing a third of the lawn to private dining pavilions.' },
        { speaker: 'B', text: 'While upkeep budgets matter, commercializing the civic commons would price out families who rely on free third places.' },
        { speaker: 'A', text: 'And what about trimming library evening hours to save electricity?' },
        { speaker: 'B', text: 'Far from being an easy cut, closing early hurts working adults who depend on free digital access.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Sofia và tự đánh giá theo rubric.', en: 'Complete the 8-turn role-play with Sofia and self-rate.' },
      ],
      voicePromptEn: 'Only when parks and libraries remain free and inclusive can they fulfill their public mandate and strengthen social cohesion.',
      voicePromptVi: 'Chỉ khi công viên và thư viện còn miễn phí và bao trùm, chúng mới hoàn thành sứ mệnh công chúng và tăng cường gắn kết xã hội.',
      nextDayTeaser: { vi: 'Tuần 242: Văn hóa làm việc giữa các quốc gia!', en: 'Week 242: Work Culture Across Countries!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp bảo vệ không gian công viên và ngân sách thư viện cùng Sofia.', en: 'Civic committee meeting on park commercialization and library hours with Sofia.' },
        partnerName: 'Sofia',
        learnerRole: 'Thành viên Hội đồng Cộng đồng (Community Board Member)',
        lines: [
          { speaker: 'partner', en: 'Thanks for coming in. To fund park upkeep, we are considering leasing part of the central lawn to private cafés. How does the board view this?', vi: 'Cảm ơn bạn đã đến. Để có kinh phí bảo trì công viên, chúng tôi định cho các quán cà phê tư nhân thuê một phần bãi cỏ trung tâm. Hội đồng nghĩ sao?' },
          { speaker: 'learner', en: 'While upkeep funding is important, over-commercializing the civic commons would shrink free third places for ordinary families.', vi: 'Dù kinh phí bảo trì quan trọng, việc thương mại hóa quá mức tài sản chung sẽ thu hẹp không gian thứ ba miễn phí của các gia đình bình thường.', hint: { vi: 'Dùng "While...", "commercialize", "civic commons", "third places".', en: 'Use "While...", "commercialize", "civic commons", and "third places".' } },
          { speaker: 'partner', en: 'I see your concern. What if a private sponsor maintains the plaza in exchange for managing security rules?', vi: 'Tôi hiểu lo ngại đó. Nếu một nhà tài trợ tư nhân bảo trì quảng trường để đổi lấy quyền quản lý quy tắc an ninh thì sao?' },
          { speaker: 'learner', en: 'Even if private management keeps it spotless, public accessibility should never depend on arbitrary rules; clear municipal regulation is essential.', vi: 'Ngay cả khi quản lý tư nhân giữ nơi đó sạch bong, quyền tiếp cận công cộng không nên phụ thuộc quy định tùy tiện; quy định rõ của thành phố là thiết yếu.', hint: { vi: 'Dùng "Even if...", "accessibility", "regulation".', en: 'Use "Even if...", "accessibility", and "regulation".' } },
          { speaker: 'partner', en: 'Fair enough. We also face pressure to trim evening hours at the neighborhood library to balance the budget.', vi: 'Hợp lý. Chúng tôi cũng chịu áp lực cắt giờ mở cửa buổi tối tại thư viện khu phố để cân đối ngân sách.' },
          { speaker: 'learner', en: 'Far from being obsolete, underfunded libraries act as social equalizers—cutting evening hours hurts workers needing free digital access.', vi: 'Không hề lỗi thời, thư viện thiếu kinh phí vẫn là nhân tố san bằng xã hội—cắt giờ tối sẽ làm thiệt người đi làm cần tiếp cận số miễn phí.', hint: { vi: 'Dùng "Far from being...", "equalizers", "digital access".', en: 'Use "Far from being...", "equalizers", and "digital access".' } },
          { speaker: 'partner', en: 'If we keep the park and library fully public, how can residents help reduce littering and vandalism?', vi: 'Nếu ta giữ công viên và thư viện hoàn toàn công cộng, cư dân có thể giúp giảm xả rác và phá hoại thế nào?' },
          { speaker: 'learner', en: 'Only when consistent enforcement is paired with community stewardship—like volunteer cleanups—do citizens feel genuine civic duty and pride.', vi: 'Chỉ khi thực thi nhất quán đi đôi với tinh thần gìn giữ cộng đồng—như các buổi dọn dẹp tình nguyện—công dân mới thấy rõ trách nhiệm và niềm tự hào.', hint: { vi: 'Dùng đảo ngữ "Only when ... do citizens..." và "stewardship".', en: 'Use "Only when ... do citizens..." and "stewardship".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w241-c1', label: { vi: 'Cấu trúc nhấn mạnh & nhượng bộ B2', en: 'B2 emphasis & concession structures' }, description: { vi: 'Dùng chuẩn "Only when ... do ...", "Even if...", "Far from being...".', en: 'Used inversion and concession cleanly.' }, maxPoints: 5 },
        { id: 'w241-c2', label: { vi: 'Từ vựng không gian công cộng & công dân', en: 'Civic commons vocabulary' }, description: { vi: 'Vận dụng tự nhiên "third places", "commercialize", "accessibility", "stewardship".', en: 'Applied urban commons and civic duty terms accurately.' }, maxPoints: 5 },
        { id: 'w241-c3', label: { vi: 'Phát âm & ngữ điệu thuyết phục', en: 'Pronunciation & persuasive delivery' }, description: { vi: 'Nhấn chuẩn "commercialize", "accessibility", "cohesion".', en: 'Accurate stress and steady, persuasive tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_237_TO_241: LessonDay[] = [
  ...WEEK_237,
  ...WEEK_238,
  ...WEEK_239,
  ...WEEK_240,
  ...WEEK_241,
];
