import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_317 = buildWeekLessons({
  weekNumber: 317,
  level: 'Level B2→C1',
  weekTitleVi: 'Trí tuệ nhân tạo tạo sinh & Tương lai việc làm',
  weekTitleEn: 'Generative AI & The Future of Work',
  days: [
    {
      dayNumber: 1,
      slug: 'genai-augmentation-vs-automation',
      title: {
        vi: 'AI tạo sinh: Tăng cường năng lực hay Thay thế con người?',
        en: 'Generative AI: Augmentation vs. Automation',
      },
      subtitle: {
        vi: 'generative AI, augmentation, displacement, cognitive labor',
        en: 'Frame workplace shifts with C1 analytical precision',
      },
      goal: {
        vi: 'Phân biệt rạch ròi giữa tự động hóa thay thế (automation) và AI hỗ trợ tăng cường năng lực (augmentation) bằng từ vựng C1.',
        en: 'Contrast full task automation with human-centered AI augmentation using precise C1 vocabulary.',
      },
      intro: {
        vi: 'Trí tuệ nhân tạo tạo sinh (Generative AI) không chỉ tự động hóa các thao tác lặp lại mà còn chạm tới lao động tri thức. Hôm nay bạn luyện cách phân tích sự chuyển dịch vai trò nghề nghiệp một cách khách quan, sắc bén.',
        en: 'Generative AI reaches beyond routine manual tasks into knowledge work. Today you practice framing career shifts with nuance rather than hype or panic.',
      },
      vocab: [
        {
          en: 'augmentation',
          ipa: '/ˌɔːɡ.menˈteɪ.ʃən/',
          vi: 'sự tăng cường, mở rộng năng lực (nhờ công cụ hỗ trợ)',
          example: 'Effective teams prioritize human augmentation over wholesale replacement.',
          exampleVi: 'Các đội ngũ hiệu quả ưu tiên việc tăng cường năng lực con người hơn là thay thế toàn bộ.',
        },
        {
          en: 'displacement',
          ipa: '/dɪsˈpleɪs.mənt/',
          vi: 'sự dịch chuyển / mất chỗ đứng (của việc làm truyền thống)',
          example: 'Policy planners must anticipate role displacement in entry-level analysis.',
          exampleVi: 'Các nhà hoạch định chính sách cần lường trước sự dịch chuyển việc làm ở vị trí phân tích sơ cấp.',
        },
        {
          en: 'cognitive labor',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˈleɪ.bɚ/',
          vi: 'lao động trí óc / tri thức',
          example: 'Unlike earlier machinery, large language models directly reshape cognitive labor.',
          exampleVi: 'Khác với máy móc trước đây, các mô hình ngôn ngữ lớn tác động trực tiếp đến lao động trí óc.',
        },
        {
          en: 'ubiquitous',
          ipa: '/juːˈbɪk.wɪ.t̬əs/',
          vi: 'có mặt ở khắp mọi nơi, phổ biến rộng khắp',
          example: 'AI copilots have become ubiquitous across modern software engineering workflows.',
          exampleVi: 'Trợ lý AI đã trở nên phổ biến khắp các quy trình kỹ thuật phần mềm hiện đại.',
        },
      ],
      patterns: [
        {
          en: 'Rather than triggering wholesale [displacement], generative tools often catalyze [augmentation] across [cognitive labor].',
          vi: 'Thay vì gây ra [sự thay thế] hàng loạt, công cụ tạo sinh thường thúc đẩy [sự tăng cường năng lực] trong [lao động trí óc].',
          note: {
            vi: 'Cấu trúc "Rather than + V-ing..., S + catalyze..." rất đắt giá khi lập luận học thuật hoặc thuyết trình chiến lược ở trình độ C1.',
            en: '"Rather than + V-ing..., S + catalyze..." creates a balanced C1 contrast between two competing outcomes.',
          },
        },
        {
          en: 'As copilots grow [ubiquitous], competitive advantage shifts from raw drafting to critical judgment.',
          vi: 'Khi trợ lý AI trở nên [phổ biến khắp nơi], lợi thế cạnh tranh dịch chuyển từ soạn thảo thuần túy sang tư duy phản biện.',
        },
      ],
      pronunciation: [
        {
          sound: 'ubiquitous /juːˈbɪk.wɪ.t̬əs/ · augmentation /ˌɔːɡ.menˈteɪ.ʃən/',
          ipa: '/juːˈbɪk.wɪ.t̬əs · ˌɔːɡ.menˈteɪ.ʃən/',
          tip: {
            vi: 'Trong "ubiquitous", nhấn âm 2 BIK và giữ âm /juː/ ở đầu: yoo-BIK-wuh-tuhs.',
            en: 'Stress the second syllable BIK in "ubiquitous" and start cleanly with /juː/: yoo-BIK-wuh-tuhs.',
          },
          example: 'ubiquitous · augmentation · displacement',
        },
      ],
      audioLines: [
        'Historically, automation targeted predictable physical routines on factory floors.',
        'Generative AI, by contrast, enters the domain of synthesis, drafting, and cognitive labor.',
        'Organizations that thrive treat these models as instruments of augmentation rather than blunt displacement.',
        'As intelligent copilots become ubiquitous, uniquely human judgment grows more valuable, not less.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích và nhại lại, nhấn mạnh cặp đối lập "augmentation" và "displacement".',
          en: 'Listen and shadow the 4 lines, emphasizing the contrast between augmentation and displacement.',
        },
        {
          vi: 'Thu âm câu prompt và thử nêu thêm 1 ví dụ về ngành nghề của chính bạn.',
          en: 'Record the voice prompt and add one sentence about your own field.',
        },
      ],
      voicePromptEn: 'Rather than causing wholesale displacement, generative AI works best through human augmentation in cognitive labor.',
      voicePromptVi: 'Thay vì gây ra sự thay thế hàng loạt, AI tạo sinh phát huy tốt nhất thông qua việc tăng cường năng lực con người trong lao động trí óc.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hiểu & kiểm chứng độ tin cậy của đầu ra AI (Hallucination & Oversight)!',
        en: 'Day 2: Listening lab on AI hallucinations and human-in-the-loop oversight!',
      },
    },
    {
      dayNumber: 2,
      slug: 'ai-hallucinations-human-oversight',
      title: {
        vi: 'Ảo giác AI & Cơ chế giám sát con người (Human-in-the-Loop)',
        en: 'AI Hallucinations & Human-in-the-Loop Oversight',
      },
      subtitle: {
        vi: 'hallucination, plausible, verification, human-in-the-loop',
        en: 'Spot reliability gaps when fluent outputs sound deceptive',
      },
      goal: {
        vi: 'Nghe và giải thích vì sao đầu ra mượt mà của AI vẫn có thể sai lệch nghiêm trọng nếu thiếu quy trình kiểm chứng.',
        en: 'Listen and explain why fluent AI outputs still require rigorous human verification.',
      },
      intro: {
        vi: 'Mô hình ngôn ngữ lớn có thể viết rất trôi chảy ngay cả khi bịa đặt dữ kiện (hallucination). Hôm nay bạn luyện nghe bài phân tích về rủi ro tin cậy và làm bài kiểm tra nghe hiểu.',
        en: 'Large language models can sound authoritative even while fabricating facts. Today you listen to a technical briefing on oversight and complete a listening quiz.',
      },
      vocab: [
        {
          en: 'hallucination',
          ipa: '/həˌluː.səˈneɪ.ʃən/',
          vi: 'ảo giác AI (hiện tượng AI tự bịa thông tin sai nhưng nghe rất thuyết phục)',
          example: 'Unchecked model hallucinations led the legal team to cite nonexistent case law.',
          exampleVi: 'Ảo giác mô hình không được kiểm soát khiến nhóm pháp lý trích dẫn án lệ không hề tồn tại.',
        },
        {
          en: 'plausible',
          ipa: '/ˈplɔː.zə.bəl/',
          vi: 'nghe có vẻ hợp lý, dễ tin',
          example: 'The danger lies in errors that sound remarkably plausible to busy reviewers.',
          exampleVi: 'Mối nguy nằm ở những lỗi sai nghe cực kỳ hợp lý đối với người duyệt bài đang vội.',
        },
        {
          en: 'human-in-the-loop',
          ipa: '/ˈhjuː.mən ɪn ðə luːp/',
          vi: 'cơ chế có con người tham gia kiểm soát trong vòng lặp',
          example: 'High-stakes medical summaries mandate a strict human-in-the-loop sign-off.',
          exampleVi: 'Các bản tóm tắt y khoa rủi ro cao bắt buộc phải có con người kiểm duyệt trước khi phê duyệt.',
        },
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'xác minh, đối chiếu củng cố bằng nguồn độc lập',
          example: 'Analysts must corroborate every AI-generated statistic against primary sources.',
          exampleVi: 'Chuyên viên phân tích phải đối chiếu mọi số liệu do AI tạo ra với nguồn gốc ban đầu.',
        },
      ],
      patterns: [
        {
          en: 'Because fluent phrasing can make errors appear [plausible], teams must [corroborate] claims via [human-in-the-loop] review.',
          vi: 'Vì câu chữ trôi chảy có thể khiến lỗi sai trông [có vẻ hợp lý], đội ngũ phải [đối chiếu xác minh] thông qua khâu rà soát [có con người giám sát].',
        },
      ],
      pronunciation: [
        {
          sound: 'plausible /ˈplɔː.zə.bəl/ · corroborate /kəˈrɑː.bə.reɪt/',
          ipa: '/ˈplɔː.zə.bəl · kəˈrɑː.bə.reɪt/',
          tip: {
            vi: 'Đọc rõ âm /z/ giữa từ "plausible" (PLAW-zuh-buhl) và nhấn âm 2 ROB trong "corroborate".',
            en: 'Voice the /z/ in "plausible" (PLAW-zuh-buhl) and stress ROB in "corroborate".',
          },
          example: 'plausible · corroborate · hallucination',
        },
      ],
      audioLines: [
        'Probabilistic language models predict likely word sequences rather than verifying objective truth.',
        'Consequently, an AI hallucination often reads like a polished, plausible expert brief.',
        'Without disciplined verification, teams mistake fluency for factual accuracy.',
        'Keeping a qualified human-in-the-loop ensures someone corroborates critical claims before publication.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành bài kiểm tra nghe hiểu 3 câu và đọc to phần giải thích bằng tiếng Anh.',
          en: 'Complete the 3-item listening quiz and read each rationale aloud.',
        },
      ],
      voicePromptEn: 'Even when an AI draft sounds plausible, we must corroborate key facts with a human-in-the-loop.',
      voicePromptVi: 'Ngay cả khi bản nháp AI nghe có vẻ hợp lý, chúng ta vẫn phải đối chiếu các dữ kiện then chốt với sự giám sát của con người.',
      nextDayTeaser: {
        vi: 'Ngày 3: Tái thiết kế quy trình & nâng cấp kỹ năng (Upskilling) trong doanh nghiệp!',
        en: 'Day 3: Redesigning workflows and workforce upskilling at scale!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe các nhận định về độ tin cậy của AI tạo sinh và chọn đáp án chính xác nhất.',
          en: 'Listen to each statement on AI reliability and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w317-d2-q1',
            audioText: 'Probabilistic language models predict likely word sequences rather than verifying objective truth, which is why hallucinations sound so plausible.',
            question: {
              vi: 'Vì sao ảo giác của AI lại dễ gây nhầm lẫn trong môi trường chuyên nghiệp?',
              en: 'Why are AI hallucinations particularly deceptive in professional settings?',
            },
            options: [
              'Because the models explicitly flag uncertain sentences in red',
              'Because fluent, probabilistic phrasing makes fabricated claims sound plausible',
              'Because models only pull data from peer-reviewed encyclopedias',
              'Because hallucinations only happen in numerical spreadsheets',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Mô hình dự đoán chuỗi từ có xác suất cao nên câu sai vẫn được viết rất mượt mà và nghe hợp lý.',
              en: 'Models predict likely word patterns, making fabricated statements read smoothly and plausibly.',
            },
          },
          {
            id: 'w317-d2-q2',
            audioText: 'Without disciplined verification, teams mistake fluency for factual accuracy and overlook unsupported citations.',
            question: {
              vi: 'Sai lầm phổ biến của các nhóm khi thiếu quy trình kiểm chứng là gì?',
              en: 'What common mistake occurs when teams skip disciplined verification?',
            },
            options: [
              'They assume smooth writing equals factual accuracy',
              'They refuse to adopt any digital productivity software',
              'They spend too much time interviewing primary sources',
              'They delete all historical documentation automatically',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Các nhóm dễ nhầm lẫn giữa văn phong trôi chảy (fluency) với độ chính xác thực tế.',
              en: 'Teams often confuse polished fluency with verified factual accuracy.',
            },
          },
          {
            id: 'w317-d2-q3',
            audioText: 'Keeping a qualified human-in-the-loop ensures someone corroborates critical claims against primary sources before publication.',
            question: {
              vi: 'Vai trò cốt lõi của cơ chế human-in-the-loop là gì?',
              en: 'What is the core purpose of a human-in-the-loop safeguard?',
            },
            options: [
              'To speed up automatic publishing without editorial review',
              'To replace domain experts with unsupervised chatbots',
              'To ensure a qualified reviewer corroborates critical claims against primary sources',
              'To prevent employees from reading primary research documents',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Người có chuyên môn sẽ đối chiếu các luận điểm quan trọng với nguồn gốc trước khi phát hành.',
              en: 'A qualified reviewer checks key claims against primary sources prior to release.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'workflow-redesign-upskilling',
      title: {
        vi: 'Tái thiết kế quy trình & Nâng cấp kỹ năng nhân sự',
        en: 'Workflow Redesign & Workforce Upskilling',
      },
      subtitle: {
        vi: 'upskilling, cognitive offloading, bottleneck, cross-functional',
        en: 'Move beyond ad-hoc prompting to systemic productivity',
      },
      goal: {
        vi: 'Phân tích vì sao chỉ gắn thêm AI vào quy trình cũ không tạo đột phá nếu thiếu tái cấu trúc công việc và đào tạo lại.',
        en: 'Explain why bolting AI onto legacy workflows fails without process redesign and upskilling.',
      },
      intro: {
        vi: 'Nhiều công ty khuyến khích nhân viên "dùng AI nhiều hơn" nhưng năng suất tổng thể vẫn dậm chân tại chỗ. Hôm nay bạn học từ vựng C1 để mổ xẻ nút thắt quy trình và nguy cơ ỷ lại tư duy (cognitive offloading).',
        en: 'Many firms urge staff to "use AI more" yet see flat organizational productivity. Today you unpack workflow bottlenecks and cognitive offloading at C1 level.',
      },
      vocab: [
        {
          en: 'upskilling',
          ipa: '/ˈʌp.skɪl.ɪŋ/',
          vi: 'nâng cao, cập nhật kỹ năng cho nhân sự hiện hữu',
          example: 'Continuous upskilling prevents mid-career specialists from falling behind.',
          exampleVi: 'Việc nâng cao kỹ năng liên tục giúp các chuyên gia giữa sự nghiệp không bị tụt hậu.',
        },
        {
          en: 'cognitive offloading',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˌɔːfˈloʊ.dɪŋ/',
          vi: 'sự phó thác tư duy cho công cụ (dễ làm mòn khả năng tự phân tích)',
          example: 'Excessive cognitive offloading can erode junior analysts’ foundational problem-solving skills.',
          exampleVi: 'Việc phó thác tư duy quá mức có thể làm xói mòn kỹ năng giải quyết vấn đề nền tảng của nhân sự trẻ.',
        },
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.t̬əl.nek/',
          vi: 'nút thắt cổ chai (khâu làm chậm toàn bộ quy trình)',
          example: 'Faster drafting simply shifted our bottleneck from writing to editorial approval.',
          exampleVi: 'Viết nháp nhanh hơn chỉ đơn thuần đẩy nút thắt cổ chai từ khâu viết sang khâu phê duyệt biên tập.',
        },
        {
          en: 'cross-functional',
          ipa: '/ˌkrɑːsˈfʌŋk.ʃən.əl/',
          vi: 'liên chức năng, phối hợp nhiều bộ phận chuyên môn',
          example: 'Successful AI pilots rely on cross-functional alignment between legal, product, and engineering.',
          exampleVi: 'Các dự án thí điểm AI thành công dựa vào sự phối hợp liên chức năng giữa pháp chế, sản phẩm và kỹ thuật.',
        },
      ],
      patterns: [
        {
          en: 'Unless we address the downstream [bottleneck], speeding up drafting won’t unlock [cross-functional] gains.',
          vi: 'Trừ phi xử lý [nút thắt] ở khâu sau, việc tăng tốc soạn thảo sẽ không tạo ra hiệu quả [liên chức năng].',
        },
        {
          en: 'Smart [upskilling] balances productivity with guardrails against passive [cognitive offloading].',
          vi: 'Chiến lược [nâng cấp kỹ năng] thông minh cân bằng giữa năng suất và rào chắn chống [ỷ lại tư duy] thụ động.',
        },
      ],
      pronunciation: [
        {
          sound: 'offloading /ˌɔːfˈloʊ.dɪŋ/ · bottleneck /ˈbɑː.t̬əl.nek/',
          ipa: '/ˌɔːfˈloʊ.dɪŋ · ˈbɑː.t̬əl.nek/',
          tip: {
            vi: 'Đọc rõ âm /t̬/ nhẹ (flap t) trong "bottleneck" theo giọng Mỹ và giữ nguyên âm đôi /oʊ/ trong "offloading".',
            en: 'Use an American flap /t̬/ in "bottleneck" and keep the full /oʊ/ diphthong in "offloading".',
          },
          example: 'cognitive offloading · bottleneck · upskilling',
        },
      ],
      audioLines: [
        'Bolting generative tools onto outdated workflows rarely delivers lasting productivity gains.',
        'When drafting accelerates tenfold, the bottleneck simply migrates to review, compliance, and decision-making.',
        'Meanwhile, uncritical reliance encourages cognitive offloading, weakening the very expertise needed to spot subtle flaws.',
        'Durable transformation pairs cross-functional redesign with deliberate workforce upskilling.',
      ],
      missionSteps: [
        {
          vi: 'Luyện nói mạch lạc về một nút thắt công việc mà AI không tự giải quyết được.',
          en: 'Practice explaining one workflow bottleneck that faster drafting alone cannot solve.',
        },
      ],
      voicePromptEn: 'Effective upskilling helps cross-functional teams clear bottlenecks without falling into passive cognitive offloading.',
      voicePromptVi: 'Việc nâng cao kỹ năng hiệu quả giúp các đội nhóm liên chức năng tháo gỡ nút thắt mà không rơi vào sự phó thác tư duy thụ động.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tranh luận về bản quyền, ghi nhận công sức & nội dung tổng hợp!',
        en: 'Day 4: Intellectual property, attribution & synthetic media ethics!',
      },
    },
    {
      dayNumber: 4,
      slug: 'ip-attribution-synthetic-media',
      title: {
        vi: 'Bản quyền sáng tạo, Ghi nhận nguồn & Truyền thông tổng hợp',
        en: 'IP Attribution, Copyright & Synthetic Media',
      },
      subtitle: {
        vi: 'intellectual property, provenance, derivative, remuneration',
        en: 'Navigate creative ownership in the generative era',
      },
      goal: {
        vi: 'Thảo luận cân bằng về quyền sở hữu trí tuệ, truy xuất nguồn gốc dữ liệu huấn luyện và cơ chế chia sẻ lợi ích cho người sáng tạo.',
        en: 'Debate intellectual property, training provenance, and fair creator compensation with C1 nuance.',
      },
      intro: {
        vi: 'Khi AI có thể tạo ảnh, nhạc và văn bản mang phong cách của hàng nghìn tác giả, ranh giới giữa học hỏi sáng tạo và đạo nhái trở nên căng thẳng. Hôm nay bạn rèn kỹ năng lập luận về bản quyền.',
        en: 'When models mimic styles distilled from thousands of creators, the line between inspiration and infringement blurs. Today you build C1 fluency on IP and provenance.',
      },
      vocab: [
        {
          en: 'provenance',
          ipa: '/ˈprɑː.və.nəns/',
          vi: 'nguồn gốc xuất xứ, lịch sử tạo lập (của dữ liệu hoặc tác phẩm)',
          example: 'Publishers increasingly demand transparent provenance tracking for training datasets.',
          exampleVi: 'Các nhà xuất bản ngày càng yêu cầu minh bạch nguồn gốc xuất xứ đối với tập dữ liệu huấn luyện.',
        },
        {
          en: 'derivative',
          ipa: '/dɪˈrɪv.ə.t̬ɪv/',
          vi: 'phái sinh, bắt chước thiếu tính nguyên bản',
          example: 'Critics argue that uncurated synthetic imagery feels repetitive and derivative.',
          exampleVi: 'Giới phê bình cho rằng hình ảnh tổng hợp thiếu chọn lọc mang cảm giác lặp lại và phái sinh.',
        },
        {
          en: 'remuneration',
          ipa: '/rɪˌmjuː.nəˈreɪ.ʃən/',
          vi: 'thù lao, khoản đền bù tài chính xứng đáng',
          example: 'Licensing collectives are negotiating fair remuneration for artists whose archives train commercial models.',
          exampleVi: 'Các tổ chức cấp phép đang đàm phán mức thù lao công bằng cho nghệ sĩ có tác phẩm dùng huấn luyện mô hình thương mại.',
        },
        {
          en: 'disclose',
          ipa: '/dɪˈskloʊz/',
          vi: 'công khai, minh bạch thông tin',
          example: 'Newsrooms should disclose whenever synthetic visuals accompany investigative reporting.',
          exampleVi: 'Các tòa soạn nên công khai minh bạch bất cứ khi nào hình ảnh tổng hợp đi kèm phóng sự điều tra.',
        },
      ],
      patterns: [
        {
          en: 'Without verifiable [provenance] and fair [remuneration], creative ecosystems risk flooding with [derivative] outputs.',
          vi: 'Nếu thiếu [nguồn gốc] có thể kiểm chứng và [thù lao] công bằng, hệ sinh thái sáng tạo có nguy cơ tràn ngập sản phẩm [phái sinh].',
        },
      ],
      pronunciation: [
        {
          sound: 'provenance /ˈprɑː.və.nəns/ · remuneration /rɪˌmjuː.nəˈreɪ.ʃən/',
          ipa: '/ˈprɑː.və.nəns · rɪˌmjuː.nəˈreɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm đầu PRAH trong "provenance" và cẩn thận cụm /mjuː.nə/ trong "remuneration" (ri-MYOO-nuh-RAY-shuhn).',
            en: 'Stress the first syllable in "provenance" and pronounce the /mjuː/ clearly in "remuneration".',
          },
          example: 'provenance · remuneration · derivative',
        },
      ],
      audioLines: [
        'Creative industries sit at the crossroads of generative innovation and copyright reform.',
        'Writers and illustrators contend that training commercial systems on unlicensed archives undermines fair remuneration.',
        'At the same time, regulators are pushing platforms to disclose synthetic media and preserve content provenance.',
        'Sustainable AI ecosystems will likely pair opt-in licensing with unmistakable human originality.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử nêu quan điểm cá nhân về việc công khai nội dung do AI tạo.',
          en: 'Listen to the 4 lines and state your own stance on disclosing AI-assisted media.',
        },
      ],
      voicePromptEn: 'Platforms should disclose synthetic media and ensure clear data provenance alongside fair creator remuneration.',
      voicePromptVi: 'Các nền tảng nên công khai truyền thông tổng hợp và bảo đảm nguồn gốc dữ liệu rõ ràng cùng thù lao công bằng cho người sáng tạo.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói tổng hợp 1 phút về Khả năng thích ứng nghề nghiệp thời AI!',
        en: 'Day 5: 1-minute synthesis talk on Career Resilience in the AI Era!',
      },
    },
    {
      dayNumber: 5,
      slug: 'career-resilience-synthesis-talk',
      title: {
        vi: 'Tổng hợp C1: Thích ứng nghề nghiệp & Lãnh đạo thời AI',
        en: 'C1 Synthesis: Career Resilience & AI Leadership',
      },
      subtitle: {
        vi: 'resilience, domain expertise, accountability, discernment',
        en: 'Deliver a structured 1-minute executive perspective',
      },
      goal: {
        vi: 'Kết nối toàn bộ ý tưởng từ Ngày 1–4 thành bài nói C1 mạch lạc về cách phát triển sự nghiệp bền vững cùng AI.',
        en: 'Synthesize Days 1–4 into a cohesive 1-minute C1 talk on building career resilience alongside AI.',
      },
      intro: {
        vi: 'Hôm nay là ngày tổng hợp tuần 317. Bạn sẽ dùng các từ nối mang tính chiến lược để trình bày quan điểm toàn diện: tốc độ của AI không thay thế được trách nhiệm giải trình và chiều sâu chuyên môn.',
        en: 'Today you pull Week 317 together into a cohesive 1-minute executive perspective showing why speed never replaces accountability or domain mastery.',
      },
      vocab: [
        {
          en: 'discernment',
          ipa: '/dɪˈsɝːn.mənt/',
          vi: 'khả năng phân định tinh tế, con mắt đánh giá sắc bén',
          example: 'When everyone can generate ten drafts in seconds, editorial discernment becomes the true differentiator.',
          exampleVi: 'Khi ai cũng tạo được mười bản nháp trong vài giây, khả năng phân định tinh tế trở thành yếu tố tạo khác biệt thực sự.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình, chịu trách nhiệm cuối cùng',
          example: 'Algorithms can recommend options, yet legal accountability always rests with human leaders.',
          exampleVi: 'Thuật toán có thể đề xuất phương án, nhưng trách nhiệm giải trình pháp lý luôn thuộc về nhà lãnh đạo con người.',
        },
        {
          en: 'domain expertise',
          ipa: '/doʊˈmeɪn ˌek.spɝːˈtiːz/',
          vi: 'chuyên môn sâu theo lĩnh vực cụ thể',
          example: 'Prompting techniques fade quickly, whereas deep domain expertise compounds over decades.',
          exampleVi: 'Mẹo viết câu lệnh lỗi thời rất nhanh, trong khi chuyên môn sâu theo lĩnh vực tích lũy giá trị qua nhiều thập kỷ.',
        },
        {
          en: 'indispensable',
          ipa: '/ˌɪn.dɪˈspen.sə.bəl/',
          vi: 'không thể thiếu, cốt yếu',
          example: 'Professionals who pair empathy with analytical rigor remain indispensable.',
          exampleVi: 'Những chuyên gia kết hợp sự thấu cảm với tư duy phân tích chặt chẽ vẫn luôn không thể thay thế.',
        },
      ],
      patterns: [
        {
          en: 'While models accelerate execution, [discernment], [domain expertise], and [accountability] keep human professionals [indispensable].',
          vi: 'Dù mô hình tăng tốc khâu thực thi, chính [khả năng phân định], [chuyên môn sâu] và [trách nhiệm giải trình] khiến chuyên gia con người [không thể thiếu].',
        },
      ],
      pronunciation: [
        {
          sound: 'discernment /dɪˈsɝːn.mənt/ · indispensable /ˌɪn.dɪˈspen.sə.bəl/',
          ipa: '/dɪˈsɝːn.mənt · ˌɪn.dɪˈspen.sə.bəl/',
          tip: {
            vi: 'Đọc rõ âm /sɝːn/ trong "discernment" và nhấn âm 3 PEN trong "indispensable".',
            en: 'Articulate /sɝːn/ cleanly in "discernment" and place main stress on PEN in "indispensable".',
          },
          example: 'discernment · accountability · indispensable',
        },
      ],
      audioLines: [
        'The future of work is less a battle between humans and machines than a test of institutional design.',
        'Organizations that chase short-term headcount cuts without upskilling soon collide with hallucination risks and workflow bottlenecks.',
        'By contrast, resilient professionals cultivate deep domain expertise, ethical provenance habits, and sharp editorial discernment.',
        'Ultimately, software generates possibilities, while human accountability decides what deserves to ship.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài mẫu và tự trình bày lại bài nói 1 phút chỉ nhìn 4 từ khóa chính.',
          en: 'Shadow the model, then deliver a 1-minute synthesis using only 4 cue words.',
        },
      ],
      voicePromptEn: 'Software generates possibilities at scale, yet domain expertise, discernment, and human accountability remain indispensable.',
      voicePromptVi: 'Phần mềm tạo ra vô số phương án ở quy mô lớn, nhưng chuyên môn sâu, khả năng phân định và trách nhiệm giải trình của con người vẫn không thể thiếu.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — phản xạ câu hỏi hóc búa về AI tại nơi làm việc!',
        en: 'Day 6: 8-second Speed Drill on GenAI workplace dilemmas!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week317-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Chiến lược AI & Tương lai việc làm',
        en: 'Speed Drill: GenAI Strategy & Workforce Shifts',
      },
      subtitle: {
        vi: 'Trả lời dứt khoát, giàu thuật ngữ trong 8 giây',
        en: 'Deliver sharp C1 responses within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ tức thì trước các câu hỏi từ ban lãnh đạo về rủi ro ảo giác AI, đào tạo nhân sự và bản quyền.',
        en: 'Respond crisply within 8 seconds to executive questions on hallucinations, upskilling, and provenance.',
      },
      intro: {
        vi: 'Vào bài Speed Drill tuần 317! Hãy giữ nhịp nói tự tin, không ngập ngừng "ờ, à" và lồng ghép chính xác ít nhất 2 từ khóa C1 trong mỗi câu trả lời.',
        en: 'Time for Week 317 Speed Drill! Stay composed, avoid filler pauses, and anchor each 8-second answer in two C1 terms.',
      },
      vocab: [
        {
          en: 'guardrail',
          ipa: '/ˈɡɑːrd.reɪl/',
          vi: 'rào chắn an toàn, giới hạn kiểm soát',
          example: 'Operational guardrails let teams experiment safely without exposing client data.',
          exampleVi: 'Các rào chắn vận hành cho phép đội ngũ thử nghiệm an toàn mà không làm lộ dữ liệu khách hàng.',
        },
        {
          en: 'productivity paradox',
          ipa: '/ˌprɑː.dəkˈtɪv.ə.t̬i ˈpær.ə.dɑːks/',
          vi: 'nghịch lý năng suất (dùng nhiều công cụ mới nhưng kết quả chung chưa tăng)',
          example: 'We avoid the productivity paradox by redesigning approval steps alongside AI adoption.',
          exampleVi: 'Chúng tôi tránh nghịch lý năng suất bằng cách tái thiết kế các bước phê duyệt song song với ứng dụng AI.',
        },
        {
          en: 'audit trail',
          ipa: '/ˈɔː.dɪt treɪl/',
          vi: 'dấu vết kiểm toán / nhật ký truy xuất',
          example: 'Every automated recommendation needs a verifiable audit trail.',
          exampleVi: 'Mọi đề xuất tự động đều cần có nhật ký truy xuất kiểm chứng được.',
        },
        {
          en: 'redeploy',
          ipa: '/ˌriː.dɪˈplɔɪ/',
          vi: 'tái bố trí, điều chuyển sang vai trò giá trị hơn',
          example: 'Instead of laying off coordinators, we redeploy them into client advisory roles.',
          exampleVi: 'Thay vì sa thải điều phối viên, chúng tôi tái bố trí họ sang vai trò tư vấn khách hàng.',
        },
      ],
      patterns: [
        {
          en: 'Without clear [guardrails] and an [audit trail], AI adoption merely triggers a [productivity paradox].',
          vi: 'Nếu thiếu [rào chắn an toàn] và [nhật ký truy xuất], việc áp dụng AI chỉ dẫn tới [nghịch lý năng suất].',
        },
      ],
      pronunciation: [
        {
          sound: 'paradox /ˈpær.ə.dɑːks/ · guardrail /ˈɡɑːrd.reɪl/',
          ipa: '/ˈpær.ə.dɑːks · ˈɡɑːrd.reɪl/',
          tip: {
            vi: 'Mở rộng nguyên âm /æ/ ở âm đầu PAR-uh-doks và bật rõ âm /l/ cuối trong "guardrail".',
            en: 'Open the /æ/ vowel in PAR-uh-doks and finish cleanly on the dark /l/ in "guardrail".',
          },
          example: 'productivity paradox · guardrail · audit trail',
        },
      ],
      audioLines: [
        'When executives ask whether AI replaces teams, pivot straight to augmentation and accountability.',
        'When asked why output hasn’t surged, point to downstream bottlenecks and the productivity paradox.',
        'When challenged on accuracy, emphasize human-in-the-loop verification and primary-source corroboration.',
        'Concise, structured answers signal executive readiness at C1 level.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành cả 3 tình huống Speed Drill trong giới hạn 8 giây mỗi câu.',
          en: 'Complete all 3 Speed Drill prompts within the 8-second window.',
        },
      ],
      voicePromptEn: 'To avoid the productivity paradox, we pair workflow redesign with human-in-the-loop guardrails and workforce upskilling.',
      voicePromptVi: 'Để tránh nghịch lý năng suất, chúng tôi kết hợp tái thiết kế quy trình với rào chắn có con người giám sát và nâng cao kỹ năng nhân sự.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp chiến lược AI cùng Phó Chủ tịch Sản phẩm Elena!',
        en: 'Day 7: Role-play an AI strategy briefing with VP of Product Elena!',
      },
      speedDrill: [
        {
          id: 'w317-sd1',
          promptEn: 'Our board wants to slash junior headcount by 30% because AI writes fast. How do you push back constructively?',
          promptVi: 'Hội đồng quản trị muốn cắt 30% nhân sự trẻ vì AI viết nhanh. Bạn phản biện mang tính xây dựng thế nào?',
          sampleAnswerEn: 'Speed isn’t accuracy—without upskilling juniors for human-in-the-loop verification, hallucinations and cognitive offloading will erode quality.',
          sampleAnswerVi: 'Nhanh không đồng nghĩa với chính xác—nếu không đào tạo nhân sự trẻ giám sát vòng lặp, ảo giác AI và sự ỷ lại tư duy sẽ làm sụt giảm chất lượng.',
          targetSeconds: 8,
        },
        {
          id: 'w317-sd2',
          promptEn: 'Employees use AI daily, yet quarterly delivery hasn’t improved. What is happening?',
          promptVi: 'Nhân viên dùng AI mỗi ngày nhưng tiến độ quý không cải thiện. Chuyện gì đang xảy ra?',
          sampleAnswerEn: 'That’s the productivity paradox—faster drafting merely shifted our bottleneck to cross-functional review and compliance sign-off.',
          sampleAnswerVi: 'Đó là nghịch lý năng suất—viết nháp nhanh hơn chỉ đẩy nút thắt sang khâu rà soát liên chức năng và phê duyệt tuân thủ.',
          targetSeconds: 8,
        },
        {
          id: 'w317-sd3',
          promptEn: 'How should our marketing team handle AI-generated campaign artwork responsibly?',
          promptVi: 'Đội ngũ marketing nên xử lý hình ảnh chiến dịch do AI tạo như thế nào cho có trách nhiệm?',
          sampleAnswerEn: 'Require verifiable dataset provenance, disclose synthetic media transparently, and ensure fair remuneration through licensed partners.',
          sampleAnswerVi: 'Yêu cầu nguồn gốc dữ liệu kiểm chứng được, công khai minh bạch truyền thông tổng hợp và bảo đảm thù lao công bằng qua đối tác cấp phép.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week317-roleplay',
      title: {
        vi: 'Nhập vai: Họp chiến lược AI cùng Phó Chủ tịch Sản phẩm',
        en: 'Role-Play: Boardroom AI Strategy Briefing',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng VP Elena về triển khai GenAI bền vững',
        en: '6-turn strategic briefing with VP Elena on sustainable GenAI rollout',
      },
      goal: {
        vi: 'Bảo vệ lộ trình triển khai AI lấy con người làm trung tâm, dung hòa tốc độ, chất lượng và đạo đức bản quyền.',
        en: 'Defend a human-centered AI rollout balancing speed, verification rigor, and IP governance.',
      },
      intro: {
        vi: 'Bạn là Trưởng nhóm Chuyển đổi Số họp với Elena (Phó Chủ tịch Sản phẩm). Elena đang chịu áp lực phải cắt giảm chi phí nhanh nhờ AI. Hãy thuyết phục cô ấy bằng lập luận C1 chặt chẽ.',
        en: 'As Head of Digital Transformation, you meet VP of Product Elena, who faces pressure to cut costs rapidly via AI. Persuade her with balanced C1 reasoning.',
      },
      vocab: [
        {
          en: 'pilot program',
          ipa: '/ˈpaɪ.lət ˈproʊ.ɡræm/',
          vi: 'chương trình thí điểm quy mô kiểm soát',
          example: 'A scoped pilot program exposes workflow friction before enterprise-wide rollout.',
          exampleVi: 'Một chương trình thí điểm có phạm vi rõ ràng giúp bộc lộ ma sát quy trình trước khi triển khai toàn công ty.',
        },
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi giữa hai mục tiêu cạnh tranh',
          example: 'Every automation roadmap involves a trade-off between speed and verification depth.',
          exampleVi: 'Mọi lộ trình tự động hóa đều có sự đánh đổi giữa tốc độ và chiều sâu kiểm chứng.',
        },
        {
          en: 'institutionalize',
          ipa: '/ˌɪn.stəˈtuː.ʃən.əl.aɪz/',
          vi: 'thể chế hóa, đưa vào quy chuẩn vận hành chính thức',
          example: 'We need to institutionalize editorial review rather than relying on informal habits.',
          exampleVi: 'Chúng ta cần thể chế hóa khâu rà soát biên tập thay vì dựa vào thói quen tự phát.',
        },
        {
          en: 'ROI (return on investment)',
          ipa: '/ˌɑːr.oʊˈaɪ/',
          vi: 'tỷ suất hoàn vốn / hiệu quả đầu tư',
          example: 'Sustainable AI ROI comes from redeploying saved hours into higher-value client work.',
          exampleVi: 'Hiệu quả đầu tư AI bền vững đến từ việc tái bố trí thời gian tiết kiệm được sang công việc khách hàng giá trị cao hơn.',
        },
      ],
      patterns: [
        {
          en: 'I share your focus on [ROI], which is precisely why our [pilot program] prioritizes [augmentation] over premature cuts.',
          vi: 'Tôi chia sẻ mối quan tâm của chị về [hiệu quả đầu tư], và đó chính là lý do [chương trình thí điểm] ưu tiên [tăng cường năng lực] thay vì cắt giảm vội vàng.',
        },
      ],
      pronunciation: [
        {
          sound: 'institutionalize /ˌɪn.stəˈtuː.ʃən.əl.aɪz/ · trade-off /ˈtreɪd.ɔːf/',
          ipa: '/ˌɪn.stəˈtuː.ʃən.əl.aɪz · ˈtreɪd.ɔːf/',
          tip: {
            vi: 'Ngắt nhịp nhẹ ở giữa "institutionalize": in-stuh-TOO-shuh-nuh-lize, giữ nhấn chính ở âm TOO.',
            en: 'Keep primary stress on TOO in "institutionalize": in-stuh-TOO-shuh-nuh-lize.',
          },
          example: 'institutionalize · pilot program · trade-off',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Elena', text: 'The board expects a twenty percent cost reduction this year from generative AI—why not automate drafting teams outright?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Chasing wholesale displacement risks a classic productivity paradox if review bottlenecks and hallucinations stall delivery.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'So what does a practical augmentation roadmap look like in Q3?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'We launch a cross-functional pilot program with human-in-the-loop verification and clear provenance guardrails.' },
        { speaker: 'A', speakerLabel: 'Elena', text: 'And how do we protect junior talent from losing foundational skills to cognitive offloading?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Through structured upskilling—training them to corroborate outputs and redeploying saved time toward client strategy.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại với Elena và tự đánh giá khả năng bảo vệ luận điểm C1.',
          en: 'Complete all 6 turns with Elena and self-assess your C1 strategic persuasion.',
        },
      ],
      voicePromptEn: 'Our pilot program pairs human-in-the-loop guardrails with upskilling so teams unlock real ROI without compromising accountability.',
      voicePromptVi: 'Chương trình thí điểm của chúng ta kết hợp rào chắn có con người giám sát với đào tạo nâng cao kỹ năng để đạt hiệu quả đầu tư thật sự mà không đánh mất trách nhiệm giải trình.',
      nextDayTeaser: {
        vi: 'Tuần 318: Đạo đức công nghệ, Quyền riêng tư & Kiểm soát dữ liệu!',
        en: 'Week 318: Tech Ethics, Privacy & Data Governance!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp chiến lược với Phó Chủ tịch Sản phẩm Elena về lộ trình triển khai AI tạo sinh bền vững.',
          en: 'Executive strategy briefing with VP of Product Elena on sustainable generative AI rollout.',
        },
        partnerName: 'Elena',
        learnerRole: 'Trưởng nhóm Chuyển đổi Số (Head of Digital Transformation)',
        lines: [
          {
            speaker: 'partner',
            en: 'Thanks for joining. The board wants a rapid headcount trim now that generative models draft proposals in seconds. Should we start automating full roles?',
            vi: 'Cảm ơn bạn đã tham gia. Hội đồng muốn cắt giảm nhân sự nhanh vì mô hình tạo sinh viết đề xuất chỉ trong vài giây. Mình có nên bắt đầu tự động hóa toàn bộ vai trò không?',
          },
          {
            speaker: 'learner',
            en: 'I share your focus on ROI, yet wholesale displacement backfires if hallucinations and downstream bottlenecks stall final delivery. Augmentation is far more reliable.',
            vi: 'Tôi chia sẻ mục tiêu hiệu quả đầu tư của chị, nhưng thay thế hàng loạt sẽ phản tác dụng nếu ảo giác AI và nút thắt khâu sau làm ách tắc đầu ra. Tăng cường năng lực đáng tin cậy hơn nhiều.',
            hint: {
              vi: 'Dùng "ROI", "displacement", "hallucinations", "augmentation".',
              en: 'Include "ROI", "displacement", "hallucinations", and "augmentation".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair point—our legal lead already flagged a plausible-sounding citation that turned out to be fabricated. How do we institutionalize quality checks?',
            vi: 'Có lý đấy—trưởng bộ phận pháp chế vừa phát hiện một trích dẫn nghe rất hợp lý nhưng hóa ra bịa đặt. Làm sao thể chế hóa khâu kiểm tra chất lượng?',
          },
          {
            speaker: 'learner',
            en: 'We should launch a cross-functional pilot program with mandatory human-in-the-loop sign-off, requiring analysts to corroborate claims against primary sources.',
            vi: 'Ta nên chạy thí điểm liên chức năng với quy trình phê duyệt có con người giám sát bắt buộc, yêu cầu chuyên viên đối chiếu luận điểm với nguồn gốc.',
            hint: {
              vi: 'Dùng "cross-functional", "pilot program", "human-in-the-loop", "corroborate".',
              en: 'Use "cross-functional", "pilot program", "human-in-the-loop", and "corroborate".',
            },
          },
          {
            speaker: 'partner',
            en: 'Makes sense. One last concern: won’t our junior staff rely too heavily on AI and stop developing judgment—plus, what about client IP?',
            vi: 'Hợp lý. Còn một lo ngại cuối: liệu nhân sự trẻ có ỷ lại quá mức vào AI và ngừng phát triển năng lực phán đoán—cộng thêm vấn đề bản quyền khách hàng nữa?',
          },
          {
            speaker: 'learner',
            en: 'We counter cognitive offloading through deliberate upskilling in editorial discernment, while enforcing strict data provenance and transparent disclosure across client assets.',
            vi: 'Ta ngăn ỷ lại tư duy bằng đào tạo nâng cao khả năng phân định tinh tế, đồng thời siết chặt truy xuất nguồn gốc dữ liệu và công khai minh bạch trên tài sản khách hàng.',
            hint: {
              vi: 'Dùng "cognitive offloading", "upskilling", "discernment", "provenance".',
              en: 'Combine "cognitive offloading", "upskilling", "discernment", and "provenance".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w317-c1',
          label: { vi: 'Lập luận chiến lược & từ vựng C1', en: 'C1 Strategic Lexis & Framing' },
          description: { vi: 'Dùng chính xác "augmentation", "hallucinations", "cognitive offloading", "provenance".', en: 'Deployed target C1 vocabulary naturally to frame trade-offs.' },
          maxPoints: 5,
        },
        {
          id: 'w317-c2',
          label: { vi: 'Phản biện khéo léo & giải pháp cụ thể', en: 'Constructive Pushback & Solutions' },
          description: { vi: 'Phản hồi đề xuất cắt giảm nhân sự bằng lộ trình thí điểm và đào tạo thực tế.', en: 'Countered premature cuts with concrete pilot and oversight mechanisms.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_318 = buildWeekLessons({
  weekNumber: 318,
  level: 'Level B2→C1',
  weekTitleVi: 'Đạo đức công nghệ, Quyền riêng tư & Kiểm soát dữ liệu',
  weekTitleEn: 'Tech Ethics, Privacy & Data Governance',
  days: [
    {
      dayNumber: 1,
      slug: 'algorithmic-bias-fairness-audits',
      title: {
        vi: 'Thiên kiến thuật toán & Kiểm toán công bằng số',
        en: 'Algorithmic Bias & Fairness Audits',
      },
      subtitle: {
        vi: 'algorithmic bias, opacity, disparate impact, proxy variable',
        en: 'Diagnose hidden inequity inside automated scoring systems',
      },
      goal: {
        vi: 'Giải thích cách dữ liệu lịch sử mang tính thiên lệch có thể tái sản xuất bất công thông qua thuật toán hộp đen.',
        en: 'Explain how biased historical data reproduces inequity inside opaque algorithmic systems.',
      },
      intro: {
        vi: 'Thuật toán thường được ca ngợi là "khách quan", nhưng nếu dữ liệu huấn luyện phản ánh bất bình đẳng quá khứ, hệ thống sẽ tự động hóa chính định kiến đó. Hôm nay bạn học từ vựng C1 để phân tích vấn đề này.',
        en: 'Algorithms are often pitched as objective, yet biased historical datasets merely automate past inequities. Today you master C1 terminology for diagnosing algorithmic bias.',
      },
      vocab: [
        {
          en: 'algorithmic bias',
          ipa: '/ˌæl.ɡəˈrɪð.mɪk ˈbaɪ.əs/',
          vi: 'thiên kiến thuật toán (sai lệch hệ thống gây bất công cho một nhóm)',
          example: 'Independent researchers uncovered algorithmic bias in the automated mortgage screening tool.',
          exampleVi: 'Các nhà nghiên cứu độc lập phát hiện thiên kiến thuật toán trong công cụ sàng lọc thế chấp tự động.',
        },
        {
          en: 'opacity',
          ipa: '/oʊˈpæs.ə.t̬i/',
          vi: 'tính mờ đục, thiếu minh bạch (khó giải thích cách hoạt động)',
          example: 'Proprietary opacity makes it difficult for rejected applicants to challenge automated scores.',
          exampleVi: 'Tính thiếu minh bạch độc quyền khiến người bị từ chối khó khiếu nại điểm số tự động.',
        },
        {
          en: 'disparate impact',
          ipa: '/ˈdɪs.pɚ.ət ˈɪm.pækt/',
          vi: 'tác động chênh lệch bất lợi (dù quy tắc bề ngoài có vẻ trung lập)',
          example: 'Even without explicit demographic fields, hiring models can still create disparate impact.',
          exampleVi: 'Ngay cả khi bỏ trường nhân khẩu học, mô hình tuyển dụng vẫn có thể gây tác động bất lợi chênh lệch.',
        },
        {
          en: 'proxy variable',
          ipa: '/ˈprɑːk.si ˈver.i.ə.bəl/',
          vi: 'biến đại diện (yếu tố gián tiếp thay thế cho đặc điểm nhạy cảm như mã bưu chính)',
          example: 'Postal codes frequently act as a proxy variable for socioeconomic background.',
          exampleVi: 'Mã bưu chính thường đóng vai trò biến đại diện cho nền tảng kinh tế xã hội.',
        },
      ],
      patterns: [
        {
          en: 'Simply removing protected attributes rarely eliminates [algorithmic bias] when [proxy variables] perpetuate [disparate impact].',
          vi: 'Chỉ xóa bỏ thuộc tính nhạy cảm hiếm khi triệt tiêu [thiên kiến thuật toán] khi các [biến đại diện] vẫn duy trì [tác động bất lợi chênh lệch].',
        },
      ],
      pronunciation: [
        {
          sound: 'opacity /oʊˈpæs.ə.t̬i/ · disparate /ˈdɪs.pɚ.ət/',
          ipa: '/oʊˈpæs.ə.t̬i · ˈdɪs.pɚ.ət/',
          tip: {
            vi: 'Nhấn âm 2 PAS trong "opacity" (oh-PAS-uh-tee) và nhấn âm đầu DIS trong "disparate" (DIS-per-uht, không đọc thành separate).',
            en: 'Stress PAS in "opacity" and keep "disparate" stressed on the first syllable: DIS-per-uht.',
          },
          example: 'opacity · disparate impact · proxy variable',
        },
      ],
      audioLines: [
        'Automated decision systems do not operate in a social vacuum; they inherit patterns from historical records.',
        'Simply stripping gender or ethnicity fields does not guarantee neutrality if postal codes act as proxy variables.',
        'Worse still, commercial opacity prevents affected citizens from understanding why a loan or interview was denied.',
        'Regular third-party fairness audits are essential to detect disparate impact before deployment.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích và giải thích lại vai trò của "proxy variable" bằng ngôn từ của bạn.',
          en: 'Listen to the 4 lines and explain in your own words how a proxy variable creates bias.',
        },
      ],
      voicePromptEn: 'Removing sensitive labels fails when proxy variables still drive disparate impact behind proprietary opacity.',
      voicePromptVi: 'Việc xóa nhãn nhạy cảm sẽ thất bại khi các biến đại diện vẫn tạo ra tác động bất lợi chênh lệch sau lớp vỏ thiếu minh bạch.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hiểu về "Dark Patterns" và sự đồng thuận thực chất (Informed Consent)!',
        en: 'Day 2: Listening lab on dark patterns and meaningful informed consent!',
      },
    },
    {
      dayNumber: 2,
      slug: 'dark-patterns-informed-consent',
      title: {
        vi: 'Bẫy giao diện (Dark Patterns) & Sự đồng thuận thực chất',
        en: 'Dark Patterns & Meaningful Informed Consent',
      },
      subtitle: {
        vi: 'dark pattern, informed consent, coercion, data minimization',
        en: 'Distinguish genuine user agency from manipulative UX',
      },
      goal: {
        vi: 'Nghe phân tích và chỉ trích các thiết kế giao diện thao túng quyền riêng tư người dùng để thay thế bằng cơ chế tối thiểu hóa dữ liệu.',
        en: 'Analyze manipulative consent interfaces and advocate for genuine data minimization.',
      },
      intro: {
        vi: 'Nút "Accept All" luôn sáng rực, còn nút từ chối lại bị giấu qua bốn màn hình rắc rối—đó chính là dark patterns. Hôm nay bạn luyện nghe bài bình luận về đạo đức thiết kế và làm quiz 3 câu.',
        en: 'A glowing "Accept All" button paired with a buried opt-out path is a textbook dark pattern. Today you dissect consent design and take a 3-item listening quiz.',
      },
      vocab: [
        {
          en: 'dark pattern',
          ipa: '/dɑːrk ˈpæt̬.ɚn/',
          vi: 'bẫy giao diện (thiết kế UX cố ý đánh lừa hoặc gây khó để ép người dùng đồng ý)',
          example: 'Asymmetric cookie banners are a classic dark pattern that erodes user trust.',
          exampleVi: 'Biểu ngữ cookie thiết kế bất đối xứng là bẫy giao diện điển hình làm xói mòn niềm tin người dùng.',
        },
        {
          en: 'informed consent',
          ipa: '/ɪnˈfɔːrmd kənˈsent/',
          vi: 'sự đồng thuận có hiểu biết đầy đủ',
          example: 'Forty-page legal jargon undermines genuine informed consent.',
          exampleVi: 'Văn bản pháp lý dài bốn mươi trang đầy biệt ngữ làm mất đi ý nghĩa của sự đồng thuận có hiểu biết.',
        },
        {
          en: 'data minimization',
          ipa: '/ˈdeɪ.t̬ə ˌmɪn.ə.məˈzeɪ.ʃən/',
          vi: 'nguyên tắc tối thiểu hóa thu thập dữ liệu (chỉ thu thập phần thực sự cần)',
          example: 'Privacy-first teams enforce data minimization from the earliest database schema.',
          exampleVi: 'Các nhóm ưu tiên quyền riêng tư áp dụng nguyên tắc tối thiểu hóa dữ liệu ngay từ cấu trúc cơ sở dữ liệu đầu tiên.',
        },
        {
          en: 'coercive',
          ipa: '/koʊˈɝː.sɪv/',
          vi: 'mang tính ép buộc, dồn vào thế phải chấp nhận',
          example: 'Locking core offline features behind mandatory tracking feels coercive.',
          exampleVi: 'Khóa các tính năng ngoại tuyến cơ bản trừ khi chấp nhận theo dõi mang tính ép buộc.',
        },
      ],
      patterns: [
        {
          en: 'Rather than relying on [coercive] [dark patterns], ethical products embed [data minimization] and plain-language [informed consent].',
          vi: 'Thay vì dựa vào [bẫy giao diện] mang tính [ép buộc], sản phẩm có đạo đức tích hợp [tối thiểu hóa dữ liệu] và [đồng thuận minh bạch] bằng ngôn ngữ dễ hiểu.',
        },
      ],
      pronunciation: [
        {
          sound: 'coercive /koʊˈɝː.sɪv/ · minimization /ˌmɪn.ə.məˈzeɪ.ʃən/',
          ipa: '/koʊˈɝː.sɪv · ˌmɪn.ə.məˈzeɪ.ʃən/',
          tip: {
            vi: 'Đọc rõ 3 âm tiết trong "coercive": koh-UR-siv, nhấn âm giữa UR.',
            en: 'Pronounce "coercive" with three syllables and stress on UR: koh-UR-siv.',
          },
          example: 'coercive · dark pattern · data minimization',
        },
      ],
      audioLines: [
        'Many digital platforms equate legal compliance with burying unreadable clauses behind a bright "Accept All" button.',
        'Regulators increasingly penalize these dark patterns as manipulative design rather than genuine informed consent.',
        'When rejecting tracking takes five clicks while accepting takes one, user choice becomes subtly coercive.',
        'True respect for privacy begins with data minimization—collecting only what is strictly required for the service.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn phân tích và hoàn thành 3 câu hỏi trắc nghiệm về thiết kế quyền riêng tư.',
          en: 'Listen carefully and complete the 3 listening quiz items on ethical consent design.',
        },
      ],
      voicePromptEn: 'Ethical platforms replace coercive dark patterns with clear informed consent and strict data minimization.',
      voicePromptVi: 'Các nền tảng có đạo đức thay thế bẫy giao diện ép buộc bằng sự đồng thuận minh bạch và nguyên tắc tối thiểu hóa dữ liệu nghiêm ngặt.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chủ quyền dữ liệu, lưu trữ xuyên biên giới & ẩn danh hóa!',
        en: 'Day 3: Data sovereignty, cross-border governance & anonymization!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn nhận định về quyền riêng tư thiết kế và chọn đáp án đúng.',
          en: 'Listen to each statement on consent design and select the correct answer.',
        },
        items: [
          {
            id: 'w318-d2-q1',
            audioText: 'Regulators increasingly penalize asymmetric cookie banners as dark patterns because they manipulate users instead of securing informed consent.',
            question: {
              vi: 'Vì sao cơ quan quản lý xử phạt các biểu ngữ cookie bất đối xứng?',
              en: 'Why are regulators penalizing asymmetric cookie banners?',
            },
            options: [
              'Because they load too slowly on fiber networks',
              'Because they manipulate choice instead of obtaining genuine informed consent',
              'Because they prevent advertisers from paying taxes',
              'Because they require users to create two passwords',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thiết kế bất đối xứng thao túng hành vi người dùng thay vì đạt được sự đồng thuận thực sự có hiểu biết.',
              en: 'Asymmetric layouts steer and manipulate users rather than securing real informed consent.',
            },
          },
          {
            id: 'w318-d2-q2',
            audioText: 'When rejecting tracking takes five hidden clicks while accepting takes one, consent design crosses into coercive territory.',
            question: {
              vi: 'Điều gì khiến giao diện từ chối theo dõi trở nên mang tính ép buộc (coercive)?',
              en: 'What makes a tracking opt-out flow coercive?',
            },
            options: [
              'Making rejection markedly harder and slower than acceptance',
              'Translating privacy terms into plain everyday language',
              'Letting users choose granular permissions on one screen',
              'Deleting analytics logs automatically after thirty days',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Bắt người dùng bấm 5 bước ẩn để từ chối trong khi đồng ý chỉ mất 1 cú nhấp tạo sự bất cân xứng ép buộc.',
              en: 'Requiring five hidden steps to opt out versus one click to accept creates coercive friction.',
            },
          },
          {
            id: 'w318-d2-q3',
            audioText: 'True privacy engineering rests on data minimization, collecting only the fields strictly necessary to deliver the promised function.',
            question: {
              vi: 'Nguyên tắc cốt lõi của "data minimization" là gì?',
              en: 'What does data minimization require in practice?',
            },
            options: [
              'Compressing user databases into smaller ZIP archives',
              'Selling anonymized logs exclusively to research labs',
              'Collecting only the data strictly needed for the core service',
              'Storing every user interaction indefinitely for future AI training',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Tối thiểu hóa dữ liệu nghĩa là chỉ thu thập đúng những trường thông tin thực sự cần thiết cho dịch vụ.',
              en: 'Data minimization means gathering solely the information strictly required for the service.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'data-sovereignty-anonymization-risk',
      title: {
        vi: 'Chủ quyền dữ liệu, Luồng dữ liệu xuyên biên giới & Ẩn danh hóa',
        en: 'Data Sovereignty, Cross-Border Flows & Anonymization',
      },
      subtitle: {
        vi: 'data sovereignty, jurisdiction, anonymization, re-identification',
        en: 'Navigate global compliance and technical privacy limits',
      },
      goal: {
        vi: 'Trình bày thách thức quản trị dữ liệu giữa các khu vực pháp lý và lý do dữ liệu "ẩn danh" vẫn có thể bị tái định danh.',
        en: 'Articulate cross-jurisdictional governance challenges and why "anonymized" data remains vulnerable to re-identification.',
      },
      intro: {
        vi: 'Dữ liệu khách hàng lưu ở máy chủ nước nào sẽ chịu luật của nước đó—đây là bài toán chủ quyền dữ liệu (data sovereignty). Hôm nay bạn luyện nói về tuân thủ toàn cầu và giới hạn kỹ thuật của việc ẩn danh.',
        en: 'Where data resides dictates which legal regime governs it. Today you practice discussing data sovereignty and the technical fragility of naive anonymization.',
      },
      vocab: [
        {
          en: 'data sovereignty',
          ipa: '/ˈdeɪ.t̬ə ˈsɑːv.rən.ti/',
          vi: 'chủ quyền dữ liệu (dữ liệu chịu sự điều chỉnh của luật pháp quốc gia nơi lưu trữ)',
          example: 'European healthcare startups must design cloud architectures around strict data sovereignty rules.',
          exampleVi: 'Các startup y tế châu Âu phải thiết kế hạ tầng đám mây xoay quanh quy định chủ quyền dữ liệu nghiêm ngặt.',
        },
        {
          en: 'jurisdiction',
          ipa: '/ˌdʒʊr.ɪsˈdɪk.ʃən/',
          vi: 'khu vực tài phán, phạm vi thẩm quyền pháp lý',
          example: 'Transferring behavioral logs across jurisdictions triggers rigorous adequacy assessments.',
          exampleVi: 'Việc chuyển nhật ký hành vi qua các khu vực pháp lý khác nhau đòi hỏi đánh giá mức độ tương thích nghiêm ngặt.',
        },
        {
          en: 're-identification',
          ipa: '/ˌriː.aɪˌden.t̬ə.fəˈkeɪ.ʃən/',
          vi: 'tái định danh (khôi phục danh tính thật từ dữ liệu tưởng đã ẩn danh)',
          example: 'Cross-referencing mobility timestamps can lead to rapid re-identification of individuals.',
          exampleVi: 'Đối chiếu chéo dấu thời gian di chuyển có thể dẫn tới tái định danh cá nhân rất nhanh chóng.',
        },
        {
          en: 'stewardship',
          ipa: '/ˈstuː.ɚd.ʃɪp/',
          vi: 'trách nhiệm quản trị, bảo quản có đạo đức tài sản dữ liệu thay mặt người dùng',
          example: 'Responsible data stewardship treats personal records as a temporary trust, not corporate property.',
          exampleVi: 'Quản trị dữ liệu có trách nhiệm coi hồ sơ cá nhân là tài sản được ủy thác tạm thời, không phải sở hữu của công ty.',
        },
      ],
      patterns: [
        {
          en: 'Moving datasets across [jurisdictions] requires balancing [data sovereignty] mandates with robust [stewardship] against [re-identification].',
          vi: 'Chuyển tập dữ liệu qua các [khu vực pháp lý] đòi hỏi cân bằng quy định [chủ quyền dữ liệu] với [trách nhiệm quản trị] vững chắc chống [tái định danh].',
        },
      ],
      pronunciation: [
        {
          sound: 'sovereignty /ˈsɑːv.rən.ti/ · jurisdiction /ˌdʒʊr.ɪsˈdɪk.ʃən/',
          ipa: '/ˈsɑːv.rən.ti · ˌdʒʊr.ɪsˈdɪk.ʃən/',
          tip: {
            vi: 'Từ "sovereignty" thường đọc gọn 3 âm tiết: SAHV-ruhn-tee (lướt âm e ở giữa).',
            en: 'Pronounce "sovereignty" smoothly in three syllables: SAHV-ruhn-tee.',
          },
          example: 'data sovereignty · jurisdiction · stewardship',
        },
      ],
      audioLines: [
        'Global cloud platforms complicate data sovereignty whenever records cross national jurisdictions.',
        'Engineers once assumed stripping names guaranteed privacy, yet linking auxiliary datasets enables easy re-identification.',
        'Consequently, mature governance pairs legal localization controls with mathematical privacy techniques.',
        'At its core, effective data stewardship means treating user records as a borrowed trust.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tóm tắt sự khác nhau giữa "ẩn danh đơn thuần" và bảo vệ chống tái định danh.',
          en: 'Shadow the 4 lines and summarize why stripping names alone fails to stop re-identification.',
        },
      ],
      voicePromptEn: 'Across shifting jurisdictions, strong data stewardship protects data sovereignty and prevents statistical re-identification.',
      voicePromptVi: 'Qua các khu vực pháp lý khác nhau, quản trị dữ liệu có trách nhiệm bảo vệ chủ quyền dữ liệu và ngăn chặn việc tái định danh bằng thống kê.',
      nextDayTeaser: {
        vi: 'Ngày 4: Kinh tế học chú ý, lập hồ sơ hành vi & thiết kế gây nghiện!',
        en: 'Day 4: Surveillance capitalism, profiling & persuasive design ethics!',
      },
    },
    {
      dayNumber: 4,
      slug: 'behavioral-profiling-persuasive-tech',
      title: {
        vi: 'Lập hồ sơ hành vi & Đạo đức thiết kế thuyết phục',
        en: 'Behavioral Profiling & Persuasive Design Ethics',
      },
      subtitle: {
        vi: 'behavioral profiling, monetization, autonomy, algorithmic curation',
        en: 'Critique attention extraction and protect user autonomy',
      },
      goal: {
        vi: 'Phân tích ranh giới giữa cá nhân hóa hữu ích và thao túng hành vi vì mục tiêu doanh thu quảng cáo.',
        en: 'Distinguish helpful personalization from behavioral manipulation driven by ad-tech monetization.',
      },
      intro: {
        vi: 'Khi mô hình kinh doanh dựa vào thời gian giữ chân người dùng, thuật toán đề xuất dễ tối ưu cho sự phẫn nộ hoặc gây nghiện. Hôm nay bạn luyện lập luận về quyền tự chủ cá nhân (user autonomy).',
        en: 'When revenue depends on maximizing screen time, recommendation feeds often optimize for outrage or compulsion. Today you practice arguing for user autonomy.',
      },
      vocab: [
        {
          en: 'behavioral profiling',
          ipa: '/bɪˈheɪ.vjɚ.əl ˈproʊ.faɪ.lɪŋ/',
          vi: 'lập hồ sơ hành vi (suy đoán tâm lý, thói quen từ dấu vết số)',
          example: 'Granular behavioral profiling allows platforms to target users at moments of emotional vulnerability.',
          exampleVi: 'Việc lập hồ sơ hành vi chi tiết cho phép nền tảng nhắm mục tiêu đúng lúc người dùng yếu lòng.',
        },
        {
          en: 'monetization',
          ipa: '/ˌmɑː.nə.təˈzeɪ.ʃən/',
          vi: 'thương mại hóa, khai thác tạo doanh thu',
          example: 'Ad-driven monetization often incentivizes frictionless scrolling over user well-being.',
          exampleVi: 'Mô hình tạo doanh thu dựa vào quảng cáo thường khuyến khích cuộn trang liên tục hơn là sức khỏe người dùng.',
        },
        {
          en: 'autonomy',
          ipa: '/ɔːˈtɑː.nə.mi/',
          vi: 'quyền tự chủ, tự quyết định độc lập',
          example: 'Humane software preserves user autonomy by offering chronological feeds and clear pause cues.',
          exampleVi: 'Phần mềm nhân văn bảo vệ quyền tự chủ của người dùng qua bảng tin theo thời gian và tín hiệu tạm dừng rõ ràng.',
        },
        {
          en: 'asymmetry',
          ipa: '/eɪˈsɪm.ə.tri/',
          vi: 'sự bất đối xứng (về thông tin hoặc quyền lực)',
          example: 'There is a stark information asymmetry between platforms and everyday consumers.',
          exampleVi: 'Tồn tại sự bất đối xứng thông tin rõ rệt giữa các nền tảng và người tiêu dùng hằng ngày.',
        },
      ],
      patterns: [
        {
          en: 'When ad-based [monetization] fuels [behavioral profiling], information [asymmetry] quietly erodes human [autonomy].',
          vi: 'Khi [khai thác doanh thu] từ quảng cáo thúc đẩy [lập hồ sơ hành vi], sự [bất đối xứng] thông tin âm thầm bào mòn [quyền tự chủ] của con người.',
        },
      ],
      pronunciation: [
        {
          sound: 'autonomy /ɔːˈtɑː.nə.mi/ · asymmetry /eɪˈsɪm.ə.tri/',
          ipa: '/ɔːˈtɑː.nə.mi · eɪˈsɪm.ə.tri/',
          tip: {
            vi: 'Nhấn âm 2 TAH trong "autonomy" (aw-TAH-nuh-mee) và âm 2 SIM trong "asymmetry" (ay-SIM-uh-tree).',
            en: 'Stress TAH in "autonomy" and SIM in "asymmetry".',
          },
          example: 'autonomy · asymmetry · monetization',
        },
      ],
      audioLines: [
        'Personalization can save time, yet unchecked behavioral profiling crosses into psychological nudging.',
        'Under attention-based monetization, algorithms learn which triggers keep users scrolling past midnight.',
        'This creates a profound power asymmetry between opaque recommendation engines and individual citizens.',
        'Ethical product teams restore autonomy by making curation transparent and default settings humane.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 thay đổi giao diện cụ thể giúp trả lại quyền tự chủ cho người dùng.',
          en: 'Listen and propose one concrete UX change that restores user autonomy.',
        },
      ],
      voicePromptEn: 'Ethical curation narrows information asymmetry and protects user autonomy from intrusive behavioral profiling.',
      voicePromptVi: 'Sự tuyển chọn nội dung có đạo đức thu hẹp bất đối xứng thông tin và bảo vệ quyền tự chủ trước việc lập hồ sơ hành vi xâm lấn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói tổng hợp về Khung quản trị dữ liệu & Đạo đức công nghệ!',
        en: 'Day 5: 1-minute synthesis on accountable data governance!',
      },
    },
    {
      dayNumber: 5,
      slug: 'tech-ethics-governance-synthesis',
      title: {
        vi: 'Tổng hợp C1: Xây dựng Khung Quản trị Dữ liệu Có trách nhiệm',
        en: 'C1 Synthesis: Building Accountable Data Governance',
      },
      subtitle: {
        vi: 'accountable, privacy-by-design, fiduciary duty, compliance',
        en: 'Present a cohesive governance philosophy in 1 minute',
      },
      goal: {
        vi: 'Tổng hợp lập luận về thiên kiến thuật toán, thiết kế đạo đức và chủ quyền dữ liệu thành tuyên ngôn quản trị C1.',
        en: 'Synthesize bias audits, ethical consent, and sovereignty into a persuasive 1-minute governance pitch.',
      },
      intro: {
        vi: 'Tuân thủ luật pháp chỉ là mức sàn, không phải mức trần của đạo đức công nghệ. Hôm nay bạn kết nối toàn bộ tuần 318 thành bài phát biểu sắc nét về "Privacy-by-Design" và niềm tin dài hạn.',
        en: 'Legal compliance is a floor, not a ceiling. Today you synthesize Week 318 into a persuasive 1-minute argument for privacy-by-design and long-term user trust.',
      },
      vocab: [
        {
          en: 'privacy-by-design',
          ipa: '/ˈpraɪ.və.si baɪ dɪˈzaɪn/',
          vi: 'tích hợp bảo vệ quyền riêng tư ngay từ khâu thiết kế kiến trúc',
          example: 'Embedding privacy-by-design avoids costly retrofits after regulatory probes.',
          exampleVi: 'Tích hợp bảo vệ quyền riêng tư ngay từ thiết kế giúp tránh việc sửa vá tốn kém sau khi bị thanh tra.',
        },
        {
          en: 'compliance',
          ipa: '/kəmˈplaɪ.əns/',
          vi: 'sự tuân thủ quy định pháp lý và tiêu chuẩn',
          example: 'Minimalist checkbox compliance fails when public trust collapses.',
          exampleVi: 'Việc tuân thủ hình thức cho có sẽ thất bại khi niềm tin công chúng sụp đổ.',
        },
        {
          en: 'repercussion',
          ipa: '/ˌriː.pɚˈkʌʃ.ən/',
          vi: 'hệ lụy, hậu quả dây chuyền ngoài ý muốn',
          example: 'Ignoring bias audits carries severe reputational and legal repercussions.',
          exampleVi: 'Phớt lờ kiểm toán thiên kiến kéo theo những hệ lụy nghiêm trọng về uy tín và pháp lý.',
        },
        {
          en: 'trustworthy',
          ipa: '/ˈtrʌstˌwɝː.ði/',
          vi: 'đáng tin cậy, minh bạch bền vững',
          example: 'In crowded markets, trustworthy data governance becomes a durable brand moat.',
          exampleVi: 'Trên thị trường cạnh tranh khốc liệt, quản trị dữ liệu đáng tin cậy trở thành lợi thế thương hiệu bền vững.',
        },
      ],
      patterns: [
        {
          en: 'Treating [privacy-by-design] as a core engineering standard—rather than reactive [compliance]—prevents ethical [repercussions].',
          vi: 'Coi [bảo vệ riêng tư từ khâu thiết kế] là chuẩn kỹ thuật cốt lõi—thay vì [tuân thủ] đối phó—giúp ngăn ngừa [hệ lụy] đạo đức.',
        },
      ],
      pronunciation: [
        {
          sound: 'compliance /kəmˈplaɪ.əns/ · repercussion /ˌriː.pɚˈkʌʃ.ən/',
          ipa: '/kəmˈplaɪ.əns · ˌriː.pɚˈkʌʃ.ən/',
          tip: {
            vi: 'Nhấn âm 2 PLY trong "compliance" và âm 3 KUSH trong "repercussion" (ree-per-KUSH-uhn).',
            en: 'Stress PLY in "compliance" and KUSH in "repercussion".',
          },
          example: 'privacy-by-design · compliance · repercussion',
        },
      ],
      audioLines: [
        'Sustainable technology leadership treats privacy-by-design as an engineering invariant rather than an afterthought.',
        'Waiting for regulatory fines or public backlash invites severe reputational repercussions.',
        'By auditing proxy variables, eliminating dark patterns, and upholding data minimization, organizations earn lasting legitimacy.',
        'Ultimately, trustworthy data stewardship turns ethical compliance into a genuine competitive moat.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm bài tổng hợp 1 phút với giọng điềm tĩnh, dứt khoát như Giám đốc Quyền riêng tư.',
          en: 'Record the 1-minute synthesis with the composed authority of a Chief Privacy Officer.',
        },
      ],
      voicePromptEn: 'Embedding privacy-by-design prevents ethical repercussions and elevates basic compliance into trustworthy data stewardship.',
      voicePromptVi: 'Tích hợp quyền riêng tư ngay từ thiết kế giúp ngăn ngừa hệ lụy đạo đức và nâng tầm tuân thủ cơ bản thành quản trị dữ liệu đáng tin cậy.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây về đạo đức dữ liệu & phản biện thiết kế!',
        en: 'Day 6: 8-second Speed Drill on tech ethics and governance!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week318-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Đạo đức Công nghệ & Bảo vệ Dữ liệu',
        en: 'Speed Drill: Tech Ethics & Data Governance',
      },
      subtitle: {
        vi: 'Giải quyết tình huống nhạy cảm về dữ liệu trong 8 giây',
        en: 'Respond decisively to privacy dilemmas in 8 seconds',
      },
      goal: {
        vi: 'Đưa ra lập trường rõ ràng khi nhóm tăng trưởng đòi thu thập thêm dữ liệu hoặc dùng thiết kế thao túng.',
        en: 'Hold firm ethical boundaries in 8 seconds when growth teams push intrusive tracking.',
      },
      intro: {
        vi: 'Speed Drill tuần 318 kiểm tra khả năng phản biện lịch sự nhưng kiên quyết của bạn trước áp lực doanh thu ngắn hạn.',
        en: 'Week 318 Speed Drill tests your ability to push back politely yet firmly against short-term data extraction.',
      },
      vocab: [
        {
          en: 'opt-in',
          ipa: '/ˈɑːpt.ɪn/',
          vi: 'chủ động chọn tham gia (thay vì mặc định bật sẵn)',
          example: 'Sensitive behavioral tracking should always require explicit opt-in consent.',
          exampleVi: 'Việc theo dõi hành vi nhạy cảm luôn phải yêu cầu sự đồng ý chủ động chọn tham gia.',
        },
        {
          en: 'retroactive',
          ipa: '/ˌret.roʊˈæk.tɪv/',
          vi: 'hồi tố, áp dụng ngược cho dữ liệu đã thu thập trước đó',
          example: 'Retroactive policy changes that repurpose old user chats trigger immediate backlash.',
          exampleVi: 'Các thay đổi chính sách mang tính hồi tố để tái sử dụng đoạn chat cũ gây phản ứng dữ dội ngay lập tức.',
        },
        {
          en: 'oversight board',
          ipa: '/ˈoʊ.vɚ.saɪt bɔːrd/',
          vi: 'hội đồng giám sát độc lập',
          example: 'An independent oversight board reviews high-risk algorithmic deployments quarterly.',
          exampleVi: 'Một hội đồng giám sát độc lập rà soát các hệ thống thuật toán rủi ro cao hằng quý.',
        },
        {
          en: 'reputational risk',
          ipa: '/ˌrep.jəˈteɪ.ʃən.əl rɪsk/',
          vi: 'rủi ro tổn hại uy tín thương hiệu',
          example: 'Short-term ad gains rarely justify severe reputational risk.',
          exampleVi: 'Lợi nhuận quảng cáo ngắn hạn hiếm khi bù đắp được rủi ro tổn hại uy tín nghiêm trọng.',
        },
      ],
      patterns: [
        {
          en: 'Switching to explicit [opt-in] reduces [reputational risk] and keeps us clear of [retroactive] policy disputes.',
          vi: 'Chuyển sang cơ chế [chủ động đồng ý] giúp giảm [rủi ro uy tín] và tránh các tranh cãi chính sách [hồi tố].',
        },
      ],
      pronunciation: [
        {
          sound: 'retroactive /ˌret.roʊˈæk.tɪv/ · reputational /ˌrep.jəˈteɪ.ʃən.əl/',
          ipa: '/ˌret.roʊˈæk.tɪv · ˌrep.jəˈteɪ.ʃən.əl/',
          tip: {
            vi: 'Nhấn âm AK trong "retroactive" và âm TAY trong "reputational" (rep-yuh-TAY-shuh-nuhl).',
            en: 'Stress AK in "retroactive" and TAY in "reputational".',
          },
          example: 'retroactive · reputational risk · opt-in',
        },
      ],
      audioLines: [
        'In privacy reviews, frame ethical guardrails as brand protection rather than bureaucratic friction.',
        'Point out proxy variables whenever a team claims removing names guarantees fairness.',
        'Challenge dark patterns by tying coercive UX directly to churn and regulatory fines.',
        'Keep each answer crisp, principle-led, and solution-oriented.',
      ],
      missionSteps: [
        {
          vi: 'Trả lời 3 tình huống hóc búa về dữ liệu trong giới hạn 8 giây mỗi câu.',
          en: 'Answer all 3 governance scenarios within 8 seconds per prompt.',
        },
      ],
      voicePromptEn: 'Requiring explicit opt-in consent eliminates coercive dark patterns and shields the brand from severe reputational risk.',
      voicePromptVi: 'Việc yêu cầu đồng ý chủ động loại bỏ bẫy giao diện ép buộc và che chắn thương hiệu khỏi rủi ro uy tín nghiêm trọng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội đồng Đạo đức cùng Giám đốc Quyền riêng tư Marcus!',
        en: 'Day 7: Role-play an Ethics Review Committee meeting with Chief Privacy Officer Marcus!',
      },
      speedDrill: [
        {
          id: 'w318-sd1',
          promptEn: 'Product wants to hide the "Reject Cookies" button inside an Advanced submenu to boost ad tracking. Your response?',
          promptVi: 'Nhóm Sản phẩm muốn giấu nút "Từ chối Cookie" vào mục Nâng cao để tăng theo dõi quảng cáo. Bạn phản hồi sao?',
          sampleAnswerEn: 'That’s a classic dark pattern—instead of coercive UX, we need symmetrical informed consent and data minimization.',
          sampleAnswerVi: 'Đó là bẫy giao diện điển hình—thay vì thiết kế ép buộc, ta cần sự đồng thuận minh bạch cân xứng và tối thiểu hóa dữ liệu.',
          targetSeconds: 8,
        },
        {
          id: 'w318-sd2',
          promptEn: 'An engineer insists our credit model is unbiased because we deleted the race and gender columns. Is that enough?',
          promptVi: 'Một kỹ sư khăng khăng mô hình tín dụng không thiên vị vì đã xóa cột sắc tộc và giới tính. Thế đã đủ chưa?',
          sampleAnswerEn: 'Not at all—postal codes can still act as proxy variables, driving disparate impact that only fairness audits will catch.',
          sampleAnswerVi: 'Chưa hề—mã bưu chính vẫn có thể đóng vai biến đại diện, tạo tác động chênh lệch bất lợi mà chỉ kiểm toán công bằng mới phát hiện được.',
          targetSeconds: 8,
        },
        {
          id: 'w318-sd3',
          promptEn: 'Why shouldn’t we release our customer health dataset after simply removing full names?',
          promptVi: 'Vì sao ta không nên công bố tập dữ liệu sức khỏe khách hàng sau khi chỉ xóa họ tên?',
          sampleAnswerEn: 'Auxiliary fields enable rapid re-identification, exposing us to regulatory sanctions and severe reputational risk.',
          sampleAnswerVi: 'Các trường dữ liệu phụ cho phép tái định danh rất nhanh, khiến ta đối mặt án phạt pháp lý và rủi ro uy tín nghiêm trọng.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week318-roleplay',
      title: {
        vi: 'Nhập vai: Phiên họp Hội đồng Đạo đức Công nghệ',
        en: 'Role-Play: Tech Ethics & Privacy Review Board',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Giám đốc Quyền riêng tư Marcus',
        en: '6-turn governance review with Chief Privacy Officer Marcus',
      },
      goal: {
        vi: 'Đàm phán thành công giải pháp Privacy-by-Design cân bằng giữa mục tiêu sản phẩm và chuẩn mực đạo đức dữ liệu.',
        en: 'Negotiate a privacy-by-design compromise that satisfies product goals without compromising data ethics.',
      },
      intro: {
        vi: 'Bạn là Trưởng nhóm Sản phẩm Dữ liệu họp với Marcus (Giám đốc Quyền riêng tư) để xin phê duyệt tính năng gợi ý cá nhân hóa mới. Hãy thể hiện tư duy trách nhiệm và giải pháp kỹ thuật chặt chẽ.',
        en: 'As Data Product Lead, you meet Chief Privacy Officer Marcus to get sign-off on a new personalization engine. Show rigorous ethical accountability.',
      },
      vocab: [
        {
          en: 'impact assessment',
          ipa: '/ˈɪm.pækt əˈses.mənt/',
          vi: 'đánh giá tác động (quyền riêng tư / đạo đức trước khi ra mắt)',
          example: 'Every high-risk algorithm requires a documented privacy impact assessment prior to launch.',
          exampleVi: 'Mọi thuật toán rủi ro cao đều cần báo cáo đánh giá tác động quyền riêng tư trước khi ra mắt.',
        },
        {
          en: 'differential privacy',
          ipa: '/ˌdɪf.əˈren.ʃəl ˈpraɪ.və.si/',
          vi: 'quyền riêng tư vi phân (thêm nhiễu toán học để chống truy ngược cá nhân)',
          example: 'Differential privacy lets us spot aggregate trends without exposing any individual profile.',
          exampleVi: 'Quyền riêng tư vi phân cho phép nhận diện xu hướng tổng hợp mà không làm lộ hồ sơ cá nhân nào.',
        },
        {
          en: 'remedy',
          ipa: '/ˈrem.ə.di/',
          vi: 'biện pháp khắc phục, sửa chữa sai sót',
          example: 'Affected users deserve a transparent appeal channel and prompt algorithmic remedy.',
          exampleVi: 'Người dùng bị ảnh hưởng xứng đáng có kênh khiếu nại minh bạch và biện pháp khắc phục kịp thời.',
        },
        {
          en: 'sunset clause',
          ipa: '/ˈsʌn.set klɔːz/',
          vi: 'điều khoản hết hiệu lực tự động (xóa dữ liệu sau thời hạn ấn định)',
          example: 'Adding a 90-day sunset clause prevents raw behavioral logs from piling up indefinitely.',
          exampleVi: 'Thêm điều khoản tự động xóa sau 90 ngày giúp ngăn nhật ký hành vi thô tích tụ vô thời hạn.',
        },
      ],
      patterns: [
        {
          en: 'To pass our [impact assessment], we added [differential privacy] and a strict 90-day [sunset clause].',
          vi: 'Để vượt qua [đánh giá tác động], chúng tôi đã bổ sung [quyền riêng tư vi phân] và [điều khoản tự động xóa] sau 90 ngày.',
        },
      ],
      pronunciation: [
        {
          sound: 'differential /ˌdɪf.əˈren.ʃəl/ · remedy /ˈrem.ə.di/',
          ipa: '/ˌdɪf.əˈren.ʃəl · ˈrem.ə.di/',
          tip: {
            vi: 'Nhấn âm REN trong "differential" và âm đầu REM trong "remedy".',
            en: 'Stress REN in "differential" and the first syllable REM in "remedy".',
          },
          example: 'differential privacy · impact assessment · sunset clause',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Your new personalization engine looks promising, yet our committee flagged potential algorithmic bias and dark patterns.' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'We take that seriously—we replaced the opt-out maze with plain-language informed consent and strict data minimization.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Good start. What prevents proxy variables from creating disparate impact across regional user tiers?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Our fairness impact assessment removes postal proxies and schedules quarterly third-party audits.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'And if analytics teams export usage metrics across jurisdictions, how do you block re-identification?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'We enforce privacy-by-design using differential privacy noise and an automatic ninety-day sunset clause.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại với Marcus và kiểm tra đủ 3 lớp phòng vệ dữ liệu.',
          en: 'Complete the 6-turn committee review with Marcus, covering consent, bias, and privacy.',
        },
      ],
      voicePromptEn: 'Through differential privacy, fairness impact assessments, and a strict sunset clause, we uphold trustworthy data stewardship.',
      voicePromptVi: 'Thông qua quyền riêng tư vi phân, đánh giá tác động công bằng và điều khoản hết hạn nghiêm ngặt, chúng tôi giữ vững trách nhiệm quản trị dữ liệu đáng tin cậy.',
      nextDayTeaser: {
        vi: 'Tuần 319: An ninh mạng nâng cao & Phòng thủ hạ tầng số!',
        en: 'Week 319: Cybersecurity Resilience & Digital Defense!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên họp thẩm định với Giám đốc Quyền riêng tư Marcus để xin phê duyệt hệ thống cá nhân hóa mới.',
          en: 'Governance review with Chief Privacy Officer Marcus to approve a new personalization engine.',
        },
        partnerName: 'Marcus',
        learnerRole: 'Trưởng nhóm Sản phẩm Dữ liệu (Data Product Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Before I sign off on this personalization launch, our review found two red flags: coercive consent wording and lingering behavioral profiling.',
            vi: 'Trước khi tôi ký duyệt ra mắt tính năng cá nhân hóa này, nhóm thẩm định thấy hai cờ đỏ: câu chữ đồng thuận mang tính ép buộc và việc lập hồ sơ hành vi kéo dài.',
          },
          {
            speaker: 'learner',
            en: 'We have already overhauled that flow—replacing dark patterns with symmetrical opt-in informed consent and strict data minimization.',
            vi: 'Chúng tôi đã đại tu luồng đó rồi—thay bẫy giao diện bằng cơ chế chủ động đồng thuận cân xứng và tối thiểu hóa dữ liệu nghiêm ngặt.',
            hint: {
              vi: 'Dùng "dark patterns", "opt-in", "informed consent", "data minimization".',
              en: 'Include "dark patterns", "opt-in", "informed consent", and "data minimization".',
            },
          },
          {
            speaker: 'partner',
            en: 'Better. Still, how can you be sure your recommendation weights don’t rely on proxy variables that trigger disparate impact?',
            vi: 'Tốt hơn rồi. Tuy nhiên, làm sao bạn chắc chắn trọng số gợi ý không dựa vào biến đại diện gây tác động bất lợi chênh lệch?',
          },
          {
            speaker: 'learner',
            en: 'Our privacy impact assessment stripped regional proxies, added transparent algorithmic remedy channels, and scheduled quarterly bias audits.',
            vi: 'Báo cáo đánh giá tác động đã loại bỏ biến đại diện khu vực, thêm kênh khắc phục minh bạch và lên lịch kiểm toán thiên kiến hằng quý.',
            hint: {
              vi: 'Dùng "impact assessment", "remedy", "bias audits".',
              en: 'Use "impact assessment", "remedy", and "bias audits".',
            },
          },
          {
            speaker: 'partner',
            en: 'One final hurdle: our European servers transfer summary metrics to US analysts. How do you guarantee data sovereignty and block re-identification?',
            vi: 'Cửa ải cuối: máy chủ châu Âu chuyển số liệu tổng hợp sang nhóm phân tích tại Mỹ. Bạn bảo đảm chủ quyền dữ liệu và chặn tái định danh bằng cách nào?',
          },
          {
            speaker: 'learner',
            en: 'We embed privacy-by-design by keeping raw records inside regional jurisdictions, applying differential privacy, and enforcing a 90-day sunset clause.',
            vi: 'Chúng tôi tích hợp riêng tư từ khâu thiết kế bằng cách giữ dữ liệu thô tại khu vực pháp lý bản địa, áp dụng quyền riêng tư vi phân và điều khoản tự xóa sau 90 ngày.',
            hint: {
              vi: 'Dùng "privacy-by-design", "jurisdictions", "differential privacy", "sunset clause".',
              en: 'Use "privacy-by-design", "jurisdictions", "differential privacy", and "sunset clause".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w318-c1',
          label: { vi: 'Thuật ngữ quản trị & quyền riêng tư C1', en: 'C1 Governance & Privacy Lexis' },
          description: { vi: 'Sử dụng chính xác "informed consent", "proxy variables", "differential privacy", "sunset clause".', en: 'Applied technical privacy and legal compliance vocabulary accurately.' },
          maxPoints: 5,
        },
        {
          id: 'w318-c2',
          label: { vi: 'Tính thuyết phục & giải pháp kỹ thuật', en: 'Technical Assurance & Accountability' },
          description: { vi: 'Đưa ra được cơ chế phòng vệ rõ ràng thay vì cam kết chung chung.', en: 'Provided concrete engineering safeguards rather than vague assurances.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_319 = buildWeekLessons({
  weekNumber: 319,
  level: 'Level B2→C1',
  weekTitleVi: 'An ninh mạng nâng cao & Phòng thủ hạ tầng số',
  weekTitleEn: 'Cybersecurity Resilience & Digital Defense',
  days: [
    {
      dayNumber: 1,
      slug: 'threat-landscape-attack-surface',
      title: {
        vi: 'Bề mặt tấn công, Lỗ hổng Zero-Day & Di chuyển ngang',
        en: 'Attack Surfaces, Zero-Day Exploits & Lateral Movement',
      },
      subtitle: {
        vi: 'attack surface, zero-day vulnerability, lateral movement, ransomware',
        en: 'Describe modern cyber threats with C1 precision',
      },
      goal: {
        vi: 'Phân tích cách kẻ tấn công khai thác lỗ hổng chưa được vá và di chuyển sâu vào hệ thống nội bộ.',
        en: 'Explain how threat actors exploit unpatched flaws and pivot across internal enterprise networks.',
      },
      intro: {
        vi: 'Hạ tầng số hiện đại kết nối hàng trăm dịch vụ đám mây và API, khiến "bề mặt tấn công" phình to hơn bao giờ hết. Hôm nay bạn làm chủ nhóm từ vựng C1 về giải phẫu một cuộc tấn công mạng.',
        en: 'Modern enterprises stitch together hundreds of cloud APIs, expanding their digital attack surface. Today you master C1 vocabulary describing how modern intrusions unfold.',
      },
      vocab: [
        {
          en: 'attack surface',
          ipa: '/əˈtæk ˈsɝː.fɪs/',
          vi: 'bề mặt tấn công (tổng thể các điểm, cổng, API có thể bị xâm nhập)',
          example: 'Decommissioning forgotten legacy servers immediately shrinks our external attack surface.',
          exampleVi: 'Việc ngừng vận hành các máy chủ cũ bị lãng quên lập tức thu hẹp bề mặt tấn công bên ngoài.',
        },
        {
          en: 'zero-day vulnerability',
          ipa: '/ˈzɪr.oʊ.deɪ ˌvʌl.nɚ.əˈbɪl.ə.t̬i/',
          vi: 'lỗ hổng zero-day (lỗ hổng mới phát hiện, nhà cung cấp chưa kịp có bản vá)',
          example: 'Attackers raced to weaponize the zero-day vulnerability before Friday’s emergency patch.',
          exampleVi: 'Tin tặc chạy đua vũ khí hóa lỗ hổng zero-day trước khi bản vá khẩn cấp ra mắt vào thứ Sáu.',
        },
        {
          en: 'lateral movement',
          ipa: '/ˈlæt̬.ɚ.əl ˈmuːv.mənt/',
          vi: 'di chuyển ngang (từ một máy bị chiếm quyền lan sang các máy chủ lõi khác)',
          example: 'Network segmentation stops intruders from executing lateral movement toward billing databases.',
          exampleVi: 'Phân tách mạng ngăn kẻ xâm nhập di chuyển ngang sang cơ sở dữ liệu thanh toán.',
        },
        {
          en: 'ransomware',
          ipa: '/ˈræn.səm.wer/',
          vi: 'mã độc tống tiền (mã hóa dữ liệu và đòi tiền chuộc)',
          example: 'Immutable offline backups remain the strongest insurance against catastrophic ransomware.',
          exampleVi: 'Bản sao lưu ngoại tuyến bất biến vẫn là bảo hiểm vững chắc nhất trước mã độc tống tiền thảm khốc.',
        },
      ],
      patterns: [
        {
          en: 'Once an intruder exploits a [zero-day vulnerability], poor segmentation enables rapid [lateral movement] and [ransomware] deployment.',
          vi: 'Một khi kẻ xâm nhập khai thác [lỗ hổng zero-day], mạng phân tách kém sẽ tạo điều kiện cho [di chuyển ngang] nhanh chóng và triển khai [mã độc tống tiền].',
        },
      ],
      pronunciation: [
        {
          sound: 'vulnerability /ˌvʌl.nɚ.əˈbɪl.ə.t̬i/ · ransomware /ˈræn.səm.wer/',
          ipa: '/ˌvʌl.nɚ.əˈbɪl.ə.t̬i · ˈræn.səm.wer/',
          tip: {
            vi: 'Đừng nuốt âm /l/ đầu tiên trong "vulnerability": vuhl-nuh-ruh-BIL-uh-tee; đọc rõ "ransomware" là RAN-suhm-wair.',
            en: 'Keep the first /l/ clear in "vulnerability" (vuhl-nuh-ruh-BIL-uh-tee) and stress RAN in "ransomware".',
          },
          example: 'zero-day vulnerability · lateral movement · ransomware',
        },
      ],
      audioLines: [
        'Cloud sprawl and third-party integrations have dramatically widened the modern corporate attack surface.',
        'When adversaries discover an unpatched zero-day vulnerability, perimeter firewalls alone cannot hold them back.',
        'Without strict internal controls, a single compromised laptop allows lateral movement into critical servers.',
        'By that stage, ransomware operators can encrypt backups and paralyze operations within minutes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mô tả chuỗi tấn công và thuật lại tiến trình xâm nhập bằng 4 từ khóa chính.',
          en: 'Listen to the 4 lines and retell the intrusion chain using the 4 key terms.',
        },
      ],
      voicePromptEn: 'Shrinking our attack surface and blocking lateral movement limits damage even when a zero-day vulnerability emerges.',
      voicePromptVi: 'Thu hẹp bề mặt tấn công và chặn di chuyển ngang giúp hạn chế thiệt hại ngay cả khi xuất hiện lỗ hổng zero-day.',
      nextDayTeaser: {
        vi: 'Ngày 2: Kiến trúc Zero-Trust & Nguyên tắc đặc quyền tối thiểu!',
        en: 'Day 2: Listening lab on Zero-Trust Architecture & Least Privilege!',
      },
    },
    {
      dayNumber: 2,
      slug: 'zero-trust-least-privilege',
      title: {
        vi: 'Kiến trúc Zero-Trust & Nguyên tắc Đặc quyền Tối thiểu',
        en: 'Zero-Trust Architecture & Least Privilege',
      },
      subtitle: {
        vi: 'zero-trust, least privilege, micro-segmentation, continuous verification',
        en: 'Shift from perimeter castles to identity-verified defense',
      },
      goal: {
        vi: 'Nghe hiểu triết lý "Không tin mặc định, luôn xác minh" của Zero-Trust và trả lời 3 câu hỏi kiểm tra.',
        en: 'Understand the "never trust, always verify" model of Zero-Trust and pass the 3-item listening quiz.',
      },
      intro: {
        vi: 'Mô hình "tường thành và hào sâu" (chặn bên ngoài, tin hết bên trong) đã lỗi thời khi nhân viên làm việc từ xa. Hôm nay bạn nghe phân tích về kiến trúc Zero-Trust và làm bài quiz.',
        en: 'The old "castle-and-moat" firewall model fails in distributed cloud environments. Today you study Zero-Trust defense and complete a listening check.',
      },
      vocab: [
        {
          en: 'zero-trust',
          ipa: '/ˈzɪr.oʊ trʌst/',
          vi: 'kiến trúc không tin cậy mặc định (mọi truy cập đều phải xác thực liên tục)',
          example: 'Zero-trust treats internal office Wi-Fi as equally untrusted as a public café network.',
          exampleVi: 'Kiến trúc zero-trust coi mạng Wi-Fi nội bộ văn phòng cũng cần cảnh giác ngang mạng quán cà phê công cộng.',
        },
        {
          en: 'least privilege',
          ipa: '/liːst ˈprɪv.əl.ɪdʒ/',
          vi: 'nguyên tắc đặc quyền tối thiểu (chỉ cấp đúng quyền cần cho công việc)',
          example: 'Enforcing least privilege prevents intern accounts from reading production customer tables.',
          exampleVi: 'Áp dụng đặc quyền tối thiểu ngăn tài khoản thực tập sinh đọc bảng dữ liệu khách hàng thật.',
        },
        {
          en: 'micro-segmentation',
          ipa: '/ˈmaɪ.kroʊ ˌseɡ.mənˈteɪ.ʃən/',
          vi: 'vi phân vùng mạng (chia nhỏ từng vùng cô lập để chặn lây lan)',
          example: 'Micro-segmentation isolates payment workloads so one breach cannot cascade across clusters.',
          exampleVi: 'Vi phân vùng mạng cô lập khối lượng công việc thanh toán để một sự cố không lan sang toàn cụm máy chủ.',
        },
        {
          en: 'breach',
          ipa: '/briːtʃ/',
          vi: 'sự cố rò rỉ, xâm nhập dữ liệu',
          example: 'Rapid credential rotation contained the breach before any records were exfiltrated.',
          exampleVi: 'Xoay vòng khóa xác thực nhanh chóng đã khoanh vùng sự cố xâm nhập trước khi dữ liệu bị tuồn ra ngoài.',
        },
      ],
      patterns: [
        {
          en: 'Because [zero-trust] assumes [breach] is inevitable, [least privilege] and [micro-segmentation] shrink every blast radius.',
          vi: 'Vì [zero-trust] giả định [xâm nhập] khó tránh khỏi, [đặc quyền tối thiểu] và [vi phân vùng] thu hẹp mọi bán kính thiệt hại.',
        },
      ],
      pronunciation: [
        {
          sound: 'privilege /ˈprɪv.əl.ɪdʒ/ · segmentation /ˌseɡ.mənˈteɪ.ʃən/',
          ipa: '/ˈprɪv.əl.ɪdʒ · ˌseɡ.mənˈteɪ.ʃən/',
          tip: {
            vi: 'Đọc rõ âm /dʒ/ cuối trong "privilege" (PRIV-uh-lij) và nhấn âm TAY trong "micro-segmentation".',
            en: 'Finish cleanly on /dʒ/ in "privilege" (PRIV-uh-lij) and stress TAY in "segmentation".',
          },
          example: 'least privilege · micro-segmentation · breach',
        },
      ],
      audioLines: [
        'Traditional perimeter security acted like a castle wall: hard outside, yet overly trusting inside.',
        'Zero-trust flips that assumption by verifying every user, device, and API call continuously.',
        'Under least privilege, accounts receive only the narrow permissions needed for a specific task and time window.',
        'Combined with micro-segmentation, even a confirmed breach stays trapped inside an isolated compartment.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ nguyên lý Zero-Trust và hoàn thành bài trắc nghiệm 3 câu.',
          en: 'Listen to the Zero-Trust briefing and complete the 3 listening quiz questions.',
        },
      ],
      voicePromptEn: 'Zero-trust replaces blind internal confidence with least privilege, continuous verification, and tight micro-segmentation.',
      voicePromptVi: 'Zero-trust thay thế niềm tin mù quáng nội bộ bằng đặc quyền tối thiểu, xác minh liên tục và vi phân vùng chặt chẽ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Phòng chống lừa đảo tinh vi (Spear-Phishing) & Giả mạo Deepfake!',
        en: 'Day 3: Defending against spear-phishing and deepfake impersonation!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn giải thích về Zero-Trust và chọn phương án đúng nhất.',
          en: 'Listen to each Zero-Trust segment and choose the best answer.',
        },
        items: [
          {
            id: 'w319-d2-q1',
            audioText: 'Traditional perimeter security failed because once attackers bypassed the outer firewall, internal systems trusted them implicitly.',
            question: {
              vi: 'Điểm yếu cốt lõi của mô hình bảo mật vòng ngoài truyền thống là gì?',
              en: 'What was the core flaw of traditional perimeter security?',
            },
            options: [
              'It blocked employees from using encrypted email altogether',
              'Once attackers got past the outer wall, internal systems trusted them implicitly',
              'It required hardware security keys for every single web page',
              'It deleted audit logs automatically every midnight',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Khi kẻ tấn công vượt qua tường lửa ngoài, hệ thống nội bộ mặc định tin tưởng và cho phép di chuyển tự do.',
              en: 'After crossing the outer firewall, intruders enjoyed implicit internal trust.',
            },
          },
          {
            id: 'w319-d2-q2',
            audioText: 'Under least privilege, accounts hold only the exact permissions required for their immediate task rather than standing administrator rights.',
            question: {
              vi: 'Nguyên tắc "least privilege" quy định điều gì?',
              en: 'What does the principle of least privilege enforce?',
            },
            options: [
              'Every developer keeps permanent administrator rights for convenience',
              'Accounts are granted only the narrow access needed for a specific job',
              'Passwords never expire as long as users connect from the office',
              'Guest networks share the same subnet as finance servers',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Mỗi tài khoản chỉ được cấp quyền tối thiểu đúng với tác vụ hiện tại thay vì quyền quản trị thường trực.',
              en: 'Accounts receive solely the minimum permissions required for their immediate task.',
            },
          },
          {
            id: 'w319-d2-q3',
            audioText: 'Micro-segmentation isolates critical workloads into tight compartments so a breach in one app cannot spread laterally.',
            question: {
              vi: 'Tác dụng chính của "micro-segmentation" là gì?',
              en: 'What is the main defensive benefit of micro-segmentation?',
            },
            options: [
              'It contains a breach inside a small compartment and blocks lateral spread',
              'It replaces multi-factor authentication with shorter PINs',
              'It speeds up public marketing websites by removing HTTPS',
              'It allows contractors to bypass VPN checks permanently',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Vi phân vùng cô lập các khối công việc để sự cố tại một ứng dụng không thể lan ngang sang hệ thống khác.',
              en: 'It isolates workloads into compartments so an intrusion cannot spread laterally.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'social-engineering-deepfake-defense',
      title: {
        vi: 'Kỹ thuật xã hội (Social Engineering) & Mạo danh Deepfake',
        en: 'Social Engineering & Deepfake Impersonation',
      },
      subtitle: {
        vi: 'social engineering, spear-phishing, credential harvesting, out-of-band',
        en: 'Harden the human layer against AI-assisted deception',
      },
      goal: {
        vi: 'Mô tả các chiêu thức lừa đảo nhắm đích danh (spear-phishing), giả giọng CEO bằng AI và quy trình xác minh kênh độc lập.',
        en: 'Explain targeted spear-phishing, AI voice cloning scams, and out-of-band verification protocols.',
      },
      intro: {
        vi: 'Tường lửa mạnh đến đâu cũng dễ bị vô hiệu hóa nếu nhân viên bấm nhầm liên kết hoặc tin cuộc gọi giả giọng sếp yêu cầu chuyển tiền gấp. Hôm nay bạn luyện từ vựng phòng thủ lớp con người.',
        en: 'Even hardened firewalls fall if an employee falls for an urgent voice-cloned call from a "CEO." Today you master C1 vocabulary for human-layer cyber defense.',
      },
      vocab: [
        {
          en: 'social engineering',
          ipa: '/ˈsoʊ.ʃəl ˌen.dʒəˈnɪr.ɪŋ/',
          vi: 'kỹ thuật thao túng tâm lý xã hội (lừa con người tiết lộ bí mật hoặc quyền truy cập)',
          example: 'Over eighty percent of initial intrusions still begin with psychological social engineering.',
          exampleVi: 'Hơn tám mươi phần trăm các vụ xâm nhập ban đầu vẫn bắt nguồn từ thao túng tâm lý xã hội.',
        },
        {
          en: 'spear-phishing',
          ipa: '/ˈspɪr ˌfɪʃ.ɪŋ/',
          vi: 'lừa đảo nhắm đích danh (nghiên cứu kỹ nạn nhân để viết email cực kỳ thuyết phục)',
          example: 'Attackers used public conference bios to craft hyper-realistic spear-phishing emails.',
          exampleVi: 'Kẻ tấn công dùng tiểu sử hội thảo công khai để soạn email lừa đảo nhắm đích danh cực kỳ chân thật.',
        },
        {
          en: 'credential',
          ipa: '/krɪˈden.ʃəl/',
          vi: 'thông tin xác thực (mật khẩu, mã token, khóa đăng nhập)',
          example: 'Phishing-resistant hardware passkeys block automated credential theft.',
          exampleVi: 'Khóa bảo mật phần cứng chống lừa đảo giúp chặn đứng nạn đánh cắp thông tin xác thực tự động.',
        },
        {
          en: 'out-of-band',
          ipa: '/ˌaʊt.əvˈbænd/',
          vi: 'ngoài băng tần / qua kênh độc lập khác để xác minh chéo',
          example: 'Finance teams mandate out-of-band callbacks before approving wire transfers over video calls.',
          exampleVi: 'Nhóm tài chính bắt buộc gọi xác minh qua kênh độc lập trước khi duyệt chuyển khoản được yêu cầu qua video.',
        },
      ],
      patterns: [
        {
          en: 'Even when [spear-phishing] or voice clones mimic urgency, [out-of-band] verification neutralizes [social engineering].',
          vi: 'Ngay cả khi [lừa đảo đích danh] hoặc giả giọng tạo cảm giác khẩn cấp, xác minh [qua kênh độc lập] sẽ vô hiệu hóa [thao túng tâm lý].',
        },
      ],
      pronunciation: [
        {
          sound: 'credential /krɪˈden.ʃəl/ · spear-phishing /ˈspɪr ˌfɪʃ.ɪŋ/',
          ipa: '/krɪˈden.ʃəl · ˈspɪr ˌfɪʃ.ɪŋ/',
          tip: {
            vi: 'Nhấn âm 2 DEN trong "credential" (kruh-DEN-shuhl) và giữ nguyên âm dài /ɪr/ trong "spear".',
            en: 'Stress DEN in "credential" and pronounce "spear" cleanly before "phishing".',
          },
          example: 'credential · spear-phishing · out-of-band',
        },
      ],
      audioLines: [
        'Generative voice cloning has elevated traditional social engineering to an alarming level of realism.',
        'Instead of generic spam, spear-phishing messages mirror internal project jargon and urgent executive deadlines.',
        'The primary goal is often silent credential harvesting rather than immediate system disruption.',
        'Pairing hardware security keys with mandatory out-of-band callbacks protects teams when urgency clouds judgment.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện giải thích quy trình xác minh out-of-band cho đồng nghiệp không chuyên IT.',
          en: 'Listen and practice explaining out-of-band verification clearly to non-technical teammates.',
        },
      ],
      voicePromptEn: 'Hardware security keys and out-of-band verification stop AI-assisted spear-phishing before credential theft occurs.',
      voicePromptVi: 'Khóa bảo mật phần cứng và xác minh qua kênh độc lập chặn đứng lừa đảo đích danh có AI hỗ trợ trước khi xảy ra mất thông tin xác thực.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ứng phó sự cố (Incident Response), cô lập & phục hồi hệ thống!',
        en: 'Day 4: Incident response, containment & operational resilience!',
      },
    },
    {
      dayNumber: 4,
      slug: 'incident-response-operational-resilience',
      title: {
        vi: 'Ứng phó sự cố, Cô lập & Khả năng phục hồi vận hành',
        en: 'Incident Response, Containment & Cyber Resilience',
      },
      subtitle: {
        vi: 'containment, triage, tabletop exercise, operational resilience',
        en: 'Communicate calmly during high-pressure cyber incidents',
      },
      goal: {
        vi: 'Sử dụng chính xác các thuật ngữ điều phối ứng phó sự cố và diễn tập giả định để đảm bảo doanh nghiệp vẫn đứng vững khi bị tấn công.',
        en: 'Use incident-response and resilience terminology accurately to coordinate under crisis pressure.',
      },
      intro: {
        vi: 'Câu hỏi không còn là "liệu có bị tấn công không" mà là "khi bị tấn công, bạn phát hiện và phục hồi nhanh đến đâu". Hôm nay bạn luyện ngôn ngữ điều hành khủng hoảng an ninh mạng.',
        en: 'The question is no longer if an incident happens, but how fast you contain and recover. Today you master C1 language for crisis coordination and resilience.',
      },
      vocab: [
        {
          en: 'containment',
          ipa: '/kənˈteɪn.mənt/',
          vi: 'sự khoanh vùng, cô lập (chặn sự cố lan rộng trong khi điều tra)',
          example: 'Swift host containment stopped the malware before it reached backup storage.',
          exampleVi: 'Việc cô lập máy chủ kịp thời đã chặn đứng mã độc trước khi nó chạm tới kho sao lưu.',
        },
        {
          en: 'triage',
          ipa: '/ˈtriː.ɑːʒ/',
          vi: 'phân loại mức độ khẩn cấp để ưu tiên xử lý',
          example: 'Automated alert triage separates harmless anomalies from active intrusions.',
          exampleVi: 'Phân loại cảnh báo tự động tách biệt các bất thường vô hại khỏi cuộc xâm nhập đang diễn ra.',
        },
        {
          en: 'tabletop exercise',
          ipa: '/ˈteɪ.bəl.tɑːp ˈek.sɚ.saɪz/',
          vi: 'diễn tập kịch bản trên bàn (giả lập khủng hoảng để kiểm tra quy trình phối hợp)',
          example: 'Quarterly tabletop exercises expose communication gaps between engineering and PR.',
          exampleVi: 'Các buổi diễn tập kịch bản hằng quý giúp bộc lộ lỗ hổng phối hợp giữa kỹ thuật và truyền thông.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'khả năng chống chịu và phục hồi nhanh sau cú sốc',
          example: 'True cyber resilience measures how fast essential services resume under degraded conditions.',
          exampleVi: 'Khả năng phục hồi mạng thực chất đo bằng tốc độ khôi phục dịch vụ thiết yếu trong điều kiện suy giảm.',
        },
      ],
      patterns: [
        {
          en: 'Regular [tabletop exercises] sharpen alert [triage] and speed up [containment], strengthening overall [resilience].',
          vi: 'Việc [diễn tập kịch bản] định kỳ giúp mài sắc khả năng [phân loại khẩn cấp] và tăng tốc [cô lập sự cố], củng cố [sức chống chịu] tổng thể.',
        },
      ],
      pronunciation: [
        {
          sound: 'triage /ˈtriː.ɑːʒ/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/ˈtriː.ɑːʒ · rɪˈzɪl.jəns/',
          tip: {
            vi: 'Từ "triage" kết thúc bằng âm /ʒ/ mềm như chữ "s" trong "measure": TREE-ahzh.',
            en: 'End "triage" with the soft /ʒ/ sound as in "measure": TREE-ahzh.',
          },
          example: 'triage · containment · cyber resilience',
        },
      ],
      audioLines: [
        'Preventive controls lower risk, yet operational resilience assumes an adversary will eventually slip through.',
        'During an active alert, disciplined triage helps responders isolate high-severity signals from daily noise.',
        'Rapid containment preserves forensic evidence while severing an attacker’s foothold.',
        'Teams that rehearse tabletop exercises recover hours faster than organizations improvising under pressure.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và sắp xếp lại 3 bước chuẩn khi phát hiện cảnh báo xâm nhập: triage → containment → recovery.',
          en: 'Shadow the 4 lines and explain the sequence: triage, containment, and recovery.',
        },
      ],
      voicePromptEn: 'Rehearsing tabletop exercises sharpens incident triage and containment, building genuine operational cyber resilience.',
      voicePromptVi: 'Diễn tập kịch bản định kỳ giúp sắc bén khâu phân loại và cô lập sự cố, xây dựng khả năng phục hồi vận hành mạng thực chất.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói tổng hợp 1 phút về Phòng thủ hạ tầng số quốc gia & doanh nghiệp!',
        en: 'Day 5: 1-minute synthesis talk on Infrastructure Defense Strategy!',
      },
    },
    {
      dayNumber: 5,
      slug: 'infrastructure-defense-synthesis',
      title: {
        vi: 'Tổng hợp C1: Chuyển dịch từ Phòng thủ Chu vi sang Phục hồi Mạng',
        en: 'C1 Synthesis: Shifting to End-to-End Cyber Resilience',
      },
      subtitle: {
        vi: 'critical infrastructure, supply chain risk, defense-in-depth, post-mortem',
        en: 'Deliver a 1-minute executive security briefing',
      },
      goal: {
        vi: 'Trình bày bài nói 1 phút chuẩn C1 kết nối Zero-Trust, chống lừa đảo và diễn tập phục hồi cho hạ tầng trọng yếu.',
        en: 'Deliver a crisp 1-minute briefing unifying Zero-Trust, human defense, and infrastructure resilience.',
      },
      intro: {
        vi: 'Hạ tầng số từ lưới điện, bệnh viện đến chuỗi cung ứng phần mềm đều phụ thuộc lẫn nhau. Hôm nay bạn tổng hợp tuần 319 thành bài trình bày cấp lãnh đạo về phòng thủ nhiều lớp (defense-in-depth).',
        en: 'From hospitals to software supply chains, digital infrastructure is deeply interconnected. Today you synthesize Week 319 into an executive talk on defense-in-depth.',
      },
      vocab: [
        {
          en: 'defense-in-depth',
          ipa: '/dɪˈfens ɪn depθ/',
          vi: 'phòng thủ theo chiều sâu (nhiều lớp bảo vệ độc lập lồng nhau)',
          example: 'Defense-in-depth ensures no single misconfiguration hands over keys to the kingdom.',
          exampleVi: 'Phòng thủ theo chiều sâu bảo đảm không một lỗi cấu hình đơn lẻ nào giao nộp toàn bộ quyền hệ thống.',
        },
        {
          en: 'supply chain risk',
          ipa: '/səˈplaɪ tʃeɪn rɪsk/',
          vi: 'rủi ro chuỗi cung ứng (xâm nhập qua nhà cung cấp phần mềm thứ ba)',
          example: 'Vendor security questionnaires barely scratch the surface of software supply chain risk.',
          exampleVi: 'Bảng câu hỏi bảo mật nhà cung cấp hầu như chưa chạm tới bề sâu của rủi ro chuỗi cung ứng phần mềm.',
        },
        {
          en: 'critical infrastructure',
          ipa: '/ˈkrɪt̬.ɪ.kəl ˈɪn.frəˌstrʌk.tʃɚ/',
          vi: 'hạ tầng trọng yếu (điện, nước, y tế, tài chính, viễn thông)',
          example: 'Protecting critical infrastructure demands seamless public-private threat intelligence sharing.',
          exampleVi: 'Bảo vệ hạ tầng trọng yếu đòi hỏi chia sẻ thông tin đe dọa thông suốt giữa nhà nước và tư nhân.',
        },
        {
          en: 'blameless post-mortem',
          ipa: '/ˈbleɪm.ləs ˌpoʊstˈmɔːr.təm/',
          vi: 'rút kinh nghiệm sau sự cố không quy chụp cá nhân (tập trung sửa hệ thống)',
          example: 'A blameless post-mortem encourages staff to report suspicious clicks immediately.',
          exampleVi: 'Buổi tổng kết không đổ lỗi giúp nhân viên dũng cảm báo cáo ngay khi lỡ bấm nhầm liên kết đáng ngờ.',
        },
      ],
      patterns: [
        {
          en: 'Because [supply chain risk] threatens [critical infrastructure], we need [defense-in-depth] backed by [blameless post-mortems].',
          vi: 'Vì [rủi ro chuỗi cung ứng] đe dọa [hạ tầng trọng yếu], chúng ta cần [phòng thủ theo chiều sâu] đi kèm [tổng kết không đổ lỗi].',
        },
      ],
      pronunciation: [
        {
          sound: 'infrastructure /ˈɪn.frəˌstrʌk.tʃɚ/ · post-mortem /ˌpoʊstˈmɔːr.təm/',
          ipa: '/ˈɪn.frəˌstrʌk.tʃɚ · ˌpoʊstˈmɔːr.təm/',
          tip: {
            vi: 'Nhấn âm đầu IN trong "infrastructure" (IN-fruh-struk-chur) và giữ âm /ɔːr/ tròn trong "post-mortem".',
            en: 'Stress IN in "infrastructure" and articulate /ɔːr/ cleanly in "post-mortem".',
          },
          example: 'critical infrastructure · defense-in-depth · blameless post-mortem',
        },
      ],
      audioLines: [
        'Securing critical infrastructure today requires abandoning the illusion of an impenetrable perimeter.',
        'As software supply chain risk grows, a single zero-day vulnerability can ripple across thousands of enterprises.',
        'True defense-in-depth integrates zero-trust micro-segmentation, phishing-resistant passkeys, and rapid incident containment.',
        'Just as importantly, blameless post-mortems turn near-misses into lasting organizational resilience.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm bài phát biểu tổng hợp 1 phút không nhìn văn bản, giữ nhịp đều và nhấn trọng âm rõ ràng.',
          en: 'Record your 1-minute executive synthesis without reading notes.',
        },
      ],
      voicePromptEn: 'To shield critical infrastructure from supply chain risk, defense-in-depth pairs zero-trust architecture with blameless post-mortems.',
      voicePromptVi: 'Để che chắn hạ tầng trọng yếu khỏi rủi ro chuỗi cung ứng, phòng thủ theo chiều sâu kết hợp kiến trúc zero-trust với tổng kết sự cố không đổ lỗi.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — phản ứng nhanh trước khủng hoảng an ninh mạng!',
        en: 'Day 6: 8-second Speed Drill on cyber crisis & vendor risk!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week319-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Ứng phó Sự cố & Kiến trúc Zero-Trust',
        en: 'Speed Drill: Incident Triage & Zero-Trust Defense',
      },
      subtitle: {
        vi: 'Xử lý tình huống bảo mật khẩn cấp trong 8 giây',
        en: 'Deliver crisp C1 incident responses within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ tức thì với ngôn ngữ kỹ thuật chuẩn xác khi giải thích sự cố ransomware, deepfake và rủi ro nhà cung cấp.',
        en: 'Respond rapidly with accurate security framing for ransomware, deepfake scams, and third-party risk.',
      },
      intro: {
        vi: 'Trong phòng trực an ninh mạng (SOC), mọi giây đều quý giá. Hãy hoàn thành 3 tình huống Speed Drill tuần 319 thật bình tĩnh và mạch lạc!',
        en: 'In a security operations center, every second counts. Deliver calm, structured answers across all 3 Week 319 Speed Drill prompts!',
      },
      vocab: [
        {
          en: 'exfiltration',
          ipa: '/ˌek.sfɪlˈtreɪ.ʃən/',
          vi: 'sự tuồn, đánh cắp dữ liệu ra khỏi hệ thống',
          example: 'Egress anomaly alerts flagged unauthorized data exfiltration at two a.m.',
          exampleVi: 'Cảnh báo lưu lượng ra bất thường đã phát hiện hành vi tuồn dữ liệu trái phép lúc hai giờ sáng.',
        },
        {
          en: 'immutable',
          ipa: '/ɪˈmjuː.t̬ə.bəl/',
          vi: 'bất biến, không thể bị sửa đổi hoặc xóa bởi mã độc',
          example: 'Immutable snapshots allow clean recovery without paying extortion demands.',
          exampleVi: 'Ảnh chụp dữ liệu bất biến cho phép khôi phục sạch sẽ mà không cần trả tiền chuộc.',
        },
        {
          en: 'blast radius',
          ipa: '/ˈblæst ˌreɪ.di.əs/',
          vi: 'phạm vi ảnh hưởng lan tỏa của một sự cố',
          example: 'Strict role separation shrinks the blast radius of any compromised token.',
          exampleVi: 'Phân tách vai trò chặt chẽ thu hẹp phạm vi ảnh hưởng của bất kỳ mã token nào bị lộ.',
        },
        {
          en: 'patch cadence',
          ipa: '/pætʃ ˈkeɪ.dəns/',
          vi: 'nhịp độ cập nhật bản vá bảo mật',
          example: 'Automating our patch cadence closed critical exposures within forty-eight hours.',
          exampleVi: 'Tự động hóa nhịp độ vá lỗi đã đóng các điểm hở nghiêm trọng trong vòng bốn mươi tám giờ.',
        },
      ],
      patterns: [
        {
          en: 'To limit the [blast radius] and prevent [exfiltration], we combine [immutable] backups with a disciplined [patch cadence].',
          vi: 'Để giới hạn [phạm vi ảnh hưởng] và ngăn [tuồn dữ liệu], ta kết hợp sao lưu [bất biến] với [nhịp độ vá lỗi] kỷ luật.',
        },
      ],
      pronunciation: [
        {
          sound: 'immutable /ɪˈmjuː.t̬ə.bəl/ · exfiltration /ˌek.sfɪlˈtreɪ.ʃən/',
          ipa: '/ɪˈmjuː.t̬ə.bəl · ˌek.sfɪlˈtreɪ.ʃən/',
          tip: {
            vi: 'Đọc rõ âm /mjuː/ trong "immutable" (ih-MYOO-tuh-buhl) và nhấn âm TRAY trong "exfiltration".',
            en: 'Articulate /mjuː/ in "immutable" and stress TRAY in "exfiltration".',
          },
          example: 'immutable · exfiltration · blast radius',
        },
      ],
      audioLines: [
        'When an executive asks why zero-trust matters, frame it around shrinking the blast radius.',
        'When asked about ransomware readiness, point directly to immutable backups and containment drills.',
        'When addressing social engineering, emphasize hardware passkeys and out-of-band confirmation.',
        'Calm precision builds immediate executive confidence during any security review.',
      ],
      missionSteps: [
        {
          vi: 'Trả lời cả 3 tình huống phản xạ trong 8 giây mỗi câu.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each.',
        },
      ],
      voicePromptEn: 'By tightening our patch cadence and isolating workloads, we shrink the blast radius and stop covert data exfiltration.',
      voicePromptVi: 'Bằng cách siết nhịp độ vá lỗi và cô lập khối công việc, ta thu hẹp phạm vi ảnh hưởng và chặn hành vi tuồn dữ liệu ngầm.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp báo cáo hậu sự cố cùng Giám đốc An ninh mạng (CISO) David!',
        en: 'Day 7: Role-play a post-incident security briefing with CISO David!',
      },
      speedDrill: [
        {
          id: 'w319-sd1',
          promptEn: 'Our finance controller just received an urgent voice message sounding exactly like our CEO asking for an immediate transfer. What should happen next?',
          promptVi: 'Kiểm soát viên tài chính vừa nhận tin nhắn thoại khẩn cấp giống hệt giọng CEO đòi chuyển khoản ngay. Phải làm gì tiếp?',
          sampleAnswerEn: 'Treat it as potential AI-assisted social engineering—freeze the request and execute mandatory out-of-band verification via a trusted number.',
          sampleAnswerVi: 'Coi đó là nguy cơ thao túng tâm lý có AI hỗ trợ—đóng băng yêu cầu và thực hiện xác minh ngoài băng tần qua số điện thoại tin cậy.',
          targetSeconds: 8,
        },
        {
          id: 'w319-sd2',
          promptEn: 'A newly disclosed zero-day vulnerability affects our VPN gateway, and a patch won’t arrive for 24 hours. How do we respond?',
          promptVi: 'Một lỗ hổng zero-day vừa công bố ảnh hưởng cổng VPN của ta và 24 giờ nữa mới có bản vá. Ta ứng phó thế nào?',
          sampleAnswerEn: 'Shrink the attack surface immediately, heighten alert triage, and tighten micro-segmentation to block lateral movement.',
          sampleAnswerVi: 'Thu hẹp bề mặt tấn công ngay lập tức, tăng cường phân loại cảnh báo và siết chặt vi phân vùng để chặn di chuyển ngang.',
          targetSeconds: 8,
        },
        {
          id: 'w319-sd3',
          promptEn: 'Why aren’t ordinary cloud-synced backups enough to protect against modern ransomware?',
          promptVi: 'Vì sao sao lưu đồng bộ đám mây thông thường chưa đủ chống mã độc tống tiền hiện đại?',
          sampleAnswerEn: 'Intruders target connected backups first; true resilience requires immutable offline snapshots and rehearsed containment.',
          sampleAnswerVi: 'Kẻ xâm nhập nhắm vào bản sao lưu đang kết nối trước tiên; khả năng phục hồi thực sự đòi hỏi bản sao bất biến ngoại tuyến và diễn tập cô lập.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week319-roleplay',
      title: {
        vi: 'Nhập vai: Họp Báo cáo Hậu Sự cố với CISO David',
        en: 'Role-Play: Post-Incident Security Briefing with CISO',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Giám đốc An ninh mạng David',
        en: '6-turn post-incident debrief with CISO David',
      },
      goal: {
        vi: 'Báo cáo ngắn gọn nguyên nhân, biện pháp khoanh vùng và kế hoạch nâng cấp phòng thủ Zero-Trust sau một sự cố giả định.',
        en: 'Debrief root cause, containment actions, and Zero-Trust upgrades clearly after a security incident.',
      },
      intro: {
        vi: 'Bạn là Kiến trúc sư An ninh Mạng báo cáo trực tiếp với CISO David sau khi ngăn chặn kịp thời một vụ xâm nhập qua tài khoản nhà cung cấp. Hãy giữ thái độ bình tĩnh, minh bạch và hướng tới giải pháp.',
        en: 'As Security Architect, you brief CISO David after successfully containing a third-party vendor intrusion. Stay transparent, composed, and forward-looking.',
      },
      vocab: [
        {
          en: 'forensic',
          ipa: '/fəˈren.zɪk/',
          vi: 'pháp y số / điều tra dấu vết kỹ thuật sau sự cố',
          example: 'Forensic log preservation confirmed the intruder never accessed encrypted customer vaults.',
          exampleVi: 'Việc bảo toàn nhật ký điều tra số xác nhận kẻ xâm nhập chưa từng chạm tới kho dữ liệu khách hàng mã hóa.',
        },
        {
          en: 'harden',
          ipa: '/ˈhɑːr.dən/',
          vi: 'gia cố, tăng cường độ an toàn cấu hình hệ thống',
          example: 'We will harden every external API endpoint before restoring vendor access.',
          exampleVi: 'Chúng tôi sẽ gia cố mọi điểm kết nối API bên ngoài trước khi khôi phục quyền truy cập cho nhà cung cấp.',
        },
        {
          en: 'dwell time',
          ipa: '/dwel taɪm/',
          vi: 'thời gian ẩn náu (khoảng thời gian tin tặc nằm trong hệ thống trước khi bị phát hiện)',
          example: 'Continuous endpoint telemetry cut our average attacker dwell time from weeks to minutes.',
          exampleVi: 'Dữ liệu giám sát đầu cuối liên tục rút ngắn thời gian ẩn náu trung bình của tin tặc từ nhiều tuần xuống còn vài phút.',
        },
        {
          en: 'attestation',
          ipa: '/ˌæt.esˈteɪ.ʃən/',
          vi: 'chứng thực, xác nhận bảo mật chính thức',
          example: 'Future contracts will mandate cryptographic software attestation from every supplier.',
          exampleVi: 'Hợp đồng tương lai sẽ bắt buộc chứng thực phần mềm bằng mật mã từ mọi nhà cung cấp.',
        },
      ],
      patterns: [
        {
          en: 'Thanks to rapid [triage], [dwell time] stayed under twelve minutes and [forensic] logs show zero [exfiltration].',
          vi: 'Nhờ [phân loại] nhanh chóng, [thời gian ẩn náu] chỉ dưới mười hai phút và nhật ký [điều tra số] cho thấy không có [tuồn dữ liệu].',
        },
      ],
      pronunciation: [
        {
          sound: 'forensic /fəˈren.zɪk/ · attestation /ˌæt.esˈteɪ.ʃən/',
          ipa: '/fəˈren.zɪk · ˌæt.esˈteɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm REN trong "forensic" (fuh-REN-zik) và âm TAY trong "attestation".',
            en: 'Stress REN in "forensic" and TAY in "attestation".',
          },
          example: 'forensic · dwell time · attestation',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David', text: 'Walk me through last night’s vendor alert—did the attacker breach any customer production data?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'No—fast alert triage kept dwell time under fifteen minutes, and forensic telemetry confirms zero exfiltration.' },
        { speaker: 'A', speakerLabel: 'David', text: 'Good catch. How did a single compromised contractor token pose such a high supply chain risk?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Legacy standing permissions gave them excessive reach, though micro-segmentation blocked lateral movement into billing.' },
        { speaker: 'A', speakerLabel: 'David', text: 'What changes go into our defense-in-depth roadmap this quarter?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'We will enforce least privilege, mandate phishing-resistant passkeys, and run a blameless post-mortem plus tabletop exercise.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại báo cáo cùng CISO David và tự chấm điểm.',
          en: 'Complete the 6-turn debrief with CISO David and self-evaluate.',
        },
      ],
      voicePromptEn: 'Fast triage cut dwell time under fifteen minutes, and our post-mortem will harden least privilege across every vendor integration.',
      voicePromptVi: 'Phân loại nhanh đã rút ngắn thời gian ẩn náu xuống dưới mười lăm phút, và buổi tổng kết sẽ gia cố đặc quyền tối thiểu trên mọi tích hợp nhà cung cấp.',
      nextDayTeaser: {
        vi: 'Tuần 320: Công nghệ sinh học, Y học chính xác & Đạo đức y sinh!',
        en: 'Week 320: Biotech, Precision Medicine & Bioethics!',
      },
      rolePlay: {
        scenario: {
          vi: 'Báo cáo hậu sự cố với CISO David sau khi ngăn chặn thành công vụ xâm nhập từ tài khoản nhà cung cấp.',
          en: 'Post-incident security debrief with CISO David after containing a compromised vendor session.',
        },
        partnerName: 'David',
        learnerRole: 'Kiến trúc sư An ninh Mạng (Security Architect)',
        lines: [
          {
            speaker: 'partner',
            en: 'Give me the headline first: what happened with the contractor API token last night, and how big is the blast radius?',
            vi: 'Cho tôi thông tin cốt lõi trước: chuyện gì đã xảy ra với mã API nhà thầu tối qua và phạm vi ảnh hưởng lớn đến đâu?',
          },
          {
            speaker: 'learner',
            en: 'The intruder entered via spear-phishing on a supplier account, yet swift triage and host containment kept dwell time to twelve minutes with zero data exfiltration.',
            vi: 'Kẻ xâm nhập vào qua email lừa đảo tài khoản nhà cung cấp, nhưng phân loại nhanh và cô lập kịp thời giữ thời gian ẩn náu ở mức mười hai phút và không mất dữ liệu.',
            hint: {
              vi: 'Dùng "spear-phishing", "triage", "containment", "dwell time", "exfiltration".',
              en: 'Use "spear-phishing", "triage", "containment", "dwell time", and "exfiltration".',
            },
          },
          {
            speaker: 'partner',
            en: 'Impressive response speed. Still, how close did they get to our core payment database or immutable backups?',
            vi: 'Tốc độ phản ứng ấn tượng đấy. Nhưng chúng tiến sát cơ sở dữ liệu thanh toán lõi hoặc bản sao lưu bất biến đến mức nào?',
          },
          {
            speaker: 'learner',
            en: 'Zero-trust micro-segmentation stopped lateral movement immediately, and forensic logs confirm our immutable snapshots stayed completely untouched.',
            vi: 'Vi phân vùng zero-trust đã chặn di chuyển ngang ngay lập tức, và nhật ký điều tra số xác nhận các bản sao lưu bất biến hoàn toàn nguyên vẹn.',
            hint: {
              vi: 'Dùng "micro-segmentation", "lateral movement", "forensic", "immutable".',
              en: 'Use "micro-segmentation", "lateral movement", "forensic", and "immutable".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good. Now what systemic upgrades do we present to the board so this supply chain risk doesn’t repeat?',
            vi: 'Tốt. Giờ chúng ta trình hội đồng quản trị những nâng cấp hệ thống nào để rủi ro chuỗi cung ứng này không tái diễn?',
          },
          {
            speaker: 'learner',
            en: 'We are holding a blameless post-mortem, hardening least privilege with ephemeral vendor tokens, and requiring hardware passkeys plus quarterly tabletop exercises.',
            vi: 'Chúng tôi tổ chức tổng kết không đổ lỗi, gia cố đặc quyền tối thiểu bằng mã token ngắn hạn và yêu cầu khóa phần cứng cùng diễn tập kịch bản hằng quý.',
            hint: {
              vi: 'Dùng "blameless post-mortem", "least privilege", "tabletop exercises".',
              en: 'Include "blameless post-mortem", "least privilege", and "tabletop exercises".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w319-c1',
          label: { vi: 'Thuật ngữ an ninh mạng & ứng phó sự cố', en: 'Cyber Defense & Triage Lexis' },
          description: { vi: 'Dùng chính xác "dwell time", "containment", "lateral movement", "micro-segmentation".', en: 'Used operational security terms accurately without hesitation.' },
          maxPoints: 5,
        },
        {
          id: 'w319-c2',
          label: { vi: 'Phong thái điều hành bình tĩnh & rõ ràng', en: 'Executive Crisis Composure' },
          description: { vi: 'Trình bày thông tin theo trình tự tác động → bằng chứng → nâng cấp hệ thống.', en: 'Communicated impact, forensic proof, and prevention upgrades crisply.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_320 = buildWeekLessons({
  weekNumber: 320,
  level: 'Level B2→C1',
  weekTitleVi: 'Công nghệ sinh học, Y học chính xác & Đạo đức y sinh',
  weekTitleEn: 'Biotech, Precision Medicine & Bioethics',
  days: [
    {
      dayNumber: 1,
      slug: 'precision-medicine-genomic-profiling',
      title: {
        vi: 'Y học chính xác & Giải trình tự hệ gen',
        en: 'Precision Medicine & Genomic Profiling',
      },
      subtitle: {
        vi: 'precision medicine, biomarker, genomic sequencing, one-size-fits-all',
        en: 'Move from standardized dosages to tailored therapeutics',
      },
      goal: {
        vi: 'Giải thích cách y học chính xác dùng dấu ấn sinh học và dữ liệu hệ gen để cá nhân hóa phác đồ điều trị.',
        en: 'Explain how precision medicine leverages biomarkers and genomics to tailor patient therapies.',
      },
      intro: {
        vi: 'Hai bệnh nhân cùng chẩn đoán ung thư phổi có thể đáp ứng hoàn toàn khác nhau với cùng một loại thuốc. Tuần 320 mở đầu bằng cuộc cách mạng y học chính xác (precision medicine) ở trình độ C1.',
        en: 'Two patients with identical diagnoses may respond differently to the same medication. Week 320 opens with the shift from uniform prescriptions to precision medicine.',
      },
      vocab: [
        {
          en: 'precision medicine',
          ipa: '/prɪˈsɪʒ.ən ˈmed.ɪ.sən/',
          vi: 'y học chính xác (điều trị cá nhân hóa theo gen, môi trường và lối sống)',
          example: 'Precision medicine replaces trial-and-error prescribing with targeted molecular therapies.',
          exampleVi: 'Y học chính xác thay thế việc kê đơn thử-và-sai bằng các liệu pháp phân tử nhắm trúng đích.',
        },
        {
          en: 'biomarker',
          ipa: '/ˈbaɪ.oʊˌmɑːr.kɚ/',
          vi: 'dấu ấn sinh học (chỉ số phân tử giúp dự đoán bệnh hoặc mức đáp ứng thuốc)',
          example: 'Screening for specific tumor biomarkers spares patients from ineffective chemotherapy.',
          exampleVi: 'Sàng lọc các dấu ấn sinh học khối u cụ thể giúp bệnh nhân tránh hóa trị không hiệu quả.',
        },
        {
          en: 'genomic sequencing',
          ipa: '/dʒəˈnoʊ.mɪk ˈsiː.kwən.sɪŋ/',
          vi: 'giải trình tự hệ gen',
          example: 'Falling costs in genomic sequencing have brought rapid rare-disease diagnostics into routine clinics.',
          exampleVi: 'Chi phí giải trình tự hệ gen giảm sâu đã đưa chẩn đoán nhanh bệnh hiếm vào phòng khám thường quy.',
        },
        {
          en: 'efficacy',
          ipa: '/ˈef.ə.kə.si/',
          vi: 'hiệu lực điều trị thực tế (của thuốc hoặc can thiệp y khoa)',
          example: 'Targeted regimens demonstrate markedly higher efficacy in genetically stratified cohorts.',
          exampleVi: 'Phác đồ nhắm đích thể hiện hiệu lực cao hơn rõ rệt ở các nhóm bệnh nhân được phân tầng theo gen.',
        },
      ],
      patterns: [
        {
          en: 'By pairing [genomic sequencing] with validated [biomarkers], [precision medicine] boosts therapeutic [efficacy] and avoids one-size-fits-all guesswork.',
          vi: 'Bằng cách kết hợp [giải trình tự hệ gen] với [dấu ấn sinh học] đã kiểm chứng, [y học chính xác] nâng cao [hiệu lực] điều trị và tránh phỏng đoán rập khuôn.',
        },
      ],
      pronunciation: [
        {
          sound: 'genomic /dʒəˈnoʊ.mɪk/ · efficacy /ˈef.ə.kə.si/',
          ipa: '/dʒəˈnoʊ.mɪk · ˈef.ə.kə.si/',
          tip: {
            vi: 'Nhấn âm 2 NOH trong "genomic" (juh-NOH-mik) và nhấn âm đầu EF trong "efficacy" (EF-ih-kuh-see).',
            en: 'Stress NOH in "genomic" and the first syllable EF in "efficacy".',
          },
          example: 'genomic sequencing · biomarker · efficacy',
        },
      ],
      audioLines: [
        'Traditional pharmacology often relied on a one-size-fits-all model built around statistical averages.',
        'Precision medicine shifts the focus to each patient’s molecular profile through rapid genomic sequencing.',
        'By identifying actionable biomarkers, clinicians match therapies to the patients most likely to benefit.',
        'This targeted approach improves drug efficacy while sparing non-responders from needless toxicity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích và giải thích lại lợi ích của dấu ấn sinh học (biomarker) đối với bệnh nhân.',
          en: 'Shadow the 4 lines and explain how biomarkers spare patients needless side effects.',
        },
      ],
      voicePromptEn: 'Combining genomic sequencing with reliable biomarkers lets precision medicine deliver higher efficacy and fewer side effects.',
      voicePromptVi: 'Kết hợp giải trình tự hệ gen với dấu ấn sinh học đáng tin cậy giúp y học chính xác đạt hiệu lực cao hơn và ít tác dụng phụ hơn.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hiểu về chỉnh sửa gen CRISPR & ranh giới đạo đức dòng mầm!',
        en: 'Day 2: Listening lab on CRISPR gene editing & germline boundaries!',
      },
    },
    {
      dayNumber: 2,
      slug: 'crispr-somatic-vs-germline',
      title: {
        vi: 'Công nghệ CRISPR: Chỉnh sửa Soma vs. Dòng mầm',
        en: 'CRISPR Gene Editing: Somatic vs. Germline Boundaries',
      },
      subtitle: {
        vi: 'gene editing, somatic, germline, off-target effect',
        en: 'Distinguish therapeutic fixes from heritable alterations',
      },
      goal: {
        vi: 'Nghe phân tích và phân biệt chỉnh sửa tế bào soma (không di truyền) với chỉnh sửa dòng mầm (di truyền cho thế hệ sau).',
        en: 'Distinguish non-heritable somatic therapies from heritable germline edits in a listening check.',
      },
      intro: {
        vi: 'Công nghệ chỉnh sửa gen CRISPR mở ra hy vọng chữa khỏi các bệnh di truyền đơn gen như thiếu máu hồng cầu hình liềm, nhưng cũng đặt ra ranh giới đỏ về chỉnh sửa phôi thai. Hôm nay bạn nghe bài giảng ngắn và làm quiz.',
        en: 'CRISPR opens cures for devastating monogenic disorders yet raises red lines around heritable embryo edits. Today you unpack somatic vs. germline ethics and take a listening quiz.',
      },
      vocab: [
        {
          en: 'gene editing',
          ipa: '/dʒiːn ˈed.ɪ.t̬ɪŋ/',
          vi: 'chỉnh sửa gen (cắt, chèn hoặc sửa trình tự ADN chính xác)',
          example: 'CRISPR-based gene editing has already produced landmark approvals for sickle-cell disease.',
          exampleVi: 'Chỉnh sửa gen dựa trên CRISPR đã đạt được những phê duyệt mang tính bước ngoặt cho bệnh hồng cầu hình liềm.',
        },
        {
          en: 'somatic',
          ipa: '/soʊˈmæt̬.ɪk/',
          vi: 'thuộc tế bào cơ thể / soma (chỉ tác động người bệnh, không truyền sang con cái)',
          example: 'Broad scientific consensus supports strictly regulated somatic therapies for severe disorders.',
          exampleVi: 'Sự đồng thuận khoa học rộng rãi ủng hộ các liệu pháp tế bào soma được quản lý chặt cho bệnh nặng.',
        },
        {
          en: 'germline',
          ipa: '/ˈdʒɝːm.laɪn/',
          vi: 'thuộc dòng mầm sinh dục (thay đổi sẽ di truyền vĩnh viễn qua các thế hệ)',
          example: 'Heritable germline modifications remain subject to international moratoria.',
          exampleVi: 'Các chỉnh sửa dòng mầm có khả năng di truyền vẫn đang chịu lệnh tạm hoãn quốc tế.',
        },
        {
          en: 'off-target effect',
          ipa: '/ˌɔːfˈtɑːr.ɡɪt ɪˈfekt/',
          vi: 'tác động ngoài mục tiêu (cắt nhầm vị trí ADN không mong muốn)',
          example: 'Next-generation base editors aim to minimize unintended off-target effects.',
          exampleVi: 'Các bộ chỉnh sửa bazơ thế hệ mới nhằm giảm thiểu tác động cắt nhầm ngoài mục tiêu.',
        },
      ],
      patterns: [
        {
          en: 'Whereas [somatic] [gene editing] stops with one consenting patient, [germline] changes carry irreversible consequences alongside [off-target effects].',
          vi: 'Trong khi [chỉnh sửa gen] [tế bào soma] dừng lại ở một bệnh nhân đồng thuận, thay đổi [dòng mầm] mang hệ quả không thể đảo ngược cùng nguy cơ [cắt nhầm mục tiêu].',
        },
      ],
      pronunciation: [
        {
          sound: 'somatic /soʊˈmæt̬.ɪk/ · germline /ˈdʒɝːm.laɪn/',
          ipa: '/soʊˈmæt̬.ɪk · ˈdʒɝːm.laɪn/',
          tip: {
            vi: 'Nhấn âm 2 MAT với flap /t̬/ trong "somatic" (soh-MAD-ik) và giữ âm /dʒ/ rõ ở đầu "germline".',
            en: 'Stress MAT with an American flap /t̬/ in "somatic" and start "germline" cleanly with /dʒ/.',
          },
          example: 'somatic · germline · off-target effect',
        },
      ],
      audioLines: [
        'CRISPR acts like molecular scissors, allowing scientists to correct disease-causing mutations directly inside DNA.',
        'Ethical frameworks draw a bright line between somatic editing in adult tissues and heritable germline interventions.',
        'Somatic therapies affect only the treated individual, whereas germline alterations pass down indefinitely to future generations.',
        'Because unpredictable off-target effects still pose safety hazards, global consensus restricts clinical edits to somatic cells.',
      ],
      missionSteps: [
        {
          vi: 'Nghe phân tích và hoàn thành 3 câu hỏi kiểm tra hiểu về chỉnh sửa gen CRISPR.',
          en: 'Listen closely and complete the 3-item CRISPR comprehension quiz.',
        },
      ],
      voicePromptEn: 'Global bioethics favors somatic gene editing while halting germline changes due to heritable risks and off-target effects.',
      voicePromptVi: 'Đạo đức y sinh toàn cầu ủng hộ chỉnh sửa gen tế bào soma trong khi tạm dừng thay đổi dòng mầm do rủi ro di truyền và tác động ngoài mục tiêu.',
      nextDayTeaser: {
        vi: 'Ngày 3: Thử nghiệm lâm sàng, Nền tảng mRNA & Tiếp cận thuốc công bằng!',
        en: 'Day 3: Clinical trials, mRNA platforms & equitable access!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định về công nghệ chỉnh sửa gen và chọn đáp án đúng.',
          en: 'Listen to each statement on gene editing and choose the correct answer.',
        },
        items: [
          {
            id: 'w320-d2-q1',
            audioText: 'Somatic gene editing alters non-reproductive cells in a single patient and cannot be inherited by their children.',
            question: {
              vi: 'Đặc điểm phân biệt cốt lõi của chỉnh sửa gen tế bào soma (somatic) là gì?',
              en: 'What defines somatic gene editing?',
            },
            options: [
              'It permanently modifies every future generation in a family tree',
              'It affects only the treated individual and is not inherited by offspring',
              'It works exclusively in agricultural crops rather than humans',
              'It requires no regulatory review prior to human dosing',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chỉnh sửa soma chỉ tác động lên tế bào không sinh sản của người được điều trị và không truyền lại cho con cái.',
              en: 'Somatic edits target non-reproductive cells and are not passed to future offspring.',
            },
          },
          {
            id: 'w320-d2-q2',
            audioText: 'Heritable germline editing raises profound ethical objections because unintended mutations propagate indefinitely across generations who never consented.',
            question: {
              vi: 'Vì sao chỉnh sửa dòng mầm (germline) vấp phải rào cản đạo đức gay gắt?',
              en: 'Why does germline editing face intense ethical opposition?',
            },
            options: [
              'Because the edits fade away after forty-eight hours',
              'Because heritable changes propagate across future generations unable to consent',
              'Because DNA sequencing cannot detect changes in embryos',
              'Because insurance companies require germline edits before birth',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thay đổi ở dòng mầm di truyền lâu dài cho các thế hệ tương lai vốn chưa thể đưa ra sự đồng thuận.',
              en: 'Germline changes pass permanently to future descendants who could not consent.',
            },
          },
          {
            id: 'w320-d2-q3',
            audioText: 'Researchers scrutinize off-target effects carefully because cutting unintended DNA regions can trigger severe unintended cellular damage.',
            question: {
              vi: '"Off-target effect" trong chỉnh sửa gen đề cập đến rủi ro nào?',
              en: 'What risk does an "off-target effect" describe?',
            },
            options: [
              'Cutting unintended genomic locations and causing unforeseen damage',
              'Shipping temperature-sensitive vials to the wrong hospital clinic',
              'Publishing clinical data before statistical peer review',
              'Pricing an approved gene therapy above hospital budgets',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Tác động ngoài mục tiêu xảy ra khi enzyme cắt nhầm vào vị trí ADN khác gây tổn thương tế bào.',
              en: 'Off-target effects happen when molecular tools edit unintended DNA sites.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'clinical-trials-regulatory-access',
      title: {
        vi: 'Thử nghiệm Lâm sàng, Nền tảng mRNA & Tiếp cận Công bằng',
        en: 'Clinical Trials, mRNA Platforms & Equitable Access',
      },
      subtitle: {
        vi: 'clinical trial, regulatory rigor, adverse event, health equity',
        en: 'Balance accelerated biotech breakthroughs with safety and affordability',
      },
      goal: {
        vi: 'Thảo luận sự cân bằng giữa tốc độ cấp phép thuốc mới, độ chặt chẽ thử nghiệm lâm sàng và khả năng tiếp cận ở các nước thu nhập thấp.',
        en: 'Discuss balancing rapid therapeutic innovation with trial safety rigor and global health equity.',
      },
      intro: {
        vi: 'Một liệu pháp gen đột phá có giá hàng triệu đô la đặt ra câu hỏi lớn về công bằng y tế. Hôm nay bạn luyện từ vựng C1 về quy trình thử nghiệm lâm sàng và tiếp cận thuốc toàn cầu.',
        en: 'A breakthrough gene therapy priced in the millions poses urgent equity questions. Today you practice C1 language around clinical rigor and equitable access.',
      },
      vocab: [
        {
          en: 'clinical trial',
          ipa: '/ˈklɪn.ɪ.kəl ˈtraɪ.əl/',
          vi: 'thử nghiệm lâm sàng (đánh giá an toàn và hiệu quả trên người)',
          example: 'Phase III clinical trials track thousands of volunteers to confirm rare safety signals.',
          exampleVi: 'Thử nghiệm lâm sàng giai đoạn III theo dõi hàng nghìn tình nguyện viên để xác nhận tín hiệu an toàn hiếm gặp.',
        },
        {
          en: 'adverse event',
          ipa: '/ˈæd.vɝːs ɪˈvent/',
          vi: 'biến cố bất lợi (tác dụng phụ nghiêm trọng xuất hiện trong thử nghiệm)',
          example: 'Independent safety boards pause enrollment immediately if an unexplained adverse event surfaces.',
          exampleVi: 'Hội đồng an toàn độc lập tạm dừng tuyển người tham gia ngay nếu xuất hiện biến cố bất lợi chưa rõ nguyên nhân.',
        },
        {
          en: 'regulatory rigor',
          ipa: '/ˈreɡ.jə.ləˌtɔːr.i ˈrɪɡ.ɚ/',
          vi: 'sự chặt chẽ trong quy trình thẩm định cấp phép',
          example: 'Accelerating reviews through parallel processing must never compromise regulatory rigor.',
          exampleVi: 'Đẩy nhanh thẩm định bằng xử lý song song tuyệt đối không được đánh đổi sự chặt chẽ pháp lý.',
        },
        {
          en: 'health equity',
          ipa: '/helθ ˈek.wə.t̬i/',
          vi: 'công bằng y tế (mọi nhóm dân cư đều có cơ hội tiếp cận chăm sóc sức khỏe)',
          example: 'Tiered pricing and regional manufacturing help translate biotech breakthroughs into global health equity.',
          exampleVi: 'Định giá phân tầng và sản xuất khu vực giúp chuyển hóa đột phá sinh học thành công bằng y tế toàn cầu.',
        },
      ],
      patterns: [
        {
          en: 'Speeding up [clinical trials] cannot bypass [regulatory rigor], yet true progress also hinges on global [health equity].',
          vi: 'Đẩy nhanh [thử nghiệm lâm sàng] không thể bỏ qua [sự chặt chẽ thẩm định], nhưng tiến bộ thực sự còn phụ thuộc vào [công bằng y tế] toàn cầu.',
        },
      ],
      pronunciation: [
        {
          sound: 'regulatory /ˈreɡ.jə.ləˌtɔːr.i/ · adverse /ˈæd.vɝːs/',
          ipa: '/ˈreɡ.jə.ləˌtɔːr.i · ˈæd.vɝːs/',
          tip: {
            vi: 'Giữ nhấn chính ở âm đầu REG trong "regulatory" (REG-yuh-luh-tor-ee) và đọc rõ AD-vurs trong "adverse event".',
            en: 'Place main stress on REG in "regulatory" and pronounce "adverse" cleanly as AD-vurs.',
          },
          example: 'regulatory rigor · adverse event · health equity',
        },
      ],
      audioLines: [
        'Programmable mRNA and cell therapies compress years of laboratory discovery into months.',
        'Still, phased clinical trials remain indispensable for catching delayed adverse events across diverse populations.',
        'Public trust depends on uncompromising regulatory rigor, not shortcuts disguised as urgency.',
        'Equally vital is health equity—ensuring life-saving biologics do not remain luxury cures for a privileged few.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 giải pháp giúp mở rộng tiếp cận thuốc sinh học đắt đỏ.',
          en: 'Listen and propose one mechanism that expands access to costly biologics.',
        },
      ],
      voicePromptEn: 'While phased clinical trials uphold regulatory rigor against adverse events, tiered licensing advances global health equity.',
      voicePromptVi: 'Trong khi thử nghiệm lâm sàng nhiều giai đoạn giữ vững sự chặt chẽ thẩm định trước biến cố bất lợi, cấp phép phân tầng thúc đẩy công bằng y tế toàn cầu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Quyền riêng tư di truyền & Ranh giới giữa Trị bệnh với Nâng cấp con người!',
        en: 'Day 4: Genetic privacy & Therapy vs. Human Enhancement!',
      },
    },
    {
      dayNumber: 4,
      slug: 'genetic-privacy-therapy-vs-enhancement',
      title: {
        vi: 'Quyền riêng tư Di truyền & Ranh giới Trị liệu vs. Nâng cấp',
        en: 'Genetic Privacy & Therapy vs. Enhancement Ethics',
      },
      subtitle: {
        vi: 'genetic discrimination, enhancement, bioethics, bodily autonomy',
        en: 'Debate the moral boundaries of genomic capability',
      },
      goal: {
        vi: 'Phân biệt rạch ròi giữa điều trị bệnh lý (therapy) và nâng cấp đặc điểm vượt chuẩn sinh học (enhancement), đồng thời phân tích rủi ro phân biệt đối xử gen.',
        en: 'Contrast therapeutic repair with non-medical enhancement while addressing genetic discrimination risks.',
      },
      intro: {
        vi: 'Nếu bảo hiểm hoặc nhà tuyển dụng tiếp cận dữ liệu ADN của bạn, họ có thể tính phí cao hơn hay loại bạn không? Hôm nay bạn luyện lập luận đạo đức y sinh ở cấp độ C1.',
        en: 'If insurers or employers accessed your DNA sequence, could they penalize your coverage? Today you debate genetic privacy and the therapy-versus-enhancement line.',
      },
      vocab: [
        {
          en: 'genetic discrimination',
          ipa: '/dʒəˈnet̬.ɪk dɪˌskrɪm.əˈneɪ.ʃən/',
          vi: 'sự phân biệt đối xử dựa trên thông tin di truyền',
          example: 'Strict statutes are needed to outlaw genetic discrimination in life insurance and hiring.',
          exampleVi: 'Cần có đạo luật nghiêm minh để cấm phân biệt đối xử di truyền trong bảo hiểm nhân thọ và tuyển dụng.',
        },
        {
          en: 'enhancement',
          ipa: '/ɪnˈhæns.mənt/',
          vi: 'sự nâng cấp, cải biến năng lực vượt ngưỡng bình thường (không nhằm chữa bệnh)',
          example: 'Bioethicists worry that commercial enhancement could deepen biological inequality.',
          exampleVi: 'Các nhà đạo đức sinh học lo ngại việc nâng cấp thương mại có thể đào sâu bất bình đẳng sinh học.',
        },
        {
          en: 'informed refusal',
          ipa: '/ɪnˈfɔːrmd rɪˈfjuː.zəl/',
          vi: 'quyền từ chối có hiểu biết (từ chối xét nghiệm hoặc can thiệp y khoa)',
          example: 'Genetic counseling protects both informed consent and a patient’s right to informed refusal.',
          exampleVi: 'Tư vấn di truyền bảo vệ cả sự đồng thuận có hiểu biết lẫn quyền từ chối có hiểu biết của bệnh nhân.',
        },
        {
          en: 'stratification',
          ipa: '/ˌstræt̬.ə.fəˈkeɪ.ʃən/',
          vi: 'sự phân tầng xã hội hoặc sinh học',
          example: 'Unchecked access to costly enhancements risks rigid genetic stratification.',
          exampleVi: 'Tiếp cận thiếu kiểm soát với các gói nâng cấp đắt đỏ có nguy cơ tạo ra sự phân tầng di truyền cứng nhắc.',
        },
      ],
      patterns: [
        {
          en: 'Drawing a clear boundary between therapeutic repair and elective [enhancement] prevents social [stratification] and [genetic discrimination].',
          vi: 'Vẽ ranh giới rõ ràng giữa phục hồi trị liệu và [nâng cấp] tùy chọn giúp ngăn ngừa [phân tầng] xã hội và [phân biệt đối xử di truyền].',
        },
      ],
      pronunciation: [
        {
          sound: 'stratification /ˌstræt̬.ə.fəˈkeɪ.ʃən/ · discrimination /dɪˌskrɪm.əˈneɪ.ʃən/',
          ipa: '/ˌstræt̬.ə.fəˈkeɪ.ʃən · dɪˌskrɪm.əˈneɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm KAY trong "stratification" và âm NAY trong "discrimination", giữ âm /t̬/ nhẹ ở "strati-".',
            en: 'Stress KAY in "stratification" and NAY in "discrimination".',
          },
          example: 'genetic discrimination · stratification · enhancement',
        },
      ],
      audioLines: [
        'As consumer DNA tests multiply, safeguarding raw genomic profiles becomes an urgent civil-rights issue.',
        'Without explicit protections against genetic discrimination, predictive risk scores could penalize healthy applicants.',
        'At the same time, bioethicists debate where healing ends and elective biological enhancement begins.',
        'Unregulated commercial enhancement risks turning wealth disparities into permanent genetic stratification.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu quan điểm ngắn về ranh giới giữa chữa bệnh và nâng cấp gen.',
          en: 'Listen and state your position on where medical therapy ends and enhancement begins.',
        },
      ],
      voicePromptEn: 'Strong safeguards against genetic discrimination and elective enhancement keep precision medicine focused on healing rather than stratification.',
      voicePromptVi: 'Các rào chắn vững chắc chống phân biệt đối xử di truyền và nâng cấp tùy chọn giúp y học chính xác tập trung vào chữa bệnh thay vì phân tầng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói tổng hợp 1 phút về Đổi mới Sinh học Có trách nhiệm!',
        en: 'Day 5: 1-minute synthesis on Responsible Biomedical Innovation!',
      },
    },
    {
      dayNumber: 5,
      slug: 'bioethics-innovation-synthesis',
      title: {
        vi: 'Tổng hợp C1: Cân bằng Đột phá Sinh học & Đạo đức Y sinh',
        en: 'C1 Synthesis: Balancing Biotech Breakthroughs & Bioethics',
      },
      subtitle: {
        vi: 'moratorium, oversight, equitable access, beneficence',
        en: 'Deliver a balanced 1-minute bioethics keynote summary',
      },
      goal: {
        vi: 'Tổng hợp toàn bộ chủ đề y học chính xác, CRISPR, thử nghiệm lâm sàng và đạo đức y sinh thành bài nói 1 phút chuẩn C1.',
        en: 'Synthesize genomics, CRISPR boundaries, clinical rigor, and bioethics into a cohesive 1-minute talk.',
      },
      intro: {
        vi: 'Khoa học sinh học tiến nhanh hơn tốc độ ban hành luật. Hôm nay bạn luyện bài nói 1 phút thể hiện tư duy nhân văn và kỷ luật khoa học của công dân toàn cầu trình độ C1.',
        en: 'Biotech advances faster than legislation. Today you deliver a 1-minute C1 synthesis balancing scientific ambition with ethical stewardship.',
      },
      vocab: [
        {
          en: 'beneficence',
          ipa: '/bəˈnef.ə.səns/',
          vi: 'nguyên tắc làm điều thiện / đặt lợi ích bệnh nhân lên hàng đầu',
          example: 'Medical bioethics rests on beneficence, non-maleficence, autonomy, and justice.',
          exampleVi: 'Đạo đức y sinh dựa trên bốn trụ cột: làm điều thiện, không gây hại, tôn trọng tự chủ và công bằng.',
        },
        {
          en: 'moratorium',
          ipa: '/ˌmɔːr.əˈtɔːr.i.əm/',
          vi: 'lệnh tạm hoãn chính thức (để chờ đánh giá an toàn và đồng thuận xã hội)',
          example: 'Scientists proposed a global moratorium on heritable embryo editing until safety is proven.',
          exampleVi: 'Giới khoa học đề xuất lệnh tạm hoãn toàn cầu đối với chỉnh sửa phôi thai di truyền cho đến khi chứng minh được độ an toàn.',
        },
        {
          en: 'transparent',
          ipa: '/trænsˈper.ənt/',
          vi: 'minh bạch, công khai đầy đủ dữ liệu',
          example: 'Pre-registering clinical trial protocols ensures transparent reporting of negative results.',
          exampleVi: 'Đăng ký trước đề cương thử nghiệm lâm sàng bảo đảm công bố minh bạch cả những kết quả âm tính.',
        },
        {
          en: 'steward',
          ipa: '/ˈstuː.ɚd/',
          vi: 'người gìn giữ, điều phối có trách nhiệm',
          example: 'Public institutions must steward genomic biobanks for collective health rather than private monopolies.',
          exampleVi: 'Các thiết chế công cần điều phối ngân hàng gen vì sức khỏe cộng đồng thay vì độc quyền tư nhân.',
        },
      ],
      patterns: [
        {
          en: 'Anchored in [beneficence] and [transparent] oversight, biotech can accelerate somatic cures while maintaining a [moratorium] on risky germline edits.',
          vi: 'Neo giữ trên nguyên tắc [làm điều thiện] và giám sát [minh bạch], công nghệ sinh học có thể đẩy nhanh liệu pháp soma trong khi giữ [lệnh tạm hoãn] với chỉnh sửa dòng mầm rủi ro.',
        },
      ],
      pronunciation: [
        {
          sound: 'beneficence /bəˈnef.ə.səns/ · moratorium /ˌmɔːr.əˈtɔːr.i.əm/',
          ipa: '/bəˈnef.ə.səns · ˌmɔːr.əˈtɔːr.i.əm/',
          tip: {
            vi: 'Nhấn âm NEF trong "beneficence" (buh-NEF-uh-suhns) và âm TOR trong "moratorium".',
            en: 'Stress NEF in "beneficence" and TOR in "moratorium".',
          },
          example: 'beneficence · moratorium · transparent',
        },
      ],
      audioLines: [
        'Precision medicine and CRISPR gene editing represent one of humanity’s most hopeful frontiers against inherited disease.',
        'Yet capability never automatically confers ethical legitimacy without rigorous clinical trials and transparent governance.',
        'Holding a firm moratorium on heritable germline enhancement protects future generations while somatic cures advance.',
        'Guided by beneficence and health equity, biotechnology can heal broadly without deepening social stratification.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm bài tổng hợp 1 phút với ngữ điệu trang trọng, giàu tính thuyết phục học thuật.',
          en: 'Record the 1-minute synthesis with measured, authoritative academic delivery.',
        },
      ],
      voicePromptEn: 'Guided by beneficence and health equity, we can advance somatic precision medicine while holding a firm moratorium on germline enhancement.',
      voicePromptVi: 'Được dẫn dắt bởi nguyên tắc làm điều thiện và công bằng y tế, chúng ta có thể thúc đẩy y học chính xác tế bào soma trong khi giữ lệnh tạm hoãn nghiêm ngặt với nâng cấp dòng mầm.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — trả lời nhanh câu hỏi hóc búa về y sinh & đạo đức!',
        en: 'Day 6: 8-second Speed Drill on biotech & bioethics dilemmas!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week320-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Y học Chính xác & Đạo đức Y sinh',
        en: 'Speed Drill: Precision Medicine & Bioethics',
      },
      subtitle: {
        vi: 'Phản hồi sắc bén về gen, CRISPR và công bằng y tế trong 8 giây',
        en: 'Deliver sharp bioethical responses in 8 seconds',
      },
      goal: {
        vi: 'Trả lời dứt khoát các câu hỏi phản biện về an toàn thử nghiệm lâm sàng, bảo vệ dữ liệu ADN và phân biệt soma/dòng mầm.',
        en: 'Answer tough questions on trial safety, DNA privacy, and somatic vs. germline limits within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill tuần 320! Hãy trình bày quan điểm y sinh rõ ràng, cân bằng giữa lợi ích điều trị và trách nhiệm đạo đức trong 8 giây.',
        en: 'Time for Week 320 Speed Drill! Balance medical promise and ethical responsibility cleanly within 8 seconds per prompt.',
      },
      vocab: [
        {
          en: 'cohort',
          ipa: '/ˈkoʊ.hɔːrt/',
          vi: 'nhóm đối tượng nghiên cứu có chung đặc điểm',
          example: 'Diverse patient cohorts ensure dosage guidelines hold across populations.',
          exampleVi: 'Các nhóm đối tượng đa dạng bảo đảm hướng dẫn liều lượng đúng trên nhiều quần thể.',
        },
        {
          en: 'irreversible',
          ipa: '/ˌɪr.ɪˈvɝː.sə.bəl/',
          vi: 'không thể đảo ngược',
          example: 'Germline errors introduce irreversible changes into the human gene pool.',
          exampleVi: 'Sai sót ở dòng mầm đưa vào vốn gen nhân loại những biến đổi không thể đảo ngược.',
        },
        {
          en: 'watchdog',
          ipa: '/ˈwɑːtʃ.dɔːɡ/',
          vi: 'cơ quan / tổ chức giám sát độc lập',
          example: 'Independent ethics watchdogs inspect biobank consent records annually.',
          exampleVi: 'Các cơ quan giám sát đạo đức độc lập thanh tra hồ sơ đồng thuận ngân hàng gen hằng năm.',
        },
        {
          en: 'compassionate use',
          ipa: '/kəmˈpæʃ.ən.ət juːs/',
          vi: 'sử dụng thuốc thử nghiệm vì mục đích nhân đạo (cho bệnh nhân nguy kịch hết lựa chọn)',
          example: 'Compassionate use frameworks grant critically ill patients monitored access before full approval.',
          exampleVi: 'Cơ chế sử dụng nhân đạo cho phép bệnh nhân nguy kịch tiếp cận có giám sát trước khi thuốc được duyệt chính thức.',
        },
      ],
      patterns: [
        {
          en: 'Even under [compassionate use], diverse trial [cohorts] and [watchdog] oversight protect patients from [irreversible] harm.',
          vi: 'Ngay cả trong diện [sử dụng nhân đạo], [nhóm nghiên cứu] đa dạng và giám sát [độc lập] giúp bảo vệ bệnh nhân khỏi tổn hại [không thể đảo ngược].',
        },
      ],
      pronunciation: [
        {
          sound: 'cohort /ˈkoʊ.hɔːrt/ · irreversible /ˌɪr.ɪˈvɝː.sə.bəl/',
          ipa: '/ˈkoʊ.hɔːrt · ˌɪr.ɪˈvɝː.sə.bəl/',
          tip: {
            vi: 'Đọc rõ âm /h/ trong "cohort" (KOH-hort) và nhấn âm VUR trong "irreversible".',
            en: 'Keep the /h/ audible in "cohort" and stress VUR in "irreversible".',
          },
          example: 'cohort · irreversible · compassionate use',
        },
      ],
      audioLines: [
        'When asked why precision medicine outperforms generic drugs, cite biomarkers and higher efficacy.',
        'When challenged on CRISPR embryos, distinguish non-heritable somatic cures from irreversible germline edits.',
        'When discussing DNA databases, link genomic privacy directly to outlawing genetic discrimination.',
        'Speak concisely with steady pace and unmistakable ethical clarity.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây mỗi câu.',
          en: 'Finish all 3 Speed Drill questions within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Diverse trial cohorts and independent watchdogs keep rapid genomic innovation aligned with patient safety and health equity.',
      voicePromptVi: 'Các nhóm thử nghiệm đa dạng và cơ quan giám sát độc lập giữ cho đổi mới hệ gen song hành với an toàn bệnh nhân và công bằng y tế.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội đồng Đạo đức Lâm sàng cùng Tiến sĩ Priya Nair!',
        en: 'Day 7: Role-play a Bioethics Advisory Panel with Dr. Priya Nair!',
      },
      speedDrill: [
        {
          id: 'w320-sd1',
          promptEn: 'A startup wants to skip Phase III trials for an mRNA cancer vaccine because Phase II results look promising. How do you respond?',
          promptVi: 'Một startup muốn bỏ qua thử nghiệm giai đoạn III cho vắc-xin ung thư mRNA vì kết quả giai đoạn II khả quan. Bạn phản hồi sao?',
          sampleAnswerEn: 'We cannot sacrifice regulatory rigor—larger Phase III cohorts are essential to catch rare adverse events before wide release.',
          sampleAnswerVi: 'Ta không thể hy sinh sự chặt chẽ thẩm định—nhóm đối tượng giai đoạn III lớn hơn là bắt buộc để phát hiện biến cố bất lợi hiếm gặp trước khi phát hành rộng rãi.',
          targetSeconds: 8,
        },
        {
          id: 'w320-sd2',
          promptEn: 'Why do bioethicists treat CRISPR germline edits so differently from somatic blood therapies?',
          promptVi: 'Vì sao giới đạo đức y sinh đối xử khác hẳn giữa chỉnh sửa dòng mầm CRISPR và liệu pháp máu tế bào soma?',
          sampleAnswerEn: 'Somatic therapies treat one consenting patient, whereas germline edits risk irreversible off-target effects across future generations.',
          sampleAnswerVi: 'Liệu pháp soma chỉ chữa cho một bệnh nhân đồng thuận, còn chỉnh sửa dòng mầm có nguy cơ tác động ngoài mục tiêu không thể đảo ngược qua nhiều thế hệ.',
          targetSeconds: 8,
        },
        {
          id: 'w320-sd3',
          promptEn: 'What makes a patient’s genomic profile uniquely sensitive compared to a normal password?',
          promptVi: 'Điều gì khiến hồ sơ hệ gen của bệnh nhân nhạy cảm đặc biệt so với một mật khẩu thông thường?',
          sampleAnswerEn: 'You cannot change your DNA if leaked, and breaches expose relatives too—demanding strict bans on genetic discrimination.',
          sampleAnswerVi: 'Bạn không thể đổi ADN nếu bị lộ, và sự cố còn ảnh hưởng cả người thân—đòi hỏi lệnh cấm nghiêm ngặt nạn phân biệt đối xử di truyền.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week320-roleplay',
      title: {
        vi: 'Nhập vai: Phiên họp Hội đồng Tư vấn Đạo đức Y sinh',
        en: 'Role-Play: Bioethics & Clinical Advisory Panel',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Tiến sĩ Priya Nair về thử nghiệm liệu pháp gen',
        en: '6-turn clinical ethics review with Dr. Priya Nair',
      },
      goal: {
        vi: 'Thuyết phục hội đồng phê duyệt thử nghiệm lâm sàng liệu pháp gen soma thông qua cam kết an toàn, bảo mật ADN và tiếp cận công bằng.',
        en: 'Secure advisory panel support for a somatic gene therapy trial via rigorous safety, privacy, and equity commitments.',
      },
      intro: {
        vi: 'Bạn là Giám đốc Y khoa trình bày đề án thử nghiệm liệu pháp chỉnh sửa gen cho bệnh hiếm trước Tiến sĩ Priya Nair (Chủ tịch Hội đồng Đạo đức). Hãy giải đáp thuyết phục từng câu hỏi chuyên sâu.',
        en: 'As Clinical Director, you present a rare-disease gene-editing trial proposal to Ethics Chair Dr. Priya Nair. Address her safety, privacy, and equity questions rigorously.',
      },
      vocab: [
        {
          en: 'protocol',
          ipa: '/ˈproʊ.t̬ə.kɑːl/',
          vi: 'đề cương, quy trình chuẩn mực của thử nghiệm lâm sàng',
          example: 'The revised trial protocol adds biweekly genomic monitoring for off-target mutations.',
          exampleVi: 'Đề cương thử nghiệm sửa đổi bổ sung theo dõi hệ gen hai tuần một lần để phát hiện đột biến ngoài mục tiêu.',
        },
        {
          en: 'biobank',
          ipa: '/ˈbaɪ.oʊ.bæŋk/',
          vi: 'ngân hàng mẫu sinh học và dữ liệu gen',
          example: 'Donor samples stay encrypted inside a nonprofit hospital biobank.',
          exampleVi: 'Mẫu của người hiến tặng được mã hóa lưu giữ trong ngân hàng sinh học phi lợi nhuận của bệnh viện.',
        },
        {
          en: 'longitudinal',
          ipa: '/ˌlɑːn.dʒəˈtuː.dən.əl/',
          vi: 'theo dõi dọc dài hạn qua nhiều năm',
          example: 'Ten-year longitudinal follow-up confirms whether therapeutic gains remain durable.',
          exampleVi: 'Theo dõi dọc mười năm xác nhận liệu hiệu quả điều trị có duy trì bền vững hay không.',
        },
        {
          en: 'patent pool',
          ipa: '/ˈpæt.ənt puːl/',
          vi: 'quỹ chia sẻ bằng sáng chế (giúp sản xuất thuốc giá hợp lý cho nước đang phát triển)',
          example: 'Joining an international patent pool lowers manufacturing barriers in low-income regions.',
          exampleVi: 'Tham gia quỹ chia sẻ bằng sáng chế quốc tế giúp hạ rào cản sản xuất tại các khu vực thu nhập thấp.',
        },
      ],
      patterns: [
        {
          en: 'Our [protocol] embeds ten-year [longitudinal] monitoring, encrypted [biobank] custody, and a [patent pool] commitment for access.',
          vi: '[Đề cương] của chúng tôi tích hợp theo dõi [dọc dài hạn] mười năm, lưu trữ [ngân hàng sinh học] mã hóa và cam kết [chia sẻ sáng chế] để bảo đảm tiếp cận.',
        },
      ],
      pronunciation: [
        {
          sound: 'longitudinal /ˌlɑːn.dʒəˈtuː.dən.əl/ · protocol /ˈproʊ.t̬ə.kɑːl/',
          ipa: '/ˌlɑːn.dʒəˈtuː.dən.əl · ˈproʊ.t̬ə.kɑːl/',
          tip: {
            vi: 'Nhấn âm TOO trong "longitudinal" (lon-juh-TOO-duh-nuhl) và âm PRO trong "protocol".',
            en: 'Stress TOO in "longitudinal" and PRO in "protocol".',
          },
          example: 'longitudinal · protocol · biobank',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Dr. Nair', text: 'Your somatic CRISPR candidate looks encouraging—how does your protocol safeguard participants from off-target effects?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'We screen biomarkers first, enforce independent adverse-event monitoring, and commit to ten-year longitudinal follow-up.' },
        { speaker: 'A', speakerLabel: 'Dr. Nair', text: 'And given how sensitive genomic sequencing records are, how do you prevent genetic discrimination?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Patient DNA stays segregated in an encrypted hospital biobank with strict informed consent and zero commercial resale.' },
        { speaker: 'A', speakerLabel: 'Dr. Nair', text: 'Finally, if regulatory rigor confirms efficacy, how do you prevent price barriers from undermining health equity?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Through tiered regional pricing and a voluntary patent pool so underserved clinics can deliver the therapy sustainably.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại với Tiến sĩ Priya Nair và tự đánh giá lập luận y sinh.',
          en: 'Complete all 6 turns with Dr. Priya Nair and review your bioethical reasoning.',
        },
      ],
      voicePromptEn: 'Our somatic protocol pairs longitudinal safety tracking and encrypted biobank governance with a patent pool for global health equity.',
      voicePromptVi: 'Đề cương tế bào soma của chúng tôi kết hợp theo dõi an toàn dài hạn và quản trị ngân hàng sinh học mã hóa với quỹ chia sẻ sáng chế vì công bằng y tế toàn cầu.',
      nextDayTeaser: {
        vi: 'Tuần 321: Năng lượng tái tạo, Lưới điện thông minh & Lưu trữ!',
        en: 'Week 321: Renewable Energy, Smart Grids & Storage!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên họp thẩm định đề án thử nghiệm liệu pháp gen bệnh hiếm cùng Tiến sĩ Priya Nair (Chủ tịch Hội đồng Đạo đức).',
          en: 'Bioethics panel review with Chair Dr. Priya Nair for a rare-disease somatic gene therapy trial.',
        },
        partnerName: 'Dr. Nair',
        learnerRole: 'Giám đốc Y khoa (Clinical Director)',
        lines: [
          {
            speaker: 'partner',
            en: 'Your precision medicine proposal targets a devastating blood disorder. First, confirm clearly: does this trial involve somatic cells only, and how do you guard against off-target effects?',
            vi: 'Đề xuất y học chính xác của bạn nhắm vào một rối loạn máu nghiêm trọng. Trước tiên hãy xác nhận rõ: thử nghiệm này chỉ tác động tế bào soma thôi chứ, và các bạn phòng ngừa cắt nhầm ngoài mục tiêu ra sao?',
          },
          {
            speaker: 'learner',
            en: 'Yes—strictly non-heritable somatic editing, respecting the moratorium on germline edits. Our protocol uses validated biomarkers and ten-year longitudinal monitoring for adverse events.',
            vi: 'Vâng—chỉ chỉnh sửa tế bào soma không di truyền, tuân thủ lệnh tạm hoãn chỉnh sửa dòng mầm. Đề cương dùng dấu ấn sinh học kiểm chứng và theo dõi dài hạn mười năm phát hiện biến cố bất lợi.',
            hint: {
              vi: 'Dùng "somatic", "moratorium", "germline", "protocol", "biomarkers", "longitudinal".',
              en: 'Use "somatic", "moratorium", "germline", "protocol", "biomarkers", and "longitudinal".',
            },
          },
          {
            speaker: 'partner',
            en: 'Reassuring. Next, you run whole-genomic sequencing on every volunteer. How do you protect them from future genetic discrimination?',
            vi: 'Yên tâm hơn rồi. Tiếp theo, các bạn giải trình tự toàn hệ gen cho mọi tình nguyện viên. Làm sao bảo vệ họ khỏi phân biệt đối xử di truyền trong tương lai?',
          },
          {
            speaker: 'learner',
            en: 'Records are de-identified inside an encrypted nonprofit biobank with explicit informed consent and strict prohibitions on insurer or employer sharing.',
            vi: 'Hồ sơ được tách định danh trong ngân hàng sinh học phi lợi nhuận mã hóa với sự đồng thuận minh bạch và cấm tuyệt đối chia sẻ cho hãng bảo hiểm hay nhà tuyển dụng.',
            hint: {
              vi: 'Dùng "biobank", "informed consent", "genetic discrimination".',
              en: 'Reference "biobank", "informed consent", and safeguards against "genetic discrimination".',
            },
          },
          {
            speaker: 'partner',
            en: 'One ethical concern remains: if this therapy wins approval, million-dollar price tags often leave low-income clinics behind. How will you uphold beneficence and equity?',
            vi: 'Còn một băn khoăn đạo đức: nếu liệu pháp được duyệt, mức giá hàng triệu đô thường bỏ lại các phòng khám thu nhập thấp. Bạn giữ nguyên tắc làm điều thiện và công bằng thế nào?',
          },
          {
            speaker: 'learner',
            en: 'We are pairing regulatory rigor with tiered pricing and a voluntary patent pool so public health systems achieve genuine health equity without delaying access.',
            vi: 'Chúng tôi kết hợp thẩm định chặt chẽ với định giá phân tầng và quỹ chia sẻ sáng chế tự nguyện để hệ thống y tế công đạt công bằng thực chất mà không chậm trễ tiếp cận.',
            hint: {
              vi: 'Dùng "regulatory rigor", "patent pool", "health equity".',
              en: 'Use "regulatory rigor", "patent pool", and "health equity".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w320-c1',
          label: { vi: 'Độ chính xác thuật ngữ y sinh C1', en: 'C1 Biomedical & Ethics Precision' },
          description: { vi: 'Phân biệt rõ "somatic" và "germline", dùng đúng "biomarker", "longitudinal", "biobank".', en: 'Contrasted somatic vs. germline clearly using accurate clinical terms.' },
          maxPoints: 5,
        },
        {
          id: 'w320-c2',
          label: { vi: 'Tư duy đạo đức & công bằng y tế', en: 'Ethical Rigor & Equity Solutions' },
          description: { vi: 'Đưa ra cam kết bảo mật dữ liệu gen và cơ chế giảm giá tiếp cận khả thi.', en: 'Proposed concrete genetic privacy and patent-pool equity mechanisms.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

const WEEK_321 = buildWeekLessons({
  weekNumber: 321,
  level: 'Level B2→C1',
  weekTitleVi: 'Năng lượng tái tạo, Lưới điện thông minh & Lưu trữ',
  weekTitleEn: 'Renewable Energy, Smart Grids & Storage',
  days: [
    {
      dayNumber: 1,
      slug: 'decarbonization-intermittency-baseload',
      title: {
        vi: 'Khử các-bon, Tính gián đoạn & Công suất nền',
        en: 'Decarbonization, Intermittency & Baseload Power',
      },
      subtitle: {
        vi: 'decarbonization, intermittency, baseload, capacity factor',
        en: 'Analyze why clean generation requires system-level balancing',
      },
      goal: {
        vi: 'Giải thích thách thức tính gián đoạn của điện mặt trời, điện gió và vai trò của công suất nền trong lộ trình khử các-bon.',
        en: 'Explain renewable intermittency, capacity factor, and baseload reliability during grid decarbonization.',
      },
      intro: {
        vi: 'Lắp đặt thật nhiều tấm pin mặt trời mới chỉ là nửa câu chuyện; lưới điện đòi hỏi cung và cầu phải cân bằng từng giây. Hôm nay bạn nắm vững thuật ngữ C1 về hệ thống năng lượng sạch.',
        en: 'Installing solar panels is only half the transition; power grids must balance supply and demand second by second. Today you master C1 vocabulary for clean energy systems.',
      },
      vocab: [
        {
          en: 'decarbonization',
          ipa: '/diːˌkɑːr.bə.nəˈzeɪ.ʃən/',
          vi: 'quá trình khử các-bon (cắt giảm phát thải khí nhà kính khỏi hệ thống năng lượng)',
          example: 'Rapid power-sector decarbonization unlocks clean electrification across transport and industry.',
          exampleVi: 'Khử các-bon nhanh chóng trong ngành điện mở đường cho điện khí hóa sạch ở giao thông và công nghiệp.',
        },
        {
          en: 'intermittency',
          ipa: '/ˌɪn.tɚˈmɪt.ən.si/',
          vi: 'tính gián đoạn, biến thiên theo thời tiết (mây che, lặng gió)',
          example: 'Grid operators manage solar intermittency by pairing regional wind corridors with storage.',
          exampleVi: 'Đơn vị vận hành lưới xử lý tính gián đoạn của điện mặt trời bằng cách ghép hành lang điện gió với lưu trữ.',
        },
        {
          en: 'baseload',
          ipa: '/ˈbeɪs.loʊd/',
          vi: 'phụ tải nền / nguồn điện nền vận hành ổn định liên tục 24/7',
          example: 'Geothermal and hydro assets provide clean baseload generation when skies turn overcast.',
          exampleVi: 'Địa nhiệt và thủy điện cung cấp nguồn phát nền sạch ngay cả khi bầu trời nhiều mây.',
        },
        {
          en: 'capacity factor',
          ipa: '/kəˈpæs.ə.t̬i ˈfæk.tɚ/',
          vi: 'hệ số công suất (tỷ lệ sản lượng thực tế so với công suất thiết kế tối đa)',
          example: 'Offshore wind turbines achieve a markedly higher capacity factor than inland installations.',
          exampleVi: 'Tua-bin điện gió ngoài khơi đạt hệ số công suất cao hơn hẳn so với các tổ hợp trên đất liền.',
        },
      ],
      patterns: [
        {
          en: 'Because weather-driven [intermittency] lowers the [capacity factor] of solar farms, [decarbonization] depends on firm [baseload] or storage backups.',
          vi: 'Vì [tính gián đoạn] theo thời tiết làm giảm [hệ số công suất] của điện mặt trời, [khử các-bon] phụ thuộc vào nguồn [phụ tải nền] vững chắc hoặc lưu trữ dự phòng.',
        },
      ],
      pronunciation: [
        {
          sound: 'intermittency /ˌɪn.tɚˈmɪt.ən.si/ · decarbonization /diːˌkɑːr.bə.nəˈzeɪ.ʃən/',
          ipa: '/ˌɪn.tɚˈmɪt.ən.si · diːˌkɑːr.bə.nəˈzeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm MIT trong "intermittency" (in-ter-MIT-uhn-see) và âm ZAY trong "decarbonization".',
            en: 'Stress MIT in "intermittency" and ZAY in "decarbonization".',
          },
          example: 'intermittency · decarbonization · baseload',
        },
      ],
      audioLines: [
        'Clean energy costs have plummeted, turning rapid grid decarbonization into an economic opportunity as well as a climate imperative.',
        'However, wind and solar introduce natural intermittency that fluctuates across hours and seasons.',
        'Unlike steady baseload plants, variable renewables show a lower capacity factor when weather turns calm or cloudy.',
        'Modern grid planners therefore pair cheap renewables with firm clean power, smart interconnections, and flexible storage.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích và giải thích vì sao hệ số công suất (capacity factor) quan trọng khi quy hoạch lưới điện.',
          en: 'Listen and explain why capacity factor matters in clean grid planning.',
        },
      ],
      voicePromptEn: 'Managing solar intermittency requires pairing variable renewables with clean baseload resources and high-capacity-factor wind.',
      voicePromptVi: 'Quản lý tính gián đoạn của điện mặt trời đòi hỏi kết hợp nguồn tái tạo biến thiên với nguồn nền sạch và điện gió có hệ số công suất cao.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe hiểu về Lưới điện thông minh (Smart Grids) & Phản ứng phụ tải!',
        en: 'Day 2: Listening lab on Smart Grids & Demand Response!',
      },
    },
    {
      dayNumber: 2,
      slug: 'smart-grids-bidirectional-demand-response',
      title: {
        vi: 'Lưới điện Thông minh, Dòng điện Hai chiều & Phản ứng Phụ tải',
        en: 'Smart Grids, Bidirectional Flow & Demand Response',
      },
      subtitle: {
        vi: 'smart grid, bidirectional, demand response, grid inertia',
        en: 'Understand how digital telemetry keeps voltage and frequency stable',
      },
      goal: {
        vi: 'Nghe phân tích cách lưới điện thông minh điều phối dòng điện hai chiều từ mái nhà người dân và cân bằng tần số thời gian thực.',
        en: 'Explain bidirectional smart-grid orchestration and demand-response balancing via a listening quiz.',
      },
      intro: {
        vi: 'Lưới điện thế kỷ 20 chỉ đẩy điện một chiều từ nhà máy lớn tới ổ cắm. Lưới điện thông minh biến hàng triệu mái nhà và xe điện thành nút phát-lưu trữ chủ động. Hôm nay bạn luyện nghe và làm quiz 3 câu.',
        en: 'Twentieth-century grids pushed power one way from giant turbines to outlets. Smart grids turn rooftops and EVs into active, two-way nodes. Today you tackle a listening quiz.',
      },
      vocab: [
        {
          en: 'smart grid',
          ipa: '/smɑːrt ɡrɪd/',
          vi: 'lưới điện thông minh (dùng cảm biến số và tự động hóa điều tiết dòng điện)',
          example: 'A digitized smart grid detects transformer faults and reroutes power within milliseconds.',
          exampleVi: 'Lưới điện thông minh số hóa phát hiện lỗi biến áp và chuyển hướng dòng điện chỉ trong vài mili-giây.',
        },
        {
          en: 'bidirectional',
          ipa: '/ˌbaɪ.dɪˈrek.ʃən.əl/',
          vi: 'hai chiều (vừa nhận điện vừa phát trả ngược lên lưới)',
          example: 'Bidirectional EV chargers let parked vehicles feed emergency power back into homes.',
          exampleVi: 'Bộ sạc xe điện hai chiều cho phép xe đang đỗ cấp ngược điện khẩn cấp vào nhà.',
        },
        {
          en: 'demand response',
          ipa: '/dɪˈmænd rɪˈspɑːns/',
          vi: 'chương trình điều chỉnh phản ứng phụ tải (giảm hoặc dời giờ dùng điện cao điểm)',
          example: 'Automated demand response shifts commercial cooling loads away from evening peak prices.',
          exampleVi: 'Phản ứng phụ tải tự động dời tải làm mát thương mại ra khỏi khung giờ giá điện cao điểm buổi tối.',
        },
        {
          en: 'frequency stability',
          ipa: '/ˈfriː.kwən.si stəˈbɪl.ə.t̬i/',
          vi: 'độ ổn định tần số lưới điện (giữ chuẩn 50/60 Hz liên tục)',
          example: 'Grid-forming inverters help preserve frequency stability as spinning coal turbines retire.',
          exampleVi: 'Biến tần tạo lưới giúp duy trì độ ổn định tần số khi các tua-bin than quay dần nghỉ hưu.',
        },
      ],
      patterns: [
        {
          en: 'With [bidirectional] metering and automated [demand response], a [smart grid] safeguards [frequency stability] during evening peaks.',
          vi: 'Với đo đếm [hai chiều] và [phản ứng phụ tải] tự động, [lưới điện thông minh] bảo vệ [độ ổn định tần số] trong giờ cao điểm tối.',
        },
      ],
      pronunciation: [
        {
          sound: 'bidirectional /ˌbaɪ.dɪˈrek.ʃən.əl/ · frequency /ˈfriː.kwən.si/',
          ipa: '/ˌbaɪ.dɪˈrek.ʃən.əl · ˈfriː.kwən.si/',
          tip: {
            vi: 'Đọc âm đầu /baɪ/ (bye) trong "bidirectional" và nhấn âm REK; giữ 3 âm tiết cho "frequency" (FREE-kwuhn-see).',
            en: 'Start "bidirectional" with /baɪ/ and stress REK; keep "frequency" to three crisp syllables: FREE-kwuhn-see.',
          },
          example: 'bidirectional · demand response · frequency stability',
        },
      ],
      audioLines: [
        'Legacy power networks relied on centralized generators pushing electricity one way to passive consumers.',
        'Modern smart grids manage bidirectional flows as rooftop solar panels and electric vehicles both draw and export power.',
        'Instead of firing up costly gas plants during evening spikes, demand response incentivizes smart appliances to pause briefly.',
        'Real-time sensors and grid-forming inverters maintain strict frequency stability across millions of distributed nodes.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn giải thích vận hành lưới điện thông minh và hoàn thành quiz 3 câu.',
          en: 'Listen to the smart-grid explanation and complete the 3-item quiz.',
        },
      ],
      voicePromptEn: 'A resilient smart grid orchestrates bidirectional power flows and demand response to protect frequency stability.',
      voicePromptVi: 'Một lưới điện thông minh bền vững điều phối dòng điện hai chiều và phản ứng phụ tải để bảo vệ độ ổn định tần số.',
      nextDayTeaser: {
        vi: 'Ngày 3: Pin quy mô lưới, Thủy điện tích năng & Lưu trữ dài hạn!',
        en: 'Day 3: Utility-scale batteries, pumped hydro & long-duration storage!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn phân tích về lưới điện thông minh và chọn đáp án chính xác.',
          en: 'Listen to each smart-grid segment and select the accurate answer.',
        },
        items: [
          {
            id: 'w321-d2-q1',
            audioText: 'Modern smart grids handle bidirectional electricity flows because rooftop solar arrays and parked EVs can feed surplus power back into neighborhood lines.',
            question: {
              vi: 'Vì sao lưới điện hiện đại cần thiết kế dòng điện hai chiều (bidirectional)?',
              en: 'Why do modern grids require bidirectional power management?',
            },
            options: [
              'Because consumers only use electricity between midnight and sunrise',
              'Because solar rooftops and EVs both consume and export electricity back to the grid',
              'Because underground copper cables no longer carry alternating current',
              'Because power stations refuse to meter industrial factories',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Hộ dân có điện mặt trời mái nhà và xe điện vừa tiêu thụ vừa phát điện dư ngược lại lưới.',
              en: 'Rooftop solar and EVs act as both consumers and exporters of electricity.',
            },
          },
          {
            id: 'w321-d2-q2',
            audioText: 'Demand response flattens evening peaks by paying or automating flexible users—like cold storage warehouses—to trim load during tight grid hours.',
            question: {
              vi: 'Cơ chế "demand response" giúp tránh quá tải giờ cao điểm bằng cách nào?',
              en: 'How does demand response ease strain during peak grid hours?',
            },
            options: [
              'By encouraging flexible loads to shift or pause consumption temporarily',
              'By disconnecting hospital emergency rooms every evening',
              'By doubling coal burning at midday regardless of demand',
              'By banning smart thermostats in residential buildings',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Phản ứng phụ tải điều phối hoặc khuyến khích các phụ tải linh hoạt tạm giảm hoặc dời giờ dùng điện khỏi khung cao điểm.',
              en: 'It shifts or trims flexible demand during peak grid stress periods.',
            },
          },
          {
            id: 'w321-d2-q3',
            audioText: 'Grid-forming inverters paired with real-time telemetry safeguard frequency stability even as traditional rotating steam turbines retire.',
            question: {
              vi: 'Thiết bị nào hỗ trợ giữ ổn định tần số lưới điện khi các tua-bin nhiệt điện truyền thống ngừng hoạt động?',
              en: 'What helps preserve frequency stability as rotating thermal turbines retire?',
            },
            options: [
              'Manual paper billing ledgers at regional substations',
              'Grid-forming inverters combined with real-time telemetry',
              'Disconnecting all battery banks from transmission corridors',
              'Running diesel backup generators continuously in every home',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Biến tần tạo lưới kết hợp dữ liệu đo lường thời gian thực giúp giữ ổn định tần số.',
              en: 'Grid-forming inverters and real-time telemetry maintain frequency stability.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'energy-storage-long-duration',
      title: {
        vi: 'Công nghệ Lưu trữ: Pin Quy mô Lưới, Thủy điện Tích năng & Hydro Xanh',
        en: 'Energy Storage: Utility Batteries, Pumped Hydro & Green Hydrogen',
      },
      subtitle: {
        vi: 'utility-scale storage, pumped hydro, green hydrogen, arbitrage',
        en: 'Match storage duration to hourly versus seasonal grid gaps',
      },
      goal: {
        vi: 'Phân biệt vai trò của pin lithium/LFP (4–8 giờ) với lưu trữ dài hạn như thủy điện tích năng và hydro xanh.',
        en: 'Contrast short-duration utility batteries with long-duration options like pumped hydro and green hydrogen.',
      },
      intro: {
        vi: 'Pin hóa học rất giỏi bù đắp khoảng trống vài tiếng buổi tối, nhưng khi trời lặng gió suốt một tuần mùa đông, ta cần lưu trữ dài hạn. Hôm nay bạn luyện so sánh các công nghệ lưu trữ năng lượng.',
        en: 'Lithium batteries excel at bridging four-hour evening peaks, yet multi-day winter wind lulls require long-duration storage. Today you compare storage technologies at C1 level.',
      },
      vocab: [
        {
          en: 'utility-scale',
          ipa: '/juːˈtɪl.ə.t̬i skeɪl/',
          vi: 'quy mô lưới điện công nghiệp (hàng chục đến hàng nghìn megawatt)',
          example: 'Utility-scale LFP battery parks now charge during noon surpluses and discharge after sunset.',
          exampleVi: 'Các tổ hợp pin LFP quy mô lưới hiện sạc vào giờ dư thừa buổi trưa và phát lại sau hoàng hôn.',
        },
        {
          en: 'pumped hydro',
          ipa: '/pʌmpt ˈhaɪ.droʊ/',
          vi: 'thủy điện tích năng (bơm nước lên hồ cao khi dư điện, xả phát điện khi thiếu)',
          example: 'Pumped hydro still accounts for the vast majority of global bulk energy storage.',
          exampleVi: 'Thủy điện tích năng vẫn chiếm phần lớn tổng dung lượng lưu trữ năng lượng quy mô lớn toàn cầu.',
        },
        {
          en: 'green hydrogen',
          ipa: '/ɡriːn ˈhaɪ.drə.dʒən/',
          vi: 'hydro xanh (điện phân nước bằng điện tái tạo, không phát thải các-bon)',
          example: 'Green hydrogen targets hard-to-abate sectors like steelmaking and seasonal backup.',
          exampleVi: 'Hydro xanh nhắm vào các ngành khó giảm phát thải như luyện thép và dự phòng theo mùa.',
        },
        {
          en: 'dispatchable',
          ipa: '/dɪˈspætʃ.ə.bəl/',
          vi: 'có thể điều độ phát điện theo ý muốn bất cứ lúc nào',
          example: 'Pairing solar farms with four-hour batteries turns intermittent power into dispatchable capacity.',
          exampleVi: 'Ghép trang trại mặt trời với pin bốn giờ biến nguồn điện gián đoạn thành công suất điều độ được.',
        },
      ],
      patterns: [
        {
          en: 'While [utility-scale] batteries make daily solar [dispatchable], [pumped hydro] and [green hydrogen] bridge multi-day deficits.',
          vi: 'Trong khi pin [quy mô lưới] giúp điện mặt trời [điều độ được] hằng ngày, [thủy điện tích năng] và [hydro xanh] lấp khoảng trống thiếu hụt nhiều ngày.',
        },
      ],
      pronunciation: [
        {
          sound: 'hydrogen /ˈhaɪ.drə.dʒən/ · dispatchable /dɪˈspætʃ.ə.bəl/',
          ipa: '/ˈhaɪ.drə.dʒən · dɪˈspætʃ.ə.bəl/',
          tip: {
            vi: 'Nhấn âm đầu HY trong "hydrogen" (HY-druh-juhn) và nhấn âm PATCH trong "dispatchable".',
            en: 'Stress HY in "hydrogen" and PATCH in "dispatchable".',
          },
          example: 'green hydrogen · pumped hydro · dispatchable',
        },
      ],
      audioLines: [
        'No single storage chemistry solves every timescale on a zero-carbon grid.',
        'Utility-scale batteries respond in fractions of a second, transforming midday solar surpluses into dispatchable evening power.',
        'For eight-to-twelve-hour shifts, pumped hydro leverages topography as a proven mechanical battery.',
        'Meanwhile, green hydrogen and iron-air technologies aim to store clean energy economically across multi-day weather lulls.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và ghép đúng 3 công nghệ lưu trữ với khung thời gian phù hợp (giờ / ngày / mùa).',
          en: 'Listen and match each storage option to its ideal timescale.',
        },
      ],
      voicePromptEn: 'Utility-scale batteries make daily renewables dispatchable, whereas pumped hydro and green hydrogen cover prolonged lulls.',
      voicePromptVi: 'Pin quy mô lưới giúp nguồn tái tạo hằng ngày điều độ được, trong khi thủy điện tích năng và hydro xanh gánh các đợt thiếu hụt kéo dài.',
      nextDayTeaser: {
        vi: 'Ngày 4: Nút thắt truyền tải, Cắt giảm công suất (Curtailment) & Năng lượng phân tán!',
        en: 'Day 4: Transmission bottlenecks, curtailment & distributed energy!',
      },
    },
    {
      dayNumber: 4,
      slug: 'transmission-curtailment-distributed-energy',
      title: {
        vi: 'Nút thắt Truyền tải, Cắt giảm Công suất & Điện Phân tán',
        en: 'Transmission Bottlenecks, Curtailment & Distributed Energy',
      },
      subtitle: {
        vi: 'curtailment, transmission congestion, interconnection queue, DERs',
        en: 'Diagnose why clean megawatts go to waste without grid upgrades',
      },
      goal: {
        vi: 'Phân tích nghịch lý "điện sạch làm ra nhưng phải bỏ phí" (curtailment) do nghẽn đường dây truyền tải và chậm đấu nối.',
        en: 'Explain renewable curtailment caused by transmission bottlenecks and slow interconnection queues.',
      },
      intro: {
        vi: 'Nhiều dự án điện gió và mặt trời phải tự tắt máy vào đúng lúc nắng gió đẹp nhất vì đường dây truyền tải quá tải—đó là "curtailment". Hôm nay bạn luyện từ vựng hạ tầng truyền tải.',
        en: 'Wind and solar plants are often forced to power down during peak sun or wind because transmission lines are full—known as curtailment. Today you master grid-infrastructure language.',
      },
      vocab: [
        {
          en: 'curtailment',
          ipa: '/kɝːˈteɪl.mənt/',
          vi: 'sự cắt giảm phát điện cưỡng bức (lãng phí điện sạch vì lưới không tải nổi)',
          example: 'Co-locating batteries beside wind farms cuts spring curtailment by more than half.',
          exampleVi: 'Đặt pin cạnh trang trại gió giúp giảm hơn một nửa lượng cắt giảm công suất vào mùa xuân.',
        },
        {
          en: 'transmission congestion',
          ipa: '/trænzˈmɪʃ.ən kənˈdʒes.tʃən/',
          vi: 'tắc nghẽn lưới truyền tải cao áp',
          example: 'Permitting delays for high-voltage lines worsen regional transmission congestion.',
          exampleVi: 'Chậm cấp phép đường dây cao áp làm trầm trọng thêm tình trạng tắc nghẽn truyền tải khu vực.',
        },
        {
          en: 'interconnection queue',
          ipa: '/ˌɪn.t̬ɚ.kəˈnek.ʃən kjuː/',
          vi: 'hàng chờ đấu nối vào lưới điện quốc gia',
          example: 'Hundreds of gigawatts of clean capacity sit stalled inside aging interconnection queues.',
          exampleVi: 'Hàng trăm gigawatt công suất sạch đang nằm chờ trong các hàng chờ đấu nối cũ kỹ.',
        },
        {
          en: 'distributed energy',
          ipa: '/dɪˈstrɪb.jə.t̬ɪd ˈen.ɚ.dʒi/',
          vi: 'năng lượng phân tán (mặt trời mái nhà, pin hộ gia đình, lưới điện nhỏ tại chỗ)',
          example: 'Aggregating distributed energy resources into virtual power plants relieves local substations.',
          exampleVi: 'Gộp các nguồn năng lượng phân tán thành nhà máy điện ảo giúp giảm tải cho trạm biến áp địa phương.',
        },
      ],
      patterns: [
        {
          en: 'Clearing [interconnection queues] and easing [transmission congestion] slash wasteful [curtailment] while unlocking [distributed energy].',
          vi: 'Khơi thông [hàng chờ đấu nối] và giảm [tắc nghẽn truyền tải] giúp cắt mạnh [lãng phí cắt giảm] và phát huy [năng lượng phân tán].',
        },
      ],
      pronunciation: [
        {
          sound: 'curtailment /kɝːˈteɪl.mənt/ · congestion /kənˈdʒes.tʃən/',
          ipa: '/kɝːˈteɪl.mənt · kənˈdʒes.tʃən/',
          tip: {
            vi: 'Nhấn âm TAYL trong "curtailment" và âm JES trong "congestion" (kuhn-JES-chuhn).',
            en: 'Stress TAYL in "curtailment" and JES in "congestion".',
          },
          example: 'curtailment · transmission congestion · interconnection queue',
        },
      ],
      audioLines: [
        'Clean generation cannot decarbonize cities if electricity stays stranded behind congested power corridors.',
        'When regional lines saturate, operators order renewable curtailment—literally wasting zero-cost sunshine and wind.',
        'Streamlining the interconnection queue and deploying grid-enhancing technologies accelerate project delivery.',
        'At the neighborhood level, aggregated distributed energy acts as a shock absorber for stressed substations.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng tiếng Anh mối liên hệ giữa "transmission congestion" và "curtailment".',
          en: 'Listen and explain in English how transmission congestion leads to curtailment.',
        },
      ],
      voicePromptEn: 'Modernizing interconnection queues and relieving transmission congestion prevents clean curtailment while scaling distributed energy.',
      voicePromptVi: 'Hiện đại hóa hàng chờ đấu nối và giải tỏa tắc nghẽn truyền tải giúp ngăn cắt giảm lãng phí điện sạch đồng thời mở rộng năng lượng phân tán.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói tổng hợp 1 phút về Lộ trình Chuyển dịch Lưới điện Sạch!',
        en: 'Day 5: 1-minute synthesis talk on an Integrated Clean Grid Roadmap!',
      },
    },
    {
      dayNumber: 5,
      slug: 'clean-grid-roadmap-synthesis',
      title: {
        vi: 'Tổng hợp C1: Lộ trình Tích hợp Năng lượng Sạch & Lưới điện Số',
        en: 'C1 Synthesis: Integrated Clean-Energy Transition Roadmap',
      },
      subtitle: {
        vi: 'virtual power plant, electrification, grid modernization, bankable',
        en: 'Synthesize generation, transmission, and storage into 1 minute',
      },
      goal: {
        vi: 'Trình bày bài nói tổng hợp 1 phút cấp C1 kết nối phát điện tái tạo, lưới thông minh, truyền tải và lưu trữ.',
        en: 'Deliver a 1-minute C1 roadmap integrating generation, smart grids, transmission, and storage.',
      },
      intro: {
        vi: 'Chúc mừng bạn đi tới tuần tổng hợp cuối cùng của cụm C1 này! Hôm nay bạn nối kết mọi mảnh ghép kỹ thuật và kinh tế thành một bài thuyết trình súc tích về chuyển dịch năng lượng bền vững.',
        en: 'Welcome to your Week 321 synthesis! Today you weave generation, grid modernization, and storage into a cohesive 1-minute transition roadmap.',
      },
      vocab: [
        {
          en: 'electrification',
          ipa: '/ɪˌlek.trə.fəˈkeɪ.ʃən/',
          vi: 'sự điện khí hóa (chuyển sưởi ấm, giao thông, công nghiệp sang dùng điện sạch)',
          example: 'Building and transport electrification will nearly double peak grid demand by 2040.',
          exampleVi: 'Điện khí hóa tòa nhà và giao thông sẽ gần như tăng gấp đôi phụ tải đỉnh của lưới vào năm 2040.',
        },
        {
          en: 'virtual power plant',
          ipa: '/ˈvɝː.tʃu.əl ˈpaʊ.ɚ plænt/',
          vi: 'nhà máy điện ảo (kết nối hàng nghìn pin, máy lạnh thông minh thành một nguồn điều độ)',
          example: 'A virtual power plant aggregates thousands of home batteries to support evening demand.',
          exampleVi: 'Nhà máy điện ảo gộp hàng nghìn bộ pin gia đình để hỗ trợ phụ tải buổi tối.',
        },
        {
          en: 'grid modernization',
          ipa: '/ɡrɪd ˌmɑː.dɚ.nəˈzeɪ.ʃən/',
          vi: 'hiện đại hóa lưới điện (nâng cấp dây dẫn, cảm biến và phần mềm điều độ)',
          example: 'Without proactive grid modernization, electrification outpaces local transformer capacity.',
          exampleVi: 'Nếu thiếu hiện đại hóa lưới chủ động, tốc độ điện khí hóa sẽ vượt quá công suất biến áp địa phương.',
        },
        {
          en: 'bankable',
          ipa: '/ˈbæŋ.kə.bəl/',
          vi: 'đủ độ tin cậy để ngân hàng/quỹ đầu tư rót vốn',
          example: 'Long-term capacity contracts make grid-scale storage bankable for institutional lenders.',
          exampleVi: 'Hợp đồng công suất dài hạn giúp dự án lưu trữ quy mô lưới đủ tin cậy để các định chế cho vay rót vốn.',
        },
      ],
      patterns: [
        {
          en: 'As [electrification] surges, [grid modernization] and [virtual power plants] turn variable supply into a [bankable], resilient system.',
          vi: 'Khi [điện khí hóa] tăng vọt, [hiện đại hóa lưới điện] và [nhà máy điện ảo] biến nguồn cung biến thiên thành hệ thống bền vững [đáng đầu tư].',
        },
      ],
      pronunciation: [
        {
          sound: 'electrification /ɪˌlek.trə.fəˈkeɪ.ʃən/ · virtual /ˈvɝː.tʃu.əl/',
          ipa: '/ɪˌlek.trə.fəˈkeɪ.ʃən · ˈvɝː.tʃu.əl/',
          tip: {
            vi: 'Nhấn âm KAY trong "electrification" và đọc rõ /tʃuː/ trong "virtual" (VUR-choo-uhl).',
            en: 'Stress KAY in "electrification" and pronounce /tʃuː/ cleanly in "virtual".',
          },
          example: 'electrification · virtual power plant · grid modernization',
        },
      ],
      audioLines: [
        'True decarbonization is an orchestration challenge spanning generation, transmission, and intelligent storage.',
        'As transport and heating electrification accelerates, waiting passively invites curtailment and transformer overload.',
        'By investing in grid modernization, virtual power plants, and paired utility batteries, utilities turn intermittency into dispatchable reliability.',
        'Clear market rules then make both short-duration storage and green hydrogen genuinely bankable at scale.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm bài thuyết trình 1 phút tổng hợp lộ trình lưới điện sạch mà không nhìn ghi chú.',
          en: 'Record your 1-minute clean-grid synthesis without reading notes.',
        },
      ],
      voicePromptEn: 'Proactive grid modernization, virtual power plants, and bankable storage make rapid electrification and decarbonization reliable.',
      voicePromptVi: 'Hiện đại hóa lưới điện chủ động, nhà máy điện ảo và lưu trữ đủ độ tin cậy đầu tư giúp điện khí hóa và khử các-bon diễn ra vững chắc.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây — phản biện chính sách năng lượng & lưu trữ!',
        en: 'Day 6: 8-second Speed Drill on grid policy & storage economics!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week321-speed-drill',
      title: {
        vi: 'Phản xạ nhanh C1: Năng lượng Sạch, Lưới thông minh & Lưu trữ',
        en: 'Speed Drill: Clean Grids & Energy Storage',
      },
      subtitle: {
        vi: 'Giải đáp câu hỏi kỹ thuật & đầu tư năng lượng trong 8 giây',
        en: 'Answer grid engineering and investment questions in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh và chính xác khi giải thích hiện tượng cắt giảm điện, lợi thế nhà máy điện ảo và vai trò lưu trữ dài hạn.',
        en: 'Explain curtailment, virtual power plants, and long-duration storage briskly within 8 seconds.',
      },
      intro: {
        vi: 'Vào bài Speed Drill tuần 321! Hãy trả lời như một kỹ sư trưởng hệ thống điện: thẳng vào vấn đề, dùng chuẩn thuật ngữ C1 và không dài dòng.',
        en: 'Time for Week 321 Speed Drill! Answer like a chief grid engineer: direct, data-minded, and anchored in C1 terminology.',
      },
      vocab: [
        {
          en: 'peak shaving',
          ipa: '/piːk ˈʃeɪ.vɪŋ/',
          vi: 'cắt đỉnh phụ tải (giảm mức tiêu thụ cực đại giờ cao điểm)',
          example: 'Commercial batteries earn rapid paybacks by automating peak shaving for factories.',
          exampleVi: 'Pin thương mại hoàn vốn nhanh nhờ tự động cắt đỉnh phụ tải cho các nhà máy.',
        },
        {
          en: 'grid-enhancing',
          ipa: '/ɡrɪd ɪnˈhæn.sɪŋ/',
          vi: 'tăng cường hiệu năng lưới (công nghệ phần mềm/cảm biến mở rộng công suất đường dây cũ)',
          example: 'Dynamic line ratings are a low-cost grid-enhancing upgrade that relieves bottlenecks immediately.',
          exampleVi: 'Định mức tải đường dây động là giải pháp tăng cường hiệu năng lưới chi phí thấp giúp giảm nghẽn ngay lập tức.',
        },
        {
          en: 'firming',
          ipa: '/ˈfɝː.mɪŋ/',
          vi: 'làm vững chắc / ổn định hóa công suất nguồn tái tạo biến thiên',
          example: 'Storage firming transforms midday solar spikes into steady evening supply.',
          exampleVi: 'Ổn định hóa bằng lưu trữ biến đỉnh phát mặt trời buổi trưa thành nguồn cung đều đặn buổi tối.',
        },
        {
          en: 'stranded asset',
          ipa: '/ˈstræn.dɪd ˈæs.et/',
          vi: 'tài sản mắc cạn (công trình mất giá trị kinh tế sớm trước khi hết khấu hao)',
          example: 'Building oversized fossil peakers today risks creating costly stranded assets tomorrow.',
          exampleVi: 'Xây thêm nhà máy điện hóa thạch phủ đỉnh quá cỡ hôm nay dễ tạo ra tài sản mắc cạn đắt đỏ ngày mai.',
        },
      ],
      patterns: [
        {
          en: 'Deploying [grid-enhancing] tools and storage [firming] delivers [peak shaving] without building future [stranded assets].',
          vi: 'Triển khai công cụ [tăng cường hiệu năng lưới] và [ổn định hóa] bằng lưu trữ giúp [cắt đỉnh phụ tải] mà không tạo ra [tài sản mắc cạn] tương lai.',
        },
      ],
      pronunciation: [
        {
          sound: 'firming /ˈfɝː.mɪŋ/ · stranded /ˈstræn.dɪd/',
          ipa: '/ˈfɝː.mɪŋ · ˈstræn.dɪd/',
          tip: {
            vi: 'Đọc tròn âm /ɝː/ trong "firming" (FUR-ming) và âm /æ/ rõ trong "stranded" (STRAN-did).',
            en: 'Hold the /ɝː/ vowel in "firming" and open the /æ/ cleanly in "stranded".',
          },
          example: 'storage firming · peak shaving · stranded asset',
        },
      ],
      audioLines: [
        'When skeptics blame solar for grid instability, highlight storage firming and demand response.',
        'When asked why clean power gets wasted, point to transmission congestion and interconnection queues.',
        'When discussing capital allocation, warn against fossil peakers becoming stranded assets.',
        'Deliver every point cleanly within the 8-second rhythm.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill năng lượng tái tạo trong 8 giây mỗi câu.',
          en: 'Complete all 3 clean-energy Speed Drill items within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Grid-enhancing software, virtual power plants, and battery firming cut peak demand without risking stranded fossil assets.',
      voicePromptVi: 'Phần mềm tăng cường hiệu năng lưới, nhà máy điện ảo và pin ổn định công suất giúp cắt đỉnh nhu cầu mà không mạo hiểm tạo tài sản hóa thạch mắc cạn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Đánh giá Đầu tư Hạ tầng Lưới điện cùng Giám đốc Henrik!',
        en: 'Day 7: Role-play a Clean Grid Infrastructure Review with Director Henrik!',
      },
      speedDrill: [
        {
          id: 'w321-sd1',
          promptEn: 'A regional utility complains that new solar farms go idle every noon while evening power stays expensive. What is going wrong?',
          promptVi: 'Một công ty điện lực phàn nàn các trang trại mặt trời mới phải dừng phát mỗi trưa trong khi điện tối vẫn đắt. Chuyện gì đang xảy ra?',
          sampleAnswerEn: 'Transmission congestion forces midday curtailment; pairing utility-scale batteries and clearing interconnection queues turns that waste into dispatchable evening supply.',
          sampleAnswerVi: 'Tắc nghẽn truyền tải buộc phải cắt giảm công suất buổi trưa; ghép pin quy mô lưới và khơi thông hàng chờ đấu nối sẽ biến phần lãng phí đó thành nguồn cung buổi tối điều độ được.',
          targetSeconds: 8,
        },
        {
          id: 'w321-sd2',
          promptEn: 'How can rooftop solar and parked electric vehicles help stabilize—rather than strain—a neighborhood substation?',
          promptVi: 'Điện mặt trời mái nhà và xe điện đang đỗ có thể giúp ổn định—thay vì gây quá tải—trạm biến áp khu phố bằng cách nào?',
          sampleAnswerEn: 'By aggregating them via a smart grid into a bidirectional virtual power plant that runs automated demand response during peaks.',
          sampleAnswerVi: 'Bằng cách gộp chúng qua lưới điện thông minh thành nhà máy điện ảo hai chiều chạy phản ứng phụ tải tự động vào giờ cao điểm.',
          targetSeconds: 8,
        },
        {
          id: 'w321-sd3',
          promptEn: 'Why aren’t 4-hour lithium batteries enough to retire every backup power plant across winter weeks?',
          promptVi: 'Vì sao pin lithium 4 giờ chưa đủ để thay thế toàn bộ nhà máy dự phòng qua những tuần mùa đông?',
          sampleAnswerEn: 'Bridging prolonged weather intermittency requires long-duration firming from pumped hydro, clean baseload, or green hydrogen reserves.',
          sampleAnswerVi: 'Bù đắp tính gián đoạn thời tiết kéo dài đòi hỏi ổn định hóa dài hạn từ thủy điện tích năng, nguồn nền sạch hoặc dự trữ hydro xanh.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week321-roleplay',
      title: {
        vi: 'Nhập vai: Thẩm định Đầu tư Hạ tầng Lưới điện Sạch',
        en: 'Role-Play: Clean Energy Infrastructure Review',
      },
      subtitle: {
        vi: 'Đối thoại 6 lượt cùng Giám đốc Lưới điện Henrik',
        en: '6-turn infrastructure investment review with Grid Director Henrik',
      },
      goal: {
        vi: 'Thuyết phục Giám đốc Lưới điện phê duyệt gói đầu tư kết hợp nâng cấp truyền tải, pin lưu trữ và nhà máy điện ảo.',
        en: 'Persuade Grid Director Henrik to back an integrated package of transmission upgrades, utility storage, and virtual power plants.',
      },
      intro: {
        vi: 'Bạn là Kiến trúc sư Hệ thống Năng lượng trình bày phương án nâng cấp lưới vùng với Henrik (Giám đốc Vận hành Lưới điện). Hãy chứng minh giải pháp vừa ổn định tần số vừa hiệu quả tài chính.',
        en: 'As Energy Systems Architect, you pitch a regional grid upgrade to Grid Director Henrik. Prove your plan safeguards frequency stability while remaining financially bankable.',
      },
      vocab: [
        {
          en: 'capex (capital expenditure)',
          ipa: '/ˈkæp.eks/',
          vi: 'chi phí đầu tư tài sản cố định ban đầu',
          example: 'Grid-enhancing sensors defer millions in substation capex while boosting capacity.',
          exampleVi: 'Cảm biến tăng cường hiệu năng lưới giúp hoãn hàng triệu đô chi phí đầu tư trạm biến áp trong khi vẫn tăng công suất.',
        },
        {
          en: 'ancillary services',
          ipa: '/ˈæn.sə.ler.i ˈsɝː.vɪ.sɪz/',
          vi: 'dịch vụ phụ trợ lưới điện (giữ tần số, điện áp và dự phòng quay)',
          example: 'Fast-responding batteries earn steady revenue providing frequency ancillary services.',
          exampleVi: 'Pin phản hồi nhanh tạo doanh thu ổn định từ việc cung cấp dịch vụ phụ trợ giữ tần số.',
        },
        {
          en: 'resilient corridor',
          ipa: '/rɪˈzɪl.jənt ˈkɔːr.ɪ.dɔːr/',
          vi: 'hành lang truyền tải có độ chống chịu cao',
          example: 'Connecting coastal wind to inland cities requires building a resilient transmission corridor.',
          exampleVi: 'Kết nối điện gió ven biển tới các đô thị nội địa đòi hỏi xây dựng hành lang truyền tải chống chịu cao.',
        },
        {
          en: 'phase-out',
          ipa: '/ˈfeɪz.aʊt/',
          vi: 'lộ trình loại bỏ dần theo từng giai đoạn',
          example: 'Reliable storage firming allows an orderly coal phase-out without reliability dips.',
          exampleVi: 'Ổn định hóa bằng lưu trữ đáng tin cậy cho phép thực hiện lộ trình loại bỏ than theo giai đoạn mà không sụt độ tin cậy.',
        },
      ],
      patterns: [
        {
          en: 'By pairing [ancillary services] revenue with [capex]-light [grid-enhancing] upgrades, we accelerate a reliable coal [phase-out].',
          vi: 'Bằng cách kết hợp doanh thu [dịch vụ phụ trợ] với nâng cấp [tăng cường lưới] ít tốn [chi phí đầu tư], ta đẩy nhanh [lộ trình giảm than] đáng tin cậy.',
        },
      ],
      pronunciation: [
        {
          sound: 'ancillary /ˈæn.sə.ler.i/ · corridor /ˈkɔːr.ɪ.dɔːr/',
          ipa: '/ˈæn.sə.ler.i · ˈkɔːr.ɪ.dɔːr/',
          tip: {
            vi: 'Nhấn âm đầu AN trong "ancillary" (AN-suh-ler-ee) và âm KOR trong "corridor".',
            en: 'Stress AN in "ancillary" and KOR in "corridor".',
          },
          example: 'ancillary services · resilient corridor · phase-out',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Henrik', text: 'Electrification demand is climbing fast, yet our interconnection queue is jammed and noon curtailment keeps rising.' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Deploying grid-enhancing sensors eases transmission congestion immediately while we construct a resilient corridor.' },
        { speaker: 'A', speakerLabel: 'Henrik', text: 'Fair, yet when solar drops at dusk, what protects frequency stability without building new gas peakers?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'Utility-scale batteries and a bidirectional virtual power plant deliver instant ancillary services and automated demand response.' },
        { speaker: 'A', speakerLabel: 'Henrik', text: 'And what about multi-day winter storms when four-hour batteries run dry?' },
        { speaker: 'B', speakerLabel: 'Learner', text: 'We pair clean baseload and pumped hydro with bankable green hydrogen reserves so our coal phase-out stays rock-solid.' },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại thẩm định cùng Henrik và tự chấm điểm tổng kết tuần 321.',
          en: 'Complete all 6 turns with Henrik and complete your Week 321 self-assessment.',
        },
      ],
      voicePromptEn: 'Combining grid-enhancing upgrades, battery ancillary services, and long-duration pumped hydro makes our clean phase-out both resilient and bankable.',
      voicePromptVi: 'Kết hợp nâng cấp tăng cường lưới, dịch vụ phụ trợ từ pin và thủy điện tích năng dài hạn giúp lộ trình chuyển dịch sạch vừa bền vững vừa đáng đầu tư.',
      nextDayTeaser: {
        vi: 'Hoàn tất cụm Tuần 317–321 (B2→C1)! Bạn đã sẵn sàng thảo luận chuyên sâu các chủ đề công nghệ & bền vững toàn cầu.',
        en: 'Weeks 317–321 (B2→C1) complete! You are ready to lead global tech and sustainability briefings.',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi thẩm định kế hoạch nâng cấp lưới điện khu vực cùng Giám đốc Vận hành Lưới điện Henrik.',
          en: 'Regional clean-grid infrastructure review with Grid Director Henrik.',
        },
        partnerName: 'Henrik',
        learnerRole: 'Kiến trúc sư Hệ thống Năng lượng (Energy Systems Architect)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let’s get straight to the numbers: EV electrification is surging, yet our interconnection queue is backlogged and curtailment wastes twelve percent of noon solar. Why invest before new lines finish?',
            vi: 'Đi thẳng vào con số nhé: điện khí hóa xe điện đang tăng vọt, nhưng hàng chờ đấu nối bị ùn ứ và cắt giảm công suất làm phí mười hai phần trăm điện mặt trời buổi trưa. Vì sao phải đầu tư trước khi đường dây mới xong?',
          },
          {
            speaker: 'learner',
            en: 'Grid-enhancing upgrades relieve transmission congestion immediately at low capex, while co-located utility-scale batteries capture wasted noon output into dispatchable evening supply.',
            vi: 'Các nâng cấp tăng cường hiệu năng lưới giải tỏa tắc nghẽn truyền tải ngay với chi phí đầu tư thấp, còn pin quy mô lưới đặt kèm thu giữ sản lượng trưa bị phí thành nguồn cung tối điều độ được.',
            hint: {
              vi: 'Dùng "grid-enhancing", "transmission congestion", "capex", "utility-scale", "dispatchable".',
              en: 'Use "grid-enhancing", "transmission congestion", "capex", "utility-scale", and "dispatchable".',
            },
          },
          {
            speaker: 'partner',
            en: 'Smart near-term fix. Still, as we accelerate our coal phase-out, how do we preserve frequency stability when solar ramps down abruptly at sunset?',
            vi: 'Giải pháp ngắn hạn khéo đấy. Nhưng khi đẩy nhanh lộ trình giảm than, làm sao giữ ổn định tần số lúc điện mặt trời tụt nhanh lúc hoàng hôn?',
          },
          {
            speaker: 'learner',
            en: 'Grid-forming batteries earn ancillary services revenue while a bidirectional virtual power plant runs demand response across commercial chargers and smart thermostats.',
            vi: 'Pin tạo lưới vừa tạo doanh thu dịch vụ phụ trợ, vừa có nhà máy điện ảo hai chiều chạy phản ứng phụ tải trên trạm sạc thương mại và bộ điều nhiệt thông minh.',
            hint: {
              vi: 'Dùng "ancillary services", "bidirectional", "virtual power plant", "demand response".',
              en: 'Include "ancillary services", "bidirectional", "virtual power plant", and "demand response".',
            },
          },
          {
            speaker: 'partner',
            en: 'One final stress test: what bridges a five-day cloudy wind lull in January without leaving us exposed to stranded fossil assets?',
            vi: 'Một bài kiểm tra áp lực cuối cùng: điều gì bắc cầu qua đợt lặng gió nhiều mây năm ngày giữa tháng Một mà không đẩy ta vào rủi ro tài sản hóa thạch mắc cạn?',
          },
          {
            speaker: 'learner',
            en: 'We combine high-capacity-factor offshore corridors with pumped hydro, clean baseload, and bankable green hydrogen firming for seasonal decarbonization.',
            vi: 'Chúng tôi kết hợp hành lang điện gió ngoài khơi hệ số công suất cao với thủy điện tích năng, nguồn nền sạch và dự trữ hydro xanh đủ tin cậy đầu tư để khử các-bon theo mùa.',
            hint: {
              vi: 'Dùng "capacity factor", "pumped hydro", "baseload", "bankable", "green hydrogen", "decarbonization".',
              en: 'Use "capacity factor", "pumped hydro", "baseload", "bankable", "green hydrogen", and "decarbonization".',
            },
          },
        ],
      },
      rubricCriteria: [
        {
          id: 'w321-c1',
          label: { vi: 'Thuật ngữ kỹ thuật lưới điện & lưu trữ C1', en: 'C1 Grid & Storage Engineering Lexis' },
          description: { vi: 'Dùng chính xác "curtailment", "bidirectional", "ancillary services", "capacity factor".', en: 'Used specialized power-system and energy economics terms accurately.' },
          maxPoints: 5,
        },
        {
          id: 'w321-c2',
          label: { vi: 'Tư duy hệ thống & tính khả thi đầu tư', en: 'Systems Thinking & Bankability' },
          description: { vi: 'Kết nối hợp lý giữa bài toán truyền tải, lưu trữ ngắn hạn và dự phòng dài hạn.', en: 'Balanced capex realism with short- and long-duration grid reliability.' },
          maxPoints: 5,
        },
      ],
    },
  ],
});

export const WEEKS_317_TO_321: LessonDay[] = [
  ...WEEK_317,
  ...WEEK_318,
  ...WEEK_319,
  ...WEEK_320,
  ...WEEK_321,
];
