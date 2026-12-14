import { ChapterNum, Hk261MatrixRow, QuickRefGroup, TopicId } from '../types';

export const TOPIC_META: Record<
  TopicId,
  {
    chapter: ChapterNum;
    label: string;
    shortLabel: string;
    badgeClass: string;
    accentBarClass: string;
    ringStrokeClass: string;
  }
> = {
  limits: {
    chapter: 1,
    label: 'Ch. 1: Giới hạn, VCB & Taylor',
    shortLabel: 'Giới hạn & Taylor',
    badgeClass:
      'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/70 dark:text-teal-300',
    accentBarClass: 'bg-teal-600 dark:bg-teal-400',
    ringStrokeClass: 'stroke-teal-600 dark:stroke-teal-400',
  },
  derivatives: {
    chapter: 2,
    label: 'Ch. 2: Đạo hàm, Tiệm cận & Cực trị',
    shortLabel: 'Đạo hàm & Đồ thị',
    badgeClass:
      'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    accentBarClass: 'bg-sky-600 dark:bg-sky-400',
    ringStrokeClass: 'stroke-sky-600 dark:stroke-sky-400',
  },
  integrals: {
    chapter: 3,
    label: 'Ch. 3: Tích phân, FTC, Riemann & Suy rộng',
    shortLabel: 'Tích phân & Suy rộng',
    badgeClass:
      'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    accentBarClass: 'bg-emerald-600 dark:bg-emerald-400',
    ringStrokeClass: 'stroke-emerald-600 dark:stroke-emerald-400',
  },
  applications: {
    chapter: 4,
    label: 'Ch. 4: Ứng dụng Tích phân',
    shortLabel: 'Ứng dụng Hình học',
    badgeClass:
      'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    accentBarClass: 'bg-amber-600 dark:bg-amber-400',
    ringStrokeClass: 'stroke-amber-600 dark:stroke-amber-400',
  },
  ode: {
    chapter: 5,
    label: 'Ch. 5: Phương trình Vi phân Cấp 1 & 2',
    shortLabel: 'Phương trình Vi phân',
    badgeClass:
      'border-indigo-300 bg-indigo-50 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    accentBarClass: 'bg-indigo-600 dark:bg-indigo-400',
    ringStrokeClass: 'stroke-indigo-600 dark:stroke-indigo-400',
  },
};

export const CHAPTER_META: Record<
  ChapterNum,
  {
    chapter: ChapterNum;
    topic: TopicId;
    title: string;
    shortTitle: string;
    summary: string;
  }
> = {
  1: {
    chapter: 1,
    topic: 'limits',
    title: 'Chương 1: Hàm số, Giới hạn, VCB/VCL & Taylor–Maclaurin',
    shortTitle: 'Hàm số, Giới hạn & Maclaurin',
    summary: 'TXĐ/TGT, hàm ngược, 7 dạng vô định, VCB–VCL tương đương, liên tục và khai triển Taylor–Maclaurin.',
  },
  2: {
    chapter: 2,
    topic: 'derivatives',
    title: 'Chương 2: Đạo hàm, Vi phân, Tiệm cận, Tham số & Cực trị',
    shortTitle: 'Đạo hàm, Tiệm cận & Cực trị',
    summary: 'Đạo hàm hàm hợp/ẩn/tham số, xấp xỉ tuyến tính, tiệm cận đứng–ngang–xiên, đơn điệu & nhận diện đồ thị.',
  },
  3: {
    chapter: 3,
    topic: 'integrals',
    title: 'Chương 3: Nguyên hàm, Tích phân, FTC, Riemann & Suy rộng',
    shortTitle: 'Tích phân, FTC & Suy rộng',
    summary: 'Nguyên hàm hữu tỉ/từng phần, đạo hàm cận biến thiên (FTC), tổng Riemann, MVT và hội tụ TPSR.',
  },
  4: {
    chapter: 4,
    topic: 'applications',
    title: 'Chương 4: Ứng dụng Hình học & Vật lý của Tích phân',
    shortTitle: 'Ứng dụng Hình học Tích phân',
    summary: 'Diện tích miền phẳng, độ dài cung, thể tích tròn xoay (đĩa/vòng đệm/ống trụ), diện tích mặt xoay & quãng đường.',
  },
  5: {
    chapter: 5,
    topic: 'ode',
    title: 'Chương 5: Phương trình Vi phân Cấp 1 & Cấp 2',
    shortTitle: 'PTVP Cấp 1 & Cấp 2',
    summary: 'PTVP tách biến, tuyến tính, đẳng cấp, mô hình hòa tan/làm nguội/mạch điện và PTVP tuyến tính cấp 2 hệ số hằng.',
  },
};

