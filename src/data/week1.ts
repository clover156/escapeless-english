import { LessonDay } from '../types/curriculum';

export const WEEK_1_LESSONS: LessonDay[] = [
  // =========================================================================
  // WEEK 1 · DAY 1
  // =========================================================================
  {
    id: 'a0-w1-d1',
    level: 'Level A0',
    weekNumber: 1,
    dayNumber: 1,
    dayOffset: 0,
    slug: 'week-1-day-1-hello',
    title: {
      vi: 'Chào hỏi & Giới thiệu tên',
      en: 'Hello & Introducing Your Name',
    },
    subtitle: {
      vi: 'Bước đầu tiên: nói câu chào tự nhiên và giới thiệu tên không ngập ngừng.',
      en: 'Your first step: greet naturally and say your name without hesitation.',
    },
    durationMinutes: 20,
    goal: {
      vi: 'Chào hỏi tự nhiên và nói được tên của bạn bằng 2 mẫu câu ngắn, rõ âm cuối.',
      en: 'Greet someone naturally and introduce your name using two clear, short patterns.',
    },
    intro: {
      vi: 'Ngày đầu tiên không cần học nhiều từ. Mục tiêu duy nhất của bạn là mở miệng nói to 2 câu giới thiệu tên thật mượt, giữ đúng âm /h/ và khép môi ở âm /m/ cuối từ name.',
      en: 'On Day 1, keep it light. Your only goal is to say two short name-introduction sentences out loud smoothly, with a clean /h/ sound and closed lips on the final /m/ in “name”.',
    },
    schedule: [
      { task: { vi: 'Học 3 từ cốt lõi & xem phiên âm IPA', en: 'Learn 3 core words & IPA' }, minutes: 4 },
      { task: { vi: 'Nghe audio mẫu & nhại theo (2 vòng)', en: 'Listen & shadow audio (2 rounds)' }, minutes: 8 },
      { task: { vi: 'Chỉnh phát âm /h/ và âm cuối /m/', en: 'Pronunciation check: /h/ & final /m/' }, minutes: 4 },
      { task: { vi: 'Thu âm voice message tự kiểm tra', en: 'Record voice memo & self-check' }, minutes: 4 },
    ],
    vocab: [
      {
        word: 'Hello',
        ipa: '/həˈloʊ/',
        meaningVi: 'Xin chào (lịch sự, dùng mọi tình huống)',
        exampleEn: 'Hello, my name is Linh.',
        exampleVi: 'Xin chào, tên mình là Linh.',
      },
      {
        word: 'Hi',
        ipa: '/haɪ/',
        meaningVi: 'Chào (thân thiện, gần gũi)',
        exampleEn: 'Hi, I’m Linh.',
        exampleVi: 'Chào bạn, mình là Linh.',
      },
      {
        word: 'Name',
        ipa: '/neɪm/',
        meaningVi: 'Tên',
        exampleEn: 'My name is Linh.',
        exampleVi: 'Tên mình là Linh.',
      },
    ],
    patterns: [
      {
        template: 'Hi, I’m [tên của bạn].',
        exampleEn: 'Hi, I’m Linh.',
        exampleVi: 'Chào bạn, mình là Linh.',
        note: {
          vi: 'Dùng hàng ngày với đồng nghiệp, bạn mới. Nối nhẹ “I’m” đọc gần như /aɪm/, khép môi ở cuối.',
          en: 'Everyday friendly greeting. Close your lips smoothly at the end of “I’m” (/aɪm/).',
        },
      },
      {
        template: 'Hello, my name is [tên của bạn].',
        exampleEn: 'Hello, my name is Linh.',
        exampleVi: 'Xin chào, tên mình là Linh.',
        note: {
          vi: 'Lịch sự hơn khi gặp lần đầu hoặc gọi điện công việc. Giữ âm /z/ nhẹ ở từ “is”.',
          en: 'Slightly more formal for first meetings. Keep a gentle /z/ vibration on “is”.',
        },
      },
    ],
    pronunciation: [
      {
        target: 'name',
        ipa: '/neɪm/',
        commonMistake: {
          vi: 'Hay đọc thiếu âm /m/ cuối thành “nê” hoặc đọc phẳng thành “nem”.',
          en: 'Dropping the final /m/ or flattening the vowel into “nem”.',
        },
        howToFix: {
          vi: 'Đọc nguyên âm đôi /eɪ/ (“nây”) rồi khép chặt hai môi lại để tạo âm mũi /m/ ngân nhẹ.',
          en: 'Glide through the /eɪ/ vowel, then gently close both lips to finish on /m/.',
        },
        practiceWords: ['name', 'I’m', 'same', 'time'],
      },
      {
        target: 'Hello / Hi',
        ipa: '/həˈloʊ/ · /haɪ/',
        commonMistake: {
          vi: 'Đọc chữ “Hello” nặng ở âm đầu (“HÉ-lô”) thay vì nhấn âm hai.',
          en: 'Stressing the first syllable instead of the second syllable in “Hello”.',
        },
        howToFix: {
          vi: 'Đẩy hơi nhẹ /h/, lướt nhanh “hə-”, rồi nhấn rõ và tròn môi ở “-LOʊ”.',
          en: 'Release soft breath on /h/, keep “hə-” light, and stress the rounded “-LOʊ”.',
        },
        practiceWords: ['Hello', 'Hi', 'Hey', 'How'],
      },
    ],
    audioFile: 'A0_W1_D1_Hello.mp3',
    audioSpeed: 0.85,
    audioVoiceNote: {
      vi: '1 giọng nữ US · tốc độ chậm 0.85x · nghỉ 3–4 giây sau mỗi câu để bạn nhại theo.',
      en: '1 US female voice · 0.85x slow pace · 3–4s pauses after each line for shadowing.',
    },
    audioScript: [
      { index: 1, speaker: 'A', text: 'Hello.', pauseAfterSec: 3 },
      { index: 2, speaker: 'A', text: 'Hello.', pauseAfterSec: 3 },
      { index: 3, speaker: 'A', text: 'Hi.', pauseAfterSec: 3 },
      { index: 4, speaker: 'A', text: 'Hi.', pauseAfterSec: 3 },
      { index: 5, speaker: 'A', text: 'Name.', pauseAfterSec: 3 },
      { index: 6, speaker: 'A', text: 'Name.', pauseAfterSec: 3 },
      { index: 7, speaker: 'A', text: "Hi, I'm Linh.", pauseAfterSec: 4 },
      { index: 8, speaker: 'A', text: "Hi, I'm Linh.", pauseAfterSec: 4 },
      { index: 9, speaker: 'A', text: 'Hello, my name is Linh.', pauseAfterSec: 4 },
      { index: 10, speaker: 'A', text: 'Hello, my name is Linh.', pauseAfterSec: 4 },
      { index: 11, speaker: 'A', text: "Hi, I'm Linh.", pauseAfterSec: 3 },
      { index: 12, speaker: 'A', text: 'Hello, my name is Linh.', pauseAfterSec: 0 },
    ],
    dailyMission: {
      steps: [
        {
          vi: 'Bấm nghe phần Audio ở mục 02 và nhại theo trong khoảng nghỉ 2 lượt liên tiếp.',
          en: 'Play the audio in Section 02 above and shadow during every pause for 2 full rounds.',
        },
        {
          vi: 'Thay “Linh” bằng tên thật của bạn, nói to trước gương 5 lần.',
          en: 'Replace “Linh” with your own name and speak out loud 5 times.',
        },
        {
          vi: 'Thu một đoạn voice message ngắn bằng trình ghi âm bên dưới và nghe lại xem âm /m/ trong “name” đã rõ chưa.',
          en: 'Record a short voice message below and listen back to check your final /m/ in “name”.',
        },
      ],
      voicePromptEn: 'Hi, I’m [Your Name]. Hello, my name is [Your Name].',
      voicePromptVi: 'Thử thu âm cả 2 mẫu câu với tên thật của bạn rồi nghe lại ngay bên dưới.',
      nextDayTeaser: {
        vi: 'Ngày mai (Day 2): Nói quốc tịch và thành phố bạn đang sống.',
        en: 'Tomorrow (Day 2): Say where you are from and which city you live in.',
      },
    },
  },

  // =========================================================================
  // WEEK 1 · DAY 2
  // =========================================================================
  {
    id: 'a0-w1-d2',
    level: 'Level A0',
    weekNumber: 1,
    dayNumber: 2,
    dayOffset: 1,
    slug: 'week-1-day-2-origin',
    title: {
      vi: 'Quê quán & Nơi bạn sống',
      en: 'Origin & Where You Live',
    },
    subtitle: {
      vi: 'Giới thiệu bạn đến từ đâu và đang sống ở thành phố nào.',
      en: 'Tell people where you are from and which city you currently live in.',
    },
    durationMinutes: 25,
    goal: {
      vi: 'Nói trôi chảy 2 câu về quê quán và nơi ở hiện tại, phát âm chuẩn âm /v/ trong “live” và “Vietnam”.',
      en: 'Fluently state your hometown and current city with a clean /v/ sound in “live” and “Vietnam”.',
    },
    intro: {
      vi: 'Hôm nay bạn ghép thêm thông tin quê quán ngay sau câu chào của Day 1. Điểm cần để ý nhất là sự khác biệt giữa “I’m from…” (quê quán/đất nước) và “I live in…” (nơi đang sống).',
      en: 'Today you build directly on Day 1. Pay attention to the clear distinction between “I’m from…” (origin) and “I live in…” (current residence).',
    },
    schedule: [
      { task: { vi: 'Học 5 từ vựng quốc tịch & nơi ở', en: 'Learn 5 origin & city words' }, minutes: 5 },
      { task: { vi: 'Nghe audio mẫu trên web & nhại theo', en: 'Listen & shadow the web audio' }, minutes: 10 },
      { task: { vi: 'Luyện âm /v/ cuối từ “live”', en: 'Drill final /v/ sound in “live”' }, minutes: 5 },
      { task: { vi: 'Ghép 3 câu (Day 1 + Day 2) và thu âm', en: 'Combine Day 1 + Day 2 & record' }, minutes: 5 },
    ],
    vocab: [
      {
        word: 'from',
        ipa: '/frʌm/',
        meaningVi: 'từ (đến từ đâu)',
        exampleEn: 'I’m from Vietnam.',
        exampleVi: 'Mình đến từ Việt Nam.',
      },
      {
        word: 'Vietnam',
        ipa: '/ˌvjetˈnæm/',
        meaningVi: 'Việt Nam',
        exampleEn: 'I’m from Da Nang, Vietnam.',
        exampleVi: 'Mình đến từ Đà Nẵng, Việt Nam.',
      },
      {
        word: 'Vietnamese',
        ipa: '/ˌvjet.nəˈmiːz/',
        meaningVi: 'người Việt Nam / tiếng Việt',
        exampleEn: 'I’m Vietnamese.',
        exampleVi: 'Mình là người Việt Nam.',
      },
      {
        word: 'live',
        ipa: '/lɪv/',
        meaningVi: 'sống (ở đâu)',
        exampleEn: 'I live in Ho Chi Minh City.',
        exampleVi: 'Mình sống ở TP. Hồ Chí Minh.',
      },
      {
        word: 'city',
        ipa: '/ˈsɪt̬.i/',
        meaningVi: 'thành phố',
        exampleEn: 'It is a big city.',
        exampleVi: 'Đó là một thành phố lớn.',
      },
    ],
    patterns: [
      {
        template: 'I’m from [đất nước / quê quán].',
        exampleEn: 'I’m from Vietnam.',
        exampleVi: 'Mình đến từ Việt Nam.',
        note: {
          vi: 'Có thể thêm tỉnh/thành trước Vietnam: “I’m from Hue, Vietnam.”',
          en: 'You can add your hometown before the country: “I’m from Hue, Vietnam.”',
        },
      },
      {
        template: 'I live in [thành phố].',
        exampleEn: 'I live in Ho Chi Minh City.',
        exampleVi: 'Mình sống ở TP. Hồ Chí Minh.',
        note: {
          vi: 'Không thêm “am” trước “live”. Nói “I live in…”, không nói “I am live in…”.',
          en: 'Do not add “am” before “live”. Say “I live in…”, never “I am live in…”.',
        },
      },
    ],
    pronunciation: [
      {
        target: 'live',
        ipa: '/lɪv/',
        commonMistake: {
          vi: 'Đọc thành “líp” (/lɪp/) hoặc kéo dài thành “leave” (/liːv/ – rời đi).',
          en: 'Saying /lɪp/ or stretching the vowel into “leave” (/liːv/).',
        },
        howToFix: {
          vi: 'Đọc nguyên âm /ɪ/ ngắn gọn, sau đó răng trên chạm nhẹ môi dưới và rung cổ họng tạo âm /v/.',
          en: 'Keep the /ɪ/ vowel short, then touch your top teeth lightly to your bottom lip with voice for /v/.',
        },
        practiceWords: ['live', 'love', 'five', 'Vietnam'],
      },
    ],
    audioFile: 'A0_W1_D2_Origin.mp3',
    audioSpeed: 0.85,
    audioVoiceNote: {
      vi: '1 giọng nữ US · tốc độ 0.85x · nghỉ 3–4 giây để bạn lặp lại rõ âm /v/.',
      en: '1 US female voice · 0.85x slow pace · 3–4s pauses to focus on the /v/ ending.',
    },
    audioScript: [
      { index: 1, speaker: 'A', text: 'From.', pauseAfterSec: 3 },
      { index: 2, speaker: 'A', text: 'Vietnam.', pauseAfterSec: 3 },
      { index: 3, speaker: 'A', text: 'Vietnamese.', pauseAfterSec: 3 },
      { index: 4, speaker: 'A', text: 'Live.', pauseAfterSec: 3 },
      { index: 5, speaker: 'A', text: 'Live.', pauseAfterSec: 3 },
      { index: 6, speaker: 'A', text: "I'm from Vietnam.", pauseAfterSec: 4 },
      { index: 7, speaker: 'A', text: "I'm from Vietnam.", pauseAfterSec: 4 },
      { index: 8, speaker: 'A', text: 'I live in Ho Chi Minh City.', pauseAfterSec: 4 },
      { index: 9, speaker: 'A', text: 'I live in Ho Chi Minh City.', pauseAfterSec: 4 },
      { index: 10, speaker: 'A', text: "Hi, I'm Linh. I'm from Vietnam. I live in Ho Chi Minh City.", pauseAfterSec: 0 },
    ],
    dailyMission: {
      steps: [
        {
          vi: 'Nhại theo toàn bộ phần Audio ở mục 02, đặc biệt để ý răng chạm môi khi nói “live”.',
          en: 'Shadow the full audio in Section 02, checking that your top teeth touch your lower lip on “live”.',
        },
        {
          vi: 'Ghép 3 câu thật về bản thân: tên + quê quán + nơi đang sống.',
          en: 'Combine 3 true sentences about yourself: name + origin + current city.',
        },
        {
          vi: 'Thu âm và nghe lại, kiểm tra chắc chắn bạn không nói nhầm thành “I am live in…”.',
          en: 'Record yourself and verify you say “I live in…” (without “am”).',
        },
      ],
      voicePromptEn: "Hi, I'm [Name]. I'm from Vietnam. I live in [Your City].",
      voicePromptVi: 'Nói liền mạch 3 câu về tên, quê quán và thành phố bạn đang ở.',
      nextDayTeaser: {
        vi: 'Ngày mai (Day 3): Số đếm 1–50 và nói tuổi tự nhiên với “years old”.',
        en: 'Tomorrow (Day 3): Numbers 1–50 and saying your age cleanly with “years old”.',
      },
    },
  },

  // =========================================================================
  // WEEK 1 · DAY 3
  // =========================================================================
  {
    id: 'a0-w1-d3',
    level: 'Level A0',
    weekNumber: 1,
    dayNumber: 3,
    dayOffset: 2,
    slug: 'week-1-day-3-numbers',
    title: {
      vi: 'Số đếm & Nói tuổi',
      en: 'Numbers & Saying Your Age',
    },
    subtitle: {
      vi: 'Phân biệt -teen / -ty và nói tuổi bằng “I’m … years old” không quên âm -s.',
      en: 'Distinguish -teen vs -ty and state your age cleanly without dropping the -s in “years”.',
    },
    durationMinutes: 25,
    goal: {
      vi: 'Đếm số từ 1 đến 40, nói đúng tuổi của mình và phân biệt cặp 13/30, 14/40, 15/50.',
      en: 'Count 1–40, say your age accurately, and hear the stress difference between 13/30, 14/40, and 15/50.',
    },
    intro: {
      vi: 'Trong tiếng Anh, nói tuổi dùng động từ to be (“I’m 26”), tuyệt đối không dùng “have”. Hôm nay bạn luyện nói tuổi kèm âm nối mượt ở “years old”.',
      en: 'In English, age uses “be” (“I’m 26”), never “have”. Today you will master the smooth link between “years” and “old”.',
    },
    schedule: [
      { task: { vi: 'Ôn số đếm 1–40 & cặp dễ nhầm (-teen/-ty)', en: 'Review numbers 1–40 & -teen/-ty pairs' }, minutes: 6 },
      { task: { vi: 'Nghe audio đếm số trên web & nhại theo', en: 'Listen & shadow the numbers audio' }, minutes: 9 },
      { task: { vi: 'Luyện cụm “years old” có âm /z/ và /d/', en: 'Pronunciation focus: “years old”' }, minutes: 5 },
      { task: { vi: 'Thu âm 4 câu giới thiệu (Tên + Nơi ở + Tuổi)', en: 'Record 4-sentence self-intro' }, minutes: 5 },
    ],
    vocab: [
      {
        word: 'twenty',
        ipa: '/ˈtwen.t̬i/',
        meaningVi: '20',
        exampleEn: 'I’m twenty-five years old.',
        exampleVi: 'Mình 25 tuổi.',
      },
      {
        word: 'thirty',
        ipa: '/ˈθɜːr.t̬i/',
        meaningVi: '30',
        exampleEn: 'My brother is thirty.',
        exampleVi: 'Anh trai mình 30 tuổi.',
      },
      {
        word: 'fifteen / fifty',
        ipa: '/ˌfɪfˈtiːn/ · /ˈfɪf.ti/',
        meaningVi: '15 (nhấn âm 2) / 50 (nhấn âm 1)',
        exampleEn: 'Fifteen minutes, fifty people.',
        exampleVi: '15 phút, 50 người.',
      },
      {
        word: 'years old',
        ipa: '/jɪrz oʊld/',
        meaningVi: 'tuổi',
        exampleEn: 'I’m twenty-six years old.',
        exampleVi: 'Mình 26 tuổi.',
      },
      {
        word: 'How old are you?',
        ipa: '/haʊ oʊld ɑːr juː/',
        meaningVi: 'Bạn bao nhiêu tuổi?',
        exampleEn: 'How old are you? — I’m twenty-six.',
        exampleVi: 'Bạn bao nhiêu tuổi? — Mình 26.',
      },
    ],
    patterns: [
      {
        template: 'I’m [số tuổi] years old.',
        exampleEn: 'I’m twenty-six years old.',
        exampleVi: 'Mình 26 tuổi.',
        note: {
          vi: 'Nối âm /z/ của “years” sang “old” nghe như “year-zold”. Trong giao tiếp thân mật có thể nói gọn: “I’m twenty-six.”',
          en: 'Link the /z/ of “years” into “old” (“year-zold”). In casual speech, “I’m twenty-six” is also natural.',
        },
      },
      {
        template: 'I’m [số tuổi].',
        exampleEn: 'I’m twenty-six.',
        exampleVi: 'Mình 26 tuổi (cách nói ngắn gọn).',
        note: {
          vi: 'Chỉ dùng số, KHÔNG nói “I’m 26 years.” (nếu có “years” thì phải có “old”).',
          en: 'Either say “I’m 26” or “I’m 26 years old”—never stop at “I’m 26 years”.',
        },
      },
    ],
    pronunciation: [
      {
        target: 'years old',
        ipa: '/jɪrz oʊld/',
        commonMistake: {
          vi: 'Quên âm /z/ ở “years” (đọc thành “dia âu”) và bỏ mất âm /l/ + /d/ ở cuối “old”.',
          en: 'Dropping the /z/ in “years” and omitting the final /ld/ cluster in “old”.',
        },
        howToFix: {
          vi: 'Kéo âm /z/ nhẹ ở cuối “years”, nối sang “old”, nâng đầu lưỡi chạm lợi trên cho /l/ rồi bật nhẹ /d/.',
          en: 'Buzz a soft /z/ at the end of “years”, glide into “old”, touch your tongue tip behind top teeth for /l/, then release /d/.',
        },
        practiceWords: ['years', 'old', 'years old', 'cold'],
      },
    ],
    audioFile: 'A0_W1_D3_Numbers.mp3',
    audioSpeed: 0.85,
    audioVoiceNote: {
      vi: '1 giọng nữ US · tốc độ 0.85x · tập trung nhịp nhấn -teen / -ty và nối âm “years old”.',
      en: '1 US female voice · 0.85x pace · focuses on -teen/-ty stress and linking “years old”.',
    },
    audioScript: [
      { index: 1, speaker: 'A', text: 'Thirteen. Thirty.', pauseAfterSec: 3 },
      { index: 2, speaker: 'A', text: 'Fourteen. Forty.', pauseAfterSec: 3 },
      { index: 3, speaker: 'A', text: 'Fifteen. Fifty.', pauseAfterSec: 3 },
      { index: 4, speaker: 'A', text: 'Twenty-five.', pauseAfterSec: 3 },
      { index: 5, speaker: 'A', text: 'Years old.', pauseAfterSec: 3 },
      { index: 6, speaker: 'A', text: 'Years old.', pauseAfterSec: 3 },
      { index: 7, speaker: 'A', text: "I'm twenty-six years old.", pauseAfterSec: 4 },
      { index: 8, speaker: 'A', text: "I'm twenty-six years old.", pauseAfterSec: 4 },
      { index: 9, speaker: 'A', text: 'How old are you?', pauseAfterSec: 4 },
      { index: 10, speaker: 'A', text: "I'm twenty-six.", pauseAfterSec: 0 },
    ],
    dailyMission: {
      steps: [
        {
          vi: 'Đọc to 3 cặp số 13/30, 14/40, 15/50 theo audio để tai phân biệt rõ trọng âm.',
          en: 'Read aloud 13/30, 14/40, and 15/50 with the audio to lock in syllable stress.',
        },
        {
          vi: 'Nói tuổi thật của bạn 5 lần bằng mẫu “I’m … years old.”, chú ý nối âm /z/.',
          en: 'Say your real age 5 times using “I’m … years old.”, linking the /z/ sound.',
        },
        {
          vi: 'Thu âm đoạn 4 câu: Chào + Tên + Nơi sống + Tuổi.',
          en: 'Record a 4-sentence intro: Greeting + Name + City + Age.',
        },
      ],
      voicePromptEn: "Hi, I'm [Name]. I'm from Vietnam. I live in [City]. I'm [Age] years old.",
      voicePromptVi: 'Nói liền 4 câu không ngắt quãng quá lâu giữa các câu.',
      nextDayTeaser: {
        vi: 'Ngày mai (Day 4): Nói nghề nghiệp & nơi làm việc với a / an.',
        en: 'Tomorrow (Day 4): Talk about your job and workplace with a / an.',
      },
    },
  },

  // =========================================================================
  // WEEK 1 · DAY 4
  // =========================================================================
  {
    id: 'a0-w1-d4',
    level: 'Level A0',
    weekNumber: 1,
    dayNumber: 4,
    dayOffset: 3,
    slug: 'week-1-day-4-job',
    title: {
      vi: 'Nghề nghiệp & Công việc',
      en: 'Jobs & What You Do',
    },
    subtitle: {
      vi: 'Giới thiệu nghề nghiệp bằng I’m a/an… và nơi làm việc bằng I work at/in…',
      en: 'Describe your job with “I’m a/an…” and workplace with “I work at/in…”.',
    },
    durationMinutes: 25,
    goal: {
      vi: 'Trả lời tự nhiên câu hỏi “What do you do?” với đúng mạo từ a/an và âm cuối /k/ trong “work”.',
      en: 'Answer “What do you do?” naturally using “a/an” and a crisp /k/ ending on “work”.',
    },
    intro: {
      vi: 'Người bản xứ rất hay hỏi “What do you do?” nghĩa là “Bạn làm nghề gì?”. Khi trả lời bằng tiếng Anh, nhớ luôn có mạo từ “a” hoặc “an” trước tên nghề số ít.',
      en: 'Native speakers ask “What do you do?” to mean “What is your job?”. Always remember to include “a” or “an” before a singular job title.',
    },
    schedule: [
      { task: { vi: 'Học 6 từ nghề nghiệp phổ biến', en: 'Learn 6 common job words' }, minutes: 5 },
      { task: { vi: 'Nghe audio hỏi nghề nghiệp trên web & nhại theo', en: 'Listen & shadow the job dialogue' }, minutes: 10 },
      { task: { vi: 'Phân biệt a / an & luyện âm cuối /k/', en: 'Check a/an rule & final /k/ in “work”' }, minutes: 5 },
      { task: { vi: 'Thu âm câu trả lời cho “What do you do?”', en: 'Record your answer to “What do you do?”' }, minutes: 5 },
    ],
    vocab: [
      {
        word: 'office worker',
        ipa: '/ˈɑː.fɪs ˈwɜːr.kɚ/',
        meaningVi: 'nhân viên văn phòng',
        exampleEn: 'I’m an office worker.',
        exampleVi: 'Mình là nhân viên văn phòng.',
      },
      {
        word: 'designer',
        ipa: '/dɪˈzaɪ.nɚ/',
        meaningVi: 'nhà thiết kế',
        exampleEn: 'I’m a designer.',
        exampleVi: 'Mình là designer.',
      },
      {
        word: 'student',
        ipa: '/ˈstuː.dənt/',
        meaningVi: 'sinh viên / học sinh',
        exampleEn: 'I’m a student.',
        exampleVi: 'Mình là sinh viên.',
      },
      {
        word: 'teacher',
        ipa: '/ˈtiː.tʃɚ/',
        meaningVi: 'giáo viên',
        exampleEn: 'She is a teacher.',
        exampleVi: 'Cô ấy là giáo viên.',
      },
      {
        word: 'company',
        ipa: '/ˈkʌm.pə.ni/',
        meaningVi: 'công ty',
        exampleEn: 'I work at a tech company.',
        exampleVi: 'Mình làm ở một công ty công nghệ.',
      },
      {
        word: 'work',
        ipa: '/wɜːrk/',
        meaningVi: 'làm việc',
        exampleEn: 'I work from home.',
        exampleVi: 'Mình làm việc từ xa tại nhà.',
      },
    ],
    patterns: [
      {
        template: 'I’m a / an [nghề nghiệp].',
        exampleEn: 'I’m an office worker. / I’m a designer.',
        exampleVi: 'Mình là nhân viên văn phòng. / Mình là nhà thiết kế.',
        note: {
          vi: 'Dùng “an” trước âm nguyên âm (an office worker, an engineer); dùng “a” trước âm phụ âm (a designer, a teacher).',
          en: 'Use “an” before vowel sounds (an office worker, an engineer) and “a” before consonant sounds (a designer, a teacher).',
        },
      },
      {
        template: 'I work at [công ty/nơi làm] / I work in [lĩnh vực].',
        exampleEn: 'I work at a small company in District 1.',
        exampleVi: 'Mình làm ở một công ty nhỏ tại Quận 1.',
        note: {
          vi: 'Không thêm “am” trước “work”. Nói “I work…”, không nói “I am work…”.',
          en: 'Never say “I am work…”. Simply say “I work at…” or “I work in…”.',
        },
      },
    ],
    pronunciation: [
      {
        target: 'work',
        ipa: '/wɜːrk/',
        commonMistake: {
          vi: 'Đọc giống “walk” (đi bộ, /wɔːk/) hoặc nuốt mất âm /k/ cuối.',
          en: 'Pronouncing it like “walk” (/wɔːk/) or dropping the final /k/.',
        },
        howToFix: {
          vi: 'Tròn môi nhẹ ở /w/, cuộn nhẹ đầu lưỡi cho /ɜːr/ rồi bật gọn âm /k/ ở cuối.',
          en: 'Start with rounded lips /w/, pull the tongue slightly back for /ɜːr/, and tap a light /k/.',
        },
        practiceWords: ['work', 'worker', 'word', 'world'],
      },
    ],
    audioFile: 'A0_W1_D4_Job.mp3',
    audioSpeed: 0.85,
    audioVoiceNote: {
      vi: '1 giọng nữ US · tốc độ 0.85x · luyện nhấn câu hỏi “What do you do?” và câu trả lời.',
      en: '1 US female voice · 0.85x pace · drills “What do you do?” and crisp job answers.',
    },
    audioScript: [
      { index: 1, speaker: 'A', text: 'Work.', pauseAfterSec: 3 },
      { index: 2, speaker: 'A', text: 'Office worker.', pauseAfterSec: 3 },
      { index: 3, speaker: 'A', text: 'Designer.', pauseAfterSec: 3 },
      { index: 4, speaker: 'A', text: 'What do you do?', pauseAfterSec: 4 },
      { index: 5, speaker: 'A', text: 'What do you do?', pauseAfterSec: 4 },
      { index: 6, speaker: 'A', text: "I'm a designer.", pauseAfterSec: 4 },
      { index: 7, speaker: 'A', text: "I'm an office worker.", pauseAfterSec: 4 },
      { index: 8, speaker: 'A', text: 'I work at a company in Ho Chi Minh City.', pauseAfterSec: 4 },
      { index: 9, speaker: 'A', text: "I'm a designer. I work from home.", pauseAfterSec: 0 },
    ],
    dailyMission: {
      steps: [
        {
          vi: 'Chọn đúng danh từ nghề nghiệp của bạn (dùng “a” hay “an”?) và tập nói 5 lần.',
          en: 'Pick your own job title (check a vs an) and say it aloud 5 times.',
        },
        {
          vi: 'Nghe câu “What do you do?” trong audio rồi trả lời ngay 2 câu (nghề + nơi làm).',
          en: 'Listen to “What do you do?” in the audio and answer with 2 sentences (job + workplace).',
        },
        {
          vi: 'Thu âm voice message và kiểm tra xem bạn đã bật âm /k/ ở “work” chưa.',
          en: 'Record your voice and check for the crisp /k/ ending on “work”.',
        },
      ],
      voicePromptEn: "I'm a/an [Your Job]. I work at [Your Workplace].",
      voicePromptVi: 'Thử trả lời nhanh cho câu hỏi: What do you do?',
      nextDayTeaser: {
        vi: 'Ngày mai (Day 5): Ghép trọn bài tự giới thiệu 5 câu như người thật.',
        en: 'Tomorrow (Day 5): Put everything together into a smooth 5-sentence self-introduction.',
      },
    },
  },

  // =========================================================================
  // WEEK 1 · DAY 5
  // =========================================================================
  {
    id: 'a0-w1-d5',
    level: 'Level A0',
    weekNumber: 1,
    dayNumber: 5,
    dayOffset: 4,
    slug: 'week-1-day-5-full-intro',
    title: {
      vi: 'Ghép bài Tự giới thiệu Hoàn chỉnh',
      en: 'Putting It All Together (Full Intro)',
    },
    subtitle: {
      vi: 'Nói trọn vẹn đoạn giới thiệu bản thân 5 câu tự nhiên kèm lời kết “Nice to meet you.”',
      en: 'Deliver a smooth 5-sentence self-introduction finished with “Nice to meet you.”',
    },
    durationMinutes: 25,
    goal: {
      vi: 'Nói liền mạch cả 5 câu giới thiệu bản thân trong 15–20 giây mà không cần nhìn giấy.',
      en: 'Speak a complete 5-sentence introduction in 15–20 seconds without reading notes.',
    },
    intro: {
      vi: 'Bạn đã đi qua 4 mảnh ghép (Tên, Quê quán/Nơi ở, Tuổi, Công việc). Hôm nay là lúc ghép thành một đoạn giới thiệu mượt mà có ngữ điệu, dừng nghỉ tự nhiên và kết bằng “Nice to meet you!”.',
      en: 'You now have all 4 building blocks (Name, Origin/City, Age, Job). Today we connect them into one natural paragraph with steady rhythm and a warm closing: “Nice to meet you!”.',
    },
    schedule: [
      { task: { vi: 'Nghe đoạn mẫu tổng hợp trên web (2 tốc độ)', en: 'Listen to the review audio (slow & normal)' }, minutes: 6 },
      { task: { vi: 'Nhại theo từng câu rồi nối cả đoạn', en: 'Shadow sentence-by-sentence, then full block' }, minutes: 9 },
      { task: { vi: 'Viết bản giới thiệu thật của riêng bạn', en: 'Personalize your own 5-sentence script' }, minutes: 5 },
      { task: { vi: 'Thu âm không nhìn chữ & tự nghe lại', en: 'Record without looking at notes & review' }, minutes: 5 },
    ],
    vocab: [
      {
        word: 'Nice to meet you',
        ipa: '/naɪs tə miːt juː/',
        meaningVi: 'Rất vui được gặp bạn',
        exampleEn: 'Hi, I’m Linh. Nice to meet you!',
        exampleVi: 'Chào bạn, mình là Linh. Rất vui được gặp bạn!',
      },
      {
        word: 'Nice to meet you too',
        ipa: '/naɪs tə miːt juː tuː/',
        meaningVi: 'Mình cũng rất vui được gặp bạn',
        exampleEn: 'Nice to meet you, Linh! — Nice to meet you too.',
        exampleVi: 'Rất vui được gặp Linh! — Mình cũng vậy.',
      },
      {
        word: 'actually',
        ipa: '/ˈæk.tʃu.ə.li/',
        meaningVi: 'thực ra là (dùng nối ý tự nhiên)',
        exampleEn: 'I’m from Hue, actually, but I live in Da Nang.',
        exampleVi: 'Thực ra mình quê ở Huế, nhưng đang sống ở Đà Nẵng.',
      },
    ],
    patterns: [
      {
        template: 'Khung 5 câu chuẩn: Chào + Tên → Quê quán/Nơi ở → Tuổi → Công việc → Nice to meet you.',
        exampleEn:
          "Hi! My name is Linh. I'm from Vietnam, and I live in Ho Chi Minh City. I'm twenty-six years old. I'm a designer at a small company. Nice to meet you!",
        exampleVi:
          'Chào bạn! Tên mình là Linh. Mình đến từ Việt Nam và đang sống ở TP. Hồ Chí Minh. Mình 26 tuổi. Mình là designer tại một công ty nhỏ. Rất vui được gặp bạn!',
        note: {
          vi: 'Nghỉ nửa nhịp ở dấu phẩy và dấu chấm để giọng tự nhiên, đừng đọc đều đều một hơi.',
          en: 'Take a brief breath at commas and periods so your voice sounds conversational rather than rushed.',
        },
      },
    ],
    pronunciation: [
      {
        target: 'Nice to meet you',
        ipa: '/naɪs tə miːt juː/',
        commonMistake: {
          vi: 'Quên âm /s/ ở “nice” và đọc “to” quá nặng thành “tu”.',
          en: 'Dropping the /s/ in “nice” and over-stressing “to”.',
        },
        howToFix: {
          vi: 'Giữ rõ /s/ ở “nice”, lướt nhẹ “to” thành /tə/, và nhấn vào “NICE” và “MEET”.',
          en: 'Keep /s/ clear on “nice”, reduce “to” to /tə/, and stress “NICE” and “MEET”.',
        },
        practiceWords: ['nice', 'meet', 'meet you', 'too'],
      },
    ],
    audioFile: 'A0_W1_D5_Full.mp3',
    audioSpeed: 0.9,
    audioVoiceNote: {
      vi: '1 giọng nữ US · tốc độ 0.9x · chia thành các khối dưới 130 ký tự, nối mượt thành đoạn hoàn chỉnh.',
      en: '1 US female voice · 0.9x pace · segmented under 130 chars per block for clean TTSMaker export.',
    },
    audioScript: [
      { index: 1, speaker: 'A', text: "Hi! My name is Linh. I'm from Vietnam, and I live in Ho Chi Minh City.", pauseAfterSec: 4 },
      { index: 2, speaker: 'A', text: "I'm twenty-six years old. I'm a designer at a small company. Nice to meet you!", pauseAfterSec: 4 },
      { index: 3, speaker: 'A', text: "Hi! My name is Linh. I'm from Vietnam, and I live in Ho Chi Minh City.", pauseAfterSec: 1 },
      { index: 4, speaker: 'A', text: "I'm twenty-six years old. I'm a designer at a small company. Nice to meet you!", pauseAfterSec: 0 },
    ],
    dailyMission: {
      steps: [
        {
          vi: 'Nghe đoạn mẫu của Linh 2 lần, chú ý chỗ nhấn giọng ở tên, thành phố và nghề nghiệp.',
          en: 'Listen to Linh’s model twice, noticing emphasis on name, city, and job.',
        },
        {
          vi: 'Tự đọc bản của bạn 3 lần có nhìn chữ, sau đó gấp/che màn hình và nói 2 lần không nhìn.',
          en: 'Read your personal version 3 times with notes, then say it twice from memory.',
        },
        {
          vi: 'Thu âm bản hoàn chỉnh (15–20 giây) và so nhịp nói với audio mẫu.',
          en: 'Record your full 15–20 second intro and compare pacing against the audio model.',
        },
      ],
      voicePromptEn:
        "Hi! My name is [Name]. I'm from Vietnam, and I live in [City]. I'm [Age] years old. I'm a/an [Job]. Nice to meet you!",
      voicePromptVi: 'Bấm ghi âm và nói trọn 5 câu giới thiệu của riêng bạn.',
      nextDayTeaser: {
        vi: 'Ngày mai (Day 6): Ôn tập phản xạ nhanh 6 giây & Checklist chỉnh phát âm.',
        en: 'Tomorrow (Day 6): 6-second Speed Q&A Drill & Pronunciation Clinic Checklist.',
      },
    },
  },

  // =========================================================================
  // WEEK 1 · DAY 6 (Self-Study Speed Drill + Pronunciation Clinic)
  // =========================================================================
  {
    id: 'a0-w1-d6',
    level: 'Level A0',
    weekNumber: 1,
    dayNumber: 6,
    dayOffset: 5,
    slug: 'week-1-day-6-review-drill',
    title: {
      vi: 'Ôn tập & Phản xạ tốc độ cao',
      en: 'Review, Speed Drill & Pronunciation Clinic',
    },
    subtitle: {
      vi: 'Luyện phản xạ trả lời trong 6 giây và tự rà lỗi phát âm 3 từ hay sai nhất: name, live, years old.',
      en: 'Train 6-second spoken reflexes and audit your pronunciation on “name”, “live”, and “years old”.',
    },
    durationMinutes: 25,
    goal: {
      vi: 'Nghe câu hỏi bất kỳ về bản thân và bật ra câu trả lời trọn vẹn trong vòng 6 giây, sửa dứt điểm 3 lỗi phát âm Week 1.',
      en: 'Respond to any personal introduction question within 6 seconds and fix the top 3 Week 1 pronunciation slips.',
    },
    intro: {
      vi: 'Trong lớp 1-on-1, Day 6 là buổi Pronunciation Clinic. Ở bản tự học này, mình thiết kế sẵn bài Speed Drill có đồng hồ đếm ngược 6 giây và bảng Checklist phát âm để bạn tự luyện cực hiệu quả tại nhà.',
      en: 'In 1-on-1 classes, Day 6 is Pronunciation Clinic. For self-study, use the built-in 6-second Speed Drill and interactive Pronunciation Checklist below to sharpen accuracy on your own.',
    },
    schedule: [
      { task: { vi: 'Kiểm tra Checklist 3 từ dễ sai (name, live, years old)', en: 'Audit Pronunciation Checklist (name, live, years old)' }, minutes: 8 },
      { task: { vi: 'Chạy bài tập Speed Q&A Drill (6 giây/câu)', en: 'Run 6-second Speed Q&A Drill (2 rounds)' }, minutes: 12 },
      { task: { vi: 'Thu âm trả lời 5 câu liên tiếp', en: 'Record rapid answers to all 5 questions' }, minutes: 5 },
    ],
    vocab: [
      {
        word: 'What’s your name?',
        ipa: '/wʌts jʊr neɪm/',
        meaningVi: 'Tên bạn là gì?',
        exampleEn: 'What’s your name? — I’m Linh.',
        exampleVi: 'Tên bạn là gì? — Mình là Linh.',
      },
      {
        word: 'Where are you from?',
        ipa: '/wer ɑːr juː frʌm/',
        meaningVi: 'Bạn đến từ đâu?',
        exampleEn: 'Where are you from? — I’m from Vietnam.',
        exampleVi: 'Bạn đến từ đâu? — Mình từ Việt Nam.',
      },
      {
        word: 'Where do you live?',
        ipa: '/wer duː juː lɪv/',
        meaningVi: 'Bạn sống ở đâu?',
        exampleEn: 'Where do you live? — I live in Da Nang.',
        exampleVi: 'Bạn sống ở đâu? — Mình sống ở Đà Nẵng.',
      },
      {
        word: 'What do you do?',
        ipa: '/wʌt duː juː duː/',
        meaningVi: 'Bạn làm nghề gì?',
        exampleEn: 'What do you do? — I’m a designer.',
        exampleVi: 'Bạn làm nghề gì? — Mình là designer.',
      },
    ],
    patterns: [
      {
        template: 'Quy tắc phản xạ 6 giây: Nghe từ khóa → Bật ra cả câu đầy đủ.',
        exampleEn: '“Where do you live?” → “I live in Ho Chi Minh City.”',
        exampleVi: 'Nghe “live” → trả lời cả câu “I live in…”, tránh chỉ đáp một từ cụt lủn.',
        note: {
          vi: 'Trả lời nguyên câu giúp miệng quen cấu trúc ngữ pháp mà không cần dịch trong đầu.',
          en: 'Answering in full sentences builds muscle memory so you stop translating word-by-word.',
        },
      },
    ],
    pronunciation: [
      {
        target: 'name',
        ipa: '/neɪm/',
        commonMistake: {
          vi: 'Đọc thiếu âm mũi /m/ hoặc không trượt nguyên âm /eɪ/.',
          en: 'Dropping the final /m/ or flattening the /eɪ/ diphthong.',
        },
        howToFix: {
          vi: 'Khép môi dứt khoát ở cuối từ, cảm nhận hơi rung nhẹ ở mũi.',
          en: 'Close lips firmly on /m/ and feel a gentle hum in your nose.',
        },
        practiceWords: ['name', 'my name is', 'I’m'],
      },
      {
        target: 'live',
        ipa: '/lɪv/',
        commonMistake: {
          vi: 'Đọc thành “líp” (/p/) hoặc “leave” (/iː/).',
          en: 'Saying /lɪp/ or stretching into “leave” (/liːv/).',
        },
        howToFix: {
          vi: 'Nguyên âm /ɪ/ ngắn, răng trên chạm nhẹ môi dưới có rung cổ họng (/v/).',
          en: 'Short /ɪ/ + voiced /v/ (top teeth lightly touching bottom lip).',
        },
        practiceWords: ['live', 'I live in', 'Vietnam'],
      },
      {
        target: 'years old',
        ipa: '/jɪrz oʊld/',
        commonMistake: {
          vi: 'Mất âm /z/ cuối “years” và mất âm /ld/ cuối “old”.',
          en: 'Missing /z/ on “years” and final /ld/ on “old”.',
        },
        howToFix: {
          vi: 'Đọc nối “year-zold”, lưỡi chạm lợi trên cho /l/ rồi bật nhẹ /d/.',
          en: 'Link “year-zold”, lift tongue tip for /l/, then release a light /d/.',
        },
        practiceWords: ['years', 'old', '26 years old'],
      },
    ],
    audioFile: 'A0_W1_D6_Drill.mp3',
    audioSpeed: 0.9,
    audioVoiceNote: {
      vi: '1 giọng US · tốc độ 0.9x · nghỉ đúng 6 giây sau mỗi câu hỏi để bạn trả lời to.',
      en: '1 US voice · 0.9x pace · 6-second silence after each question for your spoken answer.',
    },
    audioScript: [
      { index: 1, speaker: 'A', text: "What's your name?", pauseAfterSec: 6 },
      { index: 2, speaker: 'A', text: 'Where are you from?', pauseAfterSec: 6 },
      { index: 3, speaker: 'A', text: 'Where do you live?', pauseAfterSec: 6 },
      { index: 4, speaker: 'A', text: 'How old are you?', pauseAfterSec: 6 },
      { index: 5, speaker: 'A', text: 'What do you do?', pauseAfterSec: 6 },
      { index: 6, speaker: 'A', text: 'Nice to meet you!', pauseAfterSec: 4 },
    ],
    speedDrill: [
      {
        id: 'q1',
        questionEn: "What's your name?",
        questionVi: 'Tên bạn là gì?',
        responseSeconds: 6,
        modelAnswerEn: "Hi, my name is Linh. / I'm Linh.",
        hintVi: 'Nhớ khép môi rõ âm /m/ ở “name” và “I’m”.',
      },
      {
        id: 'q2',
        questionEn: 'Where are you from?',
        questionVi: 'Bạn đến từ đâu?',
        responseSeconds: 6,
        modelAnswerEn: "I'm from Vietnam.",
        hintVi: 'Nhấn âm hai ở Viet-NAM, có âm /v/ rõ.',
      },
      {
        id: 'q3',
        questionEn: 'Where do you live?',
        questionVi: 'Bạn đang sống ở đâu?',
        responseSeconds: 6,
        modelAnswerEn: 'I live in Ho Chi Minh City.',
        hintVi: 'Không dùng “am” trước “live”; chạm răng-môi cho âm /v/.',
      },
      {
        id: 'q4',
        questionEn: 'How old are you?',
        questionVi: 'Bạn bao nhiêu tuổi?',
        responseSeconds: 6,
        modelAnswerEn: "I'm twenty-six years old.",
        hintVi: 'Nối âm “year-zold”, không dùng “I have”.',
      },
      {
        id: 'q5',
        questionEn: 'What do you do?',
        questionVi: 'Bạn làm nghề gì?',
        responseSeconds: 6,
        modelAnswerEn: "I'm a designer. I work at a company.",
        hintVi: 'Nhớ mạo từ a/an và bật gọn âm /k/ ở “work”.',
      },
      {
        id: 'q6',
        questionEn: 'Nice to meet you!',
        questionVi: 'Rất vui được gặp bạn!',
        responseSeconds: 4,
        modelAnswerEn: 'Nice to meet you too!',
        hintVi: 'Bật rõ âm /s/ ở “nice” và thêm “too” ở cuối.',
      },
    ],
    dailyMission: {
      steps: [
        {
          vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên trên — vòng 1 xem gợi ý, vòng 2 tắt gợi ý.',
          en: 'Complete 2 rounds of the Speed Q&A Drill — Round 1 with hints, Round 2 without hints.',
        },
        {
          vi: 'Tích xanh cả 3 mục trong Pronunciation Checklist (name, live, years old) sau khi thu âm tự kiểm tra.',
          en: 'Check off all 3 Pronunciation Clinic items (name, live, years old) after recording yourself.',
        },
      ],
      voicePromptEn: 'Test yourself: name (/neɪm/), live (/lɪv/), years old (/jɪrz oʊld/).',
      voicePromptVi: 'Thu âm 3 từ trọng tâm và 1 câu hoàn chỉnh chứa cả 3 từ để tự nghe lại.',
      nextDayTeaser: {
        vi: 'Ngày mai (Day 7): Đóng vai gặp đồng nghiệp mới & Bảng tự chấm điểm Week 1.',
        en: 'Tomorrow (Day 7): Role-Play meeting a new colleague & Week 1 Self-Assessment.',
      },
    },
  },

  // =========================================================================
  // WEEK 1 · DAY 7 (Interactive Role-Play + Self-Assessment Rubric)
  // =========================================================================
  {
    id: 'a0-w1-d7',
    level: 'Level A0',
    weekNumber: 1,
    dayNumber: 7,
    dayOffset: 6,
    slug: 'week-1-day-7-roleplay-check',
    title: {
      vi: 'Đóng vai & Tự kiểm tra Week 1',
      en: 'Role-Play & Week 1 Self-Check',
    },
    subtitle: {
      vi: 'Hội thoại nhập vai gặp đồng nghiệp mới (2 giọng nói) và bảng tự chấm điểm tổng kết tuần.',
      en: 'Two-voice role-play meeting a new colleague plus an interactive Week 1 self-assessment rubric.',
    },
    durationMinutes: 25,
    goal: {
      vi: 'Hoàn thành trọn vẹn một cuộc trò chuyện ngắn 10 lượt khi gặp đồng nghiệp mới và tự đánh giá năng lực Week 1 trên thang 10 điểm.',
      en: 'Complete a 10-turn workplace greeting dialogue and score your Week 1 readiness out of 10 points.',
    },
    intro: {
      vi: 'Chúc mừng bạn đã đi hết Week 1! Hôm nay bạn đóng vai nhân vật B trò chuyện với Sarah (đồng nghiệp mới ở công ty), sau đó dùng bảng tự chấm để biết mình đã sẵn sàng sang Week 2 hay cần ôn thêm phần nào.',
      en: 'Congratulations on reaching Day 7! Today you step into Role B in a real conversation with Sarah (a new colleague), then score yourself using the rubric to decide if you are ready for Week 2.',
    },
    schedule: [
      { task: { vi: 'Nghe trọn hội thoại mẫu 2 giọng (Sarah & Linh)', en: 'Listen to full 2-voice dialogue (Sarah & Linh)' }, minutes: 6 },
      { task: { vi: 'Bật chế độ Đóng vai — bạn nói phần nhân vật B', en: 'Switch to Interactive Role-Play (You play Role B)' }, minutes: 10 },
      { task: { vi: 'Thu âm 1 lượt hội thoại & chấm điểm tự đánh giá', en: 'Record a take & complete Self-Assessment Rubric' }, minutes: 9 },
    ],
    vocab: [
      {
        word: 'colleague',
        ipa: '/ˈkɑː.liːɡ/',
        meaningVi: 'đồng nghiệp',
        exampleEn: 'Sarah is my new colleague.',
        exampleVi: 'Sarah là đồng nghiệp mới của mình.',
      },
      {
        word: 'Welcome to the team',
        ipa: '/ˈwel.kəm tə ðə tiːm/',
        meaningVi: 'Chào mừng bạn gia nhập nhóm',
        exampleEn: 'Welcome to the team, Linh!',
        exampleVi: 'Chào mừng gia nhập nhóm nhé, Linh!',
      },
      {
        word: 'Thank you so much',
        ipa: '/ˈθæŋk juː soʊ mʌtʃ/',
        meaningVi: 'Cảm ơn bạn rất nhiều',
        exampleEn: 'Thank you so much, Sarah.',
        exampleVi: 'Cảm ơn bạn rất nhiều, Sarah.',
      },
    ],
    patterns: [
      {
        template: 'Hỏi ngược lại tự nhiên: “… And you?” / “… How about you?”',
        exampleEn: "I'm from Vietnam. How about you?",
        exampleVi: 'Mình đến từ Việt Nam. Còn bạn thì sao?',
        note: {
          vi: 'Thêm “And you?” giúp hội thoại hai chiều, không bị cảm giác như đang bị hỏi cung.',
          en: 'Adding “And you?” or “How about you?” keeps the conversation warm and two-sided.',
        },
      },
    ],
    pronunciation: [
      {
        target: 'How about you?',
        ipa: '/haʊ əˈbaʊt juː/',
        commonMistake: {
          vi: 'Đọc rời từng chữ cứng nhắc và không lên giọng nhẹ ở cuối câu hỏi.',
          en: 'Reading word-by-word without gentle conversational flow.',
        },
        howToFix: {
          vi: 'Đọc nối mượt “how-a-bout-you”, nhấn vào “BOUT” và giọng tự nhiên thân thiện.',
          en: 'Flow “how-a-bout-you” smoothly with natural stress on “BOUT”.',
        },
        practiceWords: ['about', 'How about you?', 'And you?'],
      },
    ],
    audioFile: 'A0_W1_D7_Dialogue.mp3',
    audioSpeed: 0.95,
    audioVoiceNote: {
      vi: '2 giọng US (A: Sarah, B: Linh) · tốc độ gần tự nhiên 0.95x · nghỉ 0.5–1 giây giữa các lượt thoại.',
      en: '2 US voices (A: Sarah, B: Linh) · near-natural 0.95x pace · 0.5–1s pause between turns.',
    },
    audioScript: [
      { index: 1, speaker: 'A', speakerLabel: 'Sarah', text: "Hi! I'm Sarah. Are you new here?", pauseAfterSec: 1 },
      { index: 2, speaker: 'B', speakerLabel: 'Linh (You)', text: "Hello, Sarah! Yes, my name is Linh. Nice to meet you.", pauseAfterSec: 1 },
      { index: 3, speaker: 'A', speakerLabel: 'Sarah', text: 'Nice to meet you too! Where are you from?', pauseAfterSec: 1 },
      { index: 4, speaker: 'B', speakerLabel: 'Linh (You)', text: "I'm from Vietnam, and I live in Ho Chi Minh City. How about you?", pauseAfterSec: 1 },
      { index: 5, speaker: 'A', speakerLabel: 'Sarah', text: "I'm from Australia. What do you do on the team?", pauseAfterSec: 1 },
      { index: 6, speaker: 'B', speakerLabel: 'Linh (You)', text: "I'm a designer. I'm twenty-six years old.", pauseAfterSec: 1 },
      { index: 7, speaker: 'A', speakerLabel: 'Sarah', text: 'Awesome! Welcome to the team, Linh!', pauseAfterSec: 1 },
      { index: 8, speaker: 'B', speakerLabel: 'Linh (You)', text: 'Thank you so much, Sarah!', pauseAfterSec: 0 },
    ],
    rolePlay: {
      scenario: {
        vi: 'Ngày đầu tiên tại văn phòng mới: Sarah đến bắt chuyện với bạn ở khu pha cà phê. Nghe lời Sarah rồi tự nói phần của bạn (có thể thay bằng tên, tuổi, công việc thật của bạn).',
        en: 'First day at a new office: Sarah greets you by the coffee bar. Listen to Sarah and speak Role B out loud (swap in your own name, age, and job).',
      },
      partnerName: 'Sarah',
      learnerRole: 'Bạn (Role B)',
      lines: [
        {
          id: 'rp1',
          speaker: 'A',
          roleName: 'Sarah',
          textEn: "Hi! I'm Sarah. Are you new here?",
          textVi: 'Chào bạn! Mình là Sarah. Bạn mới vào làm ở đây à?',
        },
        {
          id: 'rp2',
          speaker: 'B',
          roleName: 'Bạn (Role B)',
          textEn: 'Hello, Sarah! Yes, my name is Linh. Nice to meet you.',
          textVi: 'Chào Sarah! Đúng rồi, tên mình là Linh. Rất vui được gặp bạn.',
          pauseForUserSec: 6,
          hintEn: 'Hello, Sarah! Yes, my name is [Name]. Nice to meet you.',
        },
        {
          id: 'rp3',
          speaker: 'A',
          roleName: 'Sarah',
          textEn: 'Nice to meet you too! Where are you from?',
          textVi: 'Mình cũng rất vui được gặp bạn! Bạn đến từ đâu?',
        },
        {
          id: 'rp4',
          speaker: 'B',
          roleName: 'Bạn (Role B)',
          textEn: "I'm from Vietnam, and I live in Ho Chi Minh City. How about you?",
          textVi: 'Mình đến từ Việt Nam và đang sống ở TP.HCM. Còn bạn thì sao?',
          pauseForUserSec: 7,
          hintEn: "I'm from Vietnam, and I live in [City]. How about you?",
        },
        {
          id: 'rp5',
          speaker: 'A',
          roleName: 'Sarah',
          textEn: "I'm from Australia. What do you do on the team?",
          textVi: 'Mình đến từ Úc. Bạn làm vị trí gì trong nhóm?',
        },
        {
          id: 'rp6',
          speaker: 'B',
          roleName: 'Bạn (Role B)',
          textEn: "I'm a designer. I'm twenty-six years old.",
          textVi: 'Mình là designer. Mình 26 tuổi.',
          pauseForUserSec: 6,
          hintEn: "I'm a/an [Job]. I'm [Age] years old.",
        },
        {
          id: 'rp7',
          speaker: 'A',
          roleName: 'Sarah',
          textEn: 'Awesome! Welcome to the team, Linh!',
          textVi: 'Tuyệt quá! Chào mừng bạn gia nhập nhóm nhé!',
        },
        {
          id: 'rp8',
          speaker: 'B',
          roleName: 'Bạn (Role B)',
          textEn: 'Thank you so much, Sarah!',
          textVi: 'Cảm ơn bạn nhiều nhé, Sarah!',
          pauseForUserSec: 4,
          hintEn: 'Thank you so much, Sarah!',
        },
      ],
    },
    selfAssessment: {
      title: {
        vi: 'Bảng tự chấm điểm Week 1 (Thang 10 điểm)',
        en: 'Week 1 Self-Assessment Rubric (10 Points)',
      },
      criteria: [
        {
          id: 'c1',
          label: { vi: '1. Giới thiệu tên & chào hỏi', en: '1. Greeting & Name' },
          description: {
            vi: 'Nói tự nhiên “Hi, I’m…” / “My name is…” và rõ âm cuối /m/.',
            en: 'Say “Hi, I’m…” / “My name is…” smoothly with a clean final /m/.',
          },
          maxPoints: 2,
        },
        {
          id: 'c2',
          label: { vi: '2. Quê quán & nơi sống', en: '2. Origin & City' },
          description: {
            vi: 'Dùng đúng “I’m from…” và “I live in…” (không thêm “am”), rõ âm /v/.',
            en: 'Use “I’m from…” and “I live in…” accurately (no extra “am”) with /v/.',
          },
          maxPoints: 2,
        },
        {
          id: 'c3',
          label: { vi: '3. Số đếm & nói tuổi', en: '3. Numbers & Age' },
          description: {
            vi: 'Nói tuổi với “I’m … years old” có nối âm /z/, không dùng “have”.',
            en: 'State your age with “I’m … years old” linking /z/, never “have”.',
          },
          maxPoints: 2,
        },
        {
          id: 'c4',
          label: { vi: '4. Nghề nghiệp & nơi làm', en: '4. Job & Workplace' },
          description: {
            vi: 'Nhớ mạo từ a/an trước nghề nghiệp và bật gọn âm /k/ ở “work”.',
            en: 'Include a/an before your job and pronounce the final /k/ in “work”.',
          },
          maxPoints: 2,
        },
        {
          id: 'c5',
          label: { vi: '5. Phản xạ nhập vai', en: '5. Role-Play Fluency' },
          description: {
            vi: 'Trả lời Sarah trong vòng 6 giây mà không phải dừng quá lâu để dịch.',
            en: 'Respond to Sarah within 6 seconds without freezing to translate.',
          },
          maxPoints: 2,
        },
      ],
    },
    dailyMission: {
      steps: [
        {
          vi: 'Bật chế độ Đóng vai ở mục trên và nói trọn 4 lượt của bạn cùng Sarah.',
          en: 'Run Interactive Role-Play above and speak all 4 of your turns with Sarah.',
        },
        {
          vi: 'Hoàn thành Bảng tự chấm điểm. Nếu đạt ≥ 8/10, bạn đã sẵn sàng sang Week 2!',
          en: 'Complete the Self-Assessment Rubric. Scoring 8/10 or higher means you are ready for Week 2!',
        },
      ],
      voicePromptEn: 'Record your 5-sentence Week 1 graduation intro to track your progress.',
      voicePromptVi: 'Thu âm bản tốt nghiệp Week 1 để lưu lại cột mốc sau 7 ngày đầu tiên.',
      nextDayTeaser: {
        vi: 'Tiếp theo: Tuần 2 · Thói quen hằng ngày & Thời gian (đã mở đầy đủ 7 ngày).',
        en: 'Up next: Week 2 · Daily Routine & Time (all 7 days ready).',
      },
    },
  },
];
