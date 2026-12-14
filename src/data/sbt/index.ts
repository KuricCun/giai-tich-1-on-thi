import { ChapterNum, ExamSet, SbtQuestion } from '../../types';
import { CHAPTER_META } from '../constants';
import { SBT_CH1_QUESTIONS } from './sbtCh1';
import { SBT_CH2_QUESTIONS } from './sbtCh2';
import { SBT_CH3_QUESTIONS } from './sbtCh3';
import { SBT_CH4_QUESTIONS } from './sbtCh4';
import { SBT_CH5_QUESTIONS } from './sbtCh5';

export {
  SBT_CH1_QUESTIONS,
  SBT_CH2_QUESTIONS,
  SBT_CH3_QUESTIONS,
  SBT_CH4_QUESTIONS,
  SBT_CH5_QUESTIONS,
};

export const SBT_ALL_QUESTIONS: SbtQuestion[] = [
  ...SBT_CH1_QUESTIONS,
  ...SBT_CH2_QUESTIONS,
  ...SBT_CH3_QUESTIONS,
  ...SBT_CH4_QUESTIONS,
  ...SBT_CH5_QUESTIONS,
];

export const SBT_BY_CHAPTER: Record<ChapterNum, SbtQuestion[]> = {
  1: SBT_CH1_QUESTIONS,
  2: SBT_CH2_QUESTIONS,
  3: SBT_CH3_QUESTIONS,
  4: SBT_CH4_QUESTIONS,
  5: SBT_CH5_QUESTIONS,
};

export const SBT_QUESTIONS_BY_KEY: Record<string, SbtQuestion> = Object.fromEntries(
  SBT_ALL_QUESTIONS.map((q) => [q.sbtKey, q])
);

const CHAPTER_DURATIONS: Record<ChapterNum, number> = {
  1: 25,
  2: 25,
  3: 30,
  4: 30,
  5: 30,
};

export const SBT_CHAPTER_EXAMS: ExamSet[] = ([1, 2, 3, 4, 5] as const).map((ch) => {
  const qs = SBT_BY_CHAPTER[ch];
  const meta = CHAPTER_META[ch];
  return {
    id: `sbt-ch${ch}`,
    code: `SBT CH.${ch}`,
    title: `SBT Giáo Trình — ${meta.title}`,
    subtitle: `${qs.length} bài tập chọn lọc đã ra thi • Có lời giải KaTeX & đối chiếu đề thật`,
    durationMinutes: CHAPTER_DURATIONS[ch],
    language: 'vi',
    category: 'distilled',
    sourceNote: 'Giáo trình Giải tích 1 HCMUT (lọc theo cấu trúc đề thi Đại trà & OISP)',
    questions: qs,
  };
});
