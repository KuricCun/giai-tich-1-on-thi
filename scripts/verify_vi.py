"""Verification script for Vietnamese Calculus 1 (MT1003) exam data files."""
import os
import re
import sys
import difflib

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
EXAMS_DIR = os.path.join(ROOT, 'src', 'data', 'exams')
PUBLIC_DIR = os.path.join(ROOT, 'public')

EXPECTED_FILES = [
    ('examHk251Ca1.ts', 'EXAM_HK251_CA1', 'gt-hk251c1-', 'official-vi', 22, 4),
    ('examHk251Ca2.ts', 'EXAM_HK251_CA2', 'gt-hk251c2-', 'official-vi', 22, 4),
    ('examHk243.ts', 'EXAM_HK243', 'gt-hk243-', 'official-vi', 22, 5),
    ('examHk241Ca1.ts', 'EXAM_HK241_CA1', 'gt-hk241c1-', 'official-vi', 22, 5),
    ('examHk241Ca2.ts', 'EXAM_HK241_CA2', 'gt-hk241c2-', 'official-vi', 22, 5),
    ('examHk233.ts', 'EXAM_HK233', 'gt-hk233-', 'official-vi', 20, 5),
    ('examHk231.ts', 'EXAM_HK231', 'gt-hk231-', 'official-vi', 16, None),
    ('examHk261Distilled.ts', 'EXAM_HK261_DISTILLED', 'gt-hk261d-', 'distilled', None, 4),
]

CHAPTER_TOPIC = {
    1: 'limits',
    2: 'derivatives',
    3: 'integrals',
    4: 'applications',
    5: 'ode',
}

# Check for unescaped control chars inside TS single-quoted strings
# e.g. raw \f (\frac written as \frac in TS single-quoted string), \t (\tan, \text), \r (\right), \b (\beta), \n (if unintended before LaTeX commands like \nu, \nabla, \neq)
BAD_LATEX_ESCAPES = [
    (r'(?<!\\)\\f(rac|orall)', 'Unescaped \\frac/\\forall'),
    (r'(?<!\\)\\t(ext|an|heta|imes|o|riangle|ilde)', 'Unescaped \\text/\\tan/\\theta/\\times/\\to'),
    (r'(?<!\\)\\r(ight|ho|angle)', 'Unescaped \\right/\\rho'),
    (r'(?<!\\)\\b(eta|egin|ar|inom|ig)', 'Unescaped \\beta/\\begin/\\bar/\\binom'),
    (r'(?<!\\)\\n(eq|abla|u|ot)', 'Unescaped \\neq/\\nabla/\\nu/\\not (ambiguous with newline \\n)'),
]


