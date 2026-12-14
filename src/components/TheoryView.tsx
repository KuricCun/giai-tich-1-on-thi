import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  Filter,
  Flame,
  Globe,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import {
  ChapterNum,
  ExamAttempt,
  ExamSet,
  Question,
  TheoryQuestionItem,
  TheoryRepeatTier,
} from '../types';
import {
  THEORY_CHAPTER_EXAMS,
  THEORY_ITEMS,
  THEORY_STATS,
} from '../data/theoryBank';
import { CHAPTER_META, TOPIC_META } from '../data/constants';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import { THEORY_INLINE_ANSWERS_KEY } from '../hooks/useProgress';
import {
  BilingualOption,
  BilingualStem,
  BilingualTogglePill,
  isOptionTranslationMeaningful,
} from './BilingualText';
import { MathText } from './MathText';
import { ExamSession } from './ExamSession';

interface Props {
  bookmarkedIds: string[];
  wrongQuestionIds: string[];
  onToggleBookmark: (id: string) => void;
  onRecordAttempt: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
}

type ChapterFilter = 'all' | ChapterNum;
type TierFilter = 'all' | TheoryRepeatTier;
type LangFilter = 'all' | 'vi' | 'en';

const CHAPTERS: readonly ChapterNum[] = [1, 2, 3, 4, 5];
const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'] as const;
const THEORY_PAGE_SIZE = 15;

function getOptionLabel(idx: number): string {
  return OPTION_LABELS[idx] ?? String.fromCharCode(65 + idx);
}

