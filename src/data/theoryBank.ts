import {
  ChapterBankItem,
  ChapterNum,
  ExamSet,
  Question,
  TheoryQuestionItem,
  TheoryRepeatTier,
} from '../types';
import { CHAPTER_META } from './constants';
import { CHAPTER_BANK_ITEMS } from './chapterExamBank';
import { THEORY_EXTRA_ITEMS } from './theoryExtra';

const CHAPTERS: readonly ChapterNum[] = [1, 2, 3, 4, 5];

/**
 * Danh sách các câu hỏi lý thuyết / nhận diện dạng nhanh (không tính toán dài dòng)
 * trích trực tiếp từ các đề thi chính thức và Giáo trình đã ra thi trong `CHAPTER_BANK_ITEMS`.
 */
const WHITELIST_CB_IDS: ReadonlySet<string> = new Set([
  // === Ch. 1: Hàm số, Giới hạn, VCB & Taylor ===
  'gt-hk233-6',
  'gt-hk261d-1',
  'gt-hk261d-2',
  'gt-hk251c2-5',
  'gt-ap261-1',
  'gt-oisp243-3',
  'gt-oisp243-21',
  'sbt-gt-1-4',
  'sbt-gt-1-5',

  // === Ch. 2: Đạo hàm, Tiệm cận, Tham số & Nhận diện đồ thị ===
  'gt-hk251c1-1',
  'gt-hk251c2-9',
  'gt-hk251c2-11',
  'gt-oisp251-14',
  'gt-hk233-3',
  'gt-hk241c2-4',
  'gt-oisp241-4',
  'gt-oisp243-15',
  'gt-hk261d-5',
  'sbt-gt-2-8',

  // === Ch. 3: FTC, Phân thức hữu tỉ, Riemann, MVT & TPSR ===
  'gt-hk243-14',
  'gt-hk241c1-6',
  'gt-hk241c1-7',
  'gt-hk241c2-7',
  'gt-oisp241-7',
  'gt-hk251c2-3',
  'gt-hk261d-14',
  'gt-ap261-22',
  'sbt-gt-3-5',
  'sbt-gt-3-9',

  // === Ch. 4: Nhận diện & thiết lập công thức Ứng dụng Tích phân ===
  'gt-hk241c1-13',
  'gt-hk241c2-12',
  'gt-oisp241-12',
  'gt-hk261d-20',

  // === Ch. 5: Nhận diện đồ thị nghiệm PTVP, dạng PT & Hệ số bất định ===
  'gt-hk251c1-14',
  'gt-hk251c1-20',
  'gt-hk251c1-21',
  'gt-hk251c2-12',
  'gt-hk251c2-20',
  'gt-hk251c2-21',
  'gt-hk241c2-18',
  'gt-oisp241-18',
  'gt-oisp251-15',
  'gt-oisp251-20',
  'gt-oisp251-21',
  'gt-hk243-8',
  'gt-hk243-12',
  'gt-hk241c1-15',
  'gt-hk241c1-16',
  'gt-hk241c1-19',
  'gt-hk241c1-22',
  'gt-hk241c2-15',
  'gt-hk241c2-16',
  'gt-hk241c2-19',
  'gt-oisp241-15',
  'gt-oisp241-16',
  'gt-oisp241-19',
  'gt-oisp243-6',
  'gt-oisp243-22',
  'gt-hk233-17',
  'gt-hk233-19',
  'gt-hk261d-24',
]);

/**
 * Bổ sung đối chiếu số đề chứng minh cho các câu lý thuyết từ đề thi chính thức.
 */
