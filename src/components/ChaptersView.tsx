import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import {
  CheckSquare,
  Square,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ListChecks,
  RotateCcw,
  Play,
  Flame,
  Target,
  Filter,
  FileCheck2,
  Globe,
  Layers,
} from 'lucide-react';
import {
  ChapterBankItem,
  ChapterBankSource,
  ChapterNum,
  ExamAttempt,
  ExamSet,
  SbtQuestion,
  SbtSection,
} from '../types';
import { CHAPTER_META, TOPIC_META } from '../data/constants';
import { SBT_ALL_QUESTIONS } from '../data/sbt';
import { SBT_SECTIONS, TOTAL_SBT_PROBLEMS } from '../data/sbtChecklist';
import {
  CHAPTER_BANK_EXAMS,
  CHAPTER_BANK_ITEMS,
  CHAPTER_BANK_STATS,
} from '../data/chapterExamBank';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import { BilingualTogglePill } from './BilingualText';
import { MathText } from './MathText';
import { ExamSession } from './ExamSession';
import { QuestionModal } from './QuestionModal';

interface Props {
  completedSbtIds: string[];
  bookmarkedIds: string[];
  initialSubTab?: 'bank' | 'sbt';
  onToggleBookmark: (id: string) => void;
  onRecordAttempt: (attempt: ExamAttempt, wrongIds: string[], correctIds: string[]) => void;
  onToggleSbtProblem: (key: string) => void;
  onSetSbtBulk: (keys: string[], markDone: boolean) => void;
}

const CHAPTERS: readonly ChapterNum[] = [1, 2, 3, 4, 5];
const BANK_PAGE_SIZE = 24;

function getBankItemProgressKey(item: ChapterBankItem): string {
  return item.source === 'sbt' ? (item.question.sbtKey ?? item.id) : item.id;
}

interface BankItemCardProps {
  item: ChapterBankItem;
  isDone: boolean;
  showBilingual: boolean;
  onSelect: (id: string) => void;
}

