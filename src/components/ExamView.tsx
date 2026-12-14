import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  Play,
  BookOpenCheck,
  AlertCircle,
  Bookmark,
  Globe,
  Filter,
  Flame,
  Layers,
  Sparkles,
  FileCheck2,
  ClipboardCheck,
} from 'lucide-react';
import { ChapterNum, ExamAttempt, ExamSet, Question, UserProgress } from '../types';
import {
  ALL_EXAMS,
  ALL_QUESTIONS,
  DISTILLED_EXAMS,
  OFFICIAL_OISP_EXAMS,
  OFFICIAL_VI_EXAMS,
} from '../data/exams';
import { SBT_ALL_QUESTIONS } from '../data/sbt';
import { THEORY_QUESTIONS } from '../data/theoryBank';
import { SBT_EXAM_TESTED_KEYS } from '../data/sbtExamMatches';
import {
  CHAPTER_BANK_EXAMS,
  CHAPTER_BANK_ITEMS,
  CHAPTER_BANK_STATS,
} from '../data/chapterExamBank';
import { CHAPTER_META, TOPIC_META } from '../data/constants';
import { ExamSession } from './ExamSession';

type ChapterBankScope = 'combined' | 'sbt-only';

const CHAPTERS: readonly ChapterNum[] = [1, 2, 3, 4, 5];

interface Props {
  progress: UserProgress;
  autoStartWrong?: boolean;
  onClearAutoStart?: () => void;
  onToggleBookmark: (id: string) => void;
  onRecordAttempt: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
  onSyncSolvedSbtKeys?: (keys: string[]) => void;
}

