import { QuestionTranslation } from '../../types';
import { EXAMS_VI_TO_EN } from './examsViToEn';
import { EXAMS_EN_TO_VI } from './examsEnToVi';
import { SBT_TO_EN } from './sbtToEn';
import { THEORY_EXTRA_TRANS } from './theoryExtraTrans';

export const QUESTION_TRANSLATIONS: Record<string, QuestionTranslation> = {
  ...EXAMS_VI_TO_EN,
  ...EXAMS_EN_TO_VI,
  ...SBT_TO_EN,
  ...THEORY_EXTRA_TRANS,
};

export function getQuestionTranslation(questionId: string): QuestionTranslation | undefined {
  return QUESTION_TRANSLATIONS[questionId];
}
