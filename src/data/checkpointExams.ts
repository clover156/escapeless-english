import { LessonDay } from '../types/curriculum';
import { StageChunkId, loadStageLessons } from './curriculum';

export interface CheckpointMilestone {
  id: string;
  code: string;
  weekNumber: number;
  weekStart: number;
  weekEnd: number;
  stageId: StageChunkId;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  subtitleEn: string;
}

export type CheckpointQuestionType = 'listening' | 'vocab' | 'pattern' | 'situation';

export interface CheckpointOption {
  id: string;
  vi: string;
  en: string;
}

export interface CheckpointQuestion {
  id: string;
  type: CheckpointQuestionType;
  weekNumber: number;
  promptVi: string;
  promptEn: string;
  audioText?: string;
  audioRate?: number;
  options: CheckpointOption[];
  correctOptionId: string;
  explanationVi: string;
  explanationEn: string;
}

export const CHECKPOINT_QUESTION_COUNT = 12;
export const CHECKPOINT_PASS_SCORE = 10; // >= 10/12 (83%) earns CEFR badge
export const CHECKPOINT_EXAM_SECONDS = 10 * 60; // 10 minutes

export const CHECKPOINT_MILESTONES: CheckpointMilestone[] = [
  {
    id: 'cp-a0',
    code: 'CEFR A0',
    weekNumber: 12,
    weekStart: 1,
    weekEnd: 12,
    stageId: 'a0-a1',
    titleVi: 'Checkpoint A0 · Tuần 12',
    titleEn: 'A0 Checkpoint · Week 12',
    subtitleVi: 'Chào hỏi, thói quen, mua sắm, hỏi đường & công việc sơ cấp',
    subtitleEn: 'Greetings, routines, shopping, directions & basic workplace',
  },
  {
    id: 'cp-a1',
    code: 'CEFR A1',
    weekNumber: 36,
    weekStart: 13,
    weekEnd: 36,
    stageId: 'a0-a1',
    titleVi: 'Checkpoint A1 · Tuần 36',
    titleEn: 'A1 Checkpoint · Week 36',
    subtitleVi: 'Hoàn thành chặng A0 → A1 · Nghe–Nói giao tiếp cơ bản hằng ngày',
    subtitleEn: 'Complete A0 → A1 · Everyday listening & speaking foundation',
  },
  {
    id: 'cp-a2-mid',
    code: 'CEFR A2 (Giữa chặng)',
    weekNumber: 60,
    weekStart: 37,
    weekEnd: 60,
    stageId: 'a1-a2',
    titleVi: 'Checkpoint A1→A2 · Tuần 60',
    titleEn: 'A1→A2 Mid-Stage · Week 60',
    subtitleVi: 'Thói quen tần suất, trải nghiệm, so sánh & trao đổi công việc',
    subtitleEn: 'Frequency habits, experiences, comparisons & routine work',
  },
  {
    id: 'cp-a2',
    code: 'CEFR A2',
    weekNumber: 86,
    weekStart: 61,
    weekEnd: 86,
    stageId: 'a1-a2',
    titleVi: 'Checkpoint A2 · Tuần 86',
    titleEn: 'A2 Checkpoint · Week 86',
    subtitleVi: 'Hoàn thành chặng A1 → A2 · Hội thoại độc lập 2–3 phút',
    subtitleEn: 'Complete A1 → A2 · Independent 2–3 minute conversations',
  },
  {
    id: 'cp-b1',
    code: 'CEFR B1',
    weekNumber: 176,
    weekStart: 87,
    weekEnd: 176,
    stageId: 'a2-b1',
    titleVi: 'Checkpoint B1 · Tuần 176',
    titleEn: 'B1 Checkpoint · Week 176',
    subtitleVi: 'Hoàn thành chặng A2 → B1 · Nêu quan điểm & xử lý tình huống',
    subtitleEn: 'Complete A2 → B1 · Opinions, meetings & unexpected situations',
  },
  {
    id: 'cp-b2',
    code: 'CEFR B2',
    weekNumber: 286,
    weekStart: 177,
    weekEnd: 286,
    stageId: 'b1-b2',
    titleVi: 'Checkpoint B2 · Tuần 286',
    titleEn: 'B2 Checkpoint · Week 286',
    subtitleVi: 'Hoàn thành chặng B1 → B2 · Lập luận, thuyết trình & phản biện',
    subtitleEn: 'Complete B1 → B2 · Persuasion, presentations & nuanced debate',
  },
  {
    id: 'cp-c1',
    code: 'CEFR C1',
    weekNumber: 421,
    weekStart: 287,
    weekEnd: 421,
    stageId: 'b2-c1',
    titleVi: 'Checkpoint C1 · Tuần 421',
    titleEn: 'C1 Checkpoint · Week 421',
    subtitleVi: 'Hoàn thành chặng B2 → C1 · Sắc thái tự nhiên, điều hành & học thuật nâng cao',
    subtitleEn: 'Complete B2 → C1 · Advanced nuance, executive leadership & academic fluency',
  },
  {
    id: 'cp-c2',
    code: 'CEFR C2',
    weekNumber: 596,
    weekStart: 422,
    weekEnd: 596,
    stageId: 'c1-c2',
    titleVi: 'Tốt nghiệp CEFR C2 · Tuần 596',
    titleEn: 'CEFR C2 Graduation · Week 596',
    subtitleVi: 'Hoàn thành trọn lộ trình 596 tuần · Làm chủ ngôn ngữ ngang tầm bản xứ',
    subtitleEn: 'Complete all 596 weeks · Near-native precision across every domain',
  },
];

interface CuratedListeningSeed {
  id: string;
  weekNumber: number;
  promptVi: string;
  promptEn: string;
  audioText: string;
  audioRate: number;
  correct: { vi: string; en: string };
  distractors: { vi: string; en: string }[];
  explanationVi: string;
  explanationEn: string;
}

/**
 * Authentic, CEFR-calibrated Listening Comprehension items per milestone.
 * Every distractor stays within the same real-life scenario so learners truly
 * test comprehension rather than spotting random out-of-topic words.
 */