export const ExamView: React.FC<Props> = ({
  progress,
  autoStartWrong,
  onClearAutoStart,
  onToggleBookmark,
  onRecordAttempt,
  onSyncSolvedSbtKeys,
}) => {
  const [bankScope, setBankScope] = useState<ChapterBankScope>('combined');
  const [activeSession, setActiveSession] = useState<{
    exam: ExamSet;
    mode: 'exam' | 'practice';
  } | null>(null);

  const allReviewableQuestions = useMemo(() => {
    const seen = new Set<string>();
    const combined: Question[] = [];
    for (const q of [...ALL_QUESTIONS, ...SBT_ALL_QUESTIONS, ...THEORY_QUESTIONS]) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        combined.push(q);
      }
    }
    return combined;
  }, []);

  const sbtChapterExams = useMemo<ExamSet[]>(() => {
    return CHAPTERS.map((ch): ExamSet => {
      const qs = SBT_ALL_QUESTIONS.filter((q) => q.chapter === ch);
      const chMeta = CHAPTER_META[ch];
      return {
        id: `sbt-ch${ch}`,
        code: `SBT CH.${ch}`,
        title: `SBT Giải tích 1 — Chương ${ch}: ${chMeta.shortTitle}`,
        subtitle: `${qs.length} bài Giáo trình đã ra thi • Đủ lời giải chi tiết`,
        durationMinutes: Math.max(20, Math.ceil(qs.length * 1.8)),
        language: 'vi',
        category: 'distilled',
        sourceNote: chMeta.title,
        questions: qs,
      };
    }).filter((e) => e.questions.length > 0);
  }, []);

  const startCustomSet = (
    id: string,
    title: string,
    questions: Question[],
    mode: 'exam' | 'practice',
    options?: {
      code?: string;
      durationMinutes?: number;
      language?: 'vi' | 'en';
      subtitle?: string;
      sourceNote?: string;
    }
  ) => {
    if (questions.length === 0) return;
    setActiveSession({
      mode,
      exam: {
        id,
        code: options?.code ?? 'CUSTOM',
        title,
        subtitle: options?.subtitle ?? `${questions.length} câu hỏi`,
        durationMinutes:
          options?.durationMinutes ?? Math.max(15, Math.ceil(questions.length * 2.2)),
        language: options?.language ?? 'vi',
        category: 'distilled',
        sourceNote: options?.sourceNote ?? 'Bộ đề tự tạo từ ngân hàng Giải Tích 1 HCMUT',
        questions,
      },
    });
  };

  useEffect(() => {
    if (autoStartWrong && progress.wrongQuestionIds.length > 0) {
      const wrongQs = allReviewableQuestions.filter((q) =>
        progress.wrongQuestionIds.includes(q.id)
      );
      startCustomSet('wrong-review', 'Ôn Tập Các Câu Làm Sai', wrongQs, 'practice');
      onClearAutoStart?.();
    }
  }, [autoStartWrong, progress.wrongQuestionIds, allReviewableQuestions, onClearAutoStart]);

  if (activeSession) {
    return (
      <ExamSession
        exam={activeSession.exam}
        mode={activeSession.mode}
        bookmarkedIds={progress.bookmarkedQuestionIds}
        onToggleBookmark={onToggleBookmark}
        onQuestionAnsweredCorrectly={(q) => {
          onSyncSolvedSbtKeys?.([q.sbtKey ?? q.id]);
        }}
        onFinish={(attempt, wrongIds, correctIds) => {
          onRecordAttempt(attempt, wrongIds, correctIds);
          if (onSyncSolvedSbtKeys && correctIds.length > 0) {
            const correctSet = new Set(correctIds);
            const keys = activeSession.exam.questions
              .filter((q) => correctSet.has(q.id))
              .map((q) => q.sbtKey ?? q.id);
            if (keys.length > 0) onSyncSolvedSbtKeys(keys);
          }
        }}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  const wrongQuestions = allReviewableQuestions.filter((q) =>
    progress.wrongQuestionIds.includes(q.id)
  );
  const bookmarkedQuestions = allReviewableQuestions.filter((q) =>
    progress.bookmarkedQuestionIds.includes(q.id)
  );

  const completedSet = new Set(progress.completedSbtIds);
  const combinedDoneCount = CHAPTER_BANK_ITEMS.filter((it) =>
    completedSet.has(it.source === 'sbt' ? (it.question.sbtKey ?? it.id) : it.id)
  ).length;
  const sbtOnlyDoneCount = progress.completedSbtIds.filter((k) =>
    SBT_EXAM_TESTED_KEYS.has(k)
  ).length;

  const renderExamCard = (exam: ExamSet) => {
    const best = progress.examAttempts
      .filter((a) => a.examId === exam.id)
      .reduce<number | null>((max, a) => (max === null || a.score10 > max ? a.score10 : max), null);

    const badgeStyle =
      exam.category === 'official-oisp'
        ? 'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
        : exam.category === 'distilled'
          ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
          : 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300';

    return (
      <div
        key={exam.id}
        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-600/50 dark:border-slate-800 dark:bg-slate-900"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold ${badgeStyle}`}
            >
              {exam.language === 'en' && <Globe className="h-3 w-3" />}
              {exam.code}
            </span>
            {best !== null && (
              <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                Cao nhất: {best.toFixed(2)}đ
              </span>
            )}
          </div>
          <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-slate-100">
            {exam.title}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{exam.subtitle}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {exam.durationMinutes} phút
            </span>
            <span>•</span>
            <span>{exam.questions.length} câu trắc nghiệm</span>
          </div>
          {exam.sourceNote && (
            <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              {exam.sourceNote}
            </p>
          )}
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={() => setActiveSession({ exam, mode: 'exam' })}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <Play className="h-3.5 w-3.5" />
            Thi thật ({exam.durationMinutes}p)
          </button>
          <button
            type="button"
            onClick={() => setActiveSession({ exam, mode: 'practice' })}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <BookOpenCheck className="h-3.5 w-3.5" />
            Luyện tập
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner with Subtle SVG Coordinate Grid */}
      <section className="relative overflow-hidden rounded-2xl border border-teal-800/25 bg-gradient-to-br from-[#062428] via-[#0c3f45] to-[#0f5b61] p-5 text-teal-50 shadow-sm sm:p-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 180"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="exam-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#5eead4"
                strokeWidth="0.6"
                strokeOpacity="0.4"
              />
            </pattern>
          </defs>
          <rect width="800" height="180" fill="url(#exam-grid)" />
          <path
            d="M 0 135 Q 180 45 360 115 T 800 45"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.8"
          />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-950/60 px-2.5 py-0.5 text-[11px] font-bold text-teal-200">
              <ClipboardCheck className="h-3.5 w-3.5 text-amber-300" />
              PHÒNG THI THỬ MT1003 • {ALL_EXAMS.length} BỘ ĐỀ ({ALL_QUESTIONS.length} CÂU)
            </div>
            <h1 className="text-xl font-extrabold text-white sm:text-2xl">
              Phòng Thi Thử &amp; Luyện Đề Cuối Kỳ Giải Tích 1
            </h1>
            <p className="mt-1 text-xs text-teal-100/90 sm:text-sm">
              Chọn <strong>Thi thật (bấm giờ)</strong> để rèn áp lực phòng thi, hoặc{' '}
              <strong>Luyện tập</strong> để xem đáp án &amp; lời giải KaTeX ngay sau từng câu.
            </p>
          </div>
        </div>
      </section>

      {/* Group 1: Đại trà VI */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <FileCheck2 className="h-4 w-4 text-teal-700 dark:text-teal-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Đề Chính Thức Đại Trà — Tiếng Việt ({OFFICIAL_VI_EXAMS.length} bộ đề)
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {OFFICIAL_VI_EXAMS.map(renderExamCard)}
        </div>
      </section>

      {/* Group 2: OISP English */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-sky-700 dark:text-sky-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Đề Chính Thức OISP — English ({OFFICIAL_OISP_EXAMS.length} bộ đề)
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {OFFICIAL_OISP_EXAMS.map(renderExamCard)}
        </div>
      </section>

      {/* Group 3: Tinh lọc HK261–253 */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Đề Tinh Lọc &amp; Ôn Tập HK261–253 ({DISTILLED_EXAMS.length} bộ đề)
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {DISTILLED_EXAMS.map(renderExamCard)}
        </div>
      </section>

      {/* Luyện theo từng chương */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {bankScope === 'combined'
                ? `Luyện theo từng Chương — Đề thi + SBT (${CHAPTER_BANK_STATS.total} câu / 5 chương)`
                : `Luyện theo từng Chương — Chỉ SBT đã ra thi (${CHAPTER_BANK_STATS.sbtCount} bài / 5 chương)`}
            </h2>
            <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setBankScope('combined')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  bankScope === 'combined'
                    ? 'bg-white text-teal-900 shadow-xs dark:bg-slate-900 dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Layers className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                Tổng hợp Đề thi + SBT ({CHAPTER_BANK_STATS.total})
              </button>
              <button
                type="button"
                onClick={() => setBankScope('sbt-only')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  bankScope === 'sbt-only'
                    ? 'bg-white text-teal-900 shadow-xs dark:bg-slate-900 dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Flame className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                Chỉ SBT đã ra thi ({CHAPTER_BANK_STATS.sbtCount})
              </button>
            </div>
          </div>

          <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {bankScope === 'combined'
              ? `Đã hoàn thành ${combinedDoneCount}/${CHAPTER_BANK_STATS.total} câu`
              : `Đã tick ${sbtOnlyDoneCount}/${CHAPTER_BANK_STATS.sbtCount} bài SBT`}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(bankScope === 'combined' ? CHAPTER_BANK_EXAMS : sbtChapterExams).map((exam) => {
            const doneCount = exam.questions.filter((q) =>
              completedSet.has(q.sbtKey ?? q.id)
            ).length;
            const pct =
              exam.questions.length > 0
                ? Math.round((doneCount / exam.questions.length) * 100)
                : 0;

            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-emerald-600/40 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2.5 py-0.5 font-mono text-xs font-bold ${
                        bankScope === 'combined'
                          ? 'bg-teal-100 text-teal-900 dark:bg-teal-950/70 dark:text-teal-300'
                          : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300'
                      }`}
                    >
                      {exam.code}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-400">
                      {doneCount}/{exam.questions.length} ({pct}%)
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {exam.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{exam.subtitle}</p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all dark:bg-emerald-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSession({ exam, mode: 'exam' })}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Thi {exam.durationMinutes}p
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSession({ exam, mode: 'practice' })}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    Luyện tập
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ôn lại Câu làm sai & Câu đã lưu (Bookmark) + Luyện nhanh theo Chương từ Kho Đề */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <Filter className="h-4 w-4" />
          Ôn lại Câu làm sai, Câu đã lưu &amp; Kho đề theo Chương
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            disabled={wrongQuestions.length === 0}
            onClick={() =>
              startCustomSet('wrong-review', 'Ôn Tập Các Câu Làm Sai', wrongQuestions, 'practice')
            }
            className="flex flex-col items-start justify-between rounded-xl border border-rose-200 bg-rose-50/60 p-4 text-left transition hover:border-rose-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-900/50 dark:bg-rose-950/25"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400">
              <AlertCircle className="h-4 w-4" /> Ôn lại Câu làm sai
            </span>
            <div className="mt-2 font-mono text-2xl font-extrabold text-rose-800 dark:text-rose-300">
              {wrongQuestions.length} câu
            </div>
            <span className="mt-1 text-[11px] text-rose-700/85 dark:text-rose-400/85">
              {wrongQuestions.length > 0
                ? 'Tự xóa khi làm đúng lại →'
                : 'Chưa có câu làm sai'}
            </span>
          </button>

          <button
            type="button"
            disabled={bookmarkedQuestions.length === 0}
            onClick={() =>
              startCustomSet(
                'bookmarked-review',
                'Câu hỏi đã lưu (Bookmark)',
                bookmarkedQuestions,
                'practice'
              )
            }
            className="flex flex-col items-start justify-between rounded-xl border border-sky-200 bg-sky-50/60 p-4 text-left transition hover:border-sky-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-sky-900/50 dark:bg-sky-950/25"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400">
              <Bookmark className="h-4 w-4" /> Câu hỏi đã lưu (Bookmark)
            </span>
            <div className="mt-2 font-mono text-2xl font-extrabold text-sky-800 dark:text-sky-300">
              {bookmarkedQuestions.length} câu
            </div>
            <span className="mt-1 text-[11px] text-sky-700/85 dark:text-sky-400/85">
              {bookmarkedQuestions.length > 0 ? 'Xem & luyện lại →' : 'Chưa lưu câu nào'}
            </span>
          </button>

          {CHAPTERS.map((ch) => {
            const qs = ALL_QUESTIONS.filter((q) => q.chapter === ch);
            const chMeta = CHAPTER_META[ch];
            const topicMeta = TOPIC_META[chMeta.topic];
            return (
              <button
                key={ch}
                type="button"
                disabled={qs.length === 0}
                onClick={() =>
                  startCustomSet(`exam-ch-${ch}`, `Luyện đề Ch.${ch}: ${chMeta.shortTitle}`, qs, 'practice')
                }
                className="flex flex-col items-start justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-500/60 hover:bg-teal-50/30 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70"
              >
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${topicMeta.badgeClass}`}
                >
                  Ch.{ch} • {topicMeta.shortLabel}
                </span>
                <div className="mt-2 font-mono text-xl font-extrabold text-slate-900 dark:text-slate-100">
                  {qs.length} câu đề thi
                </div>
                <span className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Luyện chuyên đề →
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
