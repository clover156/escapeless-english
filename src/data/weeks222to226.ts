import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_222 = buildWeekLessons({
  weekNumber: 222,
  level: 'Level B1→B2',
  weekTitleVi: 'An ninh mạng & Nhận diện rủi ro',
  weekTitleEn: 'Cybersecurity & Incident Awareness',
  days: [
    {
      dayNumber: 1,
      slug: 'spotting-phishing-and-social-engineering',
      title: { vi: 'Nhận diện Phishing & Tấn công tâm lý', en: 'Spotting Phishing & Social Engineering' },
      subtitle: { vi: 'phishing, social engineering, spoofed, red flag', en: 'Catch deceptive messages before clicking' },
      goal: {
        vi: 'Mô tả được các dấu hiệu cảnh báo (red flags) của email lừa đảo và chiêu trò thao túng tâm lý ở trình độ B2.',
        en: 'Describe phishing red flags and social engineering tactics clearly at a B2 level.',
      },
      intro: {
        vi: 'Phần lớn sự cố bảo mật không bắt đầu từ hacker phá mã, mà từ một cú nhấp chuột vội vàng vào email giả mạo. Tuần 222 giúp bạn giao tiếp tự tin về an toàn số.',
        en: 'Most security incidents start not with broken code, but with a rushed click on a spoofed email. Week 222 builds your practical cybersecurity English.',
      },
      vocab: [
        { en: 'phishing', ipa: '/ˈfɪʃ.ɪŋ/', vi: 'lừa đảo giả mạo (qua email, tin nhắn) để đánh cắp thông tin', example: 'Phishing emails often create false urgency about account suspension.', exampleVi: 'Email lừa đảo thường tạo cảm giác khẩn cấp giả về việc khóa tài khoản.' },
        { en: 'social engineering', ipa: '/ˈsoʊ.ʃəl ˌen.dʒɪˈnɪr.ɪŋ/', vi: 'kỹ nghệ xã hội (thao túng tâm lý để lừa người dùng)', example: 'Social engineering exploits human trust rather than software flaws.', exampleVi: 'Kỹ nghệ xã hội khai thác lòng tin con người thay vì lỗ hổng phần mềm.' },
        { en: 'spoofed', ipa: '/spuːft/', vi: 'bị giả mạo địa chỉ / danh tính', example: 'Look closely at the sender domain—it is a spoofed address.', exampleVi: 'Hãy nhìn kỹ tên miền người gửi—đó là một địa chỉ giả mạo.' },
        { en: 'red flag', ipa: '/ˈred flæɡ/', vi: 'dấu hiệu cảnh báo đáng ngờ', example: 'An unexpected password reset link is an immediate red flag.', exampleVi: 'Đường dẫn đặt lại mật khẩu bất ngờ là dấu hiệu cảnh báo ngay lập tức.' },
      ],
      patterns: [
        {
          en: 'Whenever a message demands urgent action, treat it as a red flag and verify via an official channel.',
          vi: 'Bất cứ khi nào tin nhắn đòi hành động gấp, hãy xem đó là dấu hiệu cảnh báo và xác minh qua kênh chính thức.',
        },
      ],
      pronunciation: [
        {
          sound: 'phishing /ˈfɪʃ.ɪŋ/',
          ipa: '/ˈfɪʃ.ɪŋ/',
          tip: { vi: 'Đọc giống hệt "fishing": FISH-ing (âm /f/).', en: 'Pronounced just like "fishing": FISH-ing.' },
          example: 'phishing · spoofed · red flag',
        },
      ],
      audioLines: [
        'Attackers rely on social engineering because rushing someone is easier than breaking encryption.',
        'A spoofed sender domain paired with an urgent invoice request is a classic phishing red flag.',
        'Always verify unusual requests through a separate, trusted channel before sharing credentials.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nhại theo nhịp nhấn ở "red flag" và "official channel".', en: 'Listen and shadow the stress on "red flag" and "official channel".' },
      ],
      voicePromptEn: 'Whenever a message creates false urgency, treat it as a red flag and verify through an official channel.',
      voicePromptVi: 'Bất cứ khi nào tin nhắn tạo cảm giác gấp gáp giả, hãy coi đó là dấu hiệu cảnh báo và xác minh qua kênh chính thức.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe báo cáo sự cố rò rỉ mật khẩu & phản ứng nhanh!', en: 'Day 2: Listening to a live security incident check-in!' },
    },
    {
      dayNumber: 2,
      slug: 'incident-reporting-and-containment',
      title: { vi: 'Báo cáo sự cố & Khoanh vùng thiệt hại', en: 'Incident Reporting & Rapid Containment' },
      subtitle: { vi: 'breach, contain, revoke, escalate', en: 'Act fast without panic when something looks wrong' },
      goal: {
        vi: 'Nghe hiểu quy trình phản ứng sự cố: báo cáo ngay, thu hồi quyền truy cập và khoanh vùng rủi ro.',
        en: 'Understand incident-response steps: escalate immediately, revoke access, and contain risk.',
      },
      intro: {
        vi: 'Nếu lỡ bấm nhầm liên kết lạ, giấu giếm là sai lầm lớn nhất. Hãy nghe cách hai nhân viên xử lý sự cố bình tĩnh và đúng quy trình.',
        en: 'If someone clicks a suspicious link, hiding it is the worst mistake. Hear two teammates handle an incident calmly.',
      },
      vocab: [
        { en: 'contain', ipa: '/kənˈteɪn/', vi: 'khoanh vùng, ngăn chặn lây lan', example: 'Changing the password immediately helped contain the exposure.', exampleVi: 'Đổi mật khẩu ngay lập tức đã giúp khoanh vùng sự cố.' },
        { en: 'revoke', ipa: '/rɪˈvoʊk/', vi: 'thu hồi (quyền truy cập, phiên đăng nhập)', example: 'IT revoked all active sessions within five minutes.', exampleVi: 'Bộ phận IT đã thu hồi mọi phiên đăng nhập đang mở trong vòng năm phút.' },
        { en: 'escalate', ipa: '/ˈes.kə.leɪt/', vi: 'báo cáo lên cấp xử lý chuyên trách', example: 'Never hesitate to escalate suspicious login alerts.', exampleVi: 'Đừng bao giờ ngần ngại báo cáo ngay các cảnh báo đăng nhập lạ.' },
      ],
      patterns: [
        {
          en: 'The moment you notice [anomaly], escalate it so IT can revoke tokens and contain the risk.',
          vi: 'Ngay khi thấy [dấu hiệu bất thường], hãy báo cáo ngay để IT thu hồi phiên và khoanh vùng rủi ro.',
        },
      ],
      pronunciation: [
        {
          sound: 'escalate /ˈes.kə.leɪt/',
          ipa: '/ˈes.kə.leɪt/',
          tip: { vi: 'Nhấn âm đầu ES: ES-kə-leit.', en: 'Stress ES: ES-kuh-late.' },
          example: 'escalate · revoke · contain',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tuan', text: 'I think I just entered my work password on a fake login page—I feel terrible!' },
        { speaker: 'B', speakerLabel: 'Priya', text: 'Do not panic—telling us right away was the best move. Let us escalate this to IT immediately.' },
        { speaker: 'A', speakerLabel: 'Tuan', text: 'Should I change my password right now too?' },
        { speaker: 'B', speakerLabel: 'Priya', text: 'Yes, and IT will revoke your active sessions to contain the exposure before anyone uses it.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'The moment you spot a suspicious login, escalate it so IT can revoke active sessions and contain the risk.',
      voicePromptVi: 'Ngay khi thấy đăng nhập đáng ngờ, hãy báo cáo ngay để IT thu hồi phiên hoạt động và khoanh vùng rủi ro.',
      nextDayTeaser: { vi: 'Ngày 3: Nguyên tắc tối thiểu quyền (Least Privilege) & Vệ sinh mật khẩu!', en: 'Day 3: Least privilege & everyday password hygiene!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Tuấn và Priya rồi chọn đáp án đúng.', en: 'Listen to Tuan and Priya and choose the right answer.' },
        items: [
          {
            id: 'w222d2-q1',
            question: { vi: 'Priya đánh giá thế nào về việc Tuấn báo ngay sự cố?', en: 'How does Priya react to Tuan reporting the mistake immediately?' },
            options: ['She blames him for clicking', 'She says telling them right away was the best move', 'She tells him to wait until tomorrow'],
            correctIndex: 1,
            explanation: { vi: 'Priya nói báo ngay lập tức là hành động đúng đắn nhất.', en: 'Telling them right away was the best move.' },
          },
          {
            id: 'w222d2-q2',
            question: { vi: 'IT sẽ làm gì để khoanh vùng rủi ro?', en: 'What will IT do to contain the exposure?' },
            options: ['Delete Tuan’s email account', 'Revoke his active sessions', 'Turn off office Wi-Fi'],
            correctIndex: 1,
            explanation: { vi: 'IT sẽ thu hồi các phiên đăng nhập đang hoạt động.', en: 'Revoke his active sessions.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'least-privilege-and-hygiene',
      title: { vi: 'Vệ sinh bảo mật & Nguyên tắc phân quyền tối thiểu', en: 'Security Hygiene & Least Privilege' },
      subtitle: { vi: 'least privilege, password manager, vulnerability, patch', en: 'Reduce blast radius before trouble hits' },
      goal: {
        vi: 'Giải thích được các thói quen phòng ngừa đơn giản nhưng hiệu quả cao: trình quản lý mật khẩu, cập nhật vá lỗi và phân quyền vừa đủ.',
        en: 'Explain high-impact preventive habits: password managers, timely patching, and least privilege.',
      },
      intro: {
        vi: 'Phòng bệnh hơn chữa bệnh. Nguyên tắc "Least Privilege" (chỉ cấp đúng quyền cần thiết) giúp giảm thiểu thiệt hại ngay cả khi một tài khoản gặp sự cố.',
        en: 'Prevention beats cleanup. Least privilege ensures that even if one account is compromised, damage stays limited.',
      },
      vocab: [
        { en: 'least privilege', ipa: '/liːst ˈprɪv.əl.ɪdʒ/', vi: 'nguyên tắc quyền tối thiểu (chỉ cấp quyền vừa đủ làm việc)', example: 'Least privilege limits who can export sensitive customer tables.', exampleVi: 'Quyền tối thiểu giới hạn ai được phép xuất bảng dữ liệu khách hàng nhạy cảm.' },
        { en: 'vulnerability', ipa: '/ˌvʌl.nər.əˈbɪl.ə.t̬i/', vi: 'lỗ hổng bảo mật', example: 'Unpatched browsers leave known vulnerabilities open.', exampleVi: 'Trình duyệt chưa cập nhật để lại các lỗ hổng đã biết bị bỏ ngỏ.' },
        { en: 'patch', ipa: '/pætʃ/', vi: 'bản vá lỗi / cập nhật vá lỗi', example: 'Please install security patches as soon as they roll out.', exampleVi: 'Vui lòng cài bản vá bảo mật ngay khi có thông báo.' },
      ],
      patterns: [
        {
          en: 'Applying least privilege and installing patches promptly closes our most common vulnerabilities.',
          vi: 'Áp dụng quyền tối thiểu và cài bản vá kịp thời giúp bịt kín các lỗ hổng phổ biến nhất.',
        },
      ],
      pronunciation: [
        {
          sound: 'vulnerability /ˌvʌl.nər.əˈbɪl.ə.t̬i/',
          ipa: '/ˌvʌl.nər.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm chính BIL: vul-nər-ə-BIL-ə-tee.', en: 'Primary stress on BIL: vul-nuhr-uh-BIL-uh-tee.' },
          example: 'vulnerability · privilege · patch',
        },
      ],
      audioLines: [
        'Most breaches exploit known vulnerabilities that already have a security patch available.',
        'Using a password manager with unique passphrases stops one leaked site from unlocking everything else.',
        'Combined with least privilege, everyday security hygiene shrinks our risk dramatically.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện phát âm từ "vulnerability".', en: 'Listen and practice pronouncing "vulnerability".' },
      ],
      voicePromptEn: 'Applying least privilege and installing security patches promptly closes our most common vulnerabilities.',
      voicePromptVi: 'Áp dụng quyền tối thiểu và cài bản vá bảo mật kịp thời giúp đóng lại các lỗ hổng phổ biến nhất.',
      nextDayTeaser: { vi: 'Ngày 4: Họp rút kinh nghiệm sau sự cố (Blameless Post-Mortem)!', en: 'Day 4: Running a blameless security post-mortem!' },
    },
    {
      dayNumber: 4,
      slug: 'blameless-post-mortem-culture',
      title: { vi: 'Văn hóa Rút kinh nghiệm không đổ lỗi (Post-Mortem)', en: 'Blameless Post-Mortem Culture' },
      subtitle: { vi: 'post-mortem, blameless, safeguard, transparency', en: 'Fix systems, not people, after an incident' },
      goal: {
        vi: 'Thảo luận được lý do văn hóa không đổ lỗi giúp nhân viên báo cáo sự cố sớm hơn và hệ thống an toàn hơn.',
        en: 'Explain why a blameless post-mortem encourages faster reporting and stronger safeguards.',
      },
      intro: {
        vi: 'Nếu nhân viên sợ bị phạt khi báo cáo lỗi, họ sẽ giấu nhẹm cho đến khi quá muộn. Hãy nghe cách hai trưởng nhóm xây dựng văn hóa an toàn tâm lý.',
        en: 'If staff fear punishment for reporting mistakes, incidents stay hidden. Hear two leads build a blameless security culture.',
      },
      vocab: [
        { en: 'post-mortem', ipa: '/ˌpoʊstˈmɔːr.təm/', vi: 'buổi họp tổng kết rút kinh nghiệm sau sự cố', example: 'Our post-mortem focused on fixing alert delays.', exampleVi: 'Buổi rút kinh nghiệm của ta tập trung sửa lỗi chậm cảnh báo.' },
        { en: 'blameless', ipa: '/ˈbleɪm.ləs/', vi: 'không đổ lỗi cá nhân', example: 'A blameless review encourages honesty over finger-pointing.', exampleVi: 'Đánh giá không đổ lỗi khuyến khích sự trung thực thay vì chỉ tay trách móc.' },
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp bảo vệ phòng ngừa', example: 'We added an external-email banner as an extra safeguard.', exampleVi: 'Chúng tôi thêm nhãn cảnh báo email bên ngoài như một lớp bảo vệ bổ sung.' },
      ],
      patterns: [
        {
          en: 'In a blameless post-mortem, we ask how the system failed the person, then add a stronger safeguard.',
          vi: 'Trong buổi rút kinh nghiệm không đổ lỗi, ta hỏi hệ thống đã thiếu sót ở đâu rồi bổ sung lớp bảo vệ.',
        },
      ],
      pronunciation: [
        {
          sound: 'blameless /ˈbleɪm.ləs/',
          ipa: '/ˈbleɪm.ləs/',
          tip: { vi: 'Nhấn âm đầu BLAME: BLAME-ləs.', en: 'Stress BLAME: BLAME-luhs.' },
          example: 'blameless · post-mortem · safeguard',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chris', text: 'After yesterday’s phishing scare, should we discipline the person who clicked?' },
        { speaker: 'B', speakerLabel: 'An', text: 'No—punishing people makes them hide mistakes next time. Let us run a blameless post-mortem instead.' },
        { speaker: 'A', speakerLabel: 'Chris', text: 'So what system safeguard would actually prevent that click?' },
        { speaker: 'B', speakerLabel: 'An', text: 'Hardware security keys plus a clear warning banner on all external emails.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'A blameless post-mortem encourages fast reporting and helps us add stronger system safeguards.',
      voicePromptVi: 'Rút kinh nghiệm không đổ lỗi khuyến khích báo cáo nhanh và giúp ta thêm các lớp bảo vệ hệ thống vững chắc hơn.',
      nextDayTeaser: { vi: 'Ngày 5: Nói bài 1 phút hướng dẫn đội ngũ nhận diện & báo cáo sự cố!', en: 'Day 5: 1-minute team security awareness brief!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w222d4-q1',
            question: { vi: 'Vì sao An phản đối việc phạt nhân viên bấm nhầm link?', en: 'Why does An oppose punishing the employee who clicked?' },
            options: ['IT will fix it for free', 'Punishment makes people hide future mistakes', 'The link was harmless'],
            correctIndex: 1,
            explanation: { vi: 'Hình phạt khiến mọi người giấu lỗi ở những lần sau.', en: 'Punishing people makes them hide mistakes next time.' },
          },
          {
            id: 'w222d4-q2',
            question: { vi: 'An đề xuất thêm biện pháp bảo vệ hệ thống nào?', en: 'Which system safeguards does An suggest?' },
            options: ['Banning all emails', 'Hardware security keys and an external-email banner', 'Longer passwords only'],
            correctIndex: 1,
            explanation: { vi: 'Khóa bảo mật phần cứng và nhãn cảnh báo email bên ngoài.', en: 'Hardware security keys plus an external-email banner.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'security-awareness-brief-talk',
      title: { vi: 'Tổng hợp: Nhắc nhở an ninh mạng 1 phút cho nhóm', en: 'Synthesis: 1-Minute Security Awareness Brief' },
      subtitle: { vi: 'Nhận diện dấu hiệu → Báo cáo nhanh → Bảo vệ hệ thống', en: 'Spot red flags, escalate fast, improve safeguards' },
      goal: {
        vi: 'Trình bày mạch lạc trong 1 phút quy trình 3 bước khi nghi ngờ có rủi ro bảo mật tại nơi làm việc.',
        en: 'Deliver a clear 1-minute team briefing on spotting, reporting, and preventing security incidents.',
      },
      intro: {
        vi: 'Hôm nay bạn đóng vai người truyền thông nội bộ, nhắc đồng nghiệp giữ thói quen an toàn số mà không gây hoang mang.',
        en: 'Today you deliver a calm, practical 1-minute security reminder for coworkers.',
      },
      vocab: [
        { en: 'compromised', ipa: '/ˈkɑːm.prə.maɪzd/', vi: 'bị xâm nhập, bị lộ lọt', example: 'Report immediately if you suspect an account is compromised.', exampleVi: 'Hãy báo ngay nếu bạn nghi ngờ tài khoản bị xâm nhập.' },
      ],
      patterns: [
        {
          en: 'If an account might be compromised, speed matters more than perfection: escalate immediately so we can contain it.',
          vi: 'Nếu nghi tài khoản bị xâm nhập, tốc độ quan trọng hơn: hãy báo ngay để ta kịp khoanh vùng.',
        },
      ],
      pronunciation: [
        {
          sound: 'compromised /ˈkɑːm.prə.maɪzd/',
          ipa: '/ˈkɑːm.prə.maɪzd/',
          tip: { vi: 'Nhấn âm đầu KOM, giữ rõ âm cuối /zd/.', en: 'Stress KOM and finish with /zd/.' },
          example: 'compromised · contain · safeguard',
        },
      ],
      audioLines: [
        'Quick security reminder: watch for red flags like spoofed sender domains or urgent payment requests.',
        'If you ever suspect an account is compromised, please escalate it within minutes—our process is blameless.',
        'Early reporting lets IT revoke sessions, contain the risk, and add stronger safeguards for everyone.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài nhắc nhở 3 câu.', en: 'Listen and shadow the 3-line briefing.' },
        { vi: 'Thu âm 1 phút hướng dẫn nhóm của bạn về an toàn thông tin.', en: 'Record a 1-minute security awareness brief for your team.' },
      ],
      voicePromptEn: 'If you suspect an account is compromised, escalate it immediately so IT can revoke sessions and contain the risk.',
      voicePromptVi: 'Nếu nghi ngờ tài khoản bị xâm nhập, hãy báo cáo ngay để IT thu hồi phiên và khoanh vùng rủi ro.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý tình huống bảo mật khẩn cấp!', en: 'Day 6: Speed Drill on urgent security scenarios!' },
    },
    {
      dayNumber: 6,
      slug: 'cybersecurity-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ tình huống An ninh mạng', en: 'Speed Drill: Incident Awareness' },
      subtitle: { vi: '5 tình huống xử lý email lạ, lộ mật khẩu & lỗ hổng', en: 'Respond to 5 security situations in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ đúng quy trình khi gặp email giả mạo, tài khoản nghi lộ hoặc đồng nghiệp ngại báo cáo.',
        en: 'Give crisp, accurate responses to phishing, compromised accounts, and post-mortem questions.',
      },
      intro: {
        vi: 'Trong sự cố mạng, từng phút đều quý giá. Hãy luyện bật câu phản ứng chuẩn xác ngay lập tức!',
        en: 'During a security scare, every minute counts. Practice crisp, calm responses now!',
      },
      vocab: [
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'xác minh lại', example: 'Always verify wire requests by calling a known number.', exampleVi: 'Luôn xác minh yêu cầu chuyển tiền bằng cách gọi số đã biết.' },
      ],
      patterns: [
        {
          en: 'Do not click that link—verify the request through an official channel first.',
          vi: 'Đừng bấm vào liên kết đó—hãy xác minh yêu cầu qua kênh chính thức trước.',
        },
      ],
      pronunciation: [
        {
          sound: 'verify /ˈver.ə.faɪ/',
          ipa: '/ˈver.ə.faɪ/',
          tip: { vi: 'Nhấn âm đầu VER: VER-ə-fai.', en: 'Stress VER: VER-uh-fy.' },
          example: 'verify · phishing · revoke',
        },
      ],
      audioLines: [
        'That urgent invoice uses a spoofed domain—do not reply or click.',
        'Escalate immediately so IT can revoke tokens and contain the incident.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng tốc độ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Do not click that urgent link—it looks like a spoofed domain, so verify it through an official channel.',
      voicePromptVi: 'Đừng bấm vào liên kết gấp đó—trông giống tên miền giả mạo, hãy xác minh qua kênh chính thức.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý sự cố phishing cùng Quản lý IT!', en: 'Day 7: Role-play handling a phishing alert with IT!' },
      speedDrill: [
        {
          id: 'w222-sd1',
          promptEn: 'A teammate receives an urgent email from the "CEO" asking for gift cards.',
          promptVi: 'Đồng nghiệp nhận email gấp từ "CEO" nhờ mua thẻ quà tặng.',
          sampleAnswerEn: 'That is a classic phishing red flag—do not reply, and verify via an official channel.',
          sampleAnswerVi: 'Dùng "phishing", "red flag", "verify".',
          targetSeconds: 5,
        },
        {
          id: 'w222-sd2',
          promptEn: 'Someone admits they accidentally typed their password on a fake site.',
          promptVi: 'Có người thú nhận lỡ nhập mật khẩu vào trang giả mạo.',
          sampleAnswerEn: 'Escalate it to IT immediately so they can revoke active sessions and contain the exposure.',
          sampleAnswerVi: 'Dùng "escalate", "revoke", "contain".',
          targetSeconds: 6,
        },
        {
          id: 'w222-sd3',
          promptEn: 'Explain why everyone should not have admin access to customer databases.',
          promptVi: 'Giải thích vì sao không phải ai cũng nên có quyền quản trị dữ liệu khách hàng.',
          sampleAnswerEn: 'Following least privilege limits the blast radius if one account is compromised.',
          sampleAnswerVi: 'Dùng "least privilege" và "compromised".',
          targetSeconds: 6,
        },
        {
          id: 'w222-sd4',
          promptEn: 'A manager wants to blame an employee after a security scare.',
          promptVi: 'Quản lý muốn khiển trách cá nhân sau một sự cố suýt xảy ra.',
          sampleAnswerEn: 'A blameless post-mortem works better because it encourages early reporting and stronger safeguards.',
          sampleAnswerVi: 'Dùng "blameless post-mortem" và "safeguards".',
          targetSeconds: 6,
        },
        {
          id: 'w222-sd5',
          promptEn: 'Remind a coworker why delaying software updates is risky.',
          promptVi: 'Nhắc đồng nghiệp vì sao trì hoãn cập nhật phần mềm là rủi ro.',
          sampleAnswerEn: 'Skipping security patches leaves known vulnerabilities open to attackers.',
          sampleAnswerVi: 'Dùng "security patches" và "vulnerabilities".',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'security-incident-roleplay',
      title: { vi: 'Nhập vai: Xử lý cảnh báo Phishing cùng IT', en: 'Role-Play: Handling a Phishing Alert' },
      subtitle: { vi: '8 lượt phối hợp khoanh vùng & rút kinh nghiệm không đổ lỗi', en: '8-turn incident containment & post-mortem' },
      goal: {
        vi: 'Phối hợp bình tĩnh với Quản lý Bảo mật để khoanh vùng tài khoản nghi lộ và đề xuất lớp bảo vệ mới.',
        en: 'Coordinate calmly with the Security Lead to contain a phishing alert and propose new safeguards.',
      },
      intro: {
        vi: 'Một nhân viên trong nhóm bạn vừa nhận email giả mạo nhà cung cấp và đã lỡ bấm vào. Hãy trao đổi với Alex (Security Lead) để xử lý nhanh và đúng chuẩn.',
        en: 'A teammate clicked a spoofed vendor email. Work with Security Lead Alex to contain it and strengthen team safeguards.',
      },
      vocab: [
        { en: 'blast radius', ipa: '/ˈblæst ˌreɪ.di.əs/', vi: 'phạm vi ảnh hưởng của sự cố', example: 'Least privilege keeps the blast radius small.', exampleVi: 'Quyền tối thiểu giữ cho phạm vi ảnh hưởng của sự cố luôn nhỏ.' },
      ],
      patterns: [
        {
          en: 'Once we contain the immediate risk, let us schedule a blameless post-mortem to upgrade our safeguards.',
          vi: 'Khi đã khoanh vùng xong rủi ro trước mắt, hãy tổ chức họp rút kinh nghiệm không đổ lỗi để nâng cấp lớp bảo vệ.',
        },
      ],
      pronunciation: [
        {
          sound: 'blast radius /ˈblæst ˌreɪ.di.əs/',
          ipa: '/ˈblæst ˌreɪ.di.əs/',
          tip: { vi: 'Nhấn BLAST và RAY: BLAST RAY-dee-əs.', en: 'Stress BLAST and RAY: BLAST RAY-dee-uhs.' },
          example: 'blast radius · revoke · blameless',
        },
      ],
      audioLines: [
        'Fast escalation kept the blast radius tiny.',
        'Now let us turn this close call into a stronger safeguard for the whole team.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt xử lý sự cố với Security Lead Alex.', en: 'Complete the 8-turn incident response with Security Lead Alex.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 222.', en: 'Self-assess with the Week 222 rubric.' },
      ],
      voicePromptEn: 'Fast escalation kept the blast radius small, and a blameless post-mortem will help us add stronger safeguards.',
      voicePromptVi: 'Báo cáo nhanh đã giữ phạm vi ảnh hưởng nhỏ, và buổi rút kinh nghiệm không đổ lỗi sẽ giúp ta thêm lớp bảo vệ vững hơn.',
      nextDayTeaser: { vi: 'Tuần 223: Hệ sinh thái số & Ứng dụng đám mây!', en: 'Week 223: Cloud, Apps & Digital Ecosystems!' },
      rolePlay: {
        scenario: { vi: 'Phối hợp xử lý sự cố email giả mạo và lập kế hoạch phòng ngừa với Security Lead Alex.', en: 'Coordinating a phishing response and prevention plan with Security Lead Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Team Lead',
        lines: [
          { speaker: 'partner', en: 'Thanks for escalating that alert so quickly. Did your teammate enter their password on the spoofed vendor link?', vi: 'Cảm ơn bạn đã báo cáo cảnh báo đó rất nhanh. Nhân viên nhóm bạn có nhập mật khẩu vào đường dẫn nhà cung cấp giả mạo không?' },
          { speaker: 'learner', en: 'Yes, they realized it looked like phishing right after submitting and told me immediately so we could contain it.', vi: 'Có ạ, bạn ấy nhận ra trông giống lừa đảo ngay sau khi gửi và báo mình lập tức để kịp khoanh vùng.', hint: { vi: 'Dùng "phishing" và "contain".', en: 'Confirm they spotted the phishing and reported fast to contain it.' } },
          { speaker: 'partner', en: 'Good thing they spoke up! I have already revoked all active sessions and reset their credentials.', vi: 'May mà bạn ấy lên tiếng ngay! Mình đã thu hồi mọi phiên hoạt động và đặt lại thông tin đăng nhập rồi.' },
          { speaker: 'learner', en: 'Thank you. Since they only have standard access under least privilege, is the blast radius limited?', vi: 'Cảm ơn bạn. Vì bạn ấy chỉ có quyền tiêu chuẩn theo nguyên tắc quyền tối thiểu, phạm vi ảnh hưởng có bị giới hạn không?', hint: { vi: 'Hỏi về "least privilege" và "blast radius".', en: 'Ask if least privilege limited the blast radius.' } },
          { speaker: 'partner', en: 'Yes—no admin or billing systems were reachable. Now, should we send a warning to the team?', vi: 'Đúng rồi—không hệ thống quản trị hay thanh toán nào bị chạm tới. Giờ mình có nên gửi cảnh báo cho cả nhóm không?' },
          { speaker: 'learner', en: 'Definitely—let us highlight the spoofed domain red flag and remind everyone to install pending security patches.', vi: 'Chắc chắn rồi—hãy nêu rõ dấu hiệu tên miền giả mạo và nhắc mọi người cài các bản vá bảo mật đang chờ.', hint: { vi: 'Nhắc "spoofed domain", "red flag", "security patches".', en: 'Highlight the red flag and pending security patches.' } },
          { speaker: 'partner', en: 'Will do. Do you want to hold a quick review tomorrow?', vi: 'Mình sẽ làm ngay. Bạn có muốn họp rà soát nhanh vào ngày mai không?' },
          { speaker: 'learner', en: 'Yes, a short blameless post-mortem so people feel safe reporting early and we can add better email safeguards.', vi: 'Có chứ, một buổi rút kinh nghiệm ngắn không đổ lỗi để mọi người yên tâm báo sớm và ta thêm lớp bảo vệ email tốt hơn.', hint: { vi: 'Chốt bằng "blameless post-mortem" và "safeguards".', en: 'Propose a blameless post-mortem to improve safeguards.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w222-r1',
          label: { vi: 'Từ vựng an ninh mạng B2', en: 'B2 Cybersecurity Vocabulary' },
          description: { vi: 'Sử dụng chính xác phishing, spoofed, contain, revoke, least privilege và blast radius.', en: 'Accurately uses phishing, spoofed, contain, revoke, least privilege, and blast radius.' },
          maxPoints: 5,
        },
        {
          id: 'w222-r2',
          label: { vi: 'Phản ứng sự cố bình tĩnh & xây dựng', en: 'Calm, Constructive Incident Response' },
          description: { vi: 'Ưu tiên báo cáo nhanh, khoanh vùng và văn hóa không đổ lỗi.', en: 'Prioritizes rapid escalation, containment, and blameless prevention.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_223 = buildWeekLessons({
  weekNumber: 223,
  level: 'Level B1→B2',
  weekTitleVi: 'Hệ sinh thái số & Ứng dụng đám mây',
  weekTitleEn: 'Cloud, Apps & Digital Ecosystems',
  days: [
    {
      dayNumber: 1,
      slug: 'cloud-integration-and-silos',
      title: { vi: 'Tích hợp đám mây & Phá bỏ ốc đảo dữ liệu', en: 'Cloud Integration & Breaking Data Silos' },
      subtitle: { vi: 'ecosystem, integration, data silo, sync', en: 'Connect tools so teams stop copying data manually' },
      goal: {
        vi: 'Mô tả được vấn đề dữ liệu rời rạc (data silos) và lợi ích của việc tích hợp các ứng dụng đám mây.',
        en: 'Describe data silos and explain the value of cloud app integration at a B2 level.',
      },
      intro: {
        vi: 'Khi đội bán hàng dùng một app, kế toán dùng app khác và hai bên phải copy tay qua lại, đó gọi là "data silo". Tuần 223 giúp bạn nói trôi chảy về hệ sinh thái số.',
        en: 'When sales and finance use disconnected tools and copy data by hand, that is a data silo. Week 223 covers cloud ecosystems clearly.',
      },
      vocab: [
        { en: 'ecosystem', ipa: '/ˈiː.koʊˌsɪs.təm/', vi: 'hệ sinh thái (các ứng dụng liên kết với nhau)', example: 'A connected app ecosystem saves hours of manual updates.', exampleVi: 'Hệ sinh thái ứng dụng liên kết giúp tiết kiệm hàng giờ cập nhật thủ công.' },
        { en: 'data silo', ipa: '/ˈdeɪ.t̬ə ˈsaɪ.loʊ/', vi: 'ốc đảo dữ liệu (dữ liệu bị cô lập giữa các phòng ban)', example: 'Data silos prevent support teams from seeing recent billing changes.', exampleVi: 'Ốc đảo dữ liệu khiến đội hỗ trợ không thấy được thay đổi thanh toán gần đây.' },
        { en: 'integration', ipa: '/ˌɪn.t̬əˈɡreɪ.ʃən/', vi: 'sự tích hợp kết nối giữa các phần mềm', example: 'Native integration between Slack and Jira keeps tasks visible.', exampleVi: 'Tích hợp sẵn giữa Slack và Jira giúp mọi người theo dõi đầu việc dễ dàng.' },
        { en: 'sync', ipa: '/sɪŋk/', vi: 'đồng bộ hóa dữ liệu', example: 'Changes sync automatically across desktop and mobile.', exampleVi: 'Mọi thay đổi tự động đồng bộ giữa máy tính và điện thoại.' },
      ],
      patterns: [
        {
          en: 'Without proper integration, teams end up trapped in data silos and wasting hours syncing spreadsheets.',
          vi: 'Nếu thiếu tích hợp phù hợp, các nhóm sẽ bị kẹt trong ốc đảo dữ liệu và tốn hàng giờ đồng bộ bảng tính.',
        },
      ],
      pronunciation: [
        {
          sound: 'silo /ˈsaɪ.loʊ/',
          ipa: '/ˈsaɪ.loʊ/',
          tip: { vi: 'Nhấn âm đầu SAI: SAI-loh.', en: 'Stress SY: SY-loh.' },
          example: 'data silo · ecosystem · sync',
        },
      ],
      audioLines: [
        'Modern teams rarely rely on one giant app; instead, they build a flexible digital ecosystem.',
        'When tools lack integration, data silos form and staff waste hours copying records.',
        'Real-time cloud sync ensures everyone works from the same up-to-date numbers.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nhại theo nhịp nhấn ở "data silos" và "real-time cloud sync".', en: 'Listen and shadow the rhythm on "data silos" and "real-time cloud sync".' },
      ],
      voicePromptEn: 'Without proper integration, teams get stuck in data silos and waste hours manually syncing files.',
      voicePromptVi: 'Nếu thiếu tích hợp chuẩn, các nhóm sẽ bị kẹt trong ốc đảo dữ liệu và tốn hàng giờ đồng bộ tệp thủ công.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận chọn phần mềm SaaS & Rủi ro phụ thuộc!', en: 'Day 2: Listening to a SaaS evaluation & vendor lock-in chat!' },
    },
    {
      dayNumber: 2,
      slug: 'vendor-lock-in-and-interoperability',
      title: { vi: 'Phụ thuộc nhà cung cấp (Vendor Lock-In) & Khả năng tương thích', en: 'Vendor Lock-In & Interoperability' },
      subtitle: { vi: 'vendor lock-in, interoperable, migrate, portability', en: 'Choose cloud tools you can actually leave later' },
      goal: {
        vi: 'Nghe hiểu khái niệm bị khóa chặt vào một nhà cung cấp (vendor lock-in) và tầm quan trọng của khả năng xuất dữ liệu.',
        en: 'Understand vendor lock-in risks and why data portability matters when choosing cloud tools.',
      },
      intro: {
        vi: 'Nhiều công cụ đám mây rất dễ đăng ký nhưng cực khó chuyển đi khi bạn muốn đổi nhà cung cấp. Hãy nghe hai quản lý bàn cách tránh bẫy này.',
        en: 'Many cloud platforms are easy to join yet painful to leave. Hear two managers discuss avoiding vendor lock-in.',
      },
      vocab: [
        { en: 'vendor lock-in', ipa: '/ˈven.dər ˈlɑːk.ɪn/', vi: 'tình trạng bị trói chặt vào một nhà cung cấp', example: 'Proprietary file formats often cause expensive vendor lock-in.', exampleVi: 'Định dạng tệp độc quyền thường gây ra sự phụ thuộc tốn kém vào nhà cung cấp.' },
        { en: 'migrate', ipa: '/ˈmaɪ.ɡreɪt/', vi: 'di chuyển dữ liệu / hệ thống sang nền tảng mới', example: 'We plan to migrate our archive to a faster cloud host.', exampleVi: 'Chúng tôi dự định chuyển kho lưu trữ sang máy chủ đám mây nhanh hơn.' },
        { en: 'portability', ipa: '/ˌpɔːr.t̬əˈbɪl.ə.t̬i/', vi: 'tính di động (dễ dàng xuất và mang dữ liệu đi nơi khác)', example: 'Always check data portability before signing an annual contract.', exampleVi: 'Luôn kiểm tra khả năng xuất mang dữ liệu đi trước khi ký hợp đồng năm.' },
      ],
      patterns: [
        {
          en: 'Before adopting a new platform, we should verify data portability so we avoid vendor lock-in.',
          vi: 'Trước khi dùng nền tảng mới, ta nên kiểm tra khả năng xuất dữ liệu để tránh bị trói chặt vào nhà cung cấp.',
        },
      ],
      pronunciation: [
        {
          sound: 'migrate /ˈmaɪ.ɡreɪt/',
          ipa: '/ˈmaɪ.ɡreɪt/',
          tip: { vi: 'Nhấn âm đầu MY: MY-greit.', en: 'Stress MY: MY-grate.' },
          example: 'migrate · vendor lock-in · portability',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hannah', text: 'This all-in-one cloud suite is half the price of our current tools—should we switch?' },
        { speaker: 'B', speakerLabel: 'Devon', text: 'Wait—check their export options first. If we cannot export clean CSVs or JSON, we risk vendor lock-in.' },
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Good point. If they raise prices next year, migrating out would be a nightmare.' },
        { speaker: 'B', speakerLabel: 'Devon', text: 'Exactly. Data portability matters just as much as the introductory price.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'Before signing an annual cloud contract, we should verify data portability to avoid vendor lock-in.',
      voicePromptVi: 'Trước khi ký hợp đồng đám mây theo năm, ta nên kiểm tra khả năng mang dữ liệu đi để tránh bị trói chặt.',
      nextDayTeaser: { vi: 'Ngày 3: Mở rộng quy mô đám mây (Scalability) & Chi phí ẩn!', en: 'Day 3: Cloud scalability & hidden subscription costs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Hannah và Devon rồi chọn đáp án đúng.', en: 'Listen to Hannah and Devon and choose the right answer.' },
        items: [
          {
            id: 'w223d2-q1',
            question: { vi: 'Devon khuyên kiểm tra điều gì trước khi chuyển sang bộ công cụ giá rẻ?', en: 'What does Devon advise checking before switching to the cheaper suite?' },
            options: ['The mobile app icon', 'Export options and data portability', 'Customer support hours'],
            correctIndex: 1,
            explanation: { vi: 'Kiểm tra khả năng xuất dữ liệu sạch để tránh bị trói chặt.', en: 'Clean export options and data portability to avoid vendor lock-in.' },
          },
          {
            id: 'w223d2-q2',
            question: { vi: 'Điều gì khiến Hannah lo ngại nếu không xuất được dữ liệu?', en: 'What worries Hannah if data cannot be exported cleanly?' },
            options: ['Migrating out after a price hike would be a nightmare', 'Staff will forget passwords', 'Files will turn black and white'],
            correctIndex: 0,
            explanation: { vi: 'Nếu năm sau tăng giá, việc di chuyển sang nơi khác sẽ rất vất vả.', en: 'Migrating out if they raise prices next year.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'scalability-and-subscription-sprawl',
      title: { vi: 'Khả năng mở rộng (Scalability) & Lạm phát ứng dụng', en: 'Scalability & Subscription Sprawl' },
      subtitle: { vi: 'scalability, subscription sprawl, redundant, streamline', en: 'Grow smoothly without paying for unused apps' },
      goal: {
        vi: 'Thảo luận được hai mặt của hệ sinh thái SaaS: khả năng mở rộng linh hoạt và tình trạng chồng chéo quá nhiều phần mềm.',
        en: 'Discuss cloud scalability alongside the hidden cost of redundant SaaS subscriptions.',
      },
      intro: {
        vi: 'Đăng ký app đám mây quá dễ khiến nhiều công ty trả tiền cho 3–4 công cụ làm cùng một việc (subscription sprawl). Hãy học cách nói về tinh gọn hệ sinh thái số.',
        en: 'Easy signups often leave teams paying for three apps that do the same thing (subscription sprawl). Learn to discuss ecosystem cleanup.',
      },
      vocab: [
        { en: 'scalability', ipa: '/ˌskeɪ.ləˈbɪl.ə.t̬i/', vi: 'khả năng mở rộng quy mô linh hoạt', example: 'Cloud hosting gives startups instant scalability during traffic spikes.', exampleVi: 'Hạ tầng đám mây giúp startup mở rộng tức thì khi lượng truy cập tăng vọt.' },
        { en: 'redundant', ipa: '/rɪˈdʌn.dənt/', vi: 'dư thừa, trùng lặp chức năng', example: 'We canceled two redundant note-taking subscriptions last quarter.', exampleVi: 'Quý trước chúng tôi đã hủy hai gói app ghi chú trùng lặp.' },
        { en: 'consolidate', ipa: '/kənˈsɑː.lɪ.deɪt/', vi: 'hợp nhất, gom gọn lại', example: 'Consolidating chat and docs into one hub cut our monthly bill.', exampleVi: 'Gom chat và tài liệu về một chỗ đã giảm hóa đơn hằng tháng.' },
      ],
      patterns: [
        {
          en: 'By consolidating redundant tools, we keep cloud scalability while cutting subscription sprawl.',
          vi: 'Bằng cách gom gọn các công cụ trùng lặp, ta giữ được khả năng mở rộng mà vẫn giảm lãng phí gói thuê bao.',
        },
      ],
      pronunciation: [
        {
          sound: 'consolidate /kənˈsɑː.lɪ.deɪt/',
          ipa: '/kənˈsɑː.lɪ.deɪt/',
          tip: { vi: 'Nhấn âm hai SAH: kən-SAH-lə-deit.', en: 'Stress SAH: kuhn-SAH-luh-date.' },
          example: 'consolidate · redundant · scalability',
        },
      ],
      audioLines: [
        'Cloud platforms shine when you need rapid scalability without buying physical servers.',
        'However, unmonitored signups quickly create subscription sprawl and redundant monthly bills.',
        'Quarterly tool audits help teams consolidate overlapping apps and keep workflows clean.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện nói câu về "consolidating redundant tools".', en: 'Listen and practice speaking about consolidating redundant tools.' },
      ],
      voicePromptEn: 'By consolidating redundant apps, we keep cloud scalability while eliminating wasted subscription costs.',
      voicePromptVi: 'Bằng cách gom gọn các ứng dụng trùng lặp, ta giữ được khả năng mở rộng đám mây mà vẫn bỏ được chi phí thuê bao lãng phí.',
      nextDayTeaser: { vi: 'Ngày 4: So sánh công cụ All-in-One vs. Chuyên biệt (Best-of-Breed)!', en: 'Day 4: All-in-One suites vs. Best-of-Breed tools!' },
    },
    {
      dayNumber: 4,
      slug: 'all-in-one-vs-best-of-breed',
      title: { vi: 'Bộ công cụ Tất-cả-trong-một vs. Chuyên biệt', en: 'All-in-One Suites vs. Best-of-Breed' },
      subtitle: { vi: 'all-in-one, specialized, seamless, single source of truth', en: 'Pick the right ecosystem architecture for your team' },
      goal: {
        vi: 'So sánh ưu nhược điểm giữa một nền tảng tích hợp sẵn và việc ghép nhiều công cụ chuyên sâu.',
        en: 'Compare unified all-in-one suites against specialized best-of-breed tools.',
      },
      intro: {
        vi: 'Nên dùng một nền tảng làm được mọi thứ ở mức 7/10, hay ghép nhiều app chuyên sâu 10/10? Hãy nghe hai trưởng nhóm tranh luận.',
        en: 'Should a team use one 7/10 platform for everything, or connect specialized 10/10 apps? Hear two leads weigh the trade-offs.',
      },
      vocab: [
        { en: 'seamless', ipa: '/ˈsiːm.ləs/', vi: 'liền mạch, không có vết gãy', example: 'Single sign-on makes switching between apps feel seamless.', exampleVi: 'Đăng nhập một lần giúp chuyển đổi giữa các app thật liền mạch.' },
        { en: 'single source of truth', ipa: '/ˌsɪŋ.ɡəl sɔːrs əv ˈtruːθ/', vi: 'nguồn dữ liệu chuẩn duy nhất', example: 'One shared CRM serves as our single source of truth.', exampleVi: 'Một hệ thống CRM dùng chung đóng vai trò nguồn dữ liệu chuẩn duy nhất.' },
        { en: 'specialized', ipa: '/ˈspeʃ.əl.aɪzd/', vi: 'chuyên biệt, chuyên sâu một mảng', example: 'Designers often prefer specialized tools over generic suites.', exampleVi: 'Nhà thiết kế thường thích công cụ chuyên sâu hơn là bộ phần mềm đa năng.' },
      ],
      patterns: [
        {
          en: 'An all-in-one suite gives us a single source of truth, whereas specialized tools offer deeper features.',
          vi: 'Bộ tất-cả-trong-một cho ta nguồn dữ liệu chuẩn duy nhất, còn công cụ chuyên biệt lại có tính năng sâu hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'seamless /ˈsiːm.ləs/',
          ipa: '/ˈsiːm.ləs/',
          tip: { vi: 'Âm đầu kéo dài /iː/: SEEM-ləs.', en: 'Long /iː/: SEEM-luhs.' },
          example: 'seamless · specialized · single source of truth',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ken', text: 'Our design team wants a specialized whiteboard app, but we already pay for an all-in-one suite.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'If the suite’s built-in board slows them down, a specialized tool might be worth it—provided it syncs cleanly.' },
        { speaker: 'A', speakerLabel: 'Ken', text: 'Right—as long as project links stay in one hub so we keep a single source of truth.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Exactly! Seamless integration gives you the best of both worlds.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'An all-in-one hub keeps a single source of truth, while seamless integrations let specialized teams shine.',
      voicePromptVi: 'Trung tâm tất-cả-trong-một giữ nguồn dữ liệu chuẩn duy nhất, còn tích hợp liền mạch giúp các nhóm chuyên sâu phát huy tối đa.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút đề xuất dọn dẹp hệ sinh thái ứng dụng!', en: 'Day 5: 1-minute talk pitching an ecosystem cleanup!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w223d4-q1',
            question: { vi: 'Điều kiện để Linh đồng ý cho nhóm thiết kế dùng app bảng trắng chuyên biệt là gì?', en: 'Under what condition does Linh support the specialized whiteboard app?' },
            options: ['It must be free forever', 'It must sync cleanly with their hub', 'The whole company must use it'],
            correctIndex: 1,
            explanation: { vi: 'Miễn là nó đồng bộ mượt với hệ thống chính.', en: 'Provided it syncs cleanly.' },
          },
          {
            id: 'w223d4-q2',
            question: { vi: 'Ken nhấn mạnh cần giữ yếu tố nào ở trung tâm chính?', en: 'What does Ken want to preserve in the main hub?' },
            options: ['A single source of truth', 'Offline PDF exports', 'Custom fonts'],
            correctIndex: 0,
            explanation: { vi: 'Giữ một nguồn dữ liệu chuẩn duy nhất.', en: 'A single source of truth.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'digital-ecosystem-proposal-talk',
      title: { vi: 'Tổng hợp: Đề xuất tối ưu hệ sinh thái số 1 phút', en: 'Synthesis: 1-Minute Ecosystem Proposal' },
      subtitle: { vi: 'Phá bỏ ốc đảo → Gom app trùng → Giữ quyền mang dữ liệu', en: 'Break silos, consolidate tools, protect portability' },
      goal: {
        vi: 'Trình bày mạch lạc trong 1 phút kế hoạch tinh gọn các ứng dụng đám mây cho một nhóm hoặc doanh nghiệp.',
        en: 'Present a concise 1-minute plan to streamline cloud apps and eliminate data silos.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn ghép trọn bộ từ vựng Tuần 223 thành một đề xuất cải tiến công cụ làm việc cực kỳ thực tế.',
        en: 'Day 5 pulls Week 223 together into a practical cloud-ecosystem recommendation.',
      },
      vocab: [
        { en: 'interoperable', ipa: '/ˌɪn.t̬əˈrɑː.pər.ə.bəl/', vi: 'có thể tương tác, trao đổi dữ liệu qua lại với nhau', example: 'Open APIs keep our cloud stack interoperable.', exampleVi: 'API mở giúp các công cụ đám mây của ta tương tác được với nhau.' },
      ],
      patterns: [
        {
          en: 'To eliminate data silos and subscription sprawl, let us consolidate around interoperable cloud tools.',
          vi: 'Để xóa bỏ ốc đảo dữ liệu và lạm phát gói thuê bao, hãy gom gọn quanh các công cụ đám mây tương thích lẫn nhau.',
        },
      ],
      pronunciation: [
        {
          sound: 'interoperable /ˌɪn.t̬əˈrɑː.pər.ə.bəl/',
          ipa: '/ˌɪn.t̬əˈrɑː.pər.ə.bəl/',
          tip: { vi: 'Nhấn âm chính RAH: in-tər-RAH-pər-ə-bəl.', en: 'Primary stress on RAH: in-tuhr-RAH-puhr-uh-buhl.' },
          example: 'interoperable · consolidate · portability',
        },
      ],
      audioLines: [
        'Right now, our team pays for four redundant apps that create frustrating data silos.',
        'By consolidating onto two interoperable cloud platforms, we get seamless sync and a single source of truth.',
        'We also checked data portability upfront so we retain scalability without risking vendor lock-in.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài đề xuất 3 câu.', en: 'Listen and shadow the 3-line proposal.' },
        { vi: 'Thu âm 1 phút đề xuất tinh gọn bộ công cụ bạn đang dùng hằng ngày.', en: 'Record 1 minute proposing how to streamline your daily apps.' },
      ],
      voicePromptEn: 'By consolidating redundant tools onto interoperable cloud platforms, we remove data silos and avoid vendor lock-in.',
      voicePromptVi: 'Khi gom gọn công cụ trùng lặp lên các nền tảng đám mây tương thích, ta xóa được ốc đảo dữ liệu và tránh bị trói chặt.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tư vấn chọn công cụ đám mây!', en: 'Day 6: Speed Drill on cloud & ecosystem decisions!' },
    },
    {
      dayNumber: 6,
      slug: 'cloud-ecosystem-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ hệ sinh thái số', en: 'Speed Drill: Cloud & App Decisions' },
      subtitle: { vi: '5 tình huống đánh giá phần mềm & tích hợp trong 5–6 giây', en: 'Evaluate 5 cloud tool trade-offs quickly' },
      goal: {
        vi: 'Phản hồi nhanh các câu hỏi về tích hợp, khóa nhà cung cấp, nguồn dữ liệu chuẩn và gom gọn chi phí.',
        en: 'Respond swiftly on integrations, vendor lock-in, single source of truth, and tool consolidation.',
      },
      intro: {
        vi: 'Khi sếp hỏi "Có nên mua thêm app mới không?", bạn cần câu trả lời sắc bén ngay lập tức. Luyện ngay!',
        en: 'When leadership asks "Should we buy another app?", you need a sharp answer fast. Let’s drill!',
      },
      vocab: [
        { en: 'bottleneck', ipa: '/ˈbɑː.təl.nek/', vi: 'nút thắt cản trở luồng dữ liệu', example: 'Manual CSV uploads became our weekly reporting bottleneck.', exampleVi: 'Tải lên CSV thủ công đã trở thành nút thắt báo cáo hằng tuần.' },
      ],
      patterns: [
        {
          en: 'Before adding another app, let us check if it integrates cleanly with our single source of truth.',
          vi: 'Trước khi thêm một app nữa, hãy kiểm tra xem nó có tích hợp mượt với nguồn dữ liệu chuẩn không.',
        },
      ],
      pronunciation: [
        {
          sound: 'redundant /rɪˈdʌn.dənt/',
          ipa: '/rɪˈdʌn.dənt/',
          tip: { vi: 'Nhấn âm hai DUN: ri-DUN-dənt.', en: 'Stress DUN: ri-DUN-duhnt.' },
          example: 'redundant · seamless · migrate',
        },
      ],
      audioLines: [
        'Seamless integration beats copying numbers between disconnected spreadsheets.',
        'Check data portability before signing any multi-year cloud contract.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng tốc độ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Before adding another app, let us verify seamless integration and data portability first.',
      voicePromptVi: 'Trước khi thêm một ứng dụng nữa, hãy kiểm tra tích hợp liền mạch và khả năng xuất dữ liệu trước.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp tinh gọn hệ thống phần mềm công ty!', en: 'Day 7: Role-play streamlining a company’s app stack!' },
      speedDrill: [
        {
          id: 'w223-sd1',
          promptEn: 'Sales and support cannot see each other’s customer updates. Diagnose the issue.',
          promptVi: 'Đội bán hàng và hỗ trợ không thấy cập nhật khách hàng của nhau. Hãy chẩn đoán vấn đề.',
          sampleAnswerEn: 'We have a data silo—we need cloud integration so records sync into a single source of truth.',
          sampleAnswerVi: 'Dùng "data silo", "integration", "single source of truth".',
          targetSeconds: 6,
        },
        {
          id: 'w223-sd2',
          promptEn: 'Warn a teammate before they sign a cheap 3-year software contract.',
          promptVi: 'Cảnh báo đồng nghiệp trước khi ký hợp đồng phần mềm giá rẻ 3 năm.',
          sampleAnswerEn: 'Check data portability first so we do not get trapped in expensive vendor lock-in.',
          sampleAnswerVi: 'Dùng "data portability" và "vendor lock-in".',
          targetSeconds: 5,
        },
        {
          id: 'w223-sd3',
          promptEn: 'Finance complains the team pays for three different project trackers.',
          promptVi: 'Bộ phận tài chính phàn nàn nhóm đang trả tiền cho 3 app quản lý dự án.',
          sampleAnswerEn: 'We should consolidate those redundant subscriptions to cut sprawl and simplify workflows.',
          sampleAnswerVi: 'Dùng "consolidate", "redundant", "sprawl".',
          targetSeconds: 6,
        },
        {
          id: 'w223-sd4',
          promptEn: 'Explain why cloud hosting helps an e-commerce site during holiday sales.',
          promptVi: 'Giải thích vì sao hạ tầng đám mây giúp web bán hàng vào dịp lễ.',
          sampleAnswerEn: 'Cloud platforms give us instant scalability during sudden traffic spikes.',
          sampleAnswerVi: 'Dùng "scalability".',
          targetSeconds: 5,
        },
        {
          id: 'w223-sd5',
          promptEn: 'State the advantage of specialized tools if they connect well.',
          promptVi: 'Nêu lợi thế của công cụ chuyên biệt nếu chúng kết nối tốt.',
          sampleAnswerEn: 'Specialized tools give teams deeper features while seamless integrations keep data synced.',
          sampleAnswerVi: 'Dùng "specialized", "seamless", "synced".',
          targetSeconds: 6,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'ecosystem-audit-roleplay',
      title: { vi: 'Nhập vai: Họp rà soát & Hợp nhất ứng dụng', en: 'Role-Play: Cloud Stack Consolidation' },
      subtitle: { vi: '8 lượt thương lượng giữa Trưởng phòng Vận hành & Quản lý CNTT', en: '8-turn cloud ecosystem planning' },
      goal: {
        vi: 'Thống nhất được kế hoạch xóa bỏ ốc đảo dữ liệu, gom app trùng lặp và đảm bảo khả năng xuất dữ liệu.',
        en: 'Align on removing data silos, consolidating redundant apps, and protecting data portability.',
      },
      intro: {
        vi: 'Bạn và Quản lý CNTT Maya đang rà soát 14 phần mềm công ty đang trả phí. Hãy cùng nhau cắt bỏ phần dư thừa mà không làm gián đoạn công việc các nhóm.',
        en: 'You and IT Manager Maya are auditing 14 paid company apps. Trim redundancies without disrupting specialized teams.',
      },
      vocab: [
        { en: 'rollout', ipa: '/ˈroʊl.aʊt/', vi: 'lộ trình triển khai ra mắt', example: 'A phased rollout gives staff time to adapt smoothly.', exampleVi: 'Triển khai theo từng giai đoạn giúp nhân viên có thời gian thích nghi mượt mà.' },
      ],
      patterns: [
        {
          en: 'A phased rollout lets us migrate data safely without disrupting daily client work.',
          vi: 'Triển khai theo từng giai đoạn giúp ta di chuyển dữ liệu an toàn mà không làm gián đoạn việc với khách.',
        },
      ],
      pronunciation: [
        {
          sound: 'rollout /ˈroʊl.aʊt/',
          ipa: '/ˈroʊl.aʊt/',
          tip: { vi: 'Nhấn âm đầu ROLL: ROHL-aut.', en: 'Stress ROLL: ROHL-owt.' },
          example: 'rollout · migrate · consolidate',
        },
      ],
      audioLines: [
        'Consolidating our ecosystem will save budget and eliminate manual syncing.',
        'With a phased rollout, every team keeps seamless access during migration.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt rà soát hệ sinh thái với Maya.', en: 'Complete the 8-turn ecosystem audit with Maya.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 223.', en: 'Self-assess with the Week 223 rubric.' },
      ],
      voicePromptEn: 'A phased rollout lets us consolidate redundant apps, eliminate data silos, and migrate cleanly.',
      voicePromptVi: 'Triển khai theo từng giai đoạn giúp ta gom gọn ứng dụng trùng lặp, xóa ốc đảo dữ liệu và chuyển đổi sạch sẽ.',
      nextDayTeaser: { vi: 'Tuần 224: Trải nghiệm người dùng & Thiết kế hòa nhập!', en: 'Week 224: UX, Accessibility & Inclusive Design!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp rà soát chi phí và tích hợp phần mềm đám mây với IT Manager Maya.', en: 'Auditing cloud subscriptions and integrations with IT Manager Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Operations Lead',
        lines: [
          { speaker: 'partner', en: 'I just pulled our software bill—we are paying for fourteen cloud apps, and three of them do almost the exact same task tracking.', vi: 'Mình vừa kéo hóa đơn phần mềm—công ty đang trả tiền cho 14 ứng dụng đám mây, và 3 cái trong số đó làm việc theo dõi đầu việc gần như giống hệt nhau.' },
          { speaker: 'learner', en: 'That subscription sprawl is hurting our budget and creating data silos. Let us consolidate onto one interoperable hub.', vi: 'Tình trạng lạm phát gói thuê bao đó đang tốn ngân sách và tạo ra ốc đảo dữ liệu. Hãy gom gọn về một trung tâm tương thích nhé.', hint: { vi: 'Dùng "subscription sprawl", "data silos", "consolidate".', en: 'Mention sprawl, data silos, and consolidating.' } },
          { speaker: 'partner', en: 'Agreed. Still, the creative team insists on keeping their specialized design board instead of using a generic one.', vi: 'Đồng ý. Tuy nhiên, đội sáng tạo vẫn muốn giữ bảng thiết kế chuyên biệt thay vì dùng loại phổ thông.' },
          { speaker: 'learner', en: 'We can keep that specialized tool as long as it offers seamless integration and syncs links back to our single source of truth.', vi: 'Ta có thể giữ công cụ chuyên biệt đó miễn là nó tích hợp liền mạch và đồng bộ liên kết về nguồn dữ liệu chuẩn duy nhất.', hint: { vi: 'Dùng "specialized", "seamless integration", "single source of truth".', en: 'Allow the specialized tool if it syncs to the single source of truth.' } },
          { speaker: 'partner', en: 'Smart compromise. What about migrating historical files out of the two apps we are canceling?', vi: 'Thỏa hiệp thông minh đấy. Thế còn việc chuyển dữ liệu cũ ra khỏi hai app sắp hủy thì sao?' },
          { speaker: 'learner', en: 'Let us verify data portability first so we avoid any vendor lock-in or lost records during migration.', vi: 'Hãy kiểm tra khả năng xuất dữ liệu trước để tránh bị trói chặt hay mất hồ sơ khi di chuyển.', hint: { vi: 'Dùng "data portability" và "vendor lock-in".', en: 'Check portability to avoid vendor lock-in.' } },
          { speaker: 'partner', en: 'Good call—both apps support clean JSON and CSV exports. Should we switch everyone overnight?', vi: 'Chuẩn đấy—cả hai app đều hỗ trợ xuất JSON và CSV sạch. Ta chuyển toàn bộ trong một đêm nhé?' },
          { speaker: 'learner', en: 'Better to do a phased rollout over two weeks so teams adapt smoothly without downtime.', vi: 'Nên triển khai theo từng giai đoạn trong hai tuần để các nhóm thích nghi mượt mà không bị gián đoạn.', hint: { vi: 'Chốt bằng "phased rollout".', en: 'Recommend a phased rollout.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w223-r1',
          label: { vi: 'Từ vựng hệ sinh thái đám mây B2', en: 'B2 Cloud Ecosystem Vocabulary' },
          description: { vi: 'Dùng chính xác data silo, consolidate, vendor lock-in, portability và single source of truth.', en: 'Accurately uses data silo, consolidate, vendor lock-in, portability, and single source of truth.' },
          maxPoints: 5,
        },
        {
          id: 'w223-r2',
          label: { vi: 'Cân bằng tinh gọn & nhu cầu nhóm', en: 'Balancing Consolidation & Team Needs' },
          description: { vi: 'Biết giữ công cụ chuyên biệt khi cần và đề xuất lộ trình chuyển đổi an toàn.', en: 'Balances tool consolidation with specialized needs and a phased rollout.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_224 = buildWeekLessons({
  weekNumber: 224,
  level: 'Level B1→B2',
  weekTitleVi: 'Trải nghiệm người dùng & Thiết kế hòa nhập',
  weekTitleEn: 'UX, Accessibility & Inclusive Design',
  days: [
    {
      dayNumber: 1,
      slug: 'usability-and-cognitive-friction',
      title: { vi: 'Tính dễ dùng (Usability) & Giao diện trực quan', en: 'Usability & Intuitive Interfaces' },
      subtitle: { vi: 'intuitive, usability, clutter, affordance', en: 'Design flows that need no instruction manual' },
      goal: {
        vi: 'Đánh giá được một giao diện có trực quan hay không bằng vốn từ UX chuẩn B2.',
        en: 'Evaluate interface usability and visual clutter using precise B2 UX vocabulary.',
      },
      intro: {
        vi: 'Một giao diện đẹp nhưng khiến người dùng phải đoán xem nút nào bấm được thì chưa đạt. Tuần 224 giúp bạn bàn luận chuyên sâu về UX và thiết kế hòa nhập cho mọi người.',
        en: 'A pretty screen that forces users to guess what is clickable fails at UX. Week 224 covers usability, accessibility, and inclusive design.',
      },
      vocab: [
        { en: 'intuitive', ipa: '/ɪnˈtuː.ə.t̬ɪv/', vi: 'trực quan, nhìn là hiểu cách dùng ngay', example: 'An intuitive menu lets first-time visitors finish tasks without help.', exampleVi: 'Menu trực quan giúp người lần đầu truy cập hoàn thành việc mà không cần hướng dẫn.' },
        { en: 'usability', ipa: '/ˌjuː.zəˈbɪl.ə.t̬i/', vi: 'tính khả dụng, mức độ dễ sử dụng', example: 'Testing with five real users uncovered major usability flaws.', exampleVi: 'Thử nghiệm với năm người dùng thật đã phát hiện ra nhiều lỗi dễ dùng nghiêm trọng.' },
        { en: 'clutter', ipa: '/ˈklʌt̬.ər/', vi: 'sự rối mắt, bừa bộn trên giao diện', example: 'Removing visual clutter boosted form completion by twenty percent.', exampleVi: 'Loại bỏ chi tiết rối mắt đã tăng tỷ lệ hoàn tất biểu mẫu lên 20%.' },
        { en: 'consistency', ipa: '/kənˈsɪs.tən.si/', vi: 'tính nhất quán', example: 'Button consistency across screens builds user confidence.', exampleVi: 'Sự nhất quán của nút bấm qua các màn hình giúp người dùng tự tin thao tác.' },
      ],
      patterns: [
        {
          en: 'Reducing visual clutter and maintaining consistency make the flow far more intuitive.',
          vi: 'Giảm bớt chi tiết rối mắt và giữ tính nhất quán giúp luồng thao tác trực quan hơn hẳn.',
        },
      ],
      pronunciation: [
        {
          sound: 'intuitive /ɪnˈtuː.ə.t̬ɪv/',
          ipa: '/ɪnˈtuː.ə.t̬ɪv/',
          tip: { vi: 'Nhấn âm hai TOO: in-TOO-ə-tiv.', en: 'Stress TOO: in-TOO-uh-tiv.' },
          example: 'intuitive · usability · clutter',
        },
      ],
      audioLines: [
        'Great design feels invisible because every step is intuitive from the first glance.',
        'Visual clutter forces users to hunt for the next button and slows down usability.',
        'Clear hierarchy and label consistency let people focus on their goal instead of the interface.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nhại theo trọng âm của "intuitive" và "usability".', en: 'Listen and shadow stress in "intuitive" and "usability".' },
      ],
      voicePromptEn: 'Removing visual clutter and keeping button consistency make the checkout flow much more intuitive.',
      voicePromptVi: 'Loại bỏ chi tiết rối mắt và giữ sự nhất quán của nút bấm giúp luồng thanh toán trực quan hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe kiểm tra khả năng tiếp cận (Accessibility) cho người khuyết tật!', en: 'Day 2: Listening to an accessibility & screen-reader review!' },
    },
    {
      dayNumber: 2,
      slug: 'accessibility-and-screen-readers',
      title: { vi: 'Khả năng tiếp cận (Accessibility) & Trình đọc màn hình', en: 'Accessibility & Screen-Reader Readiness' },
      subtitle: { vi: 'accessibility, contrast, screen reader, alt text', en: 'Make digital products usable for everyone' },
      goal: {
        vi: 'Nghe hiểu các yêu cầu cơ bản về khả năng tiếp cận web/app: độ tương phản màu, văn bản thay thế và điều hướng bàn phím.',
        en: 'Understand core accessibility checks: color contrast, alt text, and keyboard navigation.',
      },
      intro: {
        vi: 'Thiết kế tốt không bỏ lại ai phía sau—kể cả người khiếm thị, người mù màu hay người đang dùng điện thoại dưới trời nắng gắt. Hãy nghe buổi rà soát sản phẩm sau.',
        en: 'Good design leaves nobody out—including people with low vision, color blindness, or bright-sunlight glare. Listen to this review.',
      },
      vocab: [
        { en: 'accessibility', ipa: '/əkˌses.əˈbɪl.ə.t̬i/', vi: 'khả năng tiếp cận (cho mọi đối tượng, kể cả người khuyết tật)', example: 'Accessibility should be built in from day one, not patched later.', exampleVi: 'Khả năng tiếp cận nên được xây dựng từ ngày đầu chứ không phải vá sau.' },
        { en: 'contrast', ipa: '/ˈkɑːn.træst/', vi: 'độ tương phản (giữa chữ và nền)', example: 'Low-contrast gray text is nearly unreadable on mobile.', exampleVi: 'Chữ xám độ tương phản thấp gần như không đọc nổi trên điện thoại.' },
        { en: 'screen reader', ipa: '/ˈskriːn ˌriː.dər/', vi: 'trình đọc màn hình (hỗ trợ người khiếm thị)', example: 'Unlabeled icon buttons confuse screen reader users.', exampleVi: 'Các nút biểu tượng không có nhãn chữ làm rối người dùng trình đọc màn hình.' },
      ],
      patterns: [
        {
          en: 'Improving color contrast and adding alt text helps both screen reader users and people outdoors.',
          vi: 'Tăng độ tương phản màu và thêm mô tả ảnh giúp cả người dùng trình đọc màn hình lẫn người xem ngoài trời.',
        },
      ],
      pronunciation: [
        {
          sound: 'accessibility /əkˌses.əˈbɪl.ə.t̬i/',
          ipa: '/əkˌses.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm chính BIL: ək-ses-ə-BIL-ə-tee.', en: 'Primary stress on BIL: uhk-ses-uh-BIL-uh-tee.' },
          example: 'accessibility · contrast · screen reader',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Our new landing page looks super sleek, doesn’t it?' },
        { speaker: 'B', speakerLabel: 'Omar', text: 'Visually, yes—though I ran an accessibility check and found two issues.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Oh no, what did it flag?' },
        { speaker: 'B', speakerLabel: 'Omar', text: 'Light gray text fails contrast standards, and the product icons lack alt text for screen readers.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'Improving color contrast and adding clear alt text makes our app usable for screen reader users.',
      voicePromptVi: 'Cải thiện độ tương phản màu và thêm mô tả ảnh rõ ràng giúp ứng dụng dùng được cho người dùng trình đọc màn hình.',
      nextDayTeaser: { vi: 'Ngày 3: Thiết kế hòa nhập (Inclusive Design) & Hiệu ứng lề đường!', en: 'Day 3: Inclusive design & the curb-cut effect!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và Omar rồi chọn đáp án đúng.', en: 'Listen to Linh and Omar and choose the right answer.' },
        items: [
          {
            id: 'w224d2-q1',
            question: { vi: 'Omar phát hiện hai lỗi tiếp cận nào trên trang đích?', en: 'Which two accessibility issues did Omar find?' },
            options: ['Slow video and small logo', 'Low-contrast gray text and missing alt text', 'Broken payment button'],
            correctIndex: 1,
            explanation: { vi: 'Chữ xám thiếu tương phản và thiếu mô tả ảnh cho trình đọc màn hình.', en: 'Light gray text failing contrast and icons lacking alt text.' },
          },
          {
            id: 'w224d2-q2',
            question: { vi: 'Thiếu alt text gây khó khăn trực tiếp cho ai?', en: 'Who is directly affected by missing alt text?' },
            options: ['Screen reader users', 'Desktop gamers', 'Database admins'],
            correctIndex: 0,
            explanation: { vi: 'Người dùng trình đọc màn hình.', en: 'Screen reader users.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'inclusive-design-curb-cut-effect',
      title: { vi: 'Thiết kế hòa nhập & Lợi ích lan tỏa cho số đông', en: 'Inclusive Design & Universal Benefits' },
      subtitle: { vi: 'inclusive design, captions, one-handed, edge case', en: 'Designing for edge cases improves UX for everyone' },
      goal: {
        vi: 'Giải thích được vì sao tính năng hỗ trợ nhóm đặc thù (phụ đề, điều khiển một tay) lại mang lợi ích cho tất cả mọi người.',
        en: 'Explain how designing for accessibility and edge cases improves the product for all users.',
      },
      intro: {
        vi: 'Phụ đề video ban đầu làm cho người khiếm thính, nhưng giờ hàng triệu người đi tàu xe ồn ào đều bật phụ đề. Đó là sức mạnh của thiết kế hòa nhập!',
        en: 'Video captions were built for deaf viewers, yet commuters in noisy spaces rely on them daily. That is inclusive design!',
      },
      vocab: [
        { en: 'inclusive design', ipa: '/ɪnˈkluː.sɪv dɪˈzaɪn/', vi: 'thiết kế hòa nhập (tính đến sự đa dạng của người dùng)', example: 'Inclusive design considers older adults, non-native speakers, and mobile users.', exampleVi: 'Thiết kế hòa nhập tính đến người lớn tuổi, người dùng ngôn ngữ thứ hai và người dùng di động.' },
        { en: 'edge case', ipa: '/ˈedʒ keɪs/', vi: 'trường hợp ngoại lệ / ít gặp', example: 'Testing offline edge cases saved travelers from losing tickets.', exampleVi: 'Kiểm thử trường hợp ngoại tuyến đã giúp khách du lịch không bị mất vé.' },
        { en: 'captions', ipa: '/ˈkæp.ʃənz/', vi: 'phụ đề (bao gồm cả mô tả âm thanh)', example: 'Clear captions help both deaf viewers and commuters in noisy cafes.', exampleVi: 'Phụ đề rõ ràng giúp cả người khiếm thính lẫn người ngồi quán cà phê ồn.' },
      ],
      patterns: [
        {
          en: 'When we design for edge cases—like captions or large tap targets—everyone benefits.',
          vi: 'Khi ta thiết kế cho các trường hợp đặc thù—như phụ đề hay nút bấm lớn—mọi người dùng đều hưởng lợi.',
        },
      ],
      pronunciation: [
        {
          sound: 'inclusive /ɪnˈkluː.sɪv/',
          ipa: '/ɪnˈkluː.sɪv/',
          tip: { vi: 'Nhấn âm hai KLOO: in-KLOO-siv.', en: 'Stress KLOO: in-KLOO-siv.' },
          example: 'inclusive design · captions · edge case',
        },
      ],
      audioLines: [
        'Inclusive design recognizes that human ability varies by person, environment, and moment.',
        'A parent holding a baby needs one-handed navigation just like someone with a broken arm.',
        'When products support captions, clear language, and generous tap targets, usability rises for everyone.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và nêu một ví dụ tính năng hòa nhập bạn dùng hằng ngày.', en: 'Listen and name one inclusive feature you use daily.' },
      ],
      voicePromptEn: 'Inclusive design proves that features built for edge cases—like video captions—end up helping everyone.',
      voicePromptVi: 'Thiết kế hòa nhập chứng minh rằng các tính năng làm cho nhóm đặc thù—như phụ đề video—cuối cùng lại giúp ích cho tất cả mọi người.',
      nextDayTeaser: { vi: 'Ngày 4: Thử nghiệm khả năng dùng (Usability Testing) không dẫn dắt!', en: 'Day 4: Running unbiased usability tests!' },
    },
    {
      dayNumber: 4,
      slug: 'usability-testing-feedback',
      title: { vi: 'Thử nghiệm Usability & Quan sát hành vi thật', en: 'Usability Testing & Observing Real Behavior' },
      subtitle: { vi: 'think-aloud, friction, drop-off, actionable', en: 'Spot silent UX failures by watching users' },
      goal: {
        vi: 'Nghe hiểu cách tổ chức buổi test UX để biến quan sát thành chỉnh sửa cụ thể (actionable fixes).',
        en: 'Understand how usability testing turns silent user struggles into actionable design fixes.',
      },
      intro: {
        vi: 'Khi người dùng im lặng cau mày nhìn màn hình 10 giây, đó là dữ liệu vàng. Hãy nghe hai nhà thiết kế tổng kết buổi test sản phẩm.',
        en: 'When a tester frowns silently at a screen for ten seconds, that is golden data. Hear two designers debrief a test.',
      },
      vocab: [
        { en: 'think-aloud', ipa: '/ˈθɪŋk əˈlaʊd/', vi: 'phương pháp nói thành tiếng suy nghĩ khi thao tác thử', example: 'In a think-aloud test, users narrate what confuses them.', exampleVi: 'Trong bài test nói thành tiếng, người dùng kể lại điều làm họ bối rối.' },
        { en: 'actionable', ipa: '/ˈæk.ʃən.ə.bəl/', vi: 'cụ thể, có thể bắt tay vào sửa ngay được', example: 'Watching five sessions gave us three actionable UI fixes.', exampleVi: 'Xem năm buổi thử nghiệm cho ta ba điểm sửa giao diện cụ thể ngay.' },
        { en: 'drop-off', ipa: '/ˈdrɑːp.ɔːf/', vi: 'tỷ lệ bỏ dở giữa chừng', example: 'Simplifying the address form cut drop-off by half.', exampleVi: 'Đơn giản hóa biểu mẫu địa chỉ đã giảm một nửa tỷ lệ bỏ dở.' },
      ],
      patterns: [
        {
          en: 'Watching think-aloud sessions turned vague complaints into actionable UX improvements.',
          vi: 'Việc quan sát các buổi thao tác nói thành tiếng đã biến phàn nàn mơ hồ thành cải tiến UX cụ thể.',
        },
      ],
      pronunciation: [
        {
          sound: 'actionable /ˈæk.ʃən.ə.bəl/',
          ipa: '/ˈæk.ʃən.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu AK: AK-shə-nə-bəl.', en: 'Stress AK: AK-shuh-nuh-buhl.' },
          example: 'actionable · drop-off · think-aloud',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Mia', text: 'How did the think-aloud usability tests go with our new checkout?' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'Eye-opening! Four out of five testers missed the "Continue as Guest" link because it looked like plain text.' },
        { speaker: 'A', speakerLabel: 'Mia', text: 'No wonder we saw such high drop-off on step two.' },
        { speaker: 'B', speakerLabel: 'Tuan', text: 'Right—turning it into a clear secondary button is an easy, actionable fix.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'Watching think-aloud tests turned our step-two drop-off into an actionable button fix.',
      voicePromptVi: 'Quan sát bài test nói thành tiếng đã biến lỗi bỏ dở bước hai thành bản sửa nút bấm cụ thể.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1 phút đề xuất cải tiến UX & Khả năng tiếp cận!', en: 'Day 5: 1-minute UX & accessibility pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w224d4-q1',
            question: { vi: 'Vì sao người thử nghiệm bỏ sót liên kết "Continue as Guest"?', en: 'Why did testers miss the "Continue as Guest" link?' },
            options: ['It was translated wrong', 'It looked like plain text', 'The page froze'],
            correctIndex: 1,
            explanation: { vi: 'Nó trông giống văn bản thường chứ không giống nút bấm.', en: 'It looked like plain text.' },
          },
          {
            id: 'w224d4-q2',
            question: { vi: 'Tuấn đề xuất cách sửa cụ thể nào?', en: 'What actionable fix does Tuan propose?' },
            options: ['Deleting guest checkout', 'Turning it into a clear secondary button', 'Adding a tutorial video'],
            correctIndex: 1,
            explanation: { vi: 'Biến nó thành một nút phụ rõ ràng.', en: 'Turning it into a clear secondary button.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'inclusive-ux-pitch-talk',
      title: { vi: 'Tổng hợp: Đề xuất nâng cấp UX hòa nhập 1 phút', en: 'Synthesis: 1-Minute Inclusive UX Pitch' },
      subtitle: { vi: 'Usability + Accessibility = Tăng chuyển đổi thật', en: 'Show how inclusive UX drives real business results' },
      goal: {
        vi: 'Trình bày thuyết phục trong 1 phút vì sao đầu tư vào thiết kế dễ dùng và hòa nhập giúp giảm tỷ lệ bỏ dở.',
        en: 'Deliver a persuasive 1-minute case showing how inclusive UX reduces drop-off for all users.',
      },
      intro: {
        vi: 'Nhiều người nghĩ làm Accessibility chỉ tốn thêm thời gian. Hôm nay bạn luyện cách chứng minh nó giúp tăng trải nghiệm và doanh thu cho tất cả mọi người.',
        en: 'Some think accessibility only adds work. Today you practice showing how inclusive UX lifts conversion for everyone.',
      },
      vocab: [
        { en: 'conversion', ipa: '/kənˈvɜːr.ʒən/', vi: 'tỷ lệ chuyển đổi (hoàn tất mục tiêu)', example: 'Cleaner contrast and larger buttons lifted mobile conversion.', exampleVi: 'Độ tương phản tốt hơn và nút lớn hơn đã tăng tỷ lệ chuyển đổi trên di động.' },
      ],
      patterns: [
        {
          en: 'Accessibility is not an optional extra; fixing [contrast/labels] removes friction and lifts conversion for everyone.',
          vi: 'Khả năng tiếp cận không phải phần phụ; sửa [tương phản / nhãn] giúp bỏ lực cản và tăng chuyển đổi cho tất cả.',
        },
      ],
      pronunciation: [
        {
          sound: 'conversion /kənˈvɜːr.ʒən/',
          ipa: '/kənˈvɜːr.ʒən/',
          tip: { vi: 'Nhấn âm hai VUR, âm /ʒ/ rung nhẹ: kən-VUR-zhən.', en: 'Stress VUR with voiced /ʒ/: kuhn-VUR-zhuhn.' },
          example: 'conversion · inclusive · usability',
        },
      ],
      audioLines: [
        'Recent think-aloud tests showed that visual clutter and low-contrast labels are driving step-two drop-off.',
        'By adding clear button hierarchy, high contrast, and screen-reader alt text, we make the flow intuitive for everyone.',
        'Inclusive design is not extra polish—it is an actionable path to higher conversion.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài thuyết phục 3 câu.', en: 'Listen and shadow the 3-line pitch.' },
        { vi: 'Thu âm 1 phút đề xuất cải thiện UX cho một trang web bạn hay dùng.', en: 'Record 1 minute pitching UX fixes for a site you use often.' },
      ],
      voicePromptEn: 'Inclusive design is not optional polish—clear contrast and intuitive buttons lift conversion for everyone.',
      voicePromptVi: 'Thiết kế hòa nhập không phải lớp sơn phụ—độ tương phản rõ và nút bấm trực quan giúp tăng chuyển đổi cho tất cả.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản biện thiết kế UX & Accessibility!', en: 'Day 6: Speed Drill on UX & accessibility!' },
    },
    {
      dayNumber: 6,
      slug: 'ux-accessibility-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ đánh giá UX & Hòa nhập', en: 'Speed Drill: UX & Inclusive Design' },
      subtitle: { vi: '5 tình huống góp ý giao diện nhanh & thuyết phục', en: 'Give 5 sharp UX & accessibility critiques' },
      goal: {
        vi: 'Góp ý nhanh và mang tính xây dựng về độ tương phản, sự rối mắt, trình đọc màn hình và kiểm thử người dùng.',
        en: 'Deliver constructive UX and accessibility feedback within 5–6 seconds.',
      },
      intro: {
        vi: 'Trong buổi duyệt thiết kế (design review), góp ý càng cụ thể càng được nể trọng. Hãy luyện phản xạ ngay!',
        en: 'In design reviews, specific, user-centered feedback wins respect. Practice sharp critiques now!',
      },
      vocab: [
        { en: 'hierarchy', ipa: '/ˈhaɪ.rɑːr.ki/', vi: 'hệ thống phân cấp thị giác (chính – phụ rõ ràng)', example: 'Strong visual hierarchy guides the eye to the primary action.', exampleVi: 'Phân cấp thị giác rõ ràng dẫn mắt người dùng tới hành động chính.' },
      ],
      patterns: [
        {
          en: 'Strengthening visual hierarchy and contrast will make the primary action unmistakable.',
          vi: 'Tăng phân cấp thị giác và độ tương phản sẽ giúp nút hành động chính không thể bị bỏ sót.',
        },
      ],
      pronunciation: [
        {
          sound: 'hierarchy /ˈhaɪ.rɑːr.ki/',
          ipa: '/ˈhaɪ.rɑːr.ki/',
          tip: { vi: 'Nhấn âm đầu HAI: HAI-rɑːr-kee.', en: 'Stress HI: HI-rahr-kee.' },
          example: 'hierarchy · clutter · contrast',
        },
      ],
      audioLines: [
        'Low-contrast text hurts readability both indoors and outdoors.',
        'Clear visual hierarchy cuts drop-off without adding extra instructions.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng tốc độ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Strengthening visual hierarchy and color contrast makes the primary action unmistakable for every user.',
      voicePromptVi: 'Tăng phân cấp thị giác và độ tương phản màu giúp hành động chính rõ ràng không thể nhầm lẫn với mọi người dùng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp duyệt giao diện trước khi ra mắt!', en: 'Day 7: Role-play a pre-launch UX & accessibility review!' },
      speedDrill: [
        {
          id: 'w224-sd1',
          promptEn: 'A designer used very light gray text on a white background. Give feedback.',
          promptVi: 'Nhà thiết kế dùng chữ xám quá nhạt trên nền trắng. Hãy góp ý.',
          sampleAnswerEn: 'The low contrast hurts readability—let us darken the text so it passes accessibility standards.',
          sampleAnswerVi: 'Dùng "contrast" và "accessibility".',
          targetSeconds: 5,
        },
        {
          id: 'w224-sd2',
          promptEn: 'Someone says accessibility features only help a tiny group of users.',
          promptVi: 'Có người nói tính năng tiếp cận chỉ giúp một nhóm rất nhỏ.',
          sampleAnswerEn: 'Inclusive design features like captions and clear buttons improve usability and conversion for everyone.',
          sampleAnswerVi: 'Dùng "inclusive design", "usability", "conversion".',
          targetSeconds: 6,
        },
        {
          id: 'w224-sd3',
          promptEn: 'A screen has twelve competing banners and pop-ups. What should change?',
          promptVi: 'Màn hình có tới 12 banner và pop-up tranh nhau chú ý. Cần sửa gì?',
          sampleAnswerEn: 'Reducing visual clutter and clarifying hierarchy will make the flow far more intuitive.',
          sampleAnswerVi: 'Dùng "clutter", "hierarchy", "intuitive".',
          targetSeconds: 6,
        },
        {
          id: 'w224-sd4',
          promptEn: 'Explain why icon-only buttons need text labels or alt text.',
          promptVi: 'Giải thích vì sao nút chỉ có biểu tượng vẫn cần nhãn hoặc alt text.',
          sampleAnswerEn: 'Without alt text, screen reader users cannot tell what the icon button actually does.',
          sampleAnswerVi: 'Dùng "alt text" và "screen reader".',
          targetSeconds: 5,
        },
        {
          id: 'w224-sd5',
          promptEn: 'Suggest a fast way to find out why users abandon step two.',
          promptVi: 'Đề xuất cách nhanh để biết vì sao người dùng bỏ dở ở bước hai.',
          sampleAnswerEn: 'Five think-aloud usability tests will give us actionable fixes for that drop-off.',
          sampleAnswerVi: 'Dùng "think-aloud", "actionable", "drop-off".',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'design-review-roleplay',
      title: { vi: 'Nhập vai: Họp duyệt giao diện hòa nhập', en: 'Role-Play: Pre-Launch Design Review' },
      subtitle: { vi: '8 lượt góp ý UX & Accessibility cùng Product Designer', en: '8-turn collaborative design critique' },
      goal: {
        vi: 'Góp ý tinh tế nhưng dứt khoát để cải thiện độ tương phản, nhãn trình đọc màn hình và sự rõ ràng trước khi ra mắt.',
        en: 'Give constructive, firm design feedback on contrast, screen-reader labels, and usability before launch.',
      },
      intro: {
        vi: 'Bạn đang họp duyệt bản thiết kế mới cùng Designer Leo. Hãy khen điểm tốt trước, rồi khéo léo chỉ ra các điểm cần sửa để sản phẩm vừa đẹp vừa hòa nhập.',
        en: 'You are reviewing a new checkout screen with Designer Leo. Praise what works, then guide him to fix accessibility and clarity gaps.',
      },
      vocab: [
        { en: 'sign-off', ipa: '/ˈsaɪn.ɑːf/', vi: 'sự phê duyệt cuối cùng trước khi triển khai', example: 'We need an accessibility check before final sign-off.', exampleVi: 'Ta cần kiểm tra khả năng tiếp cận trước khi duyệt cuối.' },
      ],
      patterns: [
        {
          en: 'Before final sign-off, fixing [issue] will boost both accessibility and conversion.',
          vi: 'Trước khi duyệt cuối, sửa [vấn đề] sẽ tăng cả khả năng tiếp cận lẫn tỷ lệ chuyển đổi.',
        },
      ],
      pronunciation: [
        {
          sound: 'sign-off /ˈsaɪn.ɑːf/',
          ipa: '/ˈsaɪn.ɑːf/',
          tip: { vi: 'Chữ "g" câm, đọc nối: SAIN-awf.', en: 'Silent "g", link smoothly: SYNE-awf.' },
          example: 'sign-off · contrast · hierarchy',
        },
      ],
      audioLines: [
        'Before final sign-off, let us run one last contrast and screen-reader check.',
        'Small inclusive tweaks now save costly redesigns after launch.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt duyệt thiết kế với Leo.', en: 'Complete the 8-turn design review with Leo.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 224.', en: 'Self-assess with the Week 224 rubric.' },
      ],
      voicePromptEn: 'Before final sign-off, improving contrast and alt text will boost both accessibility and mobile conversion.',
      voicePromptVi: 'Trước khi duyệt cuối, cải thiện độ tương phản và mô tả ảnh sẽ tăng cả khả năng tiếp cận lẫn chuyển đổi trên di động.',
      nextDayTeaser: { vi: 'Tuần 225: Thuyết trình giải pháp công nghệ (Tech Pitch)!', en: 'Week 225: Pitching a Tech Solution!' },
      rolePlay: {
        scenario: { vi: 'Buổi duyệt thiết kế trang thanh toán mới trước khi bàn giao lập trình cùng Designer Leo.', en: 'Pre-launch checkout design review with Product Designer Leo.' },
        partnerName: 'Leo',
        learnerRole: 'UX & Product Lead',
        lines: [
          { speaker: 'partner', en: 'Here is the final checkout mockup! I kept the gray labels super minimal so it looks modern. Ready for sign-off?', vi: 'Đây là bản thiết kế thanh toán cuối cùng! Mình để nhãn chữ xám thật tối giản cho hiện đại. Duyệt luôn nhé?' },
          { speaker: 'learner', en: 'The layout feels clean and intuitive, Leo! Before final sign-off, though, I noticed the gray labels have low contrast.', vi: 'Bố cục rất gọn và trực quan đấy Leo! Tuy nhiên trước khi duyệt cuối, mình thấy nhãn chữ xám hơi thiếu tương phản.', hint: { vi: 'Khen "intuitive", nhắc "sign-off" và "low contrast".', en: 'Praise intuitive layout, then flag low contrast before sign-off.' } },
          { speaker: 'partner', en: 'Hmm, I liked the soft gray look. Is contrast really that big of a deal?', vi: 'Ừm, mình thích tông xám nhẹ đó. Độ tương phản có quan trọng tới mức đó không?' },
          { speaker: 'learner', en: 'Yes—low contrast hurts usability outdoors and fails accessibility standards. Darkening it helps everyone read faster.', vi: 'Có chứ—tương phản thấp làm giảm tính dễ dùng ngoài trời và trượt chuẩn tiếp cận. Làm đậm hơn giúp ai cũng đọc nhanh hơn.', hint: { vi: 'Dùng "usability" và "accessibility".', en: 'Explain how contrast affects usability and accessibility.' } },
          { speaker: 'partner', en: 'Fair enough, I can darken the text. Anything else stand out?', vi: 'Hợp lý đấy, mình sẽ làm chữ đậm hơn. Còn điểm nào nổi bật nữa không?' },
          { speaker: 'learner', en: 'Those icon-only payment buttons need alt text for screen readers, and tightening visual clutter near the total will strengthen hierarchy.', vi: 'Các nút thanh toán chỉ có icon cần thêm alt text cho trình đọc màn hình, và giảm bớt chi tiết rối mắt quanh tổng tiền sẽ tăng phân cấp thị giác.', hint: { vi: 'Nhắc "alt text", "screen readers", "clutter", "hierarchy".', en: 'Flag alt text for screen readers and clutter near the total.' } },
          { speaker: 'partner', en: 'Got it—that actually makes the Pay button pop more too. Should we test it before engineering starts?', vi: 'Rõ rồi—như vậy nút Thanh toán cũng nổi bật hơn hẳn. Mình có nên test nhanh trước khi bên kỹ thuật làm không?' },
          { speaker: 'learner', en: 'Yes! Five quick think-aloud sessions will confirm there is no drop-off and give us actionable confidence.', vi: 'Có chứ! Năm buổi test nói thành tiếng nhanh sẽ xác nhận không còn điểm rơi và cho ta sự tự tin thực tế.', hint: { vi: 'Chốt bằng "think-aloud", "drop-off", "actionable".', en: 'Suggest think-aloud testing to catch drop-off.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w224-r1',
          label: { vi: 'Từ vựng UX & Hòa nhập B2', en: 'B2 UX & Accessibility Vocabulary' },
          description: { vi: 'Sử dụng chính xác intuitive, contrast, accessibility, alt text, clutter và hierarchy.', en: 'Accurately uses intuitive, contrast, accessibility, alt text, clutter, and hierarchy.' },
          maxPoints: 5,
        },
        {
          id: 'w224-r2',
          label: { vi: 'Góp ý thiết kế mang tính xây dựng', en: 'Constructive Design Critique' },
          description: { vi: 'Biết ghi nhận điểm mạnh trước khi đề xuất sửa lỗi cụ thể gắn với kiểm thử người dùng.', en: 'Balances praise with actionable accessibility fixes and usability testing.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_225 = buildWeekLessons({
  weekNumber: 225,
  level: 'Level B1→B2',
  weekTitleVi: 'Thuyết trình giải pháp công nghệ',
  weekTitleEn: 'Pitching a Tech Solution',
  days: [
    {
      dayNumber: 1,
      slug: 'framing-the-problem-hook',
      title: { vi: 'Mở đầu bài Pitch: Nêu vấn đề chạm đúng nỗi đau', en: 'Pitch Hook: Framing a Compelling Problem' },
      subtitle: { vi: 'hook, value proposition, status quo, quantified', en: 'Grab attention in the first 15 seconds' },
      goal: {
        vi: 'Mở đầu bài thuyết trình giải pháp công nghệ bằng vấn đề cụ thể có số liệu thay vì kể tính năng lan man.',
        en: 'Open a tech pitch with a quantified problem and crisp value proposition instead of a feature list.',
      },
      intro: {
        vi: 'Tuần 225 kết nối mọi kỹ năng công nghệ của Module 5 thành nghệ thuật thuyết trình giải pháp (Tech Pitch): ngắn gọn, có số liệu, giải thích dễ hiểu và chốt hành động rõ ràng.',
        en: 'Week 225 brings Module 5 together into pitching a tech solution: sharp problem hooks, plain-English value, and clear calls to action.',
      },
      vocab: [
        { en: 'value proposition', ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən/', vi: 'tuyên bố giá trị cốt lõi sản phẩm mang lại', example: 'Your value proposition should fit cleanly into one sentence.', exampleVi: 'Tuyên bố giá trị của bạn nên gói gọn sạch sẽ trong một câu.' },
        { en: 'status quo', ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/', vi: 'hiện trạng hiện tại (cách làm cũ)', example: 'The status quo costs clinics six hours of manual intake daily.', exampleVi: 'Cách làm hiện tại đang tiêu tốn của phòng khám sáu giờ nhập liệu mỗi ngày.' },
        { en: 'quantify', ipa: '/ˈkwɑːn.t̬ə.faɪ/', vi: 'định lượng bằng con số cụ thể', example: 'Always quantify the time or money your solution saves.', exampleVi: 'Luôn định lượng thời gian hoặc tiền bạc mà giải pháp của bạn tiết kiệm được.' },
        { en: 'compelling', ipa: '/kəmˈpel.ɪŋ/', vi: 'thuyết phục, lôi cuốn', example: 'A real customer story makes the opening far more compelling.', exampleVi: 'Một câu chuyện khách hàng thật khiến phần mở đầu thuyết phục hơn hẳn.' },
      ],
      patterns: [
        {
          en: 'Right now, the status quo costs [audience] [quantified loss]—our solution cuts that by [result].',
          vi: 'Hiện tại, cách làm cũ đang khiến [khách hàng] tốn [con số thiệt hại]—giải pháp của ta cắt giảm được [kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'status quo /ˌsteɪ.t̬əs ˈkwoʊ/',
          ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/',
          tip: { vi: 'Nhấn STAY và KWOH: STAY-təs KWOH.', en: 'Stress STAY and KWOH: STAY-tuhs KWOH.' },
          example: 'status quo · quantify · compelling',
        },
      ],
      audioLines: [
        'Weak pitches start with software specs; compelling pitches start with a costly status quo.',
        'When you quantify wasted hours or lost revenue, listeners immediately lean in.',
        'Follow up with a single-sentence value proposition anyone in the room can repeat.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và tập mở đầu bài pitch có số liệu định lượng.', en: 'Listen and practice a quantified pitch opener.' },
      ],
      voicePromptEn: 'The status quo costs small clinics six hours of manual intake daily, and our solution cuts that in half.',
      voicePromptVi: 'Cách làm hiện tại khiến các phòng khám nhỏ tốn sáu giờ nhập liệu mỗi ngày, và giải pháp của ta giảm một nửa con số đó.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bài Demo giải pháp không bị sa đà chi tiết!', en: 'Day 2: Listening to a crisp, outcome-focused product demo!' },
    },
    {
      dayNumber: 2,
      slug: 'outcome-focused-demo',
      title: { vi: 'Demo giải pháp tập trung vào kết quả', en: 'Outcome-Focused Solution Demo' },
      subtitle: { vi: 'use case, ROI, pilot, frictionless', en: 'Show how it solves the job, not every button' },
      goal: {
        vi: 'Nghe hiểu cách dẫn dắt phần trình bày giải pháp xoay quanh tình huống sử dụng thật (use case) và hiệu quả hoàn vốn (ROI).',
        en: 'Follow a tech pitch that highlights real use cases and measurable ROI instead of every menu.',
      },
      intro: {
        vi: 'Đừng bao giờ bấm từng nút "Đây là trang Cài đặt...". Hãy kể một câu chuyện use case cụ thể và chứng minh ROI rõ ràng.',
        en: 'Never tour every settings menu. Walk listeners through one real use case and prove the ROI.',
      },
      vocab: [
        { en: 'use case', ipa: '/ˈjuːs keɪs/', vi: 'tình huống ứng dụng thực tế', example: 'Focus your three-minute demo on one high-impact use case.', exampleVi: 'Hãy tập trung bản demo ba phút vào một tình huống ứng dụng tác động cao.' },
        { en: 'ROI', ipa: '/ˌɑːr.oʊˈaɪ/', vi: 'tỷ suất hoàn vốn / hiệu quả đầu tư (Return on Investment)', example: 'Clients expect clear ROI within the first ninety days.', exampleVi: 'Khách hàng kỳ vọng thấy hiệu quả hoàn vốn rõ ràng trong 90 ngày đầu.' },
        { en: 'pilot', ipa: '/ˈpaɪ.lət/', vi: 'chương trình chạy thử nghiệm quy mô nhỏ', example: 'We propose a two-week pilot with one regional branch.', exampleVi: 'Chúng tôi đề xuất chạy thử nghiệm hai tuần tại một chi nhánh khu vực.' },
      ],
      patterns: [
        {
          en: 'Instead of touring every feature, let me walk you through one use case that drives immediate ROI.',
          vi: 'Thay vì đi qua mọi tính năng, để tôi dẫn bạn qua một tình huống thực tế tạo ra hiệu quả đầu tư ngay.',
        },
      ],
      pronunciation: [
        {
          sound: 'ROI /ˌɑːr.oʊˈaɪ/',
          ipa: '/ˌɑːr.oʊˈaɪ/',
          tip: { vi: 'Đọc rõ từng chữ cái, nhấn chữ cuối: ar-oh-AI.', en: 'Pronounce each letter clearly, stressing the last: ar-oh-EYE.' },
          example: 'ROI · use case · pilot',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nadia', text: 'We only have ten minutes with the hospital director—should I show all twelve dashboard tabs?' },
        { speaker: 'B', speakerLabel: 'Chris', text: 'Definitely not! Pick one patient check-in use case that clearly quantifies ROI.' },
        { speaker: 'A', speakerLabel: 'Nadia', text: 'Got it—show how intake drops from six minutes to ninety seconds, then propose a low-risk pilot.' },
        { speaker: 'B', speakerLabel: 'Chris', text: 'Perfect. That gives them a compelling reason to say yes today.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'Let me walk you through one real use case that cuts intake time and delivers measurable ROI within a two-week pilot.',
      voicePromptVi: 'Để tôi dẫn bạn qua một tình huống thực tế giúp giảm thời gian tiếp nhận và mang lại hiệu quả đầu tư rõ rệt ngay trong thử nghiệm hai tuần.',
      nextDayTeaser: { vi: 'Ngày 3: Xử lý câu hỏi khó (Objections) về giá, bảo mật & AI!', en: 'Day 3: Handling tough objections on cost, security & AI!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Nadia và Chris rồi chọn đáp án đúng.', en: 'Listen to Nadia and Chris and choose the right answer.' },
        items: [
          {
            id: 'w225d2-q1',
            question: { vi: 'Chris khuyên Nadia làm gì trong buổi gặp 10 phút với giám đốc bệnh viện?', en: 'What does Chris advise Nadia to do in the 10-minute meeting?' },
            options: ['Show all twelve dashboard tabs', 'Focus on one use case that quantifies ROI', 'Send a 40-page manual'],
            correctIndex: 1,
            explanation: { vi: 'Chọn một tình huống thực tế định lượng rõ ROI.', en: 'Pick one use case that clearly quantifies ROI.' },
          },
          {
            id: 'w225d2-q2',
            question: { vi: 'Bước tiếp theo Nadia dự kiến đề xuất ở cuối buổi là gì?', en: 'What next step does Nadia plan to propose?' },
            options: ['A low-risk pilot', 'A five-year contract', 'Hiring ten engineers'],
            correctIndex: 0,
            explanation: { vi: 'Đề xuất một chương trình thử nghiệm ít rủi ro (pilot).', en: 'Propose a low-risk pilot.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'handling-pitch-objections',
      title: { vi: 'Xử lý phản biện (Objections) về Bảo mật & Chi phí', en: 'Handling Objections on Security & Cost' },
      subtitle: { vi: 'objection, address, upfront, safeguard, payback', en: 'Turn skepticism into credibility' },
      goal: {
        vi: 'Trả lời tự tin và minh bạch các câu hỏi hóc búa về chi phí triển khai, bảo mật dữ liệu và giới hạn công nghệ.',
        en: 'Answer tough questions on cost, security, and practical limits calmly and transparently.',
      },
      intro: {
        vi: 'Khi người nghe đặt câu hỏi khó, đó là dấu hiệu họ đang cân nhắc nghiêm túc. Hãy dùng công thức: Công nhận → Trả lời thẳng → Đưa bằng chứng.',
        en: 'Tough questions mean the audience is seriously considering your idea. Use Acknowledge → Answer directly → Back up with proof.',
      },
      vocab: [
        { en: 'objection', ipa: '/əbˈdʒek.ʃən/', vi: 'ý kiến phản đối / băn khoăn từ người nghe', example: 'Prepare concise answers for common budget objections.', exampleVi: 'Hãy chuẩn bị câu trả lời ngắn gọn cho các băn khoăn phổ biến về ngân sách.' },
        { en: 'upfront', ipa: '/ˌʌpˈfrʌnt/', vi: 'thẳng thắn ngay từ đầu / chi phí ban đầu', example: 'Being upfront about limits builds instant credibility.', exampleVi: 'Thẳng thắn về các giới hạn ngay từ đầu tạo uy tín tức thì.' },
        { en: 'payback period', ipa: '/ˈpeɪ.bæk ˈpɪr.i.əd/', vi: 'thời gian hoàn vốn', example: 'At twenty hours saved weekly, the payback period is under two months.', exampleVi: 'Với 20 giờ tiết kiệm mỗi tuần, thời gian hoàn vốn dưới hai tháng.' },
      ],
      patterns: [
        {
          en: 'That is a fair objection—let me be upfront about [cost/limit] and show how [safeguard/ROI] balances it.',
          vi: 'Đó là băn khoăn rất xác đáng—để tôi nói thẳng về [chi phí/giới hạn] và cách [bảo vệ/ROI] cân bằng lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'objection /əbˈdʒek.ʃən/',
          ipa: '/əbˈdʒek.ʃən/',
          tip: { vi: 'Nhấn âm hai JEK: əb-JEK-shən.', en: 'Stress JEK: uhb-JEK-shuhn.' },
          example: 'objection · upfront · payback period',
        },
      ],
      audioLines: [
        'Great presenters welcome objections because they reveal what decision-makers truly care about.',
        'Being upfront about data privacy guardrails and human-in-the-loop checks earns trust immediately.',
        'Pair that honesty with a realistic payback period, and budget worries shrink.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện mẫu câu xử lý phản biện.', en: 'Listen and practice the objection-handling pattern.' },
      ],
      voicePromptEn: 'That is a fair objection—let me be upfront about our privacy safeguards and the two-month payback period.',
      voicePromptVi: 'Đó là băn khoăn rất xác đáng—để tôi nói thẳng về các lớp bảo vệ riêng tư và thời gian hoàn vốn hai tháng.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe chốt lời kêu gọi hành động (Call to Action) sắc nét!', en: 'Day 4: Listening to a crisp pitch closing & call to action!' },
    },
    {
      dayNumber: 4,
      slug: 'closing-with-clear-cta',
      title: { vi: 'Chốt bài Pitch bằng Lời kêu gọi hành động (CTA)', en: 'Closing with a Concrete Call to Action' },
      subtitle: { vi: 'call to action, next step, timeline, low-risk', en: 'End every pitch with a clear yes/no decision' },
      goal: {
        vi: 'Kết thúc bài thuyết trình bằng đề xuất bước tiếp theo cụ thể, ít rủi ro và có mốc thời gian rõ ràng.',
        en: 'Close a tech pitch with a concrete, low-risk next step and clear timeline.',
      },
      intro: {
        vi: 'Rất nhiều bài pitch hay lại kết thúc bằng câu mờ nhạt "Cảm ơn đã lắng nghe". Hãy học cách chốt gọn gàng với một đề xuất hành động cụ thể.',
        en: 'Too many strong pitches fizzle out with "Thanks for listening." Learn to close with a clear, low-risk next step.',
      },
      vocab: [
        { en: 'call to action', ipa: '/ˌkɔːl tuː ˈæk.ʃən/', vi: 'lời kêu gọi hành động cụ thể', example: 'End every pitch with one unmistakable call to action.', exampleVi: 'Hãy kết thúc mọi bài thuyết trình bằng một lời kêu gọi hành động rõ ràng.' },
        { en: 'next step', ipa: '/ˌnekst ˈstep/', vi: 'bước triển khai tiếp theo', example: 'Our proposed next step is a two-week pilot with zero lock-in.', exampleVi: 'Bước tiếp theo chúng tôi đề xuất là thử nghiệm hai tuần không ràng buộc.' },
        { en: 'success criteria', ipa: '/səkˈses kraɪˈtɪr.i.ə/', vi: 'tiêu chí đánh giá thành công', example: 'Let us agree on clear success criteria before the pilot starts.', exampleVi: 'Hãy thống nhất tiêu chí thành công rõ ràng trước khi bắt đầu thử nghiệm.' },
      ],
      patterns: [
        {
          en: 'As a low-risk next step, I propose a [duration] pilot measured against [success criteria].',
          vi: 'Như một bước tiếp theo ít rủi ro, tôi đề xuất thử nghiệm [thời gian] đo lường theo [tiêu chí thành công].',
        },
      ],
      pronunciation: [
        {
          sound: 'criteria /kraɪˈtɪr.i.ə/',
          ipa: '/kraɪˈtɪr.i.ə/',
          tip: { vi: 'Nhấn âm hai TIR: krai-TIR-ee-ə.', en: 'Stress TIR: kry-TIR-ee-uh.' },
          example: 'success criteria · call to action · next step',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Minh', text: 'Your demo looked smooth, and the security answers made sense. So what happens now?' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'As a low-risk next step, we propose a fourteen-day pilot for one support team.' },
        { speaker: 'A', speakerLabel: 'Minh', text: 'How will we judge whether it actually worked?' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'We will set clear success criteria upfront: cutting average reply time by thirty percent with zero data lock-in.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'As a low-risk next step, we propose a fourteen-day pilot measured against clear success criteria.',
      voicePromptVi: 'Như một bước tiếp theo ít rủi ro, chúng tôi đề xuất thử nghiệm 14 ngày đo theo tiêu chí thành công rõ ràng.',
      nextDayTeaser: { vi: 'Ngày 5: Tự trình bày trọn vẹn bài Tech Pitch 90 giây!', en: 'Day 5: Delivering your full 90-second Tech Pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Minh và Elena rồi chọn đáp án đúng.', en: 'Listen to Minh and Elena and choose the right answer.' },
        items: [
          {
            id: 'w225d4-q1',
            question: { vi: 'Elena đề xuất bước tiếp theo nào?', en: 'What next step does Elena propose?' },
            options: ['A full company rollout tomorrow', 'A 14-day pilot for one support team', 'Waiting six months'],
            correctIndex: 1,
            explanation: { vi: 'Thử nghiệm 14 ngày cho một nhóm hỗ trợ.', en: 'A fourteen-day pilot for one support team.' },
          },
          {
            id: 'w225d4-q2',
            question: { vi: 'Tiêu chí thành công của đợt thử nghiệm là gì?', en: 'What is the pilot’s success criterion?' },
            options: ['Cutting average reply time by 30% with zero lock-in', 'Adding 50 new charts', 'Hiring two new managers'],
            correctIndex: 0,
            explanation: { vi: 'Giảm 30% thời gian phản hồi trung bình và không bị khóa dữ liệu.', en: 'Cutting average reply time by 30% with zero data lock-in.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-tech-pitch-monologue',
      title: { vi: 'Tổng hợp: Bài thuyết trình Tech Pitch hoàn chỉnh', en: 'Synthesis: Full 90-Second Tech Pitch' },
      subtitle: { vi: 'Status quo → Value prop → Use case → CTA', en: 'Deliver a polished end-to-end solution pitch' },
      goal: {
        vi: 'Trình bày trôi chảy một bài thuyết trình giải pháp công nghệ đủ 4 phần: Vấn đề định lượng – Giá trị – Bảo đảm – Kêu gọi hành động.',
        en: 'Deliver a complete 4-part tech pitch: quantified problem, value proposition, safeguard, and CTA.',
      },
      intro: {
        vi: 'Đây là bài tổng hợp đỉnh cao của Tuần 225. Hãy nói với nhịp độ chậm rãi, nhấn rõ con số và giữ giọng điệu tự tin.',
        en: 'This is the centerpiece of Week 225. Pace your numbers clearly and close with calm authority.',
      },
      vocab: [
        { en: 'end-to-end', ipa: '/ˌend.tuːˈend/', vi: 'trọn vẹn từ đầu đến cuối', example: 'The platform automates reporting end-to-end.', exampleVi: 'Nền tảng này tự động hóa báo cáo trọn vẹn từ đầu đến cuối.' },
      ],
      patterns: [
        {
          en: 'Right now [status quo]; our solution [value proposition], backed by [safeguard], starting with [pilot].',
          vi: 'Hiện tại [hiện trạng]; giải pháp của ta [giá trị], được bảo đảm bởi [lớp an toàn], bắt đầu bằng [thử nghiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'end-to-end /ˌend.tuːˈend/',
          ipa: '/ˌend.tuːˈend/',
          tip: { vi: 'Nhấn âm cuối END: end-tə-END.', en: 'Stress final END: end-tuh-END.' },
          example: 'end-to-end · value proposition · ROI',
        },
      ],
      audioLines: [
        'Right now, the status quo forces regional teams to waste five hours a week syncing disconnected spreadsheets.',
        'Our cloud hub eliminates those data silos with one intuitive dashboard that cuts reporting time by seventy percent.',
        'To protect trust, all records stay encrypted with least-privilege access and a human-in-the-loop review.',
        'As a low-risk next step, let us run a two-week pilot with clear ROI success criteria.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo trọn vẹn 4 câu bài pitch mẫu.', en: 'Listen and shadow all 4 lines of the model pitch.' },
        { vi: 'Thu âm bài pitch của riêng bạn (60–90 giây) không nhìn chữ.', en: 'Record your own 60–90 second pitch without notes.' },
      ],
      voicePromptEn: 'Right now the status quo wastes five hours weekly; our intuitive cloud hub cuts that by seventy percent with full security.',
      voicePromptVi: 'Hiện tại cách làm cũ tốn năm giờ mỗi tuần; trung tâm đám mây trực quan của ta giảm 70% thời gian đó với bảo mật đầy đủ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ứng biến trả lời Q&A sau bài pitch!', en: 'Day 6: Speed Drill handling live pitch Q&A!' },
    },
    {
      dayNumber: 6,
      slug: 'tech-pitch-qa-speed-drill',
      title: { vi: 'Speed Drill: Ứng biến Q&A sau thuyết trình', en: 'Speed Drill: Pitch Q&A Under Pressure' },
      subtitle: { vi: '5 câu hỏi xoáy thường gặp từ Ban giám đốc', en: 'Handle 5 executive Q&A questions in 5–6 seconds' },
      goal: {
        vi: 'Phản ứng nhanh, thẳng thắn và thuyết phục trước các câu hỏi về chi phí, thời gian hoàn vốn, bảo mật và rủi ro khóa dữ liệu.',
        en: 'Answer executive questions on cost, payback, security, and lock-in within 5–6 seconds.',
      },
      intro: {
        vi: 'Bài pitch hay có thể bị mất điểm nếu phần hỏi đáp lúng túng. Hãy luyện phản xạ Q&A thật sắc bén!',
        en: 'A great pitch can stumble in Q&A if you hesitate. Drill crisp, confident answers now!',
      },
      vocab: [
        { en: 'onboarding time', ipa: '/ˈɑːnˌbɔːr.dɪŋ taɪm/', vi: 'thời gian làm quen hệ thống mới', example: 'Because the UI is intuitive, onboarding time takes under an hour.', exampleVi: 'Vì giao diện trực quan, thời gian làm quen chỉ mất dưới một giờ.' },
      ],
      patterns: [
        {
          en: 'Because the flow is intuitive, onboarding takes under an hour and payback starts in month one.',
          vi: 'Vì luồng thao tác trực quan, việc làm quen chỉ mất dưới một giờ và hoàn vốn ngay từ tháng đầu.',
        },
      ],
      pronunciation: [
        {
          sound: 'onboarding /ˈɑːnˌbɔːr.dɪŋ/',
          ipa: '/ˈɑːnˌbɔːr.dɪŋ/',
          tip: { vi: 'Nhấn âm đầu ON: ON-bor-ding.', en: 'Stress ON: ON-bor-ding.' },
          example: 'onboarding · payback · upfront',
        },
      ],
      audioLines: [
        'Being upfront about onboarding time and payback builds executive trust.',
        'Every objection is a chance to prove ROI and low risk.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Because the interface is intuitive, onboarding takes under an hour and the payback period is under two months.',
      voicePromptVi: 'Vì giao diện trực quan, thời gian làm quen chỉ dưới một giờ và thời gian hoàn vốn dưới hai tháng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thuyết trình giải pháp trước Giám đốc Điều hành!', en: 'Day 7: Role-play pitching a tech solution to a CEO!' },
      speedDrill: [
        {
          id: 'w225-sd1',
          promptEn: 'An executive asks: "What is your value proposition in one sentence?"',
          promptVi: 'Sếp hỏi: "Tuyên bố giá trị của bạn gói gọn trong một câu là gì?"',
          sampleAnswerEn: 'We replace disconnected spreadsheets with an intuitive cloud hub that cuts weekly reporting time in half.',
          sampleAnswerVi: 'Nêu rõ giá trị thay thế bảng tính rời rạc và tiết kiệm 50% thời gian.',
          targetSeconds: 6,
        },
        {
          id: 'w225-sd2',
          promptEn: 'A CFO asks how fast the software pays for itself.',
          promptVi: 'Giám đốc tài chính hỏi bao lâu phần mềm hoàn vốn.',
          sampleAnswerEn: 'Saving twenty staff hours a week gives us a clear payback period of under two months.',
          sampleAnswerVi: 'Dùng "payback period" và con số cụ thể.',
          targetSeconds: 5,
        },
        {
          id: 'w225-sd3',
          promptEn: 'Someone worries staff will spend weeks learning the new tool.',
          promptVi: 'Ai đó lo nhân viên sẽ mất hàng tuần để học công cụ mới.',
          sampleAnswerEn: 'Because the design is intuitive with minimal clutter, onboarding takes under one hour.',
          sampleAnswerVi: 'Dùng "intuitive", "clutter", "onboarding".',
          targetSeconds: 5,
        },
        {
          id: 'w225-sd4',
          promptEn: 'Handle an objection about getting locked into one vendor.',
          promptVi: 'Xử lý băn khoăn về việc bị trói chặt vào một nhà cung cấp.',
          sampleAnswerEn: 'To be upfront, all your data exports cleanly in CSV or JSON anytime, so there is zero vendor lock-in.',
          sampleAnswerVi: 'Dùng "upfront" và "vendor lock-in".',
          targetSeconds: 6,
        },
        {
          id: 'w225-sd5',
          promptEn: 'Close the Q&A with a concrete, low-risk call to action.',
          promptVi: 'Chốt phần hỏi đáp bằng một lời kêu gọi hành động ít rủi ro.',
          sampleAnswerEn: 'As a low-risk next step, let us launch a two-week pilot with clear success criteria.',
          sampleAnswerVi: 'Dùng "low-risk next step", "pilot", "success criteria".',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'executive-tech-pitch-roleplay',
      title: { vi: 'Nhập vai: Thuyết trình giải pháp trước CEO', en: 'Role-Play: Pitching a Solution to the CEO' },
      subtitle: { vi: '8 lượt thuyết trình, xử lý phản biện & chốt pilot', en: '8-turn executive pitch & Q&A' },
      goal: {
        vi: 'Thuyết trình mạch lạc giải pháp công nghệ, trả lời sắc bén câu hỏi về ROI, bảo mật và chốt đợt chạy thử nghiệm.',
        en: 'Pitch a tech solution clearly, handle ROI and security objections, and close a pilot agreement.',
      },
      intro: {
        vi: 'Bạn có 5 phút trình bày giải pháp tự động hóa tiếp nhận khách hàng trước CEO Victoria. Hãy mở đầu bằng số liệu, giữ ngôn ngữ dễ hiểu và chốt pilot thật gọn!',
        en: 'You have 5 minutes to pitch an automated intake solution to CEO Victoria. Quantify the status quo, answer objections, and close a pilot.',
      },
      vocab: [
        { en: 'greenlight', ipa: '/ˈɡriːn.laɪt/', vi: 'bật đèn xanh, phê duyệt triển khai', example: 'The board greenlit our two-week pilot immediately.', exampleVi: 'Ban điều hành đã bật đèn xanh cho đợt thử nghiệm hai tuần ngay lập tức.' },
      ],
      patterns: [
        {
          en: 'If you greenlight a two-week pilot, we will measure ROI against clear success criteria.',
          vi: 'Nếu chị bật đèn xanh cho đợt thử nghiệm hai tuần, chúng em sẽ đo ROI theo tiêu chí thành công rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'greenlight /ˈɡriːn.laɪt/',
          ipa: '/ˈɡriːn.laɪt/',
          tip: { vi: 'Nhấn âm đầu GREEN: GREEN-lait.', en: 'Stress GREEN: GREEN-lyte.' },
          example: 'greenlight · pilot · ROI',
        },
      ],
      audioLines: [
        'Quantifying the status quo turns a technical pitch into a business priority.',
        'A low-risk pilot makes it easy for executives to greenlight your idea.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt thuyết trình với CEO Victoria.', en: 'Complete the 8-turn executive pitch with CEO Victoria.' },
        { vi: 'Tự chấm điểm theo bảng tiêu chí Tuần 225.', en: 'Self-assess with the Week 225 rubric.' },
      ],
      voicePromptEn: 'If you greenlight a two-week pilot, we will prove clear ROI with zero vendor lock-in.',
      voicePromptVi: 'Nếu chị bật đèn xanh cho đợt thử nghiệm hai tuần, chúng em sẽ chứng minh hiệu quả đầu tư rõ ràng mà không hề bị trói chặt dữ liệu.',
      nextDayTeaser: { vi: 'Tuần 226: Checkpoint 20 · Ôn tập toàn diện Tuần 217–225!', en: 'Week 226: Checkpoint 20 · Weeks 217–225 Review!' },
      rolePlay: {
        scenario: { vi: 'Buổi thuyết trình đề xuất giải pháp tự động hóa quy trình tiếp nhận khách hàng trước CEO Victoria.', en: 'Pitching a customer-intake automation solution to CEO Victoria.' },
        partnerName: 'Victoria',
        learnerRole: 'Product & Solutions Lead',
        lines: [
          { speaker: 'partner', en: 'I have five minutes before my next board call. Why should we care about upgrading our intake tools right now?', vi: 'Chị có năm phút trước cuộc họp hội đồng kế tiếp. Vì sao ta nên quan tâm nâng cấp công cụ tiếp nhận khách ngay lúc này?' },
          { speaker: 'learner', en: 'Right now, the status quo forces staff to copy forms between three apps—quantified, that wastes forty hours a week.', vi: 'Hiện tại, cách làm cũ buộc nhân viên copy biểu mẫu qua ba ứng dụng—định lượng ra là lãng phí tới 40 giờ mỗi tuần.', hint: { vi: 'Dùng "status quo" và "quantified".', en: 'Frame the costly status quo with a quantified number.' } },
          { speaker: 'partner', en: 'Forty hours is real money. What is your value proposition in plain English?', vi: '40 giờ đúng là tiền bạc thật. Tuyên bố giá trị giải pháp của em nói dễ hiểu là gì?' },
          { speaker: 'learner', en: 'One intuitive cloud hub that syncs intake end-to-end, cutting manual work by seventy percent with a two-month payback period.', vi: 'Một trung tâm đám mây trực quan đồng bộ tiếp nhận từ đầu đến cuối, giảm 70% việc thủ công và hoàn vốn trong hai tháng.', hint: { vi: 'Nêu "intuitive", "end-to-end", "payback period".', en: 'State the plain-English value proposition and payback period.' } },
          { speaker: 'partner', en: 'Sounds promising, though my main objection is AI errors and data privacy. How do we stay safe?', vi: 'Nghe hứa hẹn đấy, nhưng băn khoăn lớn nhất của chị là lỗi AI và riêng tư dữ liệu. Làm sao để an toàn?' },
          { speaker: 'learner', en: 'To be upfront, we anonymize personal fields, enforce least-privilege access, and keep a human-in-the-loop for final approvals.', vi: 'Nói thẳng thì bên em ẩn danh hóa trường cá nhân, áp dụng quyền tối thiểu và giữ con người duyệt các bước cuối.', hint: { vi: 'Xử lý phản biện bằng "upfront", "anonymize", "least-privilege", "human-in-the-loop".', en: 'Address the objection with concrete privacy and human safeguards.' } },
          { speaker: 'partner', en: 'Good safeguards. Still, I do not want a messy company-wide switch right before Q4.', vi: 'Lớp bảo vệ ổn đấy. Tuy nhiên chị không muốn thay đổi rầm rộ toàn công ty ngay trước Quý 4.' },
          { speaker: 'learner', en: 'Totally fair—if you greenlight a low-risk, two-week pilot for one branch, we will prove ROI against clear success criteria.', vi: 'Hoàn toàn hợp lý ạ—nếu chị bật đèn xanh cho đợt thử nghiệm hai tuần ít rủi ro ở một chi nhánh, bên em sẽ chứng minh ROI theo tiêu chí rõ ràng.', hint: { vi: 'Chốt bằng "greenlight", "pilot", "ROI", "success criteria".', en: 'Close with a low-risk pilot and success criteria.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w225-r1',
          label: { vi: 'Cấu trúc thuyết trình giải pháp B2', en: 'B2 Tech Pitch Structure' },
          description: { vi: 'Mở đầu có số liệu (status quo), nêu rõ value proposition, payback period và call to action.', en: 'Opens with quantified status quo, clear value proposition, payback period, and CTA.' },
          maxPoints: 5,
        },
        {
          id: 'w225-r2',
          label: { vi: 'Xử lý phản biện & chốt pilot', en: 'Objection Handling & Closing' },
          description: { vi: 'Trả lời thẳng thắn về bảo mật, giới hạn AI và đề xuất đợt chạy thử ít rủi ro.', en: 'Addresses security and AI limits transparently and closes a low-risk pilot.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_226 = buildWeekLessons({
  weekNumber: 226,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 20 · Ôn tập Tuần 217–225',
  weekTitleEn: 'Checkpoint 20 · Weeks 217–225 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint-product-and-plain-english',
      title: { vi: 'Ôn tập 1: Tư duy sản phẩm & Giải thích dễ hiểu', en: 'Review 1: Product Thinking & Plain English' },
      subtitle: { vi: 'W217–W218: pain point, trade-off, analogy, bottom line', en: 'Diagnose user friction and translate tech jargon' },
      goal: {
        vi: 'Hệ thống hóa vốn từ Tuần 217–218 để vừa xác định đúng nhu cầu người dùng vừa giải thích giải pháp thật dễ hiểu.',
        en: 'Consolidate Weeks 217–218 vocabulary to diagnose user friction and explain tech simply.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 20! Tuần 226 tổng ôn toàn bộ Module 5 (Tuần 217–225) qua các tình huống thực tế chuẩn B2.',
        en: 'Welcome to Checkpoint 20! Week 226 reviews all of Module 5 (Weeks 217–225) through integrated B2 scenarios.',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi có chủ đích', example: 'Every lean MVP balances speed and scope trade-offs.', exampleVi: 'Mọi MVP gọn nhẹ đều cân bằng đánh đổi giữa tốc độ và phạm vi.' },
        { en: 'analogy', ipa: '/əˈnæl.ə.dʒi/', vi: 'phép so sánh dễ hiểu', example: 'A crisp analogy explains latency faster than ten slides.', exampleVi: 'Một phép so sánh sắc nét giải thích độ trễ nhanh hơn mười trang slide.' },
        { en: 'retention', ipa: '/rɪˈten.ʃən/', vi: 'tỷ lệ giữ chân người dùng', example: 'Fixing onboarding friction lifted week-two retention.', exampleVi: 'Sửa điểm nghẽn làm quen đã nâng tỷ lệ giữ chân tuần hai.' },
      ],
      patterns: [
        {
          en: 'In plain English, solving the root cause of [friction] is worth trading off [extra feature].',
          vi: 'Nói dễ hiểu thì giải quyết nguyên nhân gốc của [điểm nghẽn] đáng để đánh đổi [tính năng phụ].',
        },
      ],
      pronunciation: [
        {
          sound: 'analogy /əˈnæl.ə.dʒi/',
          ipa: '/əˈnæl.ə.dʒi/',
          tip: { vi: 'Nhấn âm hai NAL: ə-NAL-ə-jee.', en: 'Stress NAL: uh-NAL-uh-jee.' },
          example: 'analogy · retention · trade-off',
        },
      ],
      audioLines: [
        'Strong product leaders validate the root cause of user friction before writing code.',
        'They avoid scope creep by making deliberate trade-offs and tracking retention instead of vanity metrics.',
        'Just as importantly, they unpack technical constraints in plain English using memorable analogies.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tổng ôn W217–218 và thu âm lại một câu kết nối cả hai chủ đề.', en: 'Listen and record 1 sentence connecting W217 and W218.' },
      ],
      voicePromptEn: 'In plain English, fixing the root cause of checkout friction is worth trading off custom themes to lift retention.',
      voicePromptVi: 'Nói dễ hiểu thì sửa nguyên nhân gốc của vướng mắc thanh toán đáng để đánh đổi giao diện tùy biến nhằm tăng giữ chân.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe ôn tập Đạo đức AI & Dữ liệu vs. Trực giác (W219–W220)!', en: 'Day 2: Listening review on AI Ethics & Data vs. Intuition!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint-ai-and-data-review',
      title: { vi: 'Ôn tập 2: Đạo đức AI & Dữ liệu vs. Trực giác', en: 'Review 2: AI Ethics & Data Literacy' },
      subtitle: { vi: 'W219–W220: bias, human-in-the-loop, outlier, sample size', en: 'Spot data traps and keep AI accountable' },
      goal: {
        vi: 'Nghe hiểu cuộc họp tổng hợp kết hợp kiểm soát thiên kiến AI và đọc số liệu thử nghiệm khách quan.',
        en: 'Follow a review combining AI bias safeguards with objective A/B test interpretation.',
      },
      intro: {
        vi: 'Hôm nay bạn ôn lại hai trụ cột quan trọng của Tuần 219–220: kiểm soát rủi ro AI và tránh bẫy suy diễn số liệu.',
        en: 'Today reviews Weeks 219–220: guarding against AI hallucinations and avoiding data-reading traps.',
      },
      vocab: [
        { en: 'human-in-the-loop', ipa: '/ˈhjuː.mən ɪn ðə luːp/', vi: 'có người kiểm duyệt trong quy trình', example: 'A human-in-the-loop catches AI hallucinations before customers see them.', exampleVi: 'Người kiểm duyệt giúp bắt lỗi ảo giác AI trước khi khách hàng thấy.' },
        { en: 'outlier', ipa: '/ˈaʊtˌlaɪ.ər/', vi: 'giá trị ngoại lai làm lệch số trung bình', example: 'Always remove extreme outliers before comparing test groups.', exampleVi: 'Luôn kiểm tra giá trị ngoại lai trước khi so sánh nhóm thử nghiệm.' },
        { en: 'conclusive', ipa: '/kənˈkluː.sɪv/', vi: 'đủ chắc chắn để kết luận', example: 'Wait for a larger sample size so the test is conclusive.', exampleVi: 'Hãy đợi cỡ mẫu lớn hơn để thử nghiệm đủ chắc chắn.' },
      ],
      patterns: [
        {
          en: 'Until our sample size is conclusive—and a human-in-the-loop audits for bias—we should not automate fully.',
          vi: 'Cho đến khi cỡ mẫu đủ chắc chắn—và có người rà soát thiên kiến—ta chưa nên tự động hóa hoàn toàn.',
        },
      ],
      pronunciation: [
        {
          sound: 'conclusive /kənˈkluː.sɪv/',
          ipa: '/kənˈkluː.sɪv/',
          tip: { vi: 'Nhấn âm hai KLOO: kən-KLOO-siv.', en: 'Stress KLOO: kuhn-KLOO-siv.' },
          example: 'conclusive · outlier · skewed',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Our AI support pilot cut reply time by forty percent in three days! Can we roll it out everywhere?' },
        { speaker: 'B', speakerLabel: 'Marcus', text: 'Wait—three days is a tiny sample size, and one huge enterprise ticket acted as an outlier.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Fair catch. Plus, did we audit the automated replies for hallucinations or skewed tone?' },
        { speaker: 'B', speakerLabel: 'Marcus', text: 'Not yet. Let us keep a human-in-the-loop until we have conclusive, objective results.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi ôn tập.', en: 'Listen and answer the 3 review questions.' },
      ],
      voicePromptEn: 'Until our sample size is conclusive and a human-in-the-loop audits for bias, we should stay cautious.',
      voicePromptVi: 'Cho đến khi cỡ mẫu đủ chắc chắn và có người kiểm duyệt rà soát thiên kiến, ta vẫn nên thận trọng.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Tự động hóa & An ninh mạng (W221–W222)!', en: 'Day 3: Reviewing Automation & Cybersecurity (W221–W222)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và Marcus rồi chọn đáp án đúng.', en: 'Listen to Linh and Marcus and choose the right answer.' },
        items: [
          {
            id: 'w226d2-q1',
            question: { vi: 'Marcus nêu hai lý do nào cho thấy kết quả thử nghiệm 3 ngày chưa đủ tin cậy?', en: 'Which two data issues does Marcus point out in the 3-day pilot?' },
            options: ['Tiny sample size and an enterprise outlier', 'High server cost and broken Wi-Fi', 'Missing alt text'],
            correctIndex: 0,
            explanation: { vi: 'Cỡ mẫu 3 ngày còn quá nhỏ và có một phiếu doanh nghiệp lớn làm giá trị ngoại lai.', en: 'A tiny sample size and one enterprise ticket acting as an outlier.' },
          },
          {
            id: 'w226d2-q2',
            question: { vi: 'Linh nhắc cần kiểm tra điều gì ở các câu trả lời tự động?', en: 'What does Linh remind the team to audit in automated replies?' },
            options: ['Font size', 'Hallucinations or skewed tone', 'File export speed'],
            correctIndex: 1,
            explanation: { vi: 'Kiểm tra ảo giác AI hoặc giọng điệu bị lệch.', en: 'Hallucinations or skewed tone.' },
          },
          {
            id: 'w226d2-q3',
            question: { vi: 'Hai người thống nhất giữ cơ chế nào trước khi mở rộng?', en: 'What safeguard do they agree to keep?' },
            options: ['A human-in-the-loop', 'Unlimited overtime', 'Removing passwords'],
            correctIndex: 0,
            explanation: { vi: 'Giữ con người kiểm duyệt (human-in-the-loop).', en: 'Keep a human-in-the-loop.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint-automation-and-security',
      title: { vi: 'Ôn tập 3: Tự động hóa & An ninh mạng', en: 'Review 3: Automation & Security Hygiene' },
      subtitle: { vi: 'W221–W222: augment, upskill, least privilege, blameless', en: 'Scale smart workflows safely' },
      goal: {
        vi: 'Kết nối chủ đề tự động hóa công việc (W221) với kỷ luật an toàn thông tin (W222) trong cùng một mạch lập luận.',
        en: 'Connect workplace automation (W221) with cybersecurity safeguards (W222) coherently.',
      },
      intro: {
        vi: 'Tự động hóa càng nhiều, bảo mật càng phải chặt. Hôm nay bạn ôn lại cách vừa giải phóng nhân sự khỏi việc lặp lại, vừa giữ vững nguyên tắc quyền tối thiểu và văn hóa không đổ lỗi.',
        en: 'More automation demands tighter security. Review how to free staff from repetitive tasks while enforcing least privilege and blameless reporting.',
      },
      vocab: [
        { en: 'augment', ipa: '/ɑːɡˈment/', vi: 'bổ trợ, nâng cao năng lực con người', example: 'Smart workflows augment staff while freeing time to upskill.', exampleVi: 'Quy trình thông minh bổ trợ nhân viên và tạo thời gian nâng cấp kỹ năng.' },
        { en: 'least privilege', ipa: '/liːst ˈprɪv.əl.ɪdʒ/', vi: 'nguyên tắc quyền tối thiểu', example: 'Automated bots also follow least privilege so keys stay safe.', exampleVi: 'Bot tự động cũng tuân thủ quyền tối thiểu để giữ khóa an toàn.' },
        { en: 'blameless', ipa: '/ˈbleɪm.ləs/', vi: 'không đổ lỗi cá nhân', example: 'A blameless culture catches phishing before damage spreads.', exampleVi: 'Văn hóa không đổ lỗi giúp phát hiện lừa đảo trước khi thiệt hại lan rộng.' },
      ],
      patterns: [
        {
          en: 'As we automate repetitive work to upskill staff, least privilege and blameless reporting keep systems safe.',
          vi: 'Khi tự động hóa việc lặp lại để nâng cấp kỹ năng nhân sự, quyền tối thiểu và báo cáo không đổ lỗi giúp hệ thống an toàn.',
        },
      ],
      pronunciation: [
        {
          sound: 'augment /ɑːɡˈment/',
          ipa: '/ɑːɡˈment/',
          tip: { vi: 'Nhấn âm hai MENT: awg-MENT.', en: 'Stress MENT: awg-MENT.' },
          example: 'augment · least privilege · blameless',
        },
      ],
      audioLines: [
        'Modern automation should augment human judgment and streamline asynchronous workflows.',
        'At the same time, every bot and employee account must follow least privilege to shrink the blast radius.',
        'If a phishing scare happens, a blameless post-mortem turns mistakes into stronger safeguards.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu và luyện nói lại câu kết nối Tự động hóa + Bảo mật.', en: 'Listen and practice connecting automation with security.' },
      ],
      voicePromptEn: 'As automation absorbs repetitive work, least privilege and blameless reporting keep our systems resilient.',
      voicePromptVi: 'Khi tự động hóa đảm nhận việc lặp lại, quyền tối thiểu và báo cáo không đổ lỗi giúp hệ thống vững vàng.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Hệ sinh thái đám mây & Thiết kế hòa nhập (W223–W224)!', en: 'Day 4: Reviewing Cloud Ecosystems & Inclusive UX (W223–W224)!' },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint-cloud-and-ux-review',
      title: { vi: 'Ôn tập 4: Hệ sinh thái số & Thiết kế hòa nhập', en: 'Review 4: Cloud Ecosystems & Inclusive UX' },
      subtitle: { vi: 'W223–W224: consolidate, portability, intuitive, accessibility', en: 'Build connected, accessible tools everyone can use' },
      goal: {
        vi: 'Nghe hiểu cách đánh giá một nền tảng mới dựa trên cả khả năng tích hợp đám mây lẫn tiêu chuẩn dễ dùng, hòa nhập.',
        en: 'Evaluate a new digital platform on both cloud integration and inclusive UX standards.',
      },
      intro: {
        vi: 'Một hệ thống tốt phải vừa kết nối mượt (W223) vừa thân thiện với mọi người dùng (W224). Hãy nghe đoạn rà soát sau.',
        en: 'A strong platform is both seamlessly connected (W223) and genuinely accessible (W224). Listen to this review.',
      },
      vocab: [
        { en: 'consolidate', ipa: '/kənˈsɑː.lɪ.deɪt/', vi: 'hợp nhất, gom gọn công cụ', example: 'Consolidating three portals cut confusion and subscription sprawl.', exampleVi: 'Hợp nhất ba cổng thông tin đã giảm nhầm lẫn và lạm phát thuê bao.' },
        { en: 'accessibility', ipa: '/əkˌses.əˈbɪl.ə.t̬i/', vi: 'khả năng tiếp cận cho mọi người', example: 'Check contrast and screen-reader labels before buying any SaaS tool.', exampleVi: 'Kiểm tra độ tương phản và nhãn đọc màn hình trước khi mua phần mềm SaaS.' },
        { en: 'portability', ipa: '/ˌpɔːr.t̬əˈbɪl.ə.t̬i/', vi: 'tính di động của dữ liệu', example: 'Clean data portability prevents painful vendor lock-in.', exampleVi: 'Khả năng xuất dữ liệu sạch giúp tránh bị trói chặt vào nhà cung cấp.' },
      ],
      patterns: [
        {
          en: 'The platform consolidates our data silos and passes both portability and accessibility checks.',
          vi: 'Nền tảng này gom gọn các ốc đảo dữ liệu và đạt cả tiêu chuẩn xuất dữ liệu lẫn khả năng tiếp cận.',
        },
      ],
      pronunciation: [
        {
          sound: 'portability /ˌpɔːr.t̬əˈbɪl.ə.t̬i/',
          ipa: '/ˌpɔːr.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm chính BIL: por-tə-BIL-ə-tee.', en: 'Primary stress on BIL: por-tuh-BIL-uh-tee.' },
          example: 'portability · consolidate · accessibility',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sara', text: 'We narrowed our cloud search down to one platform that consolidates all four data silos.' },
        { speaker: 'B', speakerLabel: 'Owen', text: 'Nice! Did you check data portability so we avoid vendor lock-in later?' },
        { speaker: 'A', speakerLabel: 'Sara', text: 'Yes—full CSV and API exports. Plus, it passed our contrast and screen-reader accessibility audit.' },
        { speaker: 'B', speakerLabel: 'Owen', text: 'Seamless sync and inclusive UX in one package—that is rare!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'Our new cloud hub consolidates data silos while passing both portability and accessibility checks.',
      voicePromptVi: 'Trung tâm đám mây mới gom gọn ốc đảo dữ liệu đồng thời đạt cả kiểm tra xuất dữ liệu lẫn khả năng tiếp cận.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp 90 giây Module 5!', en: 'Day 5: 90-second Module 5 synthesis talk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w226d4-q1',
            question: { vi: 'Nền tảng mới giải quyết vấn đề gì về dữ liệu?', en: 'What data problem does the new platform solve?' },
            options: ['It consolidates four data silos', 'It deletes old invoices', 'It slows down mobile traffic'],
            correctIndex: 0,
            explanation: { vi: 'Nó hợp nhất bốn ốc đảo dữ liệu.', en: 'It consolidates all four data silos.' },
          },
          {
            id: 'w226d4-q2',
            question: { vi: 'Ngoài khả năng xuất dữ liệu, nền tảng còn vượt qua bài kiểm tra nào?', en: 'Besides portability, what audit did the platform pass?' },
            options: ['Contrast and screen-reader accessibility', 'Office Wi-Fi speed', 'Logo design'],
            correctIndex: 0,
            explanation: { vi: 'Đạt kiểm tra độ tương phản và trình đọc màn hình.', en: 'Contrast and screen-reader accessibility audit.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint-module5-synthesis-talk',
      title: { vi: 'Tổng kết Module 5: Bài nói 90 giây toàn diện', en: 'Module 5 Capstone: 90-Second Tech Briefing' },
      subtitle: { vi: 'Nối trọn 5 trụ cột: Sản phẩm – AI – Dữ liệu – Bảo mật – Pitch', en: 'Unite product, AI ethics, data, security, and pitch' },
      goal: {
        vi: 'Trình bày mạch lạc trong 90 giây một bản tóm tắt chiến lược đổi mới công nghệ kết hợp đủ các góc nhìn của Module 5.',
        en: 'Deliver a cohesive 90-second innovation briefing uniting user needs, AI guardrails, data, security, and ROI.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới bài tổng hợp cuối Module 5! Hãy chứng minh bạn có thể nói về công nghệ một cách chín chắn, dễ hiểu và thuyết phục ở chuẩn B2.',
        en: 'Congratulations on reaching the Module 5 capstone! Show how clearly and persuasively you can discuss technology at B2.',
      },
      vocab: [
        { en: 'resilient', ipa: '/rɪˈzɪl.jənt/', vi: 'vững vàng, có sức chống chịu tốt', example: 'Inclusive, secure systems are far more resilient over time.', exampleVi: 'Hệ thống hòa nhập và bảo mật tốt sẽ vững vàng hơn nhiều theo thời gian.' },
      ],
      patterns: [
        {
          en: 'By starting with validated user needs, pairing automation with ethical guardrails, and closing with measurable ROI, our tech strategy stays resilient.',
          vi: 'Bằng cách bắt đầu từ nhu cầu đã kiểm chứng, gắn tự động hóa với hàng rào đạo đức và chốt bằng ROI đo lường được, chiến lược công nghệ của ta luôn vững vàng.',
        },
      ],
      pronunciation: [
        {
          sound: 'resilient /rɪˈzɪl.jənt/',
          ipa: '/rɪˈzɪl.jənt/',
          tip: { vi: 'Nhấn âm hai ZIL: ri-ZIL-yənt.', en: 'Stress ZIL: ri-ZIL-yuhnt.' },
          example: 'resilient · inclusive · accountable',
        },
      ],
      audioLines: [
        'Great innovation begins by validating user pain points in plain English rather than chasing hype.',
        'When we deploy automation or AI, we keep a human-in-the-loop, test against a control group, and enforce least privilege.',
        'By consolidating interoperable, accessible tools into a low-risk pilot, we deliver resilient value everyone can trust.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo bài tổng kết 3 câu.', en: 'Listen and shadow the 3-line capstone.' },
        { vi: 'Thu âm bài nói 90 giây tổng hợp những bài học tâm đắc nhất từ Tuần 217–225.', en: 'Record a 90-second capstone summarizing your favorite takeaways from Weeks 217–225.' },
      ],
      voicePromptEn: 'By validating real user needs, enforcing AI and security guardrails, and proving ROI in a pilot, we build resilient tech.',
      voicePromptVi: 'Bằng cách kiểm chứng nhu cầu thật, áp dụng hàng rào AI và bảo mật, rồi chứng minh ROI qua thử nghiệm, ta xây dựng công nghệ vững vàng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng ôn 5 chủ đề Tuần 217–225!', en: 'Day 6: Checkpoint 20 Speed Drill across W217–W225!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint-20-speed-drill',
      title: { vi: 'Speed Drill: Tổng ôn Module 5 (W217–W225)', en: 'Speed Drill: Module 5 Comprehensive Review' },
      subtitle: { vi: '5 câu hỏi phản xạ nhanh phủ kín 5 mảng kiến thức', en: '5 rapid-fire prompts spanning Weeks 217–225' },
      goal: {
        vi: 'Phản xạ linh hoạt và chính xác trên cả 5 chủ đề: Sản phẩm, AI/Dữ liệu, Tự động hóa, Bảo mật/UX và Thuyết trình.',
        en: 'Respond fluently across product, AI/data, automation, security/UX, and pitching in 5–6 seconds.',
      },
      intro: {
        vi: 'Bài Speed Drill tổng ôn kiểm tra phản xạ B2 của bạn qua 5 tình huống khác nhau của Module 5. Sẵn sàng chưa? Bắt đầu!',
        en: 'This Checkpoint Speed Drill tests your B2 reflexes across five Module 5 scenarios. Ready? Go!',
      },
      vocab: [
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi', example: 'Clear trade-offs keep roadmaps realistic.', exampleVi: 'Đánh đổi rõ ràng giúp lộ trình sản phẩm thực tế.' },
      ],
      patterns: [
        {
          en: 'To balance speed with safety, let us [action] while keeping [safeguard].',
          vi: 'Để cân bằng tốc độ với an toàn, hãy [hành động] đồng thời giữ [lớp bảo vệ].',
        },
      ],
      pronunciation: [
        {
          sound: 'scalability /ˌskeɪ.ləˈbɪl.ə.t̬i/',
          ipa: '/ˌskeɪ.ləˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm chính BIL: skei-lə-BIL-ə-tee.', en: 'Primary stress on BIL: skay-luh-BIL-uh-tee.' },
          example: 'scalability · accountability · accessibility',
        },
      ],
      audioLines: [
        'Validate the root cause first, then explain the solution in plain English.',
        'Pair data-informed pilots with strong security and inclusive UX.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill tổng ôn đúng tốc độ.', en: 'Complete all 5 Checkpoint Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'To balance speed with trust, we validate user pain points, keep a human-in-the-loop, and prove ROI in a pilot.',
      voicePromptVi: 'Để cân bằng tốc độ với niềm tin, ta kiểm chứng điểm nghẽn người dùng, giữ con người kiểm duyệt và chứng minh ROI qua thử nghiệm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Hội đồng Đổi mới đánh giá dự án công nghệ!', en: 'Day 7: Role-play an Innovation Board Tech Review!' },
      speedDrill: [
        {
          id: 'w226-sd1',
          promptEn: 'Push back on a feature request that ignores real user friction (W217–218).',
          promptVi: 'Từ chối khéo một yêu cầu tính năng chưa dựa trên điểm nghẽn thật (W217–218).',
          sampleAnswerEn: 'Rather than adding scope creep, let us validate the root cause of user friction in plain English.',
          sampleAnswerVi: 'Dùng "scope creep", "validate", "root cause", "plain English".',
          targetSeconds: 6,
        },
        {
          id: 'w226-sd2',
          promptEn: 'Caution against trusting an AI report and a 2-day A/B test blindly (W219–220).',
          promptVi: 'Cảnh báo việc tin mù quáng báo cáo AI và kết quả A/B test 2 ngày (W219–220).',
          sampleAnswerEn: 'Models can hallucinate, and two days is too small a sample size—we need human verification and conclusive data.',
          sampleAnswerVi: 'Dùng "hallucinate", "sample size", "conclusive".',
          targetSeconds: 6,
        },
        {
          id: 'w226-sd3',
          promptEn: 'Explain how automation and security can work together fairly (W221–222).',
          promptVi: 'Giải thích cách tự động hóa và bảo mật đi cùng nhau công bằng (W221–222).',
          sampleAnswerEn: 'Automation frees staff to upskill while least privilege and blameless reporting protect our systems.',
          sampleAnswerVi: 'Dùng "upskill", "least privilege", "blameless".',
          targetSeconds: 6,
        },
        {
          id: 'w226-sd4',
          promptEn: 'Give two criteria before buying a new cloud tool (W223–224).',
          promptVi: 'Nêu hai tiêu chí trước khi mua công cụ đám mây mới (W223–W224).',
          sampleAnswerEn: 'Verify data portability to avoid vendor lock-in, and check contrast and screen-reader accessibility.',
          sampleAnswerVi: 'Dùng "portability", "vendor lock-in", "accessibility".',
          targetSeconds: 6,
        },
        {
          id: 'w226-sd5',
          promptEn: 'Close a tech pitch with a confident, low-risk next step (W225).',
          promptVi: 'Chốt bài thuyết trình công nghệ bằng bước tiếp theo ít rủi ro (W225).',
          sampleAnswerEn: 'If you greenlight a two-week pilot, we will prove ROI against clear success criteria.',
          sampleAnswerVi: 'Dùng "greenlight", "pilot", "ROI", "success criteria".',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint-20-innovation-board-roleplay',
      title: { vi: 'Nhập vai Checkpoint 20: Bảo vệ dự án trước Hội đồng', en: 'Checkpoint 20 Role-Play: Innovation Board Review' },
      subtitle: { vi: '8 lượt bảo vệ đề xuất công nghệ toàn diện chuẩn B2', en: '8-turn comprehensive Module 5 defense' },
      goal: {
        vi: 'Vận dụng tổng hợp ngôn ngữ B2 về sản phẩm, giải thích đơn giản, đạo đức AI, dữ liệu, bảo mật, UX và chốt pilot.',
        en: 'Synthesize product, plain-English, AI ethics, data, security, UX, and pitch skills in one board review.',
      },
      intro: {
        vi: 'Thử thách cuối Checkpoint 20: Bạn trình bày dự án trợ lý hỗ trợ khách hàng mới trước Thành viên Hội đồng Claire. Hãy trả lời sắc bén mọi góc độ để được phê duyệt!',
        en: 'Final Checkpoint 20 challenge: Defend a new customer-support assistant proposal before Board Member Claire across all Module 5 angles.',
      },
      vocab: [
        { en: 'sign-off', ipa: '/ˈsaɪn.ɑːf/', vi: 'sự phê duyệt chính thức', example: 'Once Claire gives sign-off, the pilot kicks off Monday.', exampleVi: 'Khi Claire phê duyệt, đợt thử nghiệm sẽ khởi động vào thứ Hai.' },
      ],
      patterns: [
        {
          en: 'With clear guardrails, inclusive UX, and measurable success criteria, we are ready for pilot sign-off.',
          vi: 'Với hàng rào rõ ràng, UX hòa nhập và tiêu chí thành công đo lường được, chúng tôi đã sẵn sàng xin duyệt thử nghiệm.',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm chính BIL: ə-kaun-tə-BIL-ə-tee.', en: 'Primary stress on BIL: uh-kown-tuh-BIL-uh-tee.' },
          example: 'accountability · accessibility · scalability',
        },
      ],
      audioLines: [
        'Congratulations on completing Module 5: Innovation, Data & AI!',
        'You can now discuss complex technology with clarity, ethics, and executive confidence.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt bảo vệ dự án với Claire.', en: 'Complete the 8-turn Innovation Board defense with Claire.' },
        { vi: 'Tự chấm điểm Checkpoint 20 theo bảng tiêu chí.', en: 'Self-assess Checkpoint 20 with the rubric.' },
      ],
      voicePromptEn: 'With clear AI guardrails, least-privilege security, and inclusive UX, we are ready to greenlight a two-week pilot.',
      voicePromptVi: 'Với hàng rào AI rõ ràng, bảo mật quyền tối thiểu và UX hòa nhập, chúng ta sẵn sàng bật đèn xanh cho đợt thử nghiệm hai tuần.',
      nextDayTeaser: { vi: 'Chúc mừng hoàn thành Module 5! Sẵn sàng bước vào Module 6 (Tuần 227) ở trình độ B2 cao hơn!', en: 'Module 5 complete! Get ready for Module 6 (Week 227) at full B2!' },
      rolePlay: {
        scenario: { vi: 'Buổi bảo vệ đề xuất nâng cấp hệ thống hỗ trợ khách hàng trước Thành viên Hội đồng Claire.', en: 'Defending a support-platform proposal before Board Member Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Innovation Project Lead',
        lines: [
          { speaker: 'partner', en: 'Welcome to the Innovation Board. In plain English, what user pain point does your proposal actually solve?', vi: 'Chào mừng bạn tới Hội đồng Đổi mới. Nói một cách dễ hiểu, đề xuất của bạn giải quyết điểm nghẽn nào của người dùng?' },
          { speaker: 'learner', en: 'Our status quo traps support data in three silos, forcing staff into manual workarounds that waste thirty hours a week.', vi: 'Hiện trạng của ta nhốt dữ liệu hỗ trợ trong ba ốc đảo, buộc nhân viên phải làm thủ công tạm bợ tốn 30 giờ mỗi tuần.', hint: { vi: 'Kết hợp "status quo", "silos", "workarounds" (W217, W223, W225).', en: 'Combine status quo, data silos, and manual workarounds.' } },
          { speaker: 'partner', en: 'Thirty hours is significant. Are you proposing to replace support agents with an AI chatbot?', vi: '30 giờ là con số đáng kể. Bạn định thay thế nhân viên hỗ trợ bằng chatbot AI à?' },
          { speaker: 'learner', en: 'Not at all—the tool augments agents by drafting summaries, while a human-in-the-loop handles nuance, empathy, and final replies.', vi: 'Không hề—công cụ bổ trợ nhân viên bằng cách tóm tắt nháp, còn con người giữ vai trò xử lý sắc thái, thấu cảm và phản hồi cuối.', hint: { vi: 'Dùng "augments", "human-in-the-loop", "nuance", "empathy" (W219, W221).', en: 'Clarify augmentation, human-in-the-loop, nuance, and empathy.' } },
          { speaker: 'partner', en: 'Good balance. How do you address security risks and avoid vendor lock-in?', vi: 'Cân bằng tốt đấy. Bạn xử lý rủi ro bảo mật và tránh phụ thuộc nhà cung cấp thế nào?' },
          { speaker: 'learner', en: 'We enforce least privilege, anonymize personal fields, and verified full CSV data portability upfront.', vi: 'Bên mình áp dụng quyền tối thiểu, ẩn danh hóa trường cá nhân và đã kiểm tra sẵn khả năng xuất CSV đầy đủ ngay từ đầu.', hint: { vi: 'Dùng "least privilege", "anonymize", "portability", "upfront" (W219, W222, W223).', en: 'Cover least privilege, anonymization, and data portability.' } },
          { speaker: 'partner', en: 'And did you test whether customers and staff actually find the new interface easy to use?', vi: 'Thế bạn đã kiểm thử xem khách hàng và nhân viên có thấy giao diện mới dễ dùng không?' },
          { speaker: 'learner', en: 'Yes—think-aloud tests confirmed intuitive hierarchy and accessibility contrast. If you greenlight a two-week pilot, we will measure ROI against a control group.', vi: 'Có ạ—bài test nói thành tiếng xác nhận phân cấp trực quan và độ tương phản đạt chuẩn tiếp cận. Nếu chị bật đèn xanh thử nghiệm hai tuần, bên mình sẽ đo ROI so với nhóm đối chứng.', hint: { vi: 'Chốt bằng "think-aloud", "intuitive", "accessibility", "greenlight", "ROI", "control group" (W220, W224, W225).', en: 'Mention think-aloud tests, accessibility, control group, and pilot ROI.' } },
        ],
      },
      rubricCriteria: [
        {
          id: 'w226-r1',
          label: { vi: 'Tổng hợp vốn từ Module 5 (W217–225)', en: 'Module 5 Vocabulary Mastery' },
          description: { vi: 'Vận dụng linh hoạt các cụm từ cốt lõi về sản phẩm, AI, dữ liệu, bảo mật, đám mây, UX và pitch.', en: 'Fluently integrates core terms across product, AI ethics, data, security, cloud, UX, and pitching.' },
          maxPoints: 5,
        },
        {
          id: 'w226-r2',
          label: { vi: 'Lập luận B2 mạch lạc & thuyết phục', en: 'Cohesive B2 Executive Defense' },
          description: { vi: 'Trình bày rõ ràng, xử lý phản biện cân bằng và chốt được bước thử nghiệm đo lường cụ thể.', en: 'Communicates clearly, handles multi-angle objections, and closes a measurable pilot.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_222_TO_226: LessonDay[] = [
  ...WEEK_222,
  ...WEEK_223,
  ...WEEK_224,
  ...WEEK_225,
  ...WEEK_226,
];