const OFFICIAL_THEORY_EXTRA_REFS: Record<string, { tier?: TheoryRepeatTier; refs: string[] }> = {
  'gt-hk251c1-1': { tier: 'very-high', refs: ['HK251 Ca 1 Câu 1', 'HK251 OISP Q14', 'HK251 Ca 2 Câu 9'] },
  'gt-hk251c2-9': { tier: 'very-high', refs: ['HK251 Ca 2 Câu 9', 'GT Bài 3.8.17'] },
  'gt-hk251c1-14': { tier: 'very-high', refs: ['HK251 Ca 1 Câu 14', 'HK251 OISP Q15', 'HK251 Ca 2 Câu 12'] },
  'gt-hk251c2-12': { tier: 'very-high', refs: ['HK251 Ca 2 Câu 12', 'HK241 Ca 2 Câu 18'] },
  'gt-hk241c1-15': { tier: 'very-high', refs: ['HK241 Ca 1 Câu 15', 'HK233 Câu 17'] },
  'gt-hk241c2-18': { tier: 'very-high', refs: ['HK241 Ca 2 Câu 18', 'HK241 OISP Q18'] },
  'gt-hk233-17': { tier: 'high', refs: ['HK233 Câu 17', 'HK251 Ca 1 Câu 14'] },
  'gt-hk241c1-6': { tier: 'very-high', refs: ['HK241 Ca 1 Câu 6', 'HK251 Ca 2 Câu 3', 'HK253 MH Câu 14'] },
  'gt-hk251c2-3': { tier: 'very-high', refs: ['HK251 Ca 2 Câu 3', 'HK241 Ca 1 Câu 6'] },
  'gt-hk261d-14': { tier: 'high', refs: ['HK253 MH Câu 14', 'HK251 Ca 2 Câu 3'] },
  'gt-hk241c2-16': { tier: 'very-high', refs: ['HK241 Ca 2 Câu 16', 'HK241 OISP Q16', 'HK243 OISP Q6'] },
  'gt-oisp241-16': { tier: 'very-high', refs: ['HK241 OISP Q16', 'HK241 Ca 2 Câu 16'] },
  'gt-oisp243-6': { tier: 'very-high', refs: ['HK243 OISP Q6', 'HK233 Câu 12'] },
  'gt-hk251c1-21': { tier: 'very-high', refs: ['HK251 Ca 1 Câu 21', 'HK251 OISP Q21', 'HK251 Ca 2 Câu 21'] },
  'gt-hk251c2-21': { tier: 'very-high', refs: ['HK251 Ca 2 Câu 21', 'HK251 Ca 1 Câu 21'] },
  'gt-ap261-22': { tier: 'very-high', refs: ['AP HK261 Q22', 'HK251 Ca 1 Câu 2', 'GT 4.11.5'] },
  'gt-hk243-14': { tier: 'high', refs: ['HK243 2432 Câu 14', 'AP HK261 Q13'] },
  'gt-hk241c1-13': { tier: 'very-high', refs: ['HK241 Ca 1 Câu 13', 'HK241 Ca 2 Câu 12', 'HK241 OISP Q12'] },
  'gt-hk241c2-12': { tier: 'very-high', refs: ['HK241 Ca 2 Câu 12', 'HK241 OISP Q12'] },
  'gt-hk261d-24': { tier: 'very-high', refs: ['HK253 MH', 'HK251 Ca 1 Câu 14', 'HK233 Câu 17'] },
};

function tierRank(t: TheoryRepeatTier): number {
  if (t === 'very-high') return 3;
  if (t === 'high') return 2;
  return 1;
}

function upgradeTierByRefs(base: TheoryRepeatTier, refsCount: number): TheoryRepeatTier {
  if (refsCount >= 3) return 'very-high';
  if (refsCount >= 2 && tierRank(base) < 2) return 'high';
  return base;
}

function normalizeForDedup(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^\([^)]+\)\s*/, '')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\$|\\left|\\right|\\displaystyle|\\dfrac|\\frac/g, '')
    .replace(/[^a-z0-9à-ỹ]+/g, '');
}

function questionFingerprint(q: Question): string {
  const stem = normalizeForDedup(q.text);
  const opts = [...q.options].map(normalizeForDedup).sort().join('|');
  return `${stem}::${opts}`;
}

function convertCbItemToTheoryItem(item: ChapterBankItem): TheoryQuestionItem {
  const q = item.question;
  if (item.source === 'sbt') {
    const refs = item.sbtMatch?.examRefs ?? [item.sourceLabel];
    const freq = item.sbtMatch?.frequency;
    const baseTier: TheoryRepeatTier =
      freq === 'very-high' ? 'very-high' : freq === 'high' ? 'high' : 'tested';
    const repeatTier = upgradeTierByRefs(baseTier, refs.length);
    return {
      id: item.id,
      chapter: item.chapter,
      topic: q.topic,
      repeatTier,
      examRefs: Array.from(new Set(refs)),
      language: item.language,
      sourceLabel: item.sourceLabel,
      question: q,
    };
  }

  const override = OFFICIAL_THEORY_EXTRA_REFS[item.id];
  const baseRefs = item.sourceLabel
    .split('&')
    .map((s) => s.trim())
    .filter(Boolean);
  const mergedRefs = Array.from(new Set([...(override?.refs ?? []), ...baseRefs]));
  const baseTier = override?.tier ?? 'tested';
  const repeatTier = upgradeTierByRefs(baseTier, mergedRefs.length);

  return {
    id: item.id,
    chapter: item.chapter,
    topic: q.topic,
    repeatTier,
    examRefs: mergedRefs.length > 0 ? mergedRefs : [item.sourceLabel],
    language: item.language,
    sourceLabel: item.sourceLabel,
    question: q,
  };
}

