import { ChapterBankItem, ChapterNum, ExamSet, Question } from '../types';
import { CHAPTER_META } from './constants';
import { OFFICIAL_FINAL_EXAMS } from './exams';
import { SBT_ALL_QUESTIONS } from './sbt';
import { SBT_EXAM_MATCH_BY_KEY } from './sbtExamMatches';

const CHAPTERS: readonly ChapterNum[] = [1, 2, 3, 4, 5];

function normalizeTextForFingerprint(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^\([^)]+\)\s*/, '')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\$|\\left|\\right|\\displaystyle|\\dfrac|\\frac/g, '')
    .replace(/[^a-z0-9à-ỹ]+/g, '');
}

function questionFingerprint(q: Question): string {
  const stem = normalizeTextForFingerprint(q.text);
  const opts = [...q.options].map(normalizeTextForFingerprint).sort().join('|');
  return `${stem}::${opts}`;
}

function extractSourceTags(exam: ExamSet, q: Question): string[] {
  if (q.examSource) {
    return [q.examSource.trim()];
  }
  return [exam.code];
}

function formatMergedSourceLabel(tags: string[]): string {
  const unique = Array.from(new Set(tags));
  return unique.join(' & ');
}

interface OfficialGroup {
  item: ChapterBankItem;
  sourceTags: string[];
}

const officialByFingerprint = new Map<string, OfficialGroup>();
const orderedOfficialGroups: OfficialGroup[] = [];

for (const exam of OFFICIAL_FINAL_EXAMS) {
  for (const q of exam.questions) {
    const fp = questionFingerprint(q);
    const tags = extractSourceTags(exam, q);
    const existing = officialByFingerprint.get(fp);

    if (existing) {
      for (const t of tags) {
        if (!existing.sourceTags.includes(t)) {
          existing.sourceTags.push(t);
        }
      }
      const mergedLabel = formatMergedSourceLabel(existing.sourceTags);
      existing.item.sourceLabel = mergedLabel;
      existing.item.question = {
        ...existing.item.question,
        examSource: mergedLabel,
        imageUrl: existing.item.question.imageUrl ?? q.imageUrl,
      };
    } else {
      const sourceLabel = formatMergedSourceLabel(tags);
      const patternTag = q.patternTag || CHAPTER_META[q.chapter].shortTitle;
      const group: OfficialGroup = {
        sourceTags: [...tags],
        item: {
          id: q.id,
          chapter: q.chapter,
          source: 'official-exam',
          sourceLabel,
          language: exam.language,
          patternTag,
          question: {
            ...q,
            patternTag,
            examSource: sourceLabel,
          },
        },
      };
      officialByFingerprint.set(fp, group);
      orderedOfficialGroups.push(group);
    }
  }
}

const OFFICIAL_BANK_ITEMS: ChapterBankItem[] = orderedOfficialGroups.map((g) => g.item);

const SBT_BANK_ITEMS: ChapterBankItem[] = SBT_ALL_QUESTIONS.map((q) => {
  const sbtMatch = SBT_EXAM_MATCH_BY_KEY[q.sbtKey];
  const patternTag = q.patternTag || sbtMatch?.patternTag || CHAPTER_META[q.chapter].shortTitle;
  return {
    id: q.id,
    chapter: q.chapter,
    source: 'sbt',
    sourceLabel: `Giáo trình GT1 (${q.sbtKey})`,
    language: 'vi',
    patternTag,
    question: {
      ...q,
      patternTag,
      examSource: `Giáo trình GT1 (${q.sbtKey})`,
    },
    sbtMatch,
  };
});

export const CHAPTER_BANK_ITEMS: ChapterBankItem[] = [
  ...OFFICIAL_BANK_ITEMS,
  ...SBT_BANK_ITEMS,
];

export const CHAPTER_BANK_BY_CHAPTER: Record<ChapterNum, ChapterBankItem[]> = {
  1: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 1),
  2: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 2),
  3: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 3),
  4: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 4),
  5: CHAPTER_BANK_ITEMS.filter((it) => it.chapter === 5),
};

export const CHAPTER_BANK_EXAMS: ExamSet[] = CHAPTERS.map((ch) => {
  const items = CHAPTER_BANK_BY_CHAPTER[ch];
  const officialCount = items.filter((it) => it.source === 'official-exam').length;
  const sbtCount = items.filter((it) => it.source === 'sbt').length;
  const meta = CHAPTER_META[ch];
  return {
    id: `bank-ch${ch}`,
    code: `ÔN CH.${ch}`,
    title: `Tổng ôn ${meta.title}`,
    subtitle: `${items.length} câu (${officialCount} đề thi thật + ${sbtCount} SBT ra thi) • ${meta.shortTitle}`,
    durationMinutes: Math.max(30, Math.ceil(items.length * 1.6)),
    language: 'vi',
    category: 'distilled',
    sourceNote: 'Tổng hợp Đề thi Cuối kỳ HCMUT (Đại trà + OISP/AP) & Giáo trình GT1 đã ra thi',
    questions: items.map((it) => it.question),
  };
});

const rawOfficialTotal = OFFICIAL_FINAL_EXAMS.reduce((sum, e) => sum + e.questions.length, 0);

export const CHAPTER_BANK_STATS = {
  total: CHAPTER_BANK_ITEMS.length,
  officialCount: OFFICIAL_BANK_ITEMS.length,
  sbtCount: SBT_BANK_ITEMS.length,
  rawOfficialCount: rawOfficialTotal,
  dedupedMergedCount: rawOfficialTotal - OFFICIAL_BANK_ITEMS.length,
  byChapter: CHAPTERS.map((ch) => {
    const items = CHAPTER_BANK_BY_CHAPTER[ch];
    const officialCount = items.filter((it) => it.source === 'official-exam').length;
    const sbtCount = items.filter((it) => it.source === 'sbt').length;
    const viCount = items.filter((it) => it.language === 'vi').length;
    const enCount = items.filter((it) => it.language === 'en').length;
    return {
      chapter: ch,
      total: items.length,
      officialCount,
      sbtCount,
      viCount,
      enCount,
    };
  }),
};
