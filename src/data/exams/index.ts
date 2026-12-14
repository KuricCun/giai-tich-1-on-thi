import { ExamSet, Question } from '../../types';
import { EXAM_HK251_CA1 } from './examHk251Ca1';
import { EXAM_HK251_CA2 } from './examHk251Ca2';
import { EXAM_HK243 } from './examHk243';
import { EXAM_HK241_CA1 } from './examHk241Ca1';
import { EXAM_HK241_CA2 } from './examHk241Ca2';
import { EXAM_HK233 } from './examHk233';
import { EXAM_HK231 } from './examHk231';
import { EXAM_HK261_DISTILLED } from './examHk261Distilled';
import { EXAM_HK251_OISP } from './examHk251Oisp';
import { EXAM_HK243_OISP } from './examHk243Oisp';
import { EXAM_HK241_OISP } from './examHk241Oisp';
import { EXAM_AP_HK261 } from './examApHk261';
import { EXAM_K24_OISP } from './examK24Oisp';

export const OFFICIAL_VI_EXAMS: ExamSet[] = [
  EXAM_HK251_CA1,
  EXAM_HK251_CA2,
  EXAM_HK243,
  EXAM_HK241_CA1,
  EXAM_HK241_CA2,
  EXAM_HK233,
  EXAM_HK231,
];

export const OFFICIAL_OISP_EXAMS: ExamSet[] = [
  EXAM_HK251_OISP,
  EXAM_HK243_OISP,
  EXAM_HK241_OISP,
];

export const DISTILLED_EXAMS: ExamSet[] = [
  EXAM_HK261_DISTILLED,
  EXAM_AP_HK261,
  EXAM_K24_OISP,
];

export const OFFICIAL_FINAL_EXAMS: ExamSet[] = [
  ...OFFICIAL_VI_EXAMS,
  ...OFFICIAL_OISP_EXAMS,
  ...DISTILLED_EXAMS,
];

export const ALL_EXAMS: ExamSet[] = OFFICIAL_FINAL_EXAMS;

export const ALL_QUESTIONS: Question[] = ALL_EXAMS.flatMap((e) => e.questions);
