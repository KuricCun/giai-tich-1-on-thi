import React, { useEffect, useRef, useState } from 'react';
import { X, BookMarked, Sparkles } from 'lucide-react';
import { QUICK_REF_GROUPS, TOPIC_META } from '../data/constants';
import { MathBlock, MathText } from './MathText';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickRefModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeGroupId, setActiveGroupId] = useState<string>(
    QUICK_REF_GROUPS[0]?.id ?? ''
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeGroup =
    QUICK_REF_GROUPS.find((g) => g.id === activeGroupId) ?? QUICK_REF_GROUPS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickref-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-teal-50/90 via-white to-sky-50/70 px-5 py-4 dark:border-slate-800 dark:from-teal-950/50 dark:via-slate-900 dark:to-sky-950/30">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950">
              <BookMarked className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="quickref-title"
                className="text-base font-extrabold text-slate-900 dark:text-slate-100"
              >
                Bảng Tra Nhanh Công Thức Giải Tích 1 (MT1003)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Công thức cốt lõi kèm điều kiện áp dụng &amp; dẫn chứng đề thi thật HCMUT
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng tra nhanh"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Group Tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50/90 px-5 py-2.5 dark:border-slate-800 dark:bg-slate-950/50">
          {QUICK_REF_GROUPS.map((group) => {
            const active = group.id === activeGroup?.id;
            const topicMeta = TOPIC_META[group.topic];
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroupId(group.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-teal-700 bg-teal-700 text-white shadow-xs dark:border-teal-500 dark:bg-teal-600 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-700 dark:hover:bg-slate-800'
                }`}
              >
                <span className="font-mono text-[10px] opacity-85">Ch.{topicMeta.chapter}</span>
                <span>{topicMeta.shortLabel}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {group.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        {activeGroup && (
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                      TOPIC_META[activeGroup.topic].badgeClass
                    }`}
                  >
                    {TOPIC_META[activeGroup.topic].label}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {activeGroup.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {activeGroup.subtitle}
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {activeGroup.items.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {item.examRefs.map((ref) => (
                        <span
                          key={ref}
                          className="rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-teal-900 dark:border-teal-800/80 dark:bg-teal-950/60 dark:text-teal-300"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>

                  {item.condition && (
                    <div className="mt-2 inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/70 px-2.5 py-1 text-xs text-sky-900 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-sky-200">
                      <span className="font-bold">Điều kiện:</span>
                      <MathBlock latex={item.condition} />
                    </div>
                  )}

                  <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                    <MathBlock latex={item.latex} display />
                  </div>

                  {item.note && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-200">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>
                        <strong className="font-bold">Lưu ý bẫy thi: </strong>
                        <MathText text={item.note} />
                      </span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