def check_file(fname, export_name, prefix, expected_cat, expected_qcount, expected_opt_len):
    path = os.path.join(EXAMS_DIR, fname)
    errors = []
    warnings = []
    if not os.path.exists(path):
        return [f'MISSING FILE: {fname}'], [], []

    with open(path, 'r', encoding='utf-8') as f:
        src = f.read()

    if f'export const {export_name}: ExamSet' not in src:
        errors.append(f'Missing `export const {export_name}: ExamSet`')

    if f"category: '{expected_cat}'" not in src:
        errors.append(f"Expected category: '{expected_cat}'")

    if "language: 'vi'" not in src:
        errors.append("Expected language: 'vi'")

    # Check raw control characters (ASCII < 32 except \n, \r, \t? Wait: literal tab or formfeed/backspace in file)
    for idx, ch in enumerate(src):
        if ord(ch) < 32 and ch not in ('\n', '\r'):
            errors.append(f'Raw control char ord={ord(ch)} at offset {idx}')
            break

    # Check single-backslash LaTeX escapes in TS source (in TS source, valid escaped backslash is \\)
    for pat, desc in BAD_LATEX_ESCAPES:
        m = re.search(pat, src)
        if m:
            line_no = src[:m.start()].count('\n') + 1
            errors.append(f'{desc} at line {line_no}: {m.group(0)!r}')

    # Parse question objects roughly via regex blocks to inspect IDs, chapters, topics, options, correctIndex, imageUrl
    ids = re.findall(r"id:\s*'(gt-[^']+)'", src)
    numbers = [int(x) for x in re.findall(r'\bnumber:\s*(\d+)', src)]
    chapters = [int(x) for x in re.findall(r'\bchapter:\s*(\d+)', src)]
    topics = re.findall(r"\btopic:\s*'([^']+)'", src)
    correct_indices = [int(x) for x in re.findall(r'\bcorrectIndex:\s*(\d+)', src)]
    image_urls = re.findall(r"imageUrl:\s*'([^']+)'", src)

    if len(ids) == 0:
        errors.append('No questions found!')
        return errors, warnings, ids

    if expected_qcount is not None and len(ids) != expected_qcount:
        errors.append(f'Expected {expected_qcount} questions, found {len(ids)}')
    if fname == 'examHk261Distilled.ts' and not (22 <= len(ids) <= 35):
        errors.append(f'Distilled exam should have 22-35 questions, found {len(ids)}')

    if len(set(ids)) != len(ids):
        errors.append('Duplicate question IDs found!')

    for qid in ids:
        if not qid.startswith(prefix):
            errors.append(f'ID {qid} does not start with {prefix}')

    if numbers != list(range(1, len(ids) + 1)):
        errors.append(f'Numbers not sequential 1..{len(ids)}: {numbers}')

    if len(chapters) != len(ids) or len(topics) != len(ids) or len(correct_indices) != len(ids):
        errors.append(
            f'Field count mismatch: ids={len(ids)}, chapters={len(chapters)}, topics={len(topics)}, correctIndex={len(correct_indices)}'
        )
    else:
        for i, (ch, tp, ci) in enumerate(zip(chapters, topics, correct_indices), 1):
            if ch not in CHAPTER_TOPIC:
                errors.append(f'Q{i}: invalid chapter {ch}')
            elif CHAPTER_TOPIC[ch] != tp:
                errors.append(f'Q{i}: chapter {ch} does not match topic {tp!r} (expected {CHAPTER_TOPIC[ch]!r})')
            if ci < 0 or ci > 4:
                errors.append(f'Q{i}: out-of-range correctIndex {ci}')

    # Check imageUrl existence
    for img in image_urls:
        if not img.startswith('exam-figs/vi-'):
            errors.append(f'imageUrl {img!r} must start with exam-figs/vi-')
        full_img = os.path.join(PUBLIC_DIR, img.replace('/', os.sep))
        if not os.path.exists(full_img):
            errors.append(f'Missing image file: {full_img}')

    # Check dollar sign parity in text, options, explanation (heuristic: count unescaped $)
    # Split lines and verify no obvious odd $ count per question field
    q_blocks = re.split(r"\n\s*\{\s*\n\s*id:\s*'gt-", src)
    for qb in q_blocks[1:]:
        qid_m = re.match(r"([^']+)'", qb)
        qid = 'gt-' + qid_m.group(1) if qid_m else '?'
        # Extract options array length
        opt_m = re.search(r'options:\s*\[(.*?)\],\s*\n\s*correctIndex:\s*(\d+)', qb, re.S)
        if opt_m:
            # Count string literals at top level of options array by finding lines or quotes
            opt_body = opt_m.group(1)
            # Evaluate single/double-quoted strings safely
            opts_found = re.findall(r"(?:'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\")", opt_body)
            ci_val = int(opt_m.group(2))
            if expected_opt_len is not None and len(opts_found) != expected_opt_len:
                warnings.append(f'{qid}: expected {expected_opt_len} options, found {len(opts_found)}')
            if len(opts_found) not in (4, 5):
                errors.append(f'{qid}: invalid options count {len(opts_found)}')
            elif ci_val >= len(opts_found):
                errors.append(f'{qid}: correctIndex {ci_val} >= len(options) {len(opts_found)}')
            for oi, o_str in enumerate(opts_found):
                # Count unescaped $
                unesc_dollars = len(re.findall(r'(?<!\\)\$', o_str))
                if unesc_dollars % 2 != 0:
                    errors.append(f'{qid} option {oi}: odd $ count ({unesc_dollars})')
        else:
            errors.append(f'{qid}: could not parse options/correctIndex')

        for field in ('text', 'explanation'):
            fm = re.search(rf"{field}:\s*\n?\s*('(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\")", qb, re.S)
            if fm:
                val = fm.group(1)
                # Remove $$ first then check single $
                tmp = val.replace('$$', '')
                d_cnt = len(re.findall(r'(?<!\\)\$', tmp))
                if d_cnt % 2 != 0:
                    errors.append(f'{qid} {field}: odd $ count ({d_cnt})')

    # Check markdown tables
    if '|---' in src or '| ---' in src:
        errors.append('Markdown table found (use KaTeX $$\\begin{array}...$$ instead)')

    return errors, warnings, (ids, image_urls)


