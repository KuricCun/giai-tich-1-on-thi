import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Bookmark,
  Maximize2,
  Minimize2,
  Sparkles,
  Flame,
  Target,
  FileCheck2,
  Globe,
} from 'lucide-react';
import { ChapterBankItem, Question, SbtQuestion, SbtSection } from '../types';
import { SBT_EXAM_MATCH_BY_KEY } from '../data/sbtExamMatches';
import { TOPIC_META } from '../data/constants';
import { getQuestionTranslation } from '../data/translations';
import { useBilingual } from '../hooks/useBilingual';
import { BilingualOption, BilingualStem, BilingualTogglePill } from './BilingualText';
import { MathText } from './MathText';

interface Props {
  section?: SbtSection;
  customItems?: ChapterBankItem[];
  customTitle?: string;
  initialKey: string;
  questionsByKey?: Record<string, SbtQuestion | Question>;
  completedSbtSet: Set<string>;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onMarkSbtDone: (key: string, done: boolean) => void;
  onClose: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'] as const;

function resolveQuestionImageUrl(url: string): string {
  return url.includes('/')
    ? `${import.meta.env.BASE_URL}${url}`
    : `${import.meta.env.BASE_URL}sbt-figs/${url}`;
}

export const QuestionModal: React.FC<Props> = ({
  section,
  customItems,
  customTitle,
  initialKey,
  questionsByKey = {},
  completedSbtSet,
  bookmarkedIds,
  onToggleBookmark,
  onMarkSbtDone,
  onClose,
}) => {
  const hasCustomItems = Boolean(customItems && customItems.length > 0);

  const sectionKeys = useMemo(() => {
    if (customItems && customItems.length > 0) {
      return customItems.map((it) => it.id);
    }
    if (section) {
      return section.sbtKeys;
    }
    return [initialKey];
  }, [customItems, section, initialKey]);

  const [currentIdx, setCurrentIdx] = useState(() => {
    if (customItems && customItems.length > 0) {
      const idx = customItems.findIndex(
        (it) =>
          it.id === initialKey ||
          it.question.id === initialKey ||
          it.question.sbtKey === initialKey
      );
      return idx >= 0 ? idx : 0;
    }
    const idx = sectionKeys.indexOf(initialKey);
    return idx >= 0 ? idx : 0;
  });

  const [selectedByKey, setSelectedByKey] = useState<Record<string, number>>({});
  const [zoomImg, setZoomImg] = useState(false);
  const { showBilingual, toggleBilingual } = useBilingual();

  const activeBankItem = hasCustomItems ? customItems?.[currentIdx] : undefined;
  const currentKey = activeBankItem?.id ?? sectionKeys[currentIdx] ?? initialKey;
  const question = activeBankItem?.question ?? questionsByKey[currentKey];
  const progressKey = activeBankItem
    ? activeBankItem.source === 'sbt'
      ? (activeBankItem.question.sbtKey ?? activeBankItem.id)
      : activeBankItem.id
    : (question?.sbtKey ?? currentKey);

  const currentNum = question?.number ?? currentKey;
  const currentChapter =
    activeBankItem?.chapter ??
    question?.chapter ??
    section?.chapter ??
    1;
  const sourceType = activeBankItem?.source ?? 'sbt';
  const sourceLabel = activeBankItem?.sourceLabel ?? 'Giáo trình Giải tích 1 HCMUT';
  const chosen = selectedByKey[currentKey];
  const isDone = completedSbtSet.has(progressKey);
  const translation = question ? getQuestionTranslation(question.id) : undefined;
  const examMatch =
    activeBankItem?.sbtMatch ??
    (question?.sbtKey ? SBT_EXAM_MATCH_BY_KEY[question.sbtKey] : SBT_EXAM_MATCH_BY_KEY[currentKey]);
  const figureRef = (question as SbtQuestion | undefined)?.figureRef;

  const topicMeta = question
    ? TOPIC_META[question.topic]
    : section
      ? TOPIC_META[section.topic]
      : TOPIC_META['limits'];

  useEffect(() => {
    setZoomImg(false);
  }, [currentKey]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIdx((i) => Math.min(sectionKeys.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, sectionKeys.length]);

  const handleSelectOption = (optIdx: number) => {
    if (!question) return;
    setSelectedByKey((prev) => ({ ...prev, [currentKey]: optIdx }));
    if (optIdx === question.correctIndex && !isDone) {
      onMarkSbtDone(progressKey, true);
    }
  };

  const getOptionLabel = (idx: number) =>
    OPTION_LABELS[idx] ?? String.fromCharCode(65 + idx);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chương ${currentChapter} ${sourceType === 'official-exam' ? 'Câu' : 'Bài'} ${currentNum}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 ${
          showBilingual && translation ? 'max-w-4xl' : 'max-w-3xl'
        }`}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${topicMeta.badgeClass}`}>
              Ch.{currentChapter} • {sourceType === 'official-exam' ? `Câu ${currentNum}` : question?.sbtKey ?? `Bài ${currentNum}`}
            </span>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {customTitle ?? section?.subtopic ?? 'SBT Đã Ra Thi'} ({currentIdx + 1}/{sectionKeys.length})
            </span>

            {sourceType === 'official-exam' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-300 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-900 dark:border-indigo-700/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                <FileCheck2 className="h-3 w-3" />
                {sourceLabel}
              </span>
            )}

