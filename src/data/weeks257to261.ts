import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_257 = buildWeekLessons({
  weekNumber: 257,
  level: 'Level B1→B2',
  weekTitleVi: 'Phê bình phim & Nghệ thuật kể chuyện',
  weekTitleEn: 'Film Criticism & Storytelling Techniques',
  days: [
    {
      dayNumber: 1,
      slug: 'cinematography-pacing-narrative-arc',
      title: { vi: 'Ngôn ngữ điện ảnh: Nhịp phim & Đường dây cốt truyện', en: 'Cinematic Language: Pacing & Narrative Arc' },
      subtitle: { vi: 'cinematography, pacing, narrative arc, subplot, foreshadowing', en: 'Analyze how a film tells its story beyond the plot' },
      goal: {
        vi: 'Phân tích được kỹ thuật quay phim, nhịp độ dựng phim và cấu trúc kể chuyện ở cấp độ B2 thay vì chỉ tóm tắt nội dung.',
        en: 'Critique cinematography, pacing, and narrative structure rather than merely summarizing the plot.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Module 9 (Level B1→B2): Văn hóa, Nghệ thuật & Du lịch toàn cầu! Tuần 257 mở đầu bằng nghệ thuật phê bình phim: cách đạo diễn dùng góc máy, nhịp dựng và chi tiết ẩn dụ để dẫn dắt cảm xúc khán giả.',
        en: 'Welcome to Module 9 (B1→B2): Culture, Arts & Global Travel! Week 257 explores film criticism—how directors use framing, pacing, and subtle visual cues to shape emotion.',
      },
      vocab: [
        { en: 'cinematography', ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi/', vi: 'kỹ thuật quay phim & ánh sáng', example: 'The bleak cinematography mirrors the protagonist’s isolation.', exampleVi: 'Kỹ thuật quay phim u ám phản chiếu nỗi cô độc của nhân vật chính.' },
        { en: 'pacing', ipa: '/ˈpeɪ.sɪŋ/', vi: 'nhịp độ (của phim hoặc truyện)', example: 'While the first act was gripping, the pacing dragged noticeably in the middle.', exampleVi: 'Dù hồi đầu rất cuốn, nhịp phim ở đoạn giữa bị chùng xuống rõ rệt.' },
        { en: 'narrative arc', ipa: '/ˈnær.ə.tɪv ɑːrk/', vi: 'đường dây phát triển cốt truyện', example: 'A strong narrative arc gives every minor scene a clear purpose.', exampleVi: 'Một đường dây cốt truyện chặt chẽ giúp mỗi cảnh nhỏ đều có mục đích rõ ràng.' },
        { en: 'foreshadowing', ipa: '/fɔːrˈʃæd.oʊ.ɪŋ/', vi: 'chi tiết báo trước, điềm báo trong truyện', example: 'On a second watch, you notice how much foreshadowing was hidden in the opening scene.', exampleVi: 'Khi xem lại lần hai, bạn sẽ thấy rất nhiều chi tiết báo trước được giấu ngay ở cảnh mở đầu.' },
        { en: 'subplot', ipa: '/ˈsʌb.plɑːt/', vi: 'tuyến truyện phụ', example: 'The romantic subplot felt forced and distracted from the main mystery.', exampleVi: 'Tuyến truyện tình cảm phụ hơi gượng ép và làm loãng bí ẩn chính.' },
        { en: 'understated', ipa: '/ˌʌn.dɚˈsteɪ.t̬ɪd/', vi: 'tiết chế, tinh tế không phô trương', example: 'Her understated performance conveyed grief without a single melodramatic speech.', exampleVi: 'Diễn xuất tiết chế của cô ấy truyền tải nỗi đau mà không cần một lời thoại bi lụy nào.' },
      ],
      patterns: [
        {
          en: 'While [the premise] is compelling, [the pacing] suffers from [an unnecessary subplot].',
          vi: 'Mặc dù [tiền đề phim] rất hấp dẫn, [nhịp phim] lại bị ảnh hưởng bởi [tuyến truyện phụ thừa thãi].',
          note: { vi: 'Dùng "While + mệnh đề nhượng bộ" để đưa ra nhận xét cân bằng chuẩn B2.', en: 'Use "While..." to balance praise with constructive criticism.' },
        },
        {
          en: 'What elevates the film is [its understated cinematography], which [mirrors the character’s inner turmoil].',
          vi: 'Điều nâng tầm bộ phim là [góc quay tinh tế], thứ mà [phản chiếu giằng xé nội tâm nhân vật].',
        },
      ],
      pronunciation: [
        {
          sound: 'cinematography /ˌsɪn.ə.məˈtɑː.ɡrə.fi/',
          ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi/',
          tip: { vi: 'Nhấn chính âm 4 TOG: si-nờ-mờ-TÓ-grờ-fi (nhấn phụ âm đầu).', en: 'Primary stress on TOG: sin-uh-muh-TOG-ruh-fee.' },
          example: 'cinematography · narrative · understated',
        },
        {
          sound: 'foreshadowing /fɔːrˈʃæd.oʊ.ɪŋ/',
          ipa: '/fɔːrˈʃæd.oʊ.ɪŋ/',
          tip: { vi: 'Nhấn âm 2 SHA: for-SHÁ-đôu-ing.', en: 'Stress SHA: for-SHAD-oh-ing.' },
          example: 'foreshadowing · subplot · pacing',
        },
      ],
      audioLines: [
        'A memorable film rarely relies on plot twists alone; it succeeds through deliberate pacing and visual storytelling.',
        'In many indie dramas, the cinematography does half the talking, using natural light and long takes to build tension.',
        'While an ambitious narrative arc can keep viewers hooked, an underdeveloped subplot often slows the momentum down.',
        'Great directors also plant subtle foreshadowing early on, rewarding audiences who pay close attention.',
        'Ultimately, an understated performance lingers in your mind far longer than loud special effects.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu phân tích, chú ý cách dùng "While..." và mệnh đề quan hệ "which...".', en: 'Listen to the 5 lines, noting "While..." concessions and "which" clauses.' },
        { vi: 'Nói 3 câu nhận xét một bộ phim bạn xem gần đây mà không kể hết nội dung.', en: 'Record 3 sentences critiquing a recent film without spoiling the plot.' },
      ],
      voicePromptEn: 'While the premise was intriguing, the pacing dragged because of an unnecessary subplot, though the cinematography remained understated and atmospheric.',
      voicePromptVi: 'Dù tiền đề hấp dẫn, nhịp phim hơi lê thê vì tuyến phụ thừa thãi, nhưng góc quay vẫn rất tinh tế và giàu không khí.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hai người bạn tranh luận về một bộ phim gây chia rẽ khán giả!', en: 'Day 2: Listening to a debate over a polarizing film!' },
    },
    {
      dayNumber: 2,
      slug: 'polarizing-films-critical-debate',
      title: { vi: 'Tranh luận về phim gây tranh cãi', en: 'Debating Polarizing Films' },
      subtitle: { vi: 'polarizing, character-driven, ambiguity, cliché, resonance', en: 'Evaluate artistic choices and audience expectations' },
      goal: {
        vi: 'Nghe hiểu hai quan điểm trái chiều về một bộ phim và diễn đạt lý do cá nhân thuyết phục.',
        en: 'Follow opposing film critiques and justify your own artistic opinion.',
      },
      intro: {
        vi: 'Có những bộ phim giới phê bình khen ngợi hết lời nhưng khán giả đại chúng lại thấy khó hiểu. Hôm nay bạn sẽ nghe Minh và Clara tranh luận về cái kết mở (ambiguity) và dòng phim thiên về nhân vật (character-driven).',
        en: 'Some films win critical acclaim yet divide general audiences. Today, listen to Minh and Clara debate open endings and character-driven cinema.',
      },
      vocab: [
        { en: 'polarizing', ipa: '/ˈpoʊ.lə.raɪ.zɪŋ/', vi: 'gây chia rẽ ý kiến, nhiều tranh cãi', example: 'The director’s latest thriller proved deeply polarizing among critics.', exampleVi: 'Bộ phim giật gân mới nhất của đạo diễn gây chia rẽ sâu sắc trong giới phê bình.' },
        { en: 'character-driven', ipa: '/ˈker.ək.tɚ ˌdrɪv.ən/', vi: 'tập trung vào tâm lý nhân vật hơn hành động', example: 'I prefer character-driven dramas over predictable action blockbusters.', exampleVi: 'Tôi thích phim tâm lý đào sâu nhân vật hơn bom tấn hành động dễ đoán.' },
        { en: 'ambiguity', ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/', vi: 'tính mơ hồ, đa nghĩa (thường ở cái kết)', example: 'The moral ambiguity of the finale sparked hours of debate.', exampleVi: 'Sự đa nghĩa về đạo đức ở cảnh kết đã khơi mào hàng giờ tranh luận.' },
        { en: 'cliché', ipa: '/kliːˈʃeɪ/', vi: 'sáo mòn, mô-típ cũ rích', example: 'The script avoided the usual romantic clichés.', exampleVi: 'Kịch bản đã tránh được những mô-típ lãng mạn sáo mòn thường thấy.' },
        { en: 'resonate with', ipa: '/ˈrez.ən.eɪt wɪð/', vi: 'chạm đến cảm xúc, tạo sự đồng cảm với', example: 'The theme of generational conflict really resonated with younger viewers.', exampleVi: 'Chủ đề xung đột thế hệ thực sự chạm đến cảm xúc khán giả trẻ.' },
      ],
      patterns: [
        {
          en: 'I can see why [the ending] felt [frustrating], yet [that ambiguity] is precisely what [makes it linger].',
          vi: 'Tôi hiểu vì sao [cái kết] gây [hụt hẫng], nhưng [sự mơ hồ đó] lại chính là điều [khiến phim đọng lại lâu].',
        },
        {
          en: 'Rather than relying on [cheap clichés], the story [resonates with] viewers through [honest dialogue].',
          vi: 'Thay vì dựa vào [mô-típ sáo mòn], câu chuyện [chạm đến] người xem qua [lời thoại chân thực].',
        },
      ],
      pronunciation: [
        {
          sound: 'ambiguity /ˌæm.bɪˈɡjuː.ə.t̬i/',
          ipa: '/ˌæm.bɪˈɡjuː.ə.t̬i/',
          tip: { vi: 'Nhấn âm 3 GYOO: am-bi-GYOO-ờ-đi.', en: 'Stress GYOO: am-bi-GYOO-uh-tee.' },
          example: 'ambiguity · polarizing · cliché',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So, did you actually enjoy that film, or did you find it as frustrating as I did?' },
        { speaker: 'B', text: 'I loved it, honestly, though I can see why it is so polarizing.' },
        { speaker: 'A', text: 'Nothing happened for the first forty minutes! And that ending left way too much ambiguity.' },
        { speaker: 'B', text: 'That is fair if you expected a fast thriller, but it is a character-driven study of regret. Rather than wrapping everything up with a neat cliché, the ambiguity forces you to keep thinking.' },
        { speaker: 'A', text: 'Hmm, maybe I went in with the wrong expectations. The lead actor’s breakdown scene definitely resonated with me, though.' },
        { speaker: 'B', text: 'Right? Give it a few days—it might grow on you.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 3 câu hỏi đọc hiểu chi tiết.', en: 'Listen to the debate and answer the 3 comprehension questions.' },
        { vi: 'Tập phản hồi lại một ý kiến trái chiều bằng mẫu "I can see why..., yet...".', en: 'Practice acknowledging another view using "I can see why..., yet...".' },
      ],
      voicePromptEn: 'I can see why the open ending felt frustrating, yet that ambiguity is precisely what makes the film resonate with me.',
      voicePromptVi: 'Tôi hiểu vì sao cái kết mở gây hụt hẫng, nhưng chính sự đa nghĩa đó lại khiến bộ phim đọng lại trong tôi.',
      nextDayTeaser: { vi: 'Ngày 3: Phân tích nhạc phim, âm thanh & phép ẩn dụ thị giác!', en: 'Day 3: Sound design, score & visual metaphors!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn tranh luận và chọn đáp án chính xác nhất.', en: 'Listen to the discussion and choose the best answer.' },
        items: [
          {
            id: 'w257d2-q1',
            question: { vi: 'Người A không hài lòng điều gì ở bộ phim?', en: 'What frustrated Speaker A about the film?' },
            options: ['The loud action scenes', 'The slow opening and ambiguous ending', 'The predictable romantic clichés'],
            correctIndex: 1,
            explanation: { vi: 'Người A chê 40 phút đầu không có gì xảy ra và cái kết quá mơ hồ.', en: 'Speaker A felt nothing happened for 40 minutes and the ending had too much ambiguity.' },
          },
          {
            id: 'w257d2-q2',
            question: { vi: 'Theo người B, vì sao bộ phim cố tình chọn cái kết mở?', en: 'According to Speaker B, why did the film choose an ambiguous ending?' },
            options: ['To avoid a neat cliché and make viewers reflect', 'Because the budget ran out', 'To set up an action sequel'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói thay vì kết thúc sáo mòn, sự mơ hồ buộc khán giả phải suy ngẫm.', en: 'Instead of a neat cliché, the ambiguity forces the audience to keep thinking.' },
          },
          {
            id: 'w257d2-q3',
            question: { vi: 'Chi tiết nào ở phim vẫn chạm đến cảm xúc của người A?', en: 'Which part of the film still resonated with Speaker A?' },
            options: ['The opening soundtrack', 'The lead actor’s breakdown scene', 'The final plot twist'],
            correctIndex: 1,
            explanation: { vi: 'Người A thừa nhận cảnh sụp đổ tâm lý của diễn viên chính rất chạm cảm xúc.', en: 'Speaker A said the lead actor’s breakdown scene resonated with them.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sound-design-visual-metaphor',
      title: { vi: 'Âm thanh, Nhạc nền & Ẩn dụ thị giác', en: 'Sound Design, Score & Visual Metaphor' },
      subtitle: { vi: 'score, juxtaposition, visual metaphor, tension, immersive', en: 'Explain how audio and imagery create subtext' },
      goal: {
        vi: 'Mô tả được cách âm nhạc, sự đối lập cảnh quay (juxtaposition) và ẩn dụ thị giác tạo chiều sâu cho phim.',
        en: 'Describe how musical score, juxtaposition, and visual metaphors build subtext.',
      },
      intro: {
        vi: 'Điện ảnh không chỉ là lời thoại. Đôi khi một bản nhạc nền (score) dồn dập hoặc hai cảnh quay đặt cạnh nhau đối lập (juxtaposition) nói lên nhiều điều hơn cả một trang kịch bản.',
        en: 'Cinema goes far beyond dialogue. Sometimes an eerie score or the juxtaposition of two contrasting scenes says more than a page of script.',
      },
      vocab: [
        { en: 'score', ipa: '/skɔːr/', vi: 'nhạc nền viết riêng cho phim', example: 'The minimalist piano score heightened the quiet dread of the scene.', exampleVi: 'Bản nhạc nền piano tối giản làm tăng cảm giác bất an tĩnh lặng của cảnh phim.' },
        { en: 'juxtaposition', ipa: '/ˌdʒʌk.stə.pəˈzɪʃ.ən/', vi: 'sự đặt cạnh nhau để tạo tương phản', example: 'The juxtaposition of luxury banquets and empty streets was striking.', exampleVi: 'Sự đặt cạnh nhau giữa bữa tiệc xa hoa và con phố vắng thật sự gây ấn tượng mạnh.' },
        { en: 'visual metaphor', ipa: '/ˈvɪʒ.u.əl ˈmet̬.ə.fɔːr/', vi: 'ẩn dụ thị giác', example: 'The cracked mirror served as a visual metaphor for her fractured identity.', exampleVi: 'Chiếc gương nứt đóng vai trò ẩn dụ thị giác cho bản sắc rạn nứt của cô ấy.' },
        { en: 'immersive', ipa: '/ɪˈmɜː.sɪv/', vi: 'sống động, cuốn người xem vào không gian phim', example: 'The crisp sound design made the storm scene deeply immersive.', exampleVi: 'Thiết kế âm thanh sắc nét khiến cảnh bão tố trở nên vô cùng sống động.' },
        { en: 'subtext', ipa: '/ˈsʌb.tekst/', vi: 'hàm ý ẩn sau lời nói hoặc hình ảnh', example: 'Good actors play the subtext rather than stating every emotion aloud.', exampleVi: 'Diễn viên giỏi thể hiện hàm ý ngầm thay vì nói toẹt mọi cảm xúc.' },
      ],
      patterns: [
        {
          en: 'Through [the juxtaposition of A and B], the director conveys [the underlying subtext].',
          vi: 'Thông qua [sự đối lập giữa A và B], đạo diễn truyền tải [hàm ý ngầm].',
        },
        {
          en: 'Not only does [the score] build tension, but it also [makes the atmosphere immersive].',
          vi: '[Nhạc phim] không chỉ đẩy cao kịch tính mà còn [tạo bầu không khí sống động].',
          note: { vi: 'Đảo ngữ với "Not only does..." giúp bài phân tích mang văn phong học thuật/phê bình B2.', en: 'Inversion with "Not only does..." adds polish to B2 analysis.' },
        },
      ],
      pronunciation: [
        {
          sound: 'juxtaposition /ˌdʒʌk.stə.pəˈzɪʃ.ən/',
          ipa: '/ˌdʒʌk.stə.pəˈzɪʃ.ən/',
          tip: { vi: 'Nhấn chính âm 4 ZISH: juk-stờ-pờ-ZÍ-shờn.', en: 'Stress ZISH: juk-stuh-puh-ZISH-uhn.' },
          example: 'juxtaposition · immersive · metaphor',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you noticed how Parasite uses stairs as a recurring visual metaphor?' },
        { speaker: 'B', text: 'Yes! Every time a character climbs up or down, it reflects social mobility and class divide.' },
        { speaker: 'A', text: 'And the juxtaposition between the flooded basement and the sunlit garden is unforgettable.' },
        { speaker: 'B', text: 'Totally. Not only does the framing highlight inequality, but the subtle score also shifts from playful to ominous without you even realizing it.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen to the dialogue and answer the 2 quiz questions.' },
        { vi: 'Luyện nói một câu đảo ngữ với "Not only does...".', en: 'Practice saying an inverted sentence with "Not only does...".' },
      ],
      voicePromptEn: 'Not only does the minimalist score build tension, but the juxtaposition of light and shadow also deepens the subtext.',
      voicePromptVi: 'Nhạc nền tối giản không chỉ tạo kịch tính mà sự tương phản sáng tối còn đào sâu hàm ý bộ phim.',
      nextDayTeaser: { vi: 'Ngày 4: So sánh chuyển thể sách thành phim & bản làm lại!', en: 'Day 4: Book-to-film adaptations & remakes!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung phân tích.', en: 'Choose the accurate interpretation.' },
        items: [
          {
            id: 'w257d3-q1',
            question: { vi: 'Hình ảnh cầu thang trong phim được dùng như ẩn dụ cho điều gì?', en: 'What do the stairs represent as a visual metaphor?' },
            options: ['Physical fitness', 'Social mobility and class divide', 'Architectural beauty'],
            correctIndex: 1,
            explanation: { vi: 'Việc lên xuống cầu thang phản ánh sự dịch chuyển xã hội và phân hóa giai cấp.', en: 'Climbing up or down reflects social mobility and class divide.' },
          },
          {
            id: 'w257d3-q2',
            question: { vi: 'Nhạc nền (score) thay đổi như thế nào trong phim?', en: 'How does the musical score evolve?' },
            options: ['From playful to ominous subtly', 'It stays loud throughout', 'There is no music at all'],
            correctIndex: 0,
            explanation: { vi: 'Nhạc nền chuyển dần từ vui tươi sang u ám một cách tinh tế.', en: 'The score shifts subtly from playful to ominous.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'adaptations-remakes-creative-license',
      title: { vi: 'Chuyển thể văn học & Quyền sáng tạo của đạo diễn', en: 'Adaptations, Remakes & Creative License' },
      subtitle: { vi: 'faithful adaptation, creative license, do justice to, streamline, medium', en: 'Evaluate how stories change across mediums' },
      goal: {
        vi: 'Đánh giá được một tác phẩm chuyển thể có trung thành với nguyên tác hay sáng tạo hợp lý cho ngôn ngữ điện ảnh.',
        en: 'Assess whether an adaptation stays faithful or takes justified creative license.',
      },
      intro: {
        vi: 'Câu nói quen thuộc "Truyện hay hơn phim" có phải lúc nào cũng đúng? Hôm nay bạn sẽ học cách bàn luận về sự khác biệt giữa hai loại hình nghệ thuật (medium) và việc tinh giản cốt truyện (streamline) khi chuyển thể.',
        en: 'Is the book always better than the movie? Today you will discuss how different mediums work and when creative license is justified.',
      },
      vocab: [
        { en: 'faithful adaptation', ipa: '/ˈfeɪθ.fəl ˌæd.əpˈteɪ.ʃən/', vi: 'bản chuyển thể trung thành với nguyên tác', example: 'Fans praised the series as a remarkably faithful adaptation of the novel.', exampleVi: 'Người hâm mộ khen ngợi loạt phim là bản chuyển thể rất trung thành với tiểu thuyết.' },
        { en: 'creative license', ipa: '/kriˈeɪ.t̬ɪv ˈlaɪ.səns/', vi: 'quyền tự do sáng tạo, điều chỉnh nguyên tác', example: 'The screenwriter took creative license with the timeline to keep the drama tight.', exampleVi: 'Biên kịch đã linh hoạt điều chỉnh mốc thời gian để giữ kịch tính cô đọng.' },
        { en: 'do justice to', ipa: '/duː ˈdʒʌs.tɪs tuː/', vi: 'làm tròn vai, truyền tải xứng tầm với', example: 'A two-hour film can rarely do justice to an eight-hundred-page epic.', exampleVi: 'Một bộ phim hai tiếng khó lòng truyền tải trọn vẹn cuốn sử thi 800 trang.' },
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh giản, lược bớt chi tiết rườm rà', example: 'They streamlined three minor characters into one composite role.', exampleVi: 'Họ đã gộp ba nhân vật phụ thành một vai duy nhất để gọn mạch phim.' },
        { en: 'medium', ipa: '/ˈmiː.di.əm/', vi: 'loại hình truyền tải nghệ thuật (sách, phim, sân khấu)', example: 'Film and literature are distinct mediums with different strengths.', exampleVi: 'Điện ảnh và văn học là hai loại hình nghệ thuật khác nhau với thế mạnh riêng.' },
      ],
      patterns: [
        {
          en: 'Given the constraints of [a two-hour film], it makes sense that they [streamlined the backstory].',
          vi: 'Xét đến giới hạn của [một phim dài hai tiếng], việc họ [tinh giản tiền truyện] là điều dễ hiểu.',
        },
        {
          en: 'Even though it takes [creative license] with [the ending], it still [does justice to the novel’s spirit].',
          vi: 'Dù có [sáng tạo lại] phần [cái kết], phim vẫn [giữ trọn tinh thần nguyên tác].',
        },
      ],
      pronunciation: [
        {
          sound: 'adaptation /ˌæd.əpˈteɪ.ʃən/',
          ipa: '/ˌæd.əpˈteɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 TAY: a-đờp-TAY-shờn.', en: 'Stress TAY: ad-uhp-TAY-shuhn.' },
          example: 'adaptation · streamline · medium',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I heard you read the novel before watching the movie. Did the film do justice to it?' },
        { speaker: 'B', text: 'Mostly, yes. Given the constraints of a two-hour medium, they had to streamline several chapters.' },
        { speaker: 'A', text: 'Did the creative license bother hardcore fans?' },
        { speaker: 'B', text: 'A few complained, but merging two minor characters actually improved the pacing.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Nói 2 câu đánh giá một phim chuyển thể bạn biết bằng "do justice to" hoặc "creative license".', en: 'Say 2 sentences evaluating an adaptation using "do justice to" or "creative license".' },
      ],
      voicePromptEn: 'Given the constraints of a two-hour medium, streamlining the subplots helped the film do justice to the novel’s core theme.',
      voicePromptVi: 'Với giới hạn thời lượng hai tiếng của điện ảnh, việc tinh giản tuyến phụ giúp phim truyền tải trọn vẹn chủ đề cốt lõi của tiểu thuyết.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp 2 phút phê bình một tác phẩm điện ảnh!', en: 'Day 5: 2-minute structured film critique monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi và chọn câu trả lời đúng.', en: 'Listen and select the correct answer.' },
        items: [
          {
            id: 'w257d4-q1',
            question: { vi: 'Vì sao đoàn phim phải tinh giản (streamline) nhiều chương truyện?', en: 'Why did the filmmakers streamline several chapters?' },
            options: ['Because of the time constraints of a two-hour film', 'Because the author disliked them', 'To save money on costumes'],
            correctIndex: 0,
            explanation: { vi: 'Do giới hạn thời lượng hai tiếng của loại hình điện ảnh.', en: 'Due to the constraints of a two-hour medium.' },
          },
          {
            id: 'w257d4-q2',
            question: { vi: 'Việc gộp hai nhân vật phụ mang lại tác dụng gì?', en: 'What effect did merging two minor characters have?' },
            options: ['It ruined the ending', 'It improved the pacing', 'It confused everyone'],
            correctIndex: 1,
            explanation: { vi: 'Việc đó thực tế giúp nhịp phim tốt hơn.', en: 'Merging them actually improved the pacing.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week257-film-critique-monologue',
      title: { vi: 'Tổng hợp: Bài phê bình phim 2 phút', en: 'Synthesis: 2-Minute Film Critique' },
      subtitle: { vi: 'Kết cấu bài nói B2: Tiền đề → Kỹ thuật → Đánh giá cân bằng', en: 'Structured B2 critique: Premise → Craft → Balanced Verdict' },
      goal: {
        vi: 'Trình bày bài phê bình phim mạch lạc trong 90–120 giây với từ vựng kỹ thuật và đánh giá hai chiều.',
        en: 'Deliver a 90–120 second film critique combining technical terms and balanced judgment.',
      },
      intro: {
        vi: 'Ở cấp độ B2, một bài nói hay về phim không kể lại từng cảnh mà đi theo 3 bước: Bối cảnh & tiền đề → Điểm sáng nghệ thuật (quay phim, âm thanh, diễn xuất) → Điểm trừ nhỏ & kết luận tổng thể.',
        en: 'At B2, a strong film review avoids plot-dumping and follows three moves: concise premise, artistic craft, and a balanced verdict.',
      },
      vocab: [
        { en: 'thought-provoking', ipa: '/ˈθɔːt prəˌvoʊ.kɪŋ/', vi: 'gợi nhiều suy ngẫm', example: 'It is a thought-provoking drama that stays with you after the credits roll.', exampleVi: 'Đó là bộ phim gợi nhiều suy ngẫm, đọng lại mãi sau khi hết phim.' },
        { en: 'well worth watching', ipa: '/wel wɜːrθ ˈwɑː.tʃɪŋ/', vi: 'rất đáng xem', example: 'Despite a slow start, it is well worth watching for the lead performance alone.', exampleVi: 'Dù mở đầu hơi chậm, phim rất đáng xem chỉ riêng vì diễn xuất của vai chính.' },
      ],
      patterns: [
        {
          en: 'All things considered, it is a [thought-provoking] piece that is [well worth watching], provided you [appreciate slow-burn storytelling].',
          vi: 'Xét tổng thể, đây là tác phẩm [gợi nhiều suy ngẫm] và [rất đáng xem], miễn là bạn [yêu thích lối kể chuyện chậm rãi].',
        },
      ],
      pronunciation: [
        {
          sound: 'thought-provoking /ˈθɔːt prəˌvoʊ.kɪŋ/',
          ipa: '/ˈθɔːt prəˌvoʊ.kɪŋ/',
          tip: { vi: 'Thổi nhẹ âm /θ/ ở "thought", nhấn VOK ở "provoking".', en: 'Clear /θ/ in "thought", stress VOK in "provoking".' },
          example: 'thought-provoking · cinematography · ambiguity',
        },
      ],
      audioLines: [
        'If I had to recommend one thought-provoking film from recent years, it would be Past Lives.',
        'Rather than relying on dramatic plot twists, it is a deeply character-driven story about missed connections and identity.',
        'What elevates the film is its understated cinematography and a delicate musical score that builds quiet emotional tension.',
        'While viewers expecting fast pacing might find the middle act a bit slow, the restraint makes the final scene far more powerful.',
        'There is a bittersweet ambiguity to the ending that resonates long after the credits roll.',
        'All things considered, it is well worth watching if you enjoy nuanced storytelling.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú cách chuyển ý giữa các đoạn.', en: 'Listen twice and note the transition phrases between sections.' },
        { vi: 'Tự thu âm bài phê bình 90 giây về một bộ phim bạn tâm đắc.', en: 'Record a 90-second critique of a film you admire.' },
      ],
      voicePromptEn: 'All things considered, it is a thought-provoking film that is well worth watching, even if the pacing feels deliberate.',
      voicePromptVi: 'Xét tổng thể, đây là một bộ phim gợi nhiều suy ngẫm và rất đáng xem, dù nhịp phim khá chậm rãi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về phê bình điện ảnh!', en: 'Day 6: Rapid-fire film criticism Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week257-speed-drill',
      title: { vi: 'Phản xạ nhanh: Phê bình điện ảnh', en: 'Speed Drill: Film Criticism' },
      subtitle: { vi: 'Trả lời sắc nét trong 5–6 giây ở cấp độ B2', en: 'Respond articulately within 5–6 seconds' },
      goal: {
        vi: 'Phản xạ tức thì với các câu hỏi về nhịp phim, chuyển thể, diễn xuất và cái kết mở.',
        en: 'Respond swiftly to questions on pacing, adaptations, acting, and ambiguity.',
      },
      intro: {
        vi: 'Trong phần Speed Drill B2, hãy cố gắng ghép ít nhất một từ khóa chuyên môn (pacing, cinematography, cliché, creative license) vào mỗi câu trả lời.',
        en: 'In this B2 Speed Drill, aim to weave at least one technical term into every rapid response.',
      },
      vocab: [
        { en: 'slow-burn', ipa: '/ˈsloʊ.bɜːrn/', vi: 'chậm rãi nhưng càng về sau càng cuốn', example: 'I love a slow-burn mystery that rewards patient viewers.', exampleVi: 'Tôi thích dòng phim trinh thám chậm rãi nhưng càng xem càng cuốn.' },
      ],
      patterns: [
        {
          en: 'What makes a film [unforgettable] for me is [its understated subtext] rather than [flashy effects].',
          vi: 'Điều khiến một bộ phim [khó quên] với tôi là [hàm ý tinh tế] hơn là [kỹ xảo hào nhoáng].',
        },
      ],
      pronunciation: [
        {
          sound: 'cliché · score · subtext',
          ipa: '/kliːˈʃeɪ · skɔːr · ˈsʌb.tekst/',
          tip: { vi: 'Phát âm rõ âm cuối /t/ và /st/ trong "subtext".', en: 'Articulate the final /st/ cluster in "subtext".' },
          example: 'cliché · score · subtext',
        },
      ],
      audioLines: [
        'Why do you enjoy slow-burn dramas? Because understated acting and strong pacing pay off emotionally!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giới hạn thời gian.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'I prefer slow-burn, character-driven stories because their subtext lingers much longer than clichés.',
      voicePromptVi: 'Tôi thích những câu chuyện chậm rãi, tập trung vào nhân vật vì hàm ý của chúng đọng lại lâu hơn mô-típ sáo mòn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện sau buổi chiếu phim cùng bạn mê điện ảnh!', en: 'Day 7: Post-screening film debate role-play!' },
      speedDrill: [
        {
          id: 'w257-sd1',
          questionEn: 'What usually ruins a promising movie for you?',
          questionVi: 'Điều gì thường làm hỏng một bộ phim đầy hứa hẹn đối với bạn?',
          responseSeconds: 6,
          modelAnswerEn: 'Uneven pacing and an unnecessary subplot usually pull me right out of the story.',
          hintVi: 'Dùng "pacing" hoặc "subplot".',
        },
        {
          id: 'w257-sd2',
          questionEn: 'Do you mind when a film ends with ambiguity?',
          questionVi: 'Bạn có ngại khi phim kết thúc bằng sự mơ hồ (kết mở) không?',
          responseSeconds: 6,
          modelAnswerEn: 'Not at all—if the ambiguity feels earned, it makes the theme resonate even more.',
          hintVi: 'Dùng "ambiguity" và "resonate".',
        },
        {
          id: 'w257-sd3',
          questionEn: 'How important is the musical score in shaping a scene?',
          questionVi: 'Nhạc nền quan trọng thế nào trong việc định hình một cảnh phim?',
          responseSeconds: 6,
          modelAnswerEn: 'Crucial! A subtle score can build tension and make an ordinary moment deeply immersive.',
          hintVi: 'Dùng "score" và "immersive".',
        },
        {
          id: 'w257-sd4',
          questionEn: 'Should film adaptations stay strictly faithful to the book?',
          questionVi: 'Phim chuyển thể có nên bám sát tuyệt đối nguyên tác sách không?',
          responseSeconds: 6,
          modelAnswerEn: 'Not strictly—directors need creative license to streamline a story for a visual medium.',
          hintVi: 'Dùng "creative license" và "streamline".',
        },
        {
          id: 'w257-sd5',
          questionEn: 'What kind of acting impresses you most?',
          questionVi: 'Kiểu diễn xuất nào khiến bạn ấn tượng nhất?',
          responseSeconds: 5,
          modelAnswerEn: 'Understated performances that convey complex subtext through a single glance.',
          hintVi: 'Dùng "understated" và "subtext".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week257-roleplay',
      title: { vi: 'Nhập vai: Thảo luận sau buổi công chiếu phim', en: 'Role-Play: Post-Screening Film Debate' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn yêu điện ảnh Jordan', en: '8-turn post-screening chat with cinephile Jordan' },
      goal: {
        vi: 'Trao đổi sâu sắc về điểm mạnh, điểm yếu, quay phim và cái kết của một bộ phim vừa xem xong.',
        en: 'Exchange nuanced views on a film’s craft, pacing, adaptation choices, and ending.',
      },
      intro: {
        vi: 'Bạn và Jordan vừa bước ra khỏi rạp sau buổi chiếu một bộ phim chuyển thể đang gây sốt. Hãy chia sẻ nhận xét tinh tế và phản hồi lại quan điểm của Jordan nhé!',
        en: 'You and Jordan just walked out of a hyped literary adaptation. Share a balanced critique and respond to Jordan’s take.',
      },
      vocab: [
        { en: 'polarizing finale', ipa: '/ˈpoʊ.lə.raɪ.zɪŋ fɪˈnɑːl.i/', vi: 'cái kết gây tranh cãi', example: 'Everyone in the lobby was arguing about that polarizing finale.', exampleVi: 'Mọi người ở sảnh rạp đều tranh luận về cái kết gây tranh cãi đó.' },
      ],
      patterns: [
        {
          en: 'While I admired [the cinematography], I felt [the second act] could have been [streamlined].',
          vi: 'Dù rất ngưỡng mộ [kỹ thuật quay], mình thấy [hồi hai] lẽ ra nên được [tinh giản] hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'cinematography · ambiguity · streamline',
          ipa: '/ˌsɪn.ə.məˈtɑː.ɡrə.fi · ˌæm.bɪˈɡjuː.ə.t̬i · ˈstriːm.laɪn/',
          tip: { vi: 'Giữ nhịp nói tự nhiên, nhấn vào từ thể hiện quan điểm.', en: 'Keep a conversational rhythm and stress evaluative words.' },
          example: 'cinematography · ambiguity · streamline',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So, what is your honest verdict now that the credits have rolled?' },
        { speaker: 'B', text: 'Honestly, it is well worth watching for the cinematography alone, even though the pacing dipped in the middle.' },
        { speaker: 'A', text: 'I agree on the visuals, but did you think it did justice to the novel?' },
        { speaker: 'B', text: 'Mostly yes—they took some creative license to streamline the subplot, which actually worked well for the screen.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Jordan và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Jordan and self-rate.' },
      ],
      voicePromptEn: 'While the pacing dipped slightly in the middle, the understated acting and ambiguous ending made it thought-provoking.',
      voicePromptVi: 'Dù nhịp phim hơi chùng ở đoạn giữa, diễn xuất tiết chế và cái kết mở khiến bộ phim rất đáng suy ngẫm.',
      nextDayTeaser: { vi: 'Tuần 258: Kiến trúc & Bản sắc không gian (Architecture & Sense of Place)!', en: 'Week 258: Architecture & Sense of Place!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện ngoài sảnh rạp sau khi xem xong một bộ phim chuyển thể cùng Jordan.', en: 'Post-screening lobby discussion about a new film adaptation with Jordan.' },
        partnerName: 'Jordan',
        learnerRole: 'Bạn đồng hành mê điện ảnh (Fellow filmgoer)',
        lines: [
          { speaker: 'partner', en: 'Whew, that was intense! What is your first reaction now that we are out of the theater?', vi: 'Chà, căng thẳng thật! Phản ứng đầu tiên của bạn sau khi ra khỏi rạp là gì?' },
          { speaker: 'learner', en: 'Overall, I found it thought-provoking, though the pacing dragged a bit during the second act.', vi: 'Nhìn chung mình thấy phim gợi nhiều suy ngẫm, dù nhịp phim hơi lê thê ở hồi thứ hai.', hint: { vi: 'Dùng "thought-provoking" và nhận xét về "pacing".', en: 'Use "thought-provoking" and comment on "pacing".' } },
          { speaker: 'partner', en: 'Really? I barely noticed the pacing because the cinematography and score kept me completely hooked.', vi: 'Thật à? Mình hầu như không để ý nhịp phim vì góc quay và nhạc nền cuốn mình theo luôn.' },
          { speaker: 'learner', en: 'True—the cinematography was stunning, and that visual metaphor with the flooded house really resonated with me.', vi: 'Đúng thật—quay phim quá đẹp, và ẩn dụ thị giác ngôi nhà ngập nước thực sự chạm đến mình.', hint: { vi: 'Khen "cinematography" và nhắc đến "visual metaphor" hoặc "resonate".', en: 'Praise the cinematography and mention a visual metaphor.' } },
          { speaker: 'partner', en: 'Since you read the book, do you think the director’s creative license did justice to the original story?', vi: 'Vì bạn đã đọc sách rồi, bạn có thấy quyền sáng tạo của đạo diễn xứng tầm với nguyên tác không?' },
          { speaker: 'learner', en: 'I think so. Streamlining the minor subplots made sense for a two-hour medium, even if some clichés crept in.', vi: 'Mình nghĩ có. Việc tinh giản các tuyến phụ là hợp lý cho thời lượng hai tiếng, dù vẫn lọt vài mô-típ hơi cũ.', hint: { vi: 'Dùng "streamline", "medium" hoặc "creative license".', en: 'Use "streamline", "medium", or "creative license".' } },
          { speaker: 'partner', en: 'What about that final scene? People behind us were complaining about the ambiguity.', vi: 'Thế còn cảnh kết thì sao? Mấy người ngồi sau mình cứ phàn nàn về sự mơ hồ của nó.' },
          { speaker: 'learner', en: 'I can see why it feels polarizing, yet that ambiguity is precisely what makes it well worth discussing over coffee!', vi: 'Mình hiểu sao nó gây tranh cãi, nhưng chính sự đa nghĩa đó khiến phim rất đáng để ngồi cà phê bàn tiếp!', hint: { vi: 'Dùng "polarizing", "ambiguity" và "I can see why..., yet...".', en: 'Balance viewpoints using "polarizing" and "ambiguity".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w257-c1', label: { vi: 'Dùng thuật ngữ phê bình điện ảnh chính xác', en: 'Accurate film criticism vocabulary' }, description: { vi: 'Vận dụng tự nhiên "pacing", "cinematography", "ambiguity", "streamline".', en: 'Used technical film terms accurately in context.' }, maxPoints: 5 },
        { id: 'w257-c2', label: { vi: 'Đưa ra đánh giá cân bằng hai chiều', en: 'Balanced, nuanced evaluation' }, description: { vi: 'Biết kết hợp khen – góp ý bằng cấu trúc nhượng bộ "While..." hoặc "I can see why..., yet...".', en: 'Balanced praise and critique with B2 concession structures.' }, maxPoints: 5 },
        { id: 'w257-c3', label: { vi: 'Phát âm & ngữ điệu tự nhiên', en: 'Clear stress & expressive tone' }, description: { vi: 'Nhấn đúng trọng âm "cinematography", "ambiguity", "thought-provoking".', en: 'Accurate word stress and engaging conversational tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_258 = buildWeekLessons({
  weekNumber: 258,
  level: 'Level B1→B2',
  weekTitleVi: 'Kiến trúc & Bản sắc không gian',
  weekTitleEn: 'Architecture & Sense of Place',
  days: [
    {
      dayNumber: 1,
      slug: 'vernacular-architecture-sense-of-place',
      title: { vi: 'Kiến trúc bản địa & Hồn cốt nơi chốn', en: 'Vernacular Architecture & Sense of Place' },
      subtitle: { vi: 'vernacular, sense of place, facade, blend in, utilitarian', en: 'Describe how buildings reflect climate, history, and identity' },
      goal: {
        vi: 'Diễn đạt được mối liên hệ giữa kiến trúc, khí hậu địa phương và cảm giác bản sắc của một thành phố.',
        en: 'Explain how architecture reflects local climate, heritage, and a city’s sense of place.',
      },
      intro: {
        vi: 'Vì sao vừa bước xuống một con phố ở Hội An hay Lisbon, bạn đã cảm nhận được "hồn cốt" rất riêng? Tuần 258 giúp bạn gọi tên các yếu tố kiến trúc tạo nên bản sắc không gian (sense of place).',
        en: 'Why do certain streets immediately feel rooted in their culture? Week 258 gives you the B2 vocabulary to describe architecture and sense of place.',
      },
      vocab: [
        { en: 'sense of place', ipa: '/sens əv pleɪs/', vi: 'bản sắc không gian, cảm giác đặc trưng của một nơi', example: 'Narrow alleys and tiled roofs give the old quarter an unmistakable sense of place.', exampleVi: 'Những con hẻm nhỏ và mái ngói tạo cho khu phố cổ bản sắc không gian không thể nhầm lẫn.' },
        { en: 'vernacular architecture', ipa: '/vɚˈnæk.jə.lɚ ˈɑːr.kɪ.tek.tʃɚ/', vi: 'kiến trúc bản địa (dùng vật liệu và kỹ thuật địa phương)', example: 'Vernacular architecture is naturally adapted to local heat and monsoon rain.', exampleVi: 'Kiến trúc bản địa thích nghi tự nhiên với cái nóng và mưa gió địa phương.' },
        { en: 'facade', ipa: '/fəˈsɑːd/', vi: 'mặt tiền (của tòa nhà)', example: 'The colonial facade has been carefully restored without losing its patina.', exampleVi: 'Mặt tiền kiểu thuộc địa đã được phục dựng cẩn thận mà vẫn giữ nguyên nét cổ kính.' },
        { en: 'blend in with', ipa: '/blend ɪn wɪð/', vi: 'hòa hợp với (cảnh quan xung quanh)', example: 'Using local timber helped the visitor center blend in with the forest.', exampleVi: 'Việc dùng gỗ địa phương giúp trung tâm du khách hòa hợp với khu rừng.' },
        { en: 'utilitarian', ipa: '/juːˌtɪl.əˈter.i.ən/', vi: 'thiên về công năng, thực dụng hơn thẩm mỹ', example: 'Many postwar apartment blocks were strictly utilitarian rather than ornamental.', exampleVi: 'Nhiều khu tập thể thời hậu chiến thuần túy thực dụng hơn là trang trí.' },
      ],
      patterns: [
        {
          en: 'What gives [this neighborhood] its [sense of place] is [the way local materials adapt to the climate].',
          vi: 'Điều tạo nên [bản sắc không gian] cho [khu phố này] là [cách vật liệu địa phương thích ứng với khí hậu].',
        },
        {
          en: 'Rather than [clashing with its surroundings], the [new library] [blends in seamlessly].',
          vi: 'Thay vì [lạc quẻ với cảnh quan xung quanh], [thư viện mới] [hòa hợp một cách mượt mà].',
        },
      ],
      pronunciation: [
        {
          sound: 'facade /fəˈsɑːd/',
          ipa: '/fəˈsɑːd/',
          tip: { vi: 'Nhấn âm 2 SADE: fờ-SÁD (không đọc là pha-cết).', en: 'Stress SADE: fuh-SAHD (soft c = /s/).' },
          example: 'facade · vernacular · utilitarian',
        },
      ],
      audioLines: [
        'When we travel, architecture is often the first clue to a city’s history and climate.',
        'Vernacular architecture relies on local stone, bamboo, or clay to keep interiors cool without heavy air conditioning.',
        'Even a weathered facade tells a story about the craftsmen and families who lived there decades ago.',
        'By contrast, overly utilitarian glass towers can erase a neighborhood’s sense of place if every skyline looks identical.',
        'The best contemporary buildings respect local proportions so they blend in with historic streets.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách phát âm từ "facade" và "vernacular".', en: 'Listen to the 5 lines, noting "facade" and "vernacular".' },
        { vi: 'Mô tả kiến trúc một khu phố hoặc công trình bạn yêu thích trong 3 câu.', en: 'Describe a favorite neighborhood or building in 3 sentences.' },
      ],
      voicePromptEn: 'What gives this old quarter its sense of place is its vernacular architecture and weathered facades that blend in with the riverfront.',
      voicePromptVi: 'Điều tạo nên bản sắc cho khu phố cổ này là kiến trúc bản địa và những mặt tiền nhuốm màu thời gian hòa hợp với bờ sông.',
      nextDayTeaser: { vi: 'Ngày 2: Tranh luận về bảo tồn di sản hay đập bỏ xây mới!', en: 'Day 2: Preservation vs. modern redevelopment!' },
    },
    {
      dayNumber: 2,
      slug: 'historic-preservation-vs-redevelopment',
      title: { vi: 'Bảo tồn di sản hay Tái thiết hiện đại?', en: 'Historic Preservation vs. Redevelopment' },
      subtitle: { vi: 'gentrification, adaptive reuse, eyesore, heritage, preserve', en: 'Debate urban renewal and architectural heritage' },
      goal: {
        vi: 'Nghe hiểu cuộc tranh luận về việc cải tạo công trình cũ (adaptive reuse) và nguy cơ thương mại hóa khu phố lịch sử.',
        en: 'Understand debates around adaptive reuse, heritage preservation, and neighborhood change.',
      },
      intro: {
        vi: 'Khi một nhà máy cũ hay khu nhà cổ xuống cấp, thành phố nên giữ lại để cải tạo công năng (adaptive reuse) hay xây cao ốc mới? Hãy nghe góc nhìn của kiến trúc sư và cư dân địa phương.',
        en: 'Should cities demolish aging buildings for new housing or invest in adaptive reuse? Listen to two urbanists weigh the trade-offs.',
      },
      vocab: [
        { en: 'adaptive reuse', ipa: '/əˈdæp.tɪv riːˈjuːs/', vi: 'tái sử dụng thích ứng (biến công trình cũ sang công năng mới)', example: 'Turning the old textile warehouse into a community library is smart adaptive reuse.', exampleVi: 'Biến nhà kho dệt cũ thành thư viện cộng đồng là cách tái sử dụng thích ứng thông minh.' },
        { en: 'gentrification', ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən/', vi: 'sự chỉnh trang đô thị làm tăng giá nhà và đẩy cư dân cũ đi', example: 'Residents worry that luxury cafés will accelerate gentrification.', exampleVi: 'Cư dân lo ngại các quán cà phê sang trọng sẽ đẩy nhanh quá trình tăng giá và thay thế dân cư.' },
        { en: 'eyesore', ipa: '/ˈaɪ.sɔːr/', vi: 'công trình chướng mắt, phá vỡ mỹ quan', example: 'Locals called the unfinished concrete mall an eyesore.', exampleVi: 'Người dân gọi trung tâm thương mại bê tông dang dở đó là thứ phá vỡ mỹ quan.' },
        { en: 'soul-less', ipa: '/ˈsoʊl.ləs/', vi: 'vô hồn, thiếu sức sống', example: 'Replacing street markets with identical malls makes cities feel soulless.', exampleVi: 'Thay chợ truyền thống bằng các trung tâm thương mại giống hệt nhau khiến thành phố trở nên vô hồn.' },
        { en: 'character', ipa: '/ˈker.ək.tɚ/', vi: 'nét đặc trưng, cá tính (của không gian)', example: 'Preserving the wooden shutters kept the street’s original character.', exampleVi: 'Giữ lại những cánh cửa chớp gỗ giúp bảo toàn nét đặc trưng vốn có của con phố.' },
      ],
      patterns: [
        {
          en: 'On one hand, [adaptive reuse] preserves [the area’s character]; on the other, [renovation costs can be steep].',
          vi: 'Một mặt, [tái sử dụng thích ứng] giữ được [nét đặc trưng]; mặt khác, [chi phí cải tạo có thể rất cao].',
        },
        {
          en: 'Without careful planning, [redevelopment] risks triggering [gentrification].',
          vi: 'Nếu không quy hoạch kỹ, [việc tái thiết] có nguy cơ gây ra [tình trạng đẩy giá và mất cư dân bản địa].',
        },
      ],
      pronunciation: [
        {
          sound: 'gentrification /ˌdʒen.trə.fəˈkeɪ.ʃən/',
          ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn chính âm 5 KAY: jen-trờ-fờ-KAY-shờn.', en: 'Stress KAY: jen-truh-fuh-KAY-shuhn.' },
          example: 'gentrification · eyesore · adaptive reuse',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you hear the city plans to tear down the old riverfront rice mill and build a glass office block?' },
        { speaker: 'B', text: 'What a shame! That brick mill gives the whole district character. Why not invest in adaptive reuse instead?' },
        { speaker: 'A', text: 'Developers argue the building is an eyesore right now and too expensive to reinforce.' },
        { speaker: 'B', text: 'On one hand, structural repairs are costly; on the other, another soulless glass tower will erase our heritage and speed up gentrification.' },
        { speaker: 'A', text: 'True. If they converted it into studios and affordable cafés, locals could actually benefit too.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 3 câu.', en: 'Listen to the conversation and complete the 3-question quiz.' },
        { vi: 'Thử cân nhắc hai mặt của một dự án đô thị bằng "On one hand..., on the other...".', en: 'Weigh two sides of an urban project using "On one hand..., on the other...".' },
      ],
      voicePromptEn: 'On one hand, adaptive reuse preserves a district’s character; on the other, cities must guard against rapid gentrification.',
      voicePromptVi: 'Một mặt, tái sử dụng thích ứng giữ được nét đặc trưng khu phố; mặt khác, thành phố phải đề phòng tình trạng đẩy giá thay dân.',
      nextDayTeaser: { vi: 'Ngày 3: Không gian công cộng & Thiết kế vì con người!', en: 'Day 3: Public spaces & human-scale design!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin chính xác.', en: 'Listen and select the accurate answers.' },
        items: [
          {
            id: 'w258d2-q1',
            question: { vi: 'Nhà phát triển muốn làm gì với nhà máy gạo cũ bên sông?', en: 'What do developers plan to do with the old rice mill?' },
            options: ['Turn it into a public park', 'Tear it down for a glass office block', 'Restore it as a museum'],
            correctIndex: 1,
            explanation: { vi: 'Họ định phá bỏ để xây tòa nhà văn phòng bằng kính.', en: 'They plan to tear it down and build a glass office block.' },
          },
          {
            id: 'w258d2-q2',
            question: { vi: 'Lý do nhà phát triển đưa ra là gì?', en: 'What argument do developers make?' },
            options: ['It is an eyesore and costly to reinforce', 'Nobody knows where it is', 'It blocks the subway'],
            correctIndex: 0,
            explanation: { vi: 'Họ cho rằng nó đang mất mỹ quan và tốn kém để gia cố.', en: 'They argue it is currently an eyesore and too expensive to reinforce.' },
          },
          {
            id: 'w258d2-q3',
            question: { vi: 'Người A đề xuất giải pháp nào để cư dân địa phương cũng hưởng lợi?', en: 'What compromise does Speaker A suggest so locals benefit?' },
            options: ['Converting it into studios and affordable cafés', 'Building a private parking garage', 'Selling it to an international hotel chain'],
            correctIndex: 0,
            explanation: { vi: 'Chuyển đổi thành studio sáng tạo và quán cà phê giá phải chăng.', en: 'Converting it into studios and affordable cafés.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'human-scale-public-spaces',
      title: { vi: 'Không gian công cộng & Thiết kế vừa tầm người', en: 'Public Spaces & Human-Scale Design' },
      subtitle: { vi: 'human-scale, pedestrian-friendly, courtyard, third place, welcoming', en: 'Analyze why certain squares and streets invite community life' },
      goal: {
        vi: 'Giải thích được vì sao các quảng trường, sân trong và phố đi bộ lại thúc đẩy sự gắn kết cộng đồng.',
        en: 'Explain how human-scale design and third places foster community connection.',
      },
      intro: {
        vi: 'Có những quảng trường rộng thênh thang nhưng vắng tanh, lại có những góc sân nhỏ luôn rộn rã tiếng trò chuyện. Bí mật nằm ở "human scale" (tỷ lệ vừa tầm con người) và "third place" (chốn thứ ba ngoài nhà và chỗ làm).',
        en: 'Why do some plazas feel empty while others buzz with life? Today we explore human-scale design and the concept of the third place.',
      },
      vocab: [
        { en: 'human-scale', ipa: '/ˈhjuː.mən skeɪl/', vi: 'tỷ lệ vừa tầm con người (không quá đồ sộ, áp đảo)', example: 'Low-rise streets with shaded arcades feel comfortable and human-scale.', exampleVi: 'Những con phố thấp tầng có mái hiên râm mát mang lại cảm giác dễ chịu, vừa tầm người.' },
        { en: 'pedestrian-friendly', ipa: '/pəˈdes.tri.ən ˈfrend.li/', vi: 'thân thiện với người đi bộ', example: 'Closing the central square to cars made the whole town more pedestrian-friendly.', exampleVi: 'Cấm ô tô ở quảng trường trung tâm giúp cả thị trấn thân thiện với người đi bộ hơn.' },
        { en: 'third place', ipa: '/θɜːrd pleɪs/', vi: 'không gian thứ ba (nơi giao lưu ngoài nhà và công sở)', example: 'Neighborhood teahouses act as an essential third place for retirees and students.', exampleVi: 'Các quán trà khu phố đóng vai trò như không gian thứ ba thiết yếu cho người hưu trí và sinh viên.' },
        { en: 'courtyard', ipa: '/ˈkɔːrt.jɑːrd/', vi: 'sân trong (giữa các khối nhà)', example: 'A shaded courtyard invites neighbors to linger and chat.', exampleVi: 'Một khoảng sân trong râm mát mời gọi hàng xóm nán lại trò chuyện.' },
      ],
      patterns: [
        {
          en: 'When spaces are designed at a [human scale], people naturally [slow down and interact].',
          vi: 'Khi không gian được thiết kế ở [tỷ lệ vừa tầm người], mọi người tự nhiên [chậm lại và giao lưu].',
        },
        {
          en: 'A good [third place] doesn’t require [spending a fortune]; it simply offers [a welcoming atmosphere].',
          vi: 'Một [không gian thứ ba] tốt không đòi hỏi [chi tiêu tốn kém]; nó chỉ cần mang lại [bầu không khí cởi mở].',
        },
      ],
      pronunciation: [
        {
          sound: 'pedestrian /pəˈdes.tri.ən/',
          ipa: '/pəˈdes.tri.ən/',
          tip: { vi: 'Nhấn âm 2 DES: pờ-DÉS-tri-ờn.', en: 'Stress DES: puh-DES-tree-uhn.' },
          example: 'pedestrian-friendly · courtyard · human-scale',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I love how lively this courtyard is—kids playing, older folks reading, zero traffic noise.' },
        { speaker: 'B', text: 'That is the magic of human-scale design. Everything—from the benches to the tree canopy—feels inviting rather than intimidating.' },
        { speaker: 'A', text: 'It really functions like a neighborhood third place.' },
        { speaker: 'B', text: 'Exactly. Pedestrian-friendly pockets like this turn strangers into familiar faces.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen and complete the 2-question quiz.' },
        { vi: 'Kể tên một "third place" gần nhà bạn và lý do nó dễ chịu.', en: 'Name a third place near you and explain why it feels welcoming.' },
      ],
      voicePromptEn: 'Pedestrian-friendly courtyards designed at a human scale turn ordinary neighborhoods into welcoming third places.',
      voicePromptVi: 'Những khoảng sân thân thiện với người đi bộ được thiết kế vừa tầm người biến khu dân cư bình thường thành chốn giao lưu ấm áp.',
      nextDayTeaser: { vi: 'Ngày 4: Kiến trúc xanh & Vật liệu bền vững trong thế kỷ 21!', en: 'Day 4: Sustainable architecture & passive cooling!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w258d3-q1',
            question: { vi: 'Điều gì khiến khoảng sân trong (courtyard) trở nên dễ chịu theo người B?', en: 'What makes the courtyard feel inviting according to Speaker B?' },
            options: ['Benches and tree canopy at a human scale', 'Giant neon billboards', 'Wide highway lanes'],
            correctIndex: 0,
            explanation: { vi: 'Ghế ngồi và tán cây theo tỷ lệ vừa tầm người tạo cảm giác gần gũi.', en: 'Benches and tree canopy at a human scale feel inviting.' },
          },
          {
            id: 'w258d3-q2',
            question: { vi: 'Không gian đi bộ mang lại lợi ích xã hội gì?', en: 'What social benefit do pedestrian-friendly pockets bring?' },
            options: ['They increase traffic jams', 'They turn strangers into familiar faces', 'They make buildings taller'],
            correctIndex: 1,
            explanation: { vi: 'Chúng giúp người lạ dần trở thành những gương mặt quen thuộc.', en: 'They turn strangers into familiar faces.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'sustainable-climate-smart-design',
      title: { vi: 'Kiến trúc bền vững & Làm mát tự nhiên', en: 'Sustainable Design & Passive Cooling' },
      subtitle: { vi: 'passive cooling, natural ventilation, carbon footprint, biophilic, durable', en: 'Discuss eco-conscious building choices' },
      goal: {
        vi: 'Trình bày được các giải pháp kiến trúc thích ứng khí hậu như thông gió tự nhiên và thiết kế gắn kết thiên nhiên.',
        en: 'Explain climate-smart architectural strategies such as passive cooling and biophilic design.',
      },
      intro: {
        vi: 'Kiến trúc hiện đại đang quay lại học hỏi trí tuệ truyền thống: dùng hướng gió, giếng trời và cây xanh (biophilic design) để giảm tiêu thụ điện năng.',
        en: 'Modern architecture is relearning traditional wisdom—using airflow, shade, and greenery to cut energy use.',
      },
      vocab: [
        { en: 'passive cooling', ipa: '/ˈpæs.ɪv ˈkuː.lɪŋ/', vi: 'làm mát thụ động (nhờ bóng râm, thông gió, vật liệu)', example: 'Deep overhangs and cross-breezes provide passive cooling all summer.', exampleVi: 'Mái đua sâu và gió lùa đối lưu giúp làm mát tự nhiên suốt mùa hè.' },
        { en: 'natural ventilation', ipa: '/ˈnætʃ.ɚ.əl ˌven.t̬əlˈeɪ.ʃən/', vi: 'thông gió tự nhiên', example: 'High ceilings and louvered windows maximize natural ventilation.', exampleVi: 'Trần cao và cửa chớp giúp tối đa hóa thông gió tự nhiên.' },
        { en: 'biophilic', ipa: '/ˌbaɪ.oʊˈfɪl.ɪk/', vi: 'gắn kết con người với thiên nhiên (cây xanh, ánh sáng)', example: 'Biophilic office design has been shown to lower stress levels.', exampleVi: 'Thiết kế văn phòng gắn kết thiên nhiên đã được chứng minh giúp giảm căng thẳng.' },
        { en: 'carbon footprint', ipa: '/ˈkɑːr.bən ˈfʊt.prɪnt/', vi: 'dấu chân carbon (lượng khí thải)', example: 'Reusing existing foundations drastically cuts a project’s carbon footprint.', exampleVi: 'Tận dụng lại phần móng cũ giúp giảm đáng kể lượng khí thải của dự án.' },
      ],
      patterns: [
        {
          en: 'By incorporating [natural ventilation], architects can [reduce reliance on air conditioning].',
          vi: 'Bằng cách tích hợp [thông gió tự nhiên], kiến trúc sư có thể [giảm sự phụ thuộc vào điều hòa].',
        },
        {
          en: 'Rather than [sealed glass boxes], tropical cities need [shaded, biophilic buildings].',
          vi: 'Thay vì [những hộp kính kín bưng], các đô thị nhiệt đới cần [công trình có bóng râm và mảng xanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'ventilation /ˌven.t̬əlˈeɪ.ʃən/',
          ipa: '/ˌven.t̬əlˈeɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 LAY: ven-tờ-LAY-shờn.', en: 'Stress LAY: ven-tuh-LAY-shuhn.' },
          example: 'ventilation · biophilic · passive cooling',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your new studio feels surprisingly cool inside, and the air conditioning isn’t even on.' },
        { speaker: 'B', text: 'Thanks! The architect designed it around passive cooling—brick walls, deep eaves, and natural ventilation.' },
        { speaker: 'A', text: 'Plus all the indoor plants give it a really calming, biophilic vibe.' },
        { speaker: 'B', text: 'Right? Cutting our carbon footprint while feeling closer to nature is a win-win.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về giải pháp chống nóng tự nhiên cho nhà ở tại Việt Nam.', en: 'Say 2 sentences about passive cooling solutions suitable for Vietnam.' },
      ],
      voicePromptEn: 'By incorporating passive cooling and natural ventilation, tropical buildings can lower their carbon footprint without sacrificing comfort.',
      voicePromptVi: 'Bằng cách tích hợp làm mát thụ động và thông gió tự nhiên, các công trình nhiệt đới có thể giảm khí thải mà vẫn thoải mái.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút về một công trình hoặc khu phố truyền cảm hứng!', en: 'Day 5: 2-minute talk on an inspiring building or street!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng với nội dung bài nghe.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w258d4-q1',
            question: { vi: 'Studio mới giữ mát bằng cách nào dù không bật điều hòa?', en: 'How does the new studio stay cool without air conditioning?' },
            options: ['Underground ice pipes', 'Brick walls, deep eaves, and natural ventilation', 'Dark curtains all day'],
            correctIndex: 1,
            explanation: { vi: 'Nhờ tường gạch, mái đua sâu và thông gió tự nhiên.', en: 'Brick walls, deep eaves, and natural ventilation provide passive cooling.' },
          },
          {
            id: 'w258d4-q2',
            question: { vi: 'Cây xanh trong nhà tạo ra hiệu ứng gì?', en: 'What effect do the indoor plants create?' },
            options: ['A calming, biophilic vibe', 'Higher electricity bills', 'Less natural light'],
            correctIndex: 0,
            explanation: { vi: 'Tạo cảm giác thư thái, gắn kết thiên nhiên (biophilic vibe).', en: 'They create a calming, biophilic vibe.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week258-architecture-talk',
      title: { vi: 'Tổng hợp: Kể về một không gian giàu bản sắc', en: 'Synthesis: Describing an Inspiring Place' },
      subtitle: { vi: 'Kết hợp kiến trúc bản địa, tỷ lệ vừa tầm và ký ức cộng đồng', en: 'Weave vernacular detail, scale, and atmosphere into one talk' },
      goal: {
        vi: 'Trình bày mạch lạc 90–120 giây về một công trình hoặc khu phố bạn từng ghé thăm và lý do nó có "hồn".',
        en: 'Deliver a cohesive 90–120 second talk on why a building or district feels memorable.',
      },
      intro: {
        vi: 'Hãy kết hợp toàn bộ từ vựng Tuần 258 để miêu tả một không gian kiến trúc: vẻ ngoài (facade), sự hòa hợp với xung quanh (blend in), và cảm giác nó mang lại cho con người (human-scale / third place).',
        en: 'Combine Week 258 concepts to describe a place’s facade, how it blends in, and how people actually experience it.',
      },
      vocab: [
        { en: 'timeless', ipa: '/ˈtaɪm.ləs/', vi: 'vượt thời gian, không lỗi mốt', example: 'Stone courtyards have a timeless quality that trendy glass rarely matches.', exampleVi: 'Những khoảng sân lát đá mang vẻ đẹp vượt thời gian mà kính thời thượng khó sánh bằng.' },
        { en: 'harmonize with', ipa: '/ˈhɑːr.mə.naɪz wɪð/', vi: 'hài hòa với', example: 'The curved roof harmonizes with the surrounding hills.', exampleVi: 'Mái cong hài hòa với những ngọn đồi xung quanh.' },
      ],
      patterns: [
        {
          en: 'What makes [this place] feel [timeless] is how [its vernacular details] [harmonize with everyday life].',
          vi: 'Điều khiến [nơi này] mang vẻ [vượt thời gian] là cách [các chi tiết bản địa] [hài hòa với đời sống thường nhật].',
        },
      ],
      pronunciation: [
        {
          sound: 'harmonize /ˈhɑːr.mə.naɪz/',
          ipa: '/ˈhɑːr.mə.naɪz/',
          tip: { vi: 'Nhấn âm đầu HAR: HAR-mờ-naiz.', en: 'Stress HAR: HAR-muh-nize.' },
          example: 'harmonize · timeless · sense of place',
        },
      ],
      audioLines: [
        'One space that left a lasting impression on me is a converted library in a historic river town.',
        'Rather than demolishing the century-old warehouse, architects chose adaptive reuse, preserving its weathered brick facade.',
        'Inside, high timber ceilings and natural ventilation keep the reading room cool without feeling sterile.',
        'Out front, a shaded courtyard acts as a true third place where students and retirees mingle.',
        'Because it is built at a human scale, it harmonizes with the surrounding alleys instead of overpowering them.',
        'To me, that balance of heritage and daily usefulness is what gives a city a timeless sense of place.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý cách dùng từ nối tương phản ("Rather than...", "Because...").', en: 'Listen and notice contrast and cause connectors.' },
        { vi: 'Thu âm bài nói 90 giây về một công trình hoặc khu phố bạn ấn tượng.', en: 'Record a 90-second talk about a memorable building or street.' },
      ],
      voicePromptEn: 'Through adaptive reuse, the old warehouse kept its weathered facade while becoming a human-scale third place for the neighborhood.',
      voicePromptVi: 'Nhờ tái sử dụng thích ứng, nhà kho cũ vẫn giữ được mặt tiền cổ kính đồng thời trở thành không gian cộng đồng vừa tầm người.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về kiến trúc & không gian đô thị!', en: 'Day 6: Speed Drill on architecture & urban spaces!' },
    },
    {
      dayNumber: 6,
      slug: 'week258-speed-drill',
      title: { vi: 'Phản xạ nhanh: Kiến trúc & Đô thị', en: 'Speed Drill: Architecture & Place' },
      subtitle: { vi: 'Trả lời dứt khoát trong 5–6 giây', en: 'Sharp B2 responses in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh các câu hỏi về bảo tồn di sản, kiến trúc xanh và không gian công cộng.',
        en: 'Respond rapidly on preservation, sustainable design, and public spaces.',
      },
      intro: {
        vi: 'Trả lời ngắn gọn, trúng trọng tâm và ưu tiên dùng cụm danh từ B2 như "sense of place", "adaptive reuse", "human-scale".',
        en: 'Keep answers crisp and anchor each one with a B2 architectural phrase.',
      },
      vocab: [
        { en: 'cookie-cutter', ipa: '/ˈkʊk.i ˌkʌt̬.ɚ/', vi: 'đúc khuôn giống hệt nhau, thiếu bản sắc', example: 'Cookie-cutter suburbs often lack a distinct sense of place.', exampleVi: 'Những khu ngoại ô đúc khuôn giống hệt nhau thường thiếu bản sắc riêng.' },
      ],
      patterns: [
        {
          en: 'Instead of [cookie-cutter towers], cities should prioritize [adaptive reuse].',
          vi: 'Thay vì [những tòa tháp đúc khuôn], thành phố nên ưu tiên [tái sử dụng thích ứng].',
        },
      ],
      pronunciation: [
        {
          sound: 'facade · eyesore · courtyard',
          ipa: '/fəˈsɑːd · ˈaɪ.sɔːr · ˈkɔːrt.jɑːrd/',
          tip: { vi: 'Phát âm gọn "courtyard" (2 âm tiết: KÓRT-yard).', en: 'Keep "courtyard" two crisp syllables: KORT-yard.' },
          example: 'facade · eyesore · courtyard',
        },
      ],
      audioLines: [
        'Why do historic districts matter? Because they protect our sense of place from cookie-cutter development!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Instead of cookie-cutter malls, I prefer pedestrian-friendly streets with vernacular architecture.',
      voicePromptVi: 'Thay vì các trung tâm thương mại đúc khuôn, tôi thích những con phố đi bộ mang kiến trúc bản địa.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai góp ý tại buổi họp quy hoạch khu phố!', en: 'Day 7: Neighborhood planning meeting role-play!' },
      speedDrill: [
        {
          id: 'w258-sd1',
          questionEn: 'What gives a neighborhood a strong sense of place?',
          questionVi: 'Điều gì tạo nên bản sắc không gian rõ nét cho một khu phố?',
          responseSeconds: 6,
          modelAnswerEn: 'Vernacular architecture, local materials, and lively third places like corner cafés.',
          hintVi: 'Dùng "vernacular architecture" và "third places".',
        },
        {
          id: 'w258-sd2',
          questionEn: 'Why is adaptive reuse often better than demolishing old buildings?',
          questionVi: 'Vì sao tái sử dụng thích ứng thường tốt hơn phá bỏ nhà cũ?',
          responseSeconds: 6,
          modelAnswerEn: 'It preserves the street’s character while cutting the project’s carbon footprint.',
          hintVi: 'Dùng "character" và "carbon footprint".',
        },
        {
          id: 'w258-sd3',
          questionEn: 'What makes a public square welcoming rather than intimidating?',
          questionVi: 'Điều gì khiến một quảng trường trở nên gần gũi thay vì lạnh lẽo?',
          responseSeconds: 6,
          modelAnswerEn: 'Human-scale seating, shaded trees, and pedestrian-friendly paths.',
          hintVi: 'Dùng "human-scale" và "pedestrian-friendly".',
        },
        {
          id: 'w258-sd4',
          questionEn: 'How can tropical buildings stay cool sustainably?',
          questionVi: 'Các tòa nhà ở vùng nhiệt đới có thể giữ mát bền vững bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Through passive cooling strategies like deep overhangs and natural ventilation.',
          hintVi: 'Dùng "passive cooling" và "natural ventilation".',
        },
        {
          id: 'w258-sd5',
          questionEn: 'What is the danger of over-relying on cookie-cutter skyscrapers?',
          questionVi: 'Rủi ro của việc lạm dụng các tòa nhà chọc trời giống hệt nhau là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'They make cities feel soulless and erase local heritage.',
          hintVi: 'Dùng "soulless" hoặc "heritage".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week258-roleplay',
      title: { vi: 'Nhập vai: Buổi tham vấn cộng đồng về cải tạo khu phố', en: 'Role-Play: Neighborhood Redevelopment Forum' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng kiến trúc sư quy hoạch Elena', en: '8-turn forum discussion with urban planner Elena' },
      goal: {
        vi: 'Trình bày đề xuất bảo tồn, tái sử dụng thích ứng và thiết kế thân thiện người đi bộ một cách thuyết phục.',
        en: 'Advocate for adaptive reuse, passive cooling, and pedestrian-friendly design constructively.',
      },
      intro: {
        vi: 'Khu phố của bạn sắp cải tạo một xưởng in cũ bỏ hoang. Kiến trúc sư quy hoạch Elena đang lắng nghe ý kiến cư dân. Hãy đóng góp góc nhìn sắc sảo nhé!',
        en: 'Your neighborhood is deciding the fate of an abandoned print shop. Urban planner Elena is gathering resident feedback.',
      },
      vocab: [
        { en: 'stakeholder', ipa: '/ˈsteɪkˌhoʊl.dɚ/', vi: 'bên liên quan (cư dân, doanh nghiệp, chính quyền)', example: 'Local shopkeepers are key stakeholders in the street redesign.', exampleVi: 'Các chủ tiệm địa phương là bên liên quan quan trọng trong việc thiết kế lại con phố.' },
      ],
      patterns: [
        {
          en: 'Rather than [demolishing it], we would love to see [adaptive reuse] that [serves local residents].',
          vi: 'Thay vì [phá bỏ], chúng tôi rất mong thấy [tái sử dụng thích ứng] để [phục vụ cư dân địa phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'gentrification · adaptive reuse · facade',
          ipa: '/ˌdʒen.trə.fəˈkeɪ.ʃən · əˈdæp.tɪv riːˈjuːs · fəˈsɑːd/',
          tip: { vi: 'Giữ giọng hợp tác, nhấn vào giải pháp cụ thể.', en: 'Maintain a constructive tone and stress concrete proposals.' },
          example: 'gentrification · adaptive reuse · facade',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for joining tonight’s forum. What would you like to see happen to the old print shop?' },
        { speaker: 'B', text: 'Rather than tearing it down for a cookie-cutter block, I hope we can keep the brick facade through adaptive reuse.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Elena và tự đánh giá.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'If we combine adaptive reuse with a shaded courtyard, the building will keep its sense of place without speeding up gentrification.',
      voicePromptVi: 'Nếu kết hợp tái sử dụng thích ứng với khoảng sân râm mát, công trình sẽ giữ được bản sắc mà không đẩy nhanh gentrification.',
      nextDayTeaser: { vi: 'Tuần 259: Di sản ẩm thực & Văn hóa ăn uống (Culinary Heritage)!', en: 'Week 259: Culinary Heritage & Food Culture!' },
      rolePlay: {
        scenario: { vi: 'Đóng góp ý kiến trong buổi tham vấn cải tạo xưởng in cũ cùng kiến trúc sư quy hoạch Elena.', en: 'Community planning forum with urban planner Elena about an old print shop.' },
        partnerName: 'Elena',
        learnerRole: 'Cư dân địa phương (Local resident)',
        lines: [
          { speaker: 'partner', en: 'Welcome to the community forum! We are gathering resident ideas for the old print shop on Elm Street. What is your top priority?', vi: 'Chào mừng bạn đến buổi tham vấn cộng đồng! Chúng tôi đang thu thập ý kiến cư dân về xưởng in cũ trên phố Elm. Ưu tiên hàng đầu của bạn là gì?' },
          { speaker: 'learner', en: 'Thanks, Elena. My main hope is that we preserve the historic facade through adaptive reuse instead of building a soulless glass tower.', vi: 'Cảm ơn Elena. Mong muốn chính của tôi là giữ lại mặt tiền lịch sử qua tái sử dụng thích ứng thay vì xây tháp kính vô hồn.', hint: { vi: 'Dùng "facade", "adaptive reuse" và "soulless".', en: 'Use "facade", "adaptive reuse", and "soulless".' } },
          { speaker: 'partner', en: 'I hear that a lot! If we keep the structure, what kind of space would actually serve the neighborhood best?', vi: 'Tôi nghe nhiều người nói vậy! Nếu giữ nguyên kết cấu, loại không gian nào sẽ phục vụ khu phố tốt nhất?' },
          { speaker: 'learner', en: 'A human-scale community hub—maybe a small library and courtyard that works as a welcoming third place for all ages.', vi: 'Một trung tâm cộng đồng vừa tầm người—có thể là thư viện nhỏ và sân trong đóng vai trò không gian thứ ba cho mọi lứa tuổi.', hint: { vi: 'Dùng "human-scale", "courtyard" và "third place".', en: 'Suggest a "human-scale" space, "courtyard", or "third place".' } },
          { speaker: 'partner', en: 'Love that idea. One challenge is keeping cooling costs low during our hot summers without ruining the old windows.', vi: 'Ý tưởng hay quá. Một thách thức là giữ chi phí làm mát thấp vào mùa hè mà không phá hỏng cửa sổ cũ.' },
          { speaker: 'learner', en: 'Could we use passive cooling—like louvered shutters, natural ventilation, and biophilic greenery in the courtyard?', vi: 'Mình có thể dùng làm mát thụ động—như cửa chớp, thông gió tự nhiên và mảng xanh ở sân trong không?', hint: { vi: 'Đề xuất "passive cooling", "natural ventilation", "biophilic".', en: 'Propose "passive cooling", "natural ventilation", or "biophilic" features.' } },
          { speaker: 'partner', en: 'Smart thinking. Is there anything else residents are worried about with this redevelopment?', vi: 'Suy nghĩ rất sắc sảo. Cư dân còn lo ngại điều gì khác về dự án cải tạo này không?' },
          { speaker: 'learner', en: 'Yes—we want to avoid rapid gentrification, so keeping the street pedestrian-friendly and affordable for local vendors is essential.', vi: 'Có ạ—chúng tôi muốn tránh tình trạng đẩy giá nhanh, nên giữ con phố thân thiện người đi bộ và giá thuê hợp lý cho tiểu thương là rất cần thiết.', hint: { vi: 'Nhắc tới "gentrification" và "pedestrian-friendly".', en: 'Mention "gentrification" and "pedestrian-friendly".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w258-c1', label: { vi: 'Vận dụng từ vựng kiến trúc & đô thị B2', en: 'B2 architectural & urban vocabulary' }, description: { vi: 'Dùng chuẩn "adaptive reuse", "facade", "third place", "passive cooling", "gentrification".', en: 'Used target architectural and urban planning terms accurately.' }, maxPoints: 5 },
        { id: 'w258-c2', label: { vi: 'Lập luận xây dựng & có giải pháp cụ thể', en: 'Constructive, solution-oriented arguments' }, description: { vi: 'Đề xuất được phương án cân bằng giữa bảo tồn, công năng và cư dân.', en: 'Proposed practical compromises balancing heritage and community needs.' }, maxPoints: 5 },
        { id: 'w258-c3', label: { vi: 'Phát âm chuẩn & giọng điệu thuyết phục', en: 'Clear pronunciation & persuasive tone' }, description: { vi: 'Phát âm đúng "facade", "pedestrian", "gentrification".', en: 'Accurate stress and calm, persuasive delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_259 = buildWeekLessons({
  weekNumber: 259,
  level: 'Level B1→B2',
  weekTitleVi: 'Di sản ẩm thực & Văn hóa ăn uống',
  weekTitleEn: 'Culinary Heritage & Food Culture',
  days: [
    {
      dayNumber: 1,
      slug: 'food-as-cultural-memory',
      title: { vi: 'Ẩm thực như Ký ức Văn hóa', en: 'Food as Cultural Memory' },
      subtitle: { vi: 'culinary heritage, comfort food, passed down, staple, communal', en: 'Articulate the cultural stories behind everyday dishes' },
      goal: {
        vi: 'Diễn đạt được ý nghĩa văn hóa, gia đình và lịch sử ẩn sau một món ăn truyền thống ở trình độ B2.',
        en: 'Explain the cultural, familial, and historical significance behind traditional dishes.',
      },
      intro: {
        vi: 'Ẩm thực không chỉ để no bụng—mỗi bát phở hay mâm cơm gia đình đều gói ghém ký ức, khí hậu và lịch sử di cư. Tuần 259 giúp bạn nói về văn hóa ăn uống sâu sắc hơn hẳn mức "delicious" hay "spicy".',
        en: 'Food is never just fuel—every dish carries memory, geography, and history. Week 259 upgrades how you talk about culinary heritage beyond "delicious".',
      },
      vocab: [
        { en: 'culinary heritage', ipa: '/ˈkʌl.ə.ner.i ˈher.ɪ.t̬ɪdʒ/', vi: 'di sản ẩm thực', example: 'Street vendors play a vital role in preserving a city’s culinary heritage.', exampleVi: 'Những người bán hàng rong đóng vai trò thiết yếu trong việc gìn giữ di sản ẩm thực của thành phố.' },
        { en: 'passed down', ipa: '/pæst daʊn/', vi: 'được truyền lại qua các thế hệ', example: 'This broth recipe has been passed down through three generations.', exampleVi: 'Công thức nước dùng này đã được truyền qua ba thế hệ.' },
        { en: 'staple', ipa: '/ˈsteɪ.pəl/', vi: 'lương thực / món ăn chủ đạo hằng ngày', example: 'Rice and fermented fish sauce are indispensable staples in Vietnamese kitchens.', exampleVi: 'Gạo và nước mắm là những nguyên liệu chủ đạo không thể thiếu trong căn bếp Việt.' },
        { en: 'comfort food', ipa: '/ˈkʌm.fɚt fuːd/', vi: 'món ăn gợi cảm giác ấm áp, an ủi tinh thần', example: 'A steaming bowl of congee is my ultimate comfort food on rainy days.', exampleVi: 'Một bát cháo nóng hổi là món ăn xoa dịu tinh thần tuyệt vời nhất của tôi vào ngày mưa.' },
        { en: 'communal', ipa: '/kəˈmjuː.nəl/', vi: 'mang tính cộng đồng, quây quần chia sẻ', example: 'Sharing hotpot around one table reflects a deeply communal dining culture.', exampleVi: 'Cùng ăn lẩu quanh một bàn phản ánh văn hóa ẩm thực gắn kết cộng đồng sâu sắc.' },
      ],
      patterns: [
        {
          en: 'More than just [a quick meal], [this dish] represents [a link to our culinary heritage].',
          vi: 'Hơn cả một [bữa ăn nhanh], [món ăn này] đại diện cho [sợi dây kết nối với di sản ẩm thực].',
        },
        {
          en: 'The way [meals are served communally] reflects [how strongly the culture values togetherness].',
          vi: 'Cách [bữa ăn được dọn lên để chia sẻ] phản ánh [nền văn hóa coi trọng sự sum vầy đến nhường nào].',
        },
      ],
      pronunciation: [
        {
          sound: 'culinary /ˈkʌl.ə.ner.i/',
          ipa: '/ˈkʌl.ə.ner.i/',
          tip: { vi: 'Nhấn âm đầu CUL: KẮ-lờ-ne-ri (âm /ʌ/, không đọc là kiu-li).', en: 'Stress CUL with /ʌ/: KUL-uh-ner-ee.' },
          example: 'culinary · communal · heritage',
        },
      ],
      audioLines: [
        'Every region’s culinary heritage tells a story of geography, trade, and resourcefulness.',
        'Simple staples like rice, herbs, and fermented sauces become extraordinary through techniques passed down over centuries.',
        'For many people living abroad, cooking comfort food is the fastest way to reconnect with home.',
        'Equally important is the ritual of eating—whether that means formal courses or a lively communal meal.',
        'In that sense, preserving traditional recipes is really about preserving identity.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách phát âm "culinary" và "communal".', en: 'Listen to the 5 lines, noting "culinary" and "communal".' },
        { vi: 'Nói 3 câu về một món ăn gắn với ký ức gia đình bạn.', en: 'Speak 3 sentences about a dish tied to your family memories.' },
      ],
      voicePromptEn: 'More than just comfort food, this recipe passed down from my grandmother connects me to our culinary heritage.',
      voicePromptVi: 'Hơn cả một món ăn xoa dịu tinh thần, công thức được bà truyền lại này kết nối tôi với di sản ẩm thực của gia đình.',
      nextDayTeaser: { vi: 'Ngày 2: Tranh luận về tính nguyên bản (authenticity) và ẩm thực kết hợp (fusion)!', en: 'Day 2: Authenticity vs. fusion cuisine!' },
    },
    {
      dayNumber: 2,
      slug: 'authenticity-vs-fusion-cuisine',
      title: { vi: 'Tính nguyên bản hay Ẩm thực kết hợp (Fusion)?', en: 'Authenticity vs. Fusion Cuisine' },
      subtitle: { vi: 'authentic, fusion, purist, evolve, water down', en: 'Debate tradition and innovation in modern cooking' },
      goal: {
        vi: 'Nghe hiểu hai quan điểm về việc giữ nguyên bản món truyền thống so với sáng tạo món fusion.',
        en: 'Follow a debate on culinary authenticity versus creative fusion.',
      },
      intro: {
        vi: 'Khi một đầu bếp biến tấu bánh mì hoặc phở theo phong cách hiện đại, đó là sự sáng tạo đáng khen hay làm mất chất (water down)? Hôm nay bạn sẽ nghe hai người bạn trao đổi về ranh giới giữa nguyên bản và biến tấu.',
        en: 'When chefs reinvent classic dishes, is it exciting evolution or watering down tradition? Listen to two food lovers debate the line.',
      },
      vocab: [
        { en: 'authentic', ipa: '/ɔːˈθen.tɪk/', vi: 'đích thực, đúng chuẩn nguyên bản', example: 'Travelers often hunt for authentic neighborhood eateries away from tourist traps.', exampleVi: 'Du khách thường săn tìm quán ăn địa phương đích thực tránh xa khu du lịch.' },
        { en: 'fusion', ipa: '/ˈfjuː.ʒən/', vi: 'sự kết hợp (giữa hai nền ẩm thực)', example: 'Korean-Mexican fusion tacos became a huge hit in Los Angeles.', exampleVi: 'Món taco kết hợp Hàn - Mexico từng gây sốt tại Los Angeles.' },
        { en: 'purist', ipa: '/ˈpjʊr.ɪst/', vi: 'người theo chủ nghĩa thuần túy, giữ nguyên gốc', example: 'Culinary purists insist you should never put pineapple on pizza.', exampleVi: 'Những người theo chủ nghĩa thuần túy khăng khăng không bao giờ nên cho dứa lên pizza.' },
        { en: 'water down', ipa: '/ˈwɑː.t̬ɚ daʊn/', vi: 'làm nhạt nhòa, giảm bớt bản sắc gốc', example: 'Some restaurants water down spices to suit tourists’ palates.', exampleVi: 'Một số nhà hàng gia giảm gia vị cho nhạt bớt để chiều khẩu vị khách du lịch.' },
        { en: 'evolve', ipa: '/ɪˈvɑːlv/', vi: 'tiến hóa, phát triển theo thời gian', example: 'Like language, food traditions naturally evolve as ingredients travel.', exampleVi: 'Cũng như ngôn ngữ, truyền thống ẩm thực tự nhiên biến đổi khi nguyên liệu dịch chuyển.' },
      ],
      patterns: [
        {
          en: 'I appreciate [innovation], as long as it doesn’t [water down the core flavors].',
          vi: 'Tôi trân trọng [sự sáng tạo], miễn là nó không [làm nhạt nhòa hương vị cốt lõi].',
        },
        {
          en: 'Even what we call ["authentic" today] actually [evolved from earlier cultural exchanges].',
          vi: 'Ngay cả thứ hôm nay ta gọi là ["nguyên bản"] thực chất cũng [phát triển từ giao thoa văn hóa xưa kia].',
        },
      ],
      pronunciation: [
        {
          sound: 'authentic /ɔːˈθen.tɪk/',
          ipa: '/ɔːˈθen.tɪk/',
          tip: { vi: 'Nhấn âm 2 THEN với âm /θ/: o-THÉN-tik.', en: 'Stress THEN with /θ/: aw-THEN-tik.' },
          example: 'authentic · fusion · purist',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you try that new fusion spot downtown? They serve pho-inspired risotto.' },
        { speaker: 'B', text: 'I saw the menu, and honestly, the purist in me was a little skeptical.' },
        { speaker: 'A', text: 'I thought I would hate it too, but the chef clearly respected the spices—nothing felt watered down.' },
        { speaker: 'B', text: 'Fair enough. I guess I don’t mind fusion as long as chefs credit the roots rather than claiming they invented it.' },
        { speaker: 'A', text: 'Exactly! After all, even "authentic" dishes evolved over time through trade and migration.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 3 câu hỏi quiz.', en: 'Listen to the conversation and complete the 3-question quiz.' },
        { vi: 'Nêu quan điểm cá nhân về món fusion bằng "as long as...".', en: 'Share your stance on fusion food using "as long as...".' },
      ],
      voicePromptEn: 'I welcome creative fusion as long as chefs respect the roots and do not water down the core flavors.',
      voicePromptVi: 'Tôi ủng hộ sự kết hợp sáng tạo miễn là đầu bếp tôn trọng cội nguồn và không làm nhạt nhòa hương vị cốt lõi.',
      nextDayTeaser: { vi: 'Ngày 3: Nghệ thuật miêu tả hương vị & kết cấu món ăn như nhà phê bình!', en: 'Day 3: Describing flavor & texture like a food critic!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung trao đổi.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w259d2-q1',
            question: { vi: 'Phản ứng ban đầu của người B về món risotto vị phở là gì?', en: 'How did Speaker B initially react to pho-inspired risotto?' },
            options: ['Excited to order two bowls', 'A little skeptical as a purist', 'Angry at the price'],
            correctIndex: 1,
            explanation: { vi: 'Người B tự nhận mình hơi hoài nghi theo kiểu người thích nguyên bản.', en: 'Speaker B said the purist in them was a little skeptical.' },
          },
          {
            id: 'w259d2-q2',
            question: { vi: 'Điều gì khiến người A hài lòng về món ăn đó?', en: 'What impressed Speaker A about the dish?' },
            options: ['The chef respected the spices without watering them down', 'It was extremely cheap', 'It came with free dessert'],
            correctIndex: 0,
            explanation: { vi: 'Đầu bếp tôn trọng gia vị gốc, không làm nhạt nhòa hương vị.', en: 'The chef respected the spices and nothing felt watered down.' },
          },
          {
            id: 'w259d2-q3',
            question: { vi: 'Điều kiện để người B chấp nhận ẩm thực fusion là gì?', en: 'On what condition does Speaker B accept fusion cuisine?' },
            options: ['Chefs must credit the cultural roots', 'Only if it is served cold', 'Only in five-star hotels'],
            correctIndex: 0,
            explanation: { vi: 'Đầu bếp cần ghi nhận cội nguồn văn hóa của món ăn.', en: 'As long as chefs credit the roots.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sensory-food-vocabulary',
      title: { vi: 'Miêu tả hương vị & Kết cấu món ăn tinh tế', en: 'Sensory Language: Flavor & Texture' },
      subtitle: { vi: 'savory, aromatic, crispy, tender, palate, balance', en: 'Describe dishes vividly beyond "good" or "tasty"' },
      goal: {
        vi: 'Miêu tả sống động hương thơm, độ giòn/mềm và sự cân bằng vị giác của một món ăn.',
        en: 'Describe aroma, texture, and flavor balance vividly at B2 level.',
      },
      intro: {
        vi: 'Thay vì chỉ nói "It tastes really good", người nói tiếng Anh B2 biết kết hợp vị (savory, tangy) với mùi thơm (aromatic) và kết cấu (crispy, tender) để người nghe hình dung ngay món ăn.',
        en: 'Instead of just saying "it tastes good," B2 speakers pair taste, aroma, and texture so listeners can almost taste the dish.',
      },
      vocab: [
        { en: 'aromatic', ipa: '/ˌer.əˈmæt̬.ɪk/', vi: 'thơm nồng, dậy mùi thảo mộc/gia vị', example: 'The broth is deeply aromatic with charred ginger and star anise.', exampleVi: 'Nước dùng dậy mùi thơm nồng của gừng nướng và hoa hồi.' },
        { en: 'savory', ipa: '/ˈseɪ.vɚ.i/', vi: 'đậm đà vị mặn/umami (không ngọt)', example: 'I prefer a savory breakfast over sweet pastries.', exampleVi: 'Tôi thích bữa sáng đậm đà vị mặn hơn là bánh ngọt.' },
        { en: 'tender', ipa: '/ˈten.dɚ/', vi: 'mềm mọng, dễ tan', example: 'Slow-braising makes the beef wonderfully tender.', exampleVi: 'Kho chậm giúp thịt bò mềm tan tuyệt vời.' },
        { en: 'palate', ipa: '/ˈpæl.ət/', vi: 'vị giác, khẩu vị', example: 'Fresh herbs cleanse the palate between rich bites.', exampleVi: 'Rau thơm tươi giúp làm thanh vị giác giữa những miếng ăn đậm vị.' },
        { en: 'tangy', ipa: '/ˈtæŋ.i/', vi: 'chua thanh, kích thích vị giác', example: 'A squeeze of lime adds a tangy brightness to the dipping sauce.', exampleVi: 'Vắt thêm chút chanh tạo vị chua thanh tươi mới cho nước chấm.' },
      ],
      patterns: [
        {
          en: 'The dish strikes a great balance between [savory richness] and [tangy freshness].',
          vi: 'Món ăn đạt được sự cân bằng tuyệt vời giữa [độ đậm đà] và [vị chua thanh tươi mát].',
        },
        {
          en: 'You get [a crispy exterior] paired with [a tender, aromatic filling].',
          vi: 'Bạn sẽ cảm nhận [lớp vỏ giòn rụm] kết hợp cùng [phần nhân mềm thơm].',
        },
      ],
      pronunciation: [
        {
          sound: 'savory /ˈseɪ.vɚ.i/',
          ipa: '/ˈseɪ.vɚ.i/',
          tip: { vi: 'Nhấn âm đầu SAY: SAY-vờ-ri.', en: 'Stress SAY: SAY-vuh-ree.' },
          example: 'savory · aromatic · palate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How is the caramelized pork belly? Worth ordering?' },
        { speaker: 'B', text: 'Definitely. It is slow-cooked until it is melt-in-your-mouth tender, with a deeply savory glaze.' },
        { speaker: 'A', text: 'Isn’t it a bit heavy on its own?' },
        { speaker: 'B', text: 'Not with the pickled vegetables—they add a tangy crunch that balances the richness on your palate.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Miêu tả món ăn Việt Nam bạn thích nhất bằng ít nhất 2 tính từ giác quan.', en: 'Describe your favorite Vietnamese dish using at least two sensory adjectives.' },
      ],
      voicePromptEn: 'The dish strikes a wonderful balance between a crispy exterior, tender meat, and a tangy, aromatic herb garnish.',
      voicePromptVi: 'Món ăn cân bằng tuyệt vời giữa lớp vỏ giòn, phần thịt mềm và rau thơm dậy mùi chua thanh.',
      nextDayTeaser: { vi: 'Ngày 4: Văn hóa ăn uống đường phố & Nghi thức bàn ăn!', en: 'Day 4: Street food culture & dining etiquette!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo mô tả món ăn.', en: 'Choose the accurate description.' },
        items: [
          {
            id: 'w259d3-q1',
            question: { vi: 'Kết cấu của món thịt kho được miêu tả thế nào?', en: 'How is the texture of the pork belly described?' },
            options: ['Dry and chewy', 'Melt-in-your-mouth tender', 'Crunchy throughout'],
            correctIndex: 1,
            explanation: { vi: 'Thịt được ninh chậm đến mức mềm tan trong miệng.', en: 'It is slow-cooked until melt-in-your-mouth tender.' },
          },
          {
            id: 'w259d3-q2',
            question: { vi: 'Món đồ chua ăn kèm có tác dụng gì?', en: 'What role do the pickled vegetables play?' },
            options: ['They add a tangy crunch to balance the richness', 'They make the dish spicier', 'They are just for decoration'],
            correctIndex: 0,
            explanation: { vi: 'Đồ chua thêm độ giòn và vị chua thanh cân bằng độ ngậy.', en: 'They add a tangy crunch that balances the richness.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'street-food-sustainability-ethics',
      title: { vi: 'Ẩm thực đường phố & Lựa chọn bền vững', en: 'Street Food Culture & Ethical Eating' },
      subtitle: { vi: 'sourced locally, seasonal, food waste, street vendor, livelihood', en: 'Discuss the social and environmental side of food' },
      goal: {
        vi: 'Thảo luận được giá trị xã hội của hàng quán đường phố và xu hướng ăn uống theo mùa, giảm lãng phí.',
        en: 'Discuss the livelihood of street vendors alongside seasonal, low-waste eating habits.',
      },
      intro: {
        vi: 'Ngày nay nói về ẩm thực không chỉ là ngon hay dở, mà còn là nguồn gốc nguyên liệu (locally sourced), ăn theo mùa (seasonal) và sự bền vững cho người bán hàng rong.',
        en: 'Modern food conversations also cover where ingredients come from, seasonal eating, and supporting local street vendors.',
      },
      vocab: [
        { en: 'locally sourced', ipa: '/ˈloʊ.kəl.i sɔːrst/', vi: 'có nguồn gốc địa phương', example: 'Locally sourced produce arrives fresher and cuts transport emissions.', exampleVi: 'Nông sản địa phương tươi hơn và giảm khí thải vận chuyển.' },
        { en: 'seasonal', ipa: '/ˈsiː.zən.əl/', vi: 'theo mùa', example: 'Cooking with seasonal ingredients ensures better flavor at a lower cost.', exampleVi: 'Nấu bằng nguyên liệu theo mùa vừa ngon hơn vừa tiết kiệm chi phí.' },
        { en: 'livelihood', ipa: '/ˈlaɪv.li.hʊd/', vi: 'kế sinh nhai', example: 'Night markets sustain the livelihoods of hundreds of small families.', exampleVi: 'Chợ đêm nuôi sống kế sinh nhai của hàng trăm gia đình nhỏ.' },
        { en: 'food waste', ipa: '/fuːd weɪst/', vi: 'lãng phí thực phẩm', example: 'Ordering smaller shared plates helps cut down on food waste.', exampleVi: 'Gọi đĩa nhỏ để chia sẻ giúp giảm lãng phí thực phẩm.' },
      ],
      patterns: [
        {
          en: 'Supporting [street vendors] isn’t just about [convenience]; it protects [local livelihoods].',
          vi: 'Ủng hộ [hàng quán đường phố] không chỉ vì [sự tiện lợi]; nó còn bảo vệ [kế sinh nhai địa phương].',
        },
        {
          en: 'Eating [seasonal, locally sourced food] is one practical way to [reduce food waste and emissions].',
          vi: 'Ăn [thực phẩm địa phương theo mùa] là cách thiết thực để [giảm lãng phí và khí thải].',
        },
      ],
      pronunciation: [
        {
          sound: 'livelihood /ˈlaɪv.li.hʊd/',
          ipa: '/ˈlaɪv.li.hʊd/',
          tip: { vi: 'Nhấn âm đầu LIVE (/laɪv/): LAIV-li-hút.', en: 'Stress LIVE (/laɪv/): LIVE-lee-hood.' },
          example: 'livelihood · seasonal · locally sourced',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I love how every morning market here changes with the harvest.' },
        { speaker: 'B', text: 'Yes! Eating seasonal, locally sourced produce is second nature here, long before it became a trendy slogan.' },
        { speaker: 'A', text: 'And buying from street vendors directly supports family livelihoods instead of giant chains.' },
        { speaker: 'B', text: 'True—plus cooking fresh in small batches means far less food waste.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về lợi ích của chợ truyền thống hoặc ăn theo mùa.', en: 'Say 2 sentences about traditional markets or seasonal eating.' },
      ],
      voicePromptEn: 'Buying seasonal, locally sourced ingredients from street vendors supports family livelihoods and reduces food waste.',
      voicePromptVi: 'Mua nguyên liệu địa phương theo mùa từ người bán hàng rong giúp hỗ trợ sinh kế gia đình và giảm lãng phí thực phẩm.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút giới thiệu một di sản ẩm thực!', en: 'Day 5: 2-minute talk presenting a culinary tradition!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w259d4-q1',
            question: { vi: 'Người B nhận xét gì về việc ăn theo mùa ở đây?', en: 'What does Speaker B note about seasonal eating here?' },
            options: ['It was second nature long before becoming a trend', 'It is too expensive for locals', 'Only tourists do it'],
            correctIndex: 0,
            explanation: { vi: 'Ăn theo mùa vốn là thói quen tự nhiên từ lâu trước khi thành trào lưu.', en: 'It was second nature long before it became a trendy slogan.' },
          },
          {
            id: 'w259d4-q2',
            question: { vi: 'Vì sao hàng quán đường phố lại ít lãng phí thực phẩm?', en: 'Why do street vendors often create less food waste?' },
            options: ['They cook fresh in small batches', 'They freeze everything for months', 'They only sell bottled drinks'],
            correctIndex: 0,
            explanation: { vi: 'Họ nấu tươi theo từng mẻ nhỏ.', en: 'They cook fresh in small batches.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week259-culinary-talk',
      title: { vi: 'Tổng hợp: Kể chuyện về một Di sản Ẩm thực', en: 'Synthesis: Presenting a Culinary Tradition' },
      subtitle: { vi: 'Kết nối hương vị, ký ức gia đình và giá trị cộng đồng', en: 'Connect flavor, family memory, and community culture' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây giới thiệu một món ăn hoặc tập quán ăn uống đặc trưng cho du khách quốc tế.',
        en: 'Deliver a 90–120 second talk introducing a signature dish or food custom to international visitors.',
      },
      intro: {
        vi: 'Hãy tưởng tượng bạn đang giới thiệu ẩm thực quê hương trên một podcast du lịch: đi từ nguồn gốc & nguyên liệu → hương vị & kết cấu → ý nghĩa gắn kết con người.',
        en: 'Imagine introducing your home cuisine on a travel podcast: move from roots and ingredients to sensory details and communal meaning.',
      },
      vocab: [
        { en: 'signature dish', ipa: '/ˈsɪɡ.nə.tʃɚ dɪʃ/', vi: 'món ăn trứ danh, đặc trưng nhất', example: 'Every province takes pride in its own signature dish.', exampleVi: 'Mỗi tỉnh thành đều tự hào về món ăn đặc trưng riêng của mình.' },
      ],
      patterns: [
        {
          en: 'To truly understand [Vietnamese food culture], you have to experience [a communal meal] rather than [ordering takeout alone].',
          vi: 'Để thực sự hiểu [văn hóa ẩm thực Việt], bạn phải trải nghiệm [bữa cơm quây quần] thay vì [gọi đồ ăn một mình].',
        },
      ],
      pronunciation: [
        {
          sound: 'signature /ˈsɪɡ.nə.tʃɚ/',
          ipa: '/ˈsɪɡ.nə.tʃɚ/',
          tip: { vi: 'Nhấn âm đầu SIG: SÍG-nờ-chờr.', en: 'Stress SIG: SIG-nuh-chuhr.' },
          example: 'signature dish · culinary heritage · aromatic',
        },
      ],
      audioLines: [
        'If you want to understand Vietnamese culinary heritage, start with a simple communal family meal rather than a fancy tasting menu.',
        'At the center of the table, you will find steamed rice—our everyday staple—surrounded by shared plates.',
        'There is usually a savory braised dish, tender and deeply aromatic, balanced by a tangy soup and fresh herbs.',
        'Many of these recipes have been passed down informally, adjusted by intuition and seasonal ingredients from the morning market.',
        'More than just comfort food, sharing dishes from the same table reflects how deeply our culture values togetherness.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý cách chuyển từ miêu tả vị giác sang ý nghĩa văn hóa.', en: 'Listen and note the shift from sensory detail to cultural meaning.' },
        { vi: 'Thu âm bài nói 90 giây giới thiệu một món ăn đặc trưng của vùng bạn.', en: 'Record a 90-second talk introducing a signature dish from your region.' },
      ],
      voicePromptEn: 'To understand our culinary heritage, try a communal meal where savory dishes, aromatic herbs, and tangy sauces balance on the palate.',
      voicePromptVi: 'Để hiểu di sản ẩm thực của chúng tôi, hãy thử một bữa ăn quây quần nơi món mặn đậm đà, rau thơm và nước chấm chua thanh hòa quyện.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về ẩm thực & văn hóa ăn uống!', en: 'Day 6: Speed Drill on food culture!' },
    },
    {
      dayNumber: 6,
      slug: 'week259-speed-drill',
      title: { vi: 'Phản xạ nhanh: Ẩm thực & Di sản', en: 'Speed Drill: Food & Heritage' },
      subtitle: { vi: 'Trả lời mượt mà trong 5–6 giây', en: 'Vivid B2 answers in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh các câu hỏi về món ăn truyền thống, ẩm thực fusion và thói quen ăn uống bền vững.',
        en: 'Respond swiftly on comfort food, fusion cuisine, sensory descriptions, and sustainability.',
      },
      intro: {
        vi: 'Bật đồng hồ! Hãy trả lời tự nhiên và chèn ít nhất một từ vựng giác quan hoặc văn hóa vào mỗi câu.',
        en: 'Beat the clock with vivid sensory or cultural vocabulary in every reply.',
      },
      vocab: [
        { en: 'richness', ipa: '/ˈrɪtʃ.nəs/', vi: 'độ béo ngậy, đậm vị', example: 'Fresh herbs cut through the richness of grilled pork.', exampleVi: 'Rau thơm giúp giảm bớt độ ngậy của thịt nướng.' },
      ],
      patterns: [
        {
          en: 'What makes it my [comfort food] is [the aromatic broth] and [memories of home].',
          vi: 'Điều khiến nó trở thành [món ăn an ủi] của tôi là [nước dùng thơm nồng] và [ký ức gia đình].',
        },
      ],
      pronunciation: [
        {
          sound: 'savory · tangy · aromatic',
          ipa: '/ˈseɪ.vɚ.i · ˈtæŋ.i · ˌer.əˈmæt̬.ɪk/',
          tip: { vi: 'Nhấn âm 3 MAT ở "aromatic".', en: 'Stress MAT in "aromatic".' },
          example: 'savory · tangy · aromatic',
        },
      ],
      audioLines: [
        'What is your favorite comfort food? A steaming bowl of aromatic noodle soup passed down in my family!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'A steaming bowl of aromatic soup is my comfort food because it balances savory depth with tangy herbs.',
      voicePromptVi: 'Một bát súp thơm nồng là món ăn xoa dịu tinh thần của tôi vì nó cân bằng vị đậm đà với rau thơm chua thanh.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai dẫn tour ẩm thực đường phố cho khách quốc tế!', en: 'Day 7: Street food tour guide role-play!' },
      speedDrill: [
        {
          id: 'w259-sd1',
          questionEn: 'What is your ultimate comfort food and why?',
          questionVi: 'Món ăn xoa dịu tinh thần số một của bạn là gì và tại sao?',
          responseSeconds: 6,
          modelAnswerEn: 'A hot bowl of noodle soup—it is deeply aromatic and reminds me of rainy evenings at home.',
          hintVi: 'Dùng "aromatic" hoặc "comfort food".',
        },
        {
          id: 'w259-sd2',
          questionEn: 'How do you feel about fusion cuisine?',
          questionVi: 'Bạn nghĩ sao về ẩm thực kết hợp (fusion)?',
          responseSeconds: 6,
          modelAnswerEn: 'I enjoy it as long as chefs respect the culinary roots and do not water down the spices.',
          hintVi: 'Dùng "as long as" và "water down".',
        },
        {
          id: 'w259-sd3',
          questionEn: 'How would you describe your favorite savory dish?',
          questionVi: 'Bạn sẽ miêu tả món mặn yêu thích của mình thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'It pairs tender meat with a crispy crust and a tangy dipping sauce that wakes up your palate.',
          hintVi: 'Dùng "tender", "tangy", "palate".',
        },
        {
          id: 'w259-sd4',
          questionEn: 'Why are street vendors important to a city’s culture?',
          questionVi: 'Vì sao hàng quán đường phố lại quan trọng với văn hóa đô thị?',
          responseSeconds: 6,
          modelAnswerEn: 'They keep culinary heritage alive and sustain local livelihoods with affordable, fresh food.',
          hintVi: 'Dùng "culinary heritage" và "livelihoods".',
        },
        {
          id: 'w259-sd5',
          questionEn: 'What is one simple way to eat more sustainably?',
          questionVi: 'Một cách đơn giản để ăn uống bền vững hơn là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Choosing seasonal, locally sourced ingredients and ordering only what we can finish to cut food waste.',
          hintVi: 'Dùng "seasonal", "locally sourced", "food waste".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week259-roleplay',
      title: { vi: 'Nhập vai: Dẫn bạn quốc tế đi tour ẩm thực', en: 'Role-Play: Hosting a Local Food Walk' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng du khách tò mò Sam', en: '8-turn street food tour with curious visitor Sam' },
      goal: {
        vi: 'Giới thiệu sinh động món ăn địa phương, cách thưởng thức, câu chuyện văn hóa và giải đáp thắc mắc về gia vị.',
        en: 'Introduce local dishes, flavor balance, and cultural dining customs naturally.',
      },
      intro: {
        vi: 'Bạn đang dẫn người bạn quốc tế Sam đi khám phá khu chợ đêm ẩm thực. Hãy giúp Sam hiểu hương vị và câu chuyện văn hóa phía sau từng món nhé!',
        en: 'You are taking your international friend Sam on an evening food walk. Help Sam appreciate both the flavors and the heritage.',
      },
      vocab: [
        { en: 'acquire a taste for', ipa: '/əˈkwaɪr ə teɪst fɔːr/', vi: 'dần quen và thích hương vị lạ', example: 'It took me a few tries to acquire a taste for fermented shrimp paste.', exampleVi: 'Tôi mất vài lần thử mới dần thích được hương vị mắm tôm.' },
      ],
      patterns: [
        {
          en: 'The secret is [balancing the savory richness] with [a tangy squeeze of lime and fresh herbs].',
          vi: 'Bí quyết nằm ở việc [cân bằng độ đậm đà] bằng [chút chanh chua thanh và rau thơm tươi].',
        },
      ],
      pronunciation: [
        {
          sound: 'culinary · authentic · aromatic',
          ipa: '/ˈkʌl.ə.ner.i · ɔːˈθen.tɪk · ˌer.əˈmæt̬.ɪk/',
          tip: { vi: 'Giữ giọng hào hứng, thân thiện như một người chủ nhà mến khách.', en: 'Keep an enthusiastic, welcoming host tone.' },
          example: 'culinary · authentic · aromatic',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Everything smells incredible! Where should we start?' },
        { speaker: 'B', text: 'Let us try this stall—their signature dish has been passed down in the same family for forty years.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Sam và tự chấm điểm.', en: 'Complete the 8-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'This family recipe has been passed down for decades—the tender meat and tangy herbs strike a wonderful balance on your palate.',
      voicePromptVi: 'Công thức gia truyền này đã được truyền qua nhiều thập kỷ—thịt mềm và rau thơm chua thanh tạo sự cân bằng tuyệt vời trên vị giác.',
      nextDayTeaser: { vi: 'Tuần 260: Du lịch chậm & Hòa nhập văn hóa (Slow Travel)!', en: 'Week 260: Slow Travel & Cultural Immersion!' },
      rolePlay: {
        scenario: { vi: 'Dẫn người bạn quốc tế Sam đi thưởng thức ẩm thực đường phố buổi tối.', en: 'Hosting an evening street food walk for international visitor Sam.' },
        partnerName: 'Sam',
        learnerRole: 'Người dẫn tour bản địa (Local host)',
        lines: [
          { speaker: 'partner', en: 'This night market is buzzing! What makes street food here so special compared to sit-down restaurants?', vi: 'Chợ đêm này nhộn nhịp quá! Điều gì khiến ẩm thực đường phố ở đây đặc biệt hơn nhà hàng ngồi bàn vậy?' },
          { speaker: 'learner', en: 'For us, street vendors are the heart of our culinary heritage—they cook fresh in small batches and sustain local livelihoods.', vi: 'Với tụi mình, hàng quán đường phố là trái tim của di sản ẩm thực—họ nấu tươi từng mẻ nhỏ và nuôi sống nhiều gia đình địa phương.', hint: { vi: 'Dùng "culinary heritage" và "livelihoods".', en: 'Mention "culinary heritage" and "livelihoods".' } },
          { speaker: 'partner', en: 'I love that. What is that aromatic dish sizzling over there?', vi: 'Mình thích điều đó. Món thơm nức đang xèo xèo đằng kia là món gì thế?' },
          { speaker: 'learner', en: 'That is a local signature dish—tender grilled pork served with crispy rolls, fresh herbs, and a tangy, savory dipping sauce.', vi: 'Đó là món đặc sản địa phương—thịt nướng mềm ăn kèm chả giò giòn, rau thơm tươi và nước chấm chua ngọt đậm đà.', hint: { vi: 'Kết hợp "signature dish", "tender", "tangy", "savory".', en: 'Describe it using "tender", "tangy", and "savory".' } },
          { speaker: 'partner', en: 'Ooh, how should I eat it so it doesn’t feel too heavy?', vi: 'Ồ, mình nên ăn thế nào để không bị ngấy nhỉ?' },
          { speaker: 'learner', en: 'Wrap it with plenty of herbs and pickled veggies—they cleanse your palate and balance the richness.', vi: 'Hãy cuốn cùng thật nhiều rau thơm và đồ chua—chúng giúp thanh vị giác và cân bằng độ béo ngậy đấy.', hint: { vi: 'Dùng "palate" và "balance the richness".', en: 'Explain how herbs cleanse the "palate".' } },
          { speaker: 'partner', en: 'Delicious! Do locals usually eat this alone, or is it more of a group thing?', vi: 'Ngon tuyệt! Người địa phương thường ăn món này một mình hay đi nhóm?' },
          { speaker: 'learner', en: 'Definitely communal! Sharing plates around low stools is our favorite comfort food ritual—nothing is watered down here.', vi: 'Chắc chắn là ăn chung rồi! Chia sẻ món ăn quanh những chiếc ghế thấp là thói quen gắn kết yêu thích của tụi mình—không hề bị làm nhạt vị đâu.', hint: { vi: 'Dùng "communal", "comfort food" hoặc "watered down".', en: 'Highlight the "communal" ritual and "authentic" flavor.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w259-c1', label: { vi: 'Miêu tả hương vị & kết cấu sinh động', en: 'Vivid sensory & flavor description' }, description: { vi: 'Dùng chính xác "aromatic", "tender", "tangy", "savory", "palate".', en: 'Used sensory vocabulary accurately to describe dishes.' }, maxPoints: 5 },
        { id: 'w259-c2', label: { vi: 'Giải thích được chiều sâu văn hóa ẩm thực', en: 'Explained cultural & social context' }, description: { vi: 'Kết nối món ăn với "culinary heritage", "communal" và "livelihoods".', en: 'Connected food to heritage, communal dining, and local livelihoods.' }, maxPoints: 5 },
        { id: 'w259-c3', label: { vi: 'Phát âm rõ & ngữ điệu nhiệt tình', en: 'Clear stress & warm host tone' }, description: { vi: 'Nhấn đúng "culinary", "authentic", "signature".', en: 'Accurate word stress and engaging delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_260 = buildWeekLessons({
  weekNumber: 260,
  level: 'Level B1→B2',
  weekTitleVi: 'Du lịch chậm & Hòa nhập văn hóa',
  weekTitleEn: 'Slow Travel & Cultural Immersion',
  days: [
    {
      dayNumber: 1,
      slug: 'slow-travel-beyond-checklist',
      title: { vi: 'Du lịch chậm: Vượt khỏi danh sách check-in', en: 'Slow Travel: Beyond the Bucket List' },
      subtitle: { vi: 'slow travel, cultural immersion, off the beaten path, linger, rush through', en: 'Contrast rushed sightseeing with meaningful travel' },
      goal: {
        vi: 'Trình bày được triết lý du lịch chậm và lợi ích của việc ở lại một nơi đủ lâu để cảm nhận đời sống bản địa.',
        en: 'Articulate the philosophy of slow travel versus rushing through a tourist checklist.',
      },
      intro: {
        vi: 'Chạy sô 5 thành phố trong 4 ngày chỉ để chụp ảnh check-in thường khiến ta kiệt sức. Tuần 260 khám phá "slow travel" — nghệ thuật đi chậm lại để thực sự hòa nhập văn hóa (cultural immersion).',
        en: 'Rushing through five cities in four days leaves little room for real connection. Week 260 explores slow travel and genuine cultural immersion.',
      },
      vocab: [
        { en: 'slow travel', ipa: '/sloʊ ˈtræv.əl/', vi: 'du lịch chậm (ở lâu hơn, trải nghiệm sâu hơn)', example: 'Slow travel prioritizes depth over the number of stamps in your passport.', exampleVi: 'Du lịch chậm ưu tiên chiều sâu trải nghiệm hơn số lượng dấu mộc trong hộ chiếu.' },
        { en: 'cultural immersion', ipa: '/ˈkʌl.tʃɚ.əl ɪˈmɜːr.ʒən/', vi: 'sự hòa nhập sâu vào văn hóa địa phương', example: 'Staying with a host family offered genuine cultural immersion.', exampleVi: 'Ở cùng gia đình bản xứ mang lại sự hòa nhập văn hóa chân thực.' },
        { en: 'off the beaten path', ipa: '/ɔːf ðə ˈbiː.tən pæθ/', vi: 'nơi ít khách du lịch biết đến, tách khỏi lối mòn', example: 'Our favorite café was tucked away in a lane well off the beaten path.', exampleVi: 'Quán cà phê yêu thích của chúng tôi nằm khuất trong một con hẻm ít khách du lịch.' },
        { en: 'rush through', ipa: '/rʌʃ θruː/', vi: 'đi vội vàng, lướt qua cho xong', example: 'I hate rushing through museums just to check them off a list.', exampleVi: 'Tôi ghét việc chạy vội qua các bảo tàng chỉ để gạch tên cho xong danh sách.' },
        { en: 'linger', ipa: '/ˈlɪŋ.ɡɚ/', vi: 'nán lại, thư thả tận hưởng', example: 'Slow mornings allow you to linger over coffee and watch the street wake up.', exampleVi: 'Những buổi sáng thảnh thơi cho phép bạn nán lại bên ly cà phê và ngắm phố phường thức giấc.' },
      ],
      patterns: [
        {
          en: 'Rather than [rushing through a packed itinerary], I prefer to [linger in one neighborhood].',
          vi: 'Thay vì [chạy vội theo lịch trình dày đặc], tôi thích [nán lại một khu phố] hơn.',
        },
        {
          en: 'Venturing [off the beaten path] often leads to [the most memorable cultural encounters].',
          vi: 'Bước ra khỏi [lối mòn du lịch] thường dẫn tới [những cuộc gặp gỡ văn hóa đáng nhớ nhất].',
        },
      ],
      pronunciation: [
        {
          sound: 'immersion /ɪˈmɜːr.ʒən/',
          ipa: '/ɪˈmɜːr.ʒən/',
          tip: { vi: 'Nhấn âm 2 MER với âm /ʒ/ êm: i-MỚR-zhờn.', en: 'Stress MER with voiced /ʒ/: ih-MUR-zhuhn.' },
          example: 'immersion · linger · off the beaten path',
        },
      ],
      audioLines: [
        'For years, my vacations felt like a race—rushing through landmarks just to check boxes on a bucket list.',
        'Eventually, I discovered slow travel: spending a full week in one town instead of hopping between capitals.',
        'When you linger in a neighborhood, you start recognizing the baker, learning a few local greetings, and noticing daily rhythms.',
        'Stepping off the beaten path invites real cultural immersion rather than curated tourist performances.',
        'You come home rested, with stories about people rather than just photos of monuments.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý âm /ʒ/ trong "immersion" và cách nhấn "linger".', en: 'Listen to the 5 lines, noting /ʒ/ in "immersion" and "linger".' },
        { vi: 'Kể lại một chuyến đi bạn thích chậm rãi hay tiếc vì đã đi quá vội.', en: 'Record 3 sentences about a trip you took slowly or wished you hadn’t rushed.' },
      ],
      voicePromptEn: 'Rather than rushing through a packed itinerary, I prefer slow travel so I can linger off the beaten path.',
      voicePromptVi: 'Thay vì chạy vội theo lịch trình dày đặc, tôi thích du lịch chậm để nán lại những nơi ít khách du lịch.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thảo luận về tác động của du lịch đại trà (overtourism)!', en: 'Day 2: Overtourism & responsible travel choices!' },
    },
    {
      dayNumber: 2,
      slug: 'overtourism-responsible-travel',
      title: { vi: 'Du lịch quá tải & Trách nhiệm của du khách', en: 'Overtourism & Responsible Travel' },
      subtitle: { vi: 'overtourism, strain, off-season, respectful, ethical', en: 'Discuss how travel affects local communities' },
      goal: {
        vi: 'Nghe hiểu các hệ lụy của du lịch quá tải và đề xuất cách du lịch có trách nhiệm.',
        en: 'Understand the impacts of overtourism and propose responsible travel habits.',
      },
      intro: {
        vi: 'Khi hàng triệu du khách đổ về cùng một điểm đến vào mùa cao điểm, hạ tầng địa phương bị quá tải (strain). Hôm nay bạn sẽ nghe hai người bạn bàn cách đi du lịch văn minh hơn.',
        en: 'When millions of visitors crowd the same hotspots, local infrastructure feels the strain. Listen to two travelers discuss practical ways to travel responsibly.',
      },
      vocab: [
        { en: 'overtourism', ipa: '/ˌoʊ.vɚˈtʊr.ɪ.zəm/', vi: 'tình trạng quá tải du lịch', example: 'Overtourism has pushed housing prices out of reach for local residents.', exampleVi: 'Tình trạng quá tải du lịch đã đẩy giá nhà vượt khỏi tầm với của cư dân địa phương.' },
        { en: 'strain', ipa: '/streɪn/', vi: 'áp lực đè nặng lên (hạ tầng, môi trường)', example: 'Peak-summer crowds put an enormous strain on water supplies.', exampleVi: 'Lượng khách đông mùa cao điểm gây áp lực khổng lồ lên nguồn nước.' },
        { en: 'off-season', ipa: '/ˈɔːf ˌsiː.zən/', vi: 'mùa thấp điểm', example: 'Visiting during the off-season means shorter lines and calmer streets.', exampleVi: 'Đi vào mùa thấp điểm giúp ít phải xếp hàng và phố xá yên bình hơn.' },
        { en: 'mindful', ipa: '/ˈmaɪnd.fəl/', vi: 'có ý thức, để tâm tới tác động của mình', example: 'Being a mindful traveler starts with researching local customs before you arrive.', exampleVi: 'Trở thành du khách có ý thức bắt đầu từ việc tìm hiểu phong tục địa phương trước khi đến.' },
      ],
      patterns: [
        {
          en: 'Traveling in the [off-season] eases the [strain on local communities] while giving you [a calmer experience].',
          vi: 'Đi du lịch vào [mùa thấp điểm] giúp giảm [áp lực lên cộng đồng địa phương] và mang lại cho bạn [trải nghiệm thư thái hơn].',
        },
        {
          en: 'We should be [mindful of] how [our spending habits] affect [small local businesses].',
          vi: 'Chúng ta nên [có ý thức về] cách [thói quen chi tiêu] ảnh hưởng tới [các hộ kinh doanh nhỏ địa phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'overtourism /ˌoʊ.vɚˈtʊr.ɪ.zəm/',
          ipa: '/ˌoʊ.vɚˈtʊr.ɪ.zəm/',
          tip: { vi: 'Nhấn chính âm TOUR: ôu-vờr-TUA-ri-zờm.', en: 'Stress TOUR: oh-vur-TOOR-ih-zuhm.' },
          example: 'overtourism · off-season · mindful',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you seen the news about Venice charging day-trippers an entry fee?' },
        { speaker: 'B', text: 'I have, and honestly, I get it. Overtourism puts such a strain on historic neighborhoods.' },
        { speaker: 'A', text: 'What can ordinary travelers actually do besides avoiding famous cities altogether?' },
        { speaker: 'B', text: 'First, visit during the off-season or stay in smaller nearby towns. Second, be mindful—book locally owned guesthouses and respect quiet residential hours.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Nêu 2 thói quen của một "mindful traveler".', en: 'State 2 habits of a mindful traveler.' },
      ],
      voicePromptEn: 'Visiting during the off-season eases the strain of overtourism and gives you a far more mindful, relaxed experience.',
      voicePromptVi: 'Đi du lịch vào mùa thấp điểm giúp giảm áp lực quá tải và mang lại trải nghiệm thư thái, có ý thức hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 3: Vượt qua rào cản ngôn ngữ & Sốc văn hóa tích cực!', en: 'Day 3: Navigating language barriers & cultural etiquette!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác theo bài nghe.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w260d2-q1',
            question: { vi: 'Vì sao người B hiểu được quyết định thu phí khách tham quan trong ngày?', en: 'Why does Speaker B understand charging day-trippers a fee?' },
            options: ['Overtourism puts a strain on historic neighborhoods', 'Hotels want higher profits', 'The city wants fewer buses only'],
            correctIndex: 0,
            explanation: { vi: 'Quá tải du lịch gây áp lực nặng nề lên các khu phố lịch sử.', en: 'Overtourism puts a strain on historic neighborhoods.' },
          },
          {
            id: 'w260d2-q2',
            question: { vi: 'Người B gợi ý du khách thông thường nên làm gì?', en: 'What does Speaker B suggest ordinary travelers do?' },
            options: ['Visit only in peak summer', 'Travel in the off-season and book locally owned stays', 'Never leave the airport'],
            correctIndex: 1,
            explanation: { vi: 'Đi mùa thấp điểm và chọn nhà nghỉ do người dân địa phương sở hữu.', en: 'Visit in the off-season and book locally owned guesthouses.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cultural-etiquette-misunderstandings',
      title: { vi: 'Ứng xử văn hóa & Vượt qua hiểu lầm', en: 'Cultural Etiquette & Bridging Gaps' },
      subtitle: { vi: 'faux pas, etiquette, open-minded, adapt, courtesy', en: 'Handle cultural differences with curiosity and grace' },
      goal: {
        vi: 'Kể lại và xử lý khéo léo những tình huống khác biệt văn hóa hoặc lỡ lời (faux pas) khi đi nước ngoài.',
        en: 'Navigate cultural etiquette and recover gracefully from minor social faux pas.',
      },
      intro: {
        vi: 'Đi du lịch sâu không tránh khỏi những lúc bỡ ngỡ: tiền tip, cách chào hỏi hay quy tắc vào đền chùa. Điều quan trọng là giữ tâm thế cởi mở (open-minded) và sửa sai lịch sự.',
        en: 'Deep travel brings moments of awkwardness—tipping customs, greetings, or temple dress codes. Staying open-minded and courteous makes all the difference.',
      },
      vocab: [
        { en: 'etiquette', ipa: '/ˈet̬.ɪ.kət/', vi: 'phép lịch sự, quy tắc ứng xử', example: 'Learning basic dining etiquette shows respect for your hosts.', exampleVi: 'Tìm hiểu phép lịch sự cơ bản trên bàn ăn thể hiện sự tôn trọng chủ nhà.' },
        { en: 'faux pas', ipa: '/ˌfoʊ ˈpɑː/', vi: 'sự lỡ lời, hành động vô ý thiếu tế nhị', example: 'I made a minor faux pas by forgetting to remove my shoes at the doorway.', exampleVi: 'Tôi lỡ phạm một lỗi nhỏ vì quên cởi giày ở cửa vào.' },
        { en: 'open-minded', ipa: '/ˌoʊ.pənˈmaɪn.dɪd/', vi: 'cởi mở, sẵn sàng đón nhận cái mới', example: 'Staying open-minded helps you laugh off small travel hiccups.', exampleVi: 'Giữ tâm thế cởi mở giúp bạn dễ dàng bỏ qua những trục trặc nhỏ khi đi xa.' },
        { en: 'courtesy', ipa: '/ˈkɜːr.tə.si/', vi: 'sự nhã nhặn, lịch thiệp', example: 'A simple "thank you" in the local language goes a long way as a courtesy.', exampleVi: 'Một lời cảm ơn đơn giản bằng tiếng bản địa luôn là cử chỉ lịch thiệp đáng quý.' },
      ],
      patterns: [
        {
          en: 'I accidentally committed a [cultural faux pas] when I [forgot to...], so I [apologized warmly].',
          vi: 'Tôi vô tình phạm phải [một lỗi ứng xử] khi [quên...], nên tôi đã [xin lỗi chân thành].',
        },
        {
          en: 'Approaching unfamiliar customs with [curiosity rather than judgment] makes [every trip richer].',
          vi: 'Tiếp cận phong tục lạ bằng [sự tò mò thay vì phán xét] khiến [mỗi chuyến đi thêm phong phú].',
        },
      ],
      pronunciation: [
        {
          sound: 'faux pas /ˌfoʊ ˈpɑː/',
          ipa: '/ˌfoʊ ˈpɑː/',
          tip: { vi: 'Từ gốc Pháp, không đọc âm /x/ hay /s/: FÔU-PA.', en: 'French loanword—silent x and s: foh-PAH.' },
          example: 'faux pas · etiquette · courtesy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you ever made an awkward cultural faux pas while traveling?' },
        { speaker: 'B', text: 'Oh, definitely! In Japan, I once tried to leave a cash tip on the table, and the waiter chased me down the block to return it.' },
        { speaker: 'A', text: 'Haha, good thing you stayed open-minded about it!' },
        { speaker: 'B', text: 'Yeah, I apologized and learned quickly. Ever since, I always check local tipping etiquette beforehand as a basic courtesy.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Tập phát âm chuẩn "faux pas" và "etiquette".', en: 'Practice pronouncing "faux pas" and "etiquette".' },
      ],
      voicePromptEn: 'Approaching local etiquette with an open-minded attitude turns even an awkward faux pas into a warm cultural lesson.',
      voicePromptVi: 'Tiếp cận quy tắc ứng xử địa phương với thái độ cởi mở biến cả sự lỡ lời ngại ngùng thành một bài học văn hóa ấm áp.',
      nextDayTeaser: { vi: 'Ngày 4: Kết nối với người bản địa & Du lịch một mình!', en: 'Day 4: Connecting with locals & solo travel reflections!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo câu chuyện của người B.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w260d3-q1',
            question: { vi: 'Người B đã vô tình làm gì ở Nhật Bản?', en: 'What faux pas did Speaker B make in Japan?' },
            options: ['Tried to leave a cash tip on the table', 'Wore shoes inside a temple', 'Refused to pay the bill'],
            correctIndex: 0,
            explanation: { vi: 'Người B định để lại tiền tip trên bàn ăn và nhân viên chạy theo trả lại.', en: 'Speaker B tried to leave a cash tip, and the waiter chased them to return it.' },
          },
          {
            id: 'w260d3-q2',
            question: { vi: 'Sau sự cố đó, người B rút ra thói quen gì?', en: 'What habit did Speaker B adopt afterward?' },
            options: ['Checking local tipping etiquette beforehand', 'Only eating at fast food chains', 'Paying only with coins'],
            correctIndex: 0,
            explanation: { vi: 'Luôn kiểm tra trước quy tắc tiền tip địa phương.', en: 'Checking local tipping etiquette beforehand as a courtesy.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'solo-travel-serendipity',
      title: { vi: 'Du lịch một mình & Những cuộc gặp tình cờ', en: 'Solo Travel & Serendipity' },
      subtitle: { vi: 'serendipity, out of your comfort zone, self-reliant, strike up a conversation', en: 'Reflect on independence and unexpected connections on the road' },
      goal: {
        vi: 'Chia sẻ được trải nghiệm bước ra khỏi vùng an toàn, tự lập và bắt chuyện tự nhiên khi đi du lịch một mình.',
        en: 'Reflect on stepping out of your comfort zone and sparking spontaneous conversations while traveling solo.',
      },
      intro: {
        vi: 'Đi du lịch một mình có thể hơi đáng sợ ban đầu, nhưng chính lúc không có lịch trình cứng nhắc, bạn mới dễ gặp những cơ duyên bất ngờ (serendipity).',
        en: 'Solo travel can feel daunting at first, yet without a rigid group schedule, you leave room for serendipity.',
      },
      vocab: [
        { en: 'serendipity', ipa: '/ˌser.ənˈdɪp.ə.t̬i/', vi: 'sự tình cờ may mắn, cơ duyên bất ngờ', example: 'Finding that tiny jazz bar was pure serendipity.', exampleVi: 'Tìm thấy quán nhạc jazz nhỏ xíu đó hoàn toàn là một cơ duyên bất ngờ.' },
        { en: 'self-reliant', ipa: '/ˌself.rɪˈlaɪ.ənt/', vi: 'tự lập, tự xoay xở được', example: 'Navigating train delays alone made me far more self-reliant.', exampleVi: 'Tự xoay xở khi tàu bị trễ giúp tôi tự lập hơn nhiều.' },
        { en: 'strike up a conversation', ipa: '/straɪk ʌp ə ˌkɑːn.vɚˈseɪ.ʃən/', vi: 'bắt chuyện tự nhiên với ai đó', example: 'Sitting at the counter makes it easy to strike up a conversation with locals.', exampleVi: 'Ngồi ở quầy bar giúp bạn dễ dàng bắt chuyện với người địa phương.' },
        { en: 'comfort zone', ipa: '/ˈkʌm.fɚt zoʊn/', vi: 'vùng an toàn', example: 'Solo travel gently pushes you out of your comfort zone.', exampleVi: 'Du lịch một mình nhẹ nhàng đẩy bạn bước ra khỏi vùng an toàn.' },
      ],
      patterns: [
        {
          en: 'Stepping [out of my comfort zone] taught me to be [more self-reliant] and [open to serendipity].',
          vi: 'Bước [ra khỏi vùng an toàn] dạy tôi trở nên [tự lập hơn] và [cởi mở với những cơ duyên bất ngờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'serendipity /ˌser.ənˈdɪp.ə.t̬i/',
          ipa: '/ˌser.ənˈdɪp.ə.t̬i/',
          tip: { vi: 'Nhấn âm 3 DIP: se-rờn-DÍP-ờ-đi.', en: 'Stress DIP: ser-uhn-DIP-uh-tee.' },
          example: 'serendipity · self-reliant · comfort zone',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You traveled around northern Portugal by yourself for two weeks, didn’t you? Did you ever feel lonely?' },
        { speaker: 'B', text: 'A little on the first evening, sure. It definitely pushed me out of my comfort zone.' },
        { speaker: 'A', text: 'What changed after that?' },
        { speaker: 'B', text: 'Once I stopped staring at my phone, I started striking up conversations at bakeries and train stations. Those moments of serendipity made me feel both connected and self-reliant.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về một lần bạn bước ra khỏi vùng an toàn.', en: 'Say 2 sentences about a time you stepped out of your comfort zone.' },
      ],
      voicePromptEn: 'Leaving my comfort zone taught me to become self-reliant and strike up conversations that led to unforgettable serendipity.',
      voicePromptVi: 'Rời khỏi vùng an toàn dạy tôi cách tự lập và bắt chuyện, dẫn đến những cơ duyên khó quên.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút kể về một hành trình du lịch chậm!', en: 'Day 5: 2-minute monologue on a slow travel journey!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w260d4-q1',
            question: { vi: 'Người B làm gì để bớt cảm thấy cô đơn khi đi một mình?', en: 'What did Speaker B do to feel less lonely while traveling solo?' },
            options: ['Stopped staring at their phone and talked to locals', 'Stayed in the hotel room', 'Flew home early'],
            correctIndex: 0,
            explanation: { vi: 'Người B ngừng dán mắt vào điện thoại và bắt chuyện ở tiệm bánh, nhà ga.', en: 'Speaker B stopped staring at their phone and struck up conversations.' },
          },
          {
            id: 'w260d4-q2',
            question: { vi: 'Chuyến đi mang lại hai cảm giác nào cho người B?', en: 'What two qualities did the trip give Speaker B?' },
            options: ['Connected and self-reliant', 'Exhausted and bored', 'Anxious and rushed'],
            correctIndex: 0,
            explanation: { vi: 'Vừa thấy kết nối vừa thấy tự lập hơn.', en: 'Both connected and self-reliant.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week260-slow-travel-monologue',
      title: { vi: 'Tổng hợp: Kể về một chuyến Du lịch chậm', en: 'Synthesis: A Slow Travel Reflection' },
      subtitle: { vi: 'Kết hợp nhịp sống, ứng xử văn hóa và bài học cá nhân', en: 'Combine pace, etiquette, and personal growth in 2 minutes' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây kể về một chuyến đi hoặc kế hoạch du lịch chậm đáng nhớ.',
        en: 'Deliver a 90–120 second reflection on a meaningful slow travel experience or plan.',
      },
      intro: {
        vi: 'Hãy kết nối tất cả mảnh ghép Tuần 260: lý do chọn đi chậm → cách hòa nhập với nhịp sống bản địa → điều bất ngờ học được về bản thân.',
        en: 'Bring together Week 260: why you chose a slower pace, how you immersed yourself locally, and what surprised you.',
      },
      vocab: [
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn, cách nhìn nhận cuộc sống', example: 'Living slowly in another town gave me a fresh perspective on daily stress.', exampleVi: 'Sống chậm ở một thị trấn khác mang lại cho tôi góc nhìn mới về áp lực thường ngày.' },
      ],
      patterns: [
        {
          en: 'Looking back, [that quiet week] taught me more about [myself and the culture] than [any whirlwind tour].',
          vi: 'Nhìn lại, [tuần lễ yên bình đó] dạy tôi nhiều về [bản thân và văn hóa] hơn bất kỳ [chuyến tour chạy sô nào].',
        },
      ],
      pronunciation: [
        {
          sound: 'perspective /pɚˈspek.tɪv/',
          ipa: '/pɚˈspek.tɪv/',
          tip: { vi: 'Nhấn âm 2 SPEK: pờr-SPÉK-tiv.', en: 'Stress SPEK: pur-SPEK-tiv.' },
          example: 'perspective · serendipity · immersion',
        },
      ],
      audioLines: [
        'A few years ago, I traded my usual packed itinerary for a week of slow travel in a quiet coastal town during the off-season.',
        'Instead of rushing through famous sights, I rented a small guesthouse off the beaten path.',
        'Every morning, I would linger at a corner café and strike up short conversations with the owner using my basic local phrases.',
        'Even when I made a minor faux pas about local etiquette, people responded with warmth and patience.',
        'Looking back, that unhurried week gave me genuine cultural immersion, made me more self-reliant, and shifted my perspective on what a real vacation feels like.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và chú ý cấu trúc mở – thân – kết.', en: 'Listen twice and note the opening, body, and reflective ending.' },
        { vi: 'Thu âm bài nói 90 giây về chuyến du lịch chậm lý tưởng của bạn.', en: 'Record a 90-second talk on your ideal slow travel trip.' },
      ],
      voicePromptEn: 'Looking back, lingering in one town off the beaten path gave me genuine cultural immersion and a fresh perspective.',
      voicePromptVi: 'Nhìn lại, việc nán lại một thị trấn ít khách du lịch mang đến cho tôi sự hòa nhập văn hóa chân thực và góc nhìn mới.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về du lịch chậm & văn hóa!', en: 'Day 6: Speed Drill on slow travel & culture!' },
    },
    {
      dayNumber: 6,
      slug: 'week260-speed-drill',
      title: { vi: 'Phản xạ nhanh: Du lịch chậm', en: 'Speed Drill: Slow Travel' },
      subtitle: { vi: 'Phản xạ B2 trong 5–6 giây', en: 'Crisp B2 replies in 5–6 seconds' },
      goal: {
        vi: 'Trả lời nhanh các câu hỏi về du lịch đại trà, hòa nhập văn hóa và du lịch một mình.',
        en: 'Respond rapidly on overtourism, etiquette, solo travel, and slow itineraries.',
      },
      intro: {
        vi: 'Tập trung vào các cụm động từ và thành ngữ đắt giá của tuần: "rush through", "off the beaten path", "faux pas", "serendipity".',
        en: 'Focus on crisp phrasing using "rush through", "off the beaten path", "faux pas", and "serendipity".',
      },
      vocab: [
        { en: 'tourist trap', ipa: '/ˈtʊr.ɪst træp/', vi: 'điểm bẫy khách du lịch (đắt đỏ, thiếu chân thực)', example: 'Skip the overpriced tourist traps near the station.', exampleVi: 'Hãy bỏ qua các điểm bẫy khách du lịch đắt đỏ gần nhà ga.' },
      ],
      patterns: [
        {
          en: 'To avoid [tourist traps], I usually [ask locals where they eat].',
          vi: 'Để tránh [bẫy khách du lịch], tôi thường [hỏi người dân địa phương xem họ ăn ở đâu].',
        },
      ],
      pronunciation: [
        {
          sound: 'overtourism · immersion · faux pas',
          ipa: '/ˌoʊ.vɚˈtʊr.ɪ.zəm · ɪˈmɜːr.ʒən · ˌfoʊ ˈpɑː/',
          tip: { vi: 'Giữ âm /ʒ/ mượt trong "immersion".', en: 'Keep /ʒ/ smooth in "immersion".' },
          example: 'overtourism · immersion · faux pas',
        },
      ],
      audioLines: [
        'Why choose slow travel? Because lingering off the beaten path beats rushing through tourist traps!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'To avoid tourist traps, I travel in the off-season and explore neighborhoods off the beaten path.',
      voicePromptVi: 'Để tránh bẫy khách du lịch, tôi đi vào mùa thấp điểm và khám phá những khu phố ít khách du lịch.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai lên kế hoạch du lịch chậm cùng bạn đồng hành!', en: 'Day 7: Planning a slow travel itinerary role-play!' },
      speedDrill: [
        {
          id: 'w260-sd1',
          questionEn: 'Why do you prefer slow travel over a packed checklist?',
          questionVi: 'Vì sao bạn thích du lịch chậm hơn lịch trình dày đặc?',
          responseSeconds: 6,
          modelAnswerEn: 'Because lingering in one place lets me experience real cultural immersion instead of rushing through sights.',
          hintVi: 'Dùng "linger", "cultural immersion", "rush through".',
        },
        {
          id: 'w260-sd2',
          questionEn: 'How can travelers reduce the strain of overtourism?',
          questionVi: 'Du khách có thể giảm áp lực quá tải du lịch bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'By visiting in the off-season and supporting locally owned guesthouses off the beaten path.',
          hintVi: 'Dùng "off-season" và "off the beaten path".',
        },
        {
          id: 'w260-sd3',
          questionEn: 'What should you do if you make a cultural faux pas abroad?',
          questionVi: 'Bạn nên làm gì nếu lỡ phạm lỗi ứng xử văn hóa ở nước ngoài?',
          responseSeconds: 5,
          modelAnswerEn: 'Apologize with courtesy, stay open-minded, and learn the local etiquette for next time.',
          hintVi: 'Dùng "courtesy", "open-minded", "etiquette".',
        },
        {
          id: 'w260-sd4',
          questionEn: 'What is the biggest reward of solo travel?',
          questionVi: 'Phần thưởng lớn nhất của việc du lịch một mình là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'It makes you more self-reliant and leaves room for unexpected serendipity.',
          hintVi: 'Dùng "self-reliant" và "serendipity".',
        },
        {
          id: 'w260-sd5',
          questionEn: 'How do you find authentic places away from tourist traps?',
          questionVi: 'Bạn tìm những nơi chân thực tránh bẫy du lịch bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I strike up a conversation with locals at a morning market or neighborhood café.',
          hintVi: 'Dùng "strike up a conversation".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week260-roleplay',
      title: { vi: 'Nhập vai: Lên lịch trình Du lịch chậm cùng bạn', en: 'Role-Play: Designing a Slow Travel Trip' },
      subtitle: { vi: 'Hội thoại 8 lượt thuyết phục người bạn thích chạy sô Maya', en: '8-turn trip planning chat with fast-paced friend Maya' },
      goal: {
        vi: 'Thuyết phục bạn đồng hành giảm bớt điểm đến để có chuyến đi thư thả, có trách nhiệm và giàu trải nghiệm văn hóa.',
        en: 'Persuade a travel partner to trade a rushed checklist for a deeper, more mindful itinerary.',
      },
      intro: {
        vi: 'Maya muốn đi 4 thành phố trong 6 ngày. Hãy khéo léo thuyết phục Maya thử phong cách du lịch chậm mà vẫn giữ được sự hào hứng cho chuyến đi!',
        en: 'Maya wants to cram four cities into six days. Tactfully persuade her to slow down without killing the excitement.',
      },
      vocab: [
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'sự thỏa hiệp, phương án dung hòa', example: 'Splitting our week between two towns is a great compromise.', exampleVi: 'Chia tuần đi chơi thành hai thị trấn là một sự thỏa hiệp tuyệt vời.' },
      ],
      patterns: [
        {
          en: 'What if we [scale back to two places] so we can [actually linger and soak in the culture]?',
          vi: 'Hay là mình [rút gọn còn hai nơi] để [thực sự nán lại và thấm văn hóa bản địa] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'itinerary · off-season · immersion',
          ipa: '/aɪˈtɪn.ə.rer.i · ˈɔːf ˌsiː.zən · ɪˈmɜːr.ʒən/',
          tip: { vi: 'Nhấn âm 2 TIN trong "itinerary": ai-TÍN-ờ-re-ri.', en: 'Stress TIN in "itinerary": eye-TIN-uh-rer-ee.' },
          example: 'itinerary · off-season · immersion',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Okay, I drafted our six-day itinerary—four cities, twelve museums, and six night markets!' },
        { speaker: 'B', text: 'Whoa, that sounds exhausting! What if we slow down so we don’t rush through everything?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Maya và tự đánh giá.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'If we pick two towns off the beaten path instead of four, we will avoid tourist traps and leave room for serendipity.',
      voicePromptVi: 'Nếu chọn hai thị trấn ít khách du lịch thay vì bốn, tụi mình sẽ tránh được bẫy du lịch và có chỗ cho những cơ duyên bất ngờ.',
      nextDayTeaser: { vi: 'Tuần 261: Âm nhạc, Ca từ & Bản sắc văn hóa!', en: 'Week 261: Music, Lyrics & Cultural Identity!' },
      rolePlay: {
        scenario: { vi: 'Bàn bạc lên lịch trình du lịch 6 ngày cùng người bạn thích đi nhiều nơi Maya.', en: 'Planning a 6-day trip with fast-paced travel partner Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Bạn đồng hành thích du lịch chậm (Slow-traveling friend)',
        lines: [
          { speaker: 'partner', en: 'Alright, I drafted our six-day route! We can hit four cities if we take the 6 a.m. train every other day. Excited?', vi: 'Xong rồi, mình lên xong lịch trình 6 ngày rồi nè! Tụi mình đi được 4 thành phố nếu bắt tàu 6 giờ sáng cách ngày. Hào hứng không?' },
          { speaker: 'learner', en: 'I love your energy, Maya, though I worry we will end up rushing through everything just to tick boxes.', vi: 'Mình thích năng lượng của bạn lắm Maya, nhưng mình hơi lo tụi mình sẽ chạy vội qua mọi thứ chỉ để gạch đầu dòng cho xong.', hint: { vi: 'Khen nhẹ rồi bày tỏ lo ngại với "rush through".', en: 'Acknowledge her energy, then raise concern about "rushing through".' } },
          { speaker: 'partner', en: 'Maybe, but what if we miss out on famous landmarks by staying in just one place?', vi: 'Có thể, nhưng nhỡ mình bỏ lỡ các thắng cảnh nổi tiếng nếu chỉ ở một chỗ thì sao?' },
          { speaker: 'learner', en: 'As a compromise, what if we pick two towns—one lively hub and one quiet village off the beaten path?', vi: 'Để dung hòa nhé, hay tụi mình chọn hai nơi—một trung tâm sôi động và một ngôi làng yên tĩnh ít khách du lịch?', hint: { vi: 'Đề xuất "compromise" và "off the beaten path".', en: 'Offer a compromise using "off the beaten path".' } },
          { speaker: 'partner', en: 'Hmm, two places does sound less stressful. What would we actually do with extra free afternoons?', vi: 'Ừm, hai nơi nghe cũng đỡ căng thẳng hơn thật. Vậy mấy buổi chiều rảnh thêm tụi mình làm gì?' },
          { speaker: 'learner', en: 'We can linger at local markets, strike up conversations with artisans, and leave room for a bit of serendipity.', vi: 'Tụi mình có thể nán lại chợ địa phương, bắt chuyện với nghệ nhân và chừa khoảng trống cho những cơ duyên bất ngờ.', hint: { vi: 'Dùng "linger", "strike up conversations", "serendipity".', en: 'Use "linger", "strike up conversations", and "serendipity".' } },
          { speaker: 'partner', en: 'Fair point! Plus we are traveling in the off-season, so we won’t be fighting overtourism crowds.', vi: 'Hợp lý đấy! Cộng thêm tụi mình đi vào mùa thấp điểm nên cũng không phải chen chúc đám đông quá tải.' },
          { speaker: 'learner', en: 'Exactly—we will come back with real cultural immersion and a fresh perspective instead of needing a vacation from our vacation!', vi: 'Chuẩn luôn—tụi mình sẽ trở về với sự hòa nhập văn hóa thực sự và góc nhìn mới thay vì mệt rã rời sau kỳ nghỉ!', hint: { vi: 'Chốt bằng "cultural immersion" và "fresh perspective".', en: 'Wrap up with "cultural immersion" and "perspective".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w260-c1', label: { vi: 'Thuyết phục khéo léo & đề xuất thỏa hiệp hợp lý', en: 'Tactful persuasion & practical compromise' }, description: { vi: 'Biết ghi nhận ý kiến bạn rồi mới đề xuất phương án du lịch chậm.', en: 'Validated partner’s enthusiasm before proposing a balanced compromise.' }, maxPoints: 5 },
        { id: 'w260-c2', label: { vi: 'Sử dụng chuẩn từ vựng du lịch chậm B2', en: 'Accurate B2 slow-travel vocabulary' }, description: { vi: 'Dùng tự nhiên "rush through", "off the beaten path", "linger", "serendipity", "cultural immersion".', en: 'Integrated target idioms and collocations naturally.' }, maxPoints: 5 },
        { id: 'w260-c3', label: { vi: 'Phát âm & ngữ điệu thân thiện', en: 'Clear pronunciation & warm tone' }, description: { vi: 'Phát âm rõ "itinerary", "immersion", "serendipity".', en: 'Accurate stress and collaborative delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_261 = buildWeekLessons({
  weekNumber: 261,
  level: 'Level B1→B2',
  weekTitleVi: 'Âm nhạc, Ca từ & Bản sắc văn hóa',
  weekTitleEn: 'Music, Lyrics & Cultural Identity',
  days: [
    {
      dayNumber: 1,
      slug: 'lyrics-storytelling-cultural-roots',
      title: { vi: 'Ca từ kể chuyện & Cội nguồn văn hóa', en: 'Lyrical Storytelling & Cultural Roots' },
      subtitle: { vi: 'lyrics, folk tradition, anthem, evoke, bittersweet', en: 'Analyze how songs capture collective memory and emotion' },
      goal: {
        vi: 'Phân tích được cách ca từ và giai điệu gợi lên ký ức tập thể và bản sắc của một thế hệ.',
        en: 'Explain how lyrics and melody evoke collective memory and generational identity.',
      },
      intro: {
        vi: 'Âm nhạc thường nói thay những điều khó diễn đạt bằng lời thường. Tuần 261 giúp bạn bàn luận về ca từ (lyrics), dân ca đương đại và sức mạnh gắn kết cộng đồng của một bài hát.',
        en: 'Music often voices what ordinary speech cannot. Week 261 equips you to discuss lyrics, folk roots, and why certain songs define a generation.',
      },
      vocab: [
        { en: 'evoke', ipa: '/ɪˈvoʊk/', vi: 'gợi lên (ký ức, cảm xúc mạnh mẽ)', example: 'That acoustic guitar riff immediately evokes summer evenings in my hometown.', exampleVi: 'Đoạn guitar mộc đó lập tức gợi lên những buổi tối mùa hè ở quê nhà.' },
        { en: 'anthem', ipa: '/ˈæn.θəm/', vi: 'bài ca biểu tượng (của một thế hệ hoặc cộng đồng)', example: 'The song became an unofficial anthem for young graduates.', exampleVi: 'Bài hát đã trở thành ca khúc biểu tượng không chính thức của thế hệ sinh viên mới ra trường.' },
        { en: 'bittersweet', ipa: '/ˌbɪt̬.ɚˈswiːt/', vi: 'vừa ngọt ngào vừa man mác buồn', example: 'The lyrics capture a bittersweet nostalgia for childhood.', exampleVi: 'Ca từ nắm bắt nỗi hoài niệm vừa ngọt ngào vừa man mác buồn về tuổi thơ.' },
        { en: 'folk tradition', ipa: '/foʊk trəˈdɪʃ.ən/', vi: 'truyền thống âm nhạc dân gian', example: 'Blending hip-hop beats with folk tradition gave the album a distinct voice.', exampleVi: 'Kết hợp nhịp hip-hop với âm hưởng dân gian tạo cho album một tiếng nói riêng biệt.' },
        { en: 'poignant', ipa: '/ˈpɔɪn.jənt/', vi: 'sâu sắc, lay động lòng người', example: 'The final verse delivers a poignant reflection on growing apart.', exampleVi: 'Đoạn cuối mang đến suy ngẫm sâu sắc về sự xa cách dần theo thời gian.' },
      ],
      patterns: [
        {
          en: 'What makes [the lyrics] so [poignant] is how they [evoke a bittersweet sense of belonging].',
          vi: 'Điều khiến [ca từ] trở nên [lay động] là cách chúng [gợi lên cảm giác thuộc về vừa ngọt ngào vừa bâng khuâng].',
        },
        {
          en: 'By weaving [folk tradition] into [modern production], the artist [honors their roots].',
          vi: 'Bằng cách đan cài [âm hưởng dân gian] vào [phối khí hiện đại], nghệ sĩ [tôn vinh cội nguồn của mình].',
        },
      ],
      pronunciation: [
        {
          sound: 'poignant /ˈpɔɪn.jənt/',
          ipa: '/ˈpɔɪn.jənt/',
          tip: { vi: 'Chữ g câm: POIN-yờnt (2 âm tiết).', en: 'Silent g: POIN-yuhnt.' },
          example: 'poignant · evoke · anthem',
        },
      ],
      audioLines: [
        'Great songwriting does more than get stuck in your head; it captures the mood of a specific time and place.',
        'Some tracks become generational anthems because their lyrics articulate shared hopes and anxieties.',
        'Even a simple melody can evoke bittersweet memories of home for listeners living thousands of miles away.',
        'Today, many young musicians weave local folk tradition into electronic or pop production.',
        'That creative bridge keeps cultural roots alive while speaking directly to modern audiences.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cách phát âm "poignant" (chữ g câm) và "evoke".', en: 'Listen to the 5 lines, noting silent g in "poignant" and "evoke".' },
        { vi: 'Nói 3 câu về một bài hát gợi cho bạn nhiều ký ức nhất.', en: 'Record 3 sentences about a song that evokes strong memories for you.' },
      ],
      voicePromptEn: 'By weaving folk tradition into modern beats, the song evokes a poignant, bittersweet sense of cultural identity.',
      voicePromptVi: 'Bằng cách đan cài chất liệu dân gian vào nhịp điệu hiện đại, bài hát gợi lên cảm giác bản sắc văn hóa sâu sắc và bâng khuâng.',
      nextDayTeaser: { vi: 'Ngày 2: Tranh luận về âm nhạc thương mại và tính chân thực nghệ thuật!', en: 'Day 2: Commercial appeal vs. artistic integrity!' },
    },
    {
      dayNumber: 2,
      slug: 'commercial-pop-vs-artistic-integrity',
      title: { vi: 'Nhạc thị trường hay Cá tính nghệ sĩ?', en: 'Commercial Appeal vs. Artistic Integrity' },
      subtitle: { vi: 'mainstream, catchy, sell out, artistic integrity, algorithm', en: 'Discuss how streaming algorithms shape modern music' },
      goal: {
        vi: 'Nghe hiểu cuộc thảo luận về ảnh hưởng của thuật toán nghe nhạc và sự cân bằng giữa đại chúng và nghệ thuật.',
        en: 'Follow a discussion on streaming algorithms, mainstream trends, and artistic integrity.',
      },
      intro: {
        vi: 'Khi TikTok và thuật toán phát trực tuyến ưu tiên đoạn điệp khúc 15 giây bắt tai (catchy), liệu nghệ sĩ có đang hy sinh chiều sâu nghệ thuật để chiều thị hiếu?',
        en: 'When streaming algorithms reward 15-second catchy hooks, are artists sacrificing depth for viral reach? Listen to two music fans weigh in.',
      },
      vocab: [
        { en: 'mainstream', ipa: '/ˈmeɪn.striːm/', vi: 'đại chúng, xu hướng phổ biến', example: 'Indie artists rarely chase mainstream radio formulas.', exampleVi: 'Nghệ sĩ độc lập hiếm khi chạy theo công thức phát thanh đại chúng.' },
        { en: 'catchy', ipa: '/ˈkætʃ.i/', vi: 'bắt tai, dễ thuộc', example: 'The chorus is undeniably catchy, even if the verses are thin.', exampleVi: 'Đoạn điệp khúc quả thực rất bắt tai, dù phần lời còn hơi mỏng.' },
        { en: 'artistic integrity', ipa: '/ɑːrˈtɪs.tɪk ɪnˈteɡ.rə.t̬i/', vi: 'sự kiên định giữ giá trị nghệ thuật riêng', example: 'Fans respect her for maintaining her artistic integrity despite label pressure.', exampleVi: 'Người hâm mộ nể cô ấy vì giữ vững cá tính nghệ thuật bất chấp áp lực hãng đĩa.' },
        { en: 'algorithm', ipa: '/ˈæl.ɡə.rɪ.ðəm/', vi: 'thuật toán (gợi ý bài hát)', example: 'Streaming algorithms tend to favor shorter intros and predictable drops.', exampleVi: 'Thuật toán nghe nhạc thường ưu tiên đoạn mở đầu ngắn và cao trào dễ đoán.' },
      ],
      patterns: [
        {
          en: 'Being [catchy] isn’t a flaw in itself, yet [chasing the algorithm] can [flatten originality].',
          vi: '[Bắt tai] tự nó không phải là lỗi, nhưng [chạy theo thuật toán] có thể [làm phẳng đi nét độc đáo].',
        },
      ],
      pronunciation: [
        {
          sound: 'integrity /ɪnˈteɡ.rə.t̬i/',
          ipa: '/ɪnˈteɡ.rə.t̬i/',
          tip: { vi: 'Nhấn âm 2 TEG: in-TÉG-rờ-đi.', en: 'Stress TEG: in-TEG-ruh-tee.' },
          example: 'integrity · algorithm · mainstream',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you noticed how many new pop songs skip the intro and jump straight into the chorus?' },
        { speaker: 'B', text: 'Yes! Everyone blames the streaming algorithm—if a track doesn’t hook listeners in ten seconds, people skip.' },
        { speaker: 'A', text: 'Do you think that hurts artistic integrity?' },
        { speaker: 'B', text: 'Sometimes, yeah. Writing a catchy hook is a real skill, yet chasing viral trends can pressure artists into sounding identical. Still, plenty of mainstream acts manage to stay original.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Nói 2 câu về tác động của mạng xã hội tới gu nghe nhạc của bạn.', en: 'Say 2 sentences about how social media shapes your music taste.' },
      ],
      voicePromptEn: 'Writing a catchy hook takes real craft, yet chasing the algorithm can threaten an artist’s originality and integrity.',
      voicePromptVi: 'Viết một đoạn điệp khúc bắt tai đòi hỏi tay nghề thật sự, nhưng chạy theo thuật toán có thể đe dọa tính nguyên bản và cá tính nghệ sĩ.',
      nextDayTeaser: { vi: 'Ngày 3: Âm nhạc xuyên biên giới & Dịch ca từ!', en: 'Day 3: Global music & appreciating lyrics across languages!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w261d2-q1',
            question: { vi: 'Vì sao nhiều bài hát mới bỏ qua đoạn mở đầu (intro)?', en: 'Why do many new songs skip the intro?' },
            options: ['To hook listeners quickly before they skip on streaming apps', 'Because studios ran out of instruments', 'Because listeners hate choruses'],
            correctIndex: 0,
            explanation: { vi: 'Để giữ chân người nghe trong 10 giây đầu trên ứng dụng phát nhạc.', en: 'To hook listeners in the first ten seconds before they skip.' },
          },
          {
            id: 'w261d2-q2',
            question: { vi: 'Quan điểm cân bằng của người B về nhạc đại chúng là gì?', en: 'What balanced view does Speaker B hold on mainstream music?' },
            options: ['All mainstream music is bad', 'Chasing trends can flatten originality, yet some mainstream acts stay original', 'Algorithms should write all songs'],
            correctIndex: 1,
            explanation: { vi: 'Chạy theo xu hướng dễ làm mất nét riêng, nhưng nhiều nghệ sĩ đại chúng vẫn giữ được sự độc đáo.', en: 'Chasing trends can pressure artists, yet plenty of mainstream acts stay original.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'music-across-languages-live-performance',
      title: { vi: 'Âm nhạc xuyên ngôn ngữ & Sân khấu trực tiếp', en: 'Music Across Borders & Live Energy' },
      subtitle: { vi: 'transcend, universal, live performance, arrangement, goosebumps', en: 'Explain why music connects people across language barriers' },
      goal: {
        vi: 'Diễn đạt được vì sao âm nhạc vượt qua rào cản ngôn ngữ và sự khác biệt giữa bản thu âm với sân khấu trực tiếp.',
        en: 'Articulate how music transcends language and why live arrangements feel transformative.',
      },
      intro: {
        vi: 'Bạn có bao giờ rơi nước mắt hoặc nổi da gà (goosebumps) khi nghe một bài hát tiếng nước ngoài dù chưa hiểu hết ca từ? Hôm nay ta bàn về sức mạnh phổ quát của âm nhạc và trải nghiệm xem live.',
        en: 'Have you ever gotten goosebumps from a song in a language you do not speak? Today we explore music’s universal reach and live arrangements.',
      },
      vocab: [
        { en: 'transcend', ipa: '/trænˈsend/', vi: 'vượt lên trên (ranh giới ngôn ngữ, văn hóa)', example: 'Rhythm and vocal emotion can transcend language barriers effortlessly.', exampleVi: 'Nhịp điệu và cảm xúc giọng hát có thể vượt qua rào cản ngôn ngữ một cách tự nhiên.' },
        { en: 'arrangement', ipa: '/əˈreɪndʒ.mənt/', vi: 'bản phối khí', example: 'The live acoustic arrangement gave an old hit fresh emotional weight.', exampleVi: 'Bản phối mộc trực tiếp mang lại chiều sâu cảm xúc mới cho bản hit cũ.' },
        { en: 'goosebumps', ipa: '/ˈɡuːs.bʌmps/', vi: 'cảm giác nổi da gà (vì xúc động)', example: 'When the crowd sang the chorus together, I got goosebumps.', exampleVi: 'Khi cả đám đông cùng hòa giọng điệp khúc, tôi nổi hết da gà.' },
        { en: 'universal', ipa: '/ˌjuː.nəˈvɜːr.səl/', vi: 'mang tính phổ quát, ai cũng đồng cảm được', example: 'Longing and joy are universal themes in music worldwide.', exampleVi: 'Nỗi nhớ nhung và niềm vui là những chủ đề phổ quát trong âm nhạc toàn cầu.' },
      ],
      patterns: [
        {
          en: 'Even without [understanding every lyric], you can feel [the emotion] because [music transcends language].',
          vi: 'Ngay cả khi không [hiểu từng câu chữ], bạn vẫn cảm nhận được [cảm xúc] vì [âm nhạc vượt qua rào cản ngôn ngữ].',
        },
      ],
      pronunciation: [
        {
          sound: 'transcend /trænˈsend/',
          ipa: '/trænˈsend/',
          tip: { vi: 'Nhấn âm 2 SEND: tran-SÉND.', en: 'Stress SEND: tran-SEND.' },
          example: 'transcend · arrangement · universal',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I still cannot get over that concert last night—especially the stripped-back arrangement of the finale.' },
        { speaker: 'B', text: 'Same! When the strings came in and the whole venue sang along, I got instant goosebumps.' },
        { speaker: 'A', text: 'What amazed me was seeing fans from so many countries singing every word, even in a second language.' },
        { speaker: 'B', text: 'That is why live performance is unbeatable—shared emotion really does transcend borders.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Kể ngắn gọn về một buổi diễn live hoặc bản phối khiến bạn ấn tượng.', en: 'Briefly describe a live performance or arrangement that impressed you.' },
      ],
      voicePromptEn: 'That live acoustic arrangement gave me goosebumps and proved how music can transcend language barriers.',
      voicePromptVi: 'Bản phối mộc trực tiếp đó khiến tôi nổi da gà và chứng minh âm nhạc có thể vượt qua mọi rào cản ngôn ngữ.',
      nextDayTeaser: { vi: 'Ngày 4: Học tiếng Anh qua ca từ & văn hóa nghe nhạc!', en: 'Day 4: Language learning & cultural nuance in lyrics!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w261d3-q1',
            question: { vi: 'Điều gì khiến hai người bạn nổi da gà tại buổi hòa nhạc?', en: 'What gave both speakers goosebumps at the concert?' },
            options: ['The loud fireworks', 'The strings coming in and the crowd singing along', 'The ticket price'],
            correctIndex: 1,
            explanation: { vi: 'Khi dàn dây vang lên và cả khán phòng cùng hòa giọng.', en: 'When the strings came in and the whole venue sang along.' },
          },
          {
            id: 'w261d3-q2',
            question: { vi: 'Người A ngạc nhiên về điều gì ở khán giả?', en: 'What amazed Speaker A about the audience?' },
            options: ['Fans from many countries sang along even in a second language', 'Everyone sat in silence', 'Nobody used phones'],
            correctIndex: 0,
            explanation: { vi: 'Khán giả từ nhiều quốc gia cùng hát theo dù không phải tiếng mẹ đẻ.', en: 'Fans from many countries sang every word even in a second language.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'lyrics-idioms-social-commentary',
      title: { vi: 'Ca từ như Lăng kính Xã hội', en: 'Lyrics as Social Commentary' },
      subtitle: { vi: 'social commentary, metaphor, voice a generation, nuance', en: 'Interpret deeper messages and metaphors in songwriting' },
      goal: {
        vi: 'Nhận diện và bàn luận về những bài hát phản ánh vấn đề xã hội hoặc tâm tư thế hệ bằng ẩn dụ.',
        en: 'Discuss how songwriters use metaphor to reflect social issues and generational voices.',
      },
      intro: {
        vi: 'Từ nhạc folk phản chiến đến hip-hop hiện đại, âm nhạc luôn là tấm gương phản chiếu xã hội (social commentary). Hôm nay bạn sẽ học cách phân tích thông điệp ẩn sau ca từ.',
        en: 'From folk ballads to modern hip-hop, music has always served as social commentary. Today you will practice unpacking the message behind the beat.',
      },
      vocab: [
        { en: 'social commentary', ipa: '/ˈsoʊ.ʃəl ˈkɑː.mən.ter.i/', vi: 'lời bình luận, phản ánh vấn đề xã hội', example: 'Beneath the upbeat rhythm, the lyrics offer sharp social commentary on urban loneliness.', exampleVi: 'Ẩn dưới giai điệu sôi động, ca từ mang đến góc nhìn sắc sảo về nỗi cô đơn đô thị.' },
        { en: 'metaphor', ipa: '/ˈmet̬.ə.fɔːr/', vi: 'phép ẩn dụ', example: 'The songwriter uses a crowded train as a metaphor for career pressure.', exampleVi: 'Nhạc sĩ dùng hình ảnh chuyến tàu đông đúc làm ẩn dụ cho áp lực sự nghiệp.' },
        { en: 'resilience', ipa: '/rɪˈzɪl.jəns/', vi: 'sự kiên cường, khả năng phục hồi', example: 'Many folk songs celebrate ordinary people’s resilience during hard times.', exampleVi: 'Nhiều bài dân ca ca ngợi sự kiên cường của người dân bình thường trong thời kỳ khó khăn.' },
      ],
      patterns: [
        {
          en: 'Beneath [an upbeat melody], the song actually delivers [a sharp commentary on modern burnout].',
          vi: 'Ẩn dưới [giai điệu sôi động], bài hát thực chất truyền tải [góc nhìn sắc sảo về sự kiệt sức thời hiện đại].',
        },
      ],
      pronunciation: [
        {
          sound: 'resilience /rɪˈzɪl.jəns/',
          ipa: '/rɪˈzɪl.jəns/',
          tip: { vi: 'Nhấn âm 2 ZIL: ri-ZÍL-yờns.', en: 'Stress ZIL: rih-ZIL-yuhns.' },
          example: 'resilience · metaphor · commentary',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I used to dance to that track without realizing how dark the lyrics actually are.' },
        { speaker: 'B', text: 'That contrast is classic! Beneath the upbeat synth beat, it is really social commentary on working two jobs just to pay rent.' },
        { speaker: 'A', text: 'And the chorus about "keeping the porch light on" is a metaphor for resilience, isn’t it?' },
        { speaker: 'B', text: 'Exactly—giving hope without ignoring reality.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về một bài hát có thông điệp xã hội hoặc ẩn dụ hay.', en: 'Say 2 sentences about a song with strong social commentary or metaphor.' },
      ],
      voicePromptEn: 'Beneath its upbeat rhythm, the song uses clever metaphors to offer social commentary on resilience and everyday struggles.',
      voicePromptVi: 'Ẩn dưới tiết tấu sôi động, bài hát dùng những ẩn dụ khéo léo để phản ánh xã hội về sự kiên cường và những chật vật đời thường.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút phân tích một bài hát gắn với bản sắc!', en: 'Day 5: 2-minute talk on a song that shaped your perspective!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w261d4-q1',
            question: { vi: 'Sự tương phản đặc biệt của bài hát được nhắc tới là gì?', en: 'What contrast characterizes the song they discuss?' },
            options: ['An upbeat rhythm paired with dark social commentary', 'Sad music with funny lyrics', 'No instruments at all'],
            correctIndex: 0,
            explanation: { vi: 'Nhịp điệu sôi động nhưng ca từ phản ánh áp lực mưu sinh.', en: 'An upbeat beat hiding social commentary on working two jobs.' },
          },
          {
            id: 'w261d4-q2',
            question: { vi: 'Hình ảnh "keeping the porch light on" ẩn dụ cho điều gì?', en: 'What is "keeping the porch light on" a metaphor for?' },
            options: ['High electricity bills', 'Resilience and hope', 'Leaving town'],
            correctIndex: 1,
            explanation: { vi: 'Ẩn dụ cho sự kiên cường và niềm hy vọng.', en: 'A metaphor for resilience and hope.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week261-music-monologue',
      title: { vi: 'Tổng hợp: Bài nói về một Ca khúc Định hình Bản sắc', en: 'Synthesis: A Song That Captures Identity' },
      subtitle: { vi: 'Kết hợp phân tích ca từ, phối khí và cảm xúc cá nhân', en: 'Combine lyrical analysis, arrangement, and cultural identity' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây giới thiệu một ca khúc hoặc nghệ sĩ tiêu biểu cho bản sắc văn hóa.',
        en: 'Deliver a 90–120 second talk on a song or artist representing cultural identity.',
      },
      intro: {
        vi: 'Hãy kết hợp các khái niệm Tuần 261 để nói về một bài hát bạn yêu thích: chất liệu âm nhạc (folk tradition / arrangement) → ý nghĩa ca từ (metaphor / bittersweet) → lý do nó chạm đến cộng đồng (evoke / anthem).',
        en: 'Combine Week 261 vocabulary to present a song you love: its musical roots, lyrical meaning, and why it resonates with listeners.',
      },
      vocab: [
        { en: 'timeless classic', ipa: '/ˈtaɪm.ləs ˈklæs.ɪk/', vi: 'tác phẩm kinh điển vượt thời gian', example: 'Decades later, the ballad remains a timeless classic.', exampleVi: 'Nhiều thập kỷ sau, bản ballad vẫn là một tác phẩm kinh điển vượt thời gian.' },
      ],
      patterns: [
        {
          en: 'To me, this track is more than [a catchy tune]; it is [a poignant bridge between generations].',
          vi: 'Với tôi, ca khúc này hơn cả [một giai điệu bắt tai]; nó là [nhịp cầu sâu sắc nối liền các thế hệ].',
        },
      ],
      pronunciation: [
        {
          sound: 'poignant · bittersweet · anthem',
          ipa: '/ˈpɔɪn.jənt · ˌbɪt̬.ɚˈswiːt · ˈæn.θəm/',
          tip: { vi: 'Chú ý âm /θ/ trong "anthem" (ÁN-thờm).', en: 'Clear /θ/ in "anthem".' },
          example: 'poignant · bittersweet · anthem',
        },
      ],
      audioLines: [
        'One song that captures cultural identity for me is a contemporary track that blends Vietnamese folk tradition with modern R&B.',
        'At first listen, the arrangement feels warm and catchy, driven by traditional stringed instruments.',
        'Yet beneath the smooth groove, the lyrics tell a poignant, bittersweet story about young people leaving rural hometowns for big cities.',
        'That metaphor of carrying your roots in a suitcase really evokes a universal sense of longing.',
        'No wonder it became an anthem for my generation—it honors artistic integrity while transcending age groups.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú cách nối ý.', en: 'Listen twice and note the smooth transitions.' },
        { vi: 'Thu âm bài nói 90 giây về một bài hát ý nghĩa với bạn.', en: 'Record a 90-second talk about a meaningful song.' },
      ],
      voicePromptEn: 'More than just a catchy tune, the song blends folk tradition with poignant lyrics that evoke a bittersweet sense of home.',
      voicePromptVi: 'Hơn cả một giai điệu bắt tai, bài hát hòa quyện chất liệu dân gian với ca từ sâu sắc gợi nỗi nhớ nhà bâng khuâng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill về âm nhạc & bản sắc văn hóa!', en: 'Day 6: Speed Drill on music & identity!' },
    },
    {
      dayNumber: 6,
      slug: 'week261-speed-drill',
      title: { vi: 'Phản xạ nhanh: Âm nhạc & Ca từ', en: 'Speed Drill: Music & Lyrics' },
      subtitle: { vi: 'Trả lời sắc nét trong 5–6 giây', en: 'Articulate B2 answers in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về ca từ, thuật toán nhạc số, sân khấu trực tiếp và âm nhạc truyền thống.',
        en: 'Respond swiftly on lyrics, streaming algorithms, live concerts, and folk traditions.',
      },
      intro: {
        vi: 'Trả lời nhanh gọn và ưu tiên dùng từ vựng B2 như "evoke", "artistic integrity", "transcend", "arrangement".',
        en: 'Keep answers sharp and weave in B2 terms like "evoke", "artistic integrity", and "transcend".',
      },
      vocab: [
        { en: 'earworm', ipa: '/ˈɪr.wɜːrm/', vi: 'giai điệu ám ảnh cứ văng vẳng trong đầu', example: 'That commercial jingle is such an earworm!', exampleVi: 'Đoạn nhạc quảng cáo đó đúng là cứ văng vẳng mãi trong đầu!' },
      ],
      patterns: [
        {
          en: 'A song becomes unforgettable when [its arrangement] and [its lyrics] [evoke genuine emotion].',
          vi: 'Một bài hát trở nên khó quên khi [bản phối] và [ca từ] của nó [gợi lên cảm xúc chân thật].',
        },
      ],
      pronunciation: [
        {
          sound: 'algorithm · integrity · poignant',
          ipa: '/ˈæl.ɡə.rɪ.ðəm · ɪnˈteɡ.rə.t̬i · ˈpɔɪn.jənt/',
          tip: { vi: 'Phát âm gọn "poignant" hai âm tiết.', en: 'Keep "poignant" two crisp syllables.' },
          example: 'algorithm · integrity · poignant',
        },
      ],
      audioLines: [
        'Why do live concerts feel special? Because a fresh arrangement and shared crowd energy give you goosebumps!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Even without understanding every word, a poignant arrangement can transcend borders and give you goosebumps.',
      voicePromptVi: 'Ngay cả khi không hiểu từng chữ, một bản phối sâu sắc vẫn có thể vượt qua biên giới và khiến bạn nổi da gà.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cùng bạn tại lễ hội âm nhạc!', en: 'Day 7: Music festival conversation role-play!' },
      speedDrill: [
        {
          id: 'w261-sd1',
          questionEn: 'What makes a song more than just a catchy earworm?',
          questionVi: 'Điều gì khiến một bài hát vượt lên trên một giai điệu bắt tai đơn thuần?',
          responseSeconds: 6,
          modelAnswerEn: 'Poignant lyrics and a thoughtful arrangement that evoke genuine emotion.',
          hintVi: 'Dùng "poignant", "arrangement", "evoke".',
        },
        {
          id: 'w261-sd2',
          questionEn: 'How do streaming algorithms affect modern songwriting?',
          questionVi: 'Thuật toán nghe nhạc ảnh hưởng thế nào đến sáng tác hiện đại?',
          responseSeconds: 6,
          modelAnswerEn: 'They reward short, catchy hooks, which can sometimes pressure artists to compromise artistic integrity.',
          hintVi: 'Dùng "catchy" và "artistic integrity".',
        },
        {
          id: 'w261-sd3',
          questionEn: 'Can you enjoy a song in a language you do not understand?',
          questionVi: 'Bạn có thể thưởng thức một bài hát bằng ngôn ngữ mình không hiểu không?',
          responseSeconds: 5,
          modelAnswerEn: 'Absolutely—rhythm and vocal delivery transcend language barriers effortlessly.',
          hintVi: 'Dùng "transcend".',
        },
        {
          id: 'w261-sd4',
          questionEn: 'Why is blending folk tradition with modern pop effective?',
          questionVi: 'Vì sao việc kết hợp âm hưởng dân gian với nhạc pop hiện đại lại hiệu quả?',
          responseSeconds: 6,
          modelAnswerEn: 'It honors cultural roots while introducing traditional sounds to a younger, mainstream audience.',
          hintVi: 'Dùng "folk tradition" và "mainstream".',
        },
        {
          id: 'w261-sd5',
          questionEn: 'What makes a live performance better than a studio track?',
          questionVi: 'Điều gì khiến màn trình diễn trực tiếp hay hơn bản thu phòng thu?',
          responseSeconds: 5,
          modelAnswerEn: 'The spontaneous energy, fresh arrangements, and goosebumps from singing with a crowd.',
          hintVi: 'Dùng "arrangement" và "goosebumps".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week261-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện tại Lễ hội Âm nhạc', en: 'Role-Play: Backstage at a Music Festival' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn yêu nhạc Leo', en: '8-turn festival chat with music lover Leo' },
      goal: {
        vi: 'Trao đổi sâu sắc về màn trình diễn trực tiếp, sự kết hợp dân gian – hiện đại và ý nghĩa ca từ.',
        en: 'Discuss live arrangements, folk fusion, and lyrical social commentary naturally.',
      },
      intro: {
        vi: 'Bạn và Leo vừa xem xong màn trình diễn bùng nổ của một ban nhạc kết hợp nhạc cụ truyền thống với indie rock. Hãy cùng chia sẻ cảm nhận nhé!',
        en: 'You and Leo just watched an indie band fuse traditional folk instruments with modern rock. Share your impressions!',
      },
      vocab: [
        { en: 'steal the show', ipa: '/stiːl ðə ʃoʊ/', vi: 'tỏa sáng nhất, chiếm trọn spotlight', example: 'The traditional flute solo completely stole the show.', exampleVi: 'Đoạn độc tấu sáo trúc thực sự chiếm trọn spotlight của buổi diễn.' },
      ],
      patterns: [
        {
          en: 'I loved how [the traditional instrument] [stole the show] without [feeling forced].',
          vi: 'Mình rất thích cách [nhạc cụ truyền thống] [tỏa sáng] mà không hề [gượng gạo].',
        },
      ],
      pronunciation: [
        {
          sound: 'transcend · poignant · integrity',
          ipa: '/trænˈsend · ˈpɔɪn.jənt · ɪnˈteɡ.rə.t̬i/',
          tip: { vi: 'Giữ nhịp nói tự nhiên, thể hiện sự hào hứng sau buổi diễn.', en: 'Keep an energized, post-concert conversational tone.' },
          example: 'transcend · poignant · integrity',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Whoa, my ears are still ringing! That set was unbelievable!' },
        { speaker: 'B', text: 'Right? The live arrangement gave me goosebumps—especially when the folk lute solo stole the show.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Leo và tự chấm điểm.', en: 'Complete the 8-turn role-play with Leo and self-rate.' },
      ],
      voicePromptEn: 'That live arrangement gave me goosebumps, and their folk tradition roots kept their artistic integrity intact.',
      voicePromptVi: 'Bản phối trực tiếp đó khiến tôi nổi da gà, và cội nguồn âm nhạc dân gian giúp họ giữ trọn cá tính nghệ thuật.',
      nextDayTeaser: { vi: 'Tuần 262: Văn học & Nhân vật đáng nhớ (Literature & Memorable Characters)!', en: 'Week 262: Literature & Memorable Characters!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện sôi nổi sau một màn trình diễn tại lễ hội âm nhạc cùng Leo.', en: 'Post-set conversation at an outdoor music festival with Leo.' },
        partnerName: 'Leo',
        learnerRole: 'Khán giả yêu âm nhạc (Festival-goer)',
        lines: [
          { speaker: 'partner', en: 'What a set! That band completely blew me away. Which moment stood out most for you?', vi: 'Quá đỉnh! Ban nhạc đó làm mình choáng ngợp luôn. Khoảnh khắc nào ấn tượng nhất với bạn?' },
          { speaker: 'learner', en: 'Honestly, the live arrangement of their closing track gave me goosebumps—the traditional folk instrument solo totally stole the show!', vi: 'Thật lòng là bản phối trực tiếp của bài kết làm mình nổi da gà—đoạn độc tấu nhạc cụ dân tộc thực sự chiếm trọn spotlight!', hint: { vi: 'Dùng "live arrangement", "goosebumps", "stole the show".', en: 'Mention "live arrangement", "goosebumps", or "stole the show".' } },
          { speaker: 'partner', en: 'Yes! I loved how blending folk tradition with modern rock felt natural rather than gimmicky.', vi: 'Chuẩn! Mình thích cách kết hợp chất dân gian với rock hiện đại rất tự nhiên chứ không hề làm màu.' },
          { speaker: 'learner', en: 'Totally—it shows they have real artistic integrity instead of just chasing a catchy algorithm trend.', vi: 'Chính xác—điều đó cho thấy họ thực sự giữ cá tính nghệ thuật chứ không chạy theo trào lưu thuật toán bắt tai.', hint: { vi: 'Dùng "artistic integrity", "catchy", "algorithm".', en: 'Contrast "artistic integrity" with "algorithm" trends.' } },
          { speaker: 'partner', en: 'Did you catch what the singer said before the third song? Half the lyrics were in her regional dialect!', vi: 'Bạn có nghe ca sĩ nói trước bài thứ ba không? Một nửa lời bài hát dùng phương ngữ quê cô ấy đấy!' },
          { speaker: 'learner', en: 'Even though I didn’t catch every word, the bittersweet melody and emotion transcended the language barrier effortlessly.', vi: 'Dù không hiểu hết từng chữ, giai điệu vừa ngọt vừa buồn và cảm xúc đã vượt qua rào cản ngôn ngữ một cách tự nhiên.', hint: { vi: 'Dùng "bittersweet" và "transcend".', en: 'Explain how the emotion "transcended" language.' } },
          { speaker: 'partner', en: 'Someone told me that song is actually social commentary on young people leaving small towns.', vi: 'Có người bảo mình bài đó thực chất phản ánh xã hội về chuyện người trẻ rời bỏ thị trấn nhỏ đấy.' },
          { speaker: 'learner', en: 'That makes sense—beneath the upbeat rhythm, those poignant metaphors definitely evoke a universal sense of longing for home.', vi: 'Hợp lý quá—ẩn dưới nhịp điệu sôi động, những ẩn dụ sâu sắc đó gợi lên nỗi nhớ quê hương rất phổ quát.', hint: { vi: 'Dùng "poignant", "metaphors", "evoke".', en: 'Connect "poignant" metaphors to what the song "evokes".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w261-c1', label: { vi: 'Vận dụng từ vựng âm nhạc & văn hóa B2', en: 'B2 music & cultural vocabulary' }, description: { vi: 'Dùng chuẩn "arrangement", "artistic integrity", "bittersweet", "transcend", "poignant".', en: 'Used target musical and analytical terms accurately.' }, maxPoints: 5 },
        { id: 'w261-c2', label: { vi: 'Phân tích được tầng nghĩa ca từ & sân khấu', en: 'Analyzed lyrics & live impact' }, description: { vi: 'Kết nối được cảm xúc sân khấu với thông điệp xã hội ẩn sau ca từ.', en: 'Connected live energy with lyrical subtext and cultural roots.' }, maxPoints: 5 },
        { id: 'w261-c3', label: { vi: 'Phát âm chính xác & ngữ điệu tự nhiên', en: 'Accurate stress & natural enthusiasm' }, description: { vi: 'Phát âm đúng "poignant", "integrity", "transcend".', en: 'Clear pronunciation and engaging conversational flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_257_TO_261: LessonDay[] = [
  ...WEEK_257,
  ...WEEK_258,
  ...WEEK_259,
  ...WEEK_260,
  ...WEEK_261,
];
