import React, { useMemo } from 'react';
import {
  BookCheck,
  ClipboardCheck,
  AlertCircle,
  Trophy,
  Calendar,
  ArrowRight,
  Flame,
  RotateCcw,
  Languages,
  ListChecks,
  Compass,
  Layers,
} from 'lucide-react';
import { ChapterNum, NavTab, TopicId, UserProgress } from '../types';
import { CHAPTER_META, TOPIC_META } from '../data/constants';
import { ALL_EXAMS, ALL_QUESTIONS } from '../data/exams';
import { THEORY_ITEMS, THEORY_STATS } from '../data/theoryBank';
import { TOTAL_SBT_PROBLEMS } from '../data/sbtChecklist';
import { SBT_EXAM_TESTED_KEYS } from '../data/sbtExamMatches';
import { CHAPTER_BANK_ITEMS, CHAPTER_BANK_STATS } from '../data/chapterExamBank';
import { THEORY_INLINE_ANSWERS_KEY } from '../hooks/useProgress';

interface Props {
  progress: UserProgress;
  onNavigate: (tab: NavTab) => void;
  onOpenChaptersBank: () => void;
  onStartWrongReview: () => void;
  onUpdateExamDate: (iso: string) => void;
  onResetProgress: () => void;
}

const TOPICS: TopicId[] = ['limits', 'derivatives', 'integrals', 'applications', 'ode'];

interface ProgressRingProps {
  pct: number;
  strokeClass: string;
  label: string;
  valueText: string;
  subText: string;
  onClick: () => void;
}