            {activeBankItem?.language === 'en' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-300 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-900 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300">
                <Globe className="h-3 w-3" />
                OISP (EN)
              </span>
            )}

            {examMatch && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                  examMatch.level === 'exact'
                    ? 'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'border-sky-300 bg-sky-100 text-sky-900 dark:border-sky-700/60 dark:bg-sky-950/60 dark:text-sky-300'
                }`}
              >
                {examMatch.level === 'exact' ? (
                  <>
                    <Flame className="h-3 w-3" />
                    Trùng sát đề thật
                  </>
                ) : (
                  <>
                    <Target className="h-3 w-3" />
                    Dạng từng ra thi
                  </>
                )}
              </span>
            )}

            {isDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Đã hoàn thành
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <BilingualTogglePill
              showBilingual={showBilingual}
              onToggle={toggleBilingual}
              compact
            />
            {question && (
              <button
                type="button"
                onClick={() => onToggleBookmark(question.id)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  bookmarkedIds.includes(question.id)
                    ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
                title="Lưu câu hỏi để ôn lại"
              >
                <Bookmark className="h-3.5 w-3.5" />
                Lưu
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ"
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {!question ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
              Không tìm thấy dữ liệu cho câu {currentKey}.
            </div>
          ) : (
            <div className="space-y-4">
              {examMatch ? (
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs dark:border-amber-800/50 dark:bg-amber-950/25">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-amber-900 dark:text-amber-300">
                      Bằng chứng ra thi chính thức — Dạng: {examMatch.patternTag}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {examMatch.examRefs.map((ref) => (
                        <span
                          key={ref}
                          className="rounded border border-amber-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-900 dark:border-amber-700/60 dark:bg-slate-900 dark:text-amber-300"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>
                  {examMatch.officialSnippet && (
                    <p className="mt-1.5 border-l-2 border-amber-400 pl-2.5 italic text-slate-700 dark:border-amber-700 dark:text-slate-300">
                      &ldquo;{examMatch.officialSnippet}&rdquo;
                    </p>
                  )}
                </div>
              ) : (
                sourceType === 'official-exam' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200/80 bg-teal-50/70 p-3 text-xs dark:border-teal-800/50 dark:bg-teal-950/25">
                    <span className="font-bold text-teal-950 dark:text-teal-200">
                      Trích nguyên văn từ đề thi chính thức HCMUT: {sourceLabel}
                    </span>
                    {question.lo && (
                      <span className="rounded border border-teal-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-800 dark:border-teal-700 dark:bg-slate-900 dark:text-teal-300">
                        {question.lo}
                      </span>
                    )}
                  </div>
                )
              )}

              <div className="text-base leading-relaxed text-slate-900 dark:text-slate-100">
                <BilingualStem
                  text={question.text}
                  translation={translation}
                  showBilingual={showBilingual}
                />
              </div>

              {question.imageUrl && (
                <figure className="relative flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700">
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
                    src={resolveQuestionImageUrl(question.imageUrl)}
                    alt={question.figureCaption || figureRef || `Hình minh họa câu ${currentNum}`}
                    className={`w-auto rounded object-contain transition-all ${
                      zoomImg ? 'max-h-[460px]' : 'max-h-60'
                    }`}
                  />
                  {(question.figureCaption || figureRef) && (
                    <figcaption className="mt-1.5 text-xs font-medium text-slate-600">
                      {question.figureCaption || figureRef} ({sourceLabel})
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Dynamic Options (4 or 5: A–E) */}
              <div className="space-y-2.5 pt-1">
                {question.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  const isCorrect = optIdx === question.correctIndex;
                  const revealed = chosen !== undefined;

                  let cls =
                    'border-slate-200 bg-white text-slate-900 hover:border-teal-600/60 hover:bg-teal-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-500/60 dark:hover:bg-teal-950/30';
                  if (revealed) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50/85 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-100';
                    } else if (isSelected && !isCorrect) {
                      cls =
                        'border-rose-500 bg-rose-50/85 text-rose-950 dark:border-rose-600 dark:bg-rose-950/45 dark:text-rose-100';
                    } else {
                      cls =
                        'border-slate-200 bg-white text-slate-700 opacity-65 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(optIdx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${cls}`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                          revealed && isCorrect
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : revealed && isSelected && !isCorrect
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
                      {revealed && isCorrect && (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {revealed && isSelected && !isCorrect && (
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {chosen !== undefined && (
                <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 text-sm leading-relaxed text-slate-800 dark:border-teal-900/70 dark:bg-slate-800/75 dark:text-slate-200">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Đáp án chuẩn ({sourceType === 'official-exam' ? sourceLabel : 'SBT'}):{' '}
                      {getOptionLabel(question.correctIndex)}
                    </span>
                    {chosen === question.correctIndex && (
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Chính xác • Đã tick hoàn thành!
                      </span>
                    )}
                  </div>
                  <MathText text={question.explanation} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/90 px-5 py-3 dark:border-slate-800 dark:bg-slate-950/70">
          <button
            type="button"
            onClick={() => onMarkSbtDone(progressKey, !isDone)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              isDone
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isDone ? 'Bỏ đánh dấu đã làm' : 'Đánh dấu đã làm'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ChevronLeft className="h-4 w-4" />
              {sourceType === 'official-exam' ? 'Câu trước' : 'Bài trước'}
            </button>
            <button
              type="button"
              disabled={currentIdx >= sectionKeys.length - 1}
              onClick={() => setCurrentIdx((i) => Math.min(sectionKeys.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-600 disabled:opacity-40 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              {sourceType === 'official-exam' ? 'Câu tiếp' : 'Bài tiếp'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
