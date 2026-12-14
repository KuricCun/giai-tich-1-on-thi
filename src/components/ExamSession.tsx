import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  Clock,
  Flag,
  Bookmark,
  CheckCircle2,
  XCircle,
  Send,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { ExamAttempt, ExamSet, Question, TopicId } from '../types';
import { TOPIC_META } from '../data/constants';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import { BilingualOption, BilingualStem, BilingualTogglePill } from './BilingualText';
import { MathText } from './MathText';

interface Props {
  exam: ExamSet;
  mode: 'exam' | 'practice';
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onFinish: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
  onQuestionAnsweredCorrectly?: (question: Question) => void;
  onExit: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'] as const;
const ALL_TOPICS: TopicId[] = ['limits', 'derivatives', 'integrals', 'applications', 'ode'];

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface ExamTimerProps {
  mode: 'exam' | 'practice';
  durationMinutes: number;
  submitted: boolean;
  resetKey: number;
  elapsedRef: React.MutableRefObject<number>;
  onTimeout: () => void;
}

const ExamTimer: React.FC<ExamTimerProps> = React.memo(
  ({ mode, durationMinutes, submitted, resetKey, elapsedRef, onTimeout }) => {
    const [secondsLeft, setSecondsLeft] = useState(durationMinutes * 60);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const onTimeoutRef = useRef(onTimeout);
    onTimeoutRef.current = onTimeout;

    useEffect(() => {
      setSecondsLeft(durationMinutes * 60);
      setElapsedSeconds(0);
      elapsedRef.current = 0;
    }, [durationMinutes, resetKey, elapsedRef]);

    useEffect(() => {
      if (submitted) return;
      const timer = window.setInterval(() => {
        elapsedRef.current += 1;
        setElapsedSeconds(elapsedRef.current);
        if (mode === 'exam') {
          setSecondsLeft((s) => {
            if (s <= 1) {
              window.clearInterval(timer);
              onTimeoutRef.current();
              return 0;
            }
            return s - 1;
          });
        }
      }, 1000);
      return () => window.clearInterval(timer);
    }, [submitted, mode, resetKey, elapsedRef]);

    return (
      <div
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-bold ${
          mode === 'exam' && secondsLeft < 300
            ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
            : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
        }`}
      >
        <Clock className="h-4 w-4" />
        {mode === 'exam' ? formatTime(secondsLeft) : formatTime(elapsedSeconds)}
      </div>
    );
  }
);

function resolveQuestionImageUrl(url: string): string {
  return url.includes('/')
    ? `${import.meta.env.BASE_URL}${url}`
    : `${import.meta.env.BASE_URL}sbt-figs/${url}`;
}

export const ExamSession: React.FC<Props> = ({
  exam,
  mode,
  bookmarkedIds,
  onToggleBookmark,
  onFinish,
  onQuestionAnsweredCorrectly,
  onExit,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [finalElapsedSeconds, setFinalElapsedSeconds] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [zoomImg, setZoomImg] = useState(false);
  const elapsedRef = useRef(0);

  const handleSubmit = useCallback(() => {
    if (submitted) return;
    const finalElapsed = elapsedRef.current;
    setFinalElapsedSeconds(finalElapsed);
    setSubmitted(true);

    const byTopic: Record<TopicId, { correct: number; total: number }> = {
      limits: { correct: 0, total: 0 },
      derivatives: { correct: 0, total: 0 },
      integrals: { correct: 0, total: 0 },
      applications: { correct: 0, total: 0 },
      ode: { correct: 0, total: 0 },
    };

    const wrongIds: string[] = [];
    const correctIds: string[] = [];
    let correctCount = 0;

    exam.questions.forEach((q) => {
      byTopic[q.topic].total += 1;
      const chosen = answers[q.id];
      if (chosen === q.correctIndex) {
        correctCount += 1;
        byTopic[q.topic].correct += 1;
        correctIds.push(q.id);
      } else {
        wrongIds.push(q.id);
      }
    });

    const totalCount = exam.questions.length;
    const score10 = totalCount > 0 ? (correctCount / totalCount) * 10 : 0;

    const attempt: ExamAttempt = {
      id: `${exam.id}-${Date.now()}`,
      examId: exam.id,
      examTitle: exam.title,
      dateIso: new Date().toISOString(),
      score10,
      correctCount,
      totalCount,
      durationSeconds: finalElapsed,
      byTopic,
    };

    onFinish(attempt, wrongIds, correctIds);
  }, [submitted, exam, answers, onFinish]);

  useEffect(() => {
    setZoomImg(false);
  }, [currentIdx]);

  const currentQ = exam.questions[currentIdx];
  const { showBilingual, toggleBilingual } = useBilingual();

  if (!currentQ) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Bộ đề này hiện chưa có câu hỏi nào.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại
        </button>
      </div>
    );
  }

  const translation = getQuestionTranslation(currentQ.id);
  const answeredCount = Object.keys(answers).length;
  const chosenForCurrent = answers[currentQ.id];
  const showFeedback = submitted || (mode === 'practice' && chosenForCurrent !== undefined);

  const correctTotal = exam.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const score10 =
    exam.questions.length > 0
      ? ((correctTotal / exam.questions.length) * 10).toFixed(2)
      : '0.00';

  const getOptionLabel = (idx: number) =>
    OPTION_LABELS[idx] ?? String.fromCharCode(65 + idx);

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Thoát
          </button>
          <div>
            <h1 className="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
              {exam.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mode === 'exam' ? 'Chế độ Thi Thật' : 'Chế độ Luyện Tập (hiện lời giải ngay)'} • Đã
              chọn {answeredCount}/{exam.questions.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ExamTimer
            mode={mode}
            durationMinutes={exam.durationMinutes}
            submitted={submitted}
            resetKey={resetKey}
            elapsedRef={elapsedRef}
            onTimeout={handleSubmit}
          />

          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <Send className="h-3.5 w-3.5" />
              Nộp bài
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setFlagged({});
                setSubmitted(false);
                setFinalElapsedSeconds(0);
                setResetKey((k) => k + 1);
                setCurrentIdx(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-teal-700 px-3.5 py-1.5 text-xs font-bold text-teal-800 transition hover:bg-teal-50 dark:border-teal-500 dark:text-teal-300 dark:hover:bg-teal-950/50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          )}
        </div>
      </div>

      {/* Summary Banner after Submit */}
      {submitted && (
        <div className="rounded-xl border border-teal-300 bg-teal-50/80 p-5 dark:border-teal-800/70 dark:bg-teal-950/35">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                Kết quả bài làm
              </div>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-mono text-3xl font-extrabold text-slate-900 dark:text-white">
                  {score10} / 10
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Đúng {correctTotal}/{exam.questions.length} câu ({formatTime(finalElapsedSeconds)})
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {ALL_TOPICS.map((t) => {
                const qs = exam.questions.filter((q) => q.topic === t);
                if (qs.length === 0) return null;
                const ok = qs.filter((q) => answers[q.id] === q.correctIndex).length;
                return (
                  <div
                    key={t}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    <span className="font-semibold text-slate-600 dark:text-slate-400">
                      {TOPIC_META[t].shortLabel}:{' '}
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {ok}/{qs.length}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Split: Question Area + OMR Answer Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Question Card */}
        <div className="space-y-4 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-teal-800 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-teal-600">
                  Câu {currentIdx + 1} / {exam.questions.length}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                    TOPIC_META[currentQ.topic].badgeClass
                  }`}
                >
                  {TOPIC_META[currentQ.topic].shortLabel}
                </span>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  Ch.{currentQ.chapter}
                </span>
                {currentQ.examSource && (
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300">
                    {currentQ.examSource}
                  </span>
                )}
                {currentQ.patternTag && (
                  <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-900 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-300">
                    {currentQ.patternTag}
                  </span>
                )}
                {currentQ.lo && (
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {currentQ.lo}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <BilingualTogglePill
                  showBilingual={showBilingual}
                  onToggle={toggleBilingual}
                  compact
                />
                <button
                  type="button"
                  onClick={() =>
                    setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                  }
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    flagged[currentQ.id]
                      ? 'border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                  title="Đánh dấu phân vân"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Phân vân
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(currentQ.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    bookmarkedIds.includes(currentQ.id)
                      ? 'border-sky-400 bg-sky-100 text-sky-950 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                  title="Lưu câu hỏi hay"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  Lưu
                </button>
              </div>
            </div>

            {/* Question Text */}
            <div className="mt-4 text-base leading-relaxed text-slate-900 dark:text-slate-100">
              <BilingualStem
                text={currentQ.text}
                translation={translation}
                showBilingual={showBilingual}
              />
            </div>

            {/* Cropped PDF Figure */}
            {currentQ.imageUrl && (
              <figure className="relative my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setZoomImg((z) => !z)}
                  className="absolute top-2 right-2 rounded-md border border-slate-200 bg-slate-50 p-1 text-slate-600 hover:bg-slate-100"
                  title={zoomImg ? 'Thu nhỏ hình' : 'Phóng to hình'}
                >
                  {zoomImg ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>
                <img
                  src={resolveQuestionImageUrl(currentQ.imageUrl)}
                  alt={currentQ.figureCaption || `Hình minh họa câu ${currentQ.number}`}
                  className={`w-auto rounded object-contain transition-all ${
                    zoomImg ? 'max-h-[460px]' : 'max-h-72'
                  }`}
                  loading="lazy"
                />
                {currentQ.figureCaption && (
                  <figcaption className="mt-1.5 text-xs font-medium text-slate-600">
                    {currentQ.figureCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Dynamic Options (4 or 5: A–E) */}
            <div className="mt-5 space-y-2.5">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = chosenForCurrent === optIdx;
                const isCorrect = optIdx === currentQ.correctIndex;

                let stateClass =
                  'border-slate-200 bg-white text-slate-900 hover:border-teal-600/60 hover:bg-teal-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400/60 dark:hover:bg-teal-950/30';
                if (showFeedback) {
                  if (isCorrect) {
                    stateClass =
                      'border-emerald-500 bg-emerald-50/85 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-100';
                  } else if (isSelected && !isCorrect) {
                    stateClass =
                      'border-rose-500 bg-rose-50/85 text-rose-950 dark:border-rose-600 dark:bg-rose-950/45 dark:text-rose-100';
                  } else {
                    stateClass =
                      'border-slate-200 bg-white text-slate-700 opacity-65 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                  }
                } else if (isSelected) {
                  stateClass =
                    'border-teal-700 bg-teal-50 text-slate-900 ring-1 ring-teal-700 dark:border-teal-500 dark:bg-teal-950/50 dark:text-slate-100 dark:ring-teal-500';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQ.id]: optIdx,
                      }));
                      if (mode === 'practice' && optIdx === currentQ.correctIndex) {
                        onQuestionAnsweredCorrectly?.(currentQ);
                      }
                    }}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${stateClass}`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                        showFeedback && isCorrect
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : showFeedback && isSelected && !isCorrect
                            ? 'border-rose-600 bg-rose-600 text-white'
                            : isSelected
                              ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {getOptionLabel(optIdx)}
                    </span>
                    <span className="flex-1 leading-relaxed">
                      <BilingualOption
                        text={opt}
                        translatedText={translation?.options[optIdx]}
                        transLang={translation?.lang}
                        showBilingual={showBilingual}
                      />
                    </span>
                    {showFeedback && isCorrect && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showFeedback && (
              <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50/50 p-4 text-sm leading-relaxed text-slate-800 dark:border-teal-900/70 dark:bg-slate-800/75 dark:text-slate-200">
                <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                  Lời giải chi tiết (Đáp án {getOptionLabel(currentQ.correctIndex)})
                </div>
                <MathText text={currentQ.explanation} />
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" />
                Câu trước
              </button>
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(exam.questions.length - 1, i + 1))}
                disabled={currentIdx === exam.questions.length - 1}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 disabled:opacity-40 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                Câu tiếp theo
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* OMR Phiếu Trả Lời Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Phiếu trả lời ({answeredCount}/{exam.questions.length})
              </h2>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Bấm số để nhảy câu
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
              {exam.questions.map((q, idx) => {
                const chosen = answers[q.id];
                const isCurrent = idx === currentIdx;
                const isFlagged = flagged[q.id];
                const reveal = submitted || (mode === 'practice' && chosen !== undefined);

                let btnStyle =
                  'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-teal-400';

                if (reveal) {
                  if (chosen === q.correctIndex) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300';
                  } else if (chosen !== undefined) {
                    btnStyle =
                      'border-rose-500 bg-rose-100 text-rose-900 dark:border-rose-700 dark:bg-rose-950/70 dark:text-rose-300';
                  }
                } else if (chosen !== undefined) {
                  btnStyle =
                    'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600 dark:text-white';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${btnStyle} ${
                      isCurrent
                        ? 'ring-2 ring-sky-500 ring-offset-1 dark:ring-sky-400 dark:ring-offset-slate-900'
                        : ''
                    }`}
                  >
                    {idx + 1}
                    {isFlagged && (
                      <span
                        className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-slate-900"
                        title="Đã gắn cờ phân vân"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-teal-700 dark:bg-teal-500" /> Đã chọn
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" /> Đúng
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-rose-500" /> Sai
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Phân vân
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
