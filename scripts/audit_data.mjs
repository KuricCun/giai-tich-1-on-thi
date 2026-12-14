import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';
import ts from 'typescript';
import katex from 'katex';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'src');
const PUBLIC = path.join(ROOT, 'public');
const requireFromRoot = createRequire(import.meta.url);

// Lightweight TypeScript CJS module loader so audit_data.mjs imports real src/data/* directly
const moduleCache = new Map();

function loadTsModule(filePath) {
  const resolved = resolveTsPath(filePath);
  if (moduleCache.has(resolved)) {
    return moduleCache.get(resolved).exports;
  }

  const raw = fs.readFileSync(resolved, 'utf8');
  const transpiled = ts.transpileModule(raw, {
    fileName: resolved,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;

  const mod = { exports: {} };
  moduleCache.set(resolved, mod);

  const localRequire = (spec) => {
    if (spec.startsWith('.')) {
      return loadTsModule(path.resolve(path.dirname(resolved), spec));
    }
    return requireFromRoot(spec);
  };

  const fn = new vm.Script(
    `(function(exports, require, module, __filename, __dirname) {\n${transpiled}\n})`,
    { filename: resolved }
  ).runInThisContext();
  fn(mod.exports, localRequire, mod, resolved, path.dirname(resolved));
  return mod.exports;
}

function resolveTsPath(target) {
  const candidates = [
    target,
    `${target}.ts`,
    `${target}.tsx`,
    path.join(target, 'index.ts'),
    path.join(target, 'index.tsx'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  throw new Error(`Cannot resolve TS module: ${target}`);
}

const errors = [];
const warnings = [];

function checkControlChars(label, str) {
  // Check for accidental JS escape sequences like \f (\x0c), \b (\x08), \r (\x0d), \t (\x09)
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(str)) {
    errors.push(`[ControlChar] ${label} contains unexpected control character: ${JSON.stringify(str.slice(0, 120))}`);
  }
}

function validateKatexInText(label, text) {
  if (typeof text !== 'string') {
    errors.push(`[Type] ${label} is not a string`);
    return;
  }
  checkControlChars(label, text);

  // Extract $$...$$ and $...$
  const tokens = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 2;
      continue;
    }
    if (text.startsWith('$$', i)) {
      const end = text.indexOf('$$', i + 2);
      if (end === -1) {
        errors.push(`[Delimiter] ${label}: unclosed $$ display math`);
        return;
      }
      tokens.push({ display: true, latex: text.slice(i + 2, end) });
      i = end + 2;
    } else if (text[i] === '$') {
      let end = i + 1;
      while (end < text.length) {
        if (text[end] === '\\' && text[end + 1] === '$') {
          end += 2;
          continue;
        }
        if (text[end] === '$') break;
        end += 1;
      }
      if (end >= text.length) {
        errors.push(`[Delimiter] ${label}: unclosed $ inline math in ${JSON.stringify(text.slice(i, i + 80))}`);
        return;
      }
      tokens.push({ display: false, latex: text.slice(i + 1, end) });
      i = end + 1;
    } else {
      i += 1;
    }
  }

  for (const tok of tokens) {
    try {
      katex.renderToString(tok.latex, {
        displayMode: tok.display,
        throwOnError: true,
        strict: false,
      });
    } catch (err) {
      errors.push(`[KaTeX] ${label}: "${tok.latex}" -> ${err.message}`);
    }
  }
}

function validateRawLatex(label, latex) {
  checkControlChars(label, latex);
  try {
    katex.renderToString(latex, {
      displayMode: false,
      throwOnError: true,
      strict: false,
    });
  } catch (err) {
    errors.push(`[KaTeX-Raw] ${label}: "${latex}" -> ${err.message}`);
  }
}

const CHAPTER_TO_TOPIC = {
  1: 'limits',
  2: 'derivatives',
  3: 'integrals',
  4: 'applications',
  5: 'ode',
};

// Load data modules
const { QUICK_REF_GROUPS } = loadTsModule(path.join(SRC, 'data/constants'));
const { ALL_EXAMS, ALL_QUESTIONS } = loadTsModule(path.join(SRC, 'data/exams'));
const { SBT_ALL_QUESTIONS } = loadTsModule(path.join(SRC, 'data/sbt'));
const { SBT_EXAM_MATCHES, SBT_EXAM_TESTED_KEYS } = loadTsModule(path.join(SRC, 'data/sbtExamMatches'));
const { SBT_SECTIONS, TOTAL_SBT_PROBLEMS } = loadTsModule(path.join(SRC, 'data/sbtChecklist'));
const { CHAPTER_BANK_ITEMS } = loadTsModule(path.join(SRC, 'data/chapterExamBank'));
const { THEORY_ITEMS } = loadTsModule(path.join(SRC, 'data/theoryBank'));
const {
  OISP_TRANSLATION_ITEMS,
  OISP_GLOSSARY,
  OISP_CONFUSABLE_PAIRS,
} = loadTsModule(path.join(SRC, 'data/oispData'));
const { QUESTION_TRANSLATIONS } = loadTsModule(path.join(SRC, 'data/translations'));

// 1. Check unique IDs across exams & SBT & theoryExtra
const seenExamIds = new Set();
for (const q of ALL_QUESTIONS) {
  if (seenExamIds.has(q.id)) {
    errors.push(`[DupID] Duplicate exam question ID: ${q.id}`);
  }
  seenExamIds.add(q.id);
}

const seenSbtIds = new Set();
const seenSbtKeys = new Set();
for (const q of SBT_ALL_QUESTIONS) {
  if (seenSbtIds.has(q.id)) {
    errors.push(`[DupID] Duplicate SBT ID: ${q.id}`);
  }
  if (seenSbtKeys.has(q.sbtKey)) {
    errors.push(`[DupKey] Duplicate sbtKey: ${q.sbtKey}`);
  }
  if (seenExamIds.has(q.id)) {
    errors.push(`[DupID] SBT ID collides with Exam ID: ${q.id}`);
  }
  seenSbtIds.add(q.id);
  seenSbtKeys.add(q.sbtKey);
}

const seenCbIds = new Set();
for (const item of CHAPTER_BANK_ITEMS) {
  if (seenCbIds.has(item.id)) {
    errors.push(`[DupID] Duplicate CHAPTER_BANK_ITEMS ID: ${item.id}`);
  }
  seenCbIds.add(item.id);
}

const seenTheoryIds = new Set();
for (const item of THEORY_ITEMS) {
  if (seenTheoryIds.has(item.id)) {
    errors.push(`[DupID] Duplicate THEORY_ITEMS ID: ${item.id}`);
  }
  seenTheoryIds.add(item.id);
}

// 2. Validate every Question object, images, KaTeX, and Translations
const allUniqueQuestions = new Map();
for (const exam of ALL_EXAMS) {
  for (const q of exam.questions) {
    allUniqueQuestions.set(q.id, { q, expectedTransLang: exam.language === 'vi' ? 'en' : 'vi' });
  }
}
for (const q of SBT_ALL_QUESTIONS) {
  allUniqueQuestions.set(q.id, { q, expectedTransLang: 'en' });
}
for (const item of THEORY_ITEMS) {
  if (!allUniqueQuestions.has(item.question.id)) {
    allUniqueQuestions.set(item.question.id, {
      q: item.question,
      expectedTransLang: item.language === 'vi' ? 'en' : 'vi',
    });
  }
}

let imageCount = 0;
const checkedImages = new Set();

for (const [id, { q, expectedTransLang }] of allUniqueQuestions.entries()) {
  if (CHAPTER_TO_TOPIC[q.chapter] !== q.topic) {
    errors.push(`[ChapterTopic] ${id}: chapter=${q.chapter} does not match topic=${q.topic}`);
  }
  if (!Array.isArray(q.options) || q.options.length < 4 || q.options.length > 5) {
    errors.push(`[OptionsLen] ${id}: expected 4 or 5 options, got ${q.options?.length}`);
  }
  if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
    errors.push(`[CorrectIndex] ${id}: invalid correctIndex ${q.correctIndex} for ${q.options.length} options`);
  }

  validateKatexInText(`${id}.text`, q.text);
  q.options.forEach((opt, idx) => validateKatexInText(`${id}.options[${idx}]`, opt));
  validateKatexInText(`${id}.explanation`, q.explanation);

  if (q.imageUrl) {
    const rel = q.imageUrl.includes('/') ? q.imageUrl : `sbt-figs/${q.imageUrl}`;
    const imgPath = path.join(PUBLIC, rel);
    if (!fs.existsSync(imgPath) || fs.statSync(imgPath).size === 0) {
      errors.push(`[MissingImage] ${id}: ${imgPath} does not exist or is empty`);
    } else if (!checkedImages.has(imgPath)) {
      checkedImages.add(imgPath);
      imageCount += 1;
    }
  }

  // Translation check
  const tr = QUESTION_TRANSLATIONS[id];
  if (!tr) {
    errors.push(`[MissingTranslation] ${id} has no entry in QUESTION_TRANSLATIONS`);
  } else {
    if (tr.lang !== expectedTransLang) {
      errors.push(`[TransLang] ${id}: expected lang=${expectedTransLang}, got ${tr.lang}`);
    }
    if (!tr.text || tr.text.trim().length < 3) {
      errors.push(`[EmptyTranslation] ${id}.text is empty`);
    }
    if (!Array.isArray(tr.options) || tr.options.length !== q.options.length) {
      errors.push(
        `[TransOptionsLen] ${id}: expected ${q.options.length} translated options, got ${tr.options?.length}`
      );
    } else {
      validateKatexInText(`${id}.tr.text`, tr.text);
      tr.options.forEach((opt, idx) => validateKatexInText(`${id}.tr.options[${idx}]`, opt));
    }
  }
}