def check_distilled_dedup():
    main_files = [f[0] for f in EXPECTED_FILES if f[0] != 'examHk261Distilled.ts']
    pat = re.compile(r"id:\s*'(gt-[^']+)'.*?text:\s*\n?\s*('(?:\\.|[^'\\])*')", re.S)
    main_qs = []
    for fn in main_files:
        p = os.path.join(EXAMS_DIR, fn)
        if os.path.exists(p):
            with open(p, 'r', encoding='utf-8') as f:
                main_qs.extend(pat.findall(f.read()))
    dp = os.path.join(EXAMS_DIR, 'examHk261Distilled.ts')
    if not os.path.exists(dp):
        return []
    with open(dp, 'r', encoding='utf-8') as f:
        dist_qs = pat.findall(f.read())
    dups = []
    for did, dtxt in dist_qs:
        for mid, mtxt in main_qs:
            r = difflib.SequenceMatcher(None, dtxt.lower(), mtxt.lower()).ratio()
            if r > 0.78:
                dups.append((did, mid, r))
    return dups


def main():
    all_errors = 0
    all_imgs = set()
    all_ids = set()
    for spec in EXPECTED_FILES:
        fname = spec[0]
        errs, warns, info = check_file(*spec)
        status = 'PASS' if not errs else 'FAIL'
        qcount = len(info[0]) if isinstance(info, tuple) else len(info)
        print(f'[{status}] {fname}: {qcount} questions, {len(errs)} errors, {len(warns)} warnings')
        for e in errs:
            print(f'   ERROR: {e}')
            all_errors += 1
        for w in warns:
            print(f'   WARN:  {w}')
        if isinstance(info, tuple):
            all_ids.update(info[0])
            all_imgs.update(os.path.basename(u) for u in info[1])

    # Check orphan vi-*.png files in public/exam-figs/
    figs_dir = os.path.join(PUBLIC_DIR, 'exam-figs')
    if os.path.isdir(figs_dir):
        disk_vi = {f for f in os.listdir(figs_dir) if f.startswith('vi-') and f.endswith('.png')}
        orphans = sorted(disk_vi - all_imgs)
        if orphans:
            print(f'[WARN] Orphan vi-*.png files not referenced in exams: {orphans}')

    dups = check_distilled_dedup()
    if dups:
        for did, mid, r in dups:
            print(f'[WARN] High similarity ({r:.2f}): {did} vs {mid}')
    else:
        print('[PASS] Deduplication check: 0 duplicates between HK261 Distilled and HK231-HK251.')

    print(f'Total unique questions verified: {len(all_ids)}, referenced vi- figs: {len(all_imgs)}')
    sys.exit(1 if all_errors else 0)


if __name__ == '__main__':
    main()
