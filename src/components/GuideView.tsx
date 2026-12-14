import React from 'react';
import {
  Compass,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Target,
  ShieldAlert,
  ArrowRight,
  BarChart3,
  BookOpen,
} from 'lucide-react';
import { ChapterNum, NavTab } from '../types';
import { CHAPTER_META, HK261_MATRIX, TOPIC_META } from '../data/constants';
import { MathText } from './MathText';

interface Props {
  onNavigate: (tab: NavTab) => void;
}

const PACING_PHASES = [
  {
    phase: 'Giai đoạn 1 (0 – 20 phút)',
    title: 'Quét nhanh 7–8 câu nhận biết & định lý cốt lõi',
    target: 'Chắc chắn ≥ 3.5 điểm nền tảng',
    colorClass:
      'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800/70 dark:bg-emerald-950/25',
    badgeClass:
      'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950',
    details:
      'Làm ngay các câu không phải biến đổi dài: đạo hàm tích phân FTC đơn giản, PTVP cấp 2 thuần nhất (giải PT đặc trưng), xấp xỉ tuyến tính, tiệm cận cơ bản, giá trị trung bình hàm số.',
  },
  {
    phase: 'Giai đoạn 2 (20 – 60 phút)',
    title: 'Xử lý 9–10 câu tính toán chuẩn theo dạng',
    target: 'Chạm mốc 7.0 – 7.5 điểm (16/22 câu)',
    colorClass:
      'border-teal-300 bg-teal-50/60 dark:border-teal-800/70 dark:bg-teal-950/25',
    badgeClass: 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950',
    details:
      'Tập trung 3 câu tích phân xác định (đổi biến, từng phần, đối xứng hàm chẵn/lẻ), 2 câu ứng dụng hình học (thể tích đĩa/vỏ trụ, độ dài cung), PTVP cấp 1 tuyến tính/tách biến & bài toán thực tế hòa tan/làm nguội.',
  },
  {
    phase: 'Giai đoạn 3 (60 – 80 phút)',
    title: 'Đánh 4–5 câu phân loại để bứt lên 8.5+',
    target: 'Mục tiêu 19–22/22 câu (Điểm A)',
    colorClass:
      'border-sky-300 bg-sky-50/60 dark:border-sky-800/70 dark:bg-sky-950/25',
    badgeClass: 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950',
    details:
      'Giải các câu tham số cực trị/tiệm cận, tích phân suy rộng hội tụ chứa tham số $p$, tổng Riemann viết thành tích phân hoặc MVT nâng cao, và nghiệm riêng PTVP cấp 2 hệ số bất định.',
  },
  {
    phase: 'Giai đoạn 4 (80 – 90 phút)',
    title: 'Rà bẫy dấu, kiểm tra Casio & tô kín phiếu',
    target: 'Không mất điểm oan, không bỏ trống câu nào',
    colorClass:
      'border-amber-300 bg-amber-50/60 dark:border-amber-800/70 dark:bg-amber-950/25',
    badgeClass: 'bg-amber-500 text-slate-950',
    details:
      'Thử lại giá trị số bằng máy tính cho tích phân xác định, kiểm tra dấu $(x - x_0)$ trong xấp xỉ tuyến tính, dấu cận dưới trong FTC, và đảm bảo 100% các câu đều có đáp án trên phiếu.',
  },
];