const ProgressRingCard: React.FC<ProgressRingProps> = ({
  pct,
  strokeClass,
  label,
  valueText,
  subText,
  onClick,
}) => {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-500/70 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/60"
    >
      <div className="relative flex h-18 w-18 shrink-0 items-center justify-center">
        <svg className="h-18 w-18 -rotate-90" viewBox="0 0 72 72" aria-hidden="true">
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            strokeWidth="6"
            className="stroke-slate-200 dark:stroke-slate-800"
          />
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${strokeClass} transition-all duration-500`}
          />
        </svg>
        <span className="absolute font-mono text-xs font-extrabold text-slate-900 dark:text-slate-100">
          {clamped}%
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs font-bold text-slate-700 dark:text-slate-300">
            {label}
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
        </div>
        <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-slate-100">
          {valueText}
        </div>
        <div className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
          {subText}
        </div>
      </div>
    </button>
  );
};

export const DashboardView: React.FC<Props> = ({
  progress,
  onNavigate,
  onOpenChaptersBank,
  onStartWrongReview,
  onUpdateExamDate,
  onResetProgress,
}) => {
  const daysLeft = Math.max(
    0,
    Math.ceil((new Date(progress.examDateIso).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  );

  const avgScore =
    progress.examAttempts.length > 0
      ? (
          progress.examAttempts.reduce((sum, a) => sum + a.score10, 0) /
          progress.examAttempts.length
        ).toFixed(2)
      : '—';

  const completedSet = useMemo(
    () => new Set(progress.completedSbtIds),
    [progress.completedSbtIds]
  );

  const sbtDoneCount = progress.completedSbtIds.filter((k) =>
    SBT_EXAM_TESTED_KEYS.has(k)
  ).length;
  const sbtPct =
    TOTAL_SBT_PROBLEMS > 0
      ? Math.min(100, Math.round((sbtDoneCount / TOTAL_SBT_PROBLEMS) * 100))
      : 0;

  const bankDoneCount = CHAPTER_BANK_ITEMS.filter((it) =>
    completedSet.has(it.source === 'sbt' ? (it.question.sbtKey ?? it.id) : it.id)
  ).length;
  const bankPct =
    CHAPTER_BANK_STATS.total > 0
      ? Math.min(100, Math.round((bankDoneCount / CHAPTER_BANK_STATS.total) * 100))
      : 0;

  const theoryDoneCount = useMemo(() => {
    try {
      const raw = localStorage.getItem(THEORY_INLINE_ANSWERS_KEY);
      if (!raw) return 0;
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return 0;
      const validIds = new Set(THEORY_ITEMS.map((it) => it.id));
      return Object.entries(parsed).filter(
        ([k, v]) => validIds.has(k) && typeof v === 'number' && v >= 0 && v <= 4
      ).length;
    } catch {
      return 0;
    }
  }, []);

  const theoryPct =
    THEORY_STATS.total > 0
      ? Math.min(100, Math.round((theoryDoneCount / THEORY_STATS.total) * 100))
      : 0;

  const chapterMasteryStats = TOPICS.map((topic) => {
    const meta = TOPIC_META[topic];
    const ch: ChapterNum = meta.chapter;
    const chMeta = CHAPTER_META[ch];

    let correct = 0;
    let totalAttempted = 0;
    progress.examAttempts.forEach((a) => {
      correct += a.byTopic[topic]?.correct ?? 0;
      totalAttempted += a.byTopic[topic]?.total ?? 0;
    });
    const accuracy = totalAttempted > 0 ? Math.round((correct / totalAttempted) * 100) : null;

    const bankItems = CHAPTER_BANK_ITEMS.filter((it) => it.chapter === ch);
    const bankDone = bankItems.filter((it) =>
      completedSet.has(it.source === 'sbt' ? (it.question.sbtKey ?? it.id) : it.id)
    ).length;
    const masteryPct =
      bankItems.length > 0 ? Math.round((bankDone / bankItems.length) * 100) : 0;

    return {
      topic,
      ch,
      meta,
      chMeta,
      accuracy,
      totalAttempted,
      bankDone,
      bankTotal: bankItems.length,
      masteryPct,
    };
  });

  return (
    <div className="space-y-6">
      {/* Hero Banner with Subtle Coordinate-Grid + Curve SVG Accent */}
      <section className="relative overflow-hidden rounded-2xl border border-teal-800/30 bg-gradient-to-br from-[#062428] via-[#0c3f45] to-[#0f5b61] p-6 text-teal-50 shadow-sm sm:p-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 320"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="dash-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#5eead4"
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
            </pattern>
            <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="800" height="320" fill="url(#dash-grid)" />
          <path
            d="M 0 245 Q 150 90 310 185 T 620 120 T 800 85 L 800 320 L 0 320 Z"
            fill="url(#area-fill)"
          />
          <path
            d="M 0 245 Q 150 90 310 185 T 620 120 T 800 85"
            fill="none"
            stroke="#5eead4"
            strokeWidth="2.2"
          />
          <line x1="180" y1="60" x2="540" y2="215" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="5 5" />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-950/60 px-3 py-1 text-xs font-semibold tracking-wide text-teal-200">
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              HCMUT • ÔN THI CUỐI KỲ GIẢI TÍCH 1 (MT1003)
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Hệ thống Ôn tập &amp; Luyện Đề Giải Tích 1
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-teal-100/90 sm:text-base">
              Tổng hợp <strong>{ALL_QUESTIONS.length} câu hỏi chuẩn đề thi thật</strong> từ{' '}
              <strong>{ALL_EXAMS.length} bộ đề</strong> (Đại trà VI, OISP English &amp; Tinh lọc
              HK261–253), <strong>{TOTAL_SBT_PROBLEMS} bài Giáo trình đã ra thi</strong> cùng{' '}
              <strong>{THEORY_STATS.total} câu Lý thuyết</strong> kèm lời giải KaTeX &amp; song ngữ
              VI↔EN.
            </p>

            {/* Direct Shortcuts */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-xs transition hover:bg-amber-300"
              >
                <ClipboardCheck className="h-4 w-4" />
                Phòng Thi Thử
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenChaptersBank}
                className="inline-flex items-center gap-2 rounded-lg border border-teal-300/50 bg-teal-500/20 px-4 py-2.5 text-sm font-semibold text-teal-50 transition hover:bg-teal-500/30"
              >
                <Layers className="h-4 w-4 text-teal-200" />
                Ôn Câu Đã Ra Thi ({CHAPTER_BANK_STATS.total})
              </button>
              <button
                type="button"
                onClick={() => onNavigate('theory')}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-300/40 bg-sky-500/20 px-4 py-2.5 text-sm font-semibold text-sky-50 transition hover:bg-sky-500/30"
              >
                <BookCheck className="h-4 w-4 text-sky-200" />
                Ôn Lý Thuyết ({THEORY_STATS.total})
              </button>
              <button
                type="button"
                onClick={() => onNavigate('oisp')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Languages className="h-4 w-4" />
                Dịch đề OISP
              </button>
              {progress.wrongQuestionIds.length > 0 && (
                <button
                  type="button"
                  onClick={onStartWrongReview}
                  className="inline-flex items-center gap-2 rounded-lg border border-rose-300/60 bg-rose-500/25 px-4 py-2.5 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/35"
                >
                  <AlertCircle className="h-4 w-4 text-rose-200" />
                  Ôn câu sai ({progress.wrongQuestionIds.length})
                </button>
              )}
            </div>
          </div>

          {/* Countdown Box */}
          <div className="flex shrink-0 flex-col justify-between rounded-xl border border-teal-200/25 bg-slate-950/45 p-4 backdrop-blur-xs sm:min-w-[225px]">
            <div className="flex items-center gap-1.5 text-xs font-medium text-teal-200">
              <Calendar className="h-3.5 w-3.5" />
              Đếm ngược ngày thi MT1003
            </div>
            <div className="my-2 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-extrabold text-amber-300">{daysLeft}</span>
              <span className="text-sm text-teal-100">ngày nữa</span>
            </div>
            <label className="mt-1 block text-[11px] text-teal-200/85">
              Ngày thi của bạn:
              <input
                type="date"
                value={progress.examDateIso}
                onChange={(e) => onUpdateExamDate(e.target.value)}
                className="mt-1 block w-full rounded-md border border-teal-300/30 bg-slate-900/80 px-2.5 py-1 text-xs text-white outline-none focus:border-teal-300"
              />
            </label>
          </div>
        </div>
      </section>

      {/* 4 KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Số đề đã làm</span>
            <ClipboardCheck className="h-4 w-4 text-teal-700 dark:text-teal-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {progress.examAttempts.length}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Kho {ALL_EXAMS.length} đề • {ALL_QUESTIONS.length} câu chính thức
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Điểm trung bình (thang 10)</span>
            <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {avgScore}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Mục tiêu 7.0+ (16/22) • Điểm A ≥ 8.5 (19/22)
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Câu sai cần ôn lại</span>
            <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-extrabold text-rose-700 dark:text-rose-400">
              {progress.wrongQuestionIds.length}
            </span>
            {progress.wrongQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={onStartWrongReview}
                className="text-xs font-bold text-teal-700 underline underline-offset-2 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
              >
                Ôn ngay →
              </button>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tự động xóa khi bạn làm đúng lại
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Tiến độ ngân hàng ra thi</span>
            <Flame className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {bankDoneCount}/{CHAPTER_BANK_STATS.total}
            </span>
            <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
              {bankPct}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400"
              style={{ width: `${bankPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* SVG Progress Rings Strip */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ProgressRingCard
          pct={bankPct}
          strokeClass="stroke-teal-600 dark:stroke-teal-400"
          label="Ngân hàng câu đã ra thi (Ch. 1–5)"
          valueText={`${bankDoneCount}/${CHAPTER_BANK_STATS.total} câu`}
          subText={`${CHAPTER_BANK_STATS.officialCount} đề thật + ${CHAPTER_BANK_STATS.sbtCount} SBT ra thi`}
          onClick={onOpenChaptersBank}
        />
        <ProgressRingCard
          pct={sbtPct}
          strokeClass="stroke-emerald-600 dark:stroke-emerald-400"
          label="Checklist SBT Đã Ra Thi"
          valueText={`${sbtDoneCount}/${TOTAL_SBT_PROBLEMS} bài`}
          subText="Bài tập Giáo trình Giải tích 1 có mặt trong đề thi"
          onClick={() => onNavigate('chapters')}
        />
        <ProgressRingCard
          pct={theoryPct}
          strokeClass="stroke-sky-600 dark:stroke-sky-400"
          label="Lý thuyết thuần túy đã luyện"
          valueText={`${theoryDoneCount}/${THEORY_STATS.total} câu`}
          subText={`${THEORY_STATS.veryHighCount} câu siêu hay lặp • ${THEORY_STATS.highCount} hay ra thi`}
          onClick={() => onNavigate('theory')}
        />
      </section>

      {/* 5-Chapter Accuracy/Mastery Bars + Strategy Shortcuts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Tiến độ &amp; Độ chính xác 5 Chương (Ch. 1–5)
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Hoàn thành ngân hàng &amp; kết quả thi thử
            </span>
          </div>

          <div className="space-y-3">
            {chapterMasteryStats.map(
              ({ topic, ch, meta, chMeta, accuracy, totalAttempted, bankDone, bankTotal, masteryPct }) => (
                <div
                  key={topic}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                        >
                          Chương {ch}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {chMeta.shortTitle}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {chMeta.summary}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                        {accuracy !== null ? `${accuracy}% đúng` : `${masteryPct}% ngân hàng`}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {totalAttempted > 0
                          ? `Thi: ${totalAttempted} lượt • Kho: ${bankDone}/${bankTotal}`
                          : `Đã làm ${bankDone}/${bankTotal} câu`}
                      </div>
                    </div>
                  </div>

                  {/* Dual bars: Mastery + Exam Accuracy */}
                  <div className="mt-3 space-y-1.5">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${meta.accentBarClass}`}
                        style={{ width: `${accuracy ?? masteryPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* Right Column: Actionable Shortcuts & Study Plan */}
        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Lộ trình nước rút đạt 7.0–8.5+
            </h2>
            <ol className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 font-mono text-xs font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-300">
                  1
                </span>
                <span>
                  Nắm chắc <strong>Ch. 3 (8/22 câu)</strong> &amp; <strong>Ch. 5 (6/22 câu)</strong>{' '}
                  — chiếm tới 64% điểm thi cuối kỳ HK261.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-xs font-bold text-sky-900 dark:bg-sky-950 dark:text-sky-300">
                  2
                </span>
                <span>
                  Cày sạch <strong>{THEORY_STATS.total} câu Lý thuyết</strong> (FTC, Riemann,
                  TPSR, PTVP cấp 2) để ăn trọn câu nhận biết trong 15 phút đầu.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  3
                </span>
                <span>
                  Bấm giờ <strong>90 phút</strong> làm trọn bộ đề HK251, HK243, HK241 &amp; OISP, sau
                  đó xử lý sạch danh sách câu sai.
                </span>
              </li>
            </ol>
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="flex w-full items-center justify-between rounded-lg border border-teal-300 bg-teal-50/70 px-3.5 py-2.5 text-sm font-semibold text-teal-950 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200 dark:hover:bg-teal-950/70"
            >
              <span className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                Vào Phòng Thi Thử ({ALL_EXAMS.length} đề)
              </span>
              <ArrowRight className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            </button>

            <button
              type="button"
              onClick={onOpenChaptersBank}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                Ôn theo chương &amp; Checklist SBT
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('theory')}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span className="flex items-center gap-2">
                <BookCheck className="h-4 w-4 text-sky-700 dark:text-sky-400" />
                Ôn Lý thuyết ({THEORY_STATS.total} câu)
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('oisp')}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-indigo-700 dark:text-indigo-400" />
                Dịch đề OISP &amp; Thuật ngữ VI–EN
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('guide')}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                Ma trận HK261 &amp; Bẫy theo chương
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </section>
      </div>

      {/* Recent Exam History */}
      {progress.examAttempts.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Lịch sử làm bài gần đây
            </h2>
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại tiến độ
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-4">Đề thi</th>
                  <th className="py-2 pr-4">Kết quả</th>
                  <th className="py-2 pr-4">Điểm (10)</th>
                  <th className="py-2">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {progress.examAttempts.slice(0, 6).map((a) => (
                  <tr key={a.id}>
                    <td className="py-2.5 pr-4 font-medium text-slate-800 dark:text-slate-200">
                      {a.examTitle}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-slate-600 dark:text-slate-400">
                      {a.correctCount}/{a.totalCount} câu
                    </td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`inline-flex rounded-md px-2 py-0.5 font-mono text-xs font-bold ${
                          a.score10 >= 8
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : a.score10 >= 5
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {a.score10.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-2.5 text-xs text-slate-500 dark:text-slate-400">
                      {Math.floor(a.durationSeconds / 60)}p {a.durationSeconds % 60}s •{' '}
                      {new Date(a.dateIso).toLocaleDateString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