export const HK261_MATRIX: Hk261MatrixRow[] = [
  {
    stt: 1,
    content: 'Kiến thức giữa kỳ (Giới hạn, VCB/VCL, Taylor, TXĐ/TGT, Đạo hàm, Vi phân, Tiệm cận, Tham số, Cực trị)',
    chapter: 1,
    count: 6,
    notes: 'Rải đều Ch. 1–2; hay gặp xấp xỉ tuyến tính, tiệm cận và cực trị tham số',
  },
  {
    stt: 2,
    content: 'Nguyên hàm và Tích phân xác định',
    chapter: 3,
    count: 3,
    notes: 'Đổi biến, từng phần, phân thức hữu tỉ, tính đối xứng hàm chẵn/lẻ',
  },
  {
    stt: 3,
    content: 'Đạo hàm của tích phân có cận biến thiên (FTC)',
    chapter: 3,
    count: 2,
    notes: 'Cả tính giá trị f\'(x0) lẫn cực trị / tiếp tuyến / L\'Hospital chứa tích phân',
  },
  {
    stt: 4,
    content: 'Ứng dụng tích phân (diện tích, độ dài, thể tích, mặt tròn xoay, quãng đường)',
    chapter: 4,
    count: 2,
    notes: 'Lưu ý công thức vỏ trụ (Shell), tròn xoay quanh trục x=a/y=b, độ dài cung',
  },
  {
    stt: 5,
    content: 'Tổng Riemann & Ước lượng tích phân',
    chapter: 3,
    count: 1,
    notes: 'Midpoint / Left / Right sum trên bảng số liệu hoặc viết thành lim tổng n→∞',
  },
  {
    stt: 6,
    content: 'Tích phân suy rộng (Tính giá trị & Hội tụ/Phân kỳ)',
    chapter: 3,
    count: 1,
    notes: 'Cận vô cực hoặc hàm không bị chặn; dùng tiêu chuẩn so sánh p-integral',
  },
  {
    stt: 7,
    content: 'Định lý giá trị trung bình (MVT cho đạo hàm & tích phân)',
    chapter: 3,
    count: 1,
    notes: 'Giá trị trung bình f_ave trên [a, b] hoặc định lý Rolle / Lagrange / Cauchy',
  },
  {
    stt: 8,
    content: 'Phương trình vi phân cấp 1 & Ứng dụng thực tế',
    chapter: 5,
    count: 3,
    notes: 'Tách biến, tuyến tính, đẳng cấp + bài toán hòa tan/nhiệt độ/mạch RL (giảm tải Bernoulli)',
  },
  {
    stt: 9,
    content: 'Phương trình vi phân cấp 2 hệ số hằng',
    chapter: 5,
    count: 3,
    notes: 'Phương trình đặc trưng (3 trường hợp) & dạng nghiệm riêng hệ số bất định',
  },
];

