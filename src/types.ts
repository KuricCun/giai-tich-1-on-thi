export type ChapterNum = 1 | 2 | 3 | 4 | 5;

export type TopicId = 'limits' | 'derivatives' | 'integrals' | 'applications' | 'ode';

export type NavTab = 'dashboard' | 'chapters' | 'theory' | 'exams' | 'oisp' | 'guide';

export interface Question {
  id: string;
  number: number;
  topic: TopicId;
  chapter: ChapterNum;
  examSource?: string;
  lo?: string;
  patternTag?: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  imageUrl?: string;
  sbtKey?: string;
  figureCaption?: string;
}

export interface SbtQuestion extends Question {
  sbtKey: string;
  chapter: ChapterNum;
  figureRef?: string;
  sourcePdfPage?: number;
}

export type ExamMatchLevel = 'exact' | 'pattern';
export type ExamFrequency = 'very-high' | 'high' | 'medium';

export interface SbtExamMatch {
  sbtKey: string;
  level: ExamMatchLevel;
  patternTag: string;
  examRefs: string[];
  officialSnippet?: string;
  frequency: ExamFrequency;
}

export interface SbtSection {
  id: string;
  chapter: ChapterNum;
  chapterTitle: string;
  topic: TopicId;
  subtopic: string;
  pageRef: string;
  sbtKeys: string[];
}

export type ChapterBankSource = 'official-exam' | 'sbt';

export interface ChapterBankItem {
  id: string;
  chapter: ChapterNum;
  source: ChapterBankSource;
  sourceLabel: string;
  language: 'vi' | 'en';
  patternTag: string;
  question: Question;
  sbtMatch?: SbtExamMatch;
}

export type TheoryRepeatTier = 'very-high' | 'high' | 'tested';

export interface TheoryQuestionItem {
  id: string;
  chapter: ChapterNum;
  topic: TopicId;
  repeatTier: TheoryRepeatTier;
  examRefs: string[];
  language: 'vi' | 'en';
  sourceLabel: string;
  question: Question;
}

export interface ExamSet {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  language: 'vi' | 'en';
  category: 'official-vi' | 'official-oisp' | 'distilled';
  sourceNote: string;
  questions: Question[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  dateIso: string;
  score10: number;
  correctCount: number;
  totalCount: number;
  durationSeconds: number;
  byTopic: Record<TopicId, { correct: number; total: number }>;
}

export interface UserProgress {
  examAttempts: ExamAttempt[];
  wrongQuestionIds: string[];
  bookmarkedQuestionIds: string[];
  examDateIso: string;
  completedSbtIds: string[];
}

export interface QuestionTranslation {
  /** Language of the translated text ('en' when original is VI, 'vi' when original is EN) */
  lang: 'vi' | 'en';
  text: string;
  options: string[];
}

export interface OispKeyword {
  term: string;
  vi: string;
  symbol?: string;
  note?: string;
}

export interface OispTranslationItem {
  id: string;
  topic: TopicId;
  source: string;
  enText: string;
  keywords: OispKeyword[];
  viTranslation: string;
  given: string[];
  find: string;
  keyFormulaLatex: string;
}

export interface OispGlossaryEntry {
  id: string;
  topic: TopicId;
  en: string;
  vi: string;
  symbol?: string;
  trap?: string;
}

export interface OispConfusablePair {
  id: string;
  leftEn: string;
  leftVi: string;
  rightEn: string;
  rightVi: string;
  examTrapNote: string;
}

export interface QuickRefItem {
  id: string;
  title: string;
  latex: string;
  condition?: string;
  examRefs: string[];
  note?: string;
}

export interface QuickRefGroup {
  id: string;
  title: string;
  subtitle: string;
  topic: TopicId;
  items: QuickRefItem[];
}

export interface Hk261MatrixRow {
  stt: number;
  content: string;
  chapter: ChapterNum;
  count: number;
  notes: string;
}