// 3. Proof exam code checks (100% Theory, SBT, QuickRef have examRefs)
for (const item of THEORY_ITEMS) {
  if (!Array.isArray(item.examRefs) || item.examRefs.length === 0) {
    errors.push(`[MissingExamRef] Theory item ${item.id} has empty examRefs`);
  }
}

for (const m of SBT_EXAM_MATCHES) {
  if (!Array.isArray(m.examRefs) || m.examRefs.length === 0) {
    errors.push(`[MissingExamRef] SBT match ${m.sbtKey} has empty examRefs`);
  }
  if (!seenSbtKeys.has(m.sbtKey)) {
    warnings.push(`[SbtMismatch] SBT match key ${m.sbtKey} not in SBT_ALL_QUESTIONS`);
  }
}

for (const q of SBT_ALL_QUESTIONS) {
  if (!SBT_EXAM_TESTED_KEYS.has(q.sbtKey)) {
    errors.push(`[MissingSbtMatch] SBT question ${q.sbtKey} missing in SBT_EXAM_TESTED_KEYS`);
  }
}

const checklistKeys = new Set(SBT_SECTIONS.flatMap((s) => s.sbtKeys));
if (TOTAL_SBT_PROBLEMS !== SBT_ALL_QUESTIONS.length) {
  errors.push(`[ChecklistCount] TOTAL_SBT_PROBLEMS=${TOTAL_SBT_PROBLEMS} != SBT_ALL_QUESTIONS.length=${SBT_ALL_QUESTIONS.length}`);
}
for (const k of seenSbtKeys) {
  if (!checklistKeys.has(k)) {
    errors.push(`[MissingChecklistKey] SBT key ${k} missing in SBT_SECTIONS`);
  }
}