const TIER_META: Record<TheoryRepeatTier, { label: string; badgeClass: string }> = {
  'very-high': {
    label: '🔥 Siêu hay lặp',
    badgeClass:
      'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800/80 dark:bg-rose-950/60 dark:text-rose-300',
  },
  high: {
    label: '⭐ Hay ra thi',
    badgeClass:
      'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300',
  },
  tested: {
    label: '✓ Đã ra thi',
    badgeClass:
      'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800/80 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
};

function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function resolveQuestionImageUrl(url: string): string {
  return url.includes('/')
    ? `${import.meta.env.BASE_URL}${url}`
    : `${import.meta.env.BASE_URL}sbt-figs/${url}`;
}

function loadSavedInlineAnswers(): Record<string, number> {
  try {
    const raw = localStorage.getItem(THEORY_INLINE_ANSWERS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const valid: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 4) {
        valid[k] = v;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

interface TheoryCardProps {
  item: TheoryQuestionItem;
  index: number;
  chosen: number | undefined;
  isBookmarked: boolean;
  showBilingual: boolean;
  onSelectAnswer: (itemId: string, optIdx: number) => void;
  onToggleBookmark: (questionId: string) => void;
}

const TheoryCard: React.FC<TheoryCardProps> = React.memo(
  ({ item, index, chosen, isBookmarked, showBilingual, onSelectAnswer, onToggleBookmark }) => {
    const q = item.question;
    const isAnswered = chosen !== undefined;
    const tierInfo = TIER_META[item.repeatTier];
    const topicMeta = TOPIC_META[item.topic];
    const translation = getQuestionTranslation(q.id);
    const hasBilingualOptions =
      showBilingual &&
      Boolean(translation) &&
      translation!.options.some((optText, i) =>
        isOptionTranslationMeaningful(q.options[i] ?? '', optText)
      );

    return (
      <article className="cv-card rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-600/35 dark:border-slate-800 dark:bg-slate-900">
        {/* Card Meta Header */}
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-teal-800 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-teal-600">
              #{index + 1}
            </span>
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${tierInfo.badgeClass}`}>
              {tierInfo.label}
            </span>
            <span className="rounded-md border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Ch. {item.chapter}
            </span>
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${topicMeta.badgeClass}`}>
              {topicMeta.shortLabel}
            </span>
            {item.language === 'en' && (
              <span className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                <Globe className="h-3 w-3" />
                OISP
              </span>
            )}
            {item.examRefs.map((ref) => (
              <span
                key={ref}
                className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
              >
                {ref}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(q.id)}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              isBookmarked
                ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
            title="Lưu câu hỏi để ôn lại"
          >
            <Bookmark className="h-3.5 w-3.5" />
            {isBookmarked ? 'Đã lưu' : 'Lưu'}
          </button>
        </div>

        {/* Question Text */}
        <div className="mt-3.5 text-sm leading-relaxed font-medium text-slate-900 sm:text-[15px] dark:text-slate-100">
          <BilingualStem text={q.text} translation={translation} showBilingual={showBilingual} />
        </div>

        {q.imageUrl && (
          <figure className="my-3.5 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700">
            <img
              src={resolveQuestionImageUrl(q.imageUrl)}
              alt={q.figureCaption || `Hình minh họa câu ${index + 1}`}
              className="max-h-64 w-auto rounded object-contain"
              loading="lazy"
            />
            {q.figureCaption && (
              <figcaption className="mt-1.5 text-xs font-medium text-slate-600">
                {q.figureCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Dynamic 4 or 5 Inline Option Buttons */}
        <div
          className={`mt-4 grid grid-cols-1 gap-2 ${
            hasBilingualOptions ? 'xl:grid-cols-2' : 'sm:grid-cols-2'
          }`}
        >
          {q.options.map((opt, optIdx) => {
            const isSelected = chosen === optIdx;
            const isCorrect = optIdx === q.correctIndex;

            let btnClass =
              'border-slate-200 bg-slate-50/50 text-slate-900 hover:border-teal-600/50 hover:bg-teal-50/40 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-100 dark:hover:border-teal-500/50';
            if (isAnswered) {
              if (isCorrect) {
                btnClass =
                  'border-emerald-500 bg-emerald-50/90 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100';
              } else if (isSelected && !isCorrect) {
                btnClass =
                  'border-rose-500 bg-rose-50/90 text-rose-950 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100';
              } else {
                btnClass =
                  'border-slate-200 bg-white text-slate-700 opacity-65 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => onSelectAnswer(item.id, optIdx)}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition ${btnClass}`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                    isAnswered && isCorrect
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : isAnswered && isSelected && !isCorrect
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'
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
                {isAnswered && isCorrect && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate KaTeX Explanation */}
        {isAnswered && (
          <div className="mt-3.5 rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 text-sm leading-relaxed text-slate-800 dark:border-teal-900/70 dark:bg-slate-800/75 dark:text-slate-200">
            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
              Giải thích nhanh (Đáp án {getOptionLabel(q.correctIndex)})
            </div>
            <MathText text={q.explanation} />
          </div>
        )}
      </article>
    );
  }
);

export const TheoryView: React.FC<Props> = ({
  bookmarkedIds,
  wrongQuestionIds,
  onToggleBookmark,
  onRecordAttempt,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>('all');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [langFilter, setLangFilter] = useState<LangFilter>('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [visibleCount, setVisibleCount] = useState(THEORY_PAGE_SIZE);
  const [inlineAnswers, setInlineAnswers] = useState<Record<string, number>>(
    loadSavedInlineAnswers
  );
  const { showBilingual, toggleBilingual } = useBilingual();

  const handleSelectInlineAnswer = useCallback((itemId: string, optIdx: number) => {
    setInlineAnswers((prev) => ({
      ...prev,
      [itemId]: optIdx,
    }));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(THEORY_INLINE_ANSWERS_KEY, JSON.stringify(inlineAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [inlineAnswers]);

  const [activeSession, setActiveSession] = useState<{
    exam: ExamSet;
    mode: 'exam' | 'practice';
  } | null>(null);

  const filterSectionRef = useRef<HTMLDivElement | null>(null);

  const wrongSet = useMemo(() => new Set(wrongQuestionIds), [wrongQuestionIds]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const wrongTheoryItems = useMemo(
    () => THEORY_ITEMS.filter((it) => wrongSet.has(it.question.id) || wrongSet.has(it.id)),
    [wrongSet]
  );

  const filteredItems = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return THEORY_ITEMS.filter((item) => {
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      if (tierFilter !== 'all' && item.repeatTier !== tierFilter) return false;
      if (langFilter !== 'all' && item.language !== langFilter) return false;
      if (!q) return true;
      return (
        item.question.text.toLowerCase().includes(q) ||
        item.question.explanation.toLowerCase().includes(q) ||
        item.question.options.some((opt) => opt.toLowerCase().includes(q)) ||
        item.sourceLabel.toLowerCase().includes(q) ||
        item.examRefs.some((ref) => ref.toLowerCase().includes(q)) ||
        `ch.${item.chapter}`.includes(q) ||
        `chương ${item.chapter}`.includes(q)
      );
    });
  }, [chapterFilter, tierFilter, langFilter, deferredQuery]);

  useEffect(() => {
    setVisibleCount(THEORY_PAGE_SIZE);
  }, [chapterFilter, tierFilter, langFilter, deferredQuery]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const sessionTally = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const item of THEORY_ITEMS) {
      const chosen = inlineAnswers[item.id];
      if (chosen === undefined) continue;
      if (chosen === item.question.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }
    return { correct, wrong, total: correct + wrong };
  }, [inlineAnswers]);

  const launchCustomSession = (
    id: string,
    title: string,
    questions: Question[],
    mode: 'exam' | 'practice',
    options?: { code?: string; durationMinutes?: number; subtitle?: string }
  ) => {
    if (questions.length === 0) return;
    setActiveSession({
      mode,
      exam: {
        id,
        code: options?.code ?? 'LÝ THUYẾT',
        title,
        subtitle: options?.subtitle ?? `${questions.length} câu hỏi lý thuyết Giải tích 1`,
        durationMinutes:
          options?.durationMinutes ?? Math.max(10, Math.ceil(questions.length * 0.55)),
        language: langFilter === 'en' ? 'en' : 'vi',
        category: 'distilled',
        sourceNote: 'Ngân hàng Lý thuyết MT1003 trích từ đề thi HCMUT & Giáo trình',
        questions,
      },
    });
  };

  const handleStartHot20 = () => {
    const hotPool = THEORY_ITEMS.filter(
      (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
    );
    const pool = hotPool.length > 0 ? hotPool : THEORY_ITEMS;
    const picked = fisherYatesShuffle(pool)
      .slice(0, 20)
      .map((it) => it.question);
    launchCustomSession(
      `theory-hot20-${Date.now()}`,
      'Cày nhanh 20 câu Lý thuyết Hay Lặp Nhất',
      picked,
      'practice',
      {
        code: 'LT HOT-20',
        durationMinutes: 15,
        subtitle: '20 câu lý thuyết siêu hay lặp & hay ra thi (Ch. 1–5)',
      }
    );
  };

  const handleStartSpeed30 = () => {
    const picked = fisherYatesShuffle(THEORY_ITEMS)
      .slice(0, 30)
      .map((it) => it.question);
    launchCustomSession(
      `theory-speed30-${Date.now()}`,
      'Thi tốc độ 30 câu Lý thuyết (15 phút)',
      picked,
      'exam',
      {
        code: 'SPEED-30',
        durationMinutes: 15,
        subtitle: '30 câu lý thuyết ngẫu nhiên • 30 giây/câu (Ch. 1–5)',
      }
    );
  };

  const handleStartWrongTheory = () => {
    if (wrongTheoryItems.length === 0) return;
    launchCustomSession(
      `theory-wrong-${Date.now()}`,
      'Ôn câu Lý thuyết làm sai',
      wrongTheoryItems.map((it) => it.question),
      'practice',
      {
        code: 'ÔN CÂU SAI',
        durationMinutes: Math.max(10, Math.ceil(wrongTheoryItems.length * 0.6)),
        subtitle: `${wrongTheoryItems.length} câu lý thuyết từng trả lời sai`,
      }
    );
  };

  const handleFilterChapter = (ch: ChapterNum) => {
    setChapterFilter(ch);
    filterSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (activeSession) {
    return (
      <ExamSession
        exam={activeSession.exam}
        mode={activeSession.mode}
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={onToggleBookmark}
        onFinish={onRecordAttempt}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Banner with Subtle Coordinate-Grid + Curve SVG Accent */}
      <section className="relative overflow-hidden rounded-2xl border border-teal-800/25 bg-gradient-to-br from-[#062428] via-[#0c3f45] to-[#0f5b61] p-5 text-teal-50 shadow-sm sm:p-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 240"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="theory-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#5eead4"
                strokeWidth="0.6"
                strokeOpacity="0.4"
              />
            </pattern>
          </defs>
          <rect width="800" height="240" fill="url(#theory-grid)" />
          <path
            d="M 0 185 Q 200 40 400 130 T 800 50"
            fill="none"
            stroke="#5eead4"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-950/60 px-3 py-1 text-xs font-semibold tracking-wide text-teal-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              ÔN TẬP LÝ THUYẾT CHỦ ĐỘNG • CHƯƠNG 1 – 5
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Ngân hàng {THEORY_STATS.total} câu Lý thuyết &amp; Nhận diện nhanh MT1003
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-teal-100/90">
              Luyện phản xạ định lý Taylor, tiệm cận, FTC, hội tụ tích phân suy rộng, tổng Riemann,
              MVT &amp; nghiệm phương trình vi phân đã đối chiếu qua đề thi HCMUT.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-md border border-rose-300/40 bg-rose-950/55 px-2.5 py-1 font-semibold text-rose-200">
                🔥 Siêu hay lặp: {THEORY_STATS.veryHighCount} câu
              </span>
              <span className="rounded-md border border-amber-300/40 bg-amber-950/55 px-2.5 py-1 font-semibold text-amber-200">
                ⭐ Hay ra thi: {THEORY_STATS.highCount} câu
              </span>
              <span className="rounded-md border border-emerald-300/40 bg-emerald-950/55 px-2.5 py-1 font-semibold text-emerald-200">
                ✓ Đã ra thi: {THEORY_STATS.testedCount} câu
              </span>
            </div>
          </div>

          {/* 3 Quick-Drill Header Actions */}
          <div className="flex shrink-0 flex-col gap-2 sm:min-w-[285px]">
            <button
              type="button"
              onClick={handleStartHot20}
              disabled={THEORY_ITEMS.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-300 disabled:opacity-50"
            >
              <Flame className="h-4 w-4" />
              Cày nhanh 20 câu Hay Lặp Nhất
            </button>
            <button
              type="button"
              onClick={handleStartSpeed30}
              disabled={THEORY_ITEMS.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-teal-200/40 bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/25 disabled:opacity-50"
            >
              <Timer className="h-4 w-4 text-amber-300" />
              Thi tốc độ 30 câu (15 phút)
            </button>
            <button
              type="button"
              disabled={wrongTheoryItems.length === 0}
              onClick={handleStartWrongTheory}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-300/40 bg-rose-950/55 px-4 py-2 text-xs font-bold text-rose-100 transition hover:bg-rose-900/60 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <AlertCircle className="h-4 w-4 text-rose-300" />
              Ôn câu lý thuyết làm sai ({wrongTheoryItems.length})
            </button>
          </div>
        </div>
      </section>

      {/* 5 Chapter Cards (Ch. 1–5) */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Luyện lý thuyết theo từng Chương (Ch. 1–5)
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {CHAPTERS.map((ch) => {
            const stat = THEORY_STATS.byChapter.find((c) => c.chapter === ch) ?? {
              chapter: ch,
              total: 0,
              hotCount: 0,
            };
            const chapterExam =
              THEORY_CHAPTER_EXAMS.find((e) => e.id === `theory-ch${ch}`) ??
              THEORY_CHAPTER_EXAMS.find((e) => e.questions.some((q) => q.chapter === ch));
            const isSelected = chapterFilter === ch;
            const chMeta = CHAPTER_META[ch];
            const topicMeta = TOPIC_META[chMeta.topic];

            return (
              <div
                key={ch}
                className={`flex flex-col justify-between rounded-xl border bg-white p-4 transition dark:bg-slate-900 ${
                  isSelected
                    ? 'border-teal-600 ring-1 ring-teal-600/40 dark:border-teal-500 dark:ring-teal-500/40'
                    : 'border-slate-200 hover:border-teal-600/40 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${topicMeta.badgeClass}`}
                    >
                      Ch. {ch}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-rose-700 dark:text-rose-400">
                      🔥 {stat.hotCount} hay lặp
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">
                    {chMeta.shortTitle}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {stat.total} câu lý thuyết
                  </p>
                </div>

                <div className="mt-3.5 flex gap-2">
                  <button
                    type="button"
                    disabled={!chapterExam || chapterExam.questions.length === 0}
                    onClick={() => {
                      if (!chapterExam) return;
                      setActiveSession({ exam: chapterExam, mode: 'practice' });
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-teal-600 disabled:opacity-50 dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    <Play className="h-3 w-3" />
                    Luyện ngay
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFilterChapter(ch)}
                    className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? 'border-teal-700 bg-teal-50 text-teal-900 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Filter className="h-3 w-3" />
                    Lọc
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Bar + Active-Drill Session Tally */}
      <section
        ref={filterSectionRef}
        className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm khái niệm: Maclaurin, FTC, Riemann, MVT, TPSR, PTVP..."
              aria-label="Tìm câu hỏi lý thuyết"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-2 pr-3 pl-9 text-sm text-slate-900 outline-none focus:border-teal-600 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-teal-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Đã chọn trực tiếp:</span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                ✓ {sessionTally.correct} đúng
              </span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="font-mono font-bold text-rose-700 dark:text-rose-400">
                ✕ {sessionTally.wrong} sai
              </span>
            </div>

            <button
              type="button"
              disabled={filteredItems.length === 0}
              onClick={() =>
                launchCustomSession(
                  `theory-filtered-${Date.now()}`,
                  'Luyện bộ Lý thuyết đang lọc',
                  filteredItems.map((it) => it.question),
                  'practice',
                  { code: 'BỘ LỌC' }
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              Luyện bộ đang lọc ({filteredItems.length} câu)
            </button>

            <button
              type="button"
              disabled={sessionTally.total === 0}
              onClick={() => setInlineAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại đáp án đã chọn
            </button>
          </div>
        </div>

        {/* Filter Pills Rows */}
        <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Chương:
            </span>
            <button
              type="button"
              onClick={() => setChapterFilter('all')}
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                chapterFilter === 'all'
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              Tất cả ({THEORY_ITEMS.length})
            </button>
            {CHAPTERS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChapterFilter(ch)}
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                  chapterFilter === ch
                    ? 'border-teal-700 bg-teal-100 text-teal-950 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                Ch. {ch}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Tần suất:
              </span>
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'very-high', label: '🔥 Siêu hay lặp' },
                  { id: 'high', label: '⭐ Hay ra thi' },
                  { id: 'tested', label: '✓ Đã ra thi' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTierFilter(opt.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    tierFilter === opt.id
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Ngôn ngữ:
              </span>
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'vi', label: 'Tiếng Việt' },
                  { id: 'en', label: 'Tiếng Anh OISP' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLangFilter(opt.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    langFilter === opt.id
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <BilingualTogglePill
                showBilingual={showBilingual}
                onToggle={toggleBilingual}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Active-Drill Inline Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Đang hiển thị{' '}
            <strong className="text-slate-800 dark:text-slate-200">{filteredItems.length}</strong> /{' '}
            {THEORY_ITEMS.length} câu lý thuyết — bấm chọn đáp án trực tiếp để kiểm tra ngay
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white py-12 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            Không tìm thấy câu hỏi lý thuyết nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="space-y-4">
            {visibleItems.map((item, idx) => (
              <TheoryCard
                key={item.id}
                item={item}
                index={idx}
                chosen={inlineAnswers[item.id]}
                isBookmarked={bookmarkedSet.has(item.question.id)}
                showBilingual={showBilingual}
                onSelectAnswer={handleSelectInlineAnswer}
                onToggleBookmark={onToggleBookmark}
              />
            ))}

            {visibleCount < filteredItems.length && (
              <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  Đang hiển thị{' '}
                  <strong className="text-slate-900 dark:text-slate-100">
                    {visibleItems.length}
                  </strong>{' '}
                  / {filteredItems.length} câu
                </span>
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + THEORY_PAGE_SIZE)}
                  className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                >
                  Xem thêm {Math.min(THEORY_PAGE_SIZE, filteredItems.length - visibleCount)} câu
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredItems.length)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  Hiện tất cả ({filteredItems.length})
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
