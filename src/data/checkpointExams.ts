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

export interface CheckpointQuestion {
  id: string;
  type: CheckpointQuestionType;
  weekNumber: number;
  promptVi: string;
  promptEn: string;
  audioText?: string;
  options: string[];
  correctAnswer: string;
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

/**
 * Picks `count` unique, non-empty distractor strings using a per-question seed
 * so consecutive questions NEVER repeat the exact same wrong choices.
 */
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

/**
 * Creates a clean fill-in-the-blank sentence by masking `targetWord` inside `sentence`.
 * Returns null if the target word does not cleanly match as a standalone phrase.
 */
function maskWordInSentence(sentence: string, targetWord: string): string | null {
  const cleanTarget = targetWord.trim();
  if (cleanTarget.length < 2 || !sentence) return null;
  const regex = new RegExp(`\\b${escapeRegExp(cleanTarget)}\\b`, 'i');
  if (!regex.test(sentence)) return null;
  return sentence.replace(regex, '________');
}

/**
 * Generates a fresh 12-question CEFR Checkpoint exam across 4 skills:
 * - 4 Listening Comprehension questions (audio)
 * - 3 Vocabulary-in-Context questions (unique distractors per question)
 * - 3 Pattern / Fill-in-the-Blank active usage questions
 * - 2 Situational / Dialogue Response questions (from Speed Drill / Role-play)
 *
 * Pass a fresh `attemptSeed` (e.g. Date.now()) on every Retake so learners
 * always receive a new randomized paper spanning multiple weeks of the stage.
 */
export async function buildCheckpointQuestions(
  milestone: CheckpointMilestone,
  attemptSeed: number = Date.now()
): Promise<CheckpointQuestion[]> {
  const stageLessons = await loadStageLessons(milestone.stageId);
  const pool: LessonDay[] = stageLessons.filter(
    (l) => l.weekNumber >= milestone.weekStart && l.weekNumber <= milestone.weekEnd
  );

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

  // -------------------------------------------------------------------------
  // SECTION 1: Listening Comprehension (4 questions from distinct weeks)
  // -------------------------------------------------------------------------
  const listeningCandidates: CheckpointQuestion[] = [];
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
      listeningCandidates.push({
        id: `${milestone.id}-lq-${lesson.id}-${item.id}`,
        type: 'listening',
        weekNumber: lesson.weekNumber,
        promptVi:
          item.question?.vi ||
          'Nghe câu tiếng Anh rồi chọn đáp án khớp nhất với nội dung bạn nghe được:',
        promptEn:
          item.question?.en ||
          'Listen to the sentence and choose the answer that best matches what you heard:',
        audioText: item.audioText,
        options: seededShuffle(uniqueOpts, attemptSeed + lesson.weekNumber * 13),
        correctAnswer: correct.trim(),
        explanationVi:
          item.explanation?.vi || `Tuần ${lesson.weekNumber}: “${item.audioText}”`,
        explanationEn:
          item.explanation?.en || `Week ${lesson.weekNumber}: “${item.audioText}”`,
      });
    }
  }

  const pickedListening: CheckpointQuestion[] = [];
  for (const q of seededShuffle(listeningCandidates, attemptSeed + 101)) {
    if (pickedListening.length >= 4) break;
    if (usedListeningWeeks.has(q.weekNumber) && listeningCandidates.length > 8) continue;
    usedListeningWeeks.add(q.weekNumber);
    pickedListening.push(q);
  }

  // Fallback 1: contextual sentence listening from patterns (exampleEn -> exampleVi)
  const allPatterns = pool.flatMap((l) =>
    l.patterns
      .filter((p) => p.exampleEn && p.exampleVi)
      .map((p) => ({
        exampleEn: p.exampleEn.trim(),
        exampleVi: p.exampleVi.trim(),
        weekNumber: l.weekNumber,
        lessonId: l.id,
      }))
  );
  let seedStep = 1;
  for (const p of seededShuffle(allPatterns, attemptSeed + 188)) {
    if (pickedListening.length >= 4) break;
    if (usedListeningWeeks.has(p.weekNumber) && allPatterns.length > 8) continue;
    const distractors = pickDistinctDistractors(
      allPatterns.map((o) => o.exampleVi),
      new Set([p.exampleVi.toLowerCase()]),
      3,
      attemptSeed + seedStep * 89
    );
    seedStep += 1;
    if (distractors.length < 3) continue;
    usedListeningWeeks.add(p.weekNumber);
    pickedListening.push({
      id: `${milestone.id}-lp-${p.lessonId}-${seedStep}`,
      type: 'listening',
      weekNumber: p.weekNumber,
      promptVi: 'Nghe câu tiếng Anh sau rồi chọn bản dịch đúng ý nhất:',
      promptEn: 'Listen to the English sentence and choose the most accurate meaning:',
      audioText: p.exampleEn,
      options: seededShuffle([p.exampleVi, ...distractors], attemptSeed + seedStep * 37),
      correctAnswer: p.exampleVi,
      explanationVi: `Tuần ${p.weekNumber}: “${p.exampleEn}” → ${p.exampleVi}`,
      explanationEn: `Week ${p.weekNumber}: “${p.exampleEn}” → ${p.exampleVi}`,
    });
  }

  // Fallback 2: contextual vocab sentence or phrase listening if still < 4
  const shuffledVocab = seededShuffle(allVocab, attemptSeed + 202);
  for (const v of shuffledVocab) {
    if (pickedListening.length >= 4) break;
    const key = v.word.toLowerCase();
    if (usedWords.has(key) || !v.meaningVi) continue;
    const useSentence = Boolean(v.exampleEn && v.exampleVi);
    const correctText = (useSentence ? v.exampleVi : v.meaningVi).trim();
    const distractorSource = useSentence
      ? allVocab.map((o) => o.exampleVi).filter(Boolean)
      : allMeaningPool;
    const distractors = pickDistinctDistractors(
      distractorSource,
      new Set([correctText.toLowerCase()]),
      3,
      attemptSeed + seedStep * 97
    );
    seedStep += 1;
    if (distractors.length < 3) continue;
    usedWords.add(key);
    pickedListening.push({
      id: `${milestone.id}-la-${v.lessonId}-${seedStep}`,
      type: 'listening',
      weekNumber: v.weekNumber,
      promptVi: useSentence
        ? 'Nghe câu tiếng Anh sau rồi chọn bản dịch đúng ý nhất:'
        : 'Nghe từ/cụm từ tiếng Anh sau rồi chọn nghĩa đúng nhất:',
      promptEn: useSentence
        ? 'Listen to the English sentence and choose the most accurate meaning:'
        : 'Listen to the English word/phrase and choose its correct meaning:',
      audioText: useSentence ? v.exampleEn : v.word,
      options: seededShuffle([correctText, ...distractors], attemptSeed + seedStep * 41),
      correctAnswer: correctText,
      explanationVi: useSentence
        ? `Tuần ${v.weekNumber}: “${v.exampleEn}” → ${v.exampleVi}`
        : `Tuần ${v.weekNumber}: “${v.word}” (${v.ipa}) = ${v.meaningVi}`,
      explanationEn: useSentence
        ? `Week ${v.weekNumber}: “${v.exampleEn}” → ${v.exampleVi}`
        : `Week ${v.weekNumber}: “${v.word}” (${v.ipa}) = ${v.meaningVi}`,
    });
  }

  // -------------------------------------------------------------------------
  // SECTION 2: Active Sentence Pattern / Cloze Fill-in-the-Blank (3 questions)
  // -------------------------------------------------------------------------
  const patternQuestions: CheckpointQuestion[] = [];
  const usedPatternWeeks = new Set<number>();

  for (const v of seededShuffle(allVocab, attemptSeed + 303)) {
    if (patternQuestions.length >= 3) break;
    const key = v.word.toLowerCase();
    if (usedWords.has(key)) continue;
    if (usedPatternWeeks.has(v.weekNumber) && allVocab.length > 20) continue;

    const blanked = maskWordInSentence(v.exampleEn, v.word);
    if (!blanked) continue;

    // Prefer distractors of similar word count (single word vs phrase) for realistic difficulty
    const targetWordCount = v.word.trim().split(/\s+/).length;
    const sameLengthPool = allWordPool.filter(
      (w) => Math.abs(w.trim().split(/\s+/).length - targetWordCount) <= 1
    );
    const distractors = pickDistinctDistractors(
      sameLengthPool.length >= 6 ? sameLengthPool : allWordPool,
      new Set([key]),
      3,
      attemptSeed + seedStep * 131
    );
    seedStep += 1;
    if (distractors.length < 3) continue;

    usedWords.add(key);
    usedPatternWeeks.add(v.weekNumber);

    patternQuestions.push({
      id: `${milestone.id}-pt-${v.lessonId}-${seedStep}`,
      type: 'pattern',
      weekNumber: v.weekNumber,
      promptVi: `Chọn từ/cụm tiếng Anh đúng để hoàn thành câu: “${blanked}” (Gợi ý: ${v.meaningVi})`,
      promptEn: `Choose the natural English word/phrase to complete the sentence: “${blanked}”`,
      options: seededShuffle([v.word.trim(), ...distractors], attemptSeed + seedStep * 53),
      correctAnswer: v.word.trim(),
      explanationVi: `Tuần ${v.weekNumber}: “${v.exampleEn}”${v.exampleVi ? ` — ${v.exampleVi}` : ''}`,
      explanationEn: `Week ${v.weekNumber}: “${v.exampleEn}” (${v.word}: ${v.meaningVi})`,
    });
  }

  // -------------------------------------------------------------------------
  // SECTION 3: Situational / Dialogue Response (2 questions from SpeedDrill/RolePlay)
  // -------------------------------------------------------------------------
  const situationCandidates: {
    id: string;
    weekNumber: number;
    partnerLine: string;
    partnerVi?: string;
    bestReply: string;
  }[] = [];

  for (const lesson of pool) {
    if (lesson.speedDrill && lesson.speedDrill.length > 0) {
      for (const sd of lesson.speedDrill) {
        if (sd.questionEn && sd.modelAnswerEn) {
          situationCandidates.push({
            id: `${lesson.id}-sd-${sd.id}`,
            weekNumber: lesson.weekNumber,
            partnerLine: sd.questionEn.trim(),
            partnerVi: sd.questionVi?.trim(),
            bestReply: sd.modelAnswerEn.trim(),
          });
        }
      }
    }
    if (lesson.rolePlay && lesson.rolePlay.lines.length >= 2) {
      for (let i = 0; i < lesson.rolePlay.lines.length - 1; i += 1) {
        const cur = lesson.rolePlay.lines[i];
        const next = lesson.rolePlay.lines[i + 1];
        if (cur.speaker === 'A' && next.speaker === 'B' && cur.textEn && next.textEn) {
          situationCandidates.push({
            id: `${lesson.id}-rp-${cur.id}`,
            weekNumber: lesson.weekNumber,
            partnerLine: cur.textEn.trim(),
            partnerVi: cur.textVi?.trim(),
            bestReply: next.textEn.trim(),
          });
        }
      }
    }
  }

  const allRepliesPool = situationCandidates.map((s) => s.bestReply);
  const situationQuestions: CheckpointQuestion[] = [];
  const usedSituationWeeks = new Set<number>();

  for (const item of seededShuffle(situationCandidates, attemptSeed + 404)) {
    if (situationQuestions.length >= 2) break;
    if (usedSituationWeeks.has(item.weekNumber) && situationCandidates.length > 8) continue;

    const distractors = pickDistinctDistractors(
      allRepliesPool,
      new Set([item.bestReply.toLowerCase()]),
      3,
      attemptSeed + seedStep * 157
    );
    seedStep += 1;
    if (distractors.length < 3) continue;

    usedSituationWeeks.add(item.weekNumber);
    situationQuestions.push({
      id: `${milestone.id}-sit-${item.id}`,
      type: 'situation',
      weekNumber: item.weekNumber,
      promptVi: `Khi đối phương nói: “${item.partnerLine}”, câu phản hồi nào tự nhiên và khớp ngữ cảnh nhất?`,
      promptEn: `When someone says: “${item.partnerLine}”, which reply is the most natural response?`,
      audioText: item.partnerLine,
      options: seededShuffle([item.bestReply, ...distractors], attemptSeed + seedStep * 67),
      correctAnswer: item.bestReply,
      explanationVi: `Tuần ${item.weekNumber}: Câu hỏi “${item.partnerLine}”${item.partnerVi ? ` (${item.partnerVi})` : ''} → Phản hồi chuẩn: “${item.bestReply}”`,
      explanationEn: `Week ${item.weekNumber}: Natural response to “${item.partnerLine}” → “${item.bestReply}”`,
    });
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

    vocabQuestions.push({
      id: `${milestone.id}-vc-${v.lessonId}-${seedStep}`,
      type: 'vocab',
      weekNumber: v.weekNumber,
      promptVi: `Trong câu “${v.exampleEn}”, từ/cụm “${v.word}” (${v.ipa}) có nghĩa là gì?`,
      promptEn: `In “${v.exampleEn}”, what does “${v.word}” (${v.ipa}) mean?`,
      options: seededShuffle([v.meaningVi.trim(), ...distractors], attemptSeed + seedStep * 73),
      correctAnswer: v.meaningVi.trim(),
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