export const QUICK_REF_GROUPS: QuickRefGroup[] = [
  {
    id: 'qr-limits',
    title: 'VCB Tương Đương & Khai Triển Maclaurin',
    subtitle: 'Dùng tính giới hạn 0/0, tìm bậc VCB và hệ số Taylor nhanh trong 30 giây',
    topic: 'limits',
    items: [
      {
        id: 'qr-vcb-1',
        title: 'Bảng VCB tương đương khi u → 0',
        latex: '\\sin u \\sim u,\\; \\tan u \\sim u,\\; \\arcsin u \\sim u,\\; \\arctan u \\sim u,\\; e^u - 1 \\sim u,\\; \\ln(1+u) \\sim u,\\; (1+u)^\\alpha - 1 \\sim \\alpha u',
        condition: 'u = u(x) \\to 0',
        examRefs: ['HK251 Ca 2', 'HK241 OISP 0707', 'HK233'],
        note: 'Chỉ thay VCB cho phép nhân/chia; tuyệt đối không thay trực tiếp vào tổng/hiệu triệt tiêu bậc.',
      },
      {
        id: 'qr-vcb-2',
        title: 'VCB bậc cao hay ra thi',
        latex: '1 - \\cos u \\sim \\frac{u^2}{2},\\quad u - \\sin u \\sim \\frac{u^3}{6},\\quad \\tan u - u \\sim \\frac{u^3}{3}',
        condition: 'u \\to 0',
        examRefs: ['HK243 2432', 'HK241 Ca 1', 'AP HK261'],
      },
      {
        id: 'qr-maclaurin',
        title: 'Khai triển Maclaurin cốt lõi đến bậc 3–4',
        latex: 'e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + o(x^3),\\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} + o(x^3),\\quad \\sin x = x - \\frac{x^3}{6} + o(x^3),\\quad \\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)',
        examRefs: ['HK241 Ca 1', 'HK243 OISP 1111', 'Ôn tập HK261'],
      },
    ],
  },
  {
    id: 'qr-deriv',
    title: 'Đạo Hàm, Vi Phân, Tiệm Cận & Tham Số',
    subtitle: 'Xấp xỉ tuyến tính, hàm tham số và điều kiện tiệm cận chuẩn đề HCMUT',
    topic: 'derivatives',
    items: [
      {
        id: 'qr-lin-approx',
        title: 'Xấp xỉ tuyến tính & Vi phân',
        latex: 'f(x) \\approx L(x) = f(x_0) + f\'(x_0)(x - x_0),\\qquad df(x_0) = f\'(x_0)\\,dx',
        examRefs: ['HK251 Ca 1 Câu 4', 'HK243 OISP 1111'],
        note: 'Kiểm tra dấu của (x - x0): nếu x < x0 thì (x - x0) âm!',
      },
      {
        id: 'qr-param',
        title: 'Đạo hàm bậc 1 & bậc 2 hàm tham số (x(t), y(t))',
        latex: 'y\'_x = \\frac{y\'(t)}{x\'(t)},\\qquad y\'\'_{xx} = \\frac{(y\'_x)\'_t}{x\'(t)} = \\frac{y\'\'(t)x\'(t) - y\'(t)x\'\'(t)}{[x\'(t)]^3}',
        condition: 'x\'(t) \\neq 0',
        examRefs: ['HK251 Ca 1 Câu 8', 'HK241 Ca 2'],
      },
      {
        id: 'qr-asymptote',
        title: 'Tiệm cận xiên y = ax + b (x → +∞ hoặc -∞)',
        latex: 'a = \\lim_{x \\to \\pm\\infty} \\frac{f(x)}{x},\\qquad b = \\lim_{x \\to \\pm\\infty} [f(x) - ax]',
        examRefs: ['HK251 Ca 1 Câu 1', 'HK243 2432', 'HK251 OISP 2301'],
        note: 'Phải xét riêng x → +∞ và x → -∞ nếu biểu thức có căn bậc hai √(x²) = |x|.',
      },
    ],
  },
  {
    id: 'qr-integrals',
    title: 'FTC Cận Biến Thiên, Riemann, MVT & Tích Phân Suy Rộng',
    subtitle: 'Chiếm 8/22 câu trong cấu trúc đề thi cuối kỳ HK261',
    topic: 'integrals',
    items: [
      {
        id: 'qr-ftc',
        title: 'Đạo hàm tích phân có cận biến thiên (FTC / Leibniz)',
        latex: '\\frac{d}{dx} \\int_{u(x)}^{v(x)} f(t)\\,dt = f(v(x))\\,v\'(x) - f(u(x))\\,u\'(x)',
        condition: 'f \\text{ liên tục},\\; u, v \\text{ khả vi}',
        examRefs: ['HK251 Ca 1 Câu 7', 'HK243 2432', 'HK251 OISP 2301'],
      },
      {
        id: 'qr-riemann',
        title: 'Giới hạn tổng Riemann thành tích phân xác định',
        latex: '\\lim_{n \\to \\infty} \\frac{b-a}{n} \\sum_{k=1}^{n} f\\!\\left(a + k\\frac{b-a}{n}\\right) = \\int_a^b f(x)\\,dx',
        examRefs: ['HK251 Ca 2', 'HK241 Ca 1', 'AP HK261'],
      },
      {
        id: 'qr-mvt',
        title: 'Giá trị trung bình của hàm số trên [a, b]',
        latex: 'f_{\\text{ave}} = \\frac{1}{b-a} \\int_a^b f(x)\\,dx = f(c),\\quad c \\in (a, b)',
        examRefs: ['HK241 OISP 0707', 'HK233'],
      },
      {
        id: 'qr-improper',
        title: 'Tiêu chuẩn p-integral cho tích phân suy rộng',
        latex: '\\int_a^{+\\infty} \\frac{dx}{x^p} \\text{ HT} \\iff p > 1,\\qquad \\int_a^b \\frac{dx}{(x-a)^p} \\text{ HT} \\iff p < 1\\; (a>0)',
        examRefs: ['HK251 Ca 1 Câu 2', 'HK243 OISP 1111', 'K24 OISP'],
      },
    ],
  },
  {
    id: 'qr-apps',
    title: 'Ứng Dụng Hình Học Của Tích Phân',
    subtitle: 'Diện tích, độ dài cung, thể tích khối tròn xoay & diện tích mặt tròn xoay',
    topic: 'applications',
    items: [
      {
        id: 'qr-arc',
        title: 'Độ dài cung (Descartes & Tham số)',
        latex: 'L = \\int_a^b \\sqrt{1 + [y\'(x)]^2}\\,dx = \\int_{t_1}^{t_2} \\sqrt{[x\'(t)]^2 + [y\'(t)]^2}\\,dt',
        examRefs: ['HK251 Ca 1 Câu 5', 'HK243 2432'],
      },
      {
        id: 'qr-vol-ox-oy',
        title: 'Thể tích tròn xoay (Disk/Washer & Cylindrical Shell)',
        latex: 'V_{Ox} = \\pi \\int_a^b |f(x)^2 - g(x)^2|\\,dx,\\qquad V_{Oy}^{\\text{shell}} = 2\\pi \\int_a^b |x|\\,|f(x) - g(x)|\\,dx',
        condition: '0 \\le a < b',
        examRefs: ['HK251 Ca 1 Câu 6', 'HK241 Ca 2', 'HK251 OISP 2301'],
        note: 'Nếu quay quanh đường thẳng x = c hay y = d, thay bán kính thành |x - c| hoặc |f(x) - d|.',
      },
      {
        id: 'qr-surface',
        title: 'Diện tích mặt tròn xoay quanh Ox / Oy',
        latex: 'S_{Ox} = 2\\pi \\int_a^b |y|\\sqrt{1 + (y\')^2}\\,dx,\\qquad S_{Oy} = 2\\pi \\int_a^b |x|\\sqrt{1 + (y\')^2}\\,dx',
        examRefs: ['HK243 2432', 'HK233', 'Minh họa K24 OISP'],
      },
    ],
  },
  {
    id: 'qr-ode',
    title: 'Phương Trình Vi Phân Cấp 1 & Cấp 2',
    subtitle: 'Chiếm 6/22 câu cuối kỳ HK261 (gồm ứng dụng hòa tan/làm nguội & PTVP cấp 2)',
    topic: 'ode',
    items: [
      {
        id: 'qr-ode1-lin',
        title: 'PTVP tuyến tính cấp 1: y\' + p(x)y = q(x)',
        latex: '\\mu(x) = e^{\\int p(x)\\,dx},\\qquad y(x) = \\frac{1}{\\mu(x)}\\left(\\int \\mu(x)q(x)\\,dx + C\\right)',
        examRefs: ['HK251 Ca 1 Câu 3', 'HK243 OISP 1111'],
      },
      {
        id: 'qr-ode2-hom',
        title: 'PTVP cấp 2 thuần nhất: ay\'\' + by\' + cy = 0',
        latex: 'ak^2 + bk + c = 0 \\implies \\begin{cases} \\Delta > 0: y_0 = C_1 e^{k_1 x} + C_2 e^{k_2 x} \\\\ \\Delta = 0: y_0 = (C_1 + C_2 x)e^{k x} \\\\ \\Delta < 0\\; (\\alpha \\pm i\\beta): y_0 = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x) \\end{cases}',
        examRefs: ['HK251 Ca 2', 'HK241 Ca 1', 'HK243 2432'],
      },
      {
        id: 'qr-ode2-part',
        title: 'Dạng nghiệm riêng y_r khi vế phải f(x) = e^{αx}[P_n(x)cos(βx) + Q_m(x)sin(βx)]',
        latex: 'y_r(x) = x^s\\, e^{\\alpha x}\\big[\\tilde{P}_N(x)\\cos(\\beta x) + \\tilde{Q}_N(x)\\sin(\\beta x)\\big],\\quad N = \\max(n, m)',
        condition: 's \\in \\{0, 1, 2\\} \\text{ là bội của } \\alpha + i\\beta \\text{ trong PT đặc trưng}',
        examRefs: ['HK251 Ca 1', 'HK241 OISP 0707', 'AP HK261'],
        note: 'Bẫy cực hay ra: quên nhân x^s khi α + iβ trùng nghiệm phương trình đặc trưng!',
      },
    ],
  },
];
