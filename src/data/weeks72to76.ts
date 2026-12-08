import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_72 = buildWeekLessons({
  weekNumber: 72,
  level: 'Level A1→A2',
  weekTitleVi: 'Đi khám bác sĩ & Mô tả triệu chứng',
  weekTitleEn: 'Doctor Visits & Prescriptions',
  days: [
    {
      dayNumber: 1,
      slug: 'describing-symptoms',
      title: { vi: 'Mô tả triệu chứng rõ ràng cho bác sĩ', en: 'Describing Symptoms Clearly' },
      subtitle: { vi: 'fever, sore throat, cough, stomachache, dizzy', en: 'Tell a doctor exactly how you feel' },
      goal: {
        vi: 'Nói được các triệu chứng phổ biến kèm thời gian bắt đầu bị bệnh (since / for).',
        en: 'Describe common symptoms and how long you have had them (since / for).',
      },
      intro: {
        vi: 'Đi khám bệnh ở nước ngoài hay nói chuyện với bác sĩ online không còn đáng sợ nếu bạn nắm chắc 5 từ triệu chứng và mẫu câu mô tả cực chuẩn dưới đây!',
        en: 'Doctor visits become much easier when you can name your symptoms clearly and say when they started!',
      },
      vocab: [
        { en: 'sore throat', ipa: '/sɔːr θroʊt/', vi: 'đau họng', example: 'I have had a sore throat since yesterday.' },
        { en: 'fever', ipa: '/ˈfiː.vɚ/', vi: 'cơn sốt', example: 'She has a mild fever.' },
        { en: 'cough', ipa: '/kɑːf/', vi: 'ho', example: 'I have a dry cough at night.' },
        { en: 'dizzy', ipa: '/ˈdɪz.i/', vi: 'chóng mặt', example: 'I feel a little dizzy when I stand up.' },
        { en: 'stomachache', ipa: '/ˈstʌm.ək.eɪk/', vi: 'đau bụng', example: 'He has a bad stomachache after lunch.' },
      ],
      patterns: [
        {
          en: "I've had [a sore throat and a cough] for [two days].",
          vi: 'Tôi bị [đau họng và ho] được [hai ngày] rồi.',
        },
        {
          en: 'My [back] hurts, and I feel [dizzy].',
          vi: '[Lưng] tôi bị đau, và tôi thấy [chóng mặt].',
        },
      ],
      pronunciation: [
        {
          sound: 'cough /kɑːf/ · stomachache /ˈstʌm.ək.eɪk/',
          tip: { vi: 'Cough đuôi -gh đọc /f/: cóf. Stomachache âm ch đọc /k/: XTĂM-ờ-kêik.', en: 'End cough with /f/. Pronounce ch as /k/ in stom-ach-ache.' },
          example: 'cough · sore throat · stomachache',
        },
      ],
      audioLines: [
        "I've had a sore throat and a mild fever since Monday.",
        'I also have a dry cough that keeps me awake at night.',
        'My stomach hurts, and I feel a little dizzy today.',
        'I think I caught a cold on the plane.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mô tả triệu chứng và đọc to theo mẫu.', en: 'Listen to the 4 symptom lines and repeat aloud.' },
        { vi: 'Thu âm 1 câu mô tả triệu chứng kèm khoảng thời gian (for / since).', en: 'Record 1 sentence describing a symptom with for or since.' },
      ],
      voicePromptEn: "Doctor, I've had a sore throat and a cough for two days, and I feel a little dizzy.",
      voicePromptVi: 'Bác sĩ ơi, tôi bị đau họng và ho hai ngày nay rồi, và tôi thấy hơi chóng mặt.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bác sĩ hỏi bệnh & chẩn đoán!', en: 'Day 2: Listening to a doctor’s checkup questions!' },
    },
    {
      dayNumber: 2,
      slug: 'doctor-checkup-listening',
      title: { vi: 'Nghe sâu: Bác sĩ hỏi thăm & kiểm tra', en: 'Deep Listening: Doctor’s Checkup Questions' },
      subtitle: { vi: 'temperature, allergy, examine, blood pressure', en: 'Understand common questions at the clinic' },
      goal: {
        vi: 'Nghe hiểu các câu hỏi thường gặp của bác sĩ về dị ứng, nhiệt độ và thời gian phát bệnh.',
        en: 'Understand common doctor questions about allergies, fever, and duration.',
      },
      intro: {
        vi: 'Nghe cuộc trao đổi giữa bác sĩ và bệnh nhân tại phòng khám nhé!',
        en: 'Listen to a checkup conversation between a doctor and a patient!',
      },
      vocab: [
        { en: 'temperature', ipa: '/ˈtem.pɚ.ə.tʃɚ/', vi: 'nhiệt độ / sốt', example: 'Let me take your temperature.' },
        { en: 'allergy', ipa: '/ˈæl.ɚ.dʒi/', vi: 'dị ứng', example: 'Do you have any drug allergies?' },
        { en: 'symptom', ipa: '/ˈsɪmp.təm/', vi: 'triệu chứng', example: 'When did your symptoms start?' },
      ],
      patterns: [
        {
          en: 'When did [your symptoms] start? Do you have any [allergies]?',
          vi: '[Triệu chứng] bắt đầu khi nào? Bạn có bị [dị ứng] gì không?',
        },
      ],
      pronunciation: [
        {
          sound: 'allergy /ˈæl.ɚ.dʒi/ · temperature /ˈtem.pɚ.ə.tʃɚ/',
          tip: { vi: 'Allergy nhấn Á: Á-lơ-ji. Temperature đọc gọn: TÉM-prơ-chờ.', en: 'Stress AL in AL-ler-gy; say TEM-pra-ture smoothly.' },
          example: 'temperature · allergy · symptom',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What brings you in today? When did your symptoms start?' },
        { speaker: 'B', text: "I've had a fever and a sore throat since yesterday evening." },
        { speaker: 'A', text: 'Let me check your temperature. Do you have any medicine allergies?' },
        { speaker: 'B', text: "No allergies at all, Doctor. Is it just a cold?" },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi kiểm tra.', en: 'Listen twice and complete the check.' },
      ],
      voicePromptEn: "I've had a fever since yesterday evening, and I don't have any medicine allergies.",
      voicePromptVi: 'Tôi bị sốt từ tối hôm qua, và tôi không bị dị ứng thuốc nào cả.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe hướng dẫn uống thuốc & đơn thuốc tại nhà thuốc!', en: 'Day 3: Understanding prescription instructions!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thông tin bệnh nhân.', en: 'Check the patient’s details.' },
        items: [
          {
            id: 'w72d2-q1',
            question: { vi: 'Bệnh nhân bắt đầu bị sốt và đau họng từ khi nào?', en: 'When did the patient’s symptoms start?' },
            options: ['Tuần trước', 'Tối hôm qua', 'Sáng nay'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "since yesterday evening."', en: 'Since yesterday evening.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'pharmacy-prescription-listening',
      title: { vi: 'Nghe sâu: Nghe hướng dẫn uống thuốc (Prescription)', en: 'Deep Listening: Pharmacy & Prescriptions' },
      subtitle: { vi: 'prescription, tablet, twice a day, after meals', en: 'Catch dosage and timing instructions accurately' },
      goal: {
        vi: 'Nghe chính xác liều lượng, số lần uống trong ngày và uống trước hay sau bữa ăn.',
        en: 'Catch exact medicine dosage, frequency, and meal timing.',
      },
      intro: {
        vi: 'Uống thuốc đúng liều rất quan trọng! Nghe dược sĩ dặn dò cách dùng đơn thuốc nhé.',
        en: 'Taking medicine correctly matters! Listen to the pharmacist’s dosage instructions.',
      },
      vocab: [
        { en: 'prescription', ipa: '/prɪˈskrɪp.ʃən/', vi: 'đơn thuốc', example: 'Here is your prescription for three days.' },
        { en: 'tablet', ipa: '/ˈtæb.lət/', vi: 'viên thuốc', example: 'Take one tablet every morning.' },
        { en: 'after meals', ipa: '/ˈæf.tɚ miːlz/', vi: 'sau bữa ăn', example: 'Take this medicine after meals.' },
        { en: 'side effect', ipa: '/saɪd ɪˈfekt/', vi: 'tác dụng phụ', example: 'This pill may make you sleepy.' },
      ],
      patterns: [
        {
          en: 'Take [one tablet] [twice a day] [after meals].',
          vi: 'Uống [một viên] [hai lần mỗi ngày] [sau bữa ăn].',
        },
      ],
      pronunciation: [
        {
          sound: 'prescription /prɪˈskrɪp.ʃən/',
          tip: { vi: 'Nhấn âm KRÍP: prì-KRÍP-shần.', en: 'Stress SCRIP in pre-SCRIP-tion.' },
          example: 'prescription · tablet · after meals',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Here is your medicine from the prescription.' },
        { speaker: 'B', text: 'Thank you. How often should I take these tablets?' },
        { speaker: 'A', text: 'Take one tablet twice a day, after breakfast and dinner.' },
        { speaker: 'B', text: 'Got it. Does it have any side effects?' },
        { speaker: 'A', text: 'It might make you a little sleepy, so avoid driving.' },
      ],
      missionSteps: [
        { vi: 'Nghe kỹ liều dùng và trả lời câu hỏi.', en: 'Listen closely to the dosage and answer.' },
      ],
      voicePromptEn: 'Take one tablet twice a day after meals, and avoid driving if you feel sleepy.',
      voicePromptVi: 'Uống một viên hai lần mỗi ngày sau bữa ăn, và tránh lái xe nếu thấy buồn ngủ.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe cuộc gọi xin nghỉ ốm & dời lịch làm việc!', en: 'Day 4: Calling in sick politely!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra cách dùng thuốc.', en: 'Check the medicine instructions.' },
        items: [
          {
            id: 'w72d3-q1',
            question: { vi: 'Bệnh nhân phải uống thuốc thế nào?', en: 'How should the patient take the tablets?' },
            options: ['2 viên trước khi ngủ', '1 viên, ngày 2 lần sau bữa ăn', '1 viên khi đói'],
            correctIndex: 1,
            explanation: { vi: 'Dược sĩ nói: "Take one tablet twice a day, after breakfast and dinner."', en: 'One tablet twice a day after breakfast and dinner.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'calling-in-sick-listening',
      title: { vi: 'Nghe sâu: Gọi điện xin nghỉ ốm lịch sự', en: 'Deep Listening: Calling in Sick' },
      subtitle: { vi: 'under the weather, rest up, recover, cover for me', en: 'Understand polite sick-day calls' },
      goal: {
        vi: 'Nghe hiểu cách xin nghỉ ốm chuyên nghiệp và báo khi nào sẽ quay lại làm việc.',
        en: 'Catch how someone calls in sick and updates their return date.',
      },
      intro: {
        vi: 'Khi bị ốm đột xuất, gọi báo sếp hoặc đồng nghiệp thế nào cho chuyên nghiệp? Hãy nghe đoạn hội thoại sau!',
        en: 'Need a sick day? Listen to how a coworker calls in sick professionally!',
      },
      vocab: [
        { en: 'under the weather', ipa: '/ˈʌn.dɚ ðə ˈweð.ɚ/', vi: 'hơi mệt / không khỏe', example: 'I am feeling a bit under the weather today.' },
        { en: 'recover', ipa: '/rɪˈkʌv.ɚ/', vi: 'hồi phục', example: 'I need a day to rest and recover.' },
        { en: 'rest up', ipa: '/rest ʌp/', vi: 'nghỉ ngơi cho lại sức', example: 'Please rest up and drink warm tea.' },
      ],
      patterns: [
        {
          en: "I'm feeling under the weather, so I need to take a sick day to recover.",
          vi: 'Tôi thấy hơi không khỏe nên cần xin nghỉ ốm một ngày để hồi phục.',
        },
      ],
      pronunciation: [
        {
          sound: 'recover /rɪˈkʌv.ɚ/',
          tip: { vi: 'Nhấn âm CẮV: rì-CẮV-ờ.', en: 'Stress COV in re-COV-er.' },
          example: 'under the weather · recover · rest up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: "Hi Minh, you don't sound great. Are you okay?" },
        { speaker: 'B', text: "Not really, I woke up with a fever and a sore throat. I'm feeling under the weather." },
        { speaker: 'A', text: "I'm sorry to hear that! Take the day off and rest up." },
        { speaker: 'B', text: 'Thank you. I’ll check my messages tonight and hope to recover by tomorrow.' },
      ],
      missionSteps: [
        { vi: 'Nghe và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the check.' },
      ],
      voicePromptEn: "I'm feeling under the weather with a fever. I need a day to rest up and recover.",
      voicePromptVi: 'Tôi thấy hơi mệt vì bị sốt. Tôi cần nghỉ một ngày để dưỡng sức và hồi phục.',
      nextDayTeaser: { vi: 'Ngày 5: Hỏi mua thuốc không kê đơn ở hiệu thuốc!', en: 'Day 5: Asking for medicine at the pharmacy!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra tình trạng của Minh.', en: 'Check Minh’s situation.' },
        items: [
          {
            id: 'w72d4-q1',
            question: { vi: 'Minh bị triệu chứng gì khi thức dậy?', en: 'What symptoms did Minh wake up with?' },
            options: ['Đau răng và mỏi mắt', 'Sốt và đau họng', 'Đau lưng'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "I woke up with a fever and a sore throat."', en: 'A fever and a sore throat.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'at-the-pharmacy-phrases',
      title: { vi: 'Mua thuốc & Hỏi công dụng tại nhà thuốc', en: 'Asking for Medicine at the Pharmacy' },
      subtitle: { vi: 'painkiller, cough syrup, drowsy, recommend', en: 'Ask a pharmacist for the right remedy' },
      goal: {
        vi: 'Hỏi mua được thuốc giảm đau, siro ho và hỏi xem thuốc có gây buồn ngủ không.',
        en: 'Ask for painkillers or cough syrup and check for drowsiness.',
      },
      intro: {
        vi: 'Không phải lúc nào cũng cần đi bệnh viện — nhiều khi chỉ cần ra hiệu thuốc hỏi mua thuốc cảm hoặc giảm đau là đủ!',
        en: 'Sometimes a quick trip to the pharmacy is all you need—learn to ask for the right medicine!',
      },
      vocab: [
        { en: 'painkiller', ipa: '/ˈpeɪnˌkɪl.ɚ/', vi: 'thuốc giảm đau', example: 'Could you recommend a mild painkiller?' },
        { en: 'cough syrup', ipa: '/kɑːf ˈsɪr.əp/', vi: 'siro ho', example: 'I need some cough syrup for a dry cough.' },
        { en: 'drowsy', ipa: '/ˈdraʊ.zi/', vi: 'buồn ngủ / lơ mơ', example: 'Will this make me drowsy at work?' },
      ],
      patterns: [
        {
          en: 'Do you have anything for [a sore throat]? Will it make me [drowsy]?',
          vi: 'Bạn có thuốc gì trị [đau họng] không? Nó có làm tôi [buồn ngủ] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'syrup /ˈsɪr.əp/ · drowsy /ˈdraʊ.zi/',
          tip: { vi: 'Syrup đọc SÍ-rợp. Drowsy nhấn ĐRAO: ĐRAO-zi.', en: 'Say SYR-up /ˈsɪr.əp/ and DROW-sy /ˈdraʊ.zi/.' },
          example: 'cough syrup · painkiller · drowsy',
        },
      ],
      audioLines: [
        'Excuse me, do you have anything for a bad headache?',
        'Could you recommend a cough syrup that does not make me drowsy?',
        'Should I take this before or after meals?',
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu hỏi phổ biến tại quầy thuốc.', en: 'Read the 3 common pharmacy questions aloud.' },
      ],
      voicePromptEn: 'Do you have anything for a dry cough? Will it make me drowsy at work?',
      voicePromptVi: 'Bạn có thuốc gì trị ho khan không? Thuốc này có làm tôi buồn ngủ khi đi làm không?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill mô tả triệu chứng & hỏi cách uống thuốc!', en: 'Day 6: Doctor & Pharmacy Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'doctor-speed-drill',
      title: { vi: 'Phản xạ nhanh: Khám bệnh & Nhà thuốc', en: 'Speed Drill: Doctor & Pharmacy' },
      subtitle: { vi: 'Mô tả triệu chứng và hỏi liều dùng trong 4–5 giây', en: 'Describe symptoms & ask dosage fast' },
      goal: {
        vi: 'Phản xạ trôi chảy 4 tình huống khi đi khám hoặc mua thuốc.',
        en: 'Handle 4 clinic and pharmacy prompts smoothly.',
      },
      intro: {
        vi: 'Trả lời nhanh và rõ ràng để bác sĩ hiểu ngay vấn đề của bạn nhé!',
        en: 'Respond quickly and clearly so the doctor understands right away!',
      },
      vocab: [
        { en: 'allergic to', ipa: '/əˈlɝː.dʒɪk tuː/', vi: 'bị dị ứng với', example: "I'm not allergic to any medicine." },
      ],
      patterns: [
        {
          en: "I've had… for… / Take… twice a day.",
          vi: 'Tôi bị… được… / Uống… hai lần mỗi ngày.',
        },
      ],
      pronunciation: [
        {
          sound: 'allergic /əˈlɝː.dʒɪk/',
          tip: { vi: 'Nhấn âm LƠ: ơ-LƠ-jịk.', en: 'Stress LER in al-LER-gic.' },
          example: 'allergic to · sore throat · after meals',
        },
      ],
      audioLines: [
        "I've had a fever for two days, and I'm not allergic to any medicine.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "I've had a sore throat for two days. Should I take this tablet after meals?",
      voicePromptVi: 'Tôi bị đau họng hai ngày rồi. Tôi nên uống viên này sau bữa ăn phải không?',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai đi khám bác sĩ tổng quát!', en: 'Day 7: Role-play at the doctor’s office!' },
      speedDrill: [
        { id: 'w72-sd1', promptEn: 'Tell the doctor you have had a sore throat for 3 days.', promptVi: 'Nói với bác sĩ bạn bị đau họng 3 ngày rồi.', sampleAnswerEn: "I've had a sore throat for three days.", sampleAnswerVi: 'Tôi bị đau họng ba ngày rồi ạ.', targetSeconds: 4 },
        { id: 'w72-sd2', promptEn: 'Say you have no medicine allergies.', promptVi: 'Nói bạn không bị dị ứng thuốc nào.', sampleAnswerEn: "I'm not allergic to any medicine.", sampleAnswerVi: 'Tôi không bị dị ứng thuốc nào cả.', targetSeconds: 4 },
        { id: 'w72-sd3', promptEn: 'Ask the pharmacist if you should take the pill after meals.', promptVi: 'Hỏi dược sĩ xem có nên uống thuốc sau bữa ăn không.', sampleAnswerEn: 'Should I take this tablet after meals?', sampleAnswerVi: 'Tôi nên uống viên này sau bữa ăn phải không?', targetSeconds: 4 },
        { id: 'w72-sd4', promptEn: 'Call your manager to say you feel under the weather.', promptVi: 'Gọi báo sếp là bạn thấy hơi ốm.', sampleAnswerEn: "I'm feeling under the weather and need a sick day.", sampleAnswerVi: 'Em thấy hơi ốm nên xin phép nghỉ bệnh một ngày ạ.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week72-roleplay',
      title: { vi: 'Nhập vai: Đi khám bệnh cùng Bác sĩ Carter', en: 'Role-Play: Visiting Dr. Carter' },
      subtitle: { vi: 'Hội thoại 4 lượt: kể triệu chứng, trả lời dị ứng & hỏi đơn thuốc', en: '4-turn clinic consultation dialogue' },
      goal: {
        vi: 'Trình bày rõ triệu chứng, trả lời câu hỏi kiểm tra và xác nhận cách uống thuốc.',
        en: 'Explain symptoms, answer screening questions, and confirm your prescription.',
      },
      intro: {
        vi: 'Bạn đang ngồi trong phòng khám của Bác sĩ Carter vì bị cảm từ hôm qua. Hãy trao đổi thật tự tin nhé!',
        en: 'You are seeing Dr. Carter for cold symptoms that started yesterday. Speak clearly!',
      },
      vocab: [
        { en: 'get plenty of rest', ipa: '/ɡet ˈplen.ti əv rest/', vi: 'nghỉ ngơi thật nhiều', example: 'Drink warm water and get plenty of rest.' },
      ],
      patterns: [
        {
          en: "I've had [a fever and a cough] since [yesterday]. How often should I take [this]?",
          vi: 'Tôi bị [sốt và ho] từ [hôm qua]. Tôi nên uống [thuốc này] bao lâu một lần?',
        },
      ],
      pronunciation: [
        {
          sound: 'fever /ˈfiː.vɚ/',
          tip: { vi: 'Nhấn âm đầu FI: FI-vờ.', en: 'Stress FE in FE-ver.' },
          example: 'fever · cough · prescription',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hello! What symptoms are you having today?' },
        { speaker: 'B', text: "I've had a sore throat, a cough, and a mild fever since yesterday." },
        { speaker: 'A', text: 'Do you have any allergies? I will give you a prescription for three days.' },
        { speaker: 'B', text: 'No allergies, Doctor. Should I take the tablets after meals?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt khám bệnh với Bác sĩ Carter.', en: 'Complete the 4-turn consultation with Dr. Carter.' },
      ],
      voicePromptEn: "I've had a sore throat and a mild fever since yesterday. Should I take this after meals?",
      voicePromptVi: 'Tôi bị đau họng và sốt nhẹ từ hôm qua. Tôi nên uống thuốc này sau bữa ăn phải không?',
      nextDayTeaser: { vi: 'Tuần 73: Thời tiết, Nhiệt độ & Thiên nhiên (Weather Forecasts & Nature)!', en: 'Week 73: Weather Forecasts & Nature!' },
      rolePlay: {
        scenario: { vi: 'Đi khám bệnh tại phòng khám của Bác sĩ Carter.', en: 'Consulting Dr. Carter at the clinic.' },
        partnerName: 'Dr. Carter',
        learnerRole: 'Bệnh nhân (Patient)',
        lines: [
          { speaker: 'partner', en: 'Good morning! Have a seat. What brings you in today?', vi: 'Chào buổi sáng! Mời bạn ngồi. Hôm nay bạn thấy trong người thế nào?' },
          { speaker: 'learner', en: "Hello Doctor. I've had a sore throat, a dry cough, and a mild fever for two days.", vi: 'Chào bác sĩ. Tôi bị đau họng, ho khan và sốt nhẹ hai ngày nay rồi ạ.' },
          { speaker: 'partner', en: 'I see. Do you have any medicine allergies? Let me write you a three-day prescription.', vi: 'Tôi hiểu rồi. Bạn có bị dị ứng thuốc nào không? Để tôi kê đơn thuốc 3 ngày cho bạn.' },
          { speaker: 'learner', en: 'No allergies at all. How many tablets should I take a day, and should I take them after meals?', vi: 'Tôi không dị ứng gì cả. Mỗi ngày tôi uống mấy viên và uống sau bữa ăn phải không ạ?' },
        ],
      },
      rubricCriteria: [
        { id: 'w72-c1', label: { vi: 'Mô tả đúng triệu chứng & thời gian (for / since)', en: 'Described symptoms and duration clearly' }, description: { vi: 'Tự đánh giá việc dùng từ vựng triệu chứng.', en: 'Self-assess symptom vocabulary and for/since.' }, maxPoints: 5 },
        { id: 'w72-c2', label: { vi: 'Hỏi rõ liều dùng thuốc', en: 'Confirmed dosage and meal timing' }, description: { vi: 'Tự đánh giá câu hỏi xác nhận đơn thuốc.', en: 'Self-assess prescription questions.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_73 = buildWeekLessons({
  weekNumber: 73,
  level: 'Level A1→A2',
  weekTitleVi: 'Thời tiết, Nhiệt độ & Thiên nhiên',
  weekTitleEn: 'Weather Forecasts & Nature',
  days: [
    {
      dayNumber: 1,
      slug: 'weather-forecast-vocab',
      title: { vi: 'Đọc & nói dự báo thời tiết chuẩn xác', en: 'Talking About Weather Forecasts' },
      subtitle: { vi: 'forecast, humid, breeze, degrees, thunderstorm', en: 'Describe temperature, wind, and rain clearly' },
      goal: {
        vi: 'Nói được nhiệt độ, độ ẩm và dự báo thời tiết cho hôm nay hoặc cuối tuần.',
        en: 'Report temperatures, humidity, and upcoming weather forecasts.',
      },
      intro: {
        vi: 'Không chỉ nói "It’s hot" hay "It’s raining", tuần 73 giúp bạn nói chi tiết về độ ẩm, gió mát, giông bão và dự báo thời tiết!',
        en: 'Go beyond "It’s hot" or "It’s raining"—talk about humidity, cool breezes, forecasts, and nature!',
      },
      vocab: [
        { en: 'forecast', ipa: '/ˈfɔːr.kæst/', vi: 'dự báo thời tiết', example: 'The forecast says it will rain tonight.' },
        { en: 'humid', ipa: '/ˈhjuː.mɪd/', vi: 'ẩm ướt / oi bức', example: 'Summer afternoons feel very humid.' },
        { en: 'breeze', ipa: '/briːz/', vi: 'làn gió nhẹ', example: 'There is a nice cool breeze by the beach.' },
        { en: 'degrees', ipa: '/dɪˈɡriːz/', vi: 'độ (nhiệt độ)', example: 'It is 28 degrees Celsius today.' },
        { en: 'thunderstorm', ipa: '/ˈθʌn.dɚ.stɔːrm/', vi: 'cơn giông có sấm sét', example: 'A thunderstorm is coming this evening.' },
      ],
      patterns: [
        {
          en: 'The forecast says it will be [around 28 degrees] and [humid].',
          vi: 'Dự báo nói trời sẽ [khoảng 28 độ] và [ẩm ướt].',
        },
        {
          en: 'There is a [cool breeze] today, so it feels [pleasant].',
          vi: 'Hôm nay có [gió mát nhẹ], nên trời khá [dễ chịu].',
        },
      ],
      pronunciation: [
        {
          sound: 'humid /ˈhjuː.mɪd/ · degrees /dɪˈɡriːz/',
          tip: { vi: 'Humid đọc HIU-mịt. Degrees nhấn GRIZ: đì-GRIZ.', en: 'Say HYU-mid and stress GREES in de-GREES.' },
          example: 'forecast · humid · 28 degrees',
        },
      ],
      audioLines: [
        'According to the weather forecast, today will be sunny and 27 degrees.',
        'It feels a bit humid in the afternoon, so carry a bottle of water.',
        'In the evening, there is a cool breeze from the river.',
        'Watch out—a thunderstorm might arrive after 8 p.m.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu dự báo thời tiết và đọc theo.', en: 'Listen to the 4 weather lines and repeat.' },
        { vi: 'Thu âm 1 câu mô tả thời tiết hôm nay ở nơi bạn sống.', en: 'Record 1 sentence describing today’s weather where you live.' },
      ],
      voicePromptEn: 'The forecast says it will be 28 degrees and humid, with a cool breeze in the evening.',
      voicePromptVi: 'Dự báo nói trời sẽ 28 độ và hơi ẩm, tối có gió mát nhẹ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bản tin thời tiết cuối tuần để lên kế hoạch dã ngoại!', en: 'Day 2: Listening to a weekend weather report!' },
    },
    {
      dayNumber: 2,
      slug: 'weekend-forecast-listening',
      title: { vi: 'Nghe sâu: Bản tin thời tiết cuối tuần', en: 'Deep Listening: Weekend Weather Report' },
      subtitle: { vi: 'clear skies, showers, drop to, high of', en: 'Catch highs, lows, and rain timing' },
      goal: {
        vi: 'Nghe bắt được nhiệt độ cao nhất, thấp nhất và khung giờ có mưa.',
        en: 'Catch high/low temperatures and when rain is expected.',
      },
      intro: {
        vi: 'Nghe bản tin dự báo thời tiết cho thứ Bảy và Chủ Nhật để biết ngày nào đi chơi đẹp nhất nhé!',
        en: 'Listen to the weekend forecast to pick the best day for outdoor plans!',
      },
      vocab: [
        { en: 'clear skies', ipa: '/klɪr skaɪz/', vi: 'trời quang mây', example: 'Expect clear skies on Sunday morning.' },
        { en: 'light showers', ipa: '/laɪt ˈʃaʊ.ɚz/', vi: 'mưa rào nhẹ', example: 'There may be light showers in the afternoon.' },
        { en: 'drop to', ipa: '/drɑːp tuː/', vi: 'giảm xuống còn', example: 'Temperatures will drop to 18 degrees at night.' },
      ],
      patterns: [
        {
          en: 'Expect [clear skies] with a high of [26 degrees].',
          vi: 'Dự kiến [trời quang] với nhiệt độ cao nhất [26 độ].',
        },
      ],
      pronunciation: [
        {
          sound: 'showers /ˈʃaʊ.ɚz/',
          tip: { vi: 'Đọc âm /ʃ/ nặng: SHAO-ờz.', en: 'Start showers with /ʃ/ and end with /z/.' },
          example: 'clear skies · light showers · drop to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good morning! Here is your weekend weather update.' },
        { speaker: 'A', text: 'Saturday will be warm and humid, with light showers around 3 p.m.' },
        { speaker: 'A', text: 'Sunday brings clear skies, a high of 25 degrees, and a gentle breeze.' },
        { speaker: 'A', text: 'At night, temperatures will drop to 19 degrees, so bring a light jacket!' },
      ],
      missionSteps: [
        { vi: 'Nghe bản tin và trả lời câu hỏi kiểm tra.', en: 'Listen to the report and answer the check.' },
      ],
      voicePromptEn: 'Saturday has light showers at 3 p.m., while Sunday brings clear skies and 25 degrees.',
      voicePromptVi: 'Thứ Bảy có mưa rào nhẹ lúc 3 giờ chiều, còn Chủ Nhật trời quang và 25 độ.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe hội thoại miêu tả cảnh đẹp thiên nhiên khi đi du lịch!', en: 'Day 3: Describing nature & landscapes!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn ngày thích hợp nhất để đi dã ngoại.', en: 'Pick the best day for a picnic.' },
        items: [
          {
            id: 'w73d2-q1',
            question: { vi: 'Ngày nào có trời quang mây và gió nhẹ?', en: 'Which day has clear skies and a gentle breeze?' },
            options: ['Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'],
            correctIndex: 2,
            explanation: { vi: 'Bản tin nói: "Sunday brings clear skies, a high of 25 degrees, and a gentle breeze."', en: 'Sunday brings clear skies and a gentle breeze.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'nature-landscapes-listening',
      title: { vi: 'Nghe sâu: Thiên nhiên & Cảnh đẹp ngoài trời', en: 'Deep Listening: Nature & Landscapes' },
      subtitle: { vi: 'valley, waterfall, trail, sunrise, fresh air', en: 'Follow stories about outdoor nature trips' },
      goal: {
        vi: 'Nghe hiểu các từ vựng thiên nhiên và cảm nhận về khung cảnh ngoài trời.',
        en: 'Understand nature vocabulary and descriptions of outdoor scenery.',
      },
      intro: {
        vi: 'Nghe hai người bạn kể về chuyến đi bộ đường dài cuối tuần qua ở vùng núi nhé!',
        en: 'Listen to two friends talking about a weekend hike in the mountains!',
      },
      vocab: [
        { en: 'trail', ipa: '/treɪl/', vi: 'đường mòn (leo núi)', example: 'The forest trail was shaded and quiet.' },
        { en: 'waterfall', ipa: '/ˈwɑː.t̬ɚ.fɑːl/', vi: 'thác nước', example: 'We rested beside a huge waterfall.' },
        { en: 'valley', ipa: '/ˈvæl.i/', vi: 'thung lũng', example: 'You can see the whole valley from the top.' },
      ],
      patterns: [
        {
          en: 'We hiked along the [trail] and saw a beautiful [waterfall].',
          vi: 'Chúng tôi đi dọc theo [đường mòn] và thấy một [thác nước] tuyệt đẹp.',
        },
      ],
      pronunciation: [
        {
          sound: 'trail /treɪl/ · valley /ˈvæl.i/',
          tip: { vi: 'Trail đọc trây-ồ. Valley nhấn VÁ: VÁ-li.', en: 'Say trail /treɪl/ and stress VAL in VAL-ley.' },
          example: 'trail · waterfall · valley',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How was your hike in the mountains?' },
        { speaker: 'B', text: 'Amazing! The trail went through a pine forest to a hidden waterfall.' },
        { speaker: 'A', text: 'Was the view nice from the top?' },
        { speaker: 'B', text: 'Yes, we watched the sunrise over the green valley with cool, fresh air.' },
      ],
      missionSteps: [
        { vi: 'Nghe và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the check.' },
      ],
      voicePromptEn: 'The trail led to a hidden waterfall, and we saw the sunrise over the valley.',
      voicePromptVi: 'Con đường mòn dẫn tới một thác nước ẩn mình, và chúng tôi ngắm bình minh trên thung lũng.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe chuẩn bị trang phục phù hợp theo thời tiết!', en: 'Day 4: Packing & dressing for the weather!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết chuyến đi.', en: 'Check the hike details.' },
        items: [
          {
            id: 'w73d3-q1',
            question: { vi: 'Họ đã ngắm gì từ trên đỉnh núi?', en: 'What did they watch from the top?' },
            options: ['Hoàng hôn trên biển', 'Bình minh trên thung lũng xanh', 'Mưa sao băng'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "we watched the sunrise over the green valley..."', en: 'They watched the sunrise over the green valley.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'dressing-for-weather-listening',
      title: { vi: 'Nghe sâu: Chuẩn bị đồ theo thời tiết', en: 'Deep Listening: Dressing for the Weather' },
      subtitle: { vi: 'chilly, raincoat, sunscreen, layers', en: 'Catch packing advice based on weather' },
      goal: {
        vi: 'Nghe hiểu lời khuyên mang quần áo và vật dụng phù hợp với thời tiết thay đổi.',
        en: 'Understand clothing and packing advice for changing weather.',
      },
      intro: {
        vi: 'Thời tiết sáng nắng chiều mưa thì mặc gì? Nghe hai người bạn nhắc nhau chuẩn bị đồ đi dã ngoại nhé!',
        en: 'Sunny in the morning, chilly at night? Listen to friends packing for a trip!',
      },
      vocab: [
        { en: 'chilly', ipa: '/ˈtʃɪl.i/', vi: 'se lạnh', example: 'It gets chilly after sunset.' },
        { en: 'layers', ipa: '/ˈleɪ.ɚz/', vi: 'nhiều lớp áo', example: 'Wear layers so you can stay comfortable.' },
        { en: 'raincoat', ipa: '/ˈreɪn.koʊt/', vi: 'áo mưa', example: 'Pack a light raincoat just in case.' },
      ],
      patterns: [
        {
          en: 'Bring [a light jacket] because it gets [chilly] at night.',
          vi: 'Nhớ mang [áo khoác mỏng] vì buổi tối trời trở [se lạnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'chilly /ˈtʃɪl.i/ · layers /ˈleɪ.ɚz/',
          tip: { vi: 'Chilly bắt đầu bằng âm /tʃ/: CHÍ-li. Layers đọc LÂY-ờz.', en: 'Start chilly with /tʃ/. Say LAY-ers.' },
          example: 'chilly · layers · raincoat',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you ready for our camping trip tomorrow?' },
        { speaker: 'B', text: 'Almost! Should I pack shorts or long pants?' },
        { speaker: 'A', text: 'Bring layers! It’s sunny at noon, but it gets chilly in the mountains at night.' },
        { speaker: 'B', text: 'Good call. I will pack a warm sweater and a raincoat too.' },
      ],
      missionSteps: [
        { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
      ],
      voicePromptEn: 'Bring layers! It is warm at noon, but it gets chilly in the evening.',
      voicePromptVi: 'Nhớ mặc nhiều lớp áo nhé! Buổi trưa ấm nhưng tối trời sẽ se lạnh.',
      nextDayTeaser: { vi: 'Ngày 5: Nói về mùa yêu thích & hoạt động ngoài trời!', en: 'Day 5: Favorite seasons & outdoor activities!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra lời khuyên mang đồ.', en: 'Check the packing advice.' },
        items: [
          {
            id: 'w73d4-q1',
            question: { vi: 'Vì sao người A khuyên mang nhiều lớp áo (layers)?', en: 'Why does Speaker A suggest bringing layers?' },
            options: ['Vì trời có tuyết rơi', 'Vì trưa nắng nhưng tối trên núi se lạnh', 'Vì gió biển rất mạnh'],
            correctIndex: 1,
            explanation: { vi: 'A nói: "It’s sunny at noon, but it gets chilly in the mountains at night."', en: 'Sunny at noon, chilly at night.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'seasons-and-outdoor-plans',
      title: { vi: 'Nói về mùa yêu thích & Hoạt động thiên nhiên', en: 'Favorite Seasons & Outdoor Plans' },
      subtitle: { vi: 'mild, crisp, autumn, go camping', en: 'Connect weather conditions to weekend activities' },
      goal: {
        vi: 'Nói được lý do thích một mùa trong năm và hoạt động ngoài trời phù hợp.',
        en: 'Explain your favorite season and matching outdoor activities.',
      },
      intro: {
        vi: 'Thời tiết là chủ đề mở đầu câu chuyện (small talk) kinh điển nhất! Hãy luyện nói về mùa bạn thích nhất.',
        en: 'Weather is the classic conversation starter! Practice sharing your favorite season and why.',
      },
      vocab: [
        { en: 'mild', ipa: '/maɪld/', vi: 'ôn hòa / dịu nhẹ', example: 'Spring weather is mild and pleasant.' },
        { en: 'crisp', ipa: '/krɪsp/', vi: 'mát mẻ, trong lành', example: 'I love crisp autumn mornings.' },
      ],
      patterns: [
        {
          en: 'My favorite season is [autumn] because the air is [crisp] and [mild].',
          vi: 'Mùa yêu thích của tôi là [mùa thu] vì không khí [trong lành] và [dịu nhẹ].',
        },
      ],
      pronunciation: [
        {
          sound: 'mild /maɪld/ · crisp /krɪsp/',
          tip: { vi: 'Giữ âm cuối /ld/ ở mild và /sp/ ở crisp.', en: 'Keep the final /ld/ in mild and /sp/ in crisp.' },
          example: 'mild · crisp · autumn',
        },
      ],
      audioLines: [
        'My favorite season is autumn because the weather is mild and not too humid.',
        'Crisp mornings are perfect for hiking along forest trails.',
        'When it is sunny with a light breeze, I love sitting by the lake.',
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu nói về mùa và thiên nhiên.', en: 'Read the 3 season & nature lines aloud.' },
      ],
      voicePromptEn: 'My favorite season is autumn because the air is crisp and mild—great for hiking.',
      voicePromptVi: 'Mùa yêu thích của tôi là mùa thu vì không khí trong lành và dịu nhẹ—rất hợp đi bộ đường dài.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill dự báo thời tiết & thiên nhiên!', en: 'Day 6: Weather & Nature Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'weather-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thời tiết & Thiên nhiên', en: 'Speed Drill: Weather & Nature' },
      subtitle: { vi: 'Nói nhiệt độ, dự báo và lời khuyên trang phục trong 4 giây', en: 'Report forecasts and weather tips fast' },
      goal: {
        vi: 'Phản xạ trôi chảy 4 tình huống hỏi đáp về thời tiết và đi chơi ngoài trời.',
        en: 'Respond rapidly to 4 weather and outdoor prompts.',
      },
      intro: {
        vi: 'Luyện phản xạ nhanh để nói về thời tiết thật tự nhiên nhé!',
        en: 'Practice quick weather replies to sound natural!',
      },
      vocab: [
        { en: 'umbrella', ipa: '/ʌmˈbrel.ə/', vi: 'cái ô / cây dù', example: 'Take an umbrella—light showers are expected.' },
      ],
      patterns: [
        {
          en: 'The forecast says… / It feels…',
          vi: 'Dự báo nói… / Trời cảm thấy…',
        },
      ],
      pronunciation: [
        {
          sound: 'umbrella /ʌmˈbrel.ə/',
          tip: { vi: 'Nhấn âm BRÉ: ăm-BRÉ-lờ.', en: 'Stress BREL in um-BREL-la.' },
          example: 'umbrella · humid · degrees',
        },
      ],
      audioLines: [
        'The forecast says 30 degrees and humid, with light showers at 4 p.m.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'The forecast says clear skies and 24 degrees with a cool breeze.',
      voicePromptVi: 'Dự báo nói trời quang và 24 độ kèm gió mát nhẹ.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai xem dự báo thời tiết để chốt lịch đi leo núi!', en: 'Day 7: Role-play planning a hike around the forecast!' },
      speedDrill: [
        { id: 'w73-sd1', promptEn: 'Report today’s temperature as 29 degrees and humid.', promptVi: 'Báo nhiệt độ hôm nay là 29 độ và oi ẩm.', sampleAnswerEn: 'It is 29 degrees and quite humid today.', sampleAnswerVi: 'Hôm nay trời 29 độ và khá oi ẩm.', targetSeconds: 4 },
        { id: 'w73-sd2', promptEn: 'Say the forecast predicts light showers this afternoon.', promptVi: 'Nói dự báo chiều nay có mưa rào nhẹ.', sampleAnswerEn: 'The forecast says there will be light showers this afternoon.', sampleAnswerVi: 'Dự báo nói chiều nay sẽ có mưa rào nhẹ.', targetSeconds: 4 },
        { id: 'w73-sd3', promptEn: 'Advise a friend to bring a jacket for chilly mountain air.', promptVi: 'Nhắc bạn mang áo khoác vì trên núi tối se lạnh.', sampleAnswerEn: 'Bring a jacket because it gets chilly in the mountains.', sampleAnswerVi: 'Nhớ mang áo khoác vì trên núi trời se lạnh đấy.', targetSeconds: 5 },
        { id: 'w73-sd4', promptEn: 'Describe a waterfall you saw on a forest trail.', promptVi: 'Kể về thác nước bạn thấy trên đường mòn trong rừng.', sampleAnswerEn: 'We hiked the forest trail and saw a huge waterfall.', sampleAnswerVi: 'Chúng tôi đi theo đường mòn trong rừng và thấy một thác nước lớn.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week73-roleplay',
      title: { vi: 'Nhập vai: Xem dự báo thời tiết & Chốt lịch leo núi', en: 'Role-Play: Checking Weather for a Hike' },
      subtitle: { vi: 'Hội thoại 4 lượt xem thời tiết, đổi ngày & dặn đồ mang theo', en: '4-turn weather & nature planning dialogue' },
      goal: {
        vi: 'Trao đổi dự báo thời tiết, chọn ngày đẹp và nhắc bạn chuẩn bị trang phục phù hợp.',
        en: 'Discuss the forecast, pick the best day, and remind your friend what to pack.',
      },
      intro: {
        vi: 'Bạn và Chris định đi bộ đường dài tới thác nước cuối tuần này. Hãy kiểm tra dự báo thời tiết và chốt lịch nhé!',
        en: 'You and Chris want to hike to a waterfall this weekend. Check the forecast and lock in the best day!',
      },
      vocab: [
        { en: 'sunscreen', ipa: '/ˈsʌn.skriːn/', vi: 'kem chống nắng', example: 'Don’t forget sunscreen and water.' },
      ],
      patterns: [
        {
          en: 'Saturday has [light showers], so Sunday with [clear skies] is better.',
          vi: 'Thứ Bảy có [mưa nhẹ], nên Chủ Nhật [trời quang] sẽ tốt hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'sunscreen /ˈsʌn.skriːn/',
          tip: { vi: 'Nhấn âm đầu SĂN: SĂN-x-krin.', en: 'Stress SUN in SUN-screen.' },
          example: 'sunscreen · clear skies · chilly',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you check the weather forecast for our waterfall hike?' },
        { speaker: 'B', text: 'Yes! Saturday looks humid with a thunderstorm in the afternoon.' },
        { speaker: 'A', text: 'Oh no! What about Sunday?' },
        { speaker: 'B', text: 'Sunday has clear skies and 23 degrees with a cool breeze. Let’s go Sunday and bring layers!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại với Chris.', en: 'Complete the 4-turn dialogue with Chris.' },
      ],
      voicePromptEn: 'Saturday has light showers, so let’s hike on Sunday when we have clear skies and a cool breeze.',
      voicePromptVi: 'Thứ Bảy có mưa rào nhẹ, nên Chủ Nhật trời quang gió mát mình đi leo núi nhé.',
      nextDayTeaser: { vi: 'Tuần 74: Môi trường & Thói quen xanh (Environment & Recycling)!', en: 'Week 74: Environment & Recycling!' },
      rolePlay: {
        scenario: { vi: 'Kiểm tra dự báo thời tiết để chốt ngày đi leo núi cùng Chris.', en: 'Checking the forecast to plan a weekend hike with Chris.' },
        partnerName: 'Chris',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Are we still hiking the waterfall trail on Saturday morning?', vi: 'Này! Sáng thứ Bảy mình vẫn đi đường mòn thác nước chứ?' },
          { speaker: 'learner', en: 'I checked the forecast—Saturday will be humid with light showers. Sunday has clear skies and 24 degrees!', vi: 'Mình xem dự báo rồi—thứ Bảy hơi ẩm và có mưa rào nhẹ. Chủ Nhật trời quang và 24 độ đấy!' },
          { speaker: 'partner', en: 'Sunday sounds much better! What should I wear for the trail?', vi: 'Chủ Nhật nghe ổn hơn hẳn! Mình nên mặc gì để đi đường mòn?' },
          { speaker: 'learner', en: 'Wear layers and bring a light jacket, because it gets chilly near the valley in the morning.', vi: 'Mặc nhiều lớp áo và mang áo khoác mỏng nhé, vì buổi sáng gần thung lũng trời hơi se lạnh.' },
        ],
      },
      rubricCriteria: [
        { id: 'w73-c1', label: { vi: 'Báo đúng dự báo & nhiệt độ', en: 'Reported forecast & temperature clearly' }, description: { vi: 'Tự đánh giá việc dùng forecast, degrees, clear skies.', en: 'Self-assess weather vocabulary.' }, maxPoints: 5 },
        { id: 'w73-c2', label: { vi: 'Dặn đồ mang theo hợp lý', en: 'Gave practical clothing advice' }, description: { vi: 'Tự đánh giá lời khuyên mặc đồ theo thời tiết.', en: 'Self-assess weather packing tips.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_74 = buildWeekLessons({
  weekNumber: 74,
  level: 'Level A1→A2',
  weekTitleVi: 'Môi trường & Thói quen xanh',
  weekTitleEn: 'Environment & Recycling',
  days: [
    {
      dayNumber: 1,
      slug: 'eco-friendly-habits',
      title: { vi: 'Thói quen sống xanh hằng ngày', en: 'Everyday Eco-Friendly Habits' },
      subtitle: { vi: 'recycle, reusable, plastic waste, save energy', en: 'Talk about simple green habits at home and work' },
      goal: {
        vi: 'Nói được 4 hành động bảo vệ môi trường đơn giản bạn làm hằng ngày.',
        en: 'Describe 4 simple green habits you practice daily.',
      },
      intro: {
        vi: 'Sống xanh từ những việc nhỏ như mang bình nước cá nhân, phân loại rác hay tắt đèn. Tuần 74 giúp bạn nói về chủ đề này thật tự nhiên!',
        en: 'Green living starts with small steps: reusable bottles, recycling, and saving energy. Learn to talk about them clearly!',
      },
      vocab: [
        { en: 'recycle', ipa: '/ˌriːˈsaɪ.kəl/', vi: 'tái chế', example: 'We recycle paper, glass, and cans.' },
        { en: 'reusable', ipa: '/ˌriːˈjuː.zə.bəl/', vi: 'tái sử dụng được', example: 'I bring a reusable bag to the market.' },
        { en: 'plastic waste', ipa: '/ˈplæs.tɪk weɪst/', vi: 'rác thải nhựa', example: 'Let’s reduce single-use plastic waste.' },
        { en: 'save energy', ipa: '/seɪv ˈen.ɚ.dʒi/', vi: 'tiết kiệm năng lượng', example: 'Turn off lights to save energy.' },
        { en: 'environment', ipa: '/ɪnˈvaɪ.rən.mənt/', vi: 'môi trường', example: 'Small habits help protect the environment.' },
      ],
      patterns: [
        {
          en: 'I bring a [reusable bottle] to [reduce plastic waste].',
          vi: 'Tôi mang [bình nước tái sử dụng] để [giảm rác thải nhựa].',
        },
        {
          en: 'We always [sort and recycle] [paper and bottles] at home.',
          vi: 'Ở nhà chúng tôi luôn [phân loại và tái chế] [giấy và chai lọ].',
        },
      ],
      pronunciation: [
        {
          sound: 'environment /ɪnˈvaɪ.rən.mənt/ · recycle /ˌriːˈsaɪ.kəl/',
          tip: { vi: 'Environment nhấn VAI: in-VAI-rần-mờnt. Recycle nhấn SAI: rì-SAI-kồ.', en: 'Stress VI in en-VI-ron-ment and CY in re-CY-cle.' },
          example: 'environment · recycle · reusable',
        },
      ],
      audioLines: [
        'I carry a reusable water bottle and a cloth tote bag every day.',
        'At home, we separate plastic waste from food scraps.',
        'Turning off the air conditioner when we leave helps save energy.',
        'Every small step makes a difference for the environment.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và đọc to theo.', en: 'Listen to the 4 eco-habit lines and repeat.' },
        { vi: 'Thu âm 1 câu về thói quen xanh của bạn.', en: 'Record 1 sentence about your own green habit.' },
      ],
      voicePromptEn: 'I use a reusable bag to reduce plastic waste, and I always recycle bottles at home.',
      voicePromptVi: 'Tôi dùng túi vải tái sử dụng để giảm rác thải nhựa, và luôn tái chế chai lọ ở nhà.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hướng dẫn phân loại rác tại khu dân cư / văn phòng!', en: 'Day 2: Listening to recycling rules!' },
    },
    {
      dayNumber: 2,
      slug: 'sorting-recycling-listening',
      title: { vi: 'Nghe sâu: Phân loại rác & Tái chế đúng cách', en: 'Deep Listening: Sorting & Recycling Rules' },
      subtitle: { vi: 'separate, bin, cardboard, rinse', en: 'Catch which items go into which bin' },
      goal: {
        vi: 'Nghe hiểu hướng dẫn bỏ rác đúng thùng (tái chế, rác hữu cơ, rác thường).',
        en: 'Follow instructions on sorting recyclables, organics, and general trash.',
      },
      intro: {
        vi: 'Nghe nhân viên tòa nhà hướng dẫn cách phân loại rác tại khu bếp văn phòng mới nhé!',
        en: 'Listen to a building manager explaining the new office recycling bins!',
      },
      vocab: [
        { en: 'separate', ipa: '/ˈsep.ə.reɪt/', vi: 'tách riêng / phân loại', example: 'Please separate paper from food waste.' },
        { en: 'cardboard', ipa: '/ˈkɑːrd.bɔːrd/', vi: 'bìa các-tông', example: 'Flatten cardboard boxes before recycling.' },
        { en: 'rinse', ipa: '/rɪns/', vi: 'tráng sạch / rửa sơ', example: 'Rinse plastic cups before throwing them in.' },
      ],
      patterns: [
        {
          en: 'Please [rinse the bottle] and put it in the [blue bin].',
          vi: 'Vui lòng [tráng sạch chai] và bỏ vào [thùng màu xanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'separate /ˈsep.ə.reɪt/ · rinse /rɪns/',
          tip: { vi: 'Separate (động từ) nhấn SÉP: SÉP-ơ-rêit. Rinse đọc rinx.', en: 'Stress SEP in SEP-a-rate; end rinse with /s/.' },
          example: 'separate · cardboard · rinse',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome! Let me show you our three recycling bins.' },
        { speaker: 'B', text: 'Sure! Where do coffee cups and plastic bottles go?' },
        { speaker: 'A', text: 'Please rinse plastic bottles and put them in the blue bin.' },
        { speaker: 'A', text: 'Paper and clean cardboard go in the green bin, and food waste goes in the brown bin.' },
      ],
      missionSteps: [
        { vi: 'Nghe kỹ màu thùng rác và trả lời câu hỏi.', en: 'Listen to the bin colors and answer the quiz.' },
      ],
      voicePromptEn: 'Rinse plastic bottles for the blue bin, and put clean cardboard in the green bin.',
      voicePromptVi: 'Tráng sạch chai nhựa bỏ vào thùng xanh dương, còn bìa các-tông sạch bỏ vào thùng xanh lá.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe chia sẻ cách tiết kiệm điện nước & đi lại xanh!', en: 'Day 3: Saving energy & green commuting!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra quy định phân loại rác.', en: 'Check the recycling rules.' },
        items: [
          {
            id: 'w74d2-q1',
            question: { vi: 'Giấy và bìa các-tông sạch bỏ vào thùng màu gì?', en: 'Which bin is for paper and clean cardboard?' },
            options: ['Thùng xanh dương', 'Thùng xanh lá', 'Thùng nâu'],
            correctIndex: 1,
            explanation: { vi: 'A nói: "Paper and clean cardboard go in the green bin..."', en: 'The green bin.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'green-commute-listening',
      title: { vi: 'Nghe sâu: Đi lại xanh & Tiết kiệm năng lượng', en: 'Deep Listening: Green Commuting & Energy' },
      subtitle: { vi: 'public transit, carpool, solar power, unplug', en: 'Catch ways to lower your carbon footprint' },
      goal: {
        vi: 'Nghe hiểu các cách giảm khí thải khi đi làm và tiết kiệm điện tại nhà.',
        en: 'Understand ways to commute greener and save power at home.',
      },
      intro: {
        vi: 'Nghe hai đồng nghiệp nói về việc đi chung xe và tiết kiệm điện ở nhà nhé!',
        en: 'Listen to two coworkers talking about carpooling and saving electricity!',
      },
      vocab: [
        { en: 'public transit', ipa: '/ˈpʌb.lɪk ˈtræn.zɪt/', vi: 'giao thông công cộng', example: 'Taking public transit reduces air pollution.' },
        { en: 'carpool', ipa: '/ˈkɑːr.puːl/', vi: 'đi chung xe ô tô', example: 'Three of us carpool on Mondays.' },
        { en: 'unplug', ipa: '/ʌnˈplʌɡ/', vi: 'rút phích cắm', example: 'Unplug chargers when not in use.' },
      ],
      patterns: [
        {
          en: 'Taking [the bus] instead of [driving] helps cut [pollution].',
          vi: 'Đi [xe buýt] thay vì [lái xe riêng] giúp giảm [ô nhiễm].',
        },
      ],
      pronunciation: [
        {
          sound: 'carpool /ˈkɑːr.puːl/ · unplug /ʌnˈplʌɡ/',
          tip: { vi: 'Carpool nhấn CÁ: CÁ-pul. Unplug nhấn PLẮG: ăn-PLẮG.', en: 'Stress CAR in CAR-pool and PLUG in un-PLUG.' },
          example: 'public transit · carpool · unplug',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I noticed you stopped driving to work every day!' },
        { speaker: 'B', text: 'Yeah, I take public transit three days a week and carpool with Mina on Fridays.' },
        { speaker: 'A', text: 'That saves gas and money too!' },
        { speaker: 'B', text: 'Definitely. At home, I also unplug chargers and use LED bulbs.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi kiểm tra.', en: 'Listen twice and complete the check.' },
      ],
      voicePromptEn: 'I take public transit three days a week, carpool on Fridays, and unplug chargers at home.',
      voicePromptVi: 'Tôi đi phương tiện công cộng 3 ngày một tuần, đi chung xe thứ Sáu và rút sạc khi không dùng.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe hoạt động tình nguyện dọn rác & trồng cây!', en: 'Day 4: Community clean-up & tree planting!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thói quen đi làm của người B.', en: 'Check Speaker B’s commute.' },
        items: [
          {
            id: 'w74d3-q1',
            question: { vi: 'Vào thứ Sáu, người B đi làm bằng cách nào?', en: 'How does Speaker B commute on Fridays?' },
            options: ['Đi bộ', 'Đi chung xe (carpool) với Mina', 'Đi xe buýt'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "carpool with Mina on Fridays."', en: 'Carpools with Mina on Fridays.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'community-cleanup-listening',
      title: { vi: 'Nghe sâu: Ngày hội trồng cây & dọn rác', en: 'Deep Listening: Community Clean-Up Day' },
      subtitle: { vi: 'volunteer, plant trees, neighborhood, gloves', en: 'Understand details of a local eco event' },
      goal: {
        vi: 'Nghe nắm được thời gian, địa điểm và việc cần làm trong sự kiện tình nguyện xanh.',
        en: 'Catch the time, place, and tasks for a local clean-up event.',
      },
      intro: {
        vi: 'Cuối tuần này khu phố tổ chức ngày hội dọn rác công viên. Nghe thông báo chi tiết nhé!',
        en: 'Listen to a friend inviting you to a neighborhood park clean-up this weekend!',
      },
      vocab: [
        { en: 'volunteer', ipa: '/ˌvɑː.lənˈtɪr/', vi: 'tình nguyện viên / tham gia tình nguyện', example: 'Over 30 neighbors volunteered.' },
        { en: 'plant trees', ipa: '/plænt triːz/', vi: 'trồng cây', example: 'We plan to plant twenty trees.' },
        { en: 'local park', ipa: '/ˈloʊ.kəl pɑːrk/', vi: 'công viên địa phương', example: 'Meet at the local park gate.' },
      ],
      patterns: [
        {
          en: 'We are volunteering to [clean up the park] and [plant trees].',
          vi: 'Chúng tôi đang tình nguyện [dọn dẹp công viên] và [trồng cây].',
        },
      ],
      pronunciation: [
        {
          sound: 'volunteer /ˌvɑː.lənˈtɪr/',
          tip: { vi: 'Nhấn âm TIA ở cuối: vo-lần-TIA.', en: 'Stress TEER in vol-un-TEER.' },
          example: 'volunteer · plant trees · local park',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you free this Saturday morning from 8 to 11?' },
        { speaker: 'B', text: 'Yes! Why?' },
        { speaker: 'A', text: 'Our neighborhood is doing a clean-up at River Park. We will pick up litter and plant trees.' },
        { speaker: 'B', text: 'Count me in! Should I bring gloves and a reusable water bottle?' },
        { speaker: 'A', text: 'They provide gloves, just bring your water bottle!' },
      ],
      missionSteps: [
        { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
      ],
      voicePromptEn: 'Count me in for the park clean-up! I will bring my reusable water bottle.',
      voicePromptVi: 'Cho mình tham gia dọn công viên với nhé! Mình sẽ mang bình nước cá nhân.',
      nextDayTeaser: { vi: 'Ngày 5: Nói về tác động nhỏ nhưng ý nghĩa (Reduce, Reuse, Recycle)!', en: 'Day 5: Reduce, Reuse, Recycle in daily life!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra vật dụng cần mang theo.', en: 'Check what to bring.' },
        items: [
          {
            id: 'w74d4-q1',
            question: { vi: 'Người B cần tự mang theo gì tới buổi dọn rác?', en: 'What does Speaker B need to bring?' },
            options: ['Găng tay', 'Bình nước tái sử dụng', 'Xẻng trồng cây'],
            correctIndex: 1,
            explanation: { vi: 'A nói: "They provide gloves, just bring your water bottle!"', en: 'Just a reusable water bottle.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'reduce-reuse-recycle',
      title: { vi: 'Nguyên tắc 3R: Reduce – Reuse – Recycle', en: 'The 3 Rs: Reduce, Reuse, Recycle' },
      subtitle: { vi: 'avoid single-use, donate, repair, cut down on', en: 'Talk about practical green swaps' },
      goal: {
        vi: 'Nói được 3 thay đổi nhỏ giúp giảm rác thải và bảo vệ môi trường.',
        en: 'Share 3 practical swaps to reduce waste.',
      },
      intro: {
        vi: 'Không cần làm điều gì quá lớn lao — chỉ cần thay đổi 3 thói quen nhỏ theo nguyên tắc 3R là đã giúp ích rất nhiều!',
        en: 'You don’t need huge changes—three small 3R swaps make a real impact!',
      },
      vocab: [
        { en: 'single-use', ipa: '/ˈsɪŋ.ɡəl juːs/', vi: 'dùng một lần', example: 'Avoid single-use plastic straws.' },
        { en: 'donate', ipa: '/ˈdoʊ.neɪt/', vi: 'quyên góp / tặng lại', example: 'I donate old clothes instead of throwing them away.' },
      ],
      patterns: [
        {
          en: 'Instead of [throwing old clothes away], I [donate them].',
          vi: 'Thay vì [vứt quần áo cũ đi], tôi [quyên góp chúng].',
        },
      ],
      pronunciation: [
        {
          sound: 'donate /ˈdoʊ.neɪt/ · single-use /ˈsɪŋ.ɡəl juːs/',
          tip: { vi: 'Donate nhấn ĐÔU: ĐÔU-nêit.', en: 'Stress DO in DO-nate.' },
          example: 'single-use · donate · reduce',
        },
      ],
      audioLines: [
        'I refuse single-use plastic bags when I buy groceries.',
        'Instead of throwing away glass jars, I reuse them for storage.',
        'We donate old books and clothes to local charities.',
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu theo nguyên tắc 3R.', en: 'Read the 3 green swap sentences aloud.' },
      ],
      voicePromptEn: 'I avoid single-use plastic bags, reuse glass jars, and donate old clothes.',
      voicePromptVi: 'Tôi tránh túi ni-lông dùng một lần, tái sử dụng hũ thủy tinh và quyên góp quần áo cũ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chủ đề Môi trường & Sống xanh!', en: 'Day 6: Environment & Recycling Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'environment-speed-drill',
      title: { vi: 'Phản xạ nhanh: Môi trường & Thói quen xanh', en: 'Speed Drill: Environment & Recycling' },
      subtitle: { vi: 'Trả lời trong 4–5 giây về tái chế & tiết kiệm năng lượng', en: 'Answer green-living prompts in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh 4 câu hỏi về thói quen bảo vệ môi trường.',
        en: 'Answer 4 eco-habit questions smoothly.',
      },
      intro: {
        vi: 'Kiểm tra độ nhanh nhạy với từ vựng sống xanh nào!',
        en: 'Test your speed with green-living vocabulary!',
      },
      vocab: [
        { en: 'protect', ipa: '/prəˈtekt/', vi: 'bảo vệ', example: 'We all share a duty to protect nature.' },
      ],
      patterns: [
        {
          en: 'I reduce… / I recycle… / I save energy by…',
          vi: 'Tôi giảm… / Tôi tái chế… / Tôi tiết kiệm điện bằng cách…',
        },
      ],
      pronunciation: [
        {
          sound: 'protect /prəˈtekt/',
          tip: { vi: 'Nhấn âm TÉCT: prờ-TÉCT.', en: 'Stress TECT in pro-TECT.' },
          example: 'protect · recycle · reusable',
        },
      ],
      audioLines: [
        'I protect the environment by recycling, using reusable bags, and saving energy.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I reduce plastic waste by bringing a reusable bottle and recycling at home.',
      voicePromptVi: 'Tôi giảm rác thải nhựa bằng cách mang bình nước cá nhân và tái chế tại nhà.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai rủ bạn tham gia thử thách sống xanh 1 tuần!', en: 'Day 7: Role-play starting a green challenge!' },
      speedDrill: [
        { id: 'w74-sd1', promptEn: 'Say how you reduce plastic waste when shopping.', promptVi: 'Nói cách bạn giảm rác nhựa khi đi mua sắm.', sampleAnswerEn: 'I bring a reusable bag instead of using plastic bags.', sampleAnswerVi: 'Tôi mang túi tái sử dụng thay vì dùng túi ni-lông.', targetSeconds: 4 },
        { id: 'w74-sd2', promptEn: 'Explain how you sort trash at home.', promptVi: 'Giải thích cách bạn phân loại rác ở nhà.', sampleAnswerEn: 'I separate paper and plastic bottles from food waste.', sampleAnswerVi: 'Tôi tách giấy và chai nhựa riêng khỏi rác thực phẩm.', targetSeconds: 5 },
        { id: 'w74-sd3', promptEn: 'Share one way you save energy at home.', promptVi: 'Chia sẻ một cách bạn tiết kiệm điện ở nhà.', sampleAnswerEn: 'I turn off the lights and unplug chargers.', sampleAnswerVi: 'Tôi tắt đèn và rút phích cắm sạc khi không dùng.', targetSeconds: 4 },
        { id: 'w74-sd4', promptEn: 'Invite a friend to volunteer at a park clean-up.', promptVi: 'Rủ bạn tham gia tình nguyện dọn công viên.', sampleAnswerEn: 'Why don’t we volunteer at the park clean-up this Saturday?', sampleAnswerVi: 'Hay thứ Bảy này chúng ta đi tình nguyện dọn công viên nhé?', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week74-roleplay',
      title: { vi: 'Nhập vai: Bắt đầu thói quen xanh ở văn phòng', en: 'Role-Play: Going Green at Work' },
      subtitle: { vi: 'Hội thoại 4 lượt đề xuất ý tưởng sống xanh cùng đồng nghiệp', en: '4-turn workplace eco-habits dialogue' },
      goal: {
        vi: 'Trao đổi và đề xuất 2–3 thói quen xanh dễ áp dụng cùng đồng nghiệp.',
        en: 'Discuss and propose 2–3 easy green habits with a coworker.',
      },
      intro: {
        vi: 'Bạn và đồng nghiệp Nina muốn giảm rác thải nhựa ở văn phòng. Hãy cùng bàn ý tưởng nhé!',
        en: 'You and your coworker Nina want to cut plastic waste at the office. Share your ideas!',
      },
      vocab: [
        { en: 'make a difference', ipa: '/meɪk ə ˈdɪf.ɚ.əns/', vi: 'tạo ra sự khác biệt', example: 'Small changes really make a difference.' },
      ],
      patterns: [
        {
          en: 'We should [use reusable mugs] and [recycle paper] to [reduce waste].',
          vi: 'Chúng ta nên [dùng cốc tái sử dụng] và [tái chế giấy] để [giảm rác thải].',
        },
      ],
      pronunciation: [
        {
          sound: 'difference /ˈdɪf.ɚ.əns/',
          tip: { vi: 'Đọc gọn 2–3 âm: ĐÍF-rần-x.', en: 'Say DIF-fer-ence smoothly.' },
          example: 'make a difference · reusable · plastic waste',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our office uses so many plastic cups every day!' },
        { speaker: 'B', text: 'I agree! Why don’t we encourage everyone to bring a reusable mug?' },
        { speaker: 'A', text: 'Great idea. We can also put a blue recycling bin near the printer.' },
        { speaker: 'B', text: 'Yes! And remember to turn off the lights before leaving to save energy.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại với Nina.', en: 'Complete the 4-turn dialogue with Nina.' },
      ],
      voicePromptEn: "Why don't we bring reusable mugs and set up a recycling bin to reduce plastic waste?",
      voicePromptVi: 'Hay là chúng ta mang cốc cá nhân và đặt thùng tái chế để giảm rác thải nhựa nhé?',
      nextDayTeaser: { vi: 'Tuần 75: Phim ảnh, Âm nhạc & Sách (Movies, Music & Books)!', en: 'Week 75: Movies, Music & Books!' },
      rolePlay: {
        scenario: { vi: 'Đề xuất thói quen xanh tại văn phòng cùng đồng nghiệp Nina.', en: 'Planning eco-friendly office habits with coworker Nina.' },
        partnerName: 'Nina',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Look at all these single-use coffee cups in the trash! How can we reduce waste at work?', vi: 'Nhìn đống ly cà phê dùng một lần trong thùng rác kìa! Làm sao giảm rác ở văn phòng đây?' },
          { speaker: 'learner', en: 'In my opinion, everyone should bring a reusable mug or bottle to cut down on plastic waste.', vi: 'Theo mình, mọi người nên mang cốc hoặc bình nước cá nhân để giảm rác thải nhựa.' },
          { speaker: 'partner', en: 'Good point! What else can our team do to help the environment?', vi: 'Ý hay đấy! Nhóm mình còn có thể làm gì khác để bảo vệ môi trường không?' },
          { speaker: 'learner', en: 'We can separate paper for recycling and always turn off computers to save energy.', vi: 'Chúng ta có thể phân loại giấy để tái chế và luôn tắt máy tính để tiết kiệm điện.' },
        ],
      },
      rubricCriteria: [
        { id: 'w74-c1', label: { vi: 'Dùng đúng từ vựng môi trường & tái chế', en: 'Used environment & recycling vocabulary' }, description: { vi: 'Tự đánh giá việc dùng reusable, plastic waste, save energy.', en: 'Self-assess eco-friendly vocabulary.' }, maxPoints: 5 },
        { id: 'w74-c2', label: { vi: 'Đề xuất giải pháp rõ ràng, thực tế', en: 'Proposed practical green solutions' }, description: { vi: 'Tự đánh giá tính tự nhiên khi đề xuất.', en: 'Self-assess clarity of suggestions.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_75 = buildWeekLessons({
  weekNumber: 75,
  level: 'Level A1→A2',
  weekTitleVi: 'Phim ảnh, Âm nhạc & Sách',
  weekTitleEn: 'Movies, Music & Books',
  days: [
    {
      dayNumber: 1,
      slug: 'genres-and-favorites',
      title: { vi: 'Nói về thể loại phim, nhạc & sách yêu thích', en: 'Talking About Movies, Music & Books' },
      subtitle: { vi: 'comedy, thriller, documentary, novel, playlist', en: 'Share your favorite genres and why you like them' },
      goal: {
        vi: 'Nói được thể loại phim, nhạc hoặc sách yêu thích kèm lý do ngắn gọn.',
        en: 'Name your favorite movie, music, or book genres and explain why.',
      },
      intro: {
        vi: 'Giải trí là chủ đề kết nối bạn bè nhanh nhất! Tuần 75 giúp bạn nói về bộ phim vừa xem, bản nhạc đang nghe hay cuốn sách tâm đắc.',
        en: 'Entertainment is the fastest way to bond! Talk about movies, music, and books you love this week.',
      },
      vocab: [
        { en: 'comedy', ipa: '/ˈkɑː.mə.di/', vi: 'phim hài', example: 'I love watching a light comedy after work.' },
        { en: 'documentary', ipa: '/ˌdɑːk.jəˈmen.t̬ɚ.i/', vi: 'phim tài liệu', example: 'I watched a fascinating nature documentary.' },
        { en: 'novel', ipa: '/ˈnɑː.vəl/', vi: 'tiểu thuyết', example: 'I am reading a mystery novel before bed.' },
        { en: 'soundtrack', ipa: '/ˈsaʊnd.træk/', vi: 'nhạc phim', example: 'The movie has an unforgettable soundtrack.' },
        { en: 'recommend', ipa: '/ˌrek.əˈmend/', vi: 'giới thiệu / đề cử', example: 'Can you recommend a good book?' },
      ],
      patterns: [
        {
          en: "I'm really into [comedies and nature documentaries] because [they help me relax].",
          vi: 'Tôi rất thích [phim hài và phim tài liệu thiên nhiên] vì [chúng giúp tôi thư giãn].',
        },
      ],
      pronunciation: [
        {
          sound: 'comedy /ˈkɑː.mə.di/ · documentary /ˌdɑːk.jəˈmen.t̬ɚ.i/',
          tip: { vi: 'Comedy nhấn CÓ: CÓ-mơ-đi. Documentary nhấn MÉN: đo-kiu-MÉN-tơ-ri.', en: 'Stress COM in COM-e-dy and MEN in doc-u-MEN-ta-ry.' },
          example: 'comedy · documentary · novel',
        },
      ],
      audioLines: [
        "I'm really into comedies because they always cheer me up.",
        'On weekends, I listen to acoustic music while reading a novel.',
        'Have you seen any good documentaries lately?',
        'The soundtrack of that film is so relaxing!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và đọc to theo.', en: 'Listen to the 4 lines and repeat.' },
        { vi: 'Thu âm 1 câu nói về thể loại phim hoặc nhạc bạn thích.', en: 'Record 1 sentence about your favorite movie or music genre.' },
      ],
      voicePromptEn: "I'm really into comedies and mystery novels because they help me relax after work.",
      voicePromptVi: 'Tôi rất thích phim hài và tiểu thuyết trinh thám vì chúng giúp tôi thư giãn sau giờ làm.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe review phim ngắn & quyết định có nên đi xem không!', en: 'Day 2: Listening to a short movie review!' },
    },
    {
      dayNumber: 2,
      slug: 'movie-review-listening',
      title: { vi: 'Nghe sâu: Review phim & Cảm nhận người xem', en: 'Deep Listening: Mini Movie Review' },
      subtitle: { vi: 'plot, acting, predictable, worth watching', en: 'Catch whether a speaker recommends a movie' },
      goal: {
        vi: 'Nghe hiểu lời khen chê về cốt truyện (plot), diễn xuất (acting) và kết luận có đáng xem không.',
        en: 'Understand opinions on plot, acting, and whether a film is worth watching.',
      },
      intro: {
        vi: 'Nghe hai người bạn bàn về bộ phim mới ra rạp tối qua nhé!',
        en: 'Listen to two friends reviewing a movie they watched last night!',
      },
      vocab: [
        { en: 'plot', ipa: '/plɑːt/', vi: 'cốt truyện', example: 'The plot was exciting from start to finish.' },
        { en: 'acting', ipa: '/ˈæk.tɪŋ/', vi: 'diễn xuất', example: 'The acting was brilliant.' },
        { en: 'worth watching', ipa: '/wɝːθ ˈwɑː.tʃɪŋ/', vi: 'đáng xem', example: 'It is definitely worth watching!' },
      ],
      patterns: [
        {
          en: 'The [plot] was [a bit slow], but the [acting] made it worth watching.',
          vi: '[Cốt truyện] hơi [chậm], nhưng [diễn xuất] khiến phim vẫn đáng xem.',
        },
      ],
      pronunciation: [
        {
          sound: 'worth /wɝːθ/',
          tip: { vi: 'Đọc là uớt-th (thè nhẹ đầu lưỡi ở âm /θ/).', en: 'End worth with a voiceless /θ/.' },
          example: 'plot · acting · worth watching',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So, how was the new sci-fi movie last night?' },
        { speaker: 'B', text: 'I loved it! The plot was surprising, and the acting was fantastic.' },
        { speaker: 'A', text: 'Was it scary at all?' },
        { speaker: 'B', text: 'Not really, just exciting. And the soundtrack was amazing—definitely worth watching!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the check.' },
      ],
      voicePromptEn: 'The plot was surprising and the acting was fantastic. It is definitely worth watching!',
      voicePromptVi: 'Cốt truyện bất ngờ và diễn xuất tuyệt vời. Bộ phim chắc chắn rất đáng xem!',
      nextDayTeaser: { vi: 'Ngày 3: Nghe chia sẻ gu âm nhạc & podcast khi di chuyển!', en: 'Day 3: Music playlists & podcasts!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra nhận xét của người B.', en: 'Check Speaker B’s review.' },
        items: [
          {
            id: 'w75d2-q1',
            question: { vi: 'Người B đánh giá bộ phim mới thế nào?', en: 'How did Speaker B feel about the movie?' },
            options: ['Khá đáng sợ và buồn ngủ', 'Cốt truyện bất ngờ, diễn xuất hay và đáng xem', 'Nhạc phim hơi dở'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "The plot was surprising, and the acting was fantastic... definitely worth watching!"', en: 'Surprising plot, fantastic acting, and worth watching.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'music-playlists-listening',
      title: { vi: 'Nghe sâu: Gu âm nhạc & Nghe gì khi làm việc', en: 'Deep Listening: Music Tastes & Playlists' },
      subtitle: { vi: 'upbeat, acoustic, lyrics, live concert', en: 'Catch music preferences and listening habits' },
      goal: {
        vi: 'Nghe hiểu các từ miêu tả thể loại nhạc (upbeat, acoustic) và hoàn cảnh nghe nhạc.',
        en: 'Understand music descriptions and when someone listens to them.',
      },
      intro: {
        vi: 'Bạn hay nghe nhạc sôi động khi tập thể dục hay nhạc nhẹ khi làm việc? Nghe hai bạn trẻ chia sẻ playlist nhé!',
        en: 'Listen to two friends talking about their favorite playlists for work and workouts!',
      },
      vocab: [
        { en: 'upbeat', ipa: '/ˈʌp.biːt/', vi: 'sôi động / vui tươi', example: 'I listen to upbeat pop songs at the gym.' },
        { en: 'lyrics', ipa: '/ˈlɪr.ɪks/', vi: 'lời bài hát', example: 'That song has really meaningful lyrics.' },
        { en: 'concert', ipa: '/ˈkɑːn.sɚt/', vi: 'buổi hòa nhạc', example: 'I went to an outdoor concert last month.' },
      ],
      patterns: [
        {
          en: 'I listen to [upbeat music] when I [work out], and [calm instrumentals] when I [study].',
          vi: 'Tôi nghe [nhạc sôi động] khi [tập thể dục], và [nhạc không lời nhẹ nhàng] khi [học].',
        },
      ],
      pronunciation: [
        {
          sound: 'lyrics /ˈlɪr.ɪks/ · concert /ˈkɑːn.sɚt/',
          tip: { vi: 'Lyrics nhấn LÍ: LÍ-rịk-x. Concert nhấn CÓN: CÓN-sợt.', en: 'Stress LYR in LYR-ics and CON in CON-cert.' },
          example: 'upbeat · lyrics · live concert',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What kind of music do you listen to while working?' },
        { speaker: 'B', text: 'I prefer soft acoustic music without lyrics so I can focus.' },
        { speaker: 'A', text: 'Same! What about at the gym?' },
        { speaker: 'B', text: 'At the gym, I switch to upbeat pop—it keeps my energy high!' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi.', en: 'Listen twice and answer the quiz.' },
      ],
      voicePromptEn: 'I listen to soft acoustic music while working, and upbeat pop at the gym.',
      voicePromptVi: 'Tôi nghe nhạc acoustic nhẹ nhàng khi làm việc, và nhạc pop sôi động ở phòng gym.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe giới thiệu một cuốn sách hay & thói quen đọc sách!', en: 'Day 4: Recommending a great book!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra gu nghe nhạc của người B.', en: 'Check Speaker B’s music habits.' },
        items: [
          {
            id: 'w75d3-q1',
            question: { vi: 'Vì sao người B nghe nhạc acoustic không lời khi làm việc?', en: 'Why does Speaker B listen to acoustic music without lyrics at work?' },
            options: ['Để dễ tập trung', 'Để dễ ngủ', 'Vì không có tai nghe'],
            correctIndex: 0,
            explanation: { vi: 'B nói: "without lyrics so I can focus."', en: 'So they can focus.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'book-recommendation-listening',
      title: { vi: 'Nghe sâu: Giới thiệu một cuốn sách hay', en: 'Deep Listening: Recommending a Book' },
      subtitle: { vi: 'author, chapter, page-turner, borrow', en: 'Catch book topics and why a friend likes them' },
      goal: {
        vi: 'Nghe hiểu thể loại sách, nội dung chính và lý do cuốn sách đáng đọc.',
        en: 'Understand book genres, main topics, and why someone recommends a book.',
      },
      intro: {
        vi: 'Nghe Mai giới thiệu cuốn sách cô ấy vừa đọc xong cho đồng nghiệp nhé!',
        en: 'Listen to Mai recommending a book she just finished to a coworker!',
      },
      vocab: [
        { en: 'author', ipa: '/ˈɑː.θɚ/', vi: 'tác giả', example: 'Who is the author of this book?' },
        { en: 'chapter', ipa: '/ˈtʃæp.tɚ/', vi: 'chương sách', example: 'I read one chapter before sleeping.' },
        { en: 'couldn’t put it down', ipa: '/ˈkʊd.ənt pʊt ɪt daʊn/', vi: 'cuốn hút đến mức không đặt xuống được', example: 'It was so good I couldn’t put it down!' },
      ],
      patterns: [
        {
          en: "It's a [short novel] about [friendship]. I couldn't put it down!",
          vi: 'Đó là một [tiểu thuyết ngắn] về [tình bạn]. Mình đọc một mạch không dứt ra được!',
        },
      ],
      pronunciation: [
        {
          sound: 'author /ˈɑː.θɚ/',
          tip: { vi: 'Nhấn âm đầu O: O-thờ (âm /θ/ thè nhẹ đầu lưỡi).', en: 'Stress AU in AU-thor with a clear /θ/.' },
          example: 'author · chapter · couldn’t put it down',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What are you reading these days?' },
        { speaker: 'B', text: 'I just finished a great mystery novel by a Japanese author.' },
        { speaker: 'A', text: 'Oh, nice! Was it long?' },
        { speaker: 'B', text: 'Only twelve short chapters, and the ending was so clever I couldn’t put it down!' },
      ],
      missionSteps: [
        { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
      ],
      voicePromptEn: "I just finished a mystery novel with twelve short chapters—I couldn't put it down!",
      voicePromptVi: 'Mình vừa đọc xong một cuốn tiểu thuyết trinh thám có 12 chương ngắn—cuốn hút không đặt xuống được!',
      nextDayTeaser: { vi: 'Ngày 5: Mẫu câu giới thiệu & hỏi gu giải trí tự nhiên!', en: 'Day 5: Recommending favorites naturally!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thông tin cuốn sách.', en: 'Check the book details.' },
        items: [
          {
            id: 'w75d4-q1',
            question: { vi: 'Cuốn sách người B vừa đọc thuộc thể loại gì?', en: 'What genre is the book Speaker B just finished?' },
            options: ['Sách nấu ăn', 'Tiểu thuyết trinh thám (mystery novel)', 'Truyện tranh'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "I just finished a great mystery novel..."', en: 'A mystery novel.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'recommending-favorites',
      title: { vi: 'Giới thiệu phim, nhạc & sách cho bạn bè', en: 'Recommending Movies, Music & Books' },
      subtitle: { vi: 'If you like…, you should check out…, It’s about…', en: 'Give tailored recommendations to friends' },
      goal: {
        vi: 'Dùng được mẫu câu "If you like…, you should check out…" để giới thiệu phim/sách/nhạc.',
        en: 'Use "If you like…, you should check out…" to recommend favorites.',
      },
      intro: {
        vi: 'Học cách giới thiệu phim hay hoặc bài hát tủ cho bạn bè nghe thật tự nhiên và cuốn hút!',
        en: 'Learn to recommend a great movie, song, or book based on your friend’s taste!',
      },
      vocab: [
        { en: 'check out', ipa: '/tʃek aʊt/', vi: 'xem thử / nghe thử', example: 'You should check out this new series.' },
        { en: 'relaxing', ipa: '/rɪˈlæk.sɪŋ/', vi: 'thư giãn', example: 'This playlist is super relaxing.' },
      ],
      patterns: [
        {
          en: 'If you like [comedies], you should check out [this show].',
          vi: 'Nếu bạn thích [phim hài], bạn nên xem thử [chương trình này].',
        },
      ],
      pronunciation: [
        {
          sound: 'relaxing /rɪˈlæk.sɪŋ/',
          tip: { vi: 'Nhấn âm LÁC: rì-LÁC-xình.', en: 'Stress LAX in re-LAX-ing.' },
          example: 'check out · relaxing · soundtrack',
        },
      ],
      audioLines: [
        'If you like nature documentaries, you should check out Planet Earth.',
        "It's about wildlife and oceans, and the visuals are breathtaking.",
        'I can send you the link to my relaxing acoustic playlist.',
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu giới thiệu sản phẩm giải trí.', en: 'Read the 3 recommendation lines aloud.' },
      ],
      voicePromptEn: 'If you like comedies, you should check out this movie. The acting is great!',
      voicePromptVi: 'Nếu bạn thích phim hài, bạn nên xem thử bộ phim này. Diễn xuất rất hay!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill nói về phim, nhạc & sách!', en: 'Day 6: Entertainment Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'entertainment-speed-drill',
      title: { vi: 'Phản xạ nhanh: Phim ảnh, Âm nhạc & Sách', en: 'Speed Drill: Movies, Music & Books' },
      subtitle: { vi: 'Trả lời trong 4–5 giây về gu giải trí', en: 'Share genres and recommendations fast' },
      goal: {
        vi: 'Trả lời trôi chảy 4 câu hỏi về sở thích phim, nhạc và sách.',
        en: 'Answer 4 questions about movies, music, and books smoothly.',
      },
      intro: {
        vi: 'Thử phản xạ ngay khi có người hỏi về sở thích giải trí của bạn nhé!',
        en: 'Practice fast replies for everyday entertainment small talk!',
      },
      vocab: [
        { en: 'favorite', ipa: '/ˈfeɪ.vər.ɪt/', vi: 'yêu thích nhất', example: 'What is your favorite movie genre?' },
      ],
      patterns: [
        {
          en: "I'm into… / You should check out…",
          vi: 'Tôi thích… / Bạn nên xem thử…',
        },
      ],
      pronunciation: [
        {
          sound: 'favorite /ˈfeɪ.vər.ɪt/',
          tip: { vi: 'Đọc gọn 2 âm: FÂY-vrịt.', en: 'Say FA-vorite smoothly in 2–3 syllables.' },
          example: 'favorite · comedy · documentary',
        },
      ],
      audioLines: [
        "I'm into comedies and soft acoustic music. You should check out this film!",
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "My favorite genre is comedy, and I'm reading a short mystery novel right now.",
      voicePromptVi: 'Thể loại yêu thích của tôi là phim hài, và hiện tôi đang đọc một tiểu thuyết trinh thám ngắn.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai trao đổi gu phim & giới thiệu sách hay với bạn!', en: 'Day 7: Role-play swapping movie & book picks!' },
      speedDrill: [
        { id: 'w75-sd1', promptEn: 'Say what kind of movies you like.', promptVi: 'Nói bạn thích thể loại phim gì.', sampleAnswerEn: "I'm really into comedies and action movies.", sampleAnswerVi: 'Mình rất thích phim hài và phim hành động.', targetSeconds: 4 },
        { id: 'w75-sd2', promptEn: 'Say what music you listen to while working.', promptVi: 'Nói bạn nghe nhạc gì khi làm việc.', sampleAnswerEn: 'I listen to soft acoustic music so I can focus.', sampleAnswerVi: 'Mình nghe nhạc acoustic nhẹ nhàng để dễ tập trung.', targetSeconds: 4 },
        { id: 'w75-sd3', promptEn: 'Recommend a movie because of its plot and acting.', promptVi: 'Giới thiệu một bộ phim vì cốt truyện và diễn xuất hay.', sampleAnswerEn: 'The plot and acting are great—it’s worth watching!', sampleAnswerVi: 'Cốt truyện và diễn xuất đều hay—rất đáng xem!', targetSeconds: 5 },
        { id: 'w75-sd4', promptEn: 'Ask a friend to recommend a good book.', promptVi: 'Nhờ bạn giới thiệu một cuốn sách hay.', sampleAnswerEn: 'Can you recommend a good novel to read?', sampleAnswerVi: 'Bạn giới thiệu giúp mình một cuốn tiểu thuyết hay nhé?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week75-roleplay',
      title: { vi: 'Nhập vai: Giới thiệu phim & sách hay cuối tuần', en: 'Role-Play: Swapping Movie & Book Picks' },
      subtitle: { vi: 'Hội thoại 4 lượt chia sẻ gu giải trí cùng bạn bè', en: '4-turn movies, music & books dialogue' },
      goal: {
        vi: 'Hỏi đáp gu phim/nhạc/sách và giới thiệu được một tác phẩm kèm lý do.',
        en: 'Share your entertainment tastes and recommend one title with reasons.',
      },
      intro: {
        vi: 'Tối thứ Sáu rảnh rỗi, cùng bạn thân Hannah trao đổi xem cuối tuần này nên xem phim gì và đọc sách gì nhé!',
        en: 'It’s Friday evening—swap movie, music, and book recommendations with your friend Hannah!',
      },
      vocab: [
        { en: 'lend', ipa: '/lend/', vi: 'cho mượn', example: 'I can lend you my copy tomorrow.' },
      ],
      patterns: [
        {
          en: "If you like [mysteries], you should check out [this book]. It's [worth reading]!",
          vi: 'Nếu bạn thích [trinh thám], bạn nên đọc thử [cuốn này]. Nó rất [đáng đọc]!',
        },
      ],
      pronunciation: [
        {
          sound: 'lend /lend/',
          tip: { vi: 'Giữ âm /nd/ ở cuối: len-đ.', en: 'Keep the final /nd/ in lend.' },
          example: 'lend · worth watching · soundtrack',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Any good movie or book recommendations for the weekend?' },
        { speaker: 'B', text: 'If you like comedies, you should check out this new film—the acting is hilarious!' },
        { speaker: 'A', text: 'Awesome! What about music or books?' },
        { speaker: 'B', text: "I'm reading a short mystery novel right now. I can lend it to you next week!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai với Hannah.', en: 'Complete the 4-turn role-play with Hannah.' },
      ],
      voicePromptEn: 'If you like comedies, check out this movie! I can also lend you my mystery novel.',
      voicePromptVi: 'Nếu bạn thích phim hài thì xem thử phim này nhé! Mình cũng có thể cho bạn mượn cuốn tiểu thuyết trinh thám.',
      nextDayTeaser: { vi: 'Tuần 76: Checkpoint 7 · Tổng ôn Ý kiến, Sức khỏe & Lối sống (Tuần 67–75)!', en: 'Week 76: Checkpoint 7 · Opinions, Health & Lifestyle Review!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi gợi ý phim, nhạc và sách hay cùng bạn Hannah.', en: 'Swapping movie, music, and book picks with Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! I have a free weekend and need something fun to watch or read. What genres are you into?', vi: 'Này! Cuối tuần mình rảnh và muốn tìm gì đó hay để xem hoặc đọc. Bạn thích thể loại gì?' },
          { speaker: 'learner', en: "I'm really into comedies and nature documentaries. If you want a laugh, check out the new comedy—it's worth watching!", vi: 'Mình rất thích phim hài và phim tài liệu thiên nhiên. Nếu muốn cười thư giãn, bạn xem thử phim hài mới đi—đáng xem lắm!' },
          { speaker: 'partner', en: 'Nice, I will add it to my list! Are you reading any good books or listening to new playlists?', vi: 'Tuyệt, mình sẽ thêm vào danh sách! Bạn có đang đọc sách hay nghe playlist nào mới không?' },
          { speaker: 'learner', en: "I'm reading a short mystery novel and listening to soft acoustic music. I can lend you the book when I finish!", vi: 'Mình đang đọc một cuốn tiểu thuyết trinh thám ngắn và nghe nhạc acoustic nhẹ. Đọc xong mình cho bạn mượn nhé!' },
        ],
      },
      rubricCriteria: [
        { id: 'w75-c1', label: { vi: 'Dùng đúng từ vựng phim, nhạc & sách', en: 'Used movie, music & book vocabulary' }, description: { vi: 'Tự đánh giá việc dùng genre, plot, acoustic, novel.', en: 'Self-assess entertainment terms.' }, maxPoints: 5 },
        { id: 'w75-c2', label: { vi: 'Giới thiệu tác phẩm kèm lý do tự nhiên', en: 'Recommended titles with clear reasons' }, description: { vi: 'Tự đánh giá câu gợi ý và lý do.', en: 'Self-assess recommendation fluency.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_76 = buildWeekLessons({
  weekNumber: 76,
  level: 'Level A1→A2',
  weekTitleVi: 'Checkpoint 7 · Ôn tập Tuần 67–75',
  weekTitleEn: 'Checkpoint 7 · Opinions, Health & Lifestyle Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint7-opinions-advice-review',
      title: { vi: 'Ôn tập 1: Nêu ý kiến, Lời khuyên & So sánh nhất', en: 'Review 1: Opinions, Advice & Superlatives' },
      subtitle: { vi: 'In my opinion, should, Why don’t we, the most…', en: 'Combine Weeks 67–69 in natural speaking' },
      goal: {
        vi: 'Kết hợp nhuần nhuyễn nêu ý kiến, đưa lời khuyên và chọn phương án tốt nhất.',
        en: 'Blend opinions, advice, and superlatives smoothly in one conversation.',
      },
      intro: {
        vi: 'Chào mừng tới Checkpoint 7! Hôm nay mình ôn lại bộ ba Tuần 67–69: Nêu ý kiến + Khuyên nhủ + So sánh nhất.',
        en: 'Welcome to Checkpoint 7! Today we combine Weeks 67–69: sharing opinions, giving advice, and picking the best option.',
      },
      vocab: [
        { en: 'in my opinion', ipa: '/ɪn maɪ əˈpɪn.jən/', vi: 'theo ý kiến của tôi', example: 'In my opinion, walking is the best habit.' },
        { en: 'If I were you', ipa: '/ɪf aɪ wɝː juː/', vi: 'nếu tôi là bạn', example: 'If I were you, I would rest tonight.' },
        { en: 'best value', ipa: '/best ˈvæl.juː/', vi: 'đáng tiền nhất', example: 'Option B is the best value overall.' },
      ],
      patterns: [
        {
          en: 'In my opinion, [Option A] is the [most convenient]. You should [try it].',
          vi: 'Theo tôi, [Phương án A] là [tiện lợi nhất]. Bạn nên [thử nó].',
        },
      ],
      pronunciation: [
        {
          sound: 'should /ʃʊd/ · opinion /əˈpɪn.jən/',
          tip: { vi: 'Nhớ L câm trong should và nhấn PIN trong o-PIN-ion.', en: 'Keep L silent in should and stress PIN in o-PIN-ion.' },
          example: 'in my opinion · should · the best value',
        },
      ],
      audioLines: [
        'In my opinion, taking the morning train is the fastest and most convenient choice.',
        'I see your point, but you should book your ticket early.',
        'If I were you, I would choose the middle seat—it is the best value.',
      ],
      missionSteps: [
        { vi: 'Đọc to 3 câu tổng hợp mẫu câu Tuần 67–69.', en: 'Read the 3 review lines from Weeks 67–69 aloud.' },
        { vi: 'Thu âm 1 câu nêu ý kiến + lời khuyên của riêng bạn.', en: 'Record 1 combined opinion + advice sentence.' },
      ],
      voicePromptEn: 'In my opinion, Option B is the best value. If I were you, I would book it today.',
      voicePromptVi: 'Theo tôi, Phương án B đáng tiền nhất. Nếu tôi là bạn, tôi sẽ đặt ngay hôm nay.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tổng hợp Định lượng & Sống khỏe (Tuần 70–71)!', en: 'Day 2: Listening review on Quantifiers & Fitness!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint7-quantifiers-fitness-listening',
      title: { vi: 'Nghe ôn tập: Định lượng & Thói quen khỏe', en: 'Listening Review: Quantifiers & Fitness' },
      subtitle: { vi: 'too much, enough, a few, work out, balanced diet', en: 'Review Weeks 70–71 through natural dialogue' },
      goal: {
        vi: 'Nghe bắt chuẩn các từ định lượng và thói quen tập luyện, ăn uống.',
        en: 'Catch quantifiers and fitness habits accurately in one dialogue.',
      },
      intro: {
        vi: 'Nghe cuộc trò chuyện giữa hai người bạn đang điều chỉnh lại chế độ ăn uống và tập luyện nhé!',
        en: 'Listen to two friends reviewing their diet and workout routines!',
      },
      vocab: [
        { en: 'cut back on', ipa: '/kʌt bæk ɑːn/', vi: 'cắt giảm', example: 'I cut back on sugary drinks.' },
        { en: 'stay in shape', ipa: '/steɪ ɪn ʃeɪp/', vi: 'giữ dáng / giữ sức', example: 'I jog twice a week to stay in shape.' },
      ],
      patterns: [
        {
          en: 'I used to drink too much [soda], so now I drink [enough water].',
          vi: 'Trước đây tôi uống quá nhiều [nước ngọt], nên giờ tôi uống [đủ nước].',
        },
      ],
      pronunciation: [
        {
          sound: 'enough /ɪˈnʌf/',
          tip: { vi: 'Nhớ âm /f/ cuối: ì-NẮF.', en: 'End enough with /f/.' },
          example: 'enough water · too much sugar · stay in shape',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How is your new fitness routine going?' },
        { speaker: 'B', text: 'Great! I work out three times a week and stretch every morning.' },
        { speaker: 'A', text: 'Nice! Did you change your meals too?' },
        { speaker: 'B', text: 'Yes, I used to eat too many sweets, so now I only have a few on weekends and drink plenty of water.' },
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần và trả lời câu hỏi kiểm tra.', en: 'Listen twice and complete the check.' },
      ],
      voicePromptEn: 'I work out three times a week, eat only a few sweets, and drink plenty of water.',
      voicePromptVi: 'Tôi tập thể dục 3 lần một tuần, chỉ ăn vài đồ ngọt và uống thật nhiều nước.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe ôn tập Khám bệnh & Thời tiết (Tuần 72–73)!', en: 'Day 3: Listening review on Doctor Visits & Weather!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra sự thay đổi thói quen của người B.', en: 'Check Speaker B’s routine changes.' },
        items: [
          {
            id: 'w76d2-q1',
            question: { vi: 'Người B hiện tại ăn đồ ngọt thế nào?', en: 'How often does Speaker B eat sweets now?' },
            options: ['Mỗi ngày sau bữa trưa', 'Chỉ ăn một vài món vào cuối tuần', 'Không bao giờ ăn nữa'],
            correctIndex: 1,
            explanation: { vi: 'B nói: "now I only have a few on weekends."', en: 'Only a few on weekends.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint7-health-weather-listening',
      title: { vi: 'Nghe ôn tập: Sức khỏe & Thời tiết cuối tuần', en: 'Listening Review: Health & Weather' },
      subtitle: { vi: 'sore throat, prescription, forecast, chilly, layers', en: 'Review Weeks 72–73 in real context' },
      goal: {
        vi: 'Nghe hiểu thông tin triệu chứng bệnh kết hợp dự báo thời tiết.',
        en: 'Understand health updates and weather forecasts together.',
      },
      intro: {
        vi: 'Trời trở lạnh rất dễ bị cảm! Nghe hai người bạn hỏi thăm nhau và xem dự báo thời tiết nhé.',
        en: 'Chilly weather can bring a cold! Listen to two friends checking on health and the forecast.',
      },
      vocab: [
        { en: 'under the weather', ipa: '/ˈʌn.dɚ ðə ˈweð.ɚ/', vi: 'hơi mệt / ốm nhẹ', example: 'I felt under the weather yesterday.' },
        { en: 'clear skies', ipa: '/klɪr skaɪz/', vi: 'trời quang mây', example: 'Sunday will bring clear skies.' },
      ],
      patterns: [
        {
          en: "I've had [a cough] since [Monday], and the weather is [chilly].",
          vi: 'Tôi bị [ho] từ [thứ Hai], mà thời tiết lại đang [se lạnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'chilly /ˈtʃɪl.i/ · prescription /prɪˈskrɪp.ʃən/',
          tip: { vi: 'Chilly âm /tʃ/: CHÍ-li. Prescription nhấn KRÍP.', en: 'Use /tʃ/ in chilly and stress SCRIP in pre-SCRIP-tion.' },
          example: 'under the weather · prescription · chilly',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you feeling better today? You sounded under the weather on Tuesday.' },
        { speaker: 'B', text: 'Much better! The doctor gave me a three-day prescription, and I took one tablet after meals.' },
        { speaker: 'A', text: 'Good to hear! The forecast says it will be chilly at 17 degrees tonight.' },
        { speaker: 'B', text: 'Thanks for the heads-up—I will wear layers and drink warm tea!' },
      ],
      missionSteps: [
        { vi: 'Nghe và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the check.' },
      ],
      voicePromptEn: 'I finished my three-day prescription, and tonight I will wear layers because it is 17 degrees.',
      voicePromptVi: 'Mình uống xong đơn thuốc 3 ngày rồi, tối nay mình sẽ mặc nhiều lớp áo vì trời 17 độ.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe ôn tập Sống xanh & Giải trí (Tuần 74–75)!', en: 'Day 4: Listening review on Environment & Entertainment!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết sức khỏe và thời tiết.', en: 'Check the health and weather details.' },
        items: [
          {
            id: 'w76d3-q1',
            question: { vi: 'Dự báo thời tiết tối nay nhiệt độ bao nhiêu?', en: 'What temperature is forecast for tonight?' },
            options: ['17 độ', '23 độ', '28 độ'],
            correctIndex: 0,
            explanation: { vi: 'A nói: "it will be chilly at 17 degrees tonight."', en: '17 degrees tonight.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint7-green-entertainment-listening',
      title: { vi: 'Nghe ôn tập: Sống xanh & Giải trí cuối tuần', en: 'Listening Review: Eco-Habits & Entertainment' },
      subtitle: { vi: 'documentary, reusable, volunteer, worth watching', en: 'Review Weeks 74–75 in a friendly chat' },
      goal: {
        vi: 'Nghe hiểu cuộc trò chuyện kết hợp chủ đề phim tài liệu môi trường và thói quen xanh.',
        en: 'Follow a conversation linking nature documentaries and eco-friendly habits.',
      },
      intro: {
        vi: 'Nghe hai người bạn bàn về bộ phim tài liệu thiên nhiên vừa xem và kế hoạch dọn công viên cuối tuần!',
        en: 'Listen to two friends chatting about a nature documentary and a weekend clean-up!',
      },
      vocab: [
        { en: 'worth watching', ipa: '/wɝːθ ˈwɑː.tʃɪŋ/', vi: 'đáng xem', example: 'That documentary is worth watching.' },
        { en: 'plastic waste', ipa: '/ˈplæs.tɪk weɪst/', vi: 'rác thải nhựa', example: 'It shows how to reduce plastic waste.' },
      ],
      patterns: [
        {
          en: 'If you like [documentaries], you should check it out—it inspired me to [recycle more].',
          vi: 'Nếu bạn thích [phim tài liệu], bạn nên xem thử—nó truyền cảm hứng cho tôi [tái chế nhiều hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'documentary /ˌdɑːk.jəˈmen.t̬ɚ.i/',
          tip: { vi: 'Nhấn âm MÉN: đo-kiu-MÉN-tơ-ri.', en: 'Stress MEN in doc-u-MEN-ta-ry.' },
          example: 'documentary · worth watching · plastic waste',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I watched an ocean documentary last night—definitely worth watching!' },
        { speaker: 'B', text: 'Oh, what was it about?' },
        { speaker: 'A', text: 'How reducing plastic waste helps sea life. Now I always carry my reusable bag.' },
        { speaker: 'B', text: "I'll check it out tonight! Also, are you still volunteering at the park clean-up on Sunday?" },
      ],
      missionSteps: [
        { vi: 'Nghe và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the check.' },
      ],
      voicePromptEn: 'That ocean documentary is worth watching—it inspired me to reduce plastic waste every day.',
      voicePromptVi: 'Bộ phim tài liệu đại dương đó rất đáng xem—nó truyền cảm hứng cho mình giảm rác nhựa mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 5: Tự kiểm tra 6 kỹ năng giao tiếp trọng tâm Module 4!', en: 'Day 5: Module 4 speaking self-check!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra nội dung bộ phim tài liệu.', en: 'Check the documentary topic.' },
        items: [
          {
            id: 'w76d4-q1',
            question: { vi: 'Bộ phim tài liệu nói về điều gì?', en: 'What was the documentary about?' },
            options: ['Lịch sử âm nhạc', 'Cách giảm rác thải nhựa giúp sinh vật biển', 'Các món ăn đường phố'],
            correctIndex: 1,
            explanation: { vi: 'A nói: "How reducing plastic waste helps sea life."', en: 'How reducing plastic waste helps sea life.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint7-speaking-synthesis',
      title: { vi: 'Tổng hợp nói: Quan điểm, Sức khỏe & Lối sống', en: 'Speaking Synthesis: Lifestyle & Opinions' },
      subtitle: { vi: 'Nối 2–3 ý thành đoạn chia sẻ ngắn 15 giây', en: 'Connect 2–3 ideas into a 15-second mini-talk' },
      goal: {
        vi: 'Nói liền mạch 3 câu nối tiếp nhau về thói quen sống khỏe, sống xanh và sở thích cá nhân.',
        en: 'Deliver a smooth 3-sentence mini-talk on lifestyle, health, and entertainment.',
      },
      intro: {
        vi: 'Ở trình độ A1→A2, bạn không chỉ nói từng câu rời rạc mà có thể nối 3 câu thành một đoạn chia sẻ trôi chảy!',
        en: 'At A1→A2, connect 3 sentences smoothly into a natural mini-talk!',
      },
      vocab: [
        { en: 'overall', ipa: '/ˌoʊ.vɚˈɑːl/', vi: 'nhìn chung', example: 'Overall, small habits make a big difference.' },
      ],
      patterns: [
        {
          en: 'In my opinion, [staying healthy] is simple. I [work out] twice a week, and I [recycle] at home.',
          vi: 'Theo tôi, [sống khỏe] rất đơn giản. Tôi [tập thể dục] 2 lần/tuần và [tái chế] ở nhà.',
        },
      ],
      pronunciation: [
        {
          sound: 'overall /ˌoʊ.vɚˈɑːl/',
          tip: { vi: 'Nhấn âm ÓL: ôu-vơ-ÓL.', en: 'Stress ALL in o-ver-ALL.' },
          example: 'in my opinion · overall · make a difference',
        },
      ],
      audioLines: [
        'In my opinion, staying healthy and green is easier than people think.',
        'I walk to work when the weather is mild, and I bring a reusable bottle.',
        'In the evening, I relax with an acoustic playlist and a good novel.',
      ],
      missionSteps: [
        { vi: 'Đọc liền mạch cả 3 câu không ngắt quãng lâu.', en: 'Read all 3 sentences smoothly as one mini-talk.' },
      ],
      voicePromptEn: 'In my opinion, small habits make the biggest difference. I work out twice a week, recycle at home, and relax with good music.',
      voicePromptVi: 'Theo tôi, những thói quen nhỏ tạo nên khác biệt lớn nhất. Tôi tập hai lần/tuần, tái chế ở nhà và thư giãn với nhạc hay.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng ôn Tuần 67–75!', en: 'Day 6: Checkpoint 7 Full Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint7-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tổng ôn Tuần 67–75', en: 'Speed Drill: Checkpoint 7 Review' },
      subtitle: { vi: '4 tình huống tổng hợp toàn bộ Module 4', en: '4 rapid-fire prompts across Weeks 67–75' },
      goal: {
        vi: 'Phản xạ nhanh 4 chủ đề: ý kiến, lời khuyên, khám bệnh và thời tiết/môi trường.',
        en: 'Respond rapidly across opinions, advice, health, and weather/eco topics.',
      },
      intro: {
        vi: 'Thử thách tổng hợp cuối Module 4 — tự tin trả lời trong 4–5 giây nhé!',
        en: 'Final Module 4 speed challenge—respond confidently in 4–5 seconds!',
      },
      vocab: [
        { en: 'definitely', ipa: '/ˈdef.ə.nət.li/', vi: 'chắc chắn rồi', example: 'I definitely agree with that!' },
      ],
      patterns: [
        {
          en: 'In my opinion… / You should… / I’ve had…',
          vi: 'Theo tôi… / Bạn nên… / Tôi bị…',
        },
      ],
      pronunciation: [
        {
          sound: 'definitely /ˈdef.ə.nət.li/',
          tip: { vi: 'Nhấn âm đầu DÉF: DÉF-ơ-nợt-li.', en: 'Stress DEF in DEF-i-nite-ly.' },
          example: 'definitely · should · forecast',
        },
      ],
      audioLines: [
        'In my opinion, you should rest up, drink plenty of water, and watch a light comedy.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 lượt Speed Drill tổng ôn.', en: 'Complete all 4 Checkpoint Speed Drill prompts.' },
      ],
      voicePromptEn: 'In my opinion, you should take a break and go for a jog when the weather is mild.',
      voicePromptVi: 'Theo tôi, bạn nên nghỉ ngơi một chút và đi chạy bộ khi trời dịu mát.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp Module 4 cùng người bạn lâu năm!', en: 'Day 7: Checkpoint 7 Capstone Role-Play!' },
      speedDrill: [
        { id: 'w76-sd1', promptEn: 'Disagree politely with a friend’s idea.', promptVi: 'Không đồng ý khéo với ý kiến của bạn.', sampleAnswerEn: "I see your point, but I'm not sure that will work.", sampleAnswerVi: 'Mình hiểu ý bạn, nhưng mình không chắc cách đó hiệu quả.', targetSeconds: 5 },
        { id: 'w76-sd2', promptEn: 'Advise a tired friend using "If I were you…".', promptVi: 'Khuyên bạn đang mệt bằng "If I were you…".', sampleAnswerEn: 'If I were you, I would get enough sleep tonight.', sampleAnswerVi: 'Nếu mình là bạn, tối nay mình sẽ ngủ đủ giấc.', targetSeconds: 4 },
        { id: 'w76-sd3', promptEn: 'Tell a doctor you have a cough and a fever.', promptVi: 'Nói với bác sĩ bạn bị ho và sốt.', sampleAnswerEn: "I've had a cough and a mild fever since yesterday.", sampleAnswerVi: 'Tôi bị ho và sốt nhẹ từ hôm qua ạ.', targetSeconds: 4 },
        { id: 'w76-sd4', promptEn: 'Recommend a documentary and share a green habit.', promptVi: 'Giới thiệu một phim tài liệu và nêu một thói quen xanh.', sampleAnswerEn: 'Check out this documentary—I now bring a reusable bag everywhere.', sampleAnswerVi: 'Xem thử phim tài liệu này đi—giờ mình mang túi tái sử dụng đi khắp nơi.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week76-roleplay',
      title: { vi: 'Checkpoint 7 Role-Play: Cà phê cuối tuần & Chia sẻ cuộc sống', en: 'Checkpoint 7 Role-Play: Weekend Catch-Up' },
      subtitle: { vi: 'Hội thoại 5 lượt tổng hợp toàn bộ kỹ năng Tuần 67–75', en: '5-turn capstone dialogue across Module 4' },
      goal: {
        vi: 'Vận dụng tự nhiên ý kiến, lời khuyên, sức khỏe, thời tiết, sống xanh và giải trí trong một cuộc trò chuyện.',
        en: 'Weave opinions, advice, health, weather, eco-habits, and entertainment into one natural chat.',
      },
      intro: {
        vi: 'Bạn gặp lại người bạn thân Taylor ở quán cà phê để hỏi thăm sức khỏe, bàn thời tiết cuối tuần và giới thiệu phim hay!',
        en: 'Catch up with your close friend Taylor over coffee—check on health, weekend weather, green habits, and movie picks!',
      },
      vocab: [
        { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'hàn huyên / cập nhật tình hình', example: 'It is so nice to catch up over coffee!' },
      ],
      patterns: [
        {
          en: 'In my opinion… / You should… / Check out…',
          vi: 'Theo mình… / Bạn nên… / Xem thử…',
        },
      ],
      pronunciation: [
        {
          sound: 'catch up /kætʃ ʌp/',
          tip: { vi: 'Nối âm /tʃ/ sang /ʌ/: cát-chắp.', en: 'Link /tʃ/ into up: catch-up.' },
          example: 'catch up · worth watching · clear skies',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So good to catch up! How are you feeling after your cold last week?' },
        { speaker: 'B', text: 'Much better! I finished my prescription, and now I drink plenty of water and work out twice a week.' },
        { speaker: 'A', text: 'Nice! What do you think about hiking this Sunday? The forecast says clear skies and 24 degrees.' },
        { speaker: 'B', text: 'I totally agree! And bring a reusable bottle—by the way, you should check out that new comedy too!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 lượt hội thoại tổng kết Checkpoint 7.', en: 'Complete the 5-turn Checkpoint 7 dialogue.' },
      ],
      voicePromptEn: 'I recovered from my cold, and Sunday has clear skies! You should check out that comedy too.',
      voicePromptVi: 'Mình khỏi cảm rồi, mà Chủ Nhật trời quang lắm! Bạn cũng nên xem thử bộ phim hài kia nhé.',
      nextDayTeaser: { vi: 'Chúc mừng hoàn thành Module 4! Sẵn sàng bước vào Module 5!', en: 'Congrats on finishing Module 4! Ready for Module 5!' },
      rolePlay: {
        scenario: { vi: 'Hàn huyên cuối tuần tại quán cà phê cùng người bạn Taylor.', en: 'Weekend coffee catch-up with your friend Taylor.' },
        partnerName: 'Taylor',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! So good to catch up. I heard you felt under the weather last week—are you okay now?', vi: 'Này! Lâu rồi mới gặp. Nghe nói tuần trước bạn hơi ốm—giờ đỡ hẳn chưa?' },
          { speaker: 'learner', en: "Much better, thanks! I had a sore throat, so I rested up and took my medicine after meals.", vi: 'Đỡ nhiều rồi, cảm ơn bạn! Mình bị đau họng nên đã nghỉ ngơi và uống thuốc sau bữa ăn.' },
          { speaker: 'partner', en: 'Glad to hear it! I want to get more active too. What is the best way to start?', vi: 'Mừng quá! Mình cũng muốn vận động nhiều hơn. Cách nào tốt nhất để bắt đầu nhỉ?' },
          { speaker: 'learner', en: "In my opinion, walking is the easiest habit. You shouldn't overwork—why don't we hike this Sunday? The forecast says clear skies!", vi: 'Theo mình, đi bộ là thói quen dễ nhất. Bạn không nên làm quá sức—hay Chủ Nhật mình đi leo núi nhé? Dự báo nói trời quang đấy!' },
          { speaker: 'partner', en: "Count me in! I'll bring my reusable water bottle. Also, any good movie or book recommendations?", vi: 'Cho mình đi với! Mình sẽ mang bình nước cá nhân. À, có phim hay sách nào hay giới thiệu mình với?' },
          { speaker: 'learner', en: "You should check out the new comedy—the acting is great and it's definitely worth watching!", vi: 'Bạn nên xem thử bộ phim hài mới đi—diễn xuất hay lắm và chắc chắn rất đáng xem!' },
        ],
      },
      rubricCriteria: [
        { id: 'w76-c1', label: { vi: 'Kết hợp tự nhiên từ vựng sức khỏe, thời tiết & sống xanh', en: 'Blended health, weather & eco vocabulary naturally' }, description: { vi: 'Tự đánh giá khả năng chuyển chủ đề mượt mà.', en: 'Self-assess smooth topic transitions.' }, maxPoints: 5 },
        { id: 'w76-c2', label: { vi: 'Dùng chuẩn mẫu câu ý kiến, lời khuyên & đề xuất', en: 'Used opinion, advice & suggestion patterns accurately' }, description: { vi: 'Tự đánh giá độ chính xác ngữ pháp Module 4.', en: 'Self-assess Module 4 grammar accuracy.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_72_TO_76: LessonDay[] = [
  ...WEEK_72,
  ...WEEK_73,
  ...WEEK_74,
  ...WEEK_75,
  ...WEEK_76,
];
