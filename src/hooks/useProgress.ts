import { useState, useEffect, useCallback } from 'react';
import { ExamAttempt, UserProgress } from '../types';

const STORAGE_KEY = 'gt1_hcmut_progress_v1';
export const THEORY_INLINE_ANSWERS_KEY = 'gt1_theory_inline_answers_v1';

const defaultExamDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 10);
  return d.toISOString().slice(0, 10);
};

const INITIAL_PROGRESS: UserProgress = {
  examAttempts: [],
  wrongQuestionIds: [],
  bookmarkedQuestionIds: [],
  examDateIso: defaultExamDate(),
  completedSbtIds: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return INITIAL_PROGRESS;
      const parsed = JSON.parse(raw);
      return {
        ...INITIAL_PROGRESS,
        ...parsed,
        examAttempts: Array.isArray(parsed.examAttempts) ? parsed.examAttempts : [],
        wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
        bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
          ? parsed.bookmarkedQuestionIds
          : [],
        completedSbtIds: Array.isArray(parsed.completedSbtIds) ? parsed.completedSbtIds : [],
      };
    } catch {
      return INITIAL_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const recordExamAttempt = useCallback(
    (attempt: ExamAttempt, newWrongIds: string[], solvedCorrectIds: string[]) => {
      setProgress((prev) => {
        const wrongSet = new Set(prev.wrongQuestionIds);
        solvedCorrectIds.forEach((id) => wrongSet.delete(id));
        newWrongIds.forEach((id) => wrongSet.add(id));
        return {
          ...prev,
          examAttempts: [attempt, ...prev.examAttempts].slice(0, 40),
          wrongQuestionIds: Array.from(wrongSet),
        };
      });
    },
    []
  );

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestionIds, questionId],
      };
    });
  }, []);

  const setExamDate = useCallback((dateIso: string) => {
    setProgress((prev) => ({ ...prev, examDateIso: dateIso }));
  }, []);

  const toggleSbtProblem = useCallback((problemKey: string) => {
    setProgress((prev) => {
      const exists = prev.completedSbtIds.includes(problemKey);
      return {
        ...prev,
        completedSbtIds: exists
          ? prev.completedSbtIds.filter((id) => id !== problemKey)
          : [...prev.completedSbtIds, problemKey],
      };
    });
  }, []);

  const setSbtProblemsBulk = useCallback((problemKeys: string[], markDone: boolean) => {
    setProgress((prev) => {
      const set = new Set(prev.completedSbtIds);
      problemKeys.forEach((key) => {
        if (markDone) {
          set.add(key);
        } else {
          set.delete(key);
        }
      });
      return { ...prev, completedSbtIds: Array.from(set) };
    });
  }, []);

  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem(THEORY_INLINE_ANSWERS_KEY);
    } catch {
      // Ignore storage errors
    }
    setProgress(INITIAL_PROGRESS);
  }, []);

  return {
    progress,
    recordExamAttempt,
    toggleBookmark,
    setExamDate,
    toggleSbtProblem,
    setSbtProblemsBulk,
    resetProgress,
  };
}
