export type LanguageMode = 'bilingual' | 'vi' | 'en';

export interface BilingualText {
  vi: string;
  en: string;
}

export interface VocabItem {
  word: string;
  ipa: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi: string;
}

export interface SentencePattern {
  template: string;
  exampleEn: string;
  exampleVi: string;
  note: BilingualText;
}

export interface PronunciationTip {
  target: string;
  ipa: string;
  commonMistake: BilingualText;
  howToFix: BilingualText;
  practiceWords: string[];
}

export interface AudioBlock {
  index: number;
  speaker: 'A' | 'B';
  speakerLabel?: string;
  text: string;
  pauseAfterSec: number;
}

export interface ScheduleStep {
  task: BilingualText;
  minutes: number;
}

export interface SpeedDrillItem {
  id: string;
  questionEn: string;
  questionVi: string;
  responseSeconds: number;
  modelAnswerEn: string;
  hintVi: string;
}

export interface RolePlayLine {
  id: string;
  speaker: 'A' | 'B';
  roleName: string;
  textEn: string;
  textVi: string;
  pauseForUserSec?: number;
  hintEn?: string;
}

export interface RubricCriterion {
  id: string;
  label: BilingualText;
  description: BilingualText;
  maxPoints: number;
}

export interface ListeningQuizItem {
  id: number | string;
  audioText?: string;
  targetWord?: string;
  question?: BilingualText;
  options: string[];
  correctIndex?: number;
  explanation?: BilingualText;
}

export interface LessonDay {
  id: string;
  level: 'Level A0' | 'Level A1 Daily' | 'Level A1→A2' | 'Level A2→B1' | 'Level B1→B2' | 'Level B2→C1' | 'Level C1→C2';
  weekNumber: number;
  dayNumber: number;
  dayOffset: number; // Days from course start date for auto-unlock
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  durationMinutes: number;
  goal: BilingualText;
  intro: BilingualText;
  schedule: ScheduleStep[];
  vocab: VocabItem[];
  patterns: SentencePattern[];
  pronunciation: PronunciationTip[];
  audioFile: string;
  audioSpeed: number;
  audioVoiceNote: BilingualText;
  audioScript: AudioBlock[];
  dailyMission: {
    steps: BilingualText[];
    voicePromptEn: string;
    voicePromptVi: string;
    nextDayTeaser: BilingualText;
  };
  speedDrill?: SpeedDrillItem[];
  rolePlay?: {
    scenario: BilingualText;
    partnerName: string;
    learnerRole: string;
    lines: RolePlayLine[];
  };
  selfAssessment?: {
    title: BilingualText;
    criteria: RubricCriterion[];
  };
  listeningQuiz?: {
    instruction: BilingualText;
    items: ListeningQuizItem[];
  };
}

export interface WeekSyllabusItem {
  weekNumber: number;
  level: 'Level A0' | 'Level A1 Daily' | 'Level A1→A2' | 'Level A2→B1' | 'Level B1→B2' | 'Level B2→C1' | 'Level C1→C2';
  title: BilingualText;
  focus: BilingualText;
  outcome?: BilingualText;
  status: 'published' | 'preview' | 'upcoming';
  lessonCount: number;
}

export interface CefrStage {
  id: string;
  code: string;
  title: BilingualText;
  cefrHours: string;
  totalWeeks: number;
  weekStart: number;
  weekEnd: number;
  durationText: BilingualText;
  cumulativeText: BilingualText;
  publishedWeekCount: number;
  summary: BilingualText;
}