const STAGE_LISTENING_BANK: Record<string, CuratedListeningSeed[]> = {
  'cp-a0': [
    {
      id: 'a0-l1',
      weekNumber: 3,
      promptVi: 'Nghe đoạn giới thiệu về thói quen buổi sáng: Nam ăn sáng lúc mấy giờ?',
      promptEn: 'Listen to Nam’s morning routine: what time does he have breakfast?',
      audioText: 'I wake up at six thirty, brush my teeth, and have breakfast at seven fifteen before I go to work.',
      audioRate: 0.9,
      correct: { vi: '7 giờ 15 sáng', en: 'At 7:15 a.m.' },
      distractors: [
        { vi: '6 giờ 30 sáng', en: 'At 6:30 a.m.' },
        { vi: '7 giờ 50 sáng', en: 'At 7:50 a.m.' },
        { vi: '8 giờ 15 sáng', en: 'At 8:15 a.m.' },
      ],
      explanationVi: 'Nam thức dậy lúc 6:30 ("six thirty") và ăn sáng lúc 7:15 ("seven fifteen").',
      explanationEn: 'He wakes up at 6:30 and has breakfast at 7:15.',
    },
    {
      id: 'a0-l2',
      weekNumber: 4,
      promptVi: 'Nghe đoạn mua sắm: Chiếc áo khoác màu xanh có giá bao nhiêu?',
      promptEn: 'Listen to the shop clerk: how much is the blue jacket?',
      audioText: 'The black shirt is twenty dollars, and the blue jacket on sale is thirty-five dollars.',
      audioRate: 0.9,
      correct: { vi: '35 đô la', en: '$35' },
      distractors: [
        { vi: '20 đô la', en: '$20' },
        { vi: '25 đô la', en: '$25' },
        { vi: '55 đô la', en: '$55' },
      ],
      explanationVi: 'Áo sơ mi đen giá 20 đô, còn áo khoác xanh giảm giá là 35 đô ("thirty-five dollars").',
      explanationEn: 'The black shirt is $20, while the blue jacket on sale is $35.',
    },
    {
      id: 'a0-l3',
      weekNumber: 5,
      promptVi: 'Nghe chỉ đường: Hiệu thuốc nằm ở vị trí nào?',
      promptEn: 'Listen to the directions: where is the pharmacy?',
      audioText: 'Go straight for two blocks, turn left at the traffic light, and the pharmacy is right next to the post office.',
      audioRate: 0.92,
      correct: { vi: 'Đi thẳng 2 dãy nhà, rẽ trái ở đèn giao thông, cạnh bưu điện', en: 'Two blocks straight, left at the light, next to the post office' },
      distractors: [
        { vi: 'Đi thẳng 2 dãy nhà, rẽ phải ở đèn giao thông, đối diện bưu điện', en: 'Two blocks straight, right at the light, across from the post office' },
        { vi: 'Đi thẳng 1 dãy nhà rồi rẽ trái ở ngay góc ngân hàng', en: 'One block straight and turn left right at the bank' },
        { vi: 'Nằm ngay phía sau bưu điện ở cuối dãy nhà thứ ba', en: 'Right behind the post office at the third block' },
      ],
      explanationVi: '"Go straight for two blocks, turn left at the traffic light, right next to the post office".',
      explanationEn: 'Straight two blocks, left at the traffic light, next to the post office.',
    },
    {
      id: 'a0-l4',
      weekNumber: 8,
      promptVi: 'Nghe cuộc gọi văn phòng: Người nghe nên gọi lại vào lúc nào?',
      promptEn: 'Listen to the office message: when should the caller try again?',
      audioText: 'Ms. Lan is in a meeting right now. She will be back at her desk after two o’clock.',
      audioRate: 0.92,
      correct: { vi: 'Sau 2 giờ chiều', en: 'After 2:00 p.m.' },
      distractors: [
        { vi: 'Trước 12 giờ trưa', en: 'Before 12:00 p.m.' },
        { vi: 'Đúng 1 giờ chiều', en: 'At 1:00 p.m. sharp' },
        { vi: 'Sáng ngày mai', en: 'Tomorrow morning' },
      ],
      explanationVi: 'Chị Lan đang họp và sẽ quay lại bàn làm việc sau 2 giờ ("after two o’clock").',
      explanationEn: 'Ms. Lan is in a meeting and returns to her desk after 2:00.',
    },
  ],
  'cp-a1': [
    {
      id: 'a1-l1',
      weekNumber: 15,
      promptVi: 'Nghe bạn mình kể chuyện cuối tuần: Tại sao họ không đi dã ngoại vào Chủ nhật?',
      promptEn: 'Listen to your friend’s weekend story: why didn’t they go on a picnic on Sunday?',
      audioText: 'We planned a picnic at the park on Sunday, but it rained heavily all morning, so we cooked hotpot at home instead.',
      audioRate: 0.94,
      correct: { vi: 'Vì trời mưa to suốt buổi sáng nên họ ở nhà nấu lẩu', en: 'It rained heavily all morning, so they made hotpot at home' },
      distractors: [
        { vi: 'Vì công viên đóng cửa sửa chữa vào sáng Chủ nhật', en: 'The park was closed for repairs on Sunday morning' },
        { vi: 'Vì trời quá nắng nóng nên họ ra quán ăn trưa', en: 'It was too hot, so they went to a restaurant instead' },
        { vi: 'Vì bạn của họ bị ốm nên hủy kế hoạch từ thứ Bảy', en: 'Their friend got sick and canceled on Saturday' },
      ],
      explanationVi: '"It rained heavily all morning, so we cooked hotpot at home instead."',
      explanationEn: 'Heavy rain all morning made them switch to hotpot at home.',
    },
    {
      id: 'a1-l2',
      weekNumber: 21,
      promptVi: 'Nghe lễ tân khách sạn thông báo: Bữa sáng được phục vụ ở đâu và mấy giờ?',
      promptEn: 'Listen to the hotel receptionist: where and when is breakfast served?',
      audioText: 'Your room is on the fifth floor. Breakfast is served on the second floor from six thirty to nine thirty every morning.',
      audioRate: 0.94,
      correct: { vi: 'Ở tầng 2, từ 6:30 đến 9:30 sáng', en: 'On the 2nd floor, from 6:30 to 9:30 a.m.' },
      distractors: [
        { vi: 'Ở tầng 5, từ 6:30 đến 9:30 sáng', en: 'On the 5th floor, from 6:30 to 9:30 a.m.' },
        { vi: 'Ở tầng 2, từ 7:00 đến 10:00 sáng', en: 'On the 2nd floor, from 7:00 to 10:00 a.m.' },
        { vi: 'Ở tầng trệt, từ 6:00 đến 9:00 sáng', en: 'On the ground floor, from 6:00 to 9:00 a.m.' },
      ],
      explanationVi: 'Phòng ở tầng 5, nhưng bữa sáng phục vụ ở tầng 2 từ 6:30 đến 9:30 ("second floor from six thirty to nine thirty").',
      explanationEn: 'The room is on the 5th floor; breakfast is on the 2nd floor from 6:30 to 9:30.',
    },
    {
      id: 'a1-l3',
      weekNumber: 27,
      promptVi: 'Nghe bác sĩ dặn dò: Người bệnh cần làm gì sau bữa ăn?',
      promptEn: 'Listen to the doctor’s advice: what should the patient do after meals?',
      audioText: 'Take one tablet twice a day after meals, drink plenty of warm water, and try to get at least eight hours of sleep.',
      audioRate: 0.95,
      correct: { vi: 'Uống 1 viên thuốc sau bữa ăn, ngày 2 lần', en: 'Take one tablet after meals, twice a day' },
      distractors: [
        { vi: 'Uống 2 viên thuốc trước bữa ăn, ngày 1 lần', en: 'Take two tablets before meals, once a day' },
        { vi: 'Uống 1 viên thuốc trước khi ngủ, ngày 3 lần', en: 'Take one tablet before bed, three times a day' },
        { vi: 'Chỉ cần uống nhiều nước ấm và không cần dùng thuốc', en: 'Drink warm water only and skip medication' },
      ],
      explanationVi: '"Take one tablet twice a day after meals" = uống 1 viên, ngày 2 lần sau khi ăn.',
      explanationEn: 'One tablet twice daily after meals, plus warm water and sleep.',
    },
    {
      id: 'a1-l4',
      weekNumber: 33,
      promptVi: 'Nghe cuộc hẹn cuối tuần: Hai người sẽ gặp nhau ở đâu lúc 5 giờ chiều?',
      promptEn: 'Listen to the weekend plan: where will they meet at 5:00 p.m.?',
      audioText: 'The movie starts at five thirty, so let’s meet in front of the bookstore near the cinema at five o’clock.',
      audioRate: 0.95,
      correct: { vi: 'Trước hiệu sách gần rạp chiếu phim', en: 'In front of the bookstore near the cinema' },
      distractors: [
        { vi: 'Ngay quầy bán vé bên trong rạp chiếu phim', en: 'At the ticket counter inside the cinema' },
        { vi: 'Ở quán cà phê đối diện hiệu sách lúc 5:30', en: 'At the café across from the bookstore at 5:30' },
        { vi: 'Tại bãi gửi xe cạnh rạp chiếu phim', en: 'At the parking lot beside the cinema' },
      ],
      explanationVi: 'Phim chiếu lúc 5:30 nên hẹn lúc 5:00 trước hiệu sách gần rạp ("in front of the bookstore near the cinema").',
      explanationEn: 'They meet at 5:00 in front of the bookstore near the cinema.',
    },
  ],
  'cp-a2-mid': [
    {
      id: 'a2m-l1',
      weekNumber: 41,
      promptVi: 'Nghe khách đổi đồ ở cửa hàng: Tại sao khách muốn đổi chiếc quần jean?',
      promptEn: 'Listen to the customer at the clothing store: why do they want to exchange the jeans?',
      audioText: 'I bought these jeans yesterday, and I love the color, but they feel a bit too tight around the waist. Could I try one size up?',
      audioRate: 0.96,
      correct: { vi: 'Vì phần eo hơi chật nên muốn thử lên một cỡ', en: 'They feel tight around the waist, so they want one size up' },
      distractors: [
        { vi: 'Vì màu quần ngoài đời khác với màu trên ảnh nên muốn trả lại', en: 'They dislike the color and want a full refund' },
        { vi: 'Vì ống quần quá dài và bị rộng phần eo nên cần cỡ nhỏ hơn', en: 'The waist is too loose, so they need a smaller size' },
        { vi: 'Vì khóa kéo bị hỏng sau lần giặt đầu tiên', en: 'The zipper broke after the first wash' },
      ],
      explanationVi: '"Too tight around the waist" (chật eo) và xin thử "one size up" (lên 1 cỡ).',
      explanationEn: 'They love the color, but the waist is tight and they ask for one size up.',
    },
    {
      id: 'a2m-l2',
      weekNumber: 48,
      promptVi: 'Nghe tin nhắn báo sự cố ở nhà: Người nói cần thợ sửa chữa đến xử lý việc gì?',
      promptEn: 'Listen to the home-repair voicemail: what problem does the caller report?',
      audioText: 'Hi, this is Minh in apartment 4B. The kitchen sink has been leaking since last night, and the cabinet underneath is already wet.',
      audioRate: 0.96,
      correct: { vi: 'Bồn rửa bếp bị rỉ nước từ tối qua làm ướt tủ bên dưới', en: 'The kitchen sink has been leaking since last night and wet the cabinet' },
      distractors: [
        { vi: 'Bóng đèn phòng bếp bị cháy từ tối qua cần thay mới', en: 'The kitchen ceiling light burned out last night' },
        { vi: 'Vòi sen phòng tắm bị tắc nước và không có nước nóng', en: 'The bathroom shower is clogged and has no hot water' },
        { vi: 'Cửa tủ bếp căn hộ 4B bị kẹt không mở được', en: 'The kitchen cabinet door in 4B is stuck shut' },
      ],
      explanationVi: '"The kitchen sink has been leaking since last night, and the cabinet underneath is already wet."',
      explanationEn: 'A leaking kitchen sink has soaked the cabinet underneath.',
    },
    {
      id: 'a2m-l3',
      weekNumber: 52,
      promptVi: 'Nghe đồng nghiệp chia sẻ kinh nghiệm làm việc: Anh ấy đã làm ở công ty hiện tại được bao lâu?',
      promptEn: 'Listen to the colleague talking about work: how long has he been at his current company?',
      audioText: 'I used to teach English for two years, and then I joined this software company four years ago—it’s been a great move.',
      audioRate: 0.96,
      correct: { vi: '4 năm ở công ty phần mềm hiện tại', en: 'Four years at his current software company' },
      distractors: [
        { vi: '2 năm ở công ty phần mềm hiện tại', en: 'Two years at his current software company' },
        { vi: '6 năm làm lập trình viên tại cùng một công ty', en: 'Six years as a programmer at the same company' },
        { vi: 'Vừa mới chuyển sang công ty phần mềm tháng trước', en: 'Just joined the software company last month' },
      ],
      explanationVi: 'Anh ấy từng dạy tiếng Anh 2 năm, rồi vào công ty phần mềm cách đây 4 năm ("four years ago").',
      explanationEn: 'He taught for 2 years before joining the software company 4 years ago.',
    },
    {
      id: 'a2m-l4',
      weekNumber: 57,
      promptVi: 'Nghe thông báo sân bay: Hành khách chuyến bay đi Singapore cần làm gì?',
      promptEn: 'Listen to the airport announcement: what must passengers for Singapore do?',
      audioText: 'Attention please. Flight 208 to Singapore has been moved from Gate 12 to Gate 18, and boarding will begin in twenty minutes.',
      audioRate: 0.97,
      correct: { vi: 'Di chuyển sang Cổng 18 vì sẽ lên máy bay sau 20 phút nữa', en: 'Head to Gate 18 because boarding starts in 20 minutes' },
      distractors: [
        { vi: 'Ở yên tại Cổng 12 vì chuyến bay bị hoãn 20 phút', en: 'Stay at Gate 12 because the flight is delayed 20 minutes' },
        { vi: 'Quay lại quầy làm thủ tục vì chuyến bay 208 đã hủy', en: 'Return to check-in because Flight 208 was canceled' },
        { vi: 'Lên máy bay ngay lập tức tại Cổng 18 vì sắp đóng cửa', en: 'Board immediately at Gate 18 as final call is closing' },
      ],
      explanationVi: 'Đổi cổng từ 12 sang 18 ("moved from Gate 12 to Gate 18") và bắt đầu lên máy bay sau 20 phút ("in twenty minutes").',
      explanationEn: 'Gate changed from 12 to 18; boarding begins in 20 minutes.',
    },
  ],
  'cp-a2': [
    {
      id: 'a2-l1',
      weekNumber: 62,
      promptVi: 'Nghe cuộc gọi tới ngân hàng: Khách hàng gọi điện với mục đích chính là gì?',
      promptEn: 'Listen to the call to the bank: what is the customer’s main purpose?',
      audioText: 'I think I left my debit card at a café an hour ago. Could you freeze it right away and check if there were any recent charges?',
      audioRate: 0.97,
      correct: { vi: 'Nhờ khóa thẻ ngay lập tức và kiểm tra giao dịch gần nhất', en: 'Ask to freeze the card immediately and check recent charges' },
      distractors: [
        { vi: 'Nhờ nâng hạn mức thẻ để thanh toán tiền mua cà phê', en: 'Request a higher spending limit on the debit card' },
        { vi: 'Hỏi tỷ giá đổi ngoại tệ trước khi đi du lịch nước ngoài', en: 'Ask about exchange rates before traveling abroad' },
        { vi: 'Đăng ký mở thêm một thẻ mới do thẻ cũ đã hết hạn', en: 'Apply for a renewal because the card expired' },
      ],
      explanationVi: '"Freeze it right away" (khóa thẻ ngay) và "check if there were any recent charges" (kiểm tra giao dịch vừa phát sinh).',
      explanationEn: 'They lost their debit card and want it frozen plus recent charges checked.',
    },
    {
      id: 'a2-l2',
      weekNumber: 64,
      promptVi: 'Nghe khách gọi hủy đặt phòng: Khách muốn biết điều gì trước khi xác nhận hủy?',
      promptEn: 'Listen to the hotel call: what does the guest want to know before canceling?',
      audioText: 'My flight was rescheduled, so I need to cancel my two-night reservation under Minh Tran. Will there be a cancellation fee?',
      audioRate: 0.97,
      correct: { vi: 'Hủy đặt phòng 2 đêm có bị tính phí hủy hay không', en: 'Whether canceling the two-night booking incurs a fee' },
      distractors: [
        { vi: 'Khách sạn có xe đưa đón miễn phí từ sân bay hay không', en: 'Whether the hotel offers a free airport shuttle' },
        { vi: 'Có thể đổi sang phòng lớn hơn cho 2 đêm tiếp theo không', en: 'Whether they can upgrade to a larger room for two nights' },
        { vi: 'Khách sạn có giữ hành lý miễn phí sau khi trả phòng không', en: 'Whether luggage storage is free after checkout' },
      ],
      explanationVi: 'Khách cần hủy phòng 2 đêm do đổi chuyến bay và hỏi "Will there be a cancellation fee?" (có mất phí hủy không).',
      explanationEn: 'Because the flight changed, they must cancel and ask about any cancellation fee.',
    },
    {
      id: 'a2-l3',
      weekNumber: 71,
      promptVi: 'Nghe cuộc gọi hỗ trợ kỹ thuật: Vấn đề mà người dùng đang gặp phải là gì?',
      promptEn: 'Listen to the tech support call: what problem is the user experiencing?',
      audioText: 'Every time I try to upload a PDF file on the app, it freezes for a few seconds and then crashes. Restarting my laptop didn’t help.',
      audioRate: 0.98,
      correct: { vi: 'Ứng dụng bị đơ rồi tự thoát mỗi khi tải tệp PDF lên', en: 'The app freezes and crashes whenever uploading a PDF file' },
      distractors: [
        { vi: 'Máy tính không thể bật nguồn sau khi cập nhật phần mềm', en: 'The laptop refuses to power on after an update' },
        { vi: 'Không thể đăng nhập ứng dụng vì quên mật khẩu tài khoản', en: 'They cannot sign in because they forgot their password' },
        { vi: 'Tệp PDF tải lên thành công nhưng bị lỗi phông chữ', en: 'PDF files upload fine but display broken fonts' },
      ],
      explanationVi: '"Every time I try to upload a PDF... it freezes... and then crashes." (đơ rồi sập ứng dụng).',
      explanationEn: 'Uploading a PDF causes the app to freeze and crash even after a restart.',
    },
    {
      id: 'a2-l4',
      weekNumber: 79,
      promptVi: 'Nghe đồng nghiệp nhắn tin về lịch họp online: Anh ấy đề nghị điều gì?',
      promptEn: 'Listen to the teammate’s voice note: what does he suggest?',
      audioText: 'My internet is cutting out at home, so I’m going to switch to my phone hotspot. Could we start five minutes later so I can test my mic?',
      audioRate: 0.98,
      correct: { vi: 'Lùi giờ họp 5 phút để anh ấy chuyển sang mạng điện thoại và kiểm tra mic', en: 'Start five minutes later so he can switch to his hotspot and test his mic' },
      distractors: [
        { vi: 'Hủy buổi họp hôm nay vì nhà anh ấy bị mất điện hoàn toàn', en: 'Cancel today’s meeting due to a full power outage' },
        { vi: 'Chuyển buổi họp sang gặp trực tiếp tại văn phòng', en: 'Move the meeting to an in-person room at the office' },
        { vi: 'Bắt đầu sớm 5 phút vì đường truyền ở nhà anh ấy rất ổn định', en: 'Start five minutes early while his connection is stable' },
      ],
      explanationVi: 'Mạng nhà bị chập chờn ("cutting out") nên anh ấy chuyển sang hotspot và xin lùi 5 phút để thử mic.',
      explanationEn: 'His home Wi-Fi is unstable, so he asks for a 5-minute delay to switch to hotspot and test audio.',
    },
  ],
  'cp-b1': [
    {
      id: 'b1-l1',
      weekNumber: 94,
      promptVi: 'Nghe đồng nghiệp nhận xét về kế hoạch làm việc từ xa: Điều anh ấy đánh giá cao nhất là gì?',
      promptEn: 'Listen to the employee’s view on hybrid work: what does he value most?',
      audioText: 'Working from home three days a week saves me nearly two hours of commuting, which leaves me much more energy for deep focus, though I still enjoy brainstorming in person on Tuesdays.',
      audioRate: 0.98,
      correct: { vi: 'Tiết kiệm gần 2 giờ đi lại giúp anh ấy còn nhiều năng lượng tập trung sâu', en: 'Saving nearly two hours of commuting leaves more energy for deep focus' },
      distractors: [
        { vi: 'Hoàn toàn không cần gặp mặt trực tiếp đồng nghiệp vào bất kỳ ngày nào', en: 'Never having to meet colleagues in person on any day' },
        { vi: 'Giảm được chi phí ăn trưa ở văn phòng vào mỗi thứ Ba hằng tuần', en: 'Cutting down office lunch expenses every Tuesday' },
        { vi: 'Có thể kết thúc công việc sớm hơn hai tiếng so với quy định công ty', en: 'Finishing work two hours earlier than company hours' },
      ],
      explanationVi: '"Saves me nearly two hours of commuting, which leaves me much more energy for deep focus."',
      explanationEn: 'Cutting nearly 2 hours of commute preserves energy for focused work.',
    },
    {
      id: 'b1-l2',
      weekNumber: 112,
      promptVi: 'Nghe trưởng nhóm xử lý sự cố với khách hàng: Họ đã làm gì để khắc phục sai sót?',
      promptEn: 'Listen to the team lead’s apology: what steps have they already taken?',
      audioText: 'I apologize for the oversight on yesterday’s invoice. We’ve already corrected the figures and added a second review step so it won’t happen again.',
      audioRate: 0.99,
      correct: { vi: 'Đã sửa lại số liệu hóa đơn và thêm một bước kiểm tra chéo', en: 'Corrected the invoice figures and added a second review step' },
      distractors: [
        { vi: 'Đã hoàn tiền 100% và hủy toàn bộ hợp đồng dịch vụ tháng này', en: 'Issued a 100% refund and canceled this month’s contract' },
        { vi: 'Đang chờ bộ phận kế toán xác nhận rồi mới sửa hóa đơn vào tuần sau', en: 'Waiting for accounting to fix the invoice next week' },
        { vi: 'Đề nghị khách hàng tự chỉnh lại số liệu trên hệ thống trực tuyến', en: 'Asked the client to update the figures online themselves' },
      ],
      explanationVi: '"Corrected the figures" (đã sửa số liệu) và "added a second review step" (thêm bước rà soát thứ hai).',
      explanationEn: 'They fixed the figures and added a double-check step to prevent recurrence.',
    },
    {
      id: 'b1-l3',
      weekNumber: 136,
      promptVi: 'Nghe tư vấn so sánh hai mẫu laptop: Điểm đánh đổi của mẫu nhẹ hơn là gì?',
      promptEn: 'Listen to the product comparison: what is the trade-off of the lighter laptop?',
      audioText: 'Model A is noticeably lighter for daily travel and runs quietly, but if you edit heavy video files, Model B’s extra cooling fan will save you a lot of waiting time.',
      audioRate: 0.99,
      correct: { vi: 'Tiện mang đi lại nhưng xử lý dựng video nặng sẽ chậm hơn mẫu B', en: 'Easier to carry daily, but slower than Model B for heavy video editing' },
      distractors: [
        { vi: 'Quạt tản nhiệt kêu rất ồn dù chỉ dùng để soạn thảo văn bản', en: 'Its cooling fan is very loud even during basic typing' },
        { vi: 'Nặng hơn đáng kể nhưng có thời lượng pin dài gấp đôi mẫu B', en: 'Significantly heavier, though battery life is double Model B' },
        { vi: 'Giá đắt gấp đôi mẫu B nhưng không đi kèm chế độ bảo hành', en: 'Costs twice as much as Model B without a warranty' },
      ],
      explanationVi: 'Mẫu A nhẹ và êm, nhưng nếu dựng video nặng thì mẫu B có quạt tản nhiệt tốt hơn giúp tiết kiệm thời gian chờ.',
      explanationEn: 'Model A is portable and quiet, whereas Model B handles heavy video editing faster.',
    },
    {
      id: 'b1-l4',
      weekNumber: 158,
      promptVi: 'Nghe cuộc họp về thời hạn dự án: Người nói đề xuất giải pháp nào?',
      promptEn: 'Listen to the project deadline discussion: what solution does the speaker propose?',
      audioText: 'Instead of rushing every feature for Friday and risking bugs, why don’t we ship the core checkout flow this week and push the analytics tab to next Wednesday?',
      audioRate: 1.0,
      correct: { vi: 'Ra mắt luồng thanh toán cốt lõi tuần này và dời tab thống kê sang thứ Tư tuần sau', en: 'Ship the core checkout flow this week and move the analytics tab to next Wednesday' },
      distractors: [
        { vi: 'Làm tăng ca cuối tuần để ra mắt trọn bộ cả hai tính năng vào thứ Sáu', en: 'Work overtime this weekend to ship every feature on Friday' },
        { vi: 'Hoãn toàn bộ đợt phát hành thêm hai tuần để kiểm thử lại từ đầu', en: 'Delay the entire release by two weeks for a full retest' },
        { vi: 'Loại bỏ hoàn toàn tab thống kê vì người dùng không cần đến', en: 'Drop the analytics tab permanently since users do not need it' },
      ],
      explanationVi: '"Ship the core checkout flow this week and push the analytics tab to next Wednesday."',
      explanationEn: 'Split the release: core checkout now, analytics tab next Wednesday.',
    },
  ],
  'cp-b2': [
    {
      id: 'b2-l1',
      weekNumber: 186,
      promptVi: 'Nghe báo cáo kết quả thử nghiệm A/B: Kết luận và khuyến nghị của người trình bày là gì?',
      promptEn: 'Listen to the A/B test briefing: what does the presenter conclude and recommend?',
      audioText: 'Compared to our baseline, the simplified onboarding lifted completion by fifteen percent with no drop in retention. Given the low engineering effort, I recommend rolling it out to all users next Monday.',
      audioRate: 1.0,
      correct: { vi: 'Tỷ lệ hoàn tất tăng 15% không ảnh hưởng giữ chân, nên triển khai rộng từ thứ Hai tới', en: 'Completion rose 15% without hurting retention, so roll it out to everyone Monday' },
      distractors: [
        { vi: 'Tỷ lệ hoàn tất tăng 15% nhưng tỷ lệ giữ chân giảm mạnh nên cần dừng thử nghiệm', en: 'Completion rose 15% but retention dropped sharply, so stop the test' },
        { vi: 'Chi phí kỹ thuật quá cao nên chỉ nên mở cho 15% người dùng mới', en: 'Engineering effort is too high, so limit rollout to 15% of new users' },
        { vi: 'Kết quả chưa đủ khác biệt so với mốc chuẩn nên cần chạy lại thêm một tháng', en: 'Results match the baseline too closely, requiring another month of testing' },
      ],
      explanationVi: 'Tăng 15% hoàn tất, giữ chân không giảm, tốn ít công kỹ thuật → khuyến nghị triển khai toàn bộ vào thứ Hai tới.',
      explanationEn: '15% completion gain, flat retention, low effort → full rollout next Monday.',
    },
    {
      id: 'b2-l2',
      weekNumber: 213,
      promptVi: 'Nghe cuộc đàm phán phạm vi công việc: Tại sao người nói đưa ra hai lựa chọn cụ thể?',
      promptEn: 'Listen to the scope negotiation: why does the speaker present two options?',
      audioText: 'To hit Friday’s deadline without compromising quality, we have two realistic paths: either trim the custom charts for Phase Two, or bring in a second front-end engineer for three days.',
      audioRate: 1.0,
      correct: { vi: 'Để giữ chất lượng đúng hạn thứ Sáu bằng cách cắt bớt phạm vi hoặc bổ sung nhân sự', en: 'To protect quality by Friday through either cutting scope or adding short-term headcount' },
      distractors: [
        { vi: 'Để thuyết phục khách hàng dời hạn chót sang cuối tháng sau', en: 'To persuade the client to move the deadline to next month' },
        { vi: 'Để chứng minh rằng nhóm thiết kế không thể hoàn thành biểu đồ tùy chỉnh', en: 'To prove the design team cannot build custom charts at all' },
        { vi: 'Để cắt giảm chi phí nhân sự bằng cách rút bớt kỹ sư khỏi dự án', en: 'To cut staffing costs by removing an engineer from the project' },
      ],
      explanationVi: 'Đặt ra đánh đổi rõ ràng giữa phạm vi ("trim the custom charts for Phase Two") hoặc nhân lực ("second front-end engineer") để không hy sinh chất lượng.',
      explanationEn: 'Frames a clear scope-vs-resource trade-off to keep Friday’s quality intact.',
    },
    {
      id: 'b2-l3',
      weekNumber: 244,
      promptVi: 'Nghe nhận định về dữ liệu khảo sát: Người nói đang cảnh báo lỗi tư duy nào?',
      promptEn: 'Listen to the analyst’s remark: what analytical pitfall is the speaker warning against?',
      audioText: 'Sales rose right after we redesigned the homepage, yes—but that same week we also ran a seasonal twenty-percent discount. Let’s not mistake correlation for causation before we credit the redesign.',
      audioRate: 1.0,
      correct: { vi: 'Không nên vội kết luận giao diện mới gây tăng doanh số khi cùng tuần đó có giảm giá 20%', en: 'Avoid assuming the redesign caused higher sales when a 20% seasonal discount ran that same week' },
      distractors: [
        { vi: 'Không nên chạy chương trình giảm giá 20% vì nó làm giảm biên lợi nhuận', en: 'Avoid running 20% discounts because they erode profit margins' },
        { vi: 'Giao diện trang chủ mới chắc chắn là nguyên nhân duy nhất giúp doanh số tăng', en: 'The homepage redesign was clearly the sole driver of the sales spike' },
        { vi: 'Dữ liệu doanh số tuần đó bị thiếu nên cần khảo sát lại khách hàng', en: 'That week’s sales figures are missing and require a new customer survey' },
      ],
      explanationVi: '"Let’s not mistake correlation for causation" — doanh số tăng trùng tuần có khuyến mãi 20% nên chưa thể quy hết công cho giao diện mới.',
      explanationEn: 'Warns against confusing correlation with causation because a 20% discount overlapped.',
    },
    {
      id: 'b2-l4',
      weekNumber: 278,
      promptVi: 'Nghe quản lý phản hồi trong buổi họp: Thái độ của người nói đối với đề xuất của đồng nghiệp như thế nào?',
      promptEn: 'Listen to the manager’s feedback: what is their stance toward the proposal?',
      audioText: 'I appreciate how thoroughly you mapped out the expansion costs. That said, locking into a three-year warehouse lease before we validate demand in the south feels premature—could we pilot with a local partner first?',
      audioRate: 1.0,
      correct: { vi: 'Ghi nhận sự chuẩn bị kỹ nhưng e ngại ký thuê kho 3 năm quá sớm, đề xuất thử nghiệm với đối tác địa phương', en: 'Appreciates the thorough costing, yet views a 3-year lease as premature and suggests a local pilot' },
      distractors: [
        { vi: 'Hoàn toàn bác bỏ kế hoạch mở rộng vì bảng tính chi phí còn sơ sài', en: 'Rejects the expansion outright because the cost estimate is incomplete' },
        { vi: 'Đồng ý ký hợp đồng thuê kho 3 năm ngay để khóa giá tốt ở khu vực phía Nam', en: 'Agrees to sign the 3-year lease immediately to lock in southern rates' },
        { vi: 'Muốn tự xây kho riêng thay vì thuê ngoài hoặc hợp tác với đối tác địa phương', en: 'Prefers building a company-owned warehouse over leasing or partnering' },
      ],
      explanationVi: 'Cấu trúc phản biện tinh tế: khen chuẩn bị kỹ → "That said" chuyển ý thận trọng với hợp đồng 3 năm → gợi ý chạy thử ("pilot") với đối tác.',
      explanationEn: 'Acknowledges thorough work, pushes back on a 3-year commitment, and proposes a low-risk pilot.',
    },
  ],
  'cp-c1': [
    {
      id: 'c1-l1',
      weekNumber: 304,
      promptVi: 'Nghe giám đốc tài chính giải trình chênh lệch số liệu: Nguyên nhân thực sự của khoản chênh là gì?',
      promptEn: 'Listen to the CFO addressing the reporting gap: what actually explains the discrepancy?',
      audioText: 'The discrepancy doesn’t reflect missing revenue; rather, it stems from differing cut-off dates—our deck captures bookings through the twenty-eighth, whereas Accounting closes the ledger on the thirty-first.',
      audioRate: 1.02,
      correct: { vi: 'Do mốc chốt sổ khác nhau giữa báo cáo trình chiếu (ngày 28) và kế toán (ngày 31)', en: 'Different cut-off dates between the slide deck (28th) and Accounting’s close (31st)' },
      distractors: [
        { vi: 'Do một khoản doanh thu cuối tháng bị bỏ sót chưa hạch toán', en: 'Missing revenue at month-end that was never recorded' },
        { vi: 'Do sai sót nhập liệu khi chuyển dữ liệu từ kế toán sang bản trình bày', en: 'A manual data-entry mistake when copying figures to slides' },
        { vi: 'Do thay đổi tỷ giá hối đoái giữa ngày 28 và ngày 31', en: 'Foreign-exchange swings between the 28th and the 31st' },
      ],
      explanationVi: '"Stems from differing cut-off dates" — bản slide chốt ngày 28 trong khi sổ kế toán chốt ngày 31, không phải thất thoát doanh thu.',
      explanationEn: 'Different cut-off dates (28th vs. 31st) rather than missing revenue.',
    },
    {
      id: 'c1-l2',
      weekNumber: 342,
      promptVi: 'Nghe nhà nghiên cứu đánh giá hiệu quả ứng dụng: Vai trò của dữ liệu từ các thị trấn lân cận là gì?',
      promptEn: 'Listen to the researcher’s evaluation: what does data from neighboring towns demonstrate?',
      audioText: 'While downloads spiked right as transit delays fell, neighboring towns that never rolled out the app saw an identical decline—strongly suggesting a regional schedule overhaul, not the app, drove the improvement.',
      audioRate: 1.02,
      correct: { vi: 'Đóng vai trò nhóm đối chứng cho thấy cải thiện đến từ việc điều chỉnh lịch trình vùng chứ không phải do ứng dụng', en: 'Acts as a counterfactual showing a regional schedule overhaul—not the app—drove the drop in delays' },
      distractors: [
        { vi: 'Chứng minh ứng dụng đã lan tỏa sang các thị trấn lân cận nhanh hơn dự kiến', en: 'Proves the app spread organically to neighboring towns faster than expected' },
        { vi: 'Cho thấy các thị trấn lân cận cần cài đặt ứng dụng ngay để giảm trễ chuyến', en: 'Shows neighboring towns must adopt the app urgently to cut delays' },
        { vi: 'Bác bỏ số liệu trễ chuyến vì cách đo lường giữa các địa phương không thống nhất', en: 'Invalidates delay data due to inconsistent measurement across towns' },
      ],
      explanationVi: 'Thị trấn không dùng app cũng giảm trễ tương đương ("identical decline") → loại trừ nguyên nhân từ app.',
      explanationEn: 'Neighboring towns without the app saw the same drop, pointing to a regional schedule change.',
    },
    {
      id: 'c1-l3',
      weekNumber: 378,
      promptVi: 'Nghe cuộc trao đổi sau buổi họp hội đồng: Người nói thực chất đang nhắc nhở điều gì?',
      promptEn: 'Listen to the post-boardroom debrief: what is the speaker implicitly advising?',
      audioText: 'Nobody disputed your growth projections, yet notice how quickly the audit chair pivoted to vendor concentration. Before next month’s vote, we’d be wise to line up a credible backup supplier.',
      audioRate: 1.02,
      correct: { vi: 'Chuẩn bị sẵn nhà cung cấp dự phòng thuyết phục trước phiên bỏ phiếu tháng tới vì hội đồng đang lo rủi ro phụ thuộc một nguồn', en: 'Line up a credible backup supplier before next month’s vote because the audit chair is worried about single-vendor risk' },
      distractors: [
        { vi: 'Hạ thấp dự báo tăng trưởng vì hội đồng nghi ngờ tính khả thi của số liệu', en: 'Lower the growth forecast because the board doubted the projections' },
        { vi: 'Thay thế hoàn toàn nhà cung cấp hiện tại ngay trong tuần này', en: 'Replace the current vendor completely before the end of this week' },
        { vi: 'Đề nghị chủ tịch ủy ban kiểm toán bỏ qua chủ đề chuỗi cung ứng ở kỳ họp sau', en: 'Ask the audit chair to skip supply-chain questions at the next meeting' },
      ],
      explanationVi: 'Hội đồng không tranh cãi tăng trưởng nhưng soi kỹ "vendor concentration" (phụ thuộc một nhà cung cấp) → cần sẵn sàng "backup supplier".',
      explanationEn: 'The audit chair’s pivot to vendor concentration signals a need for a backup supplier before the vote.',
    },
    {
      id: 'c1-l4',
      weekNumber: 406,
      promptVi: 'Nghe chuyên gia bình luận về mở rộng quy mô: Điểm yếu nào chỉ bộc lộ khi triển khai lên 50 cơ sở?',
      promptEn: 'Listen to the scaling post-mortem: what flaw only surfaced at fifty clinics?',
      audioText: 'In our five-clinic pilot, everything looked seamless. Only when we scaled to fifty rural clinics did intermittent connectivity expose a silent race condition in how offline records reconciled.',
      audioRate: 1.02,
      correct: { vi: 'Lỗi đồng bộ ngầm khi các bản ghi ngoại tuyến hợp nhất trong điều kiện mạng chập chờn', en: 'A silent conflict in how offline records synced under intermittent rural connectivity' },
      distractors: [
        { vi: 'Thiếu hụt máy tính và thiết bị phần cứng tại các phòng khám tuyến huyện', en: 'A hardware shortage across rural clinics' },
        { vi: 'Chi phí bản quyền phần mềm tăng đột biến vượt ngân sách dự kiến', en: 'Unexpected software licensing fees exceeding budget' },
        { vi: 'Nhân viên phòng khám không muốn sử dụng hệ thống ghi chép điện tử', en: 'Clinic staff reluctance to adopt digital record-keeping' },
      ],
      explanationVi: 'Mạng chập chờn ("intermittent connectivity") làm lộ lỗi đồng bộ dữ liệu ngoại tuyến ("how offline records reconciled").',
      explanationEn: 'Intermittent connectivity exposed a race condition in offline record syncing.',
    },
  ],
  'cp-c2': [
    {
      id: 'c2-l1',
      weekNumber: 446,
      promptVi: 'Nghe bình luận chính sách kinh tế: Nhận định cốt lõi của diễn giả về việc “giảm rủi ro chuỗi cung ứng” là gì?',
      promptEn: 'Listen to the policy commentary: what is the speaker’s core judgment on supply-chain de-risking?',
      audioText: 'De-risking critical inputs is prudent insurance; duplicating an entire low-margin ecosystem overnight, however, buys little genuine resilience while quietly taxing consumers for years.',
      audioRate: 1.04,
      correct: { vi: 'Phòng ngừa rủi ro ở đầu vào trọng yếu là khôn ngoan, nhưng nhân bản vội vã cả hệ sinh thái biên lợi nhuận thấp lại tốn kém cho người tiêu dùng mà ít tăng sức chống chịu', en: 'De-risking critical inputs is wise, but hastily duplicating whole low-margin ecosystems adds little resilience while imposing hidden costs on consumers' },
      distractors: [
        { vi: 'Mọi nỗ lực giảm rủi ro chuỗi cung ứng đều vô ích và nên quay lại phụ thuộc hoàn toàn một nguồn cung', en: 'All supply-chain de-risking is futile and countries should rely on a single lowest-cost hub' },
        { vi: 'Cần nhân bản ngay toàn bộ chuỗi sản xuất trong nước bất kể chi phí vì người tiêu dùng sẵn sàng trả thêm', en: 'Entire supply chains should be duplicated immediately regardless of consumer price impacts' },
        { vi: 'Chỉ các ngành biên lợi nhuận thấp mới cần chính sách bảo hộ chuỗi cung ứng dài hạn', en: 'Only low-margin industries merit long-term supply-chain protection' },
      ],
      explanationVi: 'Diễn giả phân biệt rạch ròi giữa "prudent insurance" (phòng ngừa đầu vào trọng yếu) với "duplicating an entire low-margin ecosystem overnight" (gây chi phí ẩn kéo dài cho người tiêu dùng).',
      explanationEn: 'Distinguishes targeted de-risking of critical inputs from costly wholesale duplication of low-margin chains.',
    },
    {
      id: 'c2-l2',
      weekNumber: 492,
      promptVi: 'Nghe bài phê bình điện ảnh: Diễn giả khen ngợi thủ pháp kể chuyện nào của đạo diễn?',
      promptEn: 'Listen to the film critique: which storytelling craft does the critic admire?',
      audioText: 'Rather than telegraphing grief through swollen strings and melodramatic monologues, the director lets a half-packed suitcase in the corner of the frame carry the entire emotional weight.',
      audioRate: 1.04,
      correct: { vi: 'Sự tiết chế tinh tế qua bố cục khung hình thay vì lạm dụng nhạc nền và độc thoại bi lụy', en: 'Visual restraint and framing rather than heavy music and melodramatic speeches' },
      distractors: [
        { vi: 'Cách sử dụng nhạc giao hưởng cao trào để đẩy cảm xúc khán giả ở cảnh chia tay', en: 'Swelling orchestral scores that heighten the farewell scene' },
        { vi: 'Những đoạn độc thoại nội tâm dài giúp giải thích rõ tâm lý nhân vật', en: 'Extended monologues that spell out the character’s inner grief' },
        { vi: 'Nhịp dựng cắt cảnh nhanh tạo cảm giác hồi hộp liên tục suốt phim', en: 'Rapid jump cuts that maintain constant suspense throughout' },
      ],
      explanationVi: '"Rather than telegraphing grief through swollen strings... lets a half-packed suitcase in the corner of the frame carry the weight" = nghệ thuật tiết chế hình ảnh (mise-en-scène).',
      explanationEn: 'Praises restrained visual storytelling (the half-packed suitcase) over melodrama.',
    },
    {
      id: 'c2-l3',
      weekNumber: 538,
      promptVi: 'Nghe phát biểu trong phiên điều trần quản trị: Người nói đang chỉ ra khoảng trống trách nhiệm nào?',
      promptEn: 'Listen to the governance hearing excerpt: what accountability gap is the speaker exposing?',
      audioText: 'When a firm insists its algorithm merely “surfaces patterns” while its sales team markets those exact scores as hiring verdicts, the ambiguity is not accidental—it insulates leadership from liability.',
      audioRate: 1.04,
      correct: { vi: 'Sự mập mờ có chủ đích giữa cách nói giảm nhẹ kỹ thuật và cách bán hàng như kết luận tuyển dụng nhằm né tránh trách nhiệm pháp lý', en: 'Deliberate ambiguity between downplaying the tool technically and selling its outputs as hiring verdicts to shield leadership from liability' },
      distractors: [
        { vi: 'Bộ phận kinh doanh không hiểu cách hoạt động của thuật toán do kỹ sư không đào tạo kỹ', en: 'An innocent communication breakdown because engineers failed to train sales staff' },
        { vi: 'Thuật toán tuyển dụng hoàn toàn chính xác nhưng quy định pháp luật hiện hành quá lỗi thời', en: 'Accurate hiring algorithms being held back by outdated regulations' },
        { vi: 'Công ty nên công bố mã nguồn thuật toán để tăng doanh số bán hàng cho doanh nghiệp', en: 'The firm should open-source its algorithm to boost enterprise sales' },
      ],
      explanationVi: '"The ambiguity is not accidental—it insulates leadership from liability" = sự mập mờ có tính toán để tránh trách nhiệm.',
      explanationEn: 'Points out strategic ambiguity used to insulate executives from legal responsibility.',
    },
    {
      id: 'c2-l4',
      weekNumber: 576,
      promptVi: 'Nghe nhận xét về nghệ thuật hùng biện: Theo diễn giả, yếu tố nào quyết định sức thuyết phục ở trình độ tinh thông?',
      promptEn: 'Listen to the rhetoric commentary: what truly defines persuasive mastery according to the speaker?',
      audioText: 'Rare vocabulary can dazzle for thirty seconds, yet durable persuasion rests on cadence, calibrated concession, and knowing precisely which adjective to cut so the noun hits harder.',
      audioRate: 1.04,
      correct: { vi: 'Nhịp điệu câu chữ, sự nhượng bộ chừng mực và kỷ luật lược bỏ từ thừa để ý chính sắc bén hơn', en: 'Cadence, calibrated concession, and disciplined editing so core words land with force' },
      distractors: [
        { vi: 'Sử dụng càng nhiều từ vựng hiếm và cấu trúc phức tạp càng tạo uy tín lâu dài', en: 'Packing speeches with rare vocabulary to sustain long-term authority' },
        { vi: 'Tuyệt đối không thừa nhận bất kỳ điểm hợp lý nào từ phía phản biện', en: 'Refusing to concede any valid point to opposing views' },
        { vi: 'Thêm nhiều tính từ cảm thán mạnh để làm nổi bật từng danh từ chính', en: 'Layering emphatic adjectives onto every key noun for emotional impact' },
      ],
      explanationVi: 'Sức thuyết phục bền vững đến từ nhịp điệu ("cadence"), nhượng bộ đúng độ ("calibrated concession") và biết cắt bớt tính từ thừa.',
      explanationEn: 'Durable persuasion relies on rhythm, measured concession, and cutting excess modifiers.',
    },
  ],
};

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = Math.abs(Math.floor(seed)) % 2147483647 || 1337;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistinctDistractors(
  candidates: string[],
  excludeNormalized: Set<string>,
  count: number,
  seed: number
): string[] {
  const shuffled = seededShuffle(candidates, seed);
  const picked: string[] = [];
  const seen = new Set<string>(excludeNormalized);

  for (const raw of shuffled) {
    const clean = raw.trim();
    if (!clean) continue;
    const norm = clean.toLowerCase();
    if (seen.has(norm)) continue;
    seen.add(norm);
    picked.push(clean);
    if (picked.length >= count) break;
  }
  return picked;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function maskWordInSentence(sentence: string, targetWord: string): string | null {
  const cleanTarget = targetWord.trim();
  if (cleanTarget.length < 2 || !sentence) return null;
  const regex = new RegExp(`\\b${escapeRegExp(cleanTarget)}\\b`, 'i');
  if (!regex.test(sentence)) return null;
  return sentence.replace(regex, '________');
}

/** Filters out teaching tips / meta-instructions that shouldn't appear as natural cloze sentences */
function isMetaInstructionSentence(text: string): boolean {
  const t = text.trim();
  if (!t) return true;
  if (/^(Use|Try|Notice|Avoid|Remember|Practice|At C[12]|Dùng|Hãy dùng|Ở trình độ)\b/i.test(t)) {
    return true;
  }
  if (/["“][^"”]{2,40}["”]/.test(t) && /\b(means|refers to|smoothly|instead of|phrase)\b/i.test(t)) {
    return true;
  }
  return false;
}

/** Detects whether a SpeedDrill prompt is a meta-instruction rather than a spoken partner line */
function isSituationalInstructionPrompt(text: string): boolean {
  const t = text.trim();
  if (/\([^)]+\)\s*$/.test(t)) return true; // e.g. "(Probably no)"
  if (
    /^(Ask|Say|Tell|Explain|Describe|Politely|Refuse|Suggest|Respond|React|Give|Introduce|Order|Invite|Decline|Apologize|Thank|Request|Warn|Summarize|How do you|What do you say|What would you say)\b/i.test(
      t
    )
  ) {
    return true;
  }
  return false;
}

function isTooGenericReply(reply: string): boolean {
  const words = reply.trim().split(/\s+/);
  if (words.length < 4) return true;
  return /^(yes|no|sure|okay|ok|thanks|thank you|sounds good|no problem)[.,!?\s]*$/i.test(
    reply.trim()
  );
}

/**
 * Generates a fresh 12-question CEFR Checkpoint exam across 4 skills:
 * - 4 Listening Comprehension questions (authentic CEFR scenarios + real lesson listening quizzes)
 * - 3 Vocabulary-in-Context questions (distinct distractors per question)
 * - 3 Active Context Cloze questions (no translation giveaways on A2–C2)
 * - 2 Situational / Dialogue Response questions (cleanly separating spoken replies from task prompts)
 */
export async function buildCheckpointQuestions(
  milestone: CheckpointMilestone,
  attemptSeed: number = Date.now()
): Promise<CheckpointQuestion[]> {
  const stageLessons = await loadStageLessons(milestone.stageId);
  const pool: LessonDay[] = stageLessons.filter(
    (l) => l.weekNumber >= milestone.weekStart && l.weekNumber <= milestone.weekEnd
  );

  const isBeginnerStage = milestone.id === 'cp-a0' || milestone.id === 'cp-a1';

  const allVocab = pool.flatMap((l) =>
    l.vocab
      .filter((v) => v.word && v.meaningVi && v.exampleEn)
      .map((v) => ({
        ...v,
        weekNumber: l.weekNumber,
        lessonId: l.id,
      }))
  );

  const allMeaningPool = allVocab.map((v) => v.meaningVi);
  const allWordPool = allVocab.map((v) => v.word);

  const usedWords = new Set<string>();
  const usedListeningWeeks = new Set<number>();
  let seedStep = 1;

  // -------------------------------------------------------------------------
  // SECTION 1: Authentic Listening Comprehension (4 questions)
  // -------------------------------------------------------------------------
  const curatedPool = (STAGE_LISTENING_BANK[milestone.id] || []).map((item): CheckpointQuestion => {
    const rawOpts: CheckpointOption[] = [
      { id: 'ans', vi: item.correct.vi, en: item.correct.en },
      ...item.distractors.map((d, i) => ({ id: `d${i}`, vi: d.vi, en: d.en })),
    ];
    return {
      id: `${milestone.id}-cur-${item.id}`,
      type: 'listening',
      weekNumber: item.weekNumber,
      promptVi: item.promptVi,
      promptEn: item.promptEn,
      audioText: item.audioText,
      audioRate: item.audioRate,
      options: seededShuffle(rawOpts, attemptSeed + item.weekNumber * 19 + seedStep++),
      correctOptionId: 'ans',
      explanationVi: item.explanationVi,
      explanationEn: item.explanationEn,
    };
  });

  const lessonListeningPool: CheckpointQuestion[] = [];
  for (const lesson of pool) {
    if (!lesson.listeningQuiz) continue;
    for (const item of lesson.listeningQuiz.items) {
      if (!item.audioText || item.options.length < 3) continue;
      const correct =
        typeof item.correctIndex === 'number'
          ? item.options[item.correctIndex]
          : item.targetWord || '';
      if (!correct || !item.options.includes(correct)) continue;
      const uniqueOpts = Array.from(new Set(item.options.slice(0, 4).map((o) => o.trim()))).filter(
        Boolean
      );
      if (uniqueOpts.length < 3 || !uniqueOpts.includes(correct.trim())) continue;
      const mappedOpts: CheckpointOption[] = uniqueOpts.map((text, i) => ({
        id: text === correct.trim() ? 'ans' : `o${i}`,
        vi: text,
        en: text,
      }));
      lessonListeningPool.push({
        id: `${milestone.id}-lq-${lesson.id}-${item.id}`,
        type: 'listening',
        weekNumber: lesson.weekNumber,
        promptVi:
          item.question?.vi ||
          'Nghe đoạn tiếng Anh rồi chọn đáp án khớp nhất với nội dung bạn nghe được:',
        promptEn:
          item.question?.en ||
          'Listen to the clip and choose the answer that best matches what you heard:',
        audioText: item.audioText,
        audioRate: isBeginnerStage ? 0.93 : 0.98,
        options: seededShuffle(mappedOpts, attemptSeed + lesson.weekNumber * 13 + seedStep++),
        correctOptionId: 'ans',
        explanationVi:
          item.explanation?.vi || `Tuần ${lesson.weekNumber}: “${item.audioText}”`,
        explanationEn:
          item.explanation?.en || `Week ${lesson.weekNumber}: “${item.audioText}”`,
      });
    }
  }

  // Blend curated CEFR scenarios (at least 2-3 guaranteed!) + clean lesson listening quizzes
  const pickedListening: CheckpointQuestion[] = [];
  const shuffledCurated = seededShuffle(curatedPool, attemptSeed + 101);
  const shuffledLessonListening = seededShuffle(lessonListeningPool, attemptSeed + 137);

  // Pick up to 2 real lesson listening quizzes first if available (keeps variety high on retakes)
  for (const q of shuffledLessonListening) {
    if (pickedListening.length >= 2) break;
    if (usedListeningWeeks.has(q.weekNumber) && shuffledLessonListening.length > 4) continue;
    usedListeningWeeks.add(q.weekNumber);
    pickedListening.push(q);
  }
  // Fill remaining up to 4 from our curated authentic CEFR scenario bank
  for (const q of shuffledCurated) {
    if (pickedListening.length >= 4) break;
    usedListeningWeeks.add(q.weekNumber);
    pickedListening.push(q);
  }

  // -------------------------------------------------------------------------
  // SECTION 2: Active Context Cloze / Sentence Pattern (3 questions)
  // -------------------------------------------------------------------------
  const patternQuestions: CheckpointQuestion[] = [];
  const usedPatternWeeks = new Set<number>();

  for (const v of seededShuffle(allVocab, attemptSeed + 303)) {
    if (patternQuestions.length >= 3) break;
    const key = v.word.toLowerCase();
    if (usedWords.has(key)) continue;
    if (usedPatternWeeks.has(v.weekNumber) && allVocab.length > 20) continue;
    if (isMetaInstructionSentence(v.exampleEn)) continue;
    if (v.exampleEn.trim().split(/\s+/).length < 6) continue;

    const blanked = maskWordInSentence(v.exampleEn, v.word);
    if (!blanked) continue;

    const targetWordCount = v.word.trim().split(/\s+/).length;
    const sameLengthPool = allWordPool.filter(
      (w) =>
        Math.abs(w.trim().split(/\s+/).length - targetWordCount) <= 1 &&
        !/[\/()]/.test(w)
    );
    const distractors = pickDistinctDistractors(
      sameLengthPool.length >= 6 ? sameLengthPool : allWordPool.filter((w) => !/[\/()]/.test(w)),
      new Set([key]),
      3,
      attemptSeed + seedStep * 131
    );
    seedStep += 1;
    if (distractors.length < 3) continue;

    usedWords.add(key);
    usedPatternWeeks.add(v.weekNumber);

    const opts: CheckpointOption[] = [
      { id: 'ans', vi: v.word.trim(), en: v.word.trim() },
      ...distractors.map((d, i) => ({ id: `d${i}`, vi: d, en: d })),
    ];

    // Only show Vietnamese hint for A0–A1; A2–C2 must solve from real English sentence context!
    const hintSuffix = isBeginnerStage ? ` (Gợi ý: ${v.meaningVi})` : '';

    patternQuestions.push({
      id: `${milestone.id}-pt-${v.lessonId}-${seedStep}`,
      type: 'pattern',
      weekNumber: v.weekNumber,
      promptVi: `Chọn từ/cụm tiếng Anh tự nhiên nhất để điền vào chỗ trống: “${blanked}”${hintSuffix}`,
      promptEn: `Choose the most natural English word/phrase to complete the sentence: “${blanked}”`,
      options: seededShuffle(opts, attemptSeed + seedStep * 53),
      correctOptionId: 'ans',
      explanationVi: `Tuần ${v.weekNumber}: “${v.exampleEn}”${v.exampleVi ? ` — ${v.exampleVi}` : ''}`,
      explanationEn: `Week ${v.weekNumber}: “${v.exampleEn}” (${v.word}: ${v.meaningVi})`,
    });
  }

  // -------------------------------------------------------------------------
  // SECTION 3: Situational / Dialogue Response (2 questions)
  // -------------------------------------------------------------------------
  interface SituationCandidate {
    id: string;
    weekNumber: number;
    partnerLine: string;
    partnerVi?: string;
    bestReply: string;
    isTaskInstruction: boolean;
  }

  const dialogueCandidates: SituationCandidate[] = [];
  const taskCandidates: SituationCandidate[] = [];

  for (const lesson of pool) {
    // Prefer real Role-Play A -> B dialogue turns first
    if (lesson.rolePlay && lesson.rolePlay.lines.length >= 2) {
      for (let i = 0; i < lesson.rolePlay.lines.length - 1; i += 1) {
        const cur = lesson.rolePlay.lines[i];
        const next = lesson.rolePlay.lines[i + 1];
        if (
          cur.speaker === 'A' &&
          next.speaker === 'B' &&
          cur.textEn &&
          next.textEn &&
          !isTooGenericReply(next.textEn) &&
          !isSituationalInstructionPrompt(cur.textEn)
        ) {
          dialogueCandidates.push({
            id: `${lesson.id}-rp-${cur.id}`,
            weekNumber: lesson.weekNumber,
            partnerLine: cur.textEn.trim(),
            partnerVi: cur.textVi?.trim(),
            bestReply: next.textEn.trim(),
            isTaskInstruction: false,
          });
        }
      }
    }

    if (lesson.speedDrill && lesson.speedDrill.length > 0) {
      for (const sd of lesson.speedDrill) {
        if (!sd.questionEn || !sd.modelAnswerEn || isTooGenericReply(sd.modelAnswerEn)) continue;
        const rawPrompt = sd.questionEn.trim();
        const isTask = isSituationalInstructionPrompt(rawPrompt);
        const item: SituationCandidate = {
          id: `${lesson.id}-sd-${sd.id}`,
          weekNumber: lesson.weekNumber,
          partnerLine: rawPrompt,
          partnerVi: sd.questionVi?.trim(),
          bestReply: sd.modelAnswerEn.trim(),
          isTaskInstruction: isTask,
        };
        if (isTask) {
          taskCandidates.push(item);
        } else {
          dialogueCandidates.push(item);
        }
      }
    }
  }

  const allSituationCandidates = [...dialogueCandidates, ...taskCandidates];
  const allRepliesPool = allSituationCandidates.map((s) => s.bestReply);
  const situationQuestions: CheckpointQuestion[] = [];
  const usedSituationWeeks = new Set<number>();

  const orderedSituationPool = [
    ...seededShuffle(dialogueCandidates, attemptSeed + 404),
    ...seededShuffle(taskCandidates, attemptSeed + 449),
  ];

  for (const item of orderedSituationPool) {
    if (situationQuestions.length >= 2) break;
    if (usedSituationWeeks.has(item.weekNumber) && orderedSituationPool.length > 8) continue;

    const distractors = pickDistinctDistractors(
      allRepliesPool,
      new Set([item.bestReply.toLowerCase()]),
      3,
      attemptSeed + seedStep * 157
    );
    seedStep += 1;
    if (distractors.length < 3) continue;

    usedSituationWeeks.add(item.weekNumber);

    const opts: CheckpointOption[] = [
      { id: 'ans', vi: item.bestReply, en: item.bestReply },
      ...distractors.map((d, i) => ({ id: `d${i}`, vi: d, en: d })),
    ];

    if (item.isTaskInstruction) {
      situationQuestions.push({
        id: `${milestone.id}-sit-${item.id}`,
        type: 'situation',
        weekNumber: item.weekNumber,
        promptVi: `Tình huống thực tế: ${item.partnerVi || item.partnerLine} — Câu tiếng Anh nào tự nhiên và chuẩn nhất?`,
        promptEn: `Real-life situation: ${item.partnerLine} — Which English response is most natural?`,
        options: seededShuffle(opts, attemptSeed + seedStep * 67),
        correctOptionId: 'ans',
        explanationVi: `Tuần ${item.weekNumber}: Cách diễn đạt tự nhiên nhất là “${item.bestReply}”.`,
        explanationEn: `Week ${item.weekNumber}: Most natural response → “${item.bestReply}”.`,
      });
    } else {
      situationQuestions.push({
        id: `${milestone.id}-sit-${item.id}`,
        type: 'situation',
        weekNumber: item.weekNumber,
        promptVi: `Khi đối phương nói: “${item.partnerLine}”, câu phản hồi nào tự nhiên và khớp ngữ cảnh nhất?`,
        promptEn: `When someone says: “${item.partnerLine}”, which reply is the most natural response?`,
        audioText: item.partnerLine,
        audioRate: isBeginnerStage ? 0.94 : 0.98,
        options: seededShuffle(opts, attemptSeed + seedStep * 67),
        correctOptionId: 'ans',
        explanationVi: `Tuần ${item.weekNumber}: Câu nói “${item.partnerLine}”${item.partnerVi ? ` (${item.partnerVi})` : ''} → Phản hồi chuẩn: “${item.bestReply}”`,
        explanationEn: `Week ${item.weekNumber}: Natural response to “${item.partnerLine}” → “${item.bestReply}”`,
      });
    }
  }

  // -------------------------------------------------------------------------
  // SECTION 4: Vocabulary in Context (fill remainder up to 12 questions)
  // -------------------------------------------------------------------------
  const targetVocabCount = Math.max(
    3,
    CHECKPOINT_QUESTION_COUNT -
      pickedListening.length -
      patternQuestions.length -
      situationQuestions.length
  );
  const vocabQuestions: CheckpointQuestion[] = [];
  const usedVocabWeeks = new Set<number>();

  for (const v of seededShuffle(allVocab, attemptSeed + 505)) {
    if (vocabQuestions.length >= targetVocabCount) break;
    const key = v.word.toLowerCase();
    if (usedWords.has(key)) continue;
    if (usedVocabWeeks.has(v.weekNumber) && allVocab.length > 24) continue;
    if (isMetaInstructionSentence(v.exampleEn)) continue;

    const distractors = pickDistinctDistractors(
      allMeaningPool,
      new Set([v.meaningVi.trim().toLowerCase()]),
      3,
      attemptSeed + seedStep * 179
    );
    seedStep += 1;
    if (distractors.length < 3) continue;

    usedWords.add(key);
    usedVocabWeeks.add(v.weekNumber);

    const opts: CheckpointOption[] = [
      { id: 'ans', vi: v.meaningVi.trim(), en: v.meaningVi.trim() },
      ...distractors.map((d, i) => ({ id: `d${i}`, vi: d, en: d })),
    ];

    vocabQuestions.push({
      id: `${milestone.id}-vc-${v.lessonId}-${seedStep}`,
      type: 'vocab',
      weekNumber: v.weekNumber,
      promptVi: `Trong câu “${v.exampleEn}”, từ/cụm “${v.word}” (${v.ipa}) mang nghĩa nào sau đây?`,
      promptEn: `In “${v.exampleEn}”, what does “${v.word}” (${v.ipa}) mean (Vietnamese equivalent)?`,
      options: seededShuffle(opts, attemptSeed + seedStep * 73),
      correctOptionId: 'ans',
      explanationVi: `Tuần ${v.weekNumber}: “${v.word}” = ${v.meaningVi}${v.exampleVi ? ` · Dịch câu: ${v.exampleVi}` : ''}`,
      explanationEn: `Week ${v.weekNumber}: “${v.word}” = ${v.meaningVi}`,
    });
  }

  return [
    ...pickedListening,
    ...vocabQuestions,
    ...patternQuestions,
    ...situationQuestions,
  ].slice(0, CHECKPOINT_QUESTION_COUNT);
}