const CHAPTER_TRAPS: {
  chapter: ChapterNum;
  traps: string[];
}[] = [
  {
    chapter: 1,
    traps: [
      'Thay VCB tương đương trực tiếp vào **tổng/hiệu triệt tiêu bậc** (ví dụ $\\sin x - x$ phải dùng Maclaurin đến $x^3/6$, không được thay $\\sin x \\sim x$ thành $0$).',
      'Dạng vô định $1^\\infty$: $\\lim u(x)^{v(x)} = e^{\\lim v(x)[u(x)-1]}$, hay quên lấy $e^{\\dots}$ ở bước cuối.',
      'Hàm ngược lượng giác: nhớ miền giá trị $\\arcsin x \\in [-\\pi/2, \\pi/2]$ và $\\arctan x \\in (-\\pi/2, \\pi/2)$ khi giải bài tập TXĐ/TGT.',
    ],
  },
  {
    chapter: 2,
    traps: [
      'Tiệm cận có căn $\\sqrt{x^2} = |x|$: khi $x \\to -\\infty$ phải rút $-x$ ra ngoài, dẫn đến **2 tiệm cận ngang hoặc 2 tiệm cận xiên khác nhau** ở $+\\infty$ và $-\\infty$.',
      'Đạo hàm cấp 2 hàm tham số: $y\'\'_{xx} = \\frac{(y\'_x)\'_t}{x\'(t)}$ — thí sinh rất hay quên chia thêm cho $x\'(t)$ ở mẫu.',
      'Xấp xỉ tuyến tính $L(x) = f(x_0) + f\'(x_0)(x - x_0)$: nếu $x < x_0$ thì hiệu $(x - x_0)$ mang dấu âm.',
    ],
  },
  {
    chapter: 3,
    traps: [
      'FTC có **cận dưới biến thiên**: $\\frac{d}{dx}\\int_{u(x)}^{v(x)} f(t)\\,dt = f(v(x))v\'(x) - f(u(x))u\'(x)$ — hay quên dấu trừ và quên nhân đạo hàm cận $u\'(x), v\'(x)$.',
      'Tích phân suy rộng loại 2 ẩn: luôn kiểm tra xem hàm $f(x)$ có **điểm gián đoạn vô cực nằm bên trong $[a, b]$** hay không trước khi tính nguyên hàm trực tiếp.',
      'Tổng Riemann $\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{k=1}^n f(a + k\\frac{b-a}{n})$: cẩn thận xác định đúng cận $[a, b]$ khi đề biến tấu $\\frac{1}{n}\\sum f(\\frac{k}{n})$ hay $\\frac{2}{n}\\sum f(1 + \\frac{2k}{n})$.',
    ],
  },
  {
    chapter: 4,
    traps: [
      'Quay quanh đường thẳng $x = c$ hoặc $y = d$ (không phải $Ox, Oy$): phải đổi bán kính thành $|x - c|$ hoặc $|f(x) - d|$.',
      'Thể tích vòng đệm (Washer): là $\\pi \\int (R^2 - r^2)\\,dx$, tuyệt đối không viết nhầm thành $\\pi \\int (R - r)^2\\,dx$.',
      'Phân biệt hệ số $\\pi$ (Disk/Washer) với $2\\pi$ (Shell & Diện tích mặt tròn xoay).',
    ],
  },
  {
    chapter: 5,
    traps: [
      'PTVP cấp 2 không thuần nhất: khi $\\alpha + i\\beta$ trùng nghiệm phương trình đặc trưng bội $s$, phải **nhân thêm $x^s$** vào dạng nghiệm riêng $y_r(x)$.',
      'Bài toán hòa tan vào/ra bể chứa: khi tốc độ bơm vào $\\neq$ tốc độ xả ra, thể tích $V(t)$ biến thiên theo thời gian nên nồng độ ra là $y(t)/V(t)$ chứ không phải hằng số $V_0$.',
      'PTVP cấp 1 có điều kiện đầu $y(x_0) = y_0$: giải xong nghiệm tổng quát nhớ thế vào tìm đúng hằng số $C$ (đặc biệt khi phá trị tuyệt đối $\\ln|y|$).',
    ],
  },
];

