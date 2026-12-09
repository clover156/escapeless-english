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

export interface CheckpointQuestion {
  id: string;
  type: 'listening' | 'reading';
  weekNumber: number;
  promptVi: string;
  promptEn: string;
  audioText?: string;
  options: string[];
  correctAnswer: string;
  explanationVi: string;
  explanationEn: string;
}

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

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates 10 curriculum-backed questions (listening + reading/vocab) for a
 * Checkpoint milestone by lazy-loading only its CEFR stage chunk.
 */
export async function buildCheckpointQuestions(
  milestone: CheckpointMilestone
): Promise<CheckpointQuestion[]> {
  const stageLessons = await loadStageLessons(milestone.stageId);
  const pool: LessonDay[] = stageLessons.filter(
    (l) => l.weekNumber >= milestone.weekStart && l.weekNumber <= milestone.weekEnd
  );

  // Collect all vocab entries in this range for clean distractors
  const allVocab = pool.flatMap((l) =>
    l.vocab.map((v) => ({
      ...v,
      weekNumber: l.weekNumber,
      lessonId: l.id,
    }))
  );

  // Collect existing listening quiz items with 4 options
  const listeningPool: CheckpointQuestion[] = [];
  for (const lesson of pool) {
    if (!lesson.listeningQuiz) continue;
    for (const item of lesson.listeningQuiz.items) {
      if (!item.audioText || item.options.length < 3) continue;
      const correct =
        typeof item.correctIndex === 'number'
          ? item.options[item.correctIndex]
          : item.targetWord || '';
      if (!correct || !item.options.includes(correct)) continue;
      listeningPool.push({
        id: `${milestone.id}-lq-${lesson.id}-${item.id}`,
        type: 'listening',
        weekNumber: lesson.weekNumber,
        promptVi:
          item.question?.vi ||
          'Nghe câu tiếng Anh rồi chọn từ/đáp án đúng nhất bạn nghe được:',
        promptEn:
          item.question?.en ||
          'Listen to the sentence and pick the matching word or answer:',
        audioText: item.audioText,
        options: item.options.slice(0, 4),
        correctAnswer: correct,
        explanationVi:
          item.explanation?.vi || `Câu mẫu trong Tuần ${lesson.weekNumber}: “${item.audioText}”`,
        explanationEn:
          item.explanation?.en || `From Week ${lesson.weekNumber}: “${item.audioText}”`,
      });
    }
  }

  // Fallback audio-vocab listening items if a stage has fewer than 4 quiz items
  const shuffledVocab = deterministicShuffle(allVocab, milestone.weekNumber * 31 + 7);
  const usedWords = new Set<string>();
  const pickedListening = deterministicShuffle(listeningPool, milestone.weekNumber * 17).slice(0, 4);

  for (const v of shuffledVocab) {
    if (pickedListening.length >= 4) break;
    const key = v.word.toLowerCase();
    if (usedWords.has(key) || !v.exampleEn || !v.meaningVi) continue;
    const distractors = shuffledVocab
      .filter((o) => o.word.toLowerCase() !== key && o.meaningVi !== v.meaningVi)
      .slice(0, 3)
      .map((o) => o.meaningVi);
    if (distractors.length < 3) continue;
    usedWords.add(key);
    const options = deterministicShuffle([v.meaningVi, ...distractors], v.weekNumber * 13 + key.length);
    pickedListening.push({
      id: `${milestone.id}-la-${v.lessonId}-${key}`,
      type: 'listening',
      weekNumber: v.weekNumber,
      promptVi: `Nghe từ/cụm từ sau rồi chọn nghĩa tiếng Việt đúng nhất:`,
      promptEn: `Listen to the word/phrase and choose its correct Vietnamese meaning:`,
      audioText: v.word,
      options,
      correctAnswer: v.meaningVi,
      explanationVi: `“${v.word}” (${v.ipa}) nghĩa là: ${v.meaningVi}. Ví dụ: ${v.exampleEn}`,
      explanationEn: `“${v.word}” (${v.ipa}) = ${v.meaningVi}. Example: ${v.exampleEn}`,
    });
  }

  // Build 6 reading/vocabulary-in-context questions from distinct weeks across the milestone
  const readingQuestions: CheckpointQuestion[] = [];
  const step = Math.max(1, Math.floor(shuffledVocab.length / 20));
  for (let i = 0; i < shuffledVocab.length && readingQuestions.length < 6; i += step) {
    const v = shuffledVocab[i];
    const key = v.word.toLowerCase();
    if (usedWords.has(key) || !v.meaningVi || !v.exampleEn) continue;
    const distractors = shuffledVocab
      .filter((o) => o.word.toLowerCase() !== key && o.meaningVi !== v.meaningVi)
      .slice(0, 3)
      .map((o) => o.meaningVi);
    if (distractors.length < 3) continue;
    usedWords.add(key);

    const options = deterministicShuffle([v.meaningVi, ...distractors], i * 19 + milestone.weekNumber);
    readingQuestions.push({
      id: `${milestone.id}-rd-${v.lessonId}-${key}`,
      type: 'reading',
      weekNumber: v.weekNumber,
      promptVi: `Trong câu “${v.exampleEn}”, từ/cụm “${v.word}” (${v.ipa}) có nghĩa là gì?`,
      promptEn: `In “${v.exampleEn}”, what does “${v.word}” (${v.ipa}) mean?`,
      options,
      correctAnswer: v.meaningVi,
      explanationVi: `Tuần ${v.weekNumber}: “${v.word}” = ${v.meaningVi}${v.exampleVi ? ` · Dịch câu: ${v.exampleVi}` : ''}`,
      explanationEn: `Week ${v.weekNumber}: “${v.word}” = ${v.meaningVi}`,
    });
  }

  return [...pickedListening, ...readingQuestions].slice(0, 10);
}