const BankItemCard: React.FC<BankItemCardProps> = React.memo(
  ({ item, isDone, showBilingual, onSelect }) => {
    const topicMeta = TOPIC_META[item.question.topic];
    const translation = getQuestionTranslation(item.question.id);
    const patternLabel = item.sbtMatch?.patternTag || item.patternTag;

    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(item.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item.id);
          }
        }}
        className={`cv-card group flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition hover:border-teal-500 hover:shadow-xs dark:hover:border-teal-500 ${
          isDone
            ? 'border-emerald-300/90 bg-emerald-50/30 dark:border-emerald-800/70 dark:bg-emerald-950/15'
            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${topicMeta.badgeClass}`}
              >
                Ch.{item.chapter} •{' '}
                {item.source === 'official-exam'
                  ? `Câu ${item.question.number}`
                  : item.question.sbtKey ?? `Bài ${item.question.number}`}
              </span>

              {item.source === 'official-exam' ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-indigo-300 bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-900 dark:border-indigo-700/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                  <FileCheck2 className="h-2.5 w-2.5" />
                  Đề thi thật
                </span>
              ) : (
                item.sbtMatch && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                      item.sbtMatch.level === 'exact'
                        ? 'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'border-sky-300 bg-sky-100 text-sky-900 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300'
                    }`}
                  >
                    {item.sbtMatch.level === 'exact' ? (
                      <>
                        <Flame className="h-2.5 w-2.5" />
                        Trùng sát đề
                      </>
                    ) : (
                      <>
                        <Target className="h-2.5 w-2.5" />
                        Cùng dạng thi
                      </>
                    )}
                  </span>
                )
              )}

              {item.language === 'en' && (
                <span className="inline-flex items-center gap-0.5 rounded-full border border-sky-300 bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold text-sky-800 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300">
                  <Globe className="h-2.5 w-2.5" />
                  EN
                </span>
              )}
            </div>

            {isDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Đã làm
              </span>
            )}
          </div>

          <div className="mt-2 text-xs font-bold text-teal-800 dark:text-teal-300">
            {patternLabel ? `Dạng: ${patternLabel}` : item.sourceLabel}
          </div>

          <div className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <MathText text={item.question.text} />
          </div>

          {showBilingual && translation && (
            <div className="mt-1.5 line-clamp-2 rounded border border-sky-200/70 bg-sky-50/40 px-2 py-1 text-[11px] leading-relaxed text-slate-700 dark:border-sky-900/50 dark:bg-sky-950/20 dark:text-slate-300">
              <span className="mr-1 font-mono text-[9.5px] font-bold uppercase text-sky-700 dark:text-sky-400">
                {translation.lang === 'en' ? 'EN:' : 'VI:'}
              </span>
              <MathText text={translation.text} />
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1">
            {item.sbtMatch ? (
              item.sbtMatch.examRefs.slice(0, 3).map((ref) => (
                <span
                  key={ref}
                  className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {ref}
                </span>
              ))
            ) : (
              <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {item.sourceLabel}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 group-hover:underline dark:text-teal-400">
            Làm bài
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    );
  }
);

export const ChaptersView: React.FC<Props> = ({
  completedSbtIds,
  bookmarkedIds,
  initialSubTab,
  onToggleBookmark,
  onRecordAttempt,
  onToggleSbtProblem,
  onSetSbtBulk,
}) => {
  const [subTab, setSubTab] = useState<'bank' | 'sbt'>(initialSubTab ?? 'bank');

  // Sub-tab 1: Ngân hàng câu đã ra thi
  const [bankChapter, setBankChapter] = useState<'all' | ChapterNum>('all');
  const [bankSource, setBankSource] = useState<'all' | ChapterBankSource>('all');
  const [bankLang, setBankLang] = useState<'all' | 'vi' | 'en'>('all');
  const [bankPattern, setBankPattern] = useState<string>('all');
  const [unansweredOnly, setUnansweredOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(BANK_PAGE_SIZE);

  // Sub-tab 2: Checklist SBT Đã Ra Thi
  const [sbtChapterFilter, setSbtChapterFilter] = useState<'all' | ChapterNum>('all');
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const { showBilingual, toggleBilingual } = useBilingual();

  const [modalTarget, setModalTarget] = useState<{
    section?: SbtSection;
    customItems?: ChapterBankItem[];
    customTitle?: string;
    key: string;
  } | null>(null);
  const [activeSession, setActiveSession] = useState<ExamSet | null>(null);

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  const completedSet = useMemo(() => new Set(completedSbtIds), [completedSbtIds]);

  const sbtQuestionsByKey = useMemo<Record<string, SbtQuestion>>(
    () => Object.fromEntries(SBT_ALL_QUESTIONS.map((q) => [q.sbtKey, q])),
    []
  );

  // Stats for Bank sub-tab
  const bankDoneCount = useMemo(
    () =>
      CHAPTER_BANK_ITEMS.filter((it) => completedSet.has(getBankItemProgressKey(it))).length,
    [completedSet]
  );
  const bankPct =
    CHAPTER_BANK_STATS.total > 0
      ? Math.round((bankDoneCount / CHAPTER_BANK_STATS.total) * 100)
      : 0;

  const chapterBankStats = useMemo(
    () =>
      CHAPTERS.map((ch) => {
        const stat = CHAPTER_BANK_STATS.byChapter.find((s) => s.chapter === ch);
        const items = CHAPTER_BANK_ITEMS.filter((it) => it.chapter === ch);
        const officialCount =
          stat?.officialCount ?? items.filter((it) => it.source === 'official-exam').length;
        const sbtCount = stat?.sbtCount ?? items.filter((it) => it.source === 'sbt').length;
        const total = stat?.total ?? items.length;
        const done = items.filter((it) => completedSet.has(getBankItemProgressKey(it))).length;
        return {
          chapter: ch,
          total,
          officialCount,
          sbtCount,
          done,
          pct: total > 0 ? Math.round((done / total) * 100) : 0,
        };
      }),
    [completedSet]
  );

  const availablePatterns = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of CHAPTER_BANK_ITEMS) {
      if (bankChapter !== 'all' && item.chapter !== bankChapter) continue;
      const tag = item.sbtMatch?.patternTag || item.patternTag;
      if (!tag) continue;
      counts[tag] = (counts[tag] ?? 0) + 1;
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => ({ tag, count }));
  }, [bankChapter]);

  const filteredBankItems = useMemo(
    () =>
      CHAPTER_BANK_ITEMS.filter((item) => {
        if (bankChapter !== 'all' && item.chapter !== bankChapter) return false;
        if (bankSource !== 'all' && item.source !== bankSource) return false;
        if (bankLang !== 'all' && item.language !== bankLang) return false;
        if (bankPattern !== 'all') {
          const tag = item.sbtMatch?.patternTag || item.patternTag;
          if (tag !== bankPattern) return false;
        }
        if (unansweredOnly && completedSet.has(getBankItemProgressKey(item))) {
          return false;
        }
        return true;
      }),
    [bankChapter, bankSource, bankLang, bankPattern, unansweredOnly, completedSet]
  );

  useEffect(() => {
    setVisibleCount(BANK_PAGE_SIZE);
  }, [bankChapter, bankSource, bankLang, bankPattern, unansweredOnly]);

  const filteredBankRef = useRef(filteredBankItems);
  filteredBankRef.current = filteredBankItems;
  const bankChapterRef = useRef(bankChapter);
  bankChapterRef.current = bankChapter;

  const handleOpenBankModal = useCallback((id: string) => {
    const ch = bankChapterRef.current;
    const modalTitle =
      ch === 'all'
        ? 'Ngân hàng câu đã ra thi (Ch. 1–5)'
        : `Chương ${ch} — ${CHAPTER_META[ch].shortTitle}`;
    setModalTarget({
      customItems: filteredBankRef.current,
      customTitle: modalTitle,
      key: id,
    });
  }, []);

  const visibleBankItems = useMemo(
    () => filteredBankItems.slice(0, visibleCount),
    [filteredBankItems, visibleCount]
  );

  // Stats for SBT Checklist sub-tab
  const sbtDoneCount = useMemo(() => {
    let count = 0;
    for (const sec of SBT_SECTIONS) {
      for (const k of sec.sbtKeys) {
        if (completedSet.has(k)) count += 1;
      }
    }
    return count;
  }, [completedSet]);
  const sbtPct = TOTAL_SBT_PROBLEMS > 0 ? Math.round((sbtDoneCount / TOTAL_SBT_PROBLEMS) * 100) : 0;

  const sbtChapterStats = useMemo(
    () =>
      CHAPTERS.map((ch) => {
        const secs = SBT_SECTIONS.filter((s) => s.chapter === ch);
        let total = 0;
        let done = 0;
        for (const sec of secs) {
          total += sec.sbtKeys.length;
          for (const k of sec.sbtKeys) {
            if (completedSet.has(k)) done += 1;
          }
        }
        return { chapter: ch, total, done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
      }),
    [completedSet]
  );

  const filteredSbtSections = useMemo(
    () => SBT_SECTIONS.filter((sec) => sbtChapterFilter === 'all' || sec.chapter === sbtChapterFilter),
    [sbtChapterFilter]
  );

  const handleSelectBankChapter = (ch: 'all' | ChapterNum) => {
    setBankChapter(ch);
    setBankPattern('all');
  };

  const handleStartChapterBankExam = (ch: ChapterNum) => {
    const prebuilt =
      CHAPTER_BANK_EXAMS.find((e) => e.id === `bank-ch${ch}`) ??
      CHAPTER_BANK_EXAMS.find((e) => e.questions.some((q) => q.chapter === ch));
    if (prebuilt && prebuilt.questions.length > 0) {
      setActiveSession(prebuilt);
      return;
    }
    const qs = CHAPTER_BANK_ITEMS.filter((it) => it.chapter === ch).map((it) => it.question);
    if (qs.length === 0) return;
    setActiveSession({
      id: `bank-ch${ch}`,
      code: `ÔN CH.${ch}`,
      title: CHAPTER_META[ch].title,
      subtitle: `${qs.length} câu đã ra thi Chương ${ch}`,
      durationMinutes: Math.max(25, Math.ceil(qs.length * 1.5)),
      language: 'vi',
      category: 'distilled',
      sourceNote: `Ngân hàng câu đã ra thi Chương ${ch}`,
      questions: qs,
    });
  };

  const handleStartFilteredBankSession = () => {
    const qs = filteredBankItems.map((it) => it.question);
    if (qs.length === 0) return;
    const chLabel = bankChapter === 'all' ? 'Chương 1–5' : `Chương ${bankChapter}`;
    setActiveSession({
      id: `bank-filtered-${bankChapter}-${Date.now()}`,
      code: 'ÔN RA THI',
      title: `Ôn Câu Đã Ra Thi (${chLabel})`,
      subtitle: `${qs.length} câu lọc từ Đề thi thật & Giáo trình đã ra thi`,
      durationMinutes: Math.max(20, Math.ceil(qs.length * 1.5)),
      language: bankLang === 'en' ? 'en' : 'vi',
      category: 'distilled',
      sourceNote: 'Ngân hàng câu đã ra thi MT1003 HCMUT',
      questions: qs,
    });
  };

  const handleStartSbtSectionPractice = (sec: SbtSection) => {
    const qs = sec.sbtKeys
      .map((k) => sbtQuestionsByKey[k])
      .filter((q): q is SbtQuestion => Boolean(q));
    if (qs.length === 0) return;
    setActiveSession({
      id: `sbt-sec-${sec.id}`,
      code: `SBT CH.${sec.chapter}`,
      title: `SBT Chương ${sec.chapter} — ${sec.subtopic}`,
      subtitle: `${qs.length} bài Giáo trình Giải tích 1 đã ra thi`,
      durationMinutes: Math.max(15, Math.ceil(qs.length * 1.8)),
      language: 'vi',
      category: 'distilled',
      sourceNote: `${sec.chapterTitle} • ${sec.subtopic}`,
      questions: qs,
    });
  };

  const handleStartSbtChapterPractice = (ch: ChapterNum) => {
    const qs = SBT_ALL_QUESTIONS.filter((q) => q.chapter === ch);
    if (qs.length === 0) return;
    setActiveSession({
      id: `sbt-ch${ch}`,
      code: `SBT CH.${ch}`,
      title: `SBT Chương ${ch} — ${CHAPTER_META[ch].shortTitle}`,
      subtitle: `${qs.length} bài Giáo trình Giải tích 1 đã đối chiếu đề thi`,
      durationMinutes: Math.max(20, Math.ceil(qs.length * 1.8)),
      language: 'vi',
      category: 'distilled',
      sourceNote: CHAPTER_META[ch].title,
      questions: qs,
    });
  };

  if (activeSession) {
    return (
      <ExamSession
        exam={activeSession}
        mode="practice"
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={onToggleBookmark}
        onQuestionAnsweredCorrectly={(q) => {
          onSetSbtBulk([q.sbtKey ?? q.id], true);
        }}
        onFinish={(attempt, wrongIds, correctIds) => {
          onRecordAttempt(attempt, wrongIds, correctIds);
          if (correctIds.length > 0) {
            const correctSet = new Set(correctIds);
            const keys = activeSession.questions
              .filter((q) => correctSet.has(q.id))
              .map((q) => q.sbtKey ?? q.id);
            if (keys.length > 0) onSetSbtBulk(keys, true);
          }
        }}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Hero Header & Sub-tabs */}
      <div className="relative overflow-hidden rounded-2xl border border-teal-800/25 bg-gradient-to-br from-[#062428] via-[#0c3f45] to-[#0f5b61] p-5 text-teal-50 shadow-sm sm:p-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 200"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="ch-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#5eead4"
                strokeWidth="0.6"
                strokeOpacity="0.4"
              />
            </pattern>
          </defs>
          <rect width="800" height="200" fill="url(#ch-grid)" />
          <path
            d="M 0 155 C 190 50 380 180 800 60"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-950/60 px-2.5 py-0.5 text-[11px] font-bold text-teal-200">
              <Layers className="h-3.5 w-3.5 text-amber-300" />
              ÔN TẬP THEO CHƯƠNG • CHƯƠNG 1 – 5
            </div>
            <h1 className="text-xl font-extrabold text-white sm:text-2xl">
              Ngân Hàng Câu Đã Ra Thi &amp; Checklist SBT
            </h1>
            <p className="mt-1 text-xs text-teal-100/90 sm:text-sm">
              Lọc theo chương, nguồn đề, dạng bài, ngôn ngữ và đồng bộ tiến độ từng câu giải đúng.
            </p>
          </div>

          <div className="inline-flex flex-wrap rounded-xl border border-teal-300/25 bg-slate-950/45 p-1 backdrop-blur-xs">
            <button
              type="button"
              onClick={() => setSubTab('bank')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                subTab === 'bank'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'text-teal-100 hover:bg-white/10'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              Ngân hàng câu đã ra thi ({CHAPTER_BANK_STATS.total})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('sbt')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                subTab === 'sbt'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'text-teal-100 hover:bg-white/10'
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Checklist SBT Đã Ra Thi ({TOTAL_SBT_PROBLEMS})
            </button>
          </div>
        </div>
      </div>

      {/* ================= SUB-TAB (A): NGÂN HÀNG CÂU ĐÃ RA THI ================= */}
      {subTab === 'bank' && (
        <div className="space-y-5">
          {/* Progress + 5 Chapter Cards */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  Ngân hàng câu đã ra thi theo Chương (Ch. 1–5)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Tổng hợp <strong>{CHAPTER_BANK_STATS.total} câu</strong> ({CHAPTER_BANK_STATS.officialCount} đề thi thật +{' '}
                  {CHAPTER_BANK_STATS.sbtCount} bài SBT đã đối chiếu đề thi).
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-mono text-2xl font-extrabold text-teal-700 dark:text-teal-400">
                  {bankDoneCount}/{CHAPTER_BANK_STATS.total}
                </span>
                <span className="ml-2 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                  ({bankPct}%)
                </span>
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
                style={{ width: `${bankPct}%` }}
              />
            </div>

            {/* Ch. 1-5 Cards */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {chapterBankStats.map((st) => {
                const isSelected = bankChapter === st.chapter;
                const chMeta = CHAPTER_META[st.chapter];
                const topicMeta = TOPIC_META[chMeta.topic];

                return (
                  <div
                    key={st.chapter}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 transition ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-500/40 dark:border-teal-500 dark:bg-teal-950/35'
                        : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10.5px] font-bold ${topicMeta.badgeClass}`}
                        >
                          Ch. {st.chapter}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-400">
                          {st.pct}%
                        </span>
                      </div>
                      <h3 className="mt-2 text-xs font-extrabold leading-snug text-slate-900 dark:text-slate-100">
                        {chMeta.shortTitle}
                      </h3>
                      <div className="mt-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                        Tổng {st.total} câu
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {st.officialCount} đề thật + {st.sbtCount} SBT
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className={`h-full rounded-full ${topicMeta.accentBarClass}`}
                          style={{ width: `${st.pct}%` }}
                        />
                      </div>
                      <div className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        Đã làm: {st.done}/{st.total} câu
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStartChapterBankExam(st.chapter)}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-teal-700 px-2 py-1.5 text-[11px] font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                      >
                        <Play className="h-3 w-3" />
                        Luyện cả chương
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectBankChapter(isSelected ? 'all' : st.chapter)}
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                          isSelected
                            ? 'border-teal-700 bg-teal-100 text-teal-900 dark:border-teal-400 dark:bg-teal-900/60 dark:text-teal-200'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {isSelected ? 'Đang lọc' : 'Lọc'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Filter className="h-3.5 w-3.5" />
                  Chương:
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectBankChapter('all')}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    bankChapter === 'all'
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  Tất cả ({CHAPTER_BANK_STATS.total})
                </button>
                {CHAPTERS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => handleSelectBankChapter(ch)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      bankChapter === ch
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Ch. {ch}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={filteredBankItems.length === 0}
                onClick={handleStartFilteredBankSession}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-400 disabled:opacity-45"
              >
                <Play className="h-3.5 w-3.5" />
                Luyện bộ đang lọc ({filteredBankItems.length} câu)
              </button>
            </div>

            {/* Source, Language, Pattern & Unanswered Filters */}
            <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Nguồn:
                </span>
                {(
                  [
                    { id: 'all', label: 'Tất cả' },
                    { id: 'official-exam', label: `Đề thi thật (${CHAPTER_BANK_STATS.officialCount})` },
                    { id: 'sbt', label: `SBT (${CHAPTER_BANK_STATS.sbtCount})` },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBankSource(opt.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      bankSource === opt.id
                        ? 'border-indigo-700 bg-indigo-700 text-white dark:border-indigo-500 dark:bg-indigo-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Ngôn ngữ gốc:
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
                    onClick={() => setBankLang(opt.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      bankLang === opt.id
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={bankPattern}
                  onChange={(e) => setBankPattern(e.target.value)}
                  aria-label="Lọc theo dạng bài"
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value="all">Tất cả dạng bài ({availablePatterns.length} dạng)</option>
                  {availablePatterns.map((p) => (
                    <option key={p.tag} value={p.tag}>
                      {p.tag} ({p.count})
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setUnansweredOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    unansweredOnly
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {unansweredOnly ? (
                    <CheckSquare className="h-3.5 w-3.5" />
                  ) : (
                    <Square className="h-3.5 w-3.5" />
                  )}
                  Chỉ câu chưa làm
                </button>

                <BilingualTogglePill
                  showBilingual={showBilingual}
                  onToggle={toggleBilingual}
                  compact
                />
              </div>
            </div>
          </div>

          {/* Bank Items Grid */}
          {filteredBankItems.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              Không có câu hỏi nào khớp bộ lọc hiện tại. Hãy nới lỏng điều kiện lọc ở trên.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                {visibleBankItems.map((item) => (
                  <BankItemCard
                    key={item.id}
                    item={item}
                    isDone={completedSet.has(getBankItemProgressKey(item))}
                    showBilingual={showBilingual}
                    onSelect={handleOpenBankModal}
                  />
                ))}
              </div>

              {visibleCount < filteredBankItems.length && (
                <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    Đang hiển thị{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {visibleBankItems.length}
                    </strong>{' '}
                    / {filteredBankItems.length} câu
                  </span>
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + BANK_PAGE_SIZE)}
                    className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    Xem thêm {Math.min(BANK_PAGE_SIZE, filteredBankItems.length - visibleCount)} câu
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredBankItems.length)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Hiện tất cả ({filteredBankItems.length})
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================= SUB-TAB (B): CHECKLIST SBT ĐÃ RA THI ================= */}
      {subTab === 'sbt' && (
        <div className="space-y-5">
          {/* Overall SBT Progress & Per-Chapter Cards */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  Checklist Giáo Trình &amp; SBT Giải Tích 1 Đã Ra Thi ({TOTAL_SBT_PROBLEMS} bài)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Chỉ giữ lại bài tập Giáo trình có mặt trực tiếp hoặc cùng dạng trong đề thi thật HCMUT.
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-mono text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
                  {sbtDoneCount}/{TOTAL_SBT_PROBLEMS}
                </span>
                <span className="ml-2 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                  ({sbtPct}%)
                </span>
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                style={{ width: `${sbtPct}%` }}
              />
            </div>

            {/* Per-chapter Filter Cards */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {sbtChapterStats.map((st) => {
                const active = sbtChapterFilter === st.chapter;
                const chMeta = CHAPTER_META[st.chapter];
                return (
                  <button
                    key={st.chapter}
                    type="button"
                    onClick={() => setSbtChapterFilter(active ? 'all' : st.chapter)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? 'border-teal-600 bg-teal-50/80 ring-1 ring-teal-500/40 dark:border-teal-500 dark:bg-teal-950/35'
                        : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        Ch. {st.chapter}: {chMeta.shortTitle}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-400">
                        {st.pct}%
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {st.done}/{st.total} bài
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <div
                        className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                        style={{ width: `${st.pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chapter Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSbtChapterFilter('all')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  sbtChapterFilter === 'all'
                    ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                Tất cả Ch. 1–5 ({TOTAL_SBT_PROBLEMS})
              </button>
              {CHAPTERS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setSbtChapterFilter(ch)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    sbtChapterFilter === ch
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  Chương {ch}
                </button>
              ))}
            </div>

            {sbtChapterFilter !== 'all' && (
              <button
                type="button"
                onClick={() => handleStartSbtChapterPractice(sbtChapterFilter)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-400"
              >
                <Play className="h-3.5 w-3.5" />
                Luyện cả Chương {sbtChapterFilter}
              </button>
            )}
          </div>

          <div className="rounded-lg border border-sky-200/80 bg-sky-50/70 px-3.5 py-2 text-xs text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
            Tick checkbox để tự đánh dấu tiến độ, hoặc bấm vào tên bài để mở đề &amp; làm trắc nghiệm trực tiếp (làm đúng tự động tick xanh!).
          </div>

          {/* SBT Sections Grouped by Ch. 1-5 */}
          <div className="space-y-4">
            {filteredSbtSections.map((sec) => {
              const keys = sec.sbtKeys;
              const doneInSec = keys.filter((k) => completedSet.has(k)).length;
              const allDone = doneInSec === keys.length && keys.length > 0;
              const collapsed = Boolean(collapsedSections[sec.id]);
              const topicMeta = TOPIC_META[sec.topic];

              return (
                <section
                  key={sec.id}
                  className={`rounded-xl border bg-white p-5 transition dark:bg-slate-900 ${
                    allDone
                      ? 'border-emerald-300/90 dark:border-emerald-800/80'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${topicMeta.badgeClass}`}
                        >
                          {topicMeta.shortLabel}
                        </span>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {sec.chapterTitle} • {sec.pageRef}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                        {sec.subtopic}{' '}
                        <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                          ({doneInSec}/{keys.length} bài)
                        </span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartSbtSectionPractice(sec)}
                        className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
                      >
                        <Play className="h-3.5 w-3.5" />
                        Luyện nhóm này ({keys.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetSbtBulk(keys, true)}
                        disabled={allDone}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đánh dấu tất cả
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetSbtBulk(keys, false)}
                        disabled={doneInSec === 0}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Bỏ chọn hết
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCollapsedSections((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }))
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {collapsed ? (
                          <>
                            Mở
                            <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            Thu gọn
                            <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Checklist Items with Synced Checkboxes */}
                  {!collapsed && (
                    <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
                      {keys.map((sbtKey) => {
                        const checked = completedSet.has(sbtKey);
                        const q = sbtQuestionsByKey[sbtKey];
                        return (
                          <div
                            key={sbtKey}
                            className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 transition ${
                              checked
                                ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/30'
                                : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-teal-600'
                            }`}
                          >
                            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleSbtProblem(sbtKey)}
                                className="h-4 w-4 shrink-0 rounded border-slate-300 text-teal-700 focus:ring-teal-500 dark:border-slate-600 dark:bg-slate-800"
                              />
                              <div className="min-w-0">
                                <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                                  {sbtKey}
                                </div>
                                {q?.patternTag && (
                                  <div className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                                    {q.patternTag}
                                  </div>
                                )}
                              </div>
                            </label>

                            <button
                              type="button"
                              onClick={() => setModalTarget({ section: sec, key: sbtKey })}
                              className="shrink-0 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-teal-700 transition hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-teal-300 dark:hover:bg-teal-950/60"
                            >
                              Mở bài
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      )}

      {modalTarget && (
        <QuestionModal
          section={modalTarget.section}
          customItems={modalTarget.customItems}
          customTitle={modalTarget.customTitle}
          initialKey={modalTarget.key}
          questionsByKey={sbtQuestionsByKey}
          completedSbtSet={completedSet}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={onToggleBookmark}
          onMarkSbtDone={(key, done) => onSetSbtBulk([key], done)}
          onClose={() => setModalTarget(null)}
        />
      )}
    </div>
  );
};
