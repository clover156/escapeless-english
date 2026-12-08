import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_332 = buildWeekLessons({
  weekNumber: 332,
  level: 'Level B2→C1',
  weekTitleVi: 'Bất bình đẳng xã hội & Di động xã hội',
  weekTitleEn: 'Social Inequality & Upward Mobility',
  days: [
    {
      dayNumber: 1,
      slug: 'structural-inequality-opportunity-gap',
      title: {
        vi: 'Bất bình đẳng cấu trúc & Khoảng cách cơ hội',
        en: 'Structural Inequality & the Opportunity Gap',
      },
      subtitle: {
        vi: 'structural inequality, upward mobility, opportunity gap, socioeconomic',
        en: 'Analyze systemic barriers beyond individual effort alone',
      },
      goal: {
        vi: 'Phân biệt chính xác giữa nỗ lực cá nhân và các rào cản hệ thống trong diễn ngôn C1 về cơ hội xã hội.',
        en: 'Distinguish individual effort from systemic barriers in nuanced C1 policy discussions.',
      },
      intro: {
        vi: 'Hai bạn trẻ có năng lực tương đương nhưng xuất phát từ hai môi trường giáo dục khác nhau thường tiếp cận những cánh cửa rất khác. Tuần 332 trang bị cho bạn bộ từ vựng chuẩn C1 để phân tích bất bình đẳng cấu trúc và khả năng dịch chuyển lên trên của các tầng lớp xã hội.',
        en: 'Two equally talented graduates from different neighborhoods often face vastly different doors. Week 332 equips you with precise C1 language to examine structural inequality and upward mobility without oversimplification.',
      },
      vocab: [
        {
          en: 'structural inequality',
          ipa: '/ˈstrʌk.tʃɚ.əl ˌɪn.ɪˈkwɑː.lə.t̬i/',
          vi: 'bất bình đẳng mang tính cấu trúc (gắn trong thể chế, hạ tầng hoặc luật lệ)',
          example: 'Addressing structural inequality requires reforming school funding rather than offering isolated scholarships.',
          exampleVi: 'Giải quyết bất bình đẳng cấu trúc đòi hỏi cải cách ngân sách trường học thay vì chỉ cấp vài suất học bổng đơn lẻ.',
        },
        {
          en: 'upward mobility',
          ipa: '/ˈʌp.wɚd moʊˈbɪl.ə.t̬i/',
          vi: 'khả năng thăng tiến xã hội / dịch chuyển lên nấc thang kinh tế cao hơn',
          example: 'Affordable higher education has historically served as a reliable engine of upward mobility.',
          exampleVi: 'Giáo dục đại học với chi phí hợp lý từ lâu đã đóng vai trò động lực đáng tin cậy cho sự thăng tiến xã hội.',
        },
        {
          en: 'opportunity gap',
          ipa: '/ˌɑː.pɚˈtuː.nə.t̬i ɡæp/',
          vi: 'khoảng cách cơ hội (sự chênh lệch về nguồn lực, mạng lưới và tiếp cận giáo dục)',
          example: 'Early childhood mentorship programs help narrow the opportunity gap before students enter high school.',
          exampleVi: 'Các chương trình cố vấn sớm giúp thu hẹp khoảng cách cơ hội trước khi học sinh bước vào trung học.',
        },
        {
          en: 'socioeconomic',
          ipa: '/ˌsoʊ.si.oʊˌiː.kəˈnɑː.mɪk/',
          vi: 'thuộc về kinh tế - xã hội',
          example: 'Longitudinal studies track how socioeconomic background influences career trajectories over decades.',
          exampleVi: 'Các nghiên cứu dài hạn theo dõi cách nền tảng kinh tế - xã hội tác động đến lộ trình nghề nghiệp qua nhiều thập kỷ.',
        },
      ],
      patterns: [
        {
          en: 'When [structural inequality] widens the [opportunity gap], [upward mobility] slows down regardless of individual talent.',
          vi: 'Khi [bất bình đẳng cấu trúc] nới rộng [khoảng cách cơ hội], [sự thăng tiến xã hội] chững lại bất chấp năng lực cá nhân.',
          note: {
            vi: 'Mẫu câu lập luận nhân–quả khách quan, rất phù hợp cho bài luận và thảo luận chính sách C1.',
            en: 'An objective cause-and-effect frame suited to C1 essays and policy debates.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'socioeconomic /ˌsoʊ.si.oʊˌiː.kəˈnɑː.mɪk/ · mobility /moʊˈbɪl.ə.t̬i/',
          ipa: '/ˌsoʊ.si.oʊˌiː.kəˈnɑː.mɪk · moʊˈbɪl.ə.t̬i/',
          tip: {
            vi: 'Nhấn trọng âm chính vào NOM trong "socioeconomic" và BIL trong "mobility".',
            en: 'Place primary stress on NOM in "socioeconomic" and BIL in "mobility".',
          },
          example: 'socioeconomic · upward mobility · opportunity gap',
        },
      ],
      audioLines: [
        'Public debates about success often focus exclusively on personal grit while overlooking starting conditions.',
        'Yet structural inequality shapes which neighborhoods receive experienced teachers, safe transit, and fast internet.',
        'Over time, that uneven foundation creates a compounding opportunity gap across socioeconomic groups.',
        'Restoring genuine upward mobility means expanding access to high-quality resources before talent is sidelined.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, lặp lại rõ nhịp từ "socioeconomic", rồi ghi âm 1 nhận định 30 giây về vai trò của giáo dục đối với sự thăng tiến xã hội.',
          en: 'Listen to the 4 lines, match the stress on "socioeconomic", and record a 30-second view on how education drives upward mobility.',
        },
      ],
      voicePromptEn: 'Narrowing the opportunity gap across socioeconomic backgrounds is essential for keeping upward mobility alive.',
      voicePromptVi: 'Thu hẹp khoảng cách cơ hội giữa các nhóm kinh tế - xã hội là điều thiết yếu để duy trì khả năng thăng tiến xã hội.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân tích Tập trung tài sản & Lợi thế liên thế hệ cùng bài kiểm tra nghe C1!',
        en: 'Day 2: Wealth concentration, intergenerational advantage, and a C1 listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'wealth-concentration-intergenerational',
      title: {
        vi: 'Tập trung tài sản & Lợi thế liên thế hệ',
        en: 'Wealth Concentration & Intergenerational Advantage',
      },
      subtitle: {
        vi: 'intergenerational, disparity, safety net, entrench',
        en: 'Examine how inherited assets and safety nets compound over generations',
      },
      goal: {
        vi: 'Nghe hiểu và diễn giải mạch lạc sự khác biệt giữa chênh lệch thu nhập hằng năm và tích lũy tài sản qua nhiều thế hệ.',
        en: 'Comprehend and explain how generational wealth differs from annual wages in shaping long-term security.',
      },
      intro: {
        vi: 'Thu nhập lương tháng chỉ phản ánh một phần bức tranh; tài sản tích lũy và mạng lưới an sinh gia đình mới quyết định khả năng chịu rủi ro của thế hệ sau. Hôm nay bạn luyện nghe phân tích chuyên sâu và làm bài kiểm tra 3 câu.',
        en: 'Monthly salaries tell only half the story; inherited assets and family safety nets often determine who can afford to take career risks. Today features focused C1 listening and a 3-question comprehension check.',
      },
      vocab: [
        {
          en: 'intergenerational',
          ipa: '/ˌɪn.t̬ɚ.dʒen.əˈreɪ.ʃən.əl/',
          vi: 'liên thế hệ (truyền từ thế hệ này sang thế hệ khác)',
          example: 'Intergenerational wealth transfers strongly affect who can afford a down payment in major cities.',
          exampleVi: 'Việc chuyển giao tài sản liên thế hệ ảnh hưởng mạnh đến việc ai đủ khả năng đặt cọc mua nhà ở đô thị lớn.',
        },
        {
          en: 'disparity',
          ipa: '/dɪˈspær.ə.t̬i/',
          vi: 'sự chênh lệch rõ rệt, bất cân xứng',
          example: 'Economists documented a widening disparity between asset appreciation and real wage growth.',
          exampleVi: 'Các nhà kinh tế ghi nhận sự chênh lệch ngày càng nới rộng giữa tốc độ tăng giá tài sản và tăng trưởng tiền lương thực.',
        },
        {
          en: 'safety net',
          ipa: '/ˈseɪf.ti net/',
          vi: 'mạng lưới an sinh (hệ thống bảo vệ khi gặp biến cố tài chính hoặc sức khỏe)',
          example: 'Without a reliable safety net, a single medical emergency can erase years of household savings.',
          exampleVi: 'Nếu thiếu mạng lưới an sinh đáng tin cậy, chỉ một biến cố y tế có thể xóa sạch nhiều năm tiết kiệm của hộ gia đình.',
        },
        {
          en: 'entrench',
          ipa: '/ɪnˈtrentʃ/',
          vi: 'cố định sâu sắc, làm ăn sâu bám rễ (khó thay đổi)',
          example: 'Unchecked housing inflation can entrench class divisions across metropolitan regions.',
          exampleVi: 'Lạm phát giá nhà thiếu kiểm soát có thể làm các ranh giới tầng lớp ăn sâu hơn khắp các vùng đô thị.',
        },
      ],
      patterns: [
        {
          en: 'Without a strong public [safety net], [intergenerational] [disparity] tends to [entrench] itself over time.',
          vi: 'Nếu thiếu một [mạng lưới an sinh] công vững chắc, [sự chênh lệch] [liên thế hệ] có xu hướng tự [bám rễ sâu] theo thời gian.',
        },
      ],
      pronunciation: [
        {
          sound: 'disparity /dɪˈspær.ə.t̬i/ · entrench /ɪnˈtrentʃ/',
          ipa: '/dɪˈspær.ə.t̬i · ɪnˈtrentʃ/',
          tip: {
            vi: 'Nhấn âm 2 PAR trong "disparity" và bật rõ âm /tʃ/ cuối trong "entrench".',
            en: 'Stress PAR in "disparity" and release the final /tʃ/ clearly in "entrench".',
          },
          example: 'disparity · entrench · intergenerational',
        },
      ],
      audioLines: [
        'Income measures what a household earns this year, whereas wealth captures assets accumulated across decades.',
        'When property and equity grow faster than wages, that disparity favors families who already hold capital.',
        'An intergenerational safety net lets young adults launch businesses or relocate without risking destitution.',
        'Unless policy widens asset ownership, existing advantages quietly entrench themselves from one generation to the next.',
      ],
      missionSteps: [
        {
          vi: 'Nghe kỹ 4 câu phân tích, hoàn thành bài trắc nghiệm 3 câu và thu âm lại sự khác biệt giữa "income" và "wealth".',
          en: 'Listen closely to the 4-line briefing, complete the 3-item quiz, and record a short contrast between income and wealth.',
        },
      ],
      voicePromptEn: 'Unless policy strengthens the safety net, intergenerational wealth disparity can entrench unequal starting points.',
      voicePromptVi: 'Nếu chính sách không củng cố mạng lưới an sinh, sự chênh lệch tài sản liên thế hệ có thể làm điểm xuất phát bất bình đẳng ăn sâu thêm.',
      nextDayTeaser: {
        vi: 'Ngày 3: Giải mã huyền thoại "chế độ nhân tài" (Meritocracy) & Lợi thế vô hình!',
        en: 'Day 3: Examining the promise and limits of meritocracy!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn phân tích về tài sản và an sinh xã hội rồi chọn đáp án đúng nhất.',
          en: 'Listen to each analytical clip on wealth and safety nets and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w332-d2-q1',
            audioText: 'Income measures what a household earns this year, whereas wealth captures assets accumulated across decades.',
            question: {
              vi: 'Theo đoạn nghe, điểm khác biệt cốt lõi giữa thu nhập (income) và tài sản (wealth) là gì?',
              en: 'According to the clip, what distinguishes income from wealth?',
            },
            options: [
              'Income is only earned by business owners while wealth is paid in wages',
              'Income tracks current earnings, whereas wealth reflects long-term accumulated assets',
              'Wealth decreases every decade while income remains fixed',
              'There is no practical difference in household financial planning',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thu nhập đo số tiền kiếm được trong năm hiện tại, còn tài sản phản ánh giá trị tích lũy qua nhiều thập kỷ.',
              en: 'The speaker contrasts current annual earnings (income) with assets accumulated over decades (wealth).',
            },
          },
          {
            id: 'w332-d2-q2',
            audioText: 'An intergenerational safety net lets young adults launch businesses or relocate without risking destitution.',
            question: {
              vi: 'Mạng lưới an sinh liên thế hệ giúp người trẻ điều gì?',
              en: 'What advantage does an intergenerational safety net give young adults?',
            },
            options: [
              'It guarantees automatic promotion in large corporations',
              'It eliminates the need to pay taxes on earned wages',
              'It lets them take entrepreneurial or career risks without catastrophic fallback',
              'It prevents property prices from rising in big cities',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Điểm tựa tài chính gia đình cho phép người trẻ khởi nghiệp hoặc chuyển nơi ở mà không sợ rơi vào cảnh túng quẫn nếu thất bại.',
              en: 'A family safety net reduces downside risk when starting ventures or relocating for work.',
            },
          },
          {
            id: 'w332-d2-q3',
            audioText: 'Unless policy widens asset ownership, existing advantages quietly entrench themselves from one generation to the next.',
            question: {
              vi: 'Hệ quả được cảnh báo nếu chính sách không mở rộng quyền sở hữu tài sản là gì?',
              en: 'What outcome does the speaker warn about if policy fails to widen asset ownership?',
            },
            options: [
              'Wages will instantly overtake investment returns',
              'Existing advantages will become more deeply rooted across generations',
              'Young adults will stop seeking higher education',
              'Housing inflation will disappear automatically',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Lợi thế sẵn có sẽ lặng lẽ ăn sâu bám rễ (entrench) từ thế hệ này sang thế hệ khác.',
              en: 'Existing advantages quietly entrench themselves across successive generations.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'meritocracy-myth-and-privilege',
      title: {
        vi: 'Chế độ nhân tài & Vạch xuất phát không đồng đều',
        en: 'Examining Meritocracy & Unequal Starting Lines',
      },
      subtitle: {
        vi: 'meritocracy, level playing field, credentialism, tailwind',
        en: 'Critique where merit systems succeed and where blind spots emerge',
      },
      goal: {
        vi: 'Tranh luận cân bằng về mặt tích cực lẫn giới hạn của lý tưởng meritocracy bằng ngôn ngữ sắc bén C1.',
        en: 'Deliver a balanced C1 critique of meritocracy’s promise versus hidden credential barriers.',
      },
      intro: {
        vi: 'Lý tưởng "ai giỏi người đó tiến xa" (meritocracy) nghe rất công bằng, nhưng chuyện gì xảy ra khi chi phí ôn thi hay thực tập không lương loại bỏ nhiều ứng viên tiềm năng ngay từ đầu? Hôm nay ta học cách phản biện tinh tế không cực đoan.',
        en: 'The ideal that talent and hard work alone determine success is inspiring, yet unpaid internships and costly test prep skew the race early. Today you practice balanced, nuanced critique.',
      },
      vocab: [
        {
          en: 'meritocracy',
          ipa: '/ˌmer.əˈtɑː.krə.si/',
          vi: 'chế độ trọng dụng nhân tài (thành công dựa trên năng lực và công trạng)',
          example: 'Critics argue that meritocracy works fairly only when every child has access to basic preparation.',
          exampleVi: 'Giới phê bình cho rằng chế độ trọng dụng nhân tài chỉ công bằng khi mọi trẻ em đều được tiếp cận nền tảng chuẩn bị cơ bản.',
        },
        {
          en: 'level playing field',
          ipa: '/ˌlev.əl ˈpleɪ.ɪŋ fiːld/',
          vi: 'sân chơi bình đẳng, điều kiện cạnh tranh công bằng',
          example: 'Paid apprenticeships help create a more level playing field for students who cannot afford unpaid work.',
          exampleVi: 'Các chương trình học nghề có lương giúp tạo ra sân chơi bình đẳng hơn cho sinh viên không thể làm việc không lương.',
        },
        {
          en: 'credentialism',
          ipa: '/krɪˈden.ʃəl.ɪ.zəm/',
          vi: 'chủ nghĩa sính bằng cấp (coi trọng danh tiếng bằng cấp hơn năng lực thực tế)',
          example: 'Excessive credentialism filters out capable self-taught applicants before an interview even begins.',
          exampleVi: 'Tâm lý sính bằng cấp quá mức loại bỏ nhiều ứng viên tự học giỏi ngay cả trước khi buổi phỏng vấn bắt đầu.',
        },
        {
          en: 'tailwind',
          ipa: '/ˈteɪl.wɪnd/',
          vi: 'làn gió thuận chiều (lợi thế vô hình đẩy ta đi nhanh hơn)',
          example: 'Having fluent mentors at home acts as a quiet tailwind throughout university admissions.',
          exampleVi: 'Có người cố vấn am hiểu ngay trong gia đình đóng vai trò như làn gió thuận chiều thầm lặng suốt quá trình tuyển sinh đại học.',
        },
      ],
      patterns: [
        {
          en: 'While [meritocracy] rewards visible achievement, unchecked [credentialism] disguises early [tailwinds] as pure individual merit.',
          vi: 'Dù [chế độ nhân tài] ghi nhận thành tích hữu hình, [tâm lý sính bằng cấp] thiếu kiểm soát lại ngụy trang những [lợi thế thuận chiều] ban đầu thành công trạng thuần túy của cá nhân.',
        },
      ],
      pronunciation: [
        {
          sound: 'meritocracy /ˌmer.əˈtɑː.krə.si/ · credentialism /krɪˈden.ʃəl.ɪ.zəm/',
          ipa: '/ˌmer.əˈtɑː.krə.si · krɪˈden.ʃəl.ɪ.zəm/',
          tip: {
            vi: 'Nhấn âm 3 TOC trong "meritocracy" (me-ruh-TOK-ruh-see) và âm 2 DEN trong "credentialism".',
            en: 'Stress TOC in "meritocracy" and DEN in "credentialism".',
          },
          example: 'meritocracy · credentialism · tailwind',
        },
      ],
      audioLines: [
        'In principle, a meritocracy opens leadership to ability rather than inherited title.',
        'In practice, however, families with means invest heavily in tutoring, networks, and prestigious degrees.',
        'When hiring leans on credentialism, applicants who enjoyed hidden tailwinds appear effortlessly superior.',
        'Building a true level playing field means measuring potential and skills rather than polishing pedigree.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 ví dụ về cách tuyển dụng dựa trên kỹ năng thực tế (skills-based hiring) có thể tạo sân chơi bình đẳng hơn.',
          en: 'Listen to the 4 lines and record one example of how skills-based hiring fosters a level playing field.',
        },
      ],
      voicePromptEn: 'A genuine meritocracy demands a level playing field that values real capability over credentialism.',
      voicePromptVi: 'Một chế độ nhân tài thực thụ đòi hỏi sân chơi bình đẳng, nơi năng lực thực chất được coi trọng hơn chủ nghĩa bằng cấp.',
      nextDayTeaser: {
        vi: 'Ngày 4: Địa lý cơ hội—Khi mã bưu chính (Zip Code) định hình tương lai!',
        en: 'Day 4: Spatial inequality, transit access, and civic investment!',
      },
    },
    {
      dayNumber: 4,
      slug: 'zip-code-destiny-public-investment',
      title: {
        vi: 'Phân tách không gian đô thị & Đầu tư công công bằng',
        en: 'Spatial Segregation & Equitable Civic Investment',
      },
      subtitle: {
        vi: 'underserved, spatial segregation, civic infrastructure, bootstrap',
        en: 'Explore how transit, clinics, and schools shape neighborhood trajectories',
      },
      goal: {
        vi: 'Mô tả mối liên hệ giữa quy hoạch hạ tầng đô thị và cơ hội việc làm, giáo dục của cư dân.',
        en: 'Explain how urban infrastructure and transit connectivity shape residents’ economic prospects.',
      },
      intro: {
        vi: 'Cơ hội không phân bổ đều trên bản đồ thành phố: nơi thiếu xe buýt kết nối, thư viện công hay trạm y tế gần nhà, người dân tốn gấp đôi thời gian và chi phí chỉ để tiếp cận công việc phổ thông. Hôm nay ta phân tích yếu tố địa lý này.',
        en: 'Opportunity is unevenly mapped across cities: where transit, clinics, and libraries lag behind, residents pay a steep time tax just to reach work. Today we analyze place-based inequality.',
      },
      vocab: [
        {
          en: 'underserved',
          ipa: '/ˌʌn.dɚˈsɜːrvd/',
          vi: 'chưa được phục vụ đầy đủ (thiếu hạ tầng, dịch vụ công thiết yếu)',
          example: 'Targeted grants funded digital classrooms and high-speed fiber in underserved rural districts.',
          exampleVi: 'Các khoản tài trợ mục tiêu đã đầu tư phòng học số và cáp quang tốc độ cao cho những huyện nông thôn còn thiếu dịch vụ.',
        },
        {
          en: 'spatial segregation',
          ipa: '/ˈspeɪ.ʃəl ˌseɡ.rəˈɡeɪ.ʃən/',
          vi: 'sự phân tách không gian sống (giữa các nhóm thu nhập trong đô thị)',
          example: 'Exclusionary zoning often intensifies spatial segregation by pricing lower-income workers out of central neighborhoods.',
          exampleVi: 'Quy hoạch phân khu khép kín thường làm trầm trọng hơn sự phân tách không gian khi đẩy người lao động thu nhập thấp ra khỏi khu trung tâm.',
        },
        {
          en: 'civic infrastructure',
          ipa: '/ˈsɪv.ɪk ˈɪn.frəˌstrʌk.tʃɚ/',
          vi: 'hạ tầng dân sinh công cộng (trường học, công viên, thư viện, giao thông công cộng)',
          example: 'Vibrant civic infrastructure—from libraries to safe parks—builds shared trust across income brackets.',
          exampleVi: 'Hạ tầng dân sinh sống động—từ thư viện đến công viên an toàn—xây dựng niềm tin chung giữa các nhóm thu nhập.',
        },
        {
          en: 'bootstrap',
          ipa: '/ˈbuːt.stræp/',
          vi: 'tự lực vươn lên từ con số không (thường hàm ý kỳ vọng phi thực tế nếu thiếu nền tảng)',
          example: 'Telling communities to bootstrap themselves without clean water or reliable transit ignores basic economics.',
          exampleVi: 'Bảo cộng đồng tự lực vươn lên khi thiếu nước sạch hay giao thông đáng tin là phớt lờ kinh tế học cơ bản.',
        },
      ],
      patterns: [
        {
          en: 'Investing in [civic infrastructure] across [underserved] districts counters [spatial segregation] far better than empty [bootstrap] rhetoric.',
          vi: 'Đầu tư vào [hạ tầng dân sinh] tại các khu vực [còn thiếu dịch vụ] giúp khắc phục [phân tách không gian] hiệu quả hơn nhiều so với lời hô hào [tự lực] sáo rỗng.',
        },
      ],
      pronunciation: [
        {
          sound: 'spatial /ˈspeɪ.ʃəl/ · segregation /ˌseɡ.rəˈɡeɪ.ʃən/',
          ipa: '/ˈspeɪ.ʃəl · ˌseɡ.rəˈɡeɪ.ʃən/',
          tip: {
            vi: 'Đọc "spatial" là /ˈspeɪ.ʃəl/ (SPAY-shuhl), không đọc thành /ˈspæt.i.əl/; nhấn GAY trong "segregation".',
            en: 'Pronounce "spatial" as SPAY-shuhl and stress GAY in "segregation".',
          },
          example: 'spatial segregation · civic infrastructure · underserved',
        },
      ],
      audioLines: [
        'Where you live quietly determines how long your commute lasts and which clinics remain within reach.',
        'Decades of spatial segregation have left many outer suburbs with weak transit and overcrowded schools.',
        'Expecting residents to bootstrap their way out of an underserved neighborhood misses how connectivity creates jobs.',
        'Upgrading civic infrastructure turns isolated zip codes into connected hubs of opportunity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 ví dụ hạ tầng dân sinh tại thành phố của bạn giúp người lao động tiếp cận cơ hội tốt hơn.',
          en: 'Listen to the 4 lines and describe one civic infrastructure upgrade in your city that expands daily access.',
        },
      ],
      voicePromptEn: 'Reliable civic infrastructure in underserved areas reduces spatial segregation and connects workers to real opportunities.',
      voicePromptVi: 'Hạ tầng dân sinh đáng tin cậy ở khu vực thiếu dịch vụ giúp giảm phân tách không gian và kết nối người lao động tới cơ hội thực.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp C1—Tăng trưởng bao trùm & Chiến lược chính sách bền vững!',
        en: 'Day 5: C1 synthesis on inclusive growth and equitable policy design!',
      },
    },
    {
      dayNumber: 5,
      slug: 'inclusive-growth-policy-synthesis',
      title: {
        vi: 'Tổng hợp C1: Tăng trưởng bao trùm & Tái cân bằng cơ hội',
        en: 'C1 Synthesis: Inclusive Growth & Rebalancing Opportunity',
      },
      subtitle: {
        vi: 'inclusive growth, redistribution, equitable, stagnation',
        en: 'Synthesize economic efficiency with broad-based social mobility',
      },
      goal: {
        vi: 'Trình bày bài nói 1 phút kết hợp góc nhìn tăng trưởng kinh tế và công bằng cơ hội theo chuẩn C1.',
        en: 'Deliver a cohesive 1-minute synthesis linking economic dynamism with equitable opportunity.',
      },
      intro: {
        vi: 'Nhiều chuyên gia từng cho rằng công bằng xã hội đánh đổi bằng tăng trưởng chậm lại, nhưng nghiên cứu hiện đại chứng minh bất bình đẳng cực đoan mới gây trì trệ dài hạn. Ngày 5 giúp bạn trình bày luận điểm tổng hợp sắc sảo này.',
        en: 'Old debates framed growth and equity as opposites, yet modern evidence shows extreme inequality breeds stagnation. Day 5 helps you deliver a persuasive C1 policy synthesis.',
      },
      vocab: [
        {
          en: 'inclusive growth',
          ipa: '/ɪnˈkluː.sɪv ɡroʊθ/',
          vi: 'tăng trưởng bao trùm (tăng trưởng tạo cơ hội và chia sẻ thành quả rộng rãi)',
          example: 'Inclusive growth ensures productivity gains translate into rising living standards for ordinary workers.',
          exampleVi: 'Tăng trưởng bao trùm bảo đảm thành quả năng suất chuyển hóa thành mức sống nâng cao cho người lao động phổ thông.',
        },
        {
          en: 'redistribution',
          ipa: '/ˌriː.dɪ.strɪˈbjuː.ʃən/',
          vi: 'tái phân phối (nguồn lực, thuế và phúc lợi nhằm giảm chênh lệch)',
          example: 'Debates frequently pit pre-distribution through better schooling against after-tax redistribution.',
          exampleVi: 'Các cuộc tranh luận thường đặt lên bàn cân giữa đầu tư nền tảng trước thị trường và tái phân phối sau thuế.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wɪ.t̬ə.bəl/',
          vi: 'công bằng hợp lý (phù hợp với nhu cầu và xuất phát điểm khác nhau)',
          example: 'Equitable funding allocates extra coaching to schools facing the steepest socioeconomic challenges.',
          exampleVi: 'Cấp ngân sách công bằng hợp lý phân bổ thêm hỗ trợ cho các trường đối mặt thách thức kinh tế - xã hội lớn nhất.',
        },
        {
          en: 'stagnation',
          ipa: '/stæɡˈneɪ.ʃən/',
          vi: 'sự trì trệ, giậm chân tại chỗ',
          example: 'When middle-class purchasing power shrinks, consumer economies risk prolonged stagnation.',
          exampleVi: 'Khi sức mua của tầng lớp trung lưu thu hẹp, nền kinh tế tiêu dùng đối mặt nguy cơ trì trệ kéo dài.',
        },
      ],
      patterns: [
        {
          en: 'Far from causing [stagnation], [equitable] pre-distribution and targeted [redistribution] lay the groundwork for durable [inclusive growth].',
          vi: 'Thay vì gây ra [sự trì trệ], đầu tư nền tảng [công bằng] và [tái phân phối] có mục tiêu đặt nền móng cho [tăng trưởng bao trùm] bền vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'equitable /ˈek.wɪ.t̬ə.bəl/ · redistribution /ˌriː.dɪ.strɪˈbjuː.ʃən/',
          ipa: '/ˈek.wɪ.t̬ə.bəl · ˌriː.dɪ.strɪˈbjuː.ʃən/',
          tip: {
            vi: 'Nhấn âm 1 EK trong "equitable" (EK-wih-tuh-buhl), không nhấn âm 2!',
            en: 'Stress the first syllable EK in "equitable" (EK-wih-tuh-buhl), not the second!',
          },
          example: 'equitable · inclusive growth · stagnation',
        },
      ],
      audioLines: [
        'For decades, policymakers treated equity and economic dynamism as rival goals.',
        'Yet widening inequality stifles demand and traps human talent in underfunded communities, fueling stagnation.',
        'Smart pre-distribution—investing early in childcare, transit, and vocational skills—makes opportunity truly equitable.',
        'Paired with thoughtful redistribution, inclusive growth strengthens both social cohesion and long-term prosperity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe bài tổng hợp và tự nói liền mạch 45–60 giây không nhìn chữ về lý do bất bình đẳng quá mức kìm hãm tăng trưởng.',
          en: 'Listen to the synthesis and speak unscripted for 45–60 seconds on why extreme inequality fuels stagnation.',
        },
      ],
      voicePromptEn: 'Equitable early investment and smart redistribution turn inclusive growth into an antidote to long-term stagnation.',
      voicePromptVi: 'Đầu tư sớm công bằng và tái phân phối thông minh biến tăng trưởng bao trùm thành liều thuốc giải cho sự trì trệ dài hạn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản biện nhanh về di động xã hội!',
        en: 'Day 6: 8-second Speed Drill on inequality and upward mobility!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week332-mobility-policy-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Tranh luận Bất bình đẳng & Cơ hội',
        en: 'Speed Drill: Debating Inequality & Upward Mobility',
      },
      subtitle: {
        vi: 'stratification, precarity, subsidize, remedy',
        en: 'Formulate concise C1 policy responses within 8 seconds',
      },
      goal: {
        vi: 'Trả lời dứt khoát trong 8 giây trước các lập luận phổ biến về bất bình đẳng, việc làm bấp bênh và hỗ trợ công.',
        en: 'Deliver crisp 8-second C1 rebuttals on economic precarity, stratification, and public subsidies.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 332! Hãy giữ bình tĩnh, dùng từ vựng chính xác và trả lời gọn sắc sảo trong đúng 8 giây cho mỗi tình huống.',
        en: 'Welcome to your Week 332 Speed Drill! Respond sharply within 8 seconds to each debate prompt on stratification, precarity, and opportunity.',
      },
      vocab: [
        {
          en: 'stratification',
          ipa: '/ˌstræt̬.ə.fəˈkeɪ.ʃən/',
          vi: 'sự phân tầng xã hội',
          example: 'Rising private-tuition costs accelerate educational stratification across urban schools.',
          exampleVi: 'Chi phí học thêm tăng cao đẩy nhanh sự phân tầng giáo dục giữa các trường đô thị.',
        },
        {
          en: 'precarity',
          ipa: '/prɪˈker.ə.t̬i/',
          vi: 'tình trạng bấp bênh, thiếu ổn định (về việc làm, thu nhập, chỗ ở)',
          example: 'Zero-hour contracts expose gig workers to severe financial precarity during downturns.',
          exampleVi: 'Hợp đồng không cam kết giờ làm khiến lao động tự do đối mặt tình trạng bấp bênh tài chính nghiêm trọng khi kinh tế suy giảm.',
        },
        {
          en: 'subsidize',
          ipa: '/ˈsʌb.sə.daɪz/',
          vi: 'trợ cấp, hỗ trợ chi phí (bởi nhà nước hoặc tổ chức)',
          example: 'Municipalities subsidize public transit passes to keep essential commutes affordable.',
          exampleVi: 'Chính quyền đô thị trợ giá vé giao thông công cộng để giữ chi phí đi làm ở mức hợp lý.',
        },
        {
          en: 'remedy',
          ipa: '/ˈrem.ə.di/',
          vi: 'biện pháp khắc phục, phương thuốc sửa chữa vấn đề hệ thống',
          example: 'Portable benefits offer a practical remedy for workers switching across short-term contracts.',
          exampleVi: 'Phúc lợi di động mang lại giải pháp khắc phục thực tế cho người lao động chuyển đổi giữa nhiều hợp đồng ngắn hạn.',
        },
      ],
      patterns: [
        {
          en: 'To curb rising [stratification] and income [precarity], governments can [subsidize] skills training as a targeted [remedy].',
          vi: 'Để kiềm chế [sự phân tầng] và [tình trạng bấp bênh] thu nhập, chính phủ có thể [trợ cấp] đào tạo nghề như một [biện pháp khắc phục] trúng đích.',
        },
      ],
      pronunciation: [
        {
          sound: 'precarity /prɪˈker.ə.t̬i/ · stratification /ˌstræt̬.ə.fəˈkeɪ.ʃən/',
          ipa: '/prɪˈker.ə.t̬i · ˌstræt̬.ə.fəˈkeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm CARE trong "precarity" và CAY trong "stratification".',
            en: 'Stress CARE in "precarity" and CAY in "stratification".',
          },
          example: 'precarity · stratification · subsidize · remedy',
        },
      ],
      audioLines: [
        'Short-term gig work offers flexibility, yet it often leaves households trapped in chronic precarity.',
        'Meanwhile, skyrocketing tuition deepens social stratification long before graduates enter the labor market.',
        'Policymakers can subsidize childcare and transit to remove immediate friction for working parents.',
        'Pairing portable benefits with early education delivers a lasting structural remedy.',
      ],
      missionSteps: [
        {
          vi: 'Chạy đủ 3 câu Speed Drill trong 8 giây/câu; ở lượt hai, thử trả lời hoàn toàn không nhìn gợi ý.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, aiming for unscripted fluency on your second round.',
        },
      ],
      voicePromptEn: 'Targeted subsidies for transit and childcare provide a realistic remedy for widening stratification and job precarity.',
      voicePromptVi: 'Trợ cấp có mục tiêu cho giao thông và chăm sóc trẻ nhỏ mang lại giải pháp thực tế cho phân tầng xã hội và việc làm bấp bênh.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tọa đàm chính sách cơ hội công bằng cùng Chuyên gia kinh tế Priya Nair!',
        en: 'Day 7: Role-play an economic mobility policy panel with Economist Priya Nair!',
      },
      speedDrill: [
        {
          id: 'w332-sd1',
          promptEn: 'Someone argues, "Anyone who fails simply did not work hard enough." Give a concise C1 counterpoint.',
          promptVi: 'Có người nói "Ai thất bại đơn giản là do chưa đủ cố gắng". Hãy phản biện ngắn gọn chuẩn C1.',
          sampleAnswerEn: 'Effort matters enormously, yet structural inequality and uneven opportunity gaps shape the starting line before effort is even tested.',
          sampleAnswerVi: 'Nỗ lực rất quan trọng, nhưng bất bình đẳng cấu trúc và khoảng cách cơ hội định hình vạch xuất phát ngay cả trước khi nỗ lực được thử thách.',
          targetSeconds: 8,
        },
        {
          id: 'w332-sd2',
          promptEn: 'Why do unpaid internships hurt upward mobility even when companies mean well?',
          promptVi: 'Vì sao thực tập không lương làm tổn hại khả năng thăng tiến xã hội ngay cả khi công ty không có ý xấu?',
          sampleAnswerEn: 'Without a family safety net, talented students facing financial precarity simply cannot afford unpaid work, skewing the playing field.',
          sampleAnswerVi: 'Nếu không có mạng lưới an sinh gia đình, sinh viên giỏi đối mặt bấp bênh tài chính không thể làm không lương, làm lệch sân chơi công bằng.',
          targetSeconds: 8,
        },
        {
          id: 'w332-sd3',
          promptEn: 'Name one practical municipal policy that lowers spatial segregation in growing cities.',
          promptVi: 'Nêu một chính sách đô thị thực tế giúp giảm phân tách không gian tại các thành phố đang phát triển.',
          sampleAnswerEn: 'Subsidizing reliable public transit and expanding civic infrastructure in underserved districts connects residents directly to thriving job hubs.',
          sampleAnswerVi: 'Trợ giá giao thông công cộng đáng tin cậy và mở rộng hạ tầng dân sinh ở khu thiếu dịch vụ giúp kết nối cư dân thẳng tới trung tâm việc làm.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week332-housing-education-panel-roleplay',
      title: {
        vi: 'Nhập vai: Tọa đàm Chính sách Di động Xã hội',
        en: 'Role-Play: Policy Panel on Upward Mobility',
      },
      subtitle: {
        vi: 'social capital, means-tested, recalibrate, trajectory',
        en: '6-turn policy roundtable with Economist Priya Nair',
      },
      goal: {
        vi: 'Vận dụng trọn vẹn từ vựng Tuần 332 để thảo luận chính sách nhà ở, vốn xã hội và cơ hội nghề nghiệp trong hội thoại 6 lượt.',
        en: 'Integrate Week 332 vocabulary naturally across a 6-turn policy panel on mobility and equity.',
      },
      intro: {
        vi: 'Bạn được mời tham gia bàn tròn chính sách đô thị cùng Chuyên gia kinh tế Priya Nair. Hãy bảo vệ các đề xuất mở rộng vốn xã hội, hỗ trợ mục tiêu và hạ tầng công một cách thuyết phục, ôn hòa!',
        en: 'You are joining an urban mobility roundtable with Economist Priya Nair. Make a measured, evidence-grounded C1 case for expanding social capital and equitable opportunity.',
      },
      vocab: [
        {
          en: 'social capital',
          ipa: '/ˈsoʊ.ʃəl ˈkæp.ə.t̬əl/',
          vi: 'vốn xã hội (mạng lưới quan hệ, niềm tin và thông tin giúp mở rộng cơ hội)',
          example: 'Cross-class mentorship expands social capital for first-generation college students.',
          exampleVi: 'Chương trình cố vấn xuyên tầng lớp giúp mở rộng vốn xã hội cho sinh viên thế hệ đầu tiên vào đại học.',
        },
        {
          en: 'means-tested',
          ipa: '/ˈmiːnzˌtes.tɪd/',
          vi: 'xét theo mức thu nhập/tài sản (chỉ cấp cho hộ thực sự cần)',
          example: 'Policymakers debate whether childcare vouchers should be universal or strictly means-tested.',
          exampleVi: 'Giới hoạch định chính sách tranh luận liệu phiếu hỗ trợ giữ trẻ nên áp dụng phổ cập hay xét theo mức thu nhập.',
        },
        {
          en: 'recalibrate',
          ipa: '/ˌriːˈkæl.ə.breɪt/',
          vi: 'tái cân chỉnh, điều chỉnh lại cho phù hợp thực tế mới',
          example: 'Cities must recalibrate zoning rules so teachers and nurses can live near their workplaces.',
          exampleVi: 'Các thành phố phải tái cân chỉnh quy hoạch để giáo viên và điều dưỡng có thể sống gần nơi làm việc.',
        },
        {
          en: 'trajectory',
          ipa: '/trəˈdʒek.tɚ.i/',
          vi: 'quỹ đạo phát triển, đường hướng tiến triển dài hạn',
          example: 'Early apprenticeship placement can transform a young graduate’s lifetime earnings trajectory.',
          exampleVi: 'Việc được xếp chỗ học nghề sớm có thể thay đổi toàn bộ quỹ đạo thu nhập trọn đời của sinh viên mới tốt nghiệp.',
        },
      ],
      patterns: [
        {
          en: 'If we [recalibrate] housing and build [social capital] alongside [means-tested] grants, we can alter a family’s long-term [trajectory].',
          vi: 'Nếu ta [tái cân chỉnh] chính sách nhà ở và bồi đắp [vốn xã hội] song song trợ cấp [xét theo thu nhập], ta có thể xoay chuyển [quỹ đạo] dài hạn của cả gia đình.',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/ · recalibrate /ˌriːˈkæl.ə.breɪt/',
          ipa: '/trəˈdʒek.tɚ.i · ˌriːˈkæl.ə.breɪt/',
          tip: {
            vi: 'Nhấn âm JEK trong "trajectory" và CAL trong "recalibrate".',
            en: 'Stress JEK in "trajectory" and CAL in "recalibrate".',
          },
          example: 'trajectory · recalibrate · social capital',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Priya Nair',
          text: 'Our data shows upward mobility stalling in cities where housing outpaces wages.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Exactly—when spatial segregation deepens, talent in underserved areas loses access to good schools.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya Nair',
          text: 'Some argue meritocracy already rewards hard work without new public spending.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Yet credentialism and hidden tailwinds tilt the field unless we build shared social capital.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Priya Nair',
          text: 'Should cities focus on universal transit or means-tested tuition grants first?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Combining civic infrastructure with targeted grants is how we recalibrate a family’s trajectory.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Priya Nair và tự đánh giá khả năng kết hợp lập luận kinh tế lẫn công bằng xã hội.',
          en: 'Complete all 6 turns with Priya Nair and self-rate how smoothly you balanced economic and equity arguments.',
        },
      ],
      voicePromptEn: 'Combining strong civic infrastructure with social capital programs helps recalibrate a family’s long-term trajectory.',
      voicePromptVi: 'Kết hợp hạ tầng dân sinh vững mạnh với các chương trình mở rộng vốn xã hội giúp tái cân chỉnh quỹ đạo dài hạn của một gia đình.',
      nextDayTeaser: {
        vi: 'Tuần 333: Già hóa dân số & Tương lai hệ thống y tế hiện đại!',
        en: 'Week 333: Aging Populations & the Future of Healthcare Systems!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bàn tròn chính sách đô thị cùng Chuyên gia kinh tế Priya Nair về cách phục hồi động lực thăng tiến xã hội.',
          en: 'Urban policy roundtable with Economist Priya Nair on reviving upward mobility.',
        },
        partnerName: 'Priya Nair',
        learnerRole: 'Chuyên viên phân tích chính sách (Policy Analyst)',
        lines: [
          {
            speaker: 'partner',
            en: 'Our regional report shows upward mobility slowing sharply wherever housing inflation outpaces entry-level wages. Where is the root bottleneck?',
            vi: 'Báo cáo khu vực cho thấy khả năng thăng tiến xã hội chậm lại rõ rệt ở nơi giá nhà tăng nhanh hơn lương khởi điểm. Nút thắt gốc rễ nằm ở đâu?',
          },
          {
            speaker: 'learner',
            en: 'It stems from structural inequality and spatial segregation—when working families are pushed far from transit and strong schools, the opportunity gap widens.',
            vi: 'Nó bắt nguồn từ bất bình đẳng cấu trúc và phân tách không gian—khi các gia đình lao động bị đẩy xa giao thông công cộng và trường tốt, khoảng cách cơ hội càng nới rộng.',
            hint: {
              vi: 'Dùng "structural inequality", "spatial segregation" và "opportunity gap".',
              en: 'Use "structural inequality", "spatial segregation", and "opportunity gap".',
            },
          },
          {
            speaker: 'partner',
            en: 'A fair diagnosis. Still, critics on the panel insist meritocracy already rewards anyone willing to earn top credentials.',
            vi: 'Chẩn đoán xác đáng. Tuy nhiên, một số người phản biện vẫn khăng khăng chế độ nhân tài đã thưởng xứng đáng cho ai chịu lấy bằng cấp cao.',
          },
          {
            speaker: 'learner',
            en: 'Merit only shines on a level playing field; unchecked credentialism and unpaid internships reward family tailwinds and social capital over raw capability.',
            vi: 'Năng lực chỉ tỏa sáng trên sân chơi bình đẳng; tâm lý sính bằng cấp và thực tập không lương lại thưởng cho lợi thế gia đình và vốn xã hội hơn năng lực thực.',
            hint: {
              vi: 'Kết hợp "level playing field", "credentialism", "tailwinds", "social capital".',
              en: 'Include "level playing field", "credentialism", "tailwinds", and "social capital".',
            },
          },
          {
            speaker: 'partner',
            en: 'With tight municipal budgets, would you prioritize means-tested subsidies or broad civic infrastructure?',
            vi: 'Với ngân sách đô thị eo hẹp, bạn ưu tiên trợ cấp xét theo thu nhập hay hạ tầng dân sinh rộng khắp?',
          },
          {
            speaker: 'learner',
            en: 'We need both: recalibrate zoning and invest in civic infrastructure universally, while using means-tested scholarships to transform each student’s long-term trajectory.',
            vi: 'Ta cần cả hai: tái cân chỉnh quy hoạch và đầu tư hạ tầng dân sinh rộng khắp, đồng thời dùng học bổng xét theo thu nhập để xoay chuyển quỹ đạo dài hạn của từng học sinh.',
            hint: {
              vi: 'Dùng "recalibrate", "civic infrastructure", "means-tested", và "trajectory".',
              en: 'Weave in "recalibrate", "civic infrastructure", "means-tested", and "trajectory".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_333 = buildWeekLessons({
  weekNumber: 333,
  level: 'Level B2→C1',
  weekTitleVi: 'Già hóa dân số & Tương lai hệ thống y tế',
  weekTitleEn: 'Aging Populations & Healthcare Systems',
  days: [
    {
      dayNumber: 1,
      slug: 'demographic-transition-longevity-shift',
      title: {
        vi: 'Chuyển dịch nhân khẩu học & Kỷ nguyên trường thọ',
        en: 'Demographic Transition & the Longevity Shift',
      },
      subtitle: {
        vi: 'demographic shift, dependency ratio, longevity, birthrate',
        en: 'Describe aging societies accurately without alarmist clichés',
      },
      goal: {
        vi: 'Phân tích nguyên nhân và hệ quả của già hóa dân số bằng thuật ngữ nhân khẩu học chuẩn C1.',
        en: 'Explain demographic aging clearly using C1 population and economic terminology.',
      },
      intro: {
        vi: 'Tuổi thọ tăng là thành tựu vĩ đại của y học, nhưng khi tỷ lệ sinh giảm song song, tỷ số phụ thuộc tăng lên đặt ra bài toán lớn cho lao động và an sinh. Tuần 333 giúp bạn thảo luận về xã hội già hóa với góc nhìn khách quan, xây dựng.',
        en: 'Rising life expectancy is a triumph of modern medicine, yet falling birthrates simultaneously reshape the workforce. Week 333 helps you discuss aging societies with analytical precision rather than panic.',
      },
      vocab: [
        {
          en: 'demographic shift',
          ipa: '/ˌdem.əˈɡræf.ɪk ʃɪft/',
          vi: 'sự chuyển dịch cơ cấu nhân khẩu học',
          example: 'East Asia is experiencing one of the fastest demographic shifts in recorded economic history.',
          exampleVi: 'Đông Á đang trải qua một trong những bước chuyển dịch nhân khẩu học nhanh nhất trong lịch sử kinh tế.',
        },
        {
          en: 'dependency ratio',
          ipa: '/dɪˈpen.dən.si ˈreɪ.ʃi.oʊ/',
          vi: 'tỷ số phụ thuộc (tỷ lệ người ngoài độ tuổi lao động so với lực lượng lao động)',
          example: 'A climbing dependency ratio means fewer working-age taxpayers support each retiree.',
          exampleVi: 'Tỷ số phụ thuộc tăng cao đồng nghĩa ngày càng ít người trong độ tuổi lao động gánh đỡ cho mỗi người về hưu.',
        },
        {
          en: 'longevity',
          ipa: '/lɑːnˈdʒev.ə.t̬i/',
          vi: 'tuổi thọ cao, sự trường thọ',
          example: 'Increased longevity invites societies to rethink retirement ages and mid-career retraining.',
          exampleVi: 'Tuổi thọ gia tăng thôi thúc các xã hội suy nghĩ lại về tuổi nghỉ hưu và đào tạo lại giữa sự nghiệp.',
        },
        {
          en: 'birthrate',
          ipa: '/ˈbɜːrθ.reɪt/',
          vi: 'tỷ suất sinh',
          example: 'High housing and childcare costs have weighed heavily on the urban birthrate.',
          exampleVi: 'Chi phí nhà ở và nuôi dạy trẻ cao đã đè nặng lên tỷ suất sinh tại đô thị.',
        },
      ],
      patterns: [
        {
          en: 'Rising [longevity] paired with a declining [birthrate] drives a rapid [demographic shift] and raises the [dependency ratio].',
          vi: '[Tuổi thọ] tăng kết hợp với [tỷ suất sinh] giảm tạo ra [chuyển dịch nhân khẩu học] nhanh chóng và đẩy cao [tỷ số phụ thuộc].',
        },
      ],
      pronunciation: [
        {
          sound: 'demographic /ˌdem.əˈɡræf.ɪk/ · longevity /lɑːnˈdʒev.ə.t̬i/',
          ipa: '/ˌdem.əˈɡræf.ɪk · lɑːnˈdʒev.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm GRAF trong "demographic" và JEV trong "longevity" (lon-JEV-uh-tee).',
            en: 'Stress GRAF in "demographic" and JEV in "longevity" (lon-JEV-uh-tee).',
          },
          example: 'demographic · longevity · dependency ratio',
        },
      ],
      audioLines: [
        'For the first time in history, older adults outnumber young children in dozens of industrialized nations.',
        'This demographic shift reflects two welcome trends: falling infant mortality and remarkable longevity.',
        'However, when a low birthrate coincides with longer lives, the old-age dependency ratio climbs rapidly.',
        'Adapting labor markets and healthcare early turns longevity from a fiscal strain into an opportunity.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý trọng âm từ "longevity", và ghi âm 1 câu giải thích mối liên hệ giữa tỷ suất sinh và tỷ số phụ thuộc.',
          en: 'Listen to the 4 lines, nail the stress in "longevity", and record one sentence linking birthrates to the dependency ratio.',
        },
      ],
      voicePromptEn: 'Greater longevity combined with a lower birthrate accelerates a demographic shift and raises the dependency ratio.',
      voicePromptVi: 'Tuổi thọ cao hơn kết hợp với tỷ suất sinh thấp đẩy nhanh chuyển dịch nhân khẩu học và làm tăng tỷ số phụ thuộc.',
      nextDayTeaser: {
        vi: 'Ngày 2: Áp lực bệnh mạn tính & Bài kiểm tra nghe về Y tế dự phòng!',
        en: 'Day 2: Chronic care strain, triage, and a C1 listening check on preventive care!',
      },
    },
    {
      dayNumber: 2,
      slug: 'chronic-care-strain-healthcare-capacity',
      title: {
        vi: 'Áp lực bệnh mạn tính & Chuyển hướng sang Y tế dự phòng',
        en: 'Chronic Care Strain & Shifting Toward Prevention',
      },
      subtitle: {
        vi: 'chronic condition, triage, overburdened, preventive care',
        en: 'Listen and analyze how hospitals manage aging patient demand',
      },
      goal: {
        vi: 'Nghe hiểu phân tích chuyên sâu về quá tải bệnh viện do bệnh mạn tính và vai trò giải tỏa áp lực của y tế dự phòng.',
        en: 'Analyze why chronic illness strains hospital capacity and how preventive care eases bottlenecks.',
      },
      intro: {
        vi: 'Hệ thống bệnh viện hiện đại vốn được thiết kế để xử lý cấp cứu ngắn hạn, nay phải gánh hàng triệu ca bệnh mạn tính kéo dài nhiều năm. Hôm nay bạn luyện nghe phân tích hệ thống y tế và hoàn thành 3 câu hỏi kiểm tra.',
        en: 'Modern hospitals were built for acute emergencies, yet aging demographics demand decades of chronic management. Today trains your ear on healthcare systems with a 3-item comprehension quiz.',
      },
      vocab: [
        {
          en: 'chronic condition',
          ipa: '/ˈkrɑː.nɪk kənˈdɪʃ.ən/',
          vi: 'bệnh lý mạn tính (kéo dài, cần theo dõi lâu dài)',
          example: 'Managing multiple chronic conditions requires seamless coordination between primary doctors and pharmacists.',
          exampleVi: 'Quản lý nhiều bệnh mạn tính cùng lúc đòi hỏi sự phối hợp nhịp nhàng giữa bác sĩ gia đình và dược sĩ.',
        },
        {
          en: 'triage',
          ipa: '/ˈtriː.ɑːʒ/',
          vi: 'phân loại mức độ khẩn cấp (để ưu tiên nguồn lực y tế)',
          example: 'Effective community triage keeps minor flare-ups from crowding emergency departments.',
          exampleVi: 'Phân loại mức độ khẩn cấp hiệu quả ở tuyến cơ sở giúp các ca nhẹ không dồn ứ vào khoa cấp cứu.',
        },
        {
          en: 'overburdened',
          ipa: '/ˌoʊ.vɚˈbɜːr.dənd/',
          vi: 'quá tải, gánh nặng vượt quá công suất',
          example: 'Overburdened nursing staff face high turnover unless administrative paperwork is streamlined.',
          exampleVi: 'Đội ngũ điều dưỡng quá tải đối mặt tỷ lệ nghỉ việc cao nếu thủ tục giấy tờ hành chính không được tinh giản.',
        },
        {
          en: 'preventive care',
          ipa: '/prɪˈven.t̬ɪv ker/',
          vi: 'chăm sóc y tế dự phòng (tầm soát, tiêm chủng, điều chỉnh lối sống sớm)',
          example: 'Investing in preventive care lowers long-term hospitalization costs for diabetes and heart disease.',
          exampleVi: 'Đầu tư vào chăm sóc dự phòng làm giảm chi phí nằm viện dài hạn cho bệnh tiểu đường và tim mạch.',
        },
      ],
      patterns: [
        {
          en: 'To relieve [overburdened] hospitals from rising [chronic conditions], systems must pair smarter [triage] with community [preventive care].',
          vi: 'Để giảm tải cho các bệnh viện đang [quá tải] trước đà tăng [bệnh mạn tính], hệ thống cần kết hợp [phân loại tuyến] thông minh với [y tế dự phòng] cộng đồng.',
        },
      ],
      pronunciation: [
        {
          sound: 'triage /ˈtriː.ɑːʒ/ · chronic /ˈkrɑː.nɪk/',
          ipa: '/ˈtriː.ɑːʒ · ˈkrɑː.nɪk/',
          tip: {
            vi: 'Đọc "triage" gần như TREE-ahzh (âm cuối /ʒ/ mềm như "vision") và âm đầu /kr/ trong "chronic".',
            en: 'Pronounce "triage" as TREE-ahzh with a soft /ʒ/, and keep /kr/ crisp in "chronic".',
          },
          example: 'triage · chronic condition · preventive care',
        },
      ],
      audioLines: [
        'Twentieth-century hospitals excelled at acute trauma, yet older populations mostly live with long-term chronic conditions.',
        'When routine checkups lag, mild symptoms escalate into crises that leave emergency wards chronically overburdened.',
        'Strengthening primary clinics for early triage ensures patients receive appropriate help before hospital beds fill up.',
        'Ultimately, proactive preventive care—from nutrition coaching to hypertension screening—protects both patient dignity and budgets.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, trả lời 3 câu hỏi kiểm tra hiểu bài và thu âm câu nêu lợi ích kinh tế của chăm sóc dự phòng.',
          en: 'Listen to the passage, complete the 3-item quiz, and record one point on why preventive care saves costs.',
        },
      ],
      voicePromptEn: 'Community triage and preventive care shield overburdened hospitals from avoidable chronic condition crises.',
      voicePromptVi: 'Phân loại tuyến cộng đồng và y tế dự phòng giúp bảo vệ bệnh viện quá tải khỏi các đợt bùng phát bệnh mạn tính có thể phòng tránh.',
      nextDayTeaser: {
        vi: 'Ngày 3: Già hóa tại nhà (Aging in Place) & Bài toán kiệt sức của người chăm sóc!',
        en: 'Day 3: Aging in place and supporting the caregiver economy!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng nhận định về năng lực hệ thống y tế và chọn đáp án chính xác nhất.',
          en: 'Listen to each statement on healthcare capacity and select the best answer.',
        },
        items: [
          {
            id: 'w333-d2-q1',
            audioText: 'Twentieth-century hospitals excelled at acute trauma, yet older populations mostly live with long-term chronic conditions.',
            question: {
              vi: 'Thách thức thiết kế cốt lõi của bệnh viện thế kỷ 20 khi dân số già đi là gì?',
              en: 'Why do traditional hospitals face structural strain as populations age?',
            },
            options: [
              'They were designed around acute emergencies rather than long-term chronic care',
              'Older adults rarely visit clinics for any health issue',
              'Modern hospitals no longer treat trauma cases',
              'Chronic conditions always resolve within a few days',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Bệnh viện truyền thống được tối ưu cho chấn thương cấp tính, trong khi người cao tuổi chủ yếu cần quản lý bệnh mạn tính dài hạn.',
              en: 'Hospitals were built for acute trauma, whereas aging populations primarily need ongoing chronic-condition management.',
            },
          },
          {
            id: 'w333-d2-q2',
            audioText: 'Strengthening primary clinics for early triage ensures patients receive appropriate help before hospital beds fill up.',
            question: {
              vi: 'Vai trò của phân loại sớm (early triage) tại phòng khám tuyến đầu là gì?',
              en: 'What does early triage at primary clinics accomplish?',
            },
            options: [
              'It cancels routine follow-up visits',
              'It matches patients to the right care level before hospital beds overflow',
              'It replaces all specialist doctors with nurses',
              'It shifts administrative duties onto patients',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Phân loại sớm ở tuyến cơ sở giúp bệnh nhân được xử lý đúng mức độ trước khi giường bệnh viện bị quá tải.',
              en: 'Early triage directs patients to appropriate care before hospital inpatient capacity fills up.',
            },
          },
          {
            id: 'w333-d2-q3',
            audioText: 'Ultimately, proactive preventive care—from nutrition coaching to hypertension screening—protects both patient dignity and budgets.',
            question: {
              vi: 'Chăm sóc dự phòng chủ động mang lại lợi ích kép nào theo đoạn nghe?',
              en: 'What dual benefit of preventive care does the speaker highlight?',
            },
            options: [
              'Higher pharmaceutical profits and shorter clinic hours',
              'Protecting patient dignity while containing healthcare budgets',
              'Eliminating the need for community health workers',
              'Replacing all nutrition coaching with surgery',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Y tế dự phòng vừa bảo vệ phẩm giá, sức khỏe người bệnh vừa giúp kiểm soát ngân sách y tế.',
              en: 'Preventive care protects both patient dignity and healthcare budgets.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'aging-in-place-caregiver-economy',
      title: {
        vi: 'Già hóa tại nhà & Kinh tế chăm sóc bền vững',
        en: 'Aging in Place & the Caregiver Economy',
      },
      subtitle: {
        vi: 'aging in place, caregiver burnout, long-term care, assisted living',
        en: 'Discuss home-based eldercare and supporting unpaid family caregivers',
      },
      goal: {
        vi: 'Phân tích nhu cầu sống độc lập tại nhà của người cao tuổi và áp lực vô hình lên lực lượng chăm sóc gia đình.',
        en: 'Articulate how smart home design and respite support empower both seniors and caregivers.',
      },
      intro: {
        vi: 'Phần lớn người lớn tuổi mong muốn được sống quen thuộc ngay tại ngôi nhà của mình (aging in place) thay vì viện dưỡng lão, nhưng điều đó thường dồn áp lực nặng nề lên con cái hoặc điều dưỡng. Hôm nay ta học cách bàn về kinh tế chăm sóc một cách nhân văn và sâu sắc.',
        en: 'Most seniors prefer aging in place within familiar neighborhoods rather than moving immediately into institutions, yet family caregivers often carry invisible strain. Today explores sustainable eldercare.',
      },
      vocab: [
        {
          en: 'aging in place',
          ipa: '/ˈeɪ.dʒɪŋ ɪn pleɪs/',
          vi: 'già hóa tại chỗ (sống an toàn, độc lập ngay tại nhà và cộng đồng quen thuộc khi về già)',
          example: 'Step-free showers and nearby grocery delivery make aging in place realistic for retirees.',
          exampleVi: 'Phòng tắm không bậc thềm và dịch vụ giao thực phẩm gần nhà giúp việc già hóa tại chỗ trở nên khả thi cho người hưu trí.',
        },
        {
          en: 'caregiver burnout',
          ipa: '/ˈker.ɡɪv.ɚ ˈbɜːrn.aʊt/',
          vi: 'tình trạng kiệt sức của người chăm sóc (thường là thân nhân chăm người bệnh dài ngày)',
          example: 'Paid respite leave helps prevent caregiver burnout among working adults caring for aging parents.',
          exampleVi: 'Chế độ nghỉ phép thay ca có lương giúp ngăn ngừa tình trạng kiệt sức của người lao động đang chăm sóc cha mẹ già.',
        },
        {
          en: 'long-term care',
          ipa: '/ˌlɔːŋ.tɜːrm ˈker/',
          vi: 'chăm sóc dài hạn (hỗ trợ sinh hoạt hằng ngày cho người cao tuổi hoặc suy giảm vận động)',
          example: 'Public insurance models struggle to price rising demand for long-term care services.',
          exampleVi: 'Các mô hình bảo hiểm công gặp nhiều thách thức trong việc định giá nhu cầu chăm sóc dài hạn đang tăng nhanh.',
        },
        {
          en: 'assisted living',
          ipa: '/əˈsɪs.tɪd ˈlɪv.ɪŋ/',
          vi: 'mô hình nhà ở có hỗ trợ sinh hoạt (kết hợp không gian riêng và dịch vụ y tế/chăm sóc)',
          example: 'Modern assisted living communities prioritize social clubs and autonomy alongside nursing support.',
          exampleVi: 'Các khu nhà ở có hỗ trợ hiện đại ưu tiên câu lạc bộ giao lưu và tính tự chủ song song hỗ trợ điều dưỡng.',
        },
      ],
      patterns: [
        {
          en: 'Supporting [aging in place] requires not only home modifications, but also [long-term care] networks that prevent [caregiver burnout].',
          vi: 'Hỗ trợ [già hóa tại chỗ] không chỉ cần cải tạo nhà ở, mà còn đòi hỏi mạng lưới [chăm sóc dài hạn] để ngăn [kiệt sức của người chăm sóc].',
        },
      ],
      pronunciation: [
        {
          sound: 'assisted /əˈsɪs.tɪd/ · caregiver /ˈker.ɡɪv.ɚ/',
          ipa: '/əˈsɪs.tɪd · ˈker.ɡɪv.ɚ/',
          tip: {
            vi: 'Giữ âm /ɪd/ nhẹ ở cuối "assisted" và nhấn âm đầu CARE trong "caregiver".',
            en: 'Keep the final /ɪd/ light in "assisted" and stress CARE in "caregiver".',
          },
          example: 'aging in place · caregiver burnout · assisted living',
        },
      ],
      audioLines: [
        'Most older adults cherish independence and strongly prefer aging in place over early institutionalization.',
        'Yet informal family support—mostly unpaid—carries much of the hidden weight of long-term care.',
        'Without community day centers or respite help, dedicated relatives quickly face severe caregiver burnout.',
        'Blending neighborhood home care with accessible assisted living lets seniors retain both safety and social connection.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 giải pháp cộng đồng giúp giảm bớt gánh nặng cho người chăm sóc gia đình.',
          en: 'Listen to the 4 lines and record one community solution that eases caregiver strain.',
        },
      ],
      voicePromptEn: 'Aging in place succeeds only when long-term care policies protect families from caregiver burnout.',
      voicePromptVi: 'Mô hình già hóa tại chỗ chỉ thành công khi chính sách chăm sóc dài hạn bảo vệ các gia đình khỏi tình trạng kiệt sức.',
      nextDayTeaser: {
        vi: 'Ngày 4: Y tế từ xa (Telemedicine), AI chẩn đoán & Nguy cơ khoảng cách số!',
        en: 'Day 4: Telemedicine, diagnostics, and bridging the senior digital divide!',
      },
    },
    {
      dayNumber: 4,
      slug: 'health-tech-telemedicine-diagnostics',
      title: {
        vi: 'Y tế từ xa, Chẩn đoán sớm & Khoảng cách số',
        en: 'Telemedicine, Diagnostics & Bridging the Digital Divide',
      },
      subtitle: {
        vi: 'telemedicine, early detection, diagnostic, digital divide',
        en: 'Weigh technological breakthroughs against accessibility for older patients',
      },
      goal: {
        vi: 'Đánh giá đa chiều lợi ích của công nghệ y tế từ xa và rủi ro bỏ rơi người cao tuổi không rành thiết bị số.',
        en: 'Evaluate the promise of remote health technology alongside usability barriers for seniors.',
      },
      intro: {
        vi: 'Thiết bị đeo theo dõi nhịp tim hay khám bệnh qua video giúp bệnh nhân vùng xa tiết kiệm hàng giờ di chuyển, nhưng không phải cụ ông cụ bà nào cũng thao tác được ứng dụng phức tạp. Hôm nay bạn luyện tư duy phản biện C1 về công nghệ y tế nhân bản.',
        en: 'Wearable sensors and video consultations save remote patients hours of travel, yet complex portals can lock out older users. Today explores human-centered health technology.',
      },
      vocab: [
        {
          en: 'telemedicine',
          ipa: '/ˌtel.əˈmed.ə.sɪn/',
          vi: 'y tế từ xa (tư vấn, theo dõi và khám chữa bệnh qua nền tảng số)',
          example: 'Telemedicine enables rural clinics to consult specialist cardiologists within minutes.',
          exampleVi: 'Y tế từ xa cho phép phòng khám nông thôn hội chẩn với bác sĩ tim mạch chuyên khoa chỉ trong vài phút.',
        },
        {
          en: 'early detection',
          ipa: '/ˈɜːr.li dɪˈtek.ʃən/',
          vi: 'phát hiện sớm (bệnh lý hoặc dấu hiệu bất thường)',
          example: 'Routine home monitoring improves early detection of irregular heart rhythms before strokes occur.',
          exampleVi: 'Theo dõi định kỳ tại nhà cải thiện khả năng phát hiện sớm rối loạn nhịp tim trước khi đột quỵ xảy ra.',
        },
        {
          en: 'diagnostic',
          ipa: '/ˌdaɪ.əɡˈnɑːs.tɪk/',
          vi: 'thuộc về chẩn đoán (hoặc công cụ chẩn đoán)',
          example: 'AI-assisted diagnostic imaging helps radiologists flag subtle anomalies faster during peak hours.',
          exampleVi: 'Chẩn đoán hình ảnh có AI hỗ trợ giúp bác sĩ phát hiện các bất thường nhỏ nhanh hơn trong giờ cao điểm.',
        },
        {
          en: 'digital divide',
          ipa: '/ˈdɪdʒ.ə.t̬əl dɪˈvaɪd/',
          vi: 'khoảng cách số (sự chênh lệch khả năng tiếp cận và sử dụng công nghệ số)',
          example: 'Replacing phone hotlines exclusively with smartphone apps widens the digital divide for older seniors.',
          exampleVi: 'Thay thế hoàn toàn đường dây nóng bằng ứng dụng điện thoại làm nới rộng khoảng cách số đối với người cao tuổi.',
        },
      ],
      patterns: [
        {
          en: 'While [telemedicine] and [diagnostic] tools accelerate [early detection], poorly designed apps risk deepening the [digital divide].',
          vi: 'Dù [y tế từ xa] và công cụ [chẩn đoán] đẩy nhanh [phát hiện sớm], ứng dụng thiết kế kém dễ làm sâu sắc thêm [khoảng cách số].',
        },
      ],
      pronunciation: [
        {
          sound: 'diagnostic /ˌdaɪ.əɡˈnɑːs.tɪk/ · telemedicine /ˌtel.əˈmed.ə.sɪn/',
          ipa: '/ˌdaɪ.əɡˈnɑːs.tɪk · ˌtel.əˈmed.ə.sɪn/',
          tip: {
            vi: 'Nhấn âm NOSS trong "diagnostic" và MED trong "telemedicine".',
            en: 'Stress NOSS in "diagnostic" and MED in "telemedicine".',
          },
          example: 'diagnostic · telemedicine · early detection',
        },
      ],
      audioLines: [
        'Digital health tools promise faster diagnostic screening and seamless follow-ups from a patient’s living room.',
        'When wearable alerts catch subtle blood-pressure spikes, early detection prevents costly hospital admissions.',
        'Yet telemedicine fails if elderly patients face tiny fonts, multi-step logins, and unreliable rural broadband.',
        'Closing the digital divide means keeping voice hotlines and intuitive interfaces alongside cutting-edge tools.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và đề xuất 1 nguyên tắc thiết kế giúp ứng dụng y tế thân thiện hơn với người lớn tuổi.',
          en: 'Listen to the 4 lines and record one design rule that makes telemedicine friendlier for older adults.',
        },
      ],
      voicePromptEn: 'Telemedicine only fulfills its early detection promise when intuitive design bridges the digital divide.',
      voicePromptVi: 'Y tế từ xa chỉ phát huy trọn vẹn tiềm năng phát hiện sớm khi thiết kế trực quan thu hẹp được khoảng cách số.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp C1—Kéo dài năm sống khỏe (Healthspan) & Đoàn kết liên thế hệ!',
        en: 'Day 5: C1 synthesis on healthspan, pension solvency, and solidarity!',
      },
    },
    {
      dayNumber: 5,
      slug: 'intergenerational-solidarity-pension-reform',
      title: {
        vi: 'Tổng hợp C1: Sống khỏe (Healthspan) & An sinh bền vững',
        en: 'C1 Synthesis: Healthspan & Sustainable Solidarity',
      },
      subtitle: {
        vi: 'solvency, pension, healthspan, reconfigure',
        en: 'Connect preventive longevity with fair intergenerational fiscal policy',
      },
      goal: {
        vi: 'Phân biệt "lifespan" (tuổi thọ) với "healthspan" (số năm sống khỏe mạnh) và lập luận mạch lạc về cải cách an sinh liên thế hệ.',
        en: 'Contrast lifespan with healthspan and present a nuanced C1 argument on sustainable pension reform.',
      },
      intro: {
        vi: 'Mục tiêu hiện đại không chỉ là kéo dài số năm sống (lifespan), mà là mở rộng số năm sống khỏe mạnh, minh mẫn (healthspan). Ngày 5 kết nối góc nhìn y tế, lao động và tài chính công thành một bài nói C1 hoàn chỉnh.',
        en: 'The modern goal is not merely adding years to life, but expanding healthspan—years lived in vitality. Day 5 weaves health, labor, and fiscal sustainability into one cohesive C1 talk.',
      },
      vocab: [
        {
          en: 'solvency',
          ipa: '/ˈsɑːl.vən.si/',
          vi: 'khả năng chi trả tài chính dài hạn (không bị vỡ quỹ)',
          example: 'Gradual contribution adjustments protect the long-term solvency of national health insurance funds.',
          exampleVi: 'Việc điều chỉnh mức đóng theo lộ trình giúp bảo vệ khả năng chi trả dài hạn của quỹ bảo hiểm y tế quốc gia.',
        },
        {
          en: 'pension',
          ipa: '/ˈpen.ʃən/',
          vi: 'lương hưu, quỹ hưu trí',
          example: 'Flexible phased retirement allows workers to draw a partial pension while mentoring younger staff.',
          exampleVi: 'Nghỉ hưu từng phần linh hoạt cho phép người lao động nhận một phần lương hưu trong khi tiếp tục dẫn dắt nhân sự trẻ.',
        },
        {
          en: 'healthspan',
          ipa: '/ˈhelθ.spæn/',
          vi: 'tuổi thọ khỏe mạnh (số năm sống không bệnh tật nặng, giữ được tự chủ)',
          example: 'Strength training, social ties, and clean air extend healthspan far more reliably than late-stage interventions.',
          exampleVi: 'Rèn luyện thể lực, gắn kết xã hội và không khí sạch kéo dài số năm sống khỏe đáng tin cậy hơn nhiều so với can thiệp muộn.',
        },
        {
          en: 'reconfigure',
          ipa: '/ˌriː.kənˈfɪɡ.jɚ/',
          vi: 'tái cấu trúc, sắp xếp lại mô hình vận hành',
          example: 'Aging societies must reconfigure workplaces around ergonomic flexibility and lifelong reskilling.',
          exampleVi: 'Các xã hội già hóa phải tái cấu trúc nơi làm việc theo hướng linh hoạt công thái học và đào tạo lại suốt đời.',
        },
      ],
      patterns: [
        {
          en: 'Extending [healthspan] while we [reconfigure] mid-career jobs protects both [pension] [solvency] and human dignity.',
          vi: 'Kéo dài [số năm sống khỏe] đồng thời [tái cấu trúc] công việc giữa sự nghiệp giúp bảo vệ cả [khả năng chi trả] của [quỹ hưu trí] lẫn phẩm giá con người.',
        },
      ],
      pronunciation: [
        {
          sound: 'solvency /ˈsɑːl.vən.si/ · reconfigure /ˌriː.kənˈfɪɡ.jɚ/',
          ipa: '/ˈsɑːl.vən.si · ˌriː.kənˈfɪɡ.jɚ/',
          tip: {
            vi: 'Nhấn âm SOL trong "solvency" và FIG trong "reconfigure".',
            en: 'Stress SOL in "solvency" and FIG in "reconfigure".',
          },
          example: 'solvency · reconfigure · healthspan · pension',
        },
      ],
      audioLines: [
        'Public policy often treats aging purely as a crisis of pension solvency and rising medical bills.',
        'Yet extending healthspan—years lived free of disabling illness—changes the entire fiscal equation.',
        'When societies reconfigure careers around flexible schedules, experienced older adults remain vital contributors by choice.',
        'Solidarity between generations thrives when youth affordability and senior dignity are funded as shared priorities.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và tự trình bày bài nói 1 phút về cách nâng cao "healthspan" giúp giảm áp lực lên hệ thống hưu trí.',
          en: 'Listen and deliver a 1-minute unscripted talk on how expanding healthspan eases pension pressure.',
        },
      ],
      voicePromptEn: 'Investing in healthspan and flexible work helps reconfigure aging societies while preserving pension solvency.',
      voicePromptVi: 'Đầu tư vào số năm sống khỏe và việc làm linh hoạt giúp tái cấu trúc xã hội già hóa mà vẫn giữ vững khả năng chi trả hưu trí.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ chủ đề Già hóa & Y tế!',
        en: 'Day 6: 8-second Speed Drill on aging policy and healthcare innovation!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week333-healthcare-aging-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chính sách Y tế & Xã hội Già hóa',
        en: 'Speed Drill: Healthcare Capacity & Longevity Policy',
      },
      subtitle: {
        vi: 'palliative, workforce shortage, out-of-pocket, proactive',
        en: 'Respond incisively in 8 seconds to healthcare dilemmas',
      },
      goal: {
        vi: 'Phản xạ nhanh bằng tiếng Anh C1 trước các câu hỏi về thiếu hụt nhân lực y tế, chi phí tự chi trả và chăm sóc chủ động.',
        en: 'Answer tough healthcare capacity and cost questions smoothly within 8 seconds.',
      },
      intro: {
        vi: 'Speed Drill Tuần 333! Hãy nghe từng câu hỏi chính sách y tế và bật ra câu trả lời mạch lạc, giàu thuật ngữ trong 8 giây.',
        en: 'Time for your Week 333 Speed Drill! Respond concisely within 8 seconds to three realistic healthcare policy scenarios.',
      },
      vocab: [
        {
          en: 'palliative',
          ipa: '/ˈpæl.i.ə.t̬ɪv/',
          vi: 'chăm sóc giảm nhẹ (giảm đau đớn và nâng cao chất lượng sống cho bệnh nhân nặng)',
          example: 'Expanding home palliative teams honors patient comfort without unnecessary intensive-care stays.',
          exampleVi: 'Mở rộng đội ngũ chăm sóc giảm nhẹ tại nhà tôn trọng sự thoải mái của bệnh nhân mà không cần nằm hồi sức quá mức.',
        },
        {
          en: 'workforce shortage',
          ipa: '/ˈwɜːrk.fɔːrs ˈʃɔːr.t̬ɪdʒ/',
          vi: 'sự thiếu hụt nhân lực',
          example: 'Fixing the nursing workforce shortage requires safer staffing ratios alongside competitive pay.',
          exampleVi: 'Khắc phục thiếu hụt nhân lực điều dưỡng đòi hỏi tỷ lệ phân công an toàn song song mức lương cạnh tranh.',
        },
        {
          en: 'out-of-pocket',
          ipa: '/ˌaʊt̬.əvˈpɑː.kɪt/',
          vi: 'tự chi trả bằng tiền túi (ngoài phần bảo hiểm thanh toán)',
          example: 'Steep out-of-pocket medication fees cause some retirees to skip essential prescriptions.',
          exampleVi: 'Chi phí thuốc tự chi trả cao khiến một số người hưu trí bỏ liều thuốc thiết yếu.',
        },
        {
          en: 'proactive',
          ipa: '/ˌproʊˈæk.tɪv/',
          vi: 'chủ động đi trước (phòng ngừa thay vì bị động xử lý hậu quả)',
          example: 'A proactive health strategy rewards clinics for keeping patients well rather than billing per procedure.',
          exampleVi: 'Chiến lược y tế chủ động thưởng cho phòng khám khi giữ bệnh nhân khỏe mạnh thay vì tính phí theo từng thủ thuật.',
        },
      ],
      patterns: [
        {
          en: 'Unless we ease the [workforce shortage] and cap [out-of-pocket] costs, shifting toward [proactive] care remains difficult.',
          vi: 'Nếu không giải quyết [thiếu hụt nhân lực] và giới hạn chi phí [tự chi trả], việc chuyển sang chăm sóc [chủ động] vẫn rất khó khăn.',
        },
      ],
      pronunciation: [
        {
          sound: 'palliative /ˈpæl.i.ə.t̬ɪv/ · proactive /ˌproʊˈæk.tɪv/',
          ipa: '/ˈpæl.i.ə.t̬ɪv · ˌproʊˈæk.tɪv/',
          tip: {
            vi: 'Nhấn âm PAL trong "palliative" và AC trong "proactive".',
            en: 'Stress PAL in "palliative" and AC in "proactive".',
          },
          example: 'palliative · proactive · workforce shortage',
        },
      ],
      audioLines: [
        'High out-of-pocket costs deter lower-income seniors from seeking routine blood pressure checks early.',
        'At the same time, a persistent workforce shortage leaves remaining doctors and nurses stretched thin.',
        'Training community nurses in home palliative and preventive support relieves overcrowded hospital corridors.',
        'Shifting incentives toward proactive health outcomes improves quality of life at every age.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu và kiểm tra lại độ rõ của âm cuối trong "proactive" và "shortage".',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, checking ending clarity on "proactive" and "shortage".',
        },
      ],
      voicePromptEn: 'Capping out-of-pocket fees and easing the clinical workforce shortage make proactive care achievable.',
      voicePromptVi: 'Giới hạn chi phí tự chi trả và giảm tình trạng thiếu hụt nhân lực lâm sàng giúp việc chăm sóc chủ động trở nên khả thi.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội đồng Y tế Quốc gia cùng Giám đốc Y tế Dr. Kenji Sato!',
        en: 'Day 7: Role-play future-proofing healthcare with Chief Medical Officer Dr. Kenji Sato!',
      },
      speedDrill: [
        {
          id: 'w333-sd1',
          promptEn: 'Why is simply raising the retirement age an incomplete solution to a climbing dependency ratio?',
          promptVi: 'Vì sao chỉ tăng tuổi nghỉ hưu là giải pháp chưa trọn vẹn cho tỷ số phụ thuộc tăng cao?',
          sampleAnswerEn: 'Because manual workers cannot stay healthy in demanding jobs unless we expand healthspan and reconfigure workplaces flexibly.',
          sampleAnswerVi: 'Vì người lao động chân tay khó duy trì sức khỏe ở việc nặng nếu ta không kéo dài năm sống khỏe và tái cấu trúc nơi làm việc linh hoạt.',
          targetSeconds: 8,
        },
        {
          id: 'w333-sd2',
          promptEn: 'A hospital wants to replace all phone appointment lines with a mobile app. What risk do you raise?',
          promptVi: 'Một bệnh viện muốn thay toàn bộ tổng đài đặt lịch bằng app di động. Bạn nêu rủi ro gì?',
          sampleAnswerEn: 'Going app-only widens the digital divide for older seniors, blocking early detection and pushing mild cases into overburdened ERs.',
          sampleAnswerVi: 'Chỉ dùng app sẽ nới rộng khoảng cách số với người cao tuổi, cản trở phát hiện sớm và đẩy ca nhẹ vào phòng cấp cứu quá tải.',
          targetSeconds: 8,
        },
        {
          id: 'w333-sd3',
          promptEn: 'How does supporting family caregivers protect public hospital budgets?',
          promptVi: 'Hỗ trợ người chăm sóc gia đình giúp bảo vệ ngân sách bệnh viện công bằng cách nào?',
          sampleAnswerEn: 'Preventing caregiver burnout keeps aging-in-place plans stable, avoiding premature long-term care admissions and costly crises.',
          sampleAnswerVi: 'Ngăn kiệt sức người chăm sóc giúp kế hoạch già hóa tại nhà ổn định, tránh nhập viện dài hạn sớm và các ca cấp cứu tốn kém.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week333-health-ministry-briefing-roleplay',
      title: {
        vi: 'Nhập vai: Tái thiết kế Hệ thống Y tế Tương lai',
        en: 'Role-Play: Future-Proofing Healthcare Systems',
      },
      subtitle: {
        vi: 'geriatric, scalable, reimbursement, sustainable',
        en: '6-turn strategic briefing with Dr. Kenji Sato',
      },
      goal: {
        vi: 'Điều phối hội thoại C1 cùng Giám đốc Y tế Dr. Kenji Sato về chăm sóc lão khoa, nhân rộng mô hình số thân thiện và tài chính y tế bền vững.',
        en: 'Collaborate fluently with Chief Medical Officer Dr. Kenji Sato on scalable geriatric and preventive care.',
      },
      intro: {
        vi: 'Bạn đang họp chiến lược cùng Giám đốc Y tế Dr. Kenji Sato để cải tổ hệ thống chăm sóc sức khỏe cho dân số đang già hóa nhanh. Hãy vận dụng linh hoạt thuật ngữ của cả Tuần 333!',
        en: 'You are in a strategic briefing with Chief Medical Officer Dr. Kenji Sato to modernize healthcare for a rapidly aging population. Apply Week 333 terms persuasively!',
      },
      vocab: [
        {
          en: 'geriatric',
          ipa: '/ˌdʒer.iˈæt.rɪk/',
          vi: 'thuộc về lão khoa (y học chăm sóc người cao tuổi)',
          example: 'Every medical school needs mandatory geriatric training as life expectancy climbs.',
          exampleVi: 'Mọi trường y đều cần đào tạo bắt buộc về lão khoa khi tuổi thọ người dân tăng lên.',
        },
        {
          en: 'scalable',
          ipa: '/ˈskeɪ.lə.bəl/',
          vi: 'có thể nhân rộng quy mô hiệu quả',
          example: 'Neighborhood nurse visits proved to be a scalable way to monitor post-surgery recovery.',
          exampleVi: 'Mô hình điều dưỡng thăm khám tại khu dân cư chứng minh là giải pháp có thể nhân rộng để theo dõi hậu phẫu.',
        },
        {
          en: 'reimbursement',
          ipa: '/ˌriː.ɪmˈbɜːrs.mənt/',
          vi: 'cơ chế hoàn trả / chi trả bảo hiểm y tế',
          example: 'Updating insurance reimbursement rules incentivizes clinics to spend time on nutrition and prevention.',
          exampleVi: 'Cập nhật quy định chi trả bảo hiểm khuyến khích phòng khám đầu tư thời gian vào dinh dưỡng và dự phòng.',
        },
        {
          en: 'sustainable',
          ipa: '/səˈsteɪ.nə.bəl/',
          vi: 'bền vững lâu dài (về tài chính, nhân lực và môi trường)',
          example: 'Sustainable eldercare balances public funding, community support, and workplace flexibility.',
          exampleVi: 'Chăm sóc người cao tuổi bền vững cân bằng giữa ngân sách công, hỗ trợ cộng đồng và sự linh hoạt nơi làm việc.',
        },
      ],
      patterns: [
        {
          en: 'By aligning [reimbursement] incentives with [geriatric] prevention, we make home care both [scalable] and fiscally [sustainable].',
          vi: 'Bằng cách gắn cơ chế [chi trả bảo hiểm] với dự phòng [lão khoa], ta biến chăm sóc tại nhà thành mô hình vừa [nhân rộng được] vừa [bền vững] tài chính.',
        },
      ],
      pronunciation: [
        {
          sound: 'geriatric /ˌdʒer.iˈæt.rɪk/ · reimbursement /ˌriː.ɪmˈbɜːrs.mənt/',
          ipa: '/ˌdʒer.iˈæt.rɪk · ˌriː.ɪmˈbɜːrs.mənt/',
          tip: {
            vi: 'Nhấn âm AT trong "geriatric" và BURS trong "reimbursement".',
            en: 'Stress AT in "geriatric" and BURS in "reimbursement".',
          },
          example: 'geriatric · reimbursement · scalable · sustainable',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Kenji Sato',
          text: 'Our dependency ratio just hit a record high, and hospital wards are visibly overburdened.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That is why we must shift resources from late hospital stays toward community preventive care.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Kenji Sato',
          text: 'Agreed, though telemedicine portals still confuse patients struggling with the digital divide.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Pairing simple voice check-ins with neighborhood geriatric triage keeps early detection inclusive.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Kenji Sato',
          text: 'How do we protect family relatives from caregiver burnout without breaking budget solvency?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Reform reimbursement toward scalable home respite so aging in place stays sustainable.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng Dr. Kenji Sato và tự chấm điểm theo bảng tiêu chí Tuần 333.',
          en: 'Complete all 6 briefing turns with Dr. Kenji Sato and score yourself on the Week 333 rubric.',
        },
      ],
      voicePromptEn: 'Aligning geriatric reimbursement with preventive home care makes aging in place both scalable and sustainable.',
      voicePromptVi: 'Gắn cơ chế chi trả lão khoa với chăm sóc dự phòng tại nhà giúp mô hình già hóa tại chỗ vừa nhân rộng được vừa bền vững.',
      nextDayTeaser: {
        vi: 'Tuần 334: Di cư toàn cầu, Bản sắc & Hòa nhập văn hóa!',
        en: 'Week 334: Global Migration, Identity & Integration!',
      },
      rolePlay: {
        scenario: {
          vi: 'Cuộc họp chiến lược y tế cùng Giám đốc Y tế Dr. Kenji Sato về tương lai chăm sóc người cao tuổi.',
          en: 'Healthcare strategy briefing with Chief Medical Officer Dr. Kenji Sato on aging populations.',
        },
        partnerName: 'Dr. Kenji Sato',
        learnerRole: 'Cố vấn Chiến lược Y tế (Healthcare Strategist)',
        lines: [
          {
            speaker: 'partner',
            en: 'As our demographic shift accelerates, emergency rooms are overwhelmed by chronic conditions. Where should reform begin?',
            vi: 'Khi chuyển dịch nhân khẩu học tăng tốc, các phòng cấp cứu đang quá tải vì bệnh mạn tính. Cải cách nên bắt đầu từ đâu?',
          },
          {
            speaker: 'learner',
            en: 'Start upstream: pair primary-clinic triage with proactive preventive care so we extend healthspan rather than waiting for hospital crises.',
            vi: 'Hãy bắt đầu từ thượng nguồn: kết hợp phân loại tuyến phòng khám cơ sở với y tế dự phòng chủ động để kéo dài năm sống khỏe thay vì chờ ca cấp cứu.',
            hint: {
              vi: 'Dùng "triage", "proactive preventive care", và "healthspan".',
              en: 'Include "triage", "proactive preventive care", and "healthspan".',
            },
          },
          {
            speaker: 'partner',
            en: 'We piloted telemedicine monitoring for seniors, yet many dropped out because of the digital divide.',
            vi: 'Chúng tôi đã thí điểm theo dõi y tế từ xa cho người cao tuổi, nhưng nhiều bác bỏ cuộc vì khoảng cách số.',
          },
          {
            speaker: 'learner',
            en: 'Keep voice-first options alongside community geriatric clinics so early detection stays accessible while easing our nursing workforce shortage.',
            vi: 'Hãy giữ lựa chọn gọi thoại trực tiếp song song phòng khám lão khoa cộng đồng để việc phát hiện sớm vẫn dễ tiếp cận mà giảm bớt thiếu hụt điều dưỡng.',
            hint: {
              vi: 'Kết hợp "geriatric", "early detection", và "workforce shortage".',
              en: 'Combine "geriatric", "early detection", and "workforce shortage".',
            },
          },
          {
            speaker: 'partner',
            en: 'What about families trying to support aging in place? Many report severe caregiver burnout.',
            vi: 'Còn các gia đình muốn hỗ trợ người thân già hóa tại nhà thì sao? Nhiều người báo cáo tình trạng kiệt sức nặng nề.',
          },
          {
            speaker: 'learner',
            en: 'If we update insurance reimbursement to cover scalable respite visits, we protect caregivers and keep long-term care fiscally sustainable.',
            vi: 'Nếu ta cập nhật cơ chế chi trả bảo hiểm cho các lượt chăm sóc thay ca có thể nhân rộng, ta vừa bảo vệ người thân vừa giữ hệ thống chăm sóc dài hạn bền vững.',
            hint: {
              vi: 'Dùng "reimbursement", "scalable", "long-term care", và "sustainable".',
              en: 'Weave in "reimbursement", "scalable", "long-term care", and "sustainable".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_334 = buildWeekLessons({
  weekNumber: 334,
  level: 'Level B2→C1',
  weekTitleVi: 'Di cư toàn cầu, Bản sắc & Hòa nhập văn hóa',
  weekTitleEn: 'Global Migration, Identity & Integration',
  days: [
    {
      dayNumber: 1,
      slug: 'push-pull-factors-climate-migration',
      title: {
        vi: 'Động lực di cư toàn cầu & Di cư do biến đổi khí hậu',
        en: 'Global Push–Pull Factors & Climate Displacement',
      },
      subtitle: {
        vi: 'displacement, push-pull factors, diaspora, remittance',
        en: 'Frame global human mobility with historical and economic precision',
      },
      goal: {
        vi: 'Giải thích nguyên nhân di cư đa tầng—từ chênh lệch kinh tế đến biến đổi khí hậu—bằng từ vựng chuẩn C1.',
        en: 'Explain multifaceted drivers of global migration using accurate demographic and economic terms.',
      },
      intro: {
        vi: 'Con người dịch chuyển qua biên giới vì nhiều nguyên nhân đan xen: tìm cơ hội nghề nghiệp, đoàn tụ gia đình, hay rời vùng hạn hán và nước biển dâng. Tuần 334 trang bị cho bạn ngôn ngữ tinh tế để bàn về di cư, bản sắc và sự gắn kết cộng đồng.',
        en: 'People cross borders for overlapping reasons: career opportunity, family ties, or escaping drought and rising seas. Week 334 gives you nuanced C1 vocabulary for migration, identity, and belonging.',
      },
      vocab: [
        {
          en: 'displacement',
          ipa: '/dɪsˈpleɪs.mənt/',
          vi: 'sự di dời cưỡng bức / mất chỗ ở (do thiên tai, xung đột hoặc biến đổi khí hậu)',
          example: 'Coastal erosion and prolonged droughts are accelerating internal displacement across vulnerable deltas.',
          exampleVi: 'Xói lở bờ biển và hạn hán kéo dài đang đẩy nhanh tình trạng di dời nội địa tại các vùng đồng bằng dễ tổn thương.',
        },
        {
          en: 'push-pull factors',
          ipa: '/ˈpʊʃ.pʊl ˈfæk.tɚz/',
          vi: 'các yếu tố đẩy và kéo (động lực rời nơi cũ và sức hút từ nơi mới)',
          example: 'Migration economists analyze both push-pull factors such as local instability and overseas labor demand.',
          exampleVi: 'Các nhà kinh tế học di cư phân tích cả yếu tố đẩy-kéo như bất ổn tại chỗ và nhu cầu nhân lực ở nước ngoài.',
        },
        {
          en: 'diaspora',
          ipa: '/daɪˈæs.pɚ.ə/',
          vi: 'cộng đồng người xa xứ (những cộng đồng gốc một quốc gia sinh sống ở nhiều nước)',
          example: 'A vibrant diaspora often bridges trade, research collaboration, and cultural exchange between nations.',
          exampleVi: 'Một cộng đồng người xa xứ năng động thường làm cầu nối thương mại, hợp tác nghiên cứu và giao lưu văn hóa giữa các quốc gia.',
        },
        {
          en: 'remittance',
          ipa: '/rɪˈmɪt̬.əns/',
          vi: 'kiều hối (tiền người lao động ở nước ngoài gửi về cho gia đình quê nhà)',
          example: 'Steady remittance flows help families back home finance schooling, clinics, and small businesses.',
          exampleVi: 'Dòng kiều hối ổn định giúp các gia đình ở quê nhà trang trải học phí, y tế và mở cơ sở kinh doanh nhỏ.',
        },
      ],
      patterns: [
        {
          en: 'Driven by intertwined [push-pull factors] including climate [displacement], [diaspora] networks sustain home communities via [remittances] and knowledge transfer.',
          vi: 'Được thúc đẩy bởi các [yếu tố đẩy-kéo] đan xen gồm cả [di dời] khí hậu, mạng lưới [cộng đồng xa xứ] tiếp sức cho quê nhà qua [kiều hối] và chuyển giao tri thức.',
        },
      ],
      pronunciation: [
        {
          sound: 'diaspora /daɪˈæs.pɚ.ə/ · remittance /rɪˈmɪt̬.əns/',
          ipa: '/daɪˈæs.pɚ.ə · rɪˈmɪt̬.əns/',
          tip: {
            vi: 'Nhấn âm 2 AS trong "diaspora" (dy-AS-puh-ruh) và MIT trong "remittance".',
            en: 'Stress AS in "diaspora" (dy-AS-puh-ruh) and MIT in "remittance".',
          },
          example: 'diaspora · remittance · displacement',
        },
      ],
      audioLines: [
        'Human migration rarely stems from a single headline event; it evolves from complex push-pull factors.',
        'Slow-onset climate displacement—like salinization and heat stress—increasingly reshapes rural livelihoods.',
        'Once settled abroad, diaspora communities often send vital remittances that stabilize extended families.',
        'Understanding both origin pressures and host-country needs leads to far smarter policy conversations.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý đọc chuẩn "diaspora" (/daɪˈæs.pɚ.ə/) và thu âm 1 nhận định về vai trò cầu nối của cộng đồng xa xứ.',
          en: 'Listen to the 4 lines, nail the stress in "diaspora", and record one insight on diaspora networks.',
        },
      ],
      voicePromptEn: 'Complex push-pull factors drive global mobility, while diaspora ties channel remittances and ideas across borders.',
      voicePromptVi: 'Các yếu tố đẩy-kéo phức tạp thúc đẩy sự dịch chuyển toàn cầu, trong khi gắn kết cộng đồng xa xứ luân chuyển kiều hối và tri thức xuyên biên giới.',
      nextDayTeaser: {
        vi: 'Ngày 2: Chảy máu chất xám (Brain Drain) hay Tuần hoàn nhân tài & Bài kiểm tra nghe C1!',
        en: 'Day 2: Brain drain vs. talent circulation and a C1 listening check!',
      },
    },
    {
      dayNumber: 2,
      slug: 'brain-drain-talent-circulation',
      title: {
        vi: 'Chảy máu chất xám hay Tuần hoàn nhân tài?',
        en: 'Brain Drain vs. Global Talent Circulation',
      },
      subtitle: {
        vi: 'brain drain, talent circulation, skilled migration, credential recognition',
        en: 'Analyze skilled mobility and how countries turn loss into mutual gain',
      },
      goal: {
        vi: 'Nghe hiểu và tranh luận cân bằng về tác động hai chiều của di cư lao động trình độ cao.',
        en: 'Comprehend and evaluate both costs and mutual gains of high-skilled international mobility.',
      },
      intro: {
        vi: 'Khi bác sĩ hay kỹ sư rời quê hương sang nước khác làm việc, quốc gia xuất phát có thể hụt nhân lực, nhưng nếu có cơ chế công nhận bằng cấp và kết nối trở lại, sự ra đi đó có thể biến thành "tuần hoàn nhân tài". Hôm nay bạn luyện nghe sâu với bài kiểm tra 3 câu.',
        en: 'When engineers or physicians move abroad, origin countries can lose vital skills—yet fair credential recognition and return networks can turn loss into brain circulation. Today features a 3-item listening check.',
      },
      vocab: [
        {
          en: 'brain drain',
          ipa: '/ˈbreɪn dreɪn/',
          vi: 'chảy máu chất xám (sự ra đi hàng loạt của nhân lực trình độ cao)',
          example: 'Smaller regions suffer acute brain drain when top medical graduates see few local research opportunities.',
          exampleVi: 'Các vùng nhỏ chịu cảnh chảy máu chất xám nặng khi sinh viên y xuất sắc thấy ít cơ hội nghiên cứu tại chỗ.',
        },
        {
          en: 'talent circulation',
          ipa: '/ˈtæl.ənt ˌsɜːr.kjəˈleɪ.ʃən/',
          vi: 'tuần hoàn nhân tài (sự luân chuyển tri thức và chuyên gia hai chiều giữa các nước)',
          example: 'Joint research grants encourage talent circulation rather than permanent one-way departures.',
          exampleVi: 'Các quỹ nghiên cứu chung khuyến khích tuần hoàn nhân tài thay vì rời đi một chiều vĩnh viễn.',
        },
        {
          en: 'skilled migration',
          ipa: '/skɪld maɪˈɡreɪ.ʃən/',
          vi: 'di cư lao động có tay nghề / chuyên môn cao',
          example: 'Points-based visas channel skilled migration toward sectors facing acute engineering shortages.',
          exampleVi: 'Thị thực tính điểm định hướng dòng di cư có tay nghề vào những ngành đang thiếu hụt kỹ sư.',
        },
        {
          en: 'credential recognition',
          ipa: '/krɪˈden.ʃəl ˌrek.əɡˈnɪʃ.ən/',
          vi: 'sự công nhận bằng cấp / chứng chỉ chuyên môn xuyên biên giới',
          example: 'Slow credential recognition forces qualified foreign nurses into low-wage jobs below their training.',
          exampleVi: 'Việc công nhận bằng cấp chậm chạp buộc nhiều điều dưỡng nước ngoài đủ năng lực phải làm việc phổ thông dưới trình độ.',
        },
      ],
      patterns: [
        {
          en: 'Streamlining [credential recognition] reduces wasted skills in [skilled migration], while bilateral partnerships turn [brain drain] into [talent circulation].',
          vi: 'Tinh giản [công nhận bằng cấp] giúp giảm lãng phí kỹ năng trong [di cư có tay nghề], còn hợp tác song phương biến [chảy máu chất xám] thành [tuần hoàn nhân tài].',
        },
      ],
      pronunciation: [
        {
          sound: 'circulation /ˌsɜːr.kjəˈleɪ.ʃən/ · migration /maɪˈɡreɪ.ʃən/',
          ipa: '/ˌsɜːr.kjəˈleɪ.ʃən · maɪˈɡreɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm LAY trong "circulation" và GRAY trong "migration".',
            en: 'Stress LAY in "circulation" and GRAY in "migration".',
          },
          example: 'talent circulation · skilled migration · brain drain',
        },
      ],
      audioLines: [
        'For decades, economists viewed skilled migration as a zero-sum loss called brain drain.',
        'Yet host countries often waste incoming expertise through rigid credential recognition delays—driving doctors into delivery jobs.',
        'Meanwhile, origin nations benefit when alumni abroad invest in startups, mentor students, or return with new patents.',
        'Smart bilateral agreements convert one-way brain drain into mutually rewarding talent circulation.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn audio, hoàn thành bài trắc nghiệm 3 câu và thu âm lại giải pháp tránh lãng phí bằng cấp của lao động nhập cư.',
          en: 'Listen to the passage, finish the 3-question quiz, and record one way to avoid wasting immigrant credentials.',
        },
      ],
      voicePromptEn: 'Faster credential recognition unlocks skilled migration potential, while joint ventures turn brain drain into talent circulation.',
      voicePromptVi: 'Công nhận bằng cấp nhanh hơn khai mở tiềm năng di cư có tay nghề, còn các dự án chung biến chảy máu chất xám thành tuần hoàn nhân tài.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bản sắc song văn hóa & Chuyển mã giao tiếp giữa hai thế giới!',
        en: 'Day 3: Bicultural identity, code-switching, and integration vs. assimilation!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn phân tích về di cư nhân lực và chọn đáp án đúng nhất.',
          en: 'Listen to each clip on skilled mobility and select the best answer.',
        },
        items: [
          {
            id: 'w334-d2-q1',
            audioText: 'Yet host countries often waste incoming expertise through rigid credential recognition delays—driving doctors into delivery jobs.',
            question: {
              vi: 'Theo đoạn nghe, nguyên nhân nào khiến các nước tiếp nhận lãng phí chuyên môn của người nhập cư?',
              en: 'Why do host countries frequently waste the expertise of skilled newcomers?',
            },
            options: [
              'Immigrants refuse to work in healthcare or engineering',
              'Slow, rigid credential recognition keeps qualified professionals out of their fields',
              'Universities ban international degrees automatically',
              'Delivery jobs pay higher salaries than hospitals',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự chậm trễ và cứng nhắc trong công nhận bằng cấp đẩy các chuyên gia đủ năng lực sang công việc phổ thông.',
              en: 'Rigid credential recognition delays prevent qualified newcomers from practicing their professions.',
            },
          },
          {
            id: 'w334-d2-q2',
            audioText: 'Meanwhile, origin nations benefit when alumni abroad invest in startups, mentor students, or return with new patents.',
            question: {
              vi: 'Quốc gia xuất phát có thể hưởng lợi từ cộng đồng chuyên gia ở nước ngoài bằng cách nào?',
              en: 'How can origin nations gain from professionals working abroad?',
            },
            options: [
              'By restricting all overseas travel for graduates',
              'Through diaspora startup investment, mentorship, and returning innovators',
              'By cutting ties with international research institutions',
              'Only through mandatory government taxation of wages',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Họ đầu tư khởi nghiệp, cố vấn sinh viên trong nước hoặc mang bằng sáng chế mới trở về.',
              en: 'Alumni abroad invest in local startups, mentor students, and return with patents.',
            },
          },
          {
            id: 'w334-d2-q3',
            audioText: 'Smart bilateral agreements convert one-way brain drain into mutually rewarding talent circulation.',
            question: {
              vi: 'Hiệp định song phương thông minh hướng đến kết quả nào?',
              en: 'What shift do smart bilateral agreements aim to achieve?',
            },
            options: [
              'Halting skilled migration altogether',
              'Converting one-way brain drain into mutually beneficial talent circulation',
              'Eliminating visa screenings completely',
              'Keeping workers permanently isolated from home countries',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Chuyển dòng chảy một chiều (brain drain) thành sự luân chuyển hai bên cùng có lợi (talent circulation).',
              en: 'Turning one-way brain drain into two-way, mutually rewarding talent circulation.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'bicultural-identity-code-switching',
      title: {
        vi: 'Bản sắc song văn hóa & Chuyển mã giao tiếp',
        en: 'Bicultural Identity & Navigating Two Worlds',
      },
      subtitle: {
        vi: 'bicultural, assimilation, integration, code-switching',
        en: 'Contrast cultural erasure with respectful mutual integration',
      },
      goal: {
        vi: 'Phân biệt rạch ròi giữa đồng hóa (assimilation) và hòa nhập tôn trọng bản sắc (integration) ở trình độ C1.',
        en: 'Distinguish assimilation from two-way integration while articulating bicultural identity fluently.',
      },
      intro: {
        vi: 'Người nhập cư và thế hệ thứ hai thường sống giữa hai hệ giá trị—giữ gìn cội rễ gia đình đồng thời hòa mình vào đời sống công sở bản địa. Hôm nay bạn học từ vựng tâm lý-xã hội tinh tế về bản sắc song văn hóa.',
        en: 'Newcomers and second-generation citizens often balance heritage values at home with workplace norms abroad. Today equips you with precise C1 terms for bicultural identity.',
      },
      vocab: [
        {
          en: 'bicultural',
          ipa: '/ˌbaɪˈkʌl.tʃɚ.əl/',
          vi: 'song văn hóa (am hiểu và mang trong mình hai nền văn hóa)',
          example: 'Bicultural employees often excel at mediating misunderstandings across international teams.',
          exampleVi: 'Nhân sự song văn hóa thường xuất sắc trong việc hòa giải hiểu lầm giữa các nhóm làm việc quốc tế.',
        },
        {
          en: 'assimilation',
          ipa: '/əˌsɪm.əˈleɪ.ʃən/',
          vi: 'sự đồng hóa (hòa tan hoàn toàn, thường phải từ bỏ bản sắc gốc)',
          example: 'Rigid assimilation demands pressure newcomers to erase their home language in public life.',
          exampleVi: 'Các yêu cầu đồng hóa cứng nhắc gây áp lực buộc người mới đến phải xóa bỏ ngôn ngữ mẹ đẻ nơi công cộng.',
        },
        {
          en: 'integration',
          ipa: '/ˌɪn.t̬əˈɡreɪ.ʃən/',
          vi: 'sự hòa nhập (tham gia bình đẳng vào xã hội chung mà vẫn giữ bản sắc riêng)',
          example: 'Healthy integration balances shared civic participation with respect for cultural heritage.',
          exampleVi: 'Sự hòa nhập lành mạnh cân bằng giữa việc tham gia đời sống công dân chung và tôn trọng di sản văn hóa riêng.',
        },
        {
          en: 'code-switching',
          ipa: '/ˈkoʊdˌswɪtʃ.ɪŋ/',
          vi: 'chuyển mã giao tiếp (linh hoạt đổi ngôn ngữ, giọng điệu theo ngữ cảnh văn hóa)',
          example: 'Effortless code-switching helps multilingual speakers build rapport across both family and corporate spaces.',
          exampleVi: 'Khả năng chuyển mã linh hoạt giúp người đa ngôn ngữ xây dựng thiện cảm ở cả không gian gia đình lẫn doanh nghiệp.',
        },
      ],
      patterns: [
        {
          en: 'Unlike one-sided [assimilation], meaningful [integration] celebrates [bicultural] fluency and everyday [code-switching] as civic assets.',
          vi: 'Khác với [sự đồng hóa] một chiều, [sự hòa nhập] thực chất trân trọng năng lực [song văn hóa] và [chuyển mã] hằng ngày như tài sản chung của xã hội.',
        },
      ],
      pronunciation: [
        {
          sound: 'assimilation /əˌsɪm.əˈleɪ.ʃən/ · bicultural /ˌbaɪˈkʌl.tʃɚ.əl/',
          ipa: '/əˌsɪm.əˈleɪ.ʃən · ˌbaɪˈkʌl.tʃɚ.əl/',
          tip: {
            vi: 'Nhấn âm LAY trong "assimilation" và CUL trong "bicultural".',
            en: 'Stress LAY in "assimilation" and CUL in "bicultural".',
          },
          example: 'assimilation · integration · bicultural',
        },
      ],
      audioLines: [
        'Public policy often confuses integration with forced assimilation, expecting newcomers to shed every visible tradition.',
        'In reality, people thrive when they can embrace shared civic values without severing family roots.',
        'Growing up bicultural develops remarkable cognitive empathy and effortless code-switching across contexts.',
        'Recognizing dual heritage as a strength rather than a loyalty test deepens mutual respect.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 đoạn ngắn giải thích điểm khác nhau giữa "assimilation" và "integration".',
          en: 'Listen to the 4 lines and record a short explanation contrasting assimilation with integration.',
        },
      ],
      voicePromptEn: 'Genuine integration values bicultural identity and code-switching rather than demanding rigid assimilation.',
      voicePromptVi: 'Sự hòa nhập thực chất trân trọng bản sắc song văn hóa và khả năng chuyển mã thay vì đòi hỏi đồng hóa cứng nhắc.',
      nextDayTeaser: {
        vi: 'Ngày 4: Cảm giác thuộc về (Civic Belonging) & Xây dựng cộng đồng gắn kết!',
        en: 'Day 4: Civic belonging, mutual adaptation, and social cohesion!',
      },
    },
    {
      dayNumber: 4,
      slug: 'civic-belonging-inclusive-communities',
      title: {
        vi: 'Cảm giác thuộc về & Cộng đồng gắn kết bao dung',
        en: 'Civic Belonging & Inclusive Neighborhood Cohesion',
      },
      subtitle: {
        vi: 'belonging, xenophobia, mutual adaptation, social cohesion',
        en: 'Explore what turns diverse neighborhoods into cohesive communities',
      },
      goal: {
        vi: 'Phân tích các yếu tố giúp cư dân bản địa và người mới đến cùng xây dựng niềm tin xã hội thay vì chia rẽ.',
        en: 'Explain how shared public spaces and mutual adaptation build social cohesion over time.',
      },
      intro: {
        vi: 'Đa dạng văn hóa không tự động tạo nên gắn kết; nếu thiếu không gian giao lưu, các nhóm dễ sống song song tách biệt. Ngày 4 khám phá cách trường học, sân chơi và đối thoại khu phố nuôi dưỡng cảm giác thuộc về.',
        en: 'Diversity alone does not automatically produce connection; without shared spaces, groups can drift into parallel lives. Day 4 examines how civic contact fosters genuine belonging.',
      },
      vocab: [
        {
          en: 'belonging',
          ipa: '/bɪˈlɔːŋ.ɪŋ/',
          vi: 'cảm giác thuộc về, được đón nhận là một phần của cộng đồng',
          example: 'Local libraries and parent associations nurture a quiet sense of belonging for newly arrived families.',
          exampleVi: 'Thư viện địa phương và hội phụ huynh nuôi dưỡng cảm giác thuộc về đầy ấm áp cho các gia đình mới chuyển đến.',
        },
        {
          en: 'xenophobia',
          ipa: '/ˌzen.əˈfoʊ.bi.ə/',
          vi: 'tâm lý bài ngoại, sợ hãi hoặc ác cảm với người nước ngoài / người lạ',
          example: 'Transparent civic communication and everyday neighborly contact help counter rising xenophobia.',
          exampleVi: 'Truyền thông công minh bạch và sự tiếp xúc láng giềng hằng ngày giúp đẩy lùi tâm lý bài ngoại.',
        },
        {
          en: 'mutual adaptation',
          ipa: '/ˈmjuː.tʃu.əl ˌæd.əpˈteɪ.ʃən/',
          vi: 'sự thích nghi tương hỗ (cả người mới đến và cộng đồng tiếp nhận đều chủ động điều chỉnh)',
          example: 'Successful integration is a two-way street built on mutual adaptation rather than unilateral sacrifice.',
          exampleVi: 'Hòa nhập thành công là con đường hai chiều xây dựng trên sự thích nghi tương hỗ chứ không phải hy sinh một phía.',
        },
        {
          en: 'social cohesion',
          ipa: '/ˈsoʊ.ʃəl koʊˈhiː.ʒən/',
          vi: 'sự gắn kết xã hội (niềm tin và tinh thần hợp tác giữa các nhóm dân cư)',
          example: 'Investing in affordable housing and mixed schools strengthens long-term social cohesion.',
          exampleVi: 'Đầu tư nhà ở hợp túi tiền và trường học hòa nhập củng cố sự gắn kết xã hội dài hạn.',
        },
      ],
      patterns: [
        {
          en: 'Countering [xenophobia] requires [mutual adaptation] in everyday civic spaces so [belonging] strengthens [social cohesion].',
          vi: 'Đẩy lùi [tâm lý bài ngoại] đòi hỏi [sự thích nghi tương hỗ] trong các không gian công cộng để [cảm giác thuộc về] củng cố [gắn kết xã hội].',
        },
      ],
      pronunciation: [
        {
          sound: 'xenophobia /ˌzen.əˈfoʊ.bi.ə/ · cohesion /koʊˈhiː.ʒən/',
          ipa: '/ˌzen.əˈfoʊ.bi.ə · koʊˈhiː.ʒən/',
          tip: {
            vi: 'Chữ "x" đầu trong "xenophobia" đọc là /z/ (ZEN-uh-FOH-bee-uh); "cohesion" có âm /ʒ/ ở HEE-zhuhn.',
            en: 'Start "xenophobia" with /z/ (ZEN-uh-FOH-bee-uh) and use /ʒ/ in "cohesion".',
          },
          example: 'xenophobia · social cohesion · mutual adaptation',
        },
      ],
      audioLines: [
        'Rapid neighborhood change can spark anxiety when longtime residents feel unheard and newcomers feel unwelcome.',
        'Left unaddressed, economic insecurity can easily curdle into scapegoating and xenophobia.',
        'True social cohesion grows through mutual adaptation—shared classrooms, bilingual signage, and neighborhood volunteering.',
        'When everyone invests in daily civic life, belonging becomes something neighbors co-create together.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 hoạt động cộng đồng thực tế giúp tăng gắn kết giữa cư dân lâu năm và người mới đến.',
          en: 'Listen to the 4 lines and describe one practical neighborhood initiative that fosters belonging.',
        },
      ],
      voicePromptEn: 'Through mutual adaptation in shared civic spaces, communities replace xenophobia with lasting belonging and social cohesion.',
      voicePromptVi: 'Nhờ sự thích nghi tương hỗ trong các không gian công cộng chung, cộng đồng thay thế tâm lý bài ngoại bằng cảm giác thuộc về và gắn kết bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp C1—Tranh luận chính sách di cư nhân văn & thực tiễn!',
        en: 'Day 5: C1 synthesis balancing humanitarian values and civic capacity!',
      },
    },
    {
      dayNumber: 5,
      slug: 'migration-policy-nuance-synthesis',
      title: {
        vi: 'Tổng hợp C1: Chính sách di cư nhân văn & Cân bằng',
        en: 'C1 Synthesis: Balancing Compassion & Civic Capacity',
      },
      subtitle: {
        vi: 'humanitarian, nuanced, counterbalance, enrich',
        en: 'Articulate thoughtful, non-polarized C1 migration policy positions',
      },
      goal: {
        vi: 'Trình bày lập luận C1 chín chắn về di cư, dung hòa giữa trách nhiệm nhân đạo và năng lực hạ tầng địa phương.',
        en: 'Deliver a balanced C1 talk reconciling humanitarian commitments with realistic municipal planning.',
      },
      intro: {
        vi: 'Chủ đề di cư thường bị kéo về hai thái cực chính trị, khiến giải pháp thực tế bị lu mờ. Ngày 5 giúp bạn rèn giọng điệu C1 điềm tĩnh, thấu cảm nhưng vẫn bám sát năng lực trường học, nhà ở và thị trường lao động.',
        en: 'Migration debates are often polarized, crowding out practical problem-solving. Day 5 trains a calm, empathetic, yet evidence-grounded C1 voice.',
      },
      vocab: [
        {
          en: 'humanitarian',
          ipa: '/hjuːˌmæn.əˈter.i.ən/',
          vi: 'nhân đạo (bảo vệ tính mạng và phẩm giá con người trong khủng hoảng)',
          example: 'Orderly humanitarian corridors save lives while reducing reliance on dangerous smuggling routes.',
          exampleVi: 'Các hành lang nhân đạo có trật tự giúp cứu sống nhiều người đồng thời giảm phụ thuộc vào đường dây buôn người nguy hiểm.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'tinh tế, đa chiều, không phiến diện',
          example: 'A nuanced debate acknowledges both the vitality migrants bring and the pressure on local clinics.',
          exampleVi: 'Một cuộc tranh luận đa chiều ghi nhận cả sức sống người di cư mang lại lẫn áp lực lên phòng khám địa phương.',
        },
        {
          en: 'counterbalance',
          ipa: '/ˌkaʊn.t̬ɚˈbæl.əns/',
          vi: 'đối trọng cân bằng, bù đắp cho yếu tố khác',
          example: 'Targeted language classes and housing aid counterbalance short-term strain on host municipalities.',
          exampleVi: 'Các lớp ngôn ngữ mục tiêu và hỗ trợ nhà ở giúp cân bằng lại áp lực ngắn hạn lên chính quyền địa phương tiếp nhận.',
        },
        {
          en: 'enrich',
          ipa: '/ɪnˈrɪtʃ/',
          vi: 'làm phong phú thêm, bồi đắp giá trị',
          example: 'Cross-cultural cuisines, music, and entrepreneurship enrich metropolitan neighborhoods over decades.',
          exampleVi: 'Ẩm thực, âm nhạc và tinh thần khởi nghiệp đa văn hóa làm phong phú đời sống đô thị qua nhiều thập kỷ.',
        },
      ],
      patterns: [
        {
          en: 'A [nuanced] framework upholds [humanitarian] duties while investing locally to [counterbalance] infrastructure strain so newcomers can [enrich] civic life.',
          vi: 'Một khuôn khổ [đa chiều] vừa giữ vững trách nhiệm [nhân đạo] vừa đầu tư tại chỗ để [cân bằng] áp lực hạ tầng, giúp người mới [làm phong phú] đời sống chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'humanitarian /hjuːˌmæn.əˈter.i.ən/ · nuanced /ˈnuː.ɑːnst/',
          ipa: '/hjuːˌmæn.əˈter.i.ən · ˈnuː.ɑːnst/',
          tip: {
            vi: 'Nhấn âm TER trong "humanitarian" và giữ âm cuối /st/ rõ trong "nuanced".',
            en: 'Stress TER in "humanitarian" and keep the /st/ ending crisp in "nuanced".',
          },
          example: 'humanitarian · nuanced · counterbalance',
        },
      ],
      audioLines: [
        'Constructive migration policy refuses false choices between open compassion and orderly local planning.',
        'Countries can uphold clear humanitarian standards while calibrating visas to real labor and housing capacity.',
        'Funding schools and language coaching in host towns provides a practical counterbalance to rapid population inflows.',
        'With nuanced stewardship, diverse talents enrich aging economies and foster vibrant shared neighborhoods.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và thu âm bài nói 1 phút trình bày góc nhìn cân bằng về di cư lao động và trách nhiệm địa phương.',
          en: 'Listen to the synthesis and record a 1-minute balanced argument on migration and local infrastructure.',
        },
      ],
      voicePromptEn: 'A nuanced policy balances humanitarian responsibility with local investment so newcomers enrich host communities.',
      voicePromptVi: 'Một chính sách đa chiều cân bằng trách nhiệm nhân đạo với đầu tư địa phương để người mới đến làm phong phú cộng đồng tiếp nhận.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản xạ chủ đề Di cư & Bản sắc!',
        en: 'Day 6: 8-second Speed Drill on migration, identity, and belonging!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week334-migration-identity-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Di cư, Bản sắc & Hòa nhập',
        en: 'Speed Drill: Migration, Identity & Integration',
      },
      subtitle: {
        vi: 'heritage, barrier, naturalization, reciprocal',
        en: 'Respond clearly in 8 seconds to identity and policy scenarios',
      },
      goal: {
        vi: 'Phản hồi gãy gọn trong 8 giây trước các tình huống về song bản sắc, rào cản nhập tịch và hòa nhập tương hỗ.',
        en: 'Deliver sharp 8-second C1 answers on heritage, legal integration, and reciprocal respect.',
      },
      intro: {
        vi: 'Vào bài Speed Drill Tuần 334! Hãy dùng từ vựng chính xác để trả lời 3 tình huống về bản sắc song văn hóa và chính sách hòa nhập trong 8 giây.',
        en: 'Welcome to Week 334 Speed Drill! Respond cleanly within 8 seconds to three realistic questions on heritage, barriers, and reciprocal integration.',
      },
      vocab: [
        {
          en: 'heritage',
          ipa: '/ˈher.ɪ.t̬ɪdʒ/',
          vi: 'di sản (ngôn ngữ, truyền thống và cội rễ văn hóa truyền lại)',
          example: 'Weekend community schools help children preserve their heritage language alongside national fluency.',
          exampleVi: 'Các lớp học cộng đồng cuối tuần giúp trẻ em gìn giữ ngôn ngữ cội nguồn song song sự thông thạo tiếng bản địa.',
        },
        {
          en: 'barrier',
          ipa: '/ˈber.i.ɚ/',
          vi: 'rào cản (về ngôn ngữ, pháp lý hoặc tâm lý)',
          example: 'Complex paperwork often poses a steeper barrier than language itself for small immigrant founders.',
          exampleVi: 'Thủ tục giấy tờ phức tạp thường tạo ra rào cản lớn hơn cả ngôn ngữ đối với nhà sáng lập nhập cư nhỏ.',
        },
        {
          en: 'naturalization',
          ipa: '/ˌnætʃ.ɚ.ə.ləˈzeɪ.ʃən/',
          vi: 'quá trình nhập quốc tịch',
          example: 'Transparent naturalization pathways give long-term residents a clear stake in civic institutions.',
          exampleVi: 'Lộ trình nhập quốc tịch minh bạch giúp cư dân dài hạn gắn bó trách nhiệm với các thiết chế công.',
        },
        {
          en: 'reciprocal',
          ipa: '/rɪˈsɪp.rə.kəl/',
          vi: 'có đi có lại, tương hỗ hai chiều',
          example: 'Lasting neighborhood trust grows from reciprocal curiosity rather than one-sided judgment.',
          exampleVi: 'Niềm tin láng giềng bền vững lớn lên từ sự tò mò tôn trọng hai chiều thay vì phán xét một phía.',
        },
      ],
      patterns: [
        {
          en: 'Removing administrative [barriers] to [naturalization] while honoring cultural [heritage] encourages [reciprocal] civic trust.',
          vi: 'Gỡ bỏ [rào cản] hành chính trong [nhập tịch] đồng thời tôn trọng [di sản] văn hóa giúp nuôi dưỡng niềm tin công dân [tương hỗ].',
        },
      ],
      pronunciation: [
        {
          sound: 'reciprocal /rɪˈsɪp.rə.kəl/ · naturalization /ˌnætʃ.ɚ.ə.ləˈzeɪ.ʃən/',
          ipa: '/rɪˈsɪp.rə.kəl · ˌnætʃ.ɚ.ə.ləˈzeɪ.ʃən/',
          tip: {
            vi: 'Nhấn âm SIP trong "reciprocal" và ZAY trong "naturalization".',
            en: 'Stress SIP in "reciprocal" and ZAY in "naturalization".',
          },
          example: 'reciprocal · heritage · naturalization · barrier',
        },
      ],
      audioLines: [
        'Preserving family heritage never prevents young people from mastering their adopted country’s civic norms.',
        'Often, the biggest obstacle to belonging is a slow bureaucratic barrier rather than unwillingness to adapt.',
        'Clear naturalization timelines invite residents to vote, volunteer, and invest locally for the long haul.',
        'Integration works best when curiosity and respect remain genuinely reciprocal.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu và rà soát trọng âm từ "reciprocal" ở lượt chạy thứ hai.',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, verifying stress on "reciprocal" on round two.',
        },
      ],
      voicePromptEn: 'Lowering bureaucratic barriers to naturalization while honoring heritage builds reciprocal trust across diverse towns.',
      voicePromptVi: 'Giảm rào cản hành chính khi nhập tịch đồng thời tôn trọng di sản văn hóa giúp xây dựng niềm tin tương hỗ tại các đô thị đa dạng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội đồng Hòa nhập Đô thị cùng Điều phối viên Sofia Morales!',
        en: 'Day 7: Role-play an integration council session with Sofia Morales!',
      },
      speedDrill: [
        {
          id: 'w334-sd1',
          promptEn: 'Someone worries that immigrant children keeping their heritage language will slow down integration. How do you reply?',
          promptVi: 'Có người lo trẻ em nhập cư giữ tiếng mẹ đẻ sẽ chậm hòa nhập. Bạn phản hồi sao?',
          sampleAnswerEn: 'Actually, bicultural fluency strengthens cognitive adaptability and social cohesion without blocking shared civic participation.',
          sampleAnswerVi: 'Thực tế, năng lực song văn hóa giúp tăng khả năng thích ứng nhận thức và gắn kết xã hội mà không cản trở đời sống công dân chung.',
          targetSeconds: 8,
        },
        {
          id: 'w334-sd2',
          promptEn: 'Why do qualified migrant nurses or engineers often end up underemployed in host cities?',
          promptVi: 'Vì sao điều dưỡng hay kỹ sư di cư đủ năng lực thường phải làm việc dưới trình độ ở thành phố tiếp nhận?',
          sampleAnswerEn: 'Rigid credential recognition barriers stall qualified newcomers, turning potential talent circulation into wasted human capital.',
          sampleAnswerVi: 'Rào cản công nhận bằng cấp cứng nhắc làm chững lại người mới đủ năng lực, biến tiềm năng tuần hoàn nhân tài thành lãng phí nguồn lực.',
          targetSeconds: 8,
        },
        {
          id: 'w334-sd3',
          promptEn: 'How can a city curb xenophobia when new families move into a quiet neighborhood?',
          promptVi: 'Thành phố có thể giảm tâm lý bài ngoại bằng cách nào khi nhiều gia đình mới chuyển vào khu phố?',
          sampleAnswerEn: 'Invest in schools and clinics to counterbalance local strain while fostering reciprocal contact and mutual adaptation.',
          sampleAnswerVi: 'Đầu tư vào trường học và phòng khám để cân bằng áp lực tại chỗ, đồng thời thúc đẩy tiếp xúc tương hỗ và thích nghi hai chiều.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week334-integration-council-roleplay',
      title: {
        vi: 'Nhập vai: Diễn đàn Thành phố Hòa nhập & Gắn kết',
        en: 'Role-Play: Designing Inclusive Integration Policy',
      },
      subtitle: {
        vi: 'civic engagement, micro-community, equitable access, thrive',
        en: '6-turn municipal council dialogue with Sofia Morales',
      },
      goal: {
        vi: 'Thực hành 6 lượt đối thoại C1 cùng Điều phối viên Cộng đồng Sofia Morales để đề xuất sáng kiến hòa nhập thực tế.',
        en: 'Negotiate practical local integration measures across 6 turns with Community Coordinator Sofia Morales.',
      },
      intro: {
        vi: 'Bạn tham dự buổi họp Hội đồng Hòa nhập Thành phố cùng Điều phối viên Sofia Morales. Hãy kết hợp khéo léo từ vựng Tuần 334 để đề xuất giải pháp vừa mở rộng cơ hội việc làm vừa nuôi dưỡng cảm giác thuộc về.',
        en: 'You are meeting with Community Coordinator Sofia Morales to design a city-wide welcome initiative. Blend Week 334 vocabulary seamlessly across 6 realistic turns.',
      },
      vocab: [
        {
          en: 'civic engagement',
          ipa: '/ˈsɪv.ɪk ɪnˈɡeɪdʒ.mənt/',
          vi: 'sự tham gia đời sống công dân (bầu cử, tình nguyện, góp ý cộng đồng)',
          example: 'Multilingual town halls dramatically boosted civic engagement among working-class renters.',
          exampleVi: 'Các buổi đối thoại khu phố đa ngôn ngữ đã tăng mạnh sự tham gia đời sống công dân của người thuê nhà.',
        },
        {
          en: 'micro-community',
          ipa: '/ˈmaɪ.kroʊ.kəˈmjuː.nə.t̬i/',
          vi: 'tiểu cộng đồng (nhóm cư dân quy mô nhỏ gắn kết theo sở thích, khu phố, lớp học)',
          example: 'Neighborhood gardening clubs create warm micro-communities where language barriers soften naturally.',
          exampleVi: 'Câu lạc bộ làm vườn khu phố tạo ra các tiểu cộng đồng ấm áp nơi rào cản ngôn ngữ dịu đi tự nhiên.',
        },
        {
          en: 'equitable access',
          ipa: '/ˈek.wɪ.t̬ə.bəl ˈæk.ses/',
          vi: 'quyền tiếp cận công bằng (với y tế, giáo dục, việc làm và dịch vụ công)',
          example: 'Translated clinic guides ensure equitable access to preventive healthcare for every resident.',
          exampleVi: 'Tài liệu hướng dẫn phòng khám đa ngôn ngữ bảo đảm quyền tiếp cận công bằng với y tế dự phòng cho mọi cư dân.',
        },
        {
          en: 'thrive',
          ipa: '/θraɪv/',
          vi: 'phát triển mạnh mẽ, vươn lên thịnh vượng',
          example: 'Cities thrive when newcomers feel safe enough to invest both talent and trust locally.',
          exampleVi: 'Các thành phố phát triển mạnh mẽ khi người mới cảm thấy đủ an toàn để đầu tư cả tài năng lẫn niềm tin tại địa phương.',
        },
      ],
      patterns: [
        {
          en: 'Ensuring [equitable access] and neighborhood [micro-communities] invites [civic engagement] so every resident can [thrive].',
          vi: 'Bảo đảm [tiếp cận công bằng] và các [tiểu cộng đồng] khu phố khơi dậy [sự tham gia công dân] để mọi cư dân đều có thể [phát triển thịnh vượng].',
        },
      ],
      pronunciation: [
        {
          sound: 'thrive /θraɪv/ · engagement /ɪnˈɡeɪdʒ.mənt/',
          ipa: '/θraɪv · ɪnˈɡeɪdʒ.mənt/',
          tip: {
            vi: 'Bật rõ âm /θ/ đầu lưỡi giữa hai răng trong "thrive" (không đọc thành "trive").',
            en: 'Place your tongue lightly between teeth for /θ/ in "thrive" rather than /t/.',
          },
          example: 'thrive · civic engagement · equitable access',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Sofia Morales',
          text: 'Many newcomers in our district hold strong degrees, yet feel isolated outside work.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Fast credential recognition and bicultural mentorship would unlock both careers and belonging.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sofia Morales',
          text: 'Longtime neighbors also worry that rapid growth is straining local clinics and schools.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Funding shared civic services counterbalances that strain before xenophobia can take root.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Sofia Morales',
          text: 'What small step builds mutual adaptation between diverse households fastest?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Create welcoming micro-communities and equitable access to civic engagement so everyone can thrive.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt nhập vai cùng Sofia Morales và tự ghi âm bản đề xuất 1 phút cho thành phố đa văn hóa của bạn.',
          en: 'Complete all 6 turns with Sofia Morales and record a 1-minute proposal for an inclusive city.',
        },
      ],
      voicePromptEn: 'Equitable access, welcoming micro-communities, and civic engagement help diverse neighborhoods thrive together.',
      voicePromptVi: 'Quyền tiếp cận công bằng, các tiểu cộng đồng cởi mở và sự tham gia công dân giúp các khu phố đa dạng cùng phát triển thịnh vượng.',
      nextDayTeaser: {
        vi: 'Tuần 335: Đạo đức ứng dụng trong đời sống đương đại—Giải mã những tiến thoái lưỡng nan hiện đại!',
        en: 'Week 335: Applied Ethics in Everyday Dilemmas!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi làm việc cùng Điều phối viên Cộng đồng Sofia Morales nhằm thiết kế sáng kiến hòa nhập cho khu dân cư mới.',
          en: 'City council planning session with Community Coordinator Sofia Morales on inclusive integration.',
        },
        partnerName: 'Sofia Morales',
        learnerRole: 'Cố vấn Chính sách Hòa nhập (Integration Advisor)',
        lines: [
          {
            speaker: 'partner',
            en: 'Our neighborhood welcomed thousands of new workers this year, yet many say they still feel like outsiders. What is missing?',
            vi: 'Khu phố chúng tôi đón hàng nghìn lao động mới năm nay, nhưng nhiều người nói họ vẫn thấy mình là người ngoài cuộc. Điều gì đang thiếu?',
          },
          {
            speaker: 'learner',
            en: 'True integration goes beyond jobs—residents need mutual adaptation, language bridges, and faster credential recognition so their skills are respected.',
            vi: 'Hòa nhập thực sự vượt ra ngoài việc làm—cư dân cần sự thích nghi tương hỗ, cầu nối ngôn ngữ và công nhận bằng cấp nhanh hơn để kỹ năng của họ được tôn trọng.',
            hint: {
              vi: 'Dùng "integration", "mutual adaptation", và "credential recognition".',
              en: 'Use "integration", "mutual adaptation", and "credential recognition".',
            },
          },
          {
            speaker: 'partner',
            en: 'Agreed, though some longtime residents fear heritage traditions will clash or strain local schools.',
            vi: 'Đồng ý, nhưng một số cư dân lâu năm lo truyền thống văn hóa khác nhau sẽ xung đột hoặc gây quá tải trường học địa phương.',
          },
          {
            speaker: 'learner',
            en: 'A nuanced plan expands school budgets to counterbalance growth while showing how bicultural communities enrich neighborhood life rather than demanding rigid assimilation.',
            vi: 'Một kế hoạch đa chiều sẽ mở rộng ngân sách trường học để cân bằng tăng dân số, đồng thời cho thấy cộng đồng song văn hóa làm phong phú khu phố thay vì đòi đồng hóa cứng nhắc.',
            hint: {
              vi: 'Kết hợp "nuanced", "counterbalance", "bicultural", "enrich", và "assimilation".',
              en: 'Combine "nuanced", "counterbalance", "bicultural", "enrich", and "assimilation".',
            },
          },
          {
            speaker: 'partner',
            en: 'How can we encourage everyday contact so xenophobia never gains ground?',
            vi: 'Làm sao thúc đẩy tiếp xúc hằng ngày để tâm lý bài ngoại không có đất sống?',
          },
          {
            speaker: 'learner',
            en: 'Fund neighborhood micro-communities and guarantee equitable access to libraries and civic engagement—when neighbors collaborate, everyone thrives.',
            vi: 'Hãy tài trợ các tiểu cộng đồng khu phố và bảo đảm tiếp cận công bằng với thư viện cùng hoạt động công dân—khi láng giềng cùng hợp tác, tất cả cùng phát triển.',
            hint: {
              vi: 'Dùng "micro-communities", "equitable access", "civic engagement", và "thrive".',
              en: 'Weave in "micro-communities", "equitable access", "civic engagement", and "thrive".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_335 = buildWeekLessons({
  weekNumber: 335,
  level: 'Level B2→C1',
  weekTitleVi: 'Đạo đức ứng dụng trong đời sống đương đại',
  weekTitleEn: 'Applied Ethics in Everyday Dilemmas',
  days: [
    {
      dayNumber: 1,
      slug: 'utilitarian-vs-deontological-tradeoffs',
      title: {
        vi: 'Đạo đức hệ quả vs. Nguyên tắc nghĩa vụ trong lựa chọn khó',
        en: 'Consequences vs. Principles in Everyday Trade-Offs',
      },
      subtitle: {
        vi: 'ethical dilemma, utilitarian, principle-based, trade-off',
        en: 'Navigate moral conflicts where two good values collide',
      },
      goal: {
        vi: 'Phân tích rạch ròi giữa tư duy tối đa hóa lợi ích chung (utilitarian) và giữ vững nguyên tắc bất di bất dịch (principle-based).',
        en: 'Articulate competing ethical frameworks—outcomes versus core duties—at C1 precision.',
      },
      intro: {
        vi: 'Tình huống đạo đức khó không phải là chọn giữa tốt và xấu, mà là chọn khi hai điều đúng đụng độ nhau—như quyền riêng tư cá nhân và an toàn tập thể. Tuần 335 trang bị ngôn ngữ sắc bén để bạn lập luận đạo đức ứng dụng trong công nghệ, tiêu dùng và công sở.',
        en: 'Real ethical dilemmas rarely pit obvious good against obvious evil; they arise when two valid values collide. Week 335 equips you to reason clearly through modern moral trade-offs.',
      },
      vocab: [
        {
          en: 'ethical dilemma',
          ipa: '/ˈeθ.ɪ.kəl dɪˈlem.ə/',
          vi: 'tình huống tiến thoái lưỡng nan về đạo đức',
          example: 'Triaging limited vaccines during an outbreak presents a painful ethical dilemma for health boards.',
          exampleVi: 'Việc phân bổ lượng vắc-xin giới hạn trong dịch bệnh đặt ra tình huống tiến thoái lưỡng nan đầy day dứt cho hội đồng y tế.',
        },
        {
          en: 'utilitarian',
          ipa: '/juːˌtɪl.əˈter.i.ən/',
          vi: 'theo chủ nghĩa vị lợi (ưu tiên tối đa hóa hạnh phúc/lợi ích cho số đông)',
          example: 'A utilitarian calculus might sacrifice one neighborhood park to build transit serving fifty thousand commuters.',
          exampleVi: 'Phép tính vị lợi có thể chấp nhận hy sinh một công viên nhỏ để xây tuyến tàu phục vụ năm vạn người đi làm.',
        },
        {
          en: 'principle-based',
          ipa: '/ˈprɪn.sə.pəl beɪst/',
          vi: 'dựa trên nguyên tắc cốt lõi (tôn trọng quyền và nghĩa vụ bất chấp lợi ích ngắn hạn)',
          example: 'Principle-based ethics insists that patient privacy cannot be sold even if data aids commercial research.',
          exampleVi: 'Đạo đức dựa trên nguyên tắc khẳng định quyền riêng tư bệnh nhân không thể bị bán dù dữ liệu có ích cho nghiên cứu thương mại.',
        },
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi (được mặt này phải chấp nhận nhượng bộ mặt kia)',
          example: 'Honest policy communication names the moral trade-off upfront rather than pretending every option is painless.',
          exampleVi: 'Truyền thông chính sách trung thực gọi thẳng tên sự đánh đổi đạo đức thay vì giả vờ lựa chọn nào cũng êm đẹp.',
        },
      ],
      patterns: [
        {
          en: 'Every serious [ethical dilemma] involves a [trade-off] between [utilitarian] outcomes for the majority and [principle-based] protections for individuals.',
          vi: 'Mọi [tình huống lưỡng nan đạo đức] thực sự đều chứa đựng [sự đánh đổi] giữa kết quả [vị lợi] cho số đông và sự bảo vệ [theo nguyên tắc] cho từng cá nhân.',
        },
      ],
      pronunciation: [
        {
          sound: 'utilitarian /juːˌtɪl.əˈter.i.ən/ · dilemma /dɪˈlem.ə/',
          ipa: '/juːˌtɪl.əˈter.i.ən · dɪˈlem.ə/',
          tip: {
            vi: 'Nhấn âm TER trong "utilitarian" (yoo-til-uh-TER-ee-uhn) và LEM trong "dilemma".',
            en: 'Stress TER in "utilitarian" and LEM in "dilemma".',
          },
          example: 'utilitarian · ethical dilemma · trade-off',
        },
      ],
      audioLines: [
        'Genuine ethical dilemmas emerge whenever two legitimate values cannot both be satisfied at once.',
        'A utilitarian lens asks which decision produces the greatest net benefit across the widest group.',
        'Conversely, a principle-based approach guards fundamental rights even when violating them looks convenient.',
        'Naming that trade-off explicitly leads to far more transparent and accountable decisions.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu, chú ý trọng âm từ "utilitarian", rồi nêu 1 ví dụ về sự đánh đổi giữa tiện lợi và quyền riêng tư.',
          en: 'Listen to the 4 lines, mirror the stress on "utilitarian", and record one trade-off between convenience and privacy.',
        },
      ],
      voicePromptEn: 'Transparent decision-making names the trade-off between utilitarian efficiency and principle-based rights.',
      voicePromptVi: 'Quyết định minh bạch gọi thẳng tên sự đánh đổi giữa hiệu quả vị lợi và quyền lợi dựa trên nguyên tắc.',
      nextDayTeaser: {
        vi: 'Ngày 2: Trách nhiệm thuật toán, Thiết kế gài bẫy & Bài kiểm tra nghe C1!',
        en: 'Day 2: Algorithmic accountability, dark patterns, and a C1 listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'algorithmic-accountability-digital-consent',
      title: {
        vi: 'Trách nhiệm Thuật toán & Sự đồng thuận số',
        en: 'Algorithmic Accountability & Digital Consent',
      },
      subtitle: {
        vi: 'informed consent, black box, accountability, dark pattern',
        en: 'Audit hidden persuasion and automated decisions in digital life',
      },
      goal: {
        vi: 'Nghe hiểu và phê bình sắc bén các vấn đề đạo đức số như thuật toán hộp đen và giao diện thao túng (dark patterns).',
        en: 'Analyze opaque AI decision-making and manipulative consent flows in a C1 listening check.',
      },
      intro: {
        vi: 'Khi bạn bấm "Tôi đồng ý" với điều khoản dài 40 trang hay bị thuật toán chấm điểm tín dụng từ chối mà không rõ lý do, câu hỏi đạo đức đặt ra là ai chịu trách nhiệm? Ngày 2 luyện nghe chuyên sâu cùng bài kiểm tra 3 câu.',
        en: 'When you tap "Agree" on a forty-page policy or get rejected by an opaque scoring algorithm, who bears moral accountability? Today trains critical C1 listening on digital ethics.',
      },
      vocab: [
        {
          en: 'informed consent',
          ipa: '/ɪnˈfɔːrmd kənˈsent/',
          vi: 'sự đồng thuận trên cơ sở hiểu biết đầy đủ',
          example: 'Burying data-sharing clauses in dense legalese makes genuine informed consent nearly impossible.',
          exampleVi: 'Chôn vùi điều khoản chia sẻ dữ liệu trong văn bản pháp lý rậm rạp khiến sự đồng thuận thực sự hiểu biết gần như bất khả thi.',
        },
        {
          en: 'black box',
          ipa: '/ˈblæk bɑːks/',
          vi: 'hộp đen (hệ thống phức tạp chỉ thấy đầu vào/ra mà không giải thích được cách ra quyết định)',
          example: 'Applicants deserve an explanation rather than accepting a black box rejection from an automated hiring tool.',
          exampleVi: 'Ứng viên xứng đáng nhận lời giải thích thay vì chấp nhận một kết quả từ chối từ hộp đen tuyển dụng tự động.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình (nghĩa vụ giải thích và chịu trách nhiệm cho kết quả)',
          example: 'Independent audits enforce clear accountability when predictive models display demographic bias.',
          exampleVi: 'Kiểm toán độc lập thực thi trách nhiệm giải trình rõ ràng khi mô hình dự đoán bộc lộ thiên kiến nhân khẩu học.',
        },
        {
          en: 'dark pattern',
          ipa: '/ˈdɑːrk ˈpæt̬.ɚn/',
          vi: 'mẫu thiết kế gài bẫy (giao diện cố tình đánh lừa hoặc gây khó để ép người dùng chọn theo ý hãng)',
          example: 'Hiding the subscription cancel button behind five warning screens is a classic dark pattern.',
          exampleVi: 'Giấu nút hủy gói thuê bao sau năm màn hình cảnh báo là một mẫu thiết kế gài bẫy điển hình.',
        },
      ],
      patterns: [
        {
          en: 'Deploying [black box] scoring alongside manipulative [dark patterns] undermines both [informed consent] and public [accountability].',
          vi: 'Triển khai chấm điểm [hộp đen] đi kèm [thiết kế gài bẫy] làm xói mòn cả [sự đồng thuận hiểu biết] lẫn [trách nhiệm giải trình] trước công chúng.',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.t̬əˈbɪl.ə.t̬i/ · consent /kənˈsent/',
          ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i · kənˈsent/',
          tip: {
            vi: 'Nhấn âm BIL trong "accountability" và SENT trong "consent".',
            en: 'Stress BIL in "accountability" and SENT in "consent".',
          },
          example: 'accountability · informed consent · black box',
        },
      ],
      audioLines: [
        'Digital platforms increasingly rely on automated systems to sort loan applications, resumes, and news feeds.',
        'When those algorithms operate as a black box, citizens cannot challenge errors or hidden bias.',
        'Meanwhile, deceptive dark patterns nudge exhausted users into sharing personal data without real informed consent.',
        'Ethical engineering restores human accountability through plain-language disclosures and transparent appeals.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu phân tích, hoàn thành bài kiểm tra 3 câu và nêu 1 ví dụ thiết kế gài bẫy (dark pattern) bạn từng bắt gặp.',
          en: 'Listen to the 4 lines, finish the 3-item quiz, and describe one dark pattern you have encountered online.',
        },
      ],
      voicePromptEn: 'True accountability rejects black box decisions and dark patterns in favor of clear informed consent.',
      voicePromptVi: 'Trách nhiệm giải trình thực chất bác bỏ quyết định hộp đen và thiết kế gài bẫy để hướng tới sự đồng thuận minh bạch.',
      nextDayTeaser: {
        vi: 'Ngày 3: Tố giác sai phạm (Whistleblowing), Lòng trung thành & Bản lĩnh đạo đức!',
        en: 'Day 3: Whistleblowing, loyalty, and institutional integrity!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe từng đoạn nhận định về đạo đức số và chọn đáp án đúng nhất.',
          en: 'Listen to each statement on digital ethics and choose the best answer.',
        },
        items: [
          {
            id: 'w335-d2-q1',
            audioText: 'When those algorithms operate as a black box, citizens cannot challenge errors or hidden bias.',
            question: {
              vi: 'Vấn đề đạo đức chính của thuật toán dạng "hộp đen" (black box) là gì?',
              en: 'What is the main ethical flaw of a "black box" algorithm?',
            },
            options: [
              'It runs too slowly on older smartphones',
              'Users cannot see how outcomes are reached to contest mistakes or bias',
              'It requires engineers to publish open-source code daily',
              'It removes all human participation from software design',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Vì không biết cách thuật toán ra quyết định, người dân không thể khiếu nại sai sót hoặc thiên kiến ẩn.',
              en: 'Opacity prevents affected citizens from challenging errors or hidden bias.',
            },
          },
          {
            id: 'w335-d2-q2',
            audioText: 'Meanwhile, deceptive dark patterns nudge exhausted users into sharing personal data without real informed consent.',
            question: {
              vi: 'Các "mẫu thiết kế gài bẫy" (dark patterns) gây hại thế nào đến quyền của người dùng?',
              en: 'How do deceptive dark patterns undermine user autonomy?',
            },
            options: [
              'They steer tired users into data sharing without genuine informed consent',
              'They translate privacy notices into simpler plain language',
              'They speed up cancellation of unwanted subscriptions',
              'They delete user cookies automatically after every session',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Chúng đẩy người dùng đang mệt mỏi vào việc chia sẻ dữ liệu mà không có sự đồng thuận hiểu biết thực sự.',
              en: 'Dark patterns nudge fatigued users into consenting without genuine understanding.',
            },
          },
          {
            id: 'w335-d2-q3',
            audioText: 'Ethical engineering restores human accountability through plain-language disclosures and transparent appeals.',
            question: {
              vi: 'Giải pháp nào giúp khôi phục trách nhiệm giải trình trong kỹ thuật phần mềm có đạo đức?',
              en: 'How does ethical engineering restore accountability?',
            },
            options: [
              'Longer legal disclaimers written by corporate counsel',
              'Removing appeal rights from automated rejections',
              'Plain-language disclosures and transparent human appeal channels',
              'Collecting extra behavioral data to improve accuracy',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Giải trình minh bạch bằng ngôn ngữ dễ hiểu và quy trình kháng nghị rõ ràng.',
              en: 'Through plain-language disclosures and transparent appeal processes.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'whistleblowing-loyalty-moral-courage',
      title: {
        vi: 'Tố giác sai phạm, Lòng trung thành & Bản lĩnh công sở',
        en: 'Whistleblowing, Loyalty & Workplace Integrity',
      },
      subtitle: {
        vi: 'whistleblower, retaliation, complicity, integrity',
        en: 'Examine moral courage when organizational loyalty conflicts with public safety',
      },
      goal: {
        vi: 'Phân tích xung đột giữa lòng trung thành nhóm và trách nhiệm bảo vệ công chúng trước sai phạm nghiêm trọng.',
        en: 'Evaluate when speaking up outweighs organizational silence in high-stakes ethics cases.',
      },
      intro: {
        vi: 'Khi phát hiện sản phẩm lỗi an toàn hay báo cáo tài chính gian dối ở nơi làm việc, nhiều người phân vân giữa "trung thành với sếp" và "trung thực với cộng đồng". Hôm nay ta học ngôn ngữ chuẩn C1 để phân tích bản lĩnh đạo đức này.',
        en: 'Discovering safety defects or falsified audits at work forces a hard choice between team loyalty and public duty. Today equips you with C1 vocabulary for workplace integrity.',
      },
      vocab: [
        {
          en: 'whistleblower',
          ipa: '/ˈwɪs.əlˌbloʊ.ɚ/',
          vi: 'người tố giác sai phạm (nội bộ lên tiếng về hành vi phi pháp hoặc nguy hại công cộng)',
          example: 'Strong legal shields encourage a whistleblower to report safety defects internally before harm spreads.',
          exampleVi: 'Lá chắn pháp lý vững chắc khuyến khích người tố giác báo cáo lỗi an toàn từ bên trong trước khi tác hại lan rộng.',
        },
        {
          en: 'retaliation',
          ipa: '/rɪˌtæl.iˈeɪ.ʃən/',
          vi: 'sự trả đũa, trù dập',
          example: 'Fear of career retaliation keeps many junior engineers silent about corners being cut.',
          exampleVi: 'Nỗi sợ bị trả đũa sự nghiệp khiến nhiều kỹ sư trẻ im lặng trước việc làm ẩu cắt xén quy trình.',
        },
        {
          en: 'complicity',
          ipa: '/kəmˈplɪs.ə.t̬i/',
          vi: 'sự đồng lõa (dù chỉ bằng cách làm ngơ tiếp tay)',
          example: 'Choosing convenience over truth risks silent complicity in practices that harm consumers.',
          exampleVi: 'Chọn sự yên thân thay cho sự thật có nguy cơ biến thành đồng lõa thầm lặng cho hành vi gây hại người tiêu dùng.',
        },
        {
          en: 'integrity',
          ipa: '/ɪnˈteɡ.rə.t̬i/',
          vi: 'sự chính trực, liêm chính (nhất quán giữa giá trị đạo đức và hành động)',
          example: 'Institutional integrity depends on leaders who welcome bad news early rather than punishing dissent.',
          exampleVi: 'Sự chính trực của tổ chức phụ thuộc vào những lãnh đạo sẵn sàng đón nhận tin xấu sớm thay vì trừng phạt tiếng nói phản biện.',
        },
      ],
      patterns: [
        {
          en: 'Protecting a [whistleblower] from [retaliation] breaks silent [complicity] and safeguards long-term organizational [integrity].',
          vi: 'Bảo vệ [người tố giác] khỏi [sự trả đũa] giúp phá vỡ [sự đồng lõa] thầm lặng và gìn giữ [sự chính trực] dài hạn của tổ chức.',
        },
      ],
      pronunciation: [
        {
          sound: 'retaliation /rɪˌtæl.iˈeɪ.ʃən/ · complicity /kəmˈplɪs.ə.t̬i/',
          ipa: '/rɪˌtæl.iˈeɪ.ʃən · kəmˈplɪs.ə.t̬i/',
          tip: {
            vi: 'Nhấn âm A trong "retaliation" (ri-tal-ee-AY-shuhn) và PLIS trong "complicity".',
            en: 'Stress A in "retaliation" and PLIS in "complicity".',
          },
          example: 'retaliation · complicity · integrity · whistleblower',
        },
      ],
      audioLines: [
        'True loyalty to an organization does not mean covering up dangerous shortcuts.',
        'When employees fear retaliation, bad news gets buried and minor errors grow into public scandals.',
        'Remaining quiet out of comfort can cross into quiet complicity when innocent people bear the risk.',
        'Anonymous ethics hotlines and whistleblower protections turn individual integrity into healthier corporate culture.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 lời khuyên dành cho công ty muốn xây dựng văn hóa khuyến khích nhân viên nói thẳng.',
          en: 'Listen to the 4 lines and record one recommendation for building a speak-up culture at work.',
        },
      ],
      voicePromptEn: 'Shielding whistleblowers from retaliation prevents quiet complicity and strengthens genuine organizational integrity.',
      voicePromptVi: 'Bảo vệ người tố giác khỏi bị trả đũa giúp ngăn sự đồng lõa thầm lặng và củng cố sự chính trực thực chất của tổ chức.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tiêu dùng có đạo đức & Nhận diện chiêu trò "Tẩy xanh" (Greenwashing)!',
        en: 'Day 4: Ethical consumption, supply chains, and spotting greenwashing!',
      },
    },
    {
      dayNumber: 4,
      slug: 'ethical-consumption-greenwashing-scrutiny',
      title: {
        vi: 'Tiêu dùng có trách nhiệm & Bóc tách "Tẩy xanh"',
        en: 'Ethical Consumption & Scrutinizing Greenwashing',
      },
      subtitle: {
        vi: 'greenwashing, supply-chain, transparency, offset',
        en: 'Evaluate corporate sustainability claims and consumer responsibility',
      },
      goal: {
        vi: 'Phân biệt cam kết môi trường thực chất với tiếp thị "tẩy xanh" và xác định giới hạn của trách nhiệm người tiêu dùng cá nhân.',
        en: 'Separate verifiable supply-chain reforms from greenwashing while framing consumer vs. regulatory roles.',
      },
      intro: {
        vi: 'Bao bì màu xanh lá và nhãn "thân thiện khí hậu" xuất hiện khắp siêu thị, nhưng nhiều tuyên bố thiếu kiểm chứng độc lập. Ngày 4 giúp bạn phân tích chuỗi cung ứng minh bạch và giới hạn của lựa chọn cá nhân.',
        en: 'Eco-labels cover modern packaging, yet many claims crumble under scrutiny. Day 4 sharpens your ability to critique greenwashing and supply-chain accountability.',
      },
      vocab: [
        {
          en: 'greenwashing',
          ipa: '/ˈɡriːnˌwɑː.ʃɪŋ/',
          vi: 'hành vi "tẩy xanh" (quảng bá hình ảnh thân thiện môi trường để che đậy tác hại thực tế)',
          example: 'Advertising one recycled T-shirt line while expanding fast-fashion waste is textbook greenwashing.',
          exampleVi: 'Quảng bá một dòng áo tái chế trong khi vẫn phình to rác thải thời trang nhanh là ví dụ điển hình của tẩy xanh.',
        },
        {
          en: 'supply-chain',
          ipa: '/səˈplaɪ.tʃeɪn/',
          vi: 'chuỗi cung ứng (toàn bộ quy trình từ nguyên liệu thô đến sản phẩm cuối)',
          example: 'Responsible brands trace labor standards across every tier of their global supply-chain.',
          exampleVi: 'Các thương hiệu có trách nhiệm truy xuất tiêu chuẩn lao động xuyên suốt mọi tầng của chuỗi cung ứng toàn cầu.',
        },
        {
          en: 'transparency',
          ipa: '/trænsˈper.ən.si/',
          vi: 'tính minh bạch (công khai thông tin rõ ràng để kiểm chứng)',
          example: 'Third-party audits bring real transparency to factory wages and wastewater treatment.',
          exampleVi: 'Kiểm toán từ bên thứ ba mang lại tính minh bạch thực chất cho tiền lương nhà máy và xử lý nước thải.',
        },
        {
          en: 'offset',
          ipa: '/ˈɔːf.set/',
          vi: 'bù trừ (tín chỉ bù đắp phát thải thay vì cắt giảm trực tiếp)',
          example: 'Critics warn that vague tree-planting offsets cannot substitute for cutting direct factory emissions.',
          exampleVi: 'Giới phê bình cảnh báo các gói bù trừ trồng cây mơ hồ không thể thay thế việc cắt giảm phát thải trực tiếp tại nhà máy.',
        },
      ],
      patterns: [
        {
          en: 'Without verified [supply-chain] [transparency], relying on vague carbon [offsets] easily slips into corporate [greenwashing].',
          vi: 'Nếu thiếu [tính minh bạch] trong [chuỗi cung ứng] đã kiểm chứng, việc dựa vào các gói [bù trừ] các-bon mơ hồ rất dễ trượt sang [tẩy xanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'transparency /trænsˈper.ən.si/ · greenwashing /ˈɡriːnˌwɑː.ʃɪŋ/',
          ipa: '/trænsˈper.ən.si · ˈɡriːnˌwɑː.ʃɪŋ/',
          tip: {
            vi: 'Nhấn âm PER trong "transparency" và GREEN trong "greenwashing".',
            en: 'Stress PER in "transparency" and GREEN in "greenwashing".',
          },
          example: 'transparency · greenwashing · supply-chain · offset',
        },
      ],
      audioLines: [
        'Conscious shoppers increasingly want products made without environmental harm or labor exploitation.',
        'Yet glossy greenwashing slogans often mask high emissions behind unverified carbon offset pledges.',
        'Real sustainability requires deep supply-chain transparency audited by independent watchdogs.',
        'Because consumers cannot inspect factories alone, clear labeling laws must back ethical choices.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 dấu hiệu giúp người tiêu dùng nhận ra chiến dịch "tẩy xanh".',
          en: 'Listen to the 4 lines and record one red flag that reveals corporate greenwashing.',
        },
      ],
      voicePromptEn: 'Genuine supply-chain transparency matters far more than vague offsets or polished greenwashing.',
      voicePromptVi: 'Tính minh bạch thực chất của chuỗi cung ứng quan trọng hơn nhiều so với những cam kết bù trừ mơ hồ hay chiêu trò tẩy xanh hào nhoáng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp C1—Xây dựng La bàn Đạo đức cá nhân giữa vùng xám!',
        en: 'Day 5: C1 synthesis on moral compasses, intent vs. impact, and gray areas!',
      },
    },
    {
      dayNumber: 5,
      slug: 'moral-frameworks-modern-synthesis',
      title: {
        vi: 'Tổng hợp C1: La bàn Đạo đức & Vùng xám hiện đại',
        en: 'C1 Synthesis: Moral Compasses in Modern Gray Areas',
      },
      subtitle: {
        vi: 'moral compass, gray area, intent vs. impact, reckon with',
        en: 'Synthesize personal ethics across technology, work, and civic life',
      },
      goal: {
        vi: 'Trình bày bài nói 1 phút về cách giữ la bàn đạo đức vững vàng khi không có sẵn quy tắc trắng-đen rõ ràng.',
        en: 'Deliver a 1-minute C1 reflection on navigating ethical gray areas with humility and accountability.',
      },
      intro: {
        vi: 'Đời sống hiện đại đầy những "vùng xám" nơi ý định tốt đôi khi vẫn tạo hệ quả ngoài mong muốn. Ngày 5 kết nối toàn bộ khung tư duy Tuần 335 thành triết lý hành động ngắn gọn, sâu sắc.',
        en: 'Modern life abounds in gray areas where good intentions still create unintended harm. Day 5 distills Week 335 into a clear, reflective C1 ethical framework.',
      },
      vocab: [
        {
          en: 'moral compass',
          ipa: '/ˈmɔːr.əl ˈkʌm.pəs/',
          vi: 'la bàn đạo đức (kim chỉ nam giá trị giúp định hướng khi phân vân)',
          example: 'A steady moral compass helps professionals pause before normalizing dubious industry habits.',
          exampleVi: 'Một la bàn đạo đức vững vàng giúp người làm nghề dừng lại suy xét trước khi bình thường hóa thói quen đáng ngờ của ngành.',
        },
        {
          en: 'gray area',
          ipa: '/ˈɡreɪ ˌer.i.ə/',
          vi: 'vùng xám (tình huống không rạch ròi đúng-sai theo luật định sẵn)',
          example: 'Generative media royalties remain a fast-moving legal and ethical gray area.',
          exampleVi: 'Tiền bản quyền trong truyền thông AI tạo sinh vẫn là một vùng xám pháp lý và đạo đức biến động nhanh.',
        },
        {
          en: 'intent vs. impact',
          ipa: '/ɪnˈtent ˈvɜːr.səs ˈɪm.pækt/',
          vi: 'ý định so với tác động thực tế',
          example: 'Ethical maturity means weighing intent vs. impact whenever a policy hurts vulnerable users unintentionally.',
          exampleVi: 'Sự trưởng thành đạo đức là biết cân nhắc giữa ý định và tác động thực tế mỗi khi chính sách vô tình làm tổn thương nhóm yếu thế.',
        },
        {
          en: 'reckon with',
          ipa: '/ˈrek.ən wɪð/',
          vi: 'đối diện thẳng thắn và xử lý một thực tế khó khăn',
          example: 'Tech leaders must reckon with the social consequences of attention-maximizing design.',
          exampleVi: 'Các lãnh đạo công nghệ phải đối diện thẳng thắn với hệ lụy xã hội của thiết kế tối đa hóa sự chú ý.',
        },
      ],
      patterns: [
        {
          en: 'In any ethical [gray area], a reliable [moral compass] asks us to [reckon with] [intent vs. impact] honestly.',
          vi: 'Trong mọi [vùng xám] đạo đức, một [la bàn đạo đức] đáng tin đòi hỏi ta [đối diện thẳng thắn] với sự khác biệt giữa [ý định và tác động thực tế].',
        },
      ],
      pronunciation: [
        {
          sound: 'compass /ˈkʌm.pəs/ · reckon /ˈrek.ən/',
          ipa: '/ˈkʌm.pəs · ˈrek.ən/',
          tip: {
            vi: 'Đọc "compass" là CUM-puhs (âm /ʌ/ như "cup"), không đọc là COM-pass.',
            en: 'Pronounce "compass" as CUM-puhs with /ʌ/, not COM-pass.',
          },
          example: 'moral compass · gray area · reckon with',
        },
      ],
      audioLines: [
        'Compliance laws set the minimum floor of acceptable conduct, yet real ethics lives inside the gray areas above it.',
        'Good professionals regularly consult an internal moral compass before rushing into profitable shortcuts.',
        'Crucially, mature ethics distinguishes intent vs. impact—owning unintended harm rather than hiding behind good motives.',
        'When institutions reckon with consequences openly, trust grows stronger even after hard trade-offs.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn tổng hợp và nói liền mạch 45–60 giây về lý do tuân thủ pháp luật tối thiểu vẫn chưa đủ thay thế đạo đức nghề nghiệp.',
          en: 'Listen and speak unscripted for 45–60 seconds on why legal compliance alone does not replace applied ethics.',
        },
      ],
      voicePromptEn: 'A strong moral compass leads us to reckon with intent vs. impact inside complex everyday gray areas.',
      voicePromptVi: 'La bàn đạo đức vững vàng dẫn ta đối diện thẳng thắn với sự khác biệt giữa ý định và tác động trong những vùng xám hằng ngày.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây giải quyết tình huống đạo đức ứng dụng!',
        en: 'Day 6: 8-second Speed Drill on resolving everyday ethical dilemmas!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week335-applied-ethics-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Giải quyết Tình huống Đạo đức',
        en: 'Speed Drill: Navigating Ethical Gray Areas',
      },
      subtitle: {
        vi: 'conflict of interest, fiduciary, mitigate, precedent',
        en: 'Give principled, crisp 8-second answers to modern dilemmas',
      },
      goal: {
        vi: 'Phản xạ trong 8 giây với các khái niệm xung đột lợi ích, trách nhiệm ủy thác và phòng ngừa tiền lệ xấu.',
        en: 'Respond sharply within 8 seconds on conflicts of interest, fiduciary duty, and ethical precedents.',
      },
      intro: {
        vi: 'Speed Drill Tuần 335! Hãy tưởng tượng bạn đang ngồi trong một cuộc họp đánh giá rủi ro và cần nêu quan điểm đạo đức gọn, chuẩn C1 trong đúng 8 giây.',
        en: 'Time for Week 335 Speed Drill! Picture yourself in an ethics review and respond clearly in 8 seconds flat.',
      },
      vocab: [
        {
          en: 'conflict of interest',
          ipa: '/ˈkɑːn.flɪkt əv ˈɪn.trəst/',
          vi: 'xung đột lợi ích (khi lợi ích cá nhân có thể làm sai lệch phán quyết chuyên môn)',
          example: 'Board members must recuse themselves whenever a vendor contract raises a conflict of interest.',
          exampleVi: 'Thành viên hội đồng phải tự rút lui khỏi biểu quyết khi hợp đồng nhà cung cấp làm phát sinh xung đột lợi ích.',
        },
        {
          en: 'fiduciary',
          ipa: '/fəˈduː.ʃi.er.i/',
          vi: 'trách nhiệm ủy thác (nghĩa vụ pháp lý và đạo đức đặt lợi ích thân chủ/người dùng lên trên hết)',
          example: 'Some scholars propose treating personal health apps as digital fiduciaries bound to user interests.',
          exampleVi: 'Một số học giả đề xuất xem các ứng dụng sức khỏe như bên nhận ủy thác số buộc phải đặt lợi ích người dùng lên đầu.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm thiểu, làm dịu nhẹ rủi ro hoặc tác hại',
          example: 'Pre-launch red-teaming helps engineers mitigate foreseeable misuse before releasing new features.',
          exampleVi: 'Kiểm thử đối kháng trước khi ra mắt giúp kỹ sư giảm thiểu nguy cơ lạm dụng có thể dự báo trước.',
        },
        {
          en: 'precedent',
          ipa: '/ˈpres.ə.dənt/',
          vi: 'tiền lệ (quyết định làm mẫu cho các trường hợp về sau)',
          example: 'Skipping consent for one "harmless" feature sets a dangerous precedent across the whole product.',
          exampleVi: 'Bỏ qua bước xin phép cho một tính năng "vô hại" sẽ tạo ra tiền lệ nguy hiểm cho toàn bộ sản phẩm.',
        },
      ],
      patterns: [
        {
          en: 'To honor our [fiduciary] duty and [mitigate] risk, we must disclose any [conflict of interest] before setting a flawed [precedent].',
          vi: 'Để giữ trọn trách nhiệm [ủy thác] và [giảm thiểu] rủi ro, ta phải công khai mọi [xung đột lợi ích] trước khi tạo ra một [tiền lệ] sai lệch.',
        },
      ],
      pronunciation: [
        {
          sound: 'fiduciary /fəˈduː.ʃi.er.i/ · precedent /ˈpres.ə.dənt/',
          ipa: '/fəˈduː.ʃi.er.i · ˈpres.ə.dənt/',
          tip: {
            vi: 'Nhấn âm DOO trong "fiduciary" và PRES trong "precedent" (khác với động từ "precede").',
            en: 'Stress DOO in "fiduciary" and PRES in "precedent" (unlike the verb "precede").',
          },
          example: 'fiduciary · precedent · mitigate · conflict of interest',
        },
      ],
      audioLines: [
        'Even small undisclosed favors can create an ethical conflict of interest during procurement.',
        'Acting with fiduciary care means prioritizing user safety over short-term engagement metrics.',
        'Asking what precedent an exception creates prevents slow erosion of standards.',
        'Thoughtful reviews mitigate unintended harm long before a crisis makes headlines.',
      ],
      missionSteps: [
        {
          vi: 'Chạy đủ 3 câu Speed Drill trong 8 giây/câu và kiểm tra lại cách phát âm "precedent" (/ˈpres.ə.dənt/).',
          en: 'Complete all 3 Speed Drill prompts in 8 seconds each, checking your pronunciation of "precedent".',
        },
      ],
      voicePromptEn: 'Disclosing every conflict of interest helps mitigate harm and avoids setting an unethical precedent.',
      voicePromptVi: 'Công khai mọi xung đột lợi ích giúp giảm thiểu tác hại và tránh tạo ra tiền lệ phi đạo đức.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Hội đồng Đạo đức Sản phẩm cùng Cố vấn Pháp lý David Chen!',
        en: 'Day 7: Role-play a product ethics review with Legal Counsel David Chen!',
      },
      speedDrill: [
        {
          id: 'w335-sd1',
          promptEn: 'A teammate suggests pre-checking the "share my data" box to boost sign-ups. How do you respond?',
          promptVi: 'Đồng nghiệp gợi ý tích sẵn ô "chia sẻ dữ liệu" để tăng tỷ lệ đăng ký. Bạn phản hồi sao?',
          sampleAnswerEn: 'Pre-checked boxes are a dark pattern that undermines informed consent and sets a damaging precedent for user trust.',
          sampleAnswerVi: 'Ô tích sẵn là thiết kế gài bẫy làm xói mòn sự đồng thuận hiểu biết và tạo tiền lệ xấu cho niềm tin người dùng.',
          targetSeconds: 8,
        },
        {
          id: 'w335-sd2',
          promptEn: 'Your manager tells you to ignore a minor quality flaw because "nobody will notice." What principle applies?',
          promptVi: 'Quản lý bảo bỏ qua một lỗi chất lượng nhỏ vì "không ai để ý đâu". Nguyên tắc nào áp dụng ở đây?',
          sampleAnswerEn: 'Turning a blind eye crosses into complicity; genuine integrity requires addressing risks to mitigate harm upfront.',
          sampleAnswerVi: 'Nhắm mắt làm ngơ dễ trượt thành đồng lõa; sự chính trực thực thụ đòi hỏi xử lý rủi ro để giảm thiểu tác hại ngay từ đầu.',
          targetSeconds: 8,
        },
        {
          id: 'w335-sd3',
          promptEn: 'A clothing brand pledges "100% net-zero" solely by buying cheap forest credits while doubling landfill output. Critique this.',
          promptVi: 'Một hãng thời trang tuyên bố "net-zero 100%" chỉ bằng cách mua tín chỉ rừng giá rẻ trong khi xả thải tăng gấp đôi. Hãy phê bình.',
          sampleAnswerEn: 'That is classic greenwashing—using unverified offsets to mask missing supply-chain transparency and rising real emissions.',
          sampleAnswerVi: 'Đó là tẩy xanh điển hình—dùng bù trừ thiếu kiểm chứng để che đậy việc thiếu minh bạch chuỗi cung ứng và phát thải thực tế tăng.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week335-ethics-committee-roleplay',
      title: {
        vi: 'Nhập vai: Hội đồng Đạo đức Sản phẩm Số',
        en: 'Role-Play: Product Ethics Committee Review',
      },
      subtitle: {
        vi: 'guardrail, opt-in, reputational, scrutiny',
        en: '6-turn ethics committee review with Counsel David Chen',
      },
      goal: {
        vi: 'Thương lượng giải pháp đạo đức sản phẩm công nghệ C1 trong 6 lượt cùng Cố vấn Pháp lý David Chen.',
        en: 'Advocate practical ethical safeguards across 6 turns with Legal Counsel David Chen.',
      },
      intro: {
        vi: 'Công ty bạn chuẩn bị ra mắt tính năng AI gợi ý tuyển dụng nhưng có nguy cơ thiên kiến dữ liệu và gài bẫy đồng thuận. Hãy cùng Cố vấn Pháp lý David Chen thiết lập rào chắn đạo đức vững chắc!',
        en: 'Your company is about to ship an AI screening feature with potential bias and consent pitfalls. Work with Legal Counsel David Chen to establish robust ethical guardrails.',
      },
      vocab: [
        {
          en: 'guardrail',
          ipa: '/ˈɡɑːrd.reɪl/',
          vi: 'rào chắn an toàn / giới hạn kiểm soát rủi ro',
          example: 'Automated bias checks act as an essential guardrail before any hiring model reaches clients.',
          exampleVi: 'Các bài kiểm tra thiên kiến tự động đóng vai trò rào chắn thiết yếu trước khi mô hình tuyển dụng đến tay khách hàng.',
        },
        {
          en: 'opt-in',
          ipa: '/ˈɑːpt.ɪn/',
          vi: 'cơ chế chủ động chọn tham gia (người dùng tự bật thay vì bị bật sẵn)',
          example: 'Making facial recognition strictly opt-in respects individual autonomy from day one.',
          exampleVi: 'Đặt tính năng nhận diện khuôn mặt ở chế độ chủ động chọn tham gia tôn trọng quyền tự chủ cá nhân ngay từ đầu.',
        },
        {
          en: 'reputational',
          ipa: '/ˌrep.jəˈteɪ.ʃən.əl/',
          vi: 'thuộc về danh tiếng, uy tín thương hiệu',
          example: 'Cutting corners on data consent invites severe reputational fallout far costlier than compliance.',
          exampleVi: 'Cắt xén quy trình đồng thuận dữ liệu kéo theo hệ lụy uy tín nặng nề đắt giá hơn nhiều so với chi phí tuân thủ.',
        },
        {
          en: 'scrutiny',
          ipa: '/ˈskruː.t̬ə.ni/',
          vi: 'sự soi xét kỹ lưỡng, giám sát chặt chẽ',
          example: 'Public claims about fairness must withstand independent technical scrutiny.',
          exampleVi: 'Mọi tuyên bố công khai về tính công bằng phải đứng vững được trước sự soi xét kỹ thuật độc lập.',
        },
      ],
      patterns: [
        {
          en: 'Establishing an [opt-in] [guardrail] protects us from [reputational] damage when features face public [scrutiny].',
          vi: 'Thiết lập [rào chắn] [chủ động tham gia] bảo vệ ta khỏi tổn hại [uy tín] khi tính năng đối mặt [sự soi xét] của công chúng.',
        },
      ],
      pronunciation: [
        {
          sound: 'scrutiny /ˈskruː.t̬ə.ni/ · reputational /ˌrep.jəˈteɪ.ʃən.əl/',
          ipa: '/ˈskruː.t̬ə.ni · ˌrep.jəˈteɪ.ʃən.əl/',
          tip: {
            vi: 'Nhấn âm SKROO trong "scrutiny" và TAY trong "reputational".',
            en: 'Stress SKROO in "scrutiny" and TAY in "reputational".',
          },
          example: 'scrutiny · reputational · guardrail · opt-in',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'David Chen',
          text: 'The growth team wants to auto-enroll every applicant into our AI ranking tool tonight.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Auto-enrollment mimics a dark pattern; a principle-based design requires clear opt-in consent.',
        },
        {
          speaker: 'A',
          speakerLabel: 'David Chen',
          text: 'Product argues that a utilitarian boost in hiring speed helps everyone overall.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Speed never justifies a black box—we must mitigate bias and offer human appeals.',
        },
        {
          speaker: 'A',
          speakerLabel: 'David Chen',
          text: 'What minimum standard lets us ship safely without inviting reputational fallout?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Add independent audit guardrails and plain disclosures that withstand public scrutiny.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại cùng David Chen và tự đánh giá khả năng cân bằng lập luận pháp lý lẫn đạo đức.',
          en: 'Complete all 6 turns with David Chen and score your fluency in balancing ethical and practical concerns.',
        },
      ],
      voicePromptEn: 'Clear opt-in consent and independent audit guardrails keep products resilient under public scrutiny.',
      voicePromptVi: 'Sự đồng thuận chủ động rõ ràng và rào chắn kiểm toán độc lập giúp sản phẩm đứng vững trước sự soi xét của công chúng.',
      nextDayTeaser: {
        vi: 'Tuần 336: Checkpoint 30 · Đại tổng ôn C1 toàn bộ Tuần 327–335!',
        en: 'Week 336: Checkpoint 30 · Comprehensive C1 Review of Weeks 327–335!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phiên họp Hội đồng Đạo đức Sản phẩm cùng Cố vấn Pháp lý David Chen về tính năng AI sàng lọc hồ sơ.',
          en: 'Product ethics committee review with Legal Counsel David Chen on an AI screening rollout.',
        },
        partnerName: 'David Chen',
        learnerRole: 'Trưởng nhóm Đạo đức Sản phẩm (Product Ethics Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'Engineering wants to ship our automated candidate-ranking update this Friday, using default enrollment so adoption hits 100%. Thoughts?',
            vi: 'Đội kỹ thuật muốn tung bản cập nhật xếp hạng ứng viên tự động thứ Sáu này với chế độ mặc định bật sẵn để đạt 100% người dùng. Ý bạn sao?',
          },
          {
            speaker: 'learner',
            en: 'Default enrollment works like a dark pattern and violates informed consent; we need a clear opt-in step before scoring anyone.',
            vi: 'Bật mặc định hoạt động giống thiết kế gài bẫy và vi phạm đồng thuận hiểu biết; ta cần bước chủ động chọn tham gia rõ ràng trước khi chấm điểm.',
            hint: {
              vi: 'Dùng "dark pattern", "informed consent", và "opt-in".',
              en: 'Use "dark pattern", "informed consent", and "opt-in".',
            },
          },
          {
            speaker: 'partner',
            en: 'Leadership takes a utilitarian view—faster screening saves recruiters thousands of hours across the market.',
            vi: 'Ban lãnh đạo nhìn theo hướng vị lợi—sàng lọc nhanh giúp nhà tuyển dụng tiết kiệm hàng nghìn giờ trên toàn thị trường.',
          },
          {
            speaker: 'learner',
            en: 'That is a classic ethical dilemma, yet utilitarian efficiency cannot excuse a black box system without accountability or human appeal.',
            vi: 'Đó là lưỡng nan đạo đức điển hình, nhưng hiệu quả vị lợi không thể biện minh cho hệ thống hộp đen thiếu trách nhiệm giải trình và quyền khiếu nại.',
            hint: {
              vi: 'Kết hợp "ethical dilemma", "utilitarian", "black box", và "accountability".',
              en: 'Combine "ethical dilemma", "utilitarian", "black box", and "accountability".',
            },
          },
          {
            speaker: 'partner',
            en: 'Fair point. If we delay launch by two weeks, what concrete fixes protect us before external scrutiny hits?',
            vi: 'Lập luận hợp lý. Nếu lùi ra mắt hai tuần, giải pháp cụ thể nào bảo vệ chúng ta trước khi sự soi xét bên ngoài ập tới?',
          },
          {
            speaker: 'learner',
            en: 'Install independent bias guardrails to mitigate disparate impact and publish plain-language disclosures—preventing reputational damage down the road.',
            vi: 'Hãy lắp đặt rào chắn kiểm thử thiên kiến độc lập để giảm thiểu tác động bất bình đẳng và công bố giải thích dễ hiểu—ngăn tổn hại uy tín về sau.',
            hint: {
              vi: 'Dùng "guardrails", "mitigate", và "reputational".',
              en: 'Weave in "guardrails", "mitigate", and "reputational".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_336 = buildWeekLessons({
  weekNumber: 336,
  level: 'Level B2→C1',
  weekTitleVi: 'Checkpoint 30 · Ôn tập C1 Tuần 327–335',
  weekTitleEn: 'Checkpoint 30 · C1 Weeks 327–335 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint30-cognition-emotion-habits',
      title: {
        vi: 'Ôn tập C1 (1/5): Thiên kiến, Cảm xúc & Thói quen sâu',
        en: 'C1 Review 1: Biases, Emotional Regulation & Focus',
      },
      subtitle: {
        vi: 'de-escalate, attentional, rationalize, self-regulation',
        en: 'Synthesize Weeks 327–329: psychology, conflict, and deep work',
      },
      goal: {
        vi: 'Kết nối nhuần nhuyễn kiến thức Tuần 327–329: nhận diện thiên kiến, điều hòa xung đột và bảo vệ sự tập trung sâu.',
        en: 'Connect Weeks 327–329 by linking cognitive debiasing, conflict de-escalation, and attentional discipline.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 30 (Tuần 336)—chặng tổng ôn C1 cho toàn bộ 9 tuần (Tuần 327–335)! Ngày 1 giúp bạn xâu chuỗi ba trụ cột tâm lý cá nhân: vượt qua thiên kiến tư duy, hạ nhiệt xung đột và giữ tâm trí sâu sắc giữa thời đại nhiễu thông tin.',
        en: 'Welcome to Checkpoint 30! Week 336 consolidates C1 Weeks 327–335 into unified executive fluency. Day 1 weaves together cognitive biases (W327), emotional intelligence (W328), and deep focus neuroscience (W329).',
      },
      vocab: [
        {
          en: 'de-escalate',
          ipa: '/ˌdiːˈes.kə.leɪt/',
          vi: 'hạ nhiệt, làm dịu căng thẳng xung đột',
          example: 'Pausing to validate the other person’s concern helps de-escalate heated policy disagreements.',
          exampleVi: 'Dừng lại ghi nhận mối bận tâm của đối phương giúp hạ nhiệt các bất đồng chính sách căng thẳng.',
        },
        {
          en: 'attentional',
          ipa: '/əˈten.ʃən.əl/',
          vi: 'thuộc về sự chú ý, tập trung nhận thức',
          example: 'Constant chat pings fracture attentional bandwidth needed for complex analytical writing.',
          exampleVi: 'Thông báo tin nhắn liên tục làm phân mảnh băng thông chú ý cần thiết cho việc viết phân tích phức tạp.',
        },
        {
          en: 'rationalize',
          ipa: '/ˈræʃ.ən.ə.laɪz/',
          vi: 'hợp lý hóa (tự tìm lý do nghe có vẻ hợp lý để bao biện cho thiên kiến hoặc thói quen xấu)',
          example: 'Clever thinkers often rationalize snap judgments instead of testing counterevidence objectively.',
          exampleVi: 'Người thông minh thường dễ hợp lý hóa phán đoán vội vàng thay vì kiểm chứng bằng chứng phản bác một cách khách quan.',
        },
        {
          en: 'self-regulation',
          ipa: '/ˌself.reɡ.jəˈleɪ.ʃən/',
          vi: 'năng lực tự điều tiết cảm xúc và hành vi',
          example: 'Emotional self-regulation turns defensive reactions into curious inquiry during feedback.',
          exampleVi: 'Khả năng tự điều tiết cảm xúc biến phản ứng phòng thủ thành sự tìm hiểu cởi mở khi nhận góp ý.',
        },
      ],
      patterns: [
        {
          en: 'Building [self-regulation] protects our [attentional] focus, curbs impulses to [rationalize] bias, and lets us [de-escalate] tense debates.',
          vi: 'Rèn luyện [năng lực tự điều tiết] bảo vệ khả năng [chú ý], kiềm chế thôi thúc [hợp lý hóa] thiên kiến và giúp ta [hạ nhiệt] các cuộc tranh luận căng thẳng.',
        },
      ],
      pronunciation: [
        {
          sound: 'rationalize /ˈræʃ.ən.ə.laɪz/ · de-escalate /ˌdiːˈes.kə.leɪt/',
          ipa: '/ˈræʃ.ən.ə.laɪz · ˌdiːˈes.kə.leɪt/',
          tip: {
            vi: 'Nhấn âm RASH trong "rationalize" và ES trong "de-escalate".',
            en: 'Stress RASH in "rationalize" and ES in "de-escalate".',
          },
          example: 'rationalize · de-escalate · self-regulation',
        },
      ],
      audioLines: [
        'Smart thinking begins with noticing how easily our brains rationalize comfortable beliefs under pressure.',
        'When disagreements flare, emotional self-regulation lets us de-escalate tension instead of defending ego.',
        'Yet even wise principles fail when notification overload erodes our daily attentional stamina.',
        'Protecting deep-focus blocks equips us to listen closely, spot blind spots, and respond thoughtfully.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp Tuần 327–329 và tự ghi âm 1 ví dụ cá nhân kết nối giữa tập trung sâu và kiểm soát cảm xúc.',
          en: 'Listen to the 4-line synthesis of Weeks 327–329 and record one personal link between deep focus and self-regulation.',
        },
      ],
      voicePromptEn: 'Practicing self-regulation preserves attentional focus, keeps us from rationalizing bias, and helps de-escalate conflict.',
      voicePromptVi: 'Thực hành tự điều tiết giúp bảo toàn sự chú ý, ngăn ta hợp lý hóa thiên kiến và giúp hạ nhiệt xung đột.',
      nextDayTeaser: {
        vi: 'Ngày 2: Ôn tập Sức khỏe tâm thần & Học tập suốt đời (Tuần 330–331) + Bài kiểm tra nghe Checkpoint 30!',
        en: 'Day 2: Reviewing resilience & lifelong learning (W330–331) + Checkpoint 30 listening quiz!',
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint30-resilience-education-critical-listening',
      title: {
        vi: 'Ôn tập C1 (2/5): Phục hồi, Học tập & Nghe hiểu Phản biện',
        en: 'C1 Review 2: Resilience, Lifelong Learning & Listening Check',
      },
      subtitle: {
        vi: 'burnout, scaffold, cognitive offloading, adaptability',
        en: 'Consolidate Weeks 330–331 and pass the Checkpoint 30 quiz',
      },
      goal: {
        vi: 'Vượt qua bài kiểm tra nghe Checkpoint 30 bằng cách kết nối sức khỏe tâm thần bền vững (W330) với giáo dục suốt đời (W331).',
        en: 'Pass the Checkpoint 30 listening check synthesizing psychological resilience and 21st-century learning.',
      },
      intro: {
        vi: 'Ngày 2 của Checkpoint 30 kết nối Tuần 330 (Sức khỏe tâm thần & Phục hồi) với Tuần 331 (Giáo dục thế kỷ 21 & Học tập suốt đời). Hãy nghe thật kỹ sắc thái lập luận C1 và hoàn thành 3 câu kiểm tra.',
        en: 'Day 2 of Checkpoint 30 bridges mental health resilience (W330) with lifelong learning (W331). Listen carefully for C1 nuance and complete the 3-item Checkpoint 30 listening check.',
      },
      vocab: [
        {
          en: 'burnout',
          ipa: '/ˈbɜːrn.aʊt/',
          vi: 'sự kiệt sức kéo dài (về thể chất, tinh thần và động lực do áp lực mạn tính)',
          example: 'Preventing workplace burnout requires manageable workloads rather than occasional wellness apps.',
          exampleVi: 'Ngăn ngừa kiệt sức nơi công sở đòi hỏi khối lượng công việc hợp lý thay vì vài ứng dụng thư giãn chiếu lệ.',
        },
        {
          en: 'scaffold',
          ipa: '/ˈskæf.oʊld/',
          vi: 'làm giàn giáo hỗ trợ từng bước (giúp người học tự tin tiến lên kỹ năng khó hơn)',
          example: 'Effective mentors scaffold challenging projects so learners stretch without feeling paralyzed.',
          exampleVi: 'Người cố vấn giỏi tạo giàn giáo từng bước cho dự án khó để người học vươn lên mà không bị choáng ngợp.',
        },
        {
          en: 'cognitive offloading',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv ˌɔːfˈloʊ.dɪŋ/',
          vi: 'phó mặc tư duy cho công cụ ngoài (như để AI làm thay quá trình suy luận cốt lõi)',
          example: 'Over-reliance on automated summaries risks cognitive offloading before students grasp core arguments.',
          exampleVi: 'Phụ thuộc quá mức vào bản tóm tắt tự động dễ dẫn tới phó mặc tư duy trước khi sinh viên nắm được lập luận cốt lõi.',
        },
        {
          en: 'adaptability',
          ipa: '/əˌdæp.təˈbɪl.ə.t̬i/',
          vi: 'khả năng thích ứng linh hoạt trước biến đổi',
          example: 'Psychological resilience and continuous reskilling cultivate career adaptability across shifting industries.',
          exampleVi: 'Khả năng phục hồi tâm lý và học kỹ năng mới liên tục bồi đắp tính thích ứng nghề nghiệp qua các ngành biến động.',
        },
      ],
      patterns: [
        {
          en: 'Rather than drifting into [burnout] or passive [cognitive offloading], learners thrive when mentors [scaffold] skills that build [adaptability].',
          vi: 'Thay vì trượt vào [kiệt sức] hay [phó mặc tư duy] thụ động, người học phát triển mạnh khi cố vấn [tạo bước đệm hỗ trợ] các kỹ năng bồi đắp [khả năng thích ứng].',
        },
      ],
      pronunciation: [
        {
          sound: 'adaptability /əˌdæp.təˈbɪl.ə.t̬i/ · scaffold /ˈskæf.oʊld/',
          ipa: '/əˌdæp.təˈbɪl.ə.t̬i · ˈskæf.oʊld/',
          tip: {
            vi: 'Nhấn âm BIL trong "adaptability" và SCAF trong "scaffold".',
            en: 'Stress BIL in "adaptability" and SCAF in "scaffold".',
          },
          example: 'adaptability · scaffold · burnout · cognitive offloading',
        },
      ],
      audioLines: [
        'True resilience is not silent endurance; it comes from clear boundaries that prevent chronic burnout.',
        'Likewise, lasting mastery rejects easy cognitive offloading in favor of active recall and deliberate practice.',
        'When educators scaffold tough problems step by step, desirable difficulty strengthens learner confidence.',
        'Healthy pacing and lifelong curiosity together forge career adaptability that outlives any single credential.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu kiểm tra Checkpoint 30, hoàn thành 3 câu trắc nghiệm và thu âm lại cách bạn tự giữ nhịp học bền vững không kiệt sức.',
          en: 'Listen to the 4 Checkpoint 30 clips, pass the 3-item quiz, and record how you balance rigor with rest.',
        },
      ],
      voicePromptEn: 'Healthy boundaries prevent burnout, while active inquiry avoids cognitive offloading and builds lifelong adaptability.',
      voicePromptVi: 'Ranh giới lành mạnh ngăn ngừa kiệt sức, còn tư duy truy vấn chủ động tránh phó mặc nhận thức và xây dựng khả năng thích ứng suốt đời.',
      nextDayTeaser: {
        vi: 'Ngày 3: Ôn tập C1 (3/5)—Kết nối Bất bình đẳng xã hội & Hệ thống y tế bền vững (Tuần 332–333)!',
        en: 'Day 3: C1 Review 3—Connecting social equity and sustainable healthcare (Weeks 332–333)!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Bài kiểm tra nghe Checkpoint 30: Nghe từng nhận định tổng hợp và chọn đáp án chính xác nhất.',
          en: 'Checkpoint 30 Listening Check: Listen to each synthesis clip and choose the best answer.',
        },
        items: [
          {
            id: 'w336-d2-q1',
            audioText: 'True resilience is not silent endurance; it comes from clear boundaries that prevent chronic burnout.',
            question: {
              vi: 'Theo đoạn nghe, bản chất của khả năng phục hồi thực sự (true resilience) là gì?',
              en: 'How does the speaker define true resilience?',
            },
            options: [
              'Working extra hours silently without requesting help',
              'Setting healthy boundaries that prevent chronic burnout',
              'Avoiding challenging goals at work or school',
              'Ignoring stress signals until projects finish',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Phục hồi thực sự không phải chịu đựng âm thầm, mà là thiết lập ranh giới rõ ràng để ngăn kiệt sức mạn tính.',
              en: 'Resilience relies on healthy boundaries that prevent chronic burnout, not silent overwork.',
            },
          },
          {
            id: 'w336-d2-q2',
            audioText: 'Likewise, lasting mastery rejects easy cognitive offloading in favor of active recall and deliberate practice.',
            question: {
              vi: 'Để đạt được sự thông thạo bền vững, người học cần tránh điều gì?',
              en: 'What habit does lasting mastery avoid?',
            },
            options: [
              'Active recall during weekly review',
              'Deliberate practice on hard concepts',
              'Easy cognitive offloading onto automated shortcuts',
              'Asking mentors for feedback on rough drafts',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Người học tránh việc phó mặc tư duy dễ dãi (cognitive offloading) để ưu tiên truy xuất chủ động và luyện tập có chủ đích.',
              en: 'Lasting mastery rejects effortless cognitive offloading in favor of active recall and practice.',
            },
          },
          {
            id: 'w336-d2-q3',
            audioText: 'Healthy pacing and lifelong curiosity together forge career adaptability that outlives any single credential.',
            question: {
              vi: 'Điều gì tạo nên khả năng thích ứng nghề nghiệp bền vững hơn mọi tấm bằng đơn lẻ?',
              en: 'What builds career adaptability more durably than a single credential?',
            },
            options: [
              'Healthy pacing paired with lifelong curiosity',
              'Memorizing textbook definitions before graduation',
              'Avoiding technological updates after age thirty',
              'Focusing strictly on one narrow software tool',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Nhịp độ lành mạnh kết hợp sự tò mò học hỏi suốt đời tạo nên khả năng thích ứng bền vững.',
              en: 'Healthy pacing and lifelong curiosity together build lasting adaptability.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint30-inequality-healthcare-systems',
      title: {
        vi: 'Ôn tập C1 (3/5): Công bằng xã hội & Sức khỏe dân số già',
        en: 'C1 Review 3: Structural Equity & Aging Systems',
      },
      subtitle: {
        vi: 'interlocking, upstream, allocate, longitudinal',
        en: 'Link Week 332 mobility policies with Week 333 longevity solutions',
      },
      goal: {
        vi: 'Phân tích mối liên hệ liên ngành giữa bất bình đẳng xuất phát điểm (W332) và chênh lệch tuổi thọ khỏe mạnh (W333).',
        en: 'Articulate how socioeconomic opportunity gaps directly shape healthspan and aging outcomes.',
      },
      intro: {
        vi: 'Bất bình đẳng xã hội (Tuần 332) và hệ thống y tế cho dân số già (Tuần 333) không tách rời nhau: người sống ở khu vực thiếu hạ tầng dân sinh thường đối mặt bệnh mạn tính sớm hơn. Ngày 3 giúp bạn kết nối hai chủ đề vĩ mô này thật thuyết phục.',
        en: 'Social inequality (W332) and aging healthcare (W333) are deeply intertwined: underserved neighborhoods experience earlier chronic illness. Day 3 connects these two macro themes cleanly.',
      },
      vocab: [
        {
          en: 'interlocking',
          ipa: '/ˌɪn.t̬ɚˈlɑː.kɪŋ/',
          vi: 'đan xen, gắn kết chặt chẽ với nhau',
          example: 'Housing costs, transit access, and clinic quality act as interlocking drivers of lifelong health.',
          exampleVi: 'Chi phí nhà ở, giao thông và chất lượng phòng khám vận hành như những yếu tố đan xen quyết định sức khỏe trọn đời.',
        },
        {
          en: 'upstream',
          ipa: '/ˌʌpˈstriːm/',
          vi: 'ở thượng nguồn (can thiệp sớm từ nguyên nhân gốc rễ trước khi hậu quả bùng phát)',
          example: 'Investing upstream in clean air and nutrition reduces downstream emergency-room crowding.',
          exampleVi: 'Đầu tư từ thượng nguồn vào không khí sạch và dinh dưỡng giúp giảm quá tải cấp cứu ở hạ nguồn.',
        },
        {
          en: 'allocate',
          ipa: '/ˈæl.ə.keɪt/',
          vi: 'phân bổ (ngân sách, nguồn lực, thời gian theo ưu tiên)',
          example: 'Cities must allocate preventive clinic budgets proportionately toward underserved aging districts.',
          exampleVi: 'Thành phố cần phân bổ ngân sách y tế dự phòng tương xứng cho các khu dân cư cao tuổi còn thiếu dịch vụ.',
        },
        {
          en: 'longitudinal',
          ipa: '/ˌlɑːn.dʒəˈtuː.dən.əl/',
          vi: 'dài hạn theo chiều dọc thời gian (theo dõi cùng nhóm đối tượng qua nhiều năm)',
          example: 'Longitudinal data confirms that early childhood stability extends adult healthspan by years.',
          exampleVi: 'Dữ liệu dài hạn xác nhận sự ổn định thời thơ ấu giúp kéo dài số năm sống khỏe ở tuổi trưởng thành thêm nhiều năm.',
        },
      ],
      patterns: [
        {
          en: 'Because [longitudinal] studies reveal [interlocking] risks across income and health, governments should [allocate] more resources [upstream].',
          vi: 'Vì các nghiên cứu [dài hạn] cho thấy những rủi ro [đan xen] giữa thu nhập và sức khỏe, chính phủ nên [phân bổ] nhiều nguồn lực hơn ở [thượng nguồn].',
        },
      ],
      pronunciation: [
        {
          sound: 'longitudinal /ˌlɑːn.dʒəˈtuː.dən.əl/ · allocate /ˈæl.ə.keɪt/',
          ipa: '/ˌlɑːn.dʒəˈtuː.dən.əl · ˈæl.ə.keɪt/',
          tip: {
            vi: 'Nhấn âm TOO trong "longitudinal" và AL trong "allocate".',
            en: 'Stress TOO in "longitudinal" and AL in "allocate".',
          },
          example: 'longitudinal · allocate · interlocking · upstream',
        },
      ],
      audioLines: [
        'Longitudinal health research proves that socioeconomic disparities leave lasting marks on human longevity.',
        'Where spatial segregation limits parks and clinics, older residents suffer chronic conditions far earlier.',
        'Because education, housing, and healthcare are interlocking systems, fragmented fixes rarely hold.',
        'Allocating funds upstream into civic infrastructure and preventive care lifts both upward mobility and healthspan.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 nhận định 40 giây giải thích vì sao đầu tư "thượng nguồn" vừa giảm bất bình đẳng vừa cứu ngân sách y tế.',
          en: 'Listen to the 4 lines and record a 40-second explanation of how upstream funding advances both equity and healthspan.',
        },
      ],
      voicePromptEn: 'Longitudinal evidence shows interlocking social and health gaps, urging leaders to allocate resources upstream.',
      voicePromptVi: 'Bằng chứng dài hạn cho thấy khoảng cách xã hội và y tế đan xen nhau, thôi thúc lãnh đạo phân bổ nguồn lực ngay từ thượng nguồn.',
      nextDayTeaser: {
        vi: 'Ngày 4: Ôn tập C1 (4/5)—Di cư, Bản sắc & Đạo đức ứng dụng (Tuần 334–335)!',
        en: 'Day 4: C1 Review 4—Connecting migration, identity, and applied ethics (Weeks 334–335)!',
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint30-migration-identity-ethics',
      title: {
        vi: 'Ôn tập C1 (4/5): Cộng đồng Đa nguyên & Đạo đức Quản trị',
        en: 'C1 Review 4: Pluralism, Belonging & Principled Ethics',
      },
      subtitle: {
        vi: 'pluralism, stewardship, reconcile, principled',
        en: 'Unite Week 334 cultural integration with Week 335 applied ethics',
      },
      goal: {
        vi: 'Vận dụng ngôn ngữ đạo đức học (W335) để bảo vệ các chính sách di cư và hòa nhập công bằng (W334).',
        en: 'Apply Week 335 ethical reasoning to evaluate migration, algorithmic fairness, and civic integration.',
      },
      intro: {
        vi: 'Khi thuật toán xét duyệt thị thực hay nhà ở tác động đến người nhập cư, di cư toàn cầu (Tuần 334) và đạo đức ứng dụng (Tuần 335) gặp nhau trực diện. Ngày 4 giúp bạn dung hòa các giá trị đa nguyên bằng lập luận đạo đức vững chãi.',
        en: 'When automated screening shapes housing or visas, global migration (W334) intersects directly with applied ethics (W335). Day 4 practices principled reasoning for pluralistic societies.',
      },
      vocab: [
        {
          en: 'pluralism',
          ipa: '/ˈplʊr.ə.lɪ.zəm/',
          vi: 'tính đa nguyên (sự chung sống tôn trọng nhiều bản sắc, văn hóa và niềm tin trong một xã hội)',
          example: 'Healthy democratic pluralism protects minority heritage while fostering shared civic trust.',
          exampleVi: 'Xã hội đa nguyên lành mạnh bảo vệ di sản của các nhóm thiểu số đồng thời nuôi dưỡng niềm tin công dân chung.',
        },
        {
          en: 'stewardship',
          ipa: '/ˈstuː.ɚd.ʃɪp/',
          vi: 'vai trò quản trị có trách nhiệm (gìn giữ và vun đắp lợi ích chung cho thế hệ sau)',
          example: 'Ethical civic stewardship resists short-term scapegoating in favor of durable neighborhood investment.',
          exampleVi: 'Quản trị công có trách nhiệm kiên quyết tránh đổ lỗi ngắn hạn để đầu tư lâu dài cho khu dân cư.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, hóa giải xung đột để hai bên/hai nguyên tắc cùng tồn tại',
          example: 'Thoughtful leadership seeks to reconcile economic openness with strong local social safety nets.',
          exampleVi: 'Lãnh đạo sâu sắc tìm cách dung hòa sự cởi mở kinh tế với mạng lưới an sinh địa phương vững chắc.',
        },
        {
          en: 'principled',
          ipa: '/ˈprɪn.sə.pəld/',
          vi: 'có nguyên tắc đạo đức vững vàng, nhất quán',
          example: 'Taking a principled stance against biased black-box hiring protects both newcomers and brand integrity.',
          exampleVi: 'Giữ lập trường có nguyên tắc phản đối tuyển dụng hộp đen thiên kiến bảo vệ cả người mới đến lẫn uy tín thương hiệu.',
        },
      ],
      patterns: [
        {
          en: 'Responsible civic [stewardship] relies on [principled] guardrails to [reconcile] local concerns with thriving cultural [pluralism].',
          vi: '[Quản trị] công có trách nhiệm dựa vào các rào chắn [có nguyên tắc] để [dung hòa] nỗi lo địa phương với [tính đa nguyên] văn hóa phát triển.',
        },
      ],
      pronunciation: [
        {
          sound: 'reconcile /ˈrek.ən.saɪl/ · pluralism /ˈplʊr.ə.lɪ.zəm/',
          ipa: '/ˈrek.ən.saɪl · ˈplʊr.ə.lɪ.zəm/',
          tip: {
            vi: 'Nhấn âm REK trong "reconcile" và PLUR trong "pluralism".',
            en: 'Stress REK in "reconcile" and PLUR in "pluralism".',
          },
          example: 'reconcile · pluralism · stewardship · principled',
        },
      ],
      audioLines: [
        'Diverse societies inevitably face ethical gray areas around borders, credentials, and algorithmic fairness.',
        'Principled stewardship refuses xenophobia while still taking local infrastructure strain seriously.',
        'By auditing automated screening tools and opening transparent dialogue, cities reconcile fairness with efficiency.',
        'Mutual adaptation turns cultural pluralism from a talking point into everyday civic resilience.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thu âm 1 nhận định kết nối đạo đức thuật toán với sự hòa nhập công bằng của người lao động di cư.',
          en: 'Listen to the 4 lines and record one link between algorithmic accountability and fair migrant integration.',
        },
      ],
      voicePromptEn: 'Principled stewardship reconciles local capacity concerns with cultural pluralism and fair civic belonging.',
      voicePromptVi: 'Sự quản trị có nguyên tắc dung hòa nỗi lo về năng lực địa phương với tính đa nguyên văn hóa và cảm giác thuộc về công bằng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ôn tập C1 (5/5)—Tổng hợp bản tóm tắt điều hành xuyên suốt Tuần 327–335!',
        en: 'Day 5: C1 Review 5—Delivering an executive synthesis across Weeks 327–335!',
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint30-cross-domain-policy-brief',
      title: {
        vi: 'Ôn tập C1 (5/5): Tóm tắt Chiến lược Liên ngành',
        en: 'C1 Review 5: Cross-Domain Executive Synthesis',
      },
      subtitle: {
        vi: 'synthesize, multifaceted, coherent, empirical',
        en: 'Deliver a 1-minute keynote weaving all nine C1 weeks together',
      },
      goal: {
        vi: 'Trình bày một bài phát biểu 1 phút mạch lạc, liên kết tư duy cá nhân (W327–331) với hệ thống xã hội và đạo đức (W332–335).',
        en: 'Deliver an authoritative 1-minute C1 keynote linking personal psychology, education, equity, health, migration, and ethics.',
      },
      intro: {
        vi: 'Ngày 5 của Checkpoint 30 là bước tổng hợp đỉnh cao trước bài thi phản xạ và hội thảo chốt chặng: bạn kết nối năng lực nhận thức cá nhân với trách nhiệm thiết kế xã hội công bằng, khỏe mạnh và nhân bản.',
        en: 'Day 5 marks the executive synthesis peak of Checkpoint 30: connecting individual cognitive habits (W327–331) to equitable, healthy, and ethical societies (W332–335).',
      },
      vocab: [
        {
          en: 'synthesize',
          ipa: '/ˈsɪn.θə.saɪz/',
          vi: 'tổng hợp, kết nối nhiều luồng thông tin thành bức tranh thống nhất',
          example: 'Senior leaders must synthesize empirical economics with human psychology before drafting reforms.',
          exampleVi: 'Các nhà lãnh đạo cấp cao phải tổng hợp kinh tế học thực nghiệm với tâm lý con người trước khi soạn thảo cải cách.',
        },
        {
          en: 'multifaceted',
          ipa: '/ˌmʌl.t̬iˈfæs.ə.t̬ɪd/',
          vi: 'đa diện, có nhiều khía cạnh đan xen',
          example: 'Rising longevity poses a multifaceted challenge spanning clinics, pension solvency, and workplace norms.',
          exampleVi: 'Tuổi thọ tăng đặt ra thách thức đa diện trải dài từ phòng khám, quỹ hưu trí đến chuẩn mực nơi làm việc.',
        },
        {
          en: 'coherent',
          ipa: '/koʊˈhɪr.ənt/',
          vi: 'mạch lạc, chặt chẽ, nhất quán từ đầu đến cuối',
          example: 'Even under time pressure, her rebuttal offered a coherent roadmap linking evidence to ethics.',
          exampleVi: 'Ngay cả dưới áp lực thời gian, lời phản biện của cô ấy vẫn đưa ra lộ trình mạch lạc gắn kết bằng chứng với đạo đức.',
        },
        {
          en: 'empirical',
          ipa: '/ɪmˈpɪr.ɪ.kəl/',
          vi: 'dựa trên quan sát, dữ liệu và bằng chứng thực nghiệm',
          example: 'Empirical audits help debias policy debates that otherwise run on partisan autopilot.',
          exampleVi: 'Các đánh giá thực nghiệm giúp giảm thiên kiến cho những cuộc tranh luận chính sách vốn dễ chạy theo quán tính phe phái.',
        },
      ],
      patterns: [
        {
          en: 'To tackle [multifaceted] challenges, we must [synthesize] [empirical] evidence with ethical clarity into a [coherent] plan.',
          vi: 'Để giải quyết các thách thức [đa diện], ta phải [tổng hợp] bằng chứng [thực nghiệm] cùng sự minh định đạo đức thành một kế hoạch [mạch lạc].',
        },
      ],
      pronunciation: [
        {
          sound: 'multifaceted /ˌmʌl.t̬iˈfæs.ə.t̬ɪd/ · empirical /ɪmˈpɪr.ɪ.kəl/',
          ipa: '/ˌmʌl.t̬iˈfæs.ə.t̬ɪd · ɪmˈpɪr.ɪ.kəl/',
          tip: {
            vi: 'Nhấn âm FAS trong "multifaceted" và PIR trong "empirical".',
            en: 'Stress FAS in "multifaceted" and PIR in "empirical".',
          },
          example: 'multifaceted · empirical · synthesize · coherent',
        },
      ],
      audioLines: [
        'Every public challenge we studied—from burnout and inequality to aging and migration—is deeply multifaceted.',
        'Untangling them starts inside our own minds: checking cognitive bias, regulating emotion, and cultivating lifelong learning.',
        'Outwardly, we must synthesize empirical evidence with principled guardrails so institutions earn genuine trust.',
        'When personal clarity meets equitable design, societies become coherent communities where diverse people thrive.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu tổng hợp và thu âm bài nói 60 giây hoàn toàn tự do kết nối ít nhất 3 tuần học trong chặng 327–335.',
          en: 'Listen to the 4 lines and record a 60-second unscripted talk linking at least 3 themes from Weeks 327–335.',
        },
      ],
      voicePromptEn: 'Synthesizing empirical rigor with ethical guardrails turns multifaceted challenges into coherent progress.',
      voicePromptVi: 'Tổng hợp tính chặt chẽ thực nghiệm với rào chắn đạo đức biến những thách thức đa diện thành bước tiến mạch lạc.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill Checkpoint 30—Phản xạ C1 xuyên suốt Tuần 327–335 trong 8 giây!',
        en: 'Day 6: Checkpoint 30 Speed Drill—8-second C1 mastery across Weeks 327–335!',
      },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint30-c1-cross-domain-speed-drill',
      title: {
        vi: 'Phản xạ nhanh Checkpoint 30: Tổng hợp C1 Tuần 327–335',
        en: 'Checkpoint 30 Speed Drill: Cross-Domain C1 Fluency',
      },
      subtitle: {
        vi: 'articulate, counterargument, reframe, concise',
        en: 'Deliver sharp 8-second C1 answers spanning all nine weeks',
      },
      goal: {
        vi: 'Phản hồi gãy gọn, đa chiều trong đúng 8 giây trước các câu hỏi tổng hợp Tuần 327–335.',
        en: 'Respond decisively within 8 seconds to cross-topic prompts spanning Weeks 327–335.',
      },
      intro: {
        vi: 'Speed Drill tổng kết của Checkpoint 30! Mỗi câu hỏi hôm nay kết hợp hai lĩnh vực khác nhau trong chặng Tuần 327–335 để kiểm tra độ nhạy ngôn ngữ C1 thực chiến của bạn.',
        en: 'Checkpoint 30 Speed Drill! Each prompt bridges two distinct themes from Weeks 327–335, testing your spontaneous C1 agility in 8 seconds.',
      },
      vocab: [
        {
          en: 'articulate',
          ipa: '/ɑːrˈtɪk.jə.lət/',
          vi: 'diễn đạt rành mạch, lưu loát, có sức thuyết phục',
          example: 'An articulate speaker distills dense policy data into memorable, human-scale takeaways.',
          exampleVi: 'Người nói diễn đạt rành mạch chắt lọc dữ liệu chính sách dày đặc thành thông điệp gần gũi, dễ nhớ.',
        },
        {
          en: 'counterargument',
          ipa: '/ˈkaʊn.t̬ɚˌɑːrɡ.jə.mənt/',
          vi: 'luận điểm phản biện',
          example: 'Acknowledging the strongest counterargument upfront makes your final recommendation more credible.',
          exampleVi: 'Ghi nhận trước luận điểm phản biện mạnh nhất khiến đề xuất cuối cùng của bạn đáng tin cậy hơn.',
        },
        {
          en: 'reframe',
          ipa: '/ˌriːˈfreɪm/',
          vi: 'tái đóng khung vấn đề (đổi góc nhìn để mở hướng giải quyết mới)',
          example: 'Reframing aging from pure fiscal burden to extended healthspan opens practical workplace reforms.',
          exampleVi: 'Tái đóng khung câu chuyện già hóa từ gánh nặng ngân sách thuần túy sang kéo dài tuổi thọ khỏe mạnh mở ra các cải cách thiết thực.',
        },
        {
          en: 'concise',
          ipa: '/kənˈsaɪs/',
          vi: 'cô đọng, súc tích, đúng trọng tâm',
          example: 'Under tight boardroom clocks, concise phrasing carries more authority than long caveats.',
          exampleVi: 'Khi thời gian phòng họp eo hẹp, cách diễn đạt cô đọng tạo uy tín mạnh hơn nhiều so với rào đón dài dòng.',
        },
      ],
      patterns: [
        {
          en: 'To [reframe] a polarized debate, stay [concise], address the best [counterargument], and [articulate] a shared path forward.',
          vi: 'Để [tái đóng khung] một cuộc tranh luận phân cực, hãy giữ sự [cô đọng], xử lý [luận điểm phản biện] mạnh nhất và [diễn đạt rành mạch] hướng đi chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'articulate /ɑːrˈtɪk.jə.lət/ · concise /kənˈsaɪs/',
          ipa: '/ɑːrˈtɪk.jə.lət · kənˈsaɪs/',
          tip: {
            vi: 'Phân biệt tính từ "articulate" (/ɑːrˈtɪk.jə.lət/, đuôi -luh-t) với động từ (/ɑːrˈtɪk.jə.leɪt/, đuôi -layt).',
            en: 'Use /-lət/ for the adjective "articulate" and /-leɪt/ for the verb.',
          },
          example: 'articulate · counterargument · reframe · concise',
        },
      ],
      audioLines: [
        'True C1 fluency shines when you can bridge unrelated domains concisely under real-time pressure.',
        'Instead of reacting defensively, reframe polarized questions by naming hidden cognitive or structural drivers.',
        'Respecting a credible counterargument proves intellectual humility rather than weakness.',
        'Stay articulate, stay empirical, and land your core takeaway cleanly inside eight seconds.',
      ],
      missionSteps: [
        {
          vi: 'Chạy đủ 3 câu Speed Drill Checkpoint 30 trong 8 giây/câu rồi tự nghe lại bản thu để kiểm tra nhịp độ và trọng âm.',
          en: 'Complete all 3 Checkpoint 30 Speed Drill prompts in 8 seconds each and review your pacing.',
        },
      ],
      voicePromptEn: 'To reframe complex debates concisely, acknowledge the strongest counterargument and articulate an empirical solution.',
      voicePromptVi: 'Để tái đóng khung các cuộc tranh luận phức tạp một cách cô đọng, hãy ghi nhận luận điểm phản biện mạnh nhất và diễn đạt rành mạch giải pháp thực nghiệm.',
      nextDayTeaser: {
        vi: 'Ngày 7: Hội thảo Tổng kết Checkpoint 30 cùng Tiến sĩ Maya Lin!',
        en: 'Day 7: Checkpoint 30 Global C1 Forum with Dr. Maya Lin!',
      },
      speedDrill: [
        {
          id: 'w336-sd1',
          promptEn: 'Link Week 327 (bias) and Week 332 (inequality): how can cognitive blind spots distort hiring fairness?',
          promptVi: 'Kết nối Tuần 327 (thiên kiến) và Tuần 332 (bất bình đẳng): điểm mù nhận thức làm méo công bằng tuyển dụng thế nào?',
          sampleAnswerEn: 'Confirmation bias and unchecked credentialism make recruiters mistake early socioeconomic tailwinds for pure merit, narrowing upward mobility.',
          sampleAnswerVi: 'Thiên kiến xác nhận và tâm lý sính bằng cấp khiến nhà tuyển dụng nhầm lợi thế xuất phát điểm thành năng lực thuần túy, thu hẹp thăng tiến xã hội.',
          targetSeconds: 8,
        },
        {
          id: 'w336-sd2',
          promptEn: 'Bridge Week 330 (burnout) and Week 333 (healthcare): what breaks when medical staff stay overburdened?',
          promptVi: 'Nối Tuần 330 (kiệt sức) và Tuần 333 (y tế): điều gì đổ vỡ khi nhân viên y tế bị quá tải kéo dài?',
          sampleAnswerEn: 'Chronic burnout worsens clinical workforce shortages, hurting early triage and eroding preventive care for aging communities.',
          sampleAnswerVi: 'Kiệt sức mạn tính làm trầm trọng thêm tình trạng thiếu hụt nhân lực lâm sàng, ảnh hưởng phân loại sớm và y tế dự phòng cho người cao tuổi.',
          targetSeconds: 8,
        },
        {
          id: 'w336-sd3',
          promptEn: 'Connect Week 334 (migration) and Week 335 (ethics): why must city AI tools avoid black-box exclusions?',
          promptVi: 'Liên kết Tuần 334 (di cư) và Tuần 335 (đạo đức): vì sao công cụ AI đô thị phải tránh loại trừ kiểu hộp đen?',
          sampleAnswerEn: 'Black-box screening can entrench hidden bias against newcomers, blocking equitable access to housing and violating public accountability.',
          sampleAnswerVi: 'Sàng lọc hộp đen có thể làm sâu thêm thiên kiến ẩn với người mới đến, cản trở tiếp cận nhà ở công bằng và vi phạm trách nhiệm giải trình.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint30-c1-summit-panel-roleplay',
      title: {
        vi: 'Hội thảo Checkpoint 30: Diễn đàn Liên ngành C1',
        en: 'Checkpoint 30 Finale: Global C1 Interdisciplinary Forum',
      },
      subtitle: {
        vi: 'consensus, mandate, enduring, transformative',
        en: '6-turn keynote roundtable with Moderator Dr. Maya Lin',
      },
      goal: {
        vi: 'Hoàn thành xuất sắc buổi tọa đàm tổng kết Checkpoint 30 cùng Tiến sĩ Maya Lin, kết nối nhuần nhuyễn tâm lý, giáo dục, công bằng, y tế, di cư và đạo đức.',
        en: 'Close Checkpoint 30 with authoritative C1 fluency across 6 turns moderated by Dr. Maya Lin.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới Ngày 7 của Tuần 336—cột mốc chốt chặng Checkpoint 30! Trong phiên tọa đàm tổng kết do Tiến sĩ Maya Lin điều phối, bạn sẽ đại diện góc nhìn liên ngành để đúc kết những giải pháp bền vững và nhân bản nhất cho thập kỷ tới.',
        en: 'Welcome to the Checkpoint 30 Finale! In this closing forum moderated by Dr. Maya Lin, synthesize insights from Weeks 327–335 into confident, nuanced C1 leadership perspectives.',
      },
      vocab: [
        {
          en: 'consensus',
          ipa: '/kənˈsen.səs/',
          vi: 'sự đồng thuận chung (đạt được qua đối thoại và lắng nghe đa chiều)',
          example: 'Slow deliberative forums help polarized neighborhoods reach workable consensus on transit funding.',
          exampleVi: 'Các diễn đàn cân nhắc chậm rãi giúp các khu dân cư chia rẽ đạt đồng thuận khả thi về ngân sách giao thông.',
        },
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'sứ mệnh / thẩm quyền ủy thác (từ cộng đồng hoặc hội đồng)',
          example: 'Transparent disclosures give ethics boards a clear public mandate to halt unsafe releases.',
          exampleVi: 'Việc công khai minh bạch trao cho hội đồng đạo đức thẩm quyền công khai rõ ràng để chặn các sản phẩm thiếu an toàn.',
        },
        {
          en: 'enduring',
          ipa: '/ɪnˈdʊr.ɪŋ/',
          vi: 'bền bỉ lâu dài, trường tồn qua biến động',
          example: 'Enduring social trust depends on keeping promises to both youth and retirees fairly.',
          exampleVi: 'Niềm tin xã hội bền vững phụ thuộc vào việc giữ cam kết công bằng với cả thế hệ trẻ lẫn người nghỉ hưu.',
        },
        {
          en: 'transformative',
          ipa: '/trænsˈfɔːr.mə.tɪv/',
          vi: 'mang tính chuyển hóa sâu rộng, tạo bước ngoặt tích cực',
          example: 'Combining lifelong reskilling with preventive health produces transformative gains for aging cities.',
          exampleVi: 'Kết hợp học lại kỹ năng suốt đời với y tế dự phòng tạo ra bước chuyển hóa sâu rộng cho các đô thị già hóa.',
        },
      ],
      patterns: [
        {
          en: 'Building broad [consensus] gives institutions a clear [mandate] to pursue [transformative] yet [enduring] reforms.',
          vi: 'Xây dựng [sự đồng thuận] rộng rãi trao cho các thiết chế [thẩm quyền sứ mệnh] rõ ràng để theo đuổi cải cách vừa [chuyển hóa] vừa [bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/ · transformative /trænsˈfɔːr.mə.tɪv/',
          ipa: '/kənˈsen.səs · trænsˈfɔːr.mə.tɪv/',
          tip: {
            vi: 'Nhấn âm SEN trong "consensus" và FOR trong "transformative".',
            en: 'Stress SEN in "consensus" and FOR in "transformative".',
          },
          example: 'consensus · transformative · mandate · enduring',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Dr. Maya Lin',
          text: 'Welcome to Checkpoint 30! How do cognitive biases affect modern inequality and migration debates?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Confirmation bias fuels quick scapegoating instead of examining structural inequality and push-pull facts.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Maya Lin',
          text: 'True. Turning to aging demographics, how can lifelong learning and healthcare reinforce each other?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Investing upstream in healthspan and flexible reskilling prevents burnout while keeping pension systems solvent.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Dr. Maya Lin',
          text: 'And as AI scales across clinics and hiring, what ethical anchor must we never lose?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Guardrails, informed consent, and civic consensus give us an enduring mandate for transformative fairness.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm Checkpoint 30 cùng Tiến sĩ Maya Lin và tự chấm điểm theo bảng đánh giá tổng hợp 9 tuần.',
          en: 'Complete all 6 Checkpoint 30 panel turns with Dr. Maya Lin and finish your self-assessment rubric.',
        },
      ],
      voicePromptEn: 'Empirical consensus and ethical guardrails give cities an enduring mandate for transformative human progress.',
      voicePromptVi: 'Sự đồng thuận thực nghiệm và các rào chắn đạo đức trao cho đô thị sứ mệnh bền vững cho bước tiến chuyển hóa nhân văn.',
      nextDayTeaser: {
        vi: 'Hoàn thành Checkpoint 30! Sẵn sàng bước vào Tuần 337 để tiếp tục mở rộng đỉnh cao C1!',
        en: 'Checkpoint 30 complete! Ready to advance into Week 337 with sharp C1 mastery!',
      },
      rolePlay: {
        scenario: {
          vi: 'Diễn đàn Liên ngành Checkpoint 30 do Tiến sĩ Maya Lin điều phối, tổng kết toàn bộ Tuần 327–335.',
          en: 'Checkpoint 30 Global C1 Forum moderated by Dr. Maya Lin, synthesizing Weeks 327–335.',
        },
        partnerName: 'Dr. Maya Lin',
        learnerRole: 'Diễn giả Khách mời Liên ngành (Interdisciplinary Panelist)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to our Checkpoint 30 closing forum! Starting from psychology and society, why do debates on inequality and migration polarize so fast?',
            vi: 'Chào mừng đến diễn đàn tổng kết Checkpoint 30! Bắt đầu từ tâm lý học và xã hội, vì sao tranh luận về bất bình đẳng và di cư lại phân cực nhanh đến vậy?',
          },
          {
            speaker: 'learner',
            en: 'Under stress, confirmation bias pushes people to rationalize unfair starting lines or fear outsiders, instead of examining structural inequality and mutual adaptation.',
            vi: 'Khi căng thẳng, thiên kiến xác nhận đẩy con người vào việc hợp lý hóa vạch xuất phát bất công hoặc sợ người mới, thay vì xem xét bất bình đẳng cấu trúc và sự thích nghi tương hỗ.',
            hint: {
              vi: 'Dùng "confirmation bias", "rationalize", "structural inequality", và "mutual adaptation".',
              en: 'Use "confirmation bias", "rationalize", "structural inequality", and "mutual adaptation".',
            },
          },
          {
            speaker: 'partner',
            en: 'Sharp link. Looking at aging populations and fast-changing work, how do education and healthcare keep societies resilient?',
            vi: 'Liên kết sắc bén lắm. Nhìn vào dân số già hóa và công việc biến đổi nhanh, giáo dục và y tế giúp xã hội vững vàng thế nào?',
          },
          {
            speaker: 'learner',
            en: 'We must allocate funds upstream into preventive care and lifelong reskilling—extending healthspan, curbing burnout, and keeping pension systems sustainable.',
            vi: 'Ta phải phân bổ ngân sách từ thượng nguồn cho y tế dự phòng và học lại kỹ năng suốt đời—kéo dài năm sống khỏe, giảm kiệt sức và giữ quỹ hưu trí bền vững.',
            hint: {
              vi: 'Kết hợp "allocate", "upstream", "preventive care", "healthspan", "burnout", "sustainable".',
              en: 'Include "allocate", "upstream", "preventive care", "healthspan", "burnout", and "sustainable".',
            },
          },
          {
            speaker: 'partner',
            en: 'Finally, as cities deploy AI across hospitals, hiring, and housing, what safeguards turn innovation into shared trust?',
            vi: 'Cuối cùng, khi đô thị triển khai AI từ bệnh viện đến tuyển dụng và nhà ở, rào chắn nào biến đổi mới thành niềm tin chung?',
          },
          {
            speaker: 'learner',
            en: 'Principled opt-in guardrails and transparent accountability build real civic consensus—giving leaders an enduring mandate for transformative fairness.',
            vi: 'Các rào chắn chủ động tham gia có nguyên tắc cùng trách nhiệm giải trình minh bạch xây dựng đồng thuận công dân thực chất—trao cho lãnh đạo sứ mệnh bền vững vì công bằng chuyển hóa.',
            hint: {
              vi: 'Dùng "principled", "opt-in", "guardrails", "accountability", "consensus", "enduring", "transformative".',
              en: 'Weave in "principled", "opt-in", "guardrails", "accountability", "consensus", "enduring", and "transformative".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_332_TO_336: LessonDay[] = [
  ...WEEK_332,
  ...WEEK_333,
  ...WEEK_334,
  ...WEEK_335,
  ...WEEK_336,
];