for (const grp of QUICK_REF_GROUPS) {
  for (const item of grp.items) {
    if (!Array.isArray(item.examRefs) || item.examRefs.length === 0) {
      errors.push(`[MissingExamRef] QuickRef item ${item.id} has empty examRefs`);
    }
    validateRawLatex(`quickref.${item.id}.latex`, item.latex);
    if (item.condition) validateRawLatex(`quickref.${item.id}.condition`, item.condition);
    if (item.note) validateKatexInText(`quickref.${item.id}.note`, item.note);
  }
}

// 4. OISP data check
for (const item of OISP_TRANSLATION_ITEMS) {
  validateKatexInText(`oisp.${item.id}.enText`, item.enText);
  validateKatexInText(`oisp.${item.id}.viTranslation`, item.viTranslation);
  validateRawLatex(`oisp.${item.id}.keyFormulaLatex`, item.keyFormulaLatex);
  for (const kw of item.keywords) {
    const plainEn = item.enText.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, ' ');
    if (!plainEn.toLowerCase().includes(kw.term.toLowerCase())) {
      warnings.push(`[OispKeyword] ${item.id}: keyword "${kw.term}" not found outside math in enText`);
    }
  }
}
for (const g of OISP_GLOSSARY) {
  if (g.symbol) validateKatexInText(`oisp.glossary.${g.id}.symbol`, g.symbol);
  if (g.trap) validateKatexInText(`oisp.glossary.${g.id}.trap`, g.trap);
}
for (const p of OISP_CONFUSABLE_PAIRS) {
  validateKatexInText(`oisp.pair.${p.id}.note`, p.examTrapNote);
}

console.log('=== GIẢI TÍCH 1 MASTER DATA AUDIT ===');
console.log(`Exams: ${ALL_EXAMS.length} (${ALL_QUESTIONS.length} questions)`);
console.log(`Tested SBT exercises: ${SBT_ALL_QUESTIONS.length}`);
console.log(`Chapter Bank (deduped official + SBT): ${CHAPTER_BANK_ITEMS.length}`);
console.log(`Theory & Recognition items: ${THEORY_ITEMS.length}`);
console.log(`Unique audited questions: ${allUniqueQuestions.size}`);
console.log(`Verified cropped PNG figures: ${imageCount}`);
console.log(`Translation entries: ${Object.keys(QUESTION_TRANSLATIONS).length}`);
console.log(`OISP translation items / glossary / pairs: ${OISP_TRANSLATION_ITEMS.length} / ${OISP_GLOSSARY.length} / ${OISP_CONFUSABLE_PAIRS.length}`);
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.log('  WARN:', w);
console.log(`Errors: ${errors.length}`);
for (const e of errors) console.error('  ERR:', e);

if (errors.length > 0) {
  process.exit(1);
}