function buildMergedTheoryItems(): TheoryQuestionItem[] {
  const result: TheoryQuestionItem[] = [];
  const byFingerprint = new Map<string, TheoryQuestionItem>();

  const upsert = (incoming: TheoryQuestionItem) => {
    const fp = questionFingerprint(incoming.question);
    const existing = byFingerprint.get(fp);
    if (existing) {
      const mergedRefs = Array.from(new Set([...existing.examRefs, ...incoming.examRefs]));
      const higherBase =
        tierRank(incoming.repeatTier) > tierRank(existing.repeatTier)
          ? incoming.repeatTier
          : existing.repeatTier;
      existing.examRefs = mergedRefs;
      existing.repeatTier = upgradeTierByRefs(higherBase, mergedRefs.length);
      return;
    }
    const copy: TheoryQuestionItem = {
      ...incoming,
      examRefs: [...incoming.examRefs],
    };
    byFingerprint.set(fp, copy);
    result.push(copy);
  };

  for (const extraItem of THEORY_EXTRA_ITEMS) {
    upsert(extraItem);
  }

  for (const cbItem of CHAPTER_BANK_ITEMS) {
    if (!WHITELIST_CB_IDS.has(cbItem.id)) continue;
    upsert(convertCbItemToTheoryItem(cbItem));
  }

  return result;
}

export const THEORY_ITEMS: TheoryQuestionItem[] = buildMergedTheoryItems();

export const THEORY_QUESTIONS: Question[] = THEORY_ITEMS.map((item) => item.question);

export const THEORY_BY_CHAPTER: Record<ChapterNum, TheoryQuestionItem[]> = {
  1: THEORY_ITEMS.filter((it) => it.chapter === 1),
  2: THEORY_ITEMS.filter((it) => it.chapter === 2),
  3: THEORY_ITEMS.filter((it) => it.chapter === 3),
  4: THEORY_ITEMS.filter((it) => it.chapter === 4),
  5: THEORY_ITEMS.filter((it) => it.chapter === 5),
};

export const THEORY_CHAPTER_EXAMS: ExamSet[] = CHAPTERS.map((ch) => {
  const items = THEORY_BY_CHAPTER[ch];
  const hotCount = items.filter(
    (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
  ).length;
  const meta = CHAPTER_META[ch];
  return {
    id: `theory-ch${ch}`,
    code: `LT CH.${ch}`,
    title: `Lý thuyết ${meta.title}`,
    subtitle: `${items.length} câu lý thuyết & nhận diện (${hotCount} câu hay lặp lại) • ${meta.shortTitle}`,
    durationMinutes: Math.max(12, Math.ceil(items.length * 0.6)),
    language: 'vi',
    category: 'distilled',
    sourceNote: 'Ngân hàng Lý thuyết & Nhận diện dạng nhanh trích từ đề thi HCMUT & Giáo trình GT1',
    questions: items.map((it) => it.question),
  };
});

const HOT_THEORY_ITEMS = THEORY_ITEMS.filter(
  (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
);

export const THEORY_HOT_EXAM: ExamSet = {
  id: 'theory-hot',
  code: 'LT HOT',
  title: 'Bộ Lý Thuyết & Nhận Diện Hay Ra Thi Nhất (Ch. 1–5)',
  subtitle: `${HOT_THEORY_ITEMS.length} câu lý thuyết & bẫy nhận diện lặp lại nhiều nhất qua các kỳ thi HCMUT`,
  durationMinutes: Math.max(20, Math.ceil(HOT_THEORY_ITEMS.length * 0.6)),
  language: 'vi',
  category: 'distilled',
  sourceNote: 'Tuyển chọn các câu lý thuyết & nhận diện dạng lặp lại nhiều kỳ (Đại trà & OISP)',
  questions: HOT_THEORY_ITEMS.map((it) => it.question),
};

export const THEORY_STATS: {
  total: number;
  veryHighCount: number;
  highCount: number;
  testedCount: number;
  byChapter: { chapter: ChapterNum; total: number; hotCount: number }[];
} = {
  total: THEORY_ITEMS.length,
  veryHighCount: THEORY_ITEMS.filter((it) => it.repeatTier === 'very-high').length,
  highCount: THEORY_ITEMS.filter((it) => it.repeatTier === 'high').length,
  testedCount: THEORY_ITEMS.filter((it) => it.repeatTier === 'tested').length,
  byChapter: CHAPTERS.map((ch) => {
    const items = THEORY_BY_CHAPTER[ch];
    const hotCount = items.filter(
      (it) => it.repeatTier === 'very-high' || it.repeatTier === 'high'
    ).length;
    return {
      chapter: ch,
      total: items.length,
      hotCount,
    };
  }),
};