export const GuideView: React.FC<Props> = ({ onNavigate }) => {
  const totalQuestions = HK261_MATRIX.reduce((s, r) => s + r.count, 0);

  const chapterBreakdown = ([1, 3, 4, 5] as ChapterNum[]).map((ch) => {
    const count = HK261_MATRIX.filter((r) => r.chapter === ch).reduce((s, r) => s + r.count, 0);
    const pct = totalQuestions > 0 ? Math.round((count / totalQuestions) * 100) : 0;
    const topicMeta = TOPIC_META[CHAPTER_META[ch].topic];
    const label =
      ch === 1 ? 'Ch. 1–2 (Giữa kỳ: Giới hạn & Đạo hàm)' : CHAPTER_META[ch].shortTitle;
    return { ch, count, pct, label, topicMeta };
  });

  return (
    <div className="space-y-6">
      {/* Hero Banner with Subtle SVG Coordinate Grid */}
      <section className="relative overflow-hidden rounded-2xl border border-teal-800/25 bg-gradient-to-br from-[#062428] via-[#0c3f45] to-[#0f5b61] p-6 text-teal-50 shadow-sm sm:p-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 220"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="guide-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#5eead4"
                strokeWidth="0.6"
                strokeOpacity="0.4"
              />
            </pattern>
          </defs>
          <rect width="800" height="220" fill="url(#guide-grid)" />
          <path
            d="M 0 170 Q 170 40 380 140 T 800 50"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-950/60 px-3 py-1 text-xs font-bold text-teal-200">
              <Compass className="h-3.5 w-3.5 text-amber-300" />
              MA TRẬN &amp; CHIẾN LƯỢC THI CUỐI KỲ HK261 • MT1003
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Cấu trúc 22 câu Trắc nghiệm 100% (90 phút)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-teal-100/90">
              Phân tích chi tiết ma trận đề thi Giải Tích 1 HCMUT chuẩn HK261, phân bổ thời gian đạt
              7.0–8.5+, cảnh báo bẫy theo từng chương và các nội dung giảm tải cần biết.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2 sm:min-w-[230px]">
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-300"
            >
              Vào Phòng Thi Thử 90p
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('theory')}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-teal-200/40 bg-white/15 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/25"
            >
              Ôn nhanh Lý thuyết trọng tâm
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Visual Breakdown + HK261 Matrix */}
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              Ma trận Đề thi Cuối kỳ HK261 ({totalQuestions} câu Trắc nghiệm)
            </h2>
          </div>
          <span className="rounded-full border border-teal-300 bg-teal-50 px-3 py-1 font-mono text-xs font-bold text-teal-900 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
            100% MCQ • Không có tự luận
          </span>
        </div>

        {/* Visual Stacked Bar Breakdown */}
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/75 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Tỉ trọng số câu theo cụm Chương
          </div>
          <div className="flex h-5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            {chapterBreakdown.map((item) => (
              <div
                key={item.ch}
                style={{ width: `${item.pct}%` }}
                title={`${item.label}: ${item.count} câu (${item.pct}%)`}
                className={`${item.topicMeta.accentBarClass} flex items-center justify-center font-mono text-[10px] font-extrabold text-white dark:text-slate-950`}
              >
                {item.count} câu
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2 lg:grid-cols-4">
            {chapterBreakdown.map((item) => (
              <div
                key={item.ch}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0 pr-2">
                  <div className="truncate text-xs font-bold text-slate-800 dark:text-slate-200">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.pct}% đề thi
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-xs font-extrabold ${item.topicMeta.badgeClass}`}
                >
                  {item.count} câu
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                <th className="px-4 py-3 text-center">STT</th>
                <th className="px-4 py-3">Nội dung kiến thức</th>
                <th className="px-4 py-3">Chương</th>
                <th className="px-4 py-3 text-center">Số câu</th>
                <th className="px-4 py-3">Trọng tâm ra đề</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {HK261_MATRIX.map((row) => {
                const topicMeta = TOPIC_META[CHAPTER_META[row.chapter].topic];
                return (
                  <tr
                    key={row.stt}
                    className="hover:bg-teal-50/35 dark:hover:bg-teal-950/20"
                  >
                    <td className="px-4 py-3 text-center font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                      {row.stt}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                      {row.content}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-block rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${topicMeta.badgeClass}`}
                      >
                        {row.chapter === 1 ? 'Ch. 1–2' : `Ch. ${row.chapter}`}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex h-6 min-w-[2rem] items-center justify-center rounded-md bg-slate-100 px-2 font-mono text-xs font-extrabold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                        {row.count}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {row.notes}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 90-Minute Pacing Guide */}
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-teal-700 dark:text-teal-400" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            Chiến thuật phân bổ 90 phút cho mục tiêu 7.0 – 8.5+
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PACING_PHASES.map((item) => (
            <div key={item.phase} className={`rounded-xl border p-4 ${item.colorClass}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`rounded-md px-2.5 py-0.5 font-mono text-xs font-bold ${item.badgeClass}`}>
                  {item.phase}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <Target className="h-3.5 w-3.5" />
                  {item.target}
                </span>
              </div>
              <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-slate-100">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <MathText text={item.details} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter Trap Alerts */}
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            Cảnh báo Bẫy Kinh Điển Theo Từng Chương (Ch. 1–5)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {CHAPTER_TRAPS.map((group) => {
            const chMeta = CHAPTER_META[group.chapter];
            const topicMeta = TOPIC_META[chMeta.topic];
            return (
              <div
                key={group.chapter}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${topicMeta.badgeClass}`}
                  >
                    Chương {group.chapter}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {chMeta.shortTitle}
                  </h3>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {group.traps.map((trap, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>
                        <MathText text={trap} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reduced-Syllabus & Format Reminders */}
      <section className="rounded-xl border border-teal-300/80 bg-teal-50/60 p-5 sm:p-6 dark:border-teal-800/70 dark:bg-teal-950/30">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-teal-800 dark:text-teal-300" />
          <h2 className="text-base font-extrabold text-teal-950 dark:text-teal-100">
            Lưu ý Định dạng đề &amp; Giảm tải Chương trình MT1003 HCMUT
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-teal-200 bg-white p-4 dark:border-teal-900/60 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-800 dark:text-teal-300">
              <CheckCircle2 className="h-4 w-4" />
              100% Trắc nghiệm (22 câu)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Đề thi cuối kỳ chuẩn hiện hành là <strong>100% Trắc nghiệm (4 phương án A–D)</strong>{' '}
              trong 90 phút. Các đề cũ trước HK241 có 5 lựa chọn (A–E) hoặc tự luận chỉ dùng để
              luyện thêm phản xạ tính toán.
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-white p-4 dark:border-teal-900/60 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
              <BookOpen className="h-4 w-4" />
              Giảm tải PTVP Bernoulli
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Phần PTVP cấp 1 trọng tâm tuyệt đối là <strong>Tách biến, Tuyến tính cấp 1, Đẳng cấp</strong>{' '}
              và <strong>Bài toán thực tế</strong> (hòa tan, làm nguội Newton, mạch RL/dân số); dạng
              Bernoulli được giảm tải trong cấu trúc HK261.
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-white p-4 dark:border-teal-900/60 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-800 dark:text-sky-300">
              <Target className="h-4 w-4" />
              Quy tắc 64% (Ch. 3 + Ch. 5)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Riêng <strong>Chương 3 (8 câu)</strong> và <strong>Chương 5 (6 câu)</strong> đã chiếm
              14/22 câu (~6.36 điểm). Hãy ưu tiên làm chủ FTC, TPSR, Riemann, PTVP cấp 1–2 trước khi
              sa đà vào câu mẹo giới hạn khó.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
