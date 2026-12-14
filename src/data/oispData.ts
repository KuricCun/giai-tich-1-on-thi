import { OispConfusablePair, OispGlossaryEntry, OispTranslationItem } from '../types';

export const OISP_TRANSLATION_ITEMS: OispTranslationItem[] = [
  // ===================== LIMITS (3) =====================
  {
    id: 'oisp-tr-1',
    topic: 'limits',
    source: 'AP HK261 Final Outline Q3',
    enText:
      'Let $a \\neq 0$ be a real constant. Determine $a$ so that $f$ is continuous at $0$, and classify whether $f$ has a removable discontinuity or a jump discontinuity at $x = 1$.',
    keywords: [
      {
        term: 'real constant',
        vi: 'hằng số thực',
        symbol: '$a \\in \\mathbb{R} \\setminus \\{0\\}$',
        note: 'Hằng số thực khác $0$, không phải biến số lấy đạo hàm hay giới hạn.',
      },
      {
        term: 'continuous at',
        vi: 'liên tục tại',
        symbol: '$\\lim_{x \\to x_0} f(x) = f(x_0)$',
        note: 'Phải kiểm tra CẢ giới hạn trái, giới hạn phải và giá trị tại điểm đó bằng nhau.',
      },
      {
        term: 'removable discontinuity',
        vi: 'điểm gián đoạn khử được (loại 1)',
        note: 'Giới hạn hai bên tồn tại và bằng nhau, nhưng khác $f(x_0)$ hoặc không xác định tại $x_0$.',
      },
      {
        term: 'jump discontinuity',
        vi: 'điểm gián đoạn bước nhảy (loại 1)',
        note: 'Giới hạn trái và giới hạn phải đều hữu hạn nhưng KHÁC NHAU ($L^- \\neq L^+$).',
      },
    ],
    viTranslation:
      'Cho $a \\neq 0$ là một hằng số thực. Xác định $a$ để hàm $f$ liên tục tại $0$, và phân loại xem $f$ có điểm gián đoạn khử được hay gián đoạn bước nhảy tại $x = 1$.',
    given: [
      'Hàm $f(x)$ cho theo 3 nhánh ($x < 0$, $x = 0$, $x > 0$) phụ thuộc tham số $a \\neq 0$',
    ],
    find: 'Giá trị $a$ để $f$ liên tục tại $0$ và loại gián đoạn tại $x = 1$',
    keyFormulaLatex:
      '\\lim_{x\\to 0^-} f(x) = \\lim_{x\\to 0^+} f(x) = f(0);\\qquad \\lim_{x\\to 1^-} f(x) \\neq \\lim_{x\\to 1^+} f(x) \\implies \\text{jump}',
  },
  {
    id: 'oisp-tr-2',
    topic: 'limits',
    source: 'HK243 OISP 1111 Q3',
    enText:
      'Find the smallest integer in the range of the function $f(x) = 16 + \\sqrt{16x - x^2}$.',
    keywords: [
      {
        term: 'smallest integer',
        vi: 'số nguyên nhỏ nhất',
        symbol: '$\\min \\{n \\in \\mathbb{Z} \\cap R_f\\}$',
        note: 'Chú ý tìm GTNN của hàm rồi lấy số nguyên nằm trong miền giá trị.',
      },
      {
        term: 'range',
        vi: 'tập giá trị / miền giá trị',
        symbol: '$R_f = \\{f(x) : x \\in D_f\\}$',
        note: 'Đừng nhầm "range" (miền giá trị $y$) với "domain" (miền xác định $x$)!',
      },
    ],
    viTranslation:
      'Tìm số nguyên nhỏ nhất thuộc miền giá trị của hàm số $f(x) = 16 + \\sqrt{16x - x^2}$.',
    given: ['Hàm $f(x) = 16 + \\sqrt{16x - x^2}$ với $16x - x^2 \\ge 0$'],
    find: 'Số nguyên nhỏ nhất trong tập giá trị $R_f$',
    keyFormulaLatex:
      '0 \\le \\sqrt{64 - (x-8)^2} \\le 8 \\implies f(x) \\in [16, 24] \\implies \\min \\mathbb{Z} = 16',
  },
  {
    id: 'oisp-tr-3',
    topic: 'limits',
    source: 'AP HK261 Final Outline Q7',
    enText:
      'Let $T_3$ be the Taylor polynomial of degree $3$ of $f(x) = \\sqrt[3]{1 + x}$ centered at $a = 0$. Use $T_3$ to approximate $\\sqrt[3]{1.1}$ and find the error bound given by Taylor’s Inequality.',
    keywords: [
      {
        term: 'Taylor polynomial of degree',
        vi: 'đa thức Taylor bậc',
        symbol: '$T_n(x) = \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k$',
      },
      {
        term: 'centered at',
        vi: 'tại tâm / khai triển quanh điểm',
        symbol: '$x = a$',
        note: 'Khi "centered at $a = 0$" thì chính là khai triển Maclaurin.',
      },
      {
        term: 'approximate',
        vi: 'xấp xỉ / tính gần đúng',
      },
      {
        term: 'error bound',
        vi: 'cận sai số (sai số tối đa)',
        symbol: '$|R_n(x)| \\le \\frac{M}{(n+1)!}|x-a|^{n+1}$',
        note: 'Với $M = \\max |f^{(n+1)}(t)|$ trên đoạn từ $a$ đến $x$.',
      },
    ],
    viTranslation:
      'Gọi $T_3$ là đa thức Taylor bậc $3$ của $f(x) = \\sqrt[3]{1 + x}$ khai triển tại tâm $a = 0$. Dùng $T_3$ xấp xỉ $\\sqrt[3]{1.1}$ và tìm cận sai số theo bất đẳng thức Taylor.',
    given: [
      '$f(x) = (1+x)^{1/3}$, tâm $a = 0$, bậc $n = 3$',
      'Điểm cần tính $x = 0.1$ ($1 + x = 1.1$)',
    ],
    find: 'Giá trị $T_3(0.1)$ và cận sai số $E = \\frac{M}{4!}(0.1)^4$',
    keyFormulaLatex:
      'T_3(x) = 1 + \\frac{1}{3}x - \\frac{1}{9}x^2 + \\frac{5}{81}x^3,\\qquad |R_3(x)| \\le \\frac{\\max_{[0,0.1]} |f^{(4)}(t)|}{24}(0.1)^4',
  },

  // ===================== DERIVATIVES (4) =====================
  {
    id: 'oisp-tr-4',
    topic: 'derivatives',
    source: 'HK251 OISP 2301 Q1',
    enText:
      'Let $f(x)$ be a function satisfying $f(6.3) = 6.7$, $f\'(6.3) = 5$. Using the linear approximation to estimate the value of $f(5.985)$, we obtain...',
    keywords: [
      {
        term: 'linear approximation',
        vi: 'xấp xỉ tuyến tính (bằng tiếp tuyến)',
        symbol: '$L(x) = f(x_0) + f\'(x_0)(x - x_0)$',
        note: 'Còn gọi là "tangent line approximation".',
      },
      {
        term: 'estimate',
        vi: 'ước lượng',
      },
    ],
    viTranslation:
      'Cho hàm số $f(x)$ thỏa $f(6.3) = 6.7$ và $f\'(6.3) = 5$. Sử dụng xấp xỉ tuyến tính để ước lượng giá trị $f(5.985)$, ta thu được...',
    given: ['$x_0 = 6.3$, $f(6.3) = 6.7$, $f\'(6.3) = 5$', 'Điểm ước lượng $x = 5.985$'],
    find: 'Giá trị xấp xỉ $f(5.985)$',
    keyFormulaLatex: 'f(x) \\approx f(x_0) + f\'(x_0)(x - x_0) = 6.7 + 5(5.985 - 6.3) = 5.1250',
  },
  {
    id: 'oisp-tr-5',
    topic: 'derivatives',
    source: 'HK243 OISP 1111 Q14',
    enText:
      'A point $M(a, b)$ is on the graph of the function $f(x) = 1.3e^x - x$. Given that the tangent line to the graph at $M$ is parallel to the line $y = 1.2x - 2.4$, find the value of $a$.',
    keywords: [
      {
        term: 'tangent line',
        vi: 'tiếp tuyến',
        symbol: '$y - f(a) = f\'(a)(x - a)$',
      },
      {
        term: 'parallel to',
        vi: 'song song với',
        symbol: '$k_1 = k_2$',
        note: 'Hai đường thẳng song song có CÙNG hệ số góc; nếu vuông góc ("perpendicular / normal line") thì $k_1 k_2 = -1$.',
      },
    ],
    viTranslation:
      'Điểm $M(a, b)$ nằm trên đồ thị hàm $f(x) = 1.3e^x - x$. Biết tiếp tuyến với đồ thị tại $M$ song song với đường thẳng $y = 1.2x - 2.4$, tìm giá trị của $a$.',
    given: ['Đường cong $f(x) = 1.3e^x - x$', 'Tiếp tuyến tại $x = a$ song song với $y = 1.2x - 2.4$'],
    find: 'Hoành độ tiếp điểm $a$',
    keyFormulaLatex: 'f\'(a) = 1.2 \\iff 1.3e^a - 1 = 1.2 \\implies a = \\ln\\left(\\frac{2.2}{1.3}\\right)',
  },
  {
    id: 'oisp-tr-6',
    topic: 'derivatives',
    source: 'HK241 OISP 0707 Q5',
    enText:
      'Assuming this person walks towards the streetlight at a constant speed of $0.9\\text{ m/s}$, what is the rate of change of the viewing angle $\\alpha$ (in radians per second) when the person is $15\\text{ m}$ away from the light?',
    keywords: [
      {
        term: 'constant speed',
        vi: 'tốc độ không đổi',
        symbol: '$\\left|\\frac{dx}{dt}\\right| = 0.9$',
        note: 'Đi VỀ PHÍA đèn thì khoảng cách $x$ GIẢM nên $\\frac{dx}{dt} = -0.9\\text{ m/s}$!',
      },
      {
        term: 'rate of change',
        vi: 'tốc độ biến thiên (đạo hàm theo thời gian)',
        symbol: '$\\frac{d\\alpha}{dt}$',
      },
      {
        term: 'away from',
        vi: 'cách (một khoảng)',
        symbol: '$x = 15\\text{ m}$',
      },
    ],
    viTranslation:
      'Giả sử người này đi về phía cột đèn với tốc độ không đổi $0.9\\text{ m/s}$, hỏi tốc độ biến thiên của góc nhìn $\\alpha$ (rad/s) khi người đó cách cột đèn $15\\text{ m}$ là bao nhiêu?',
    given: ['$\\tan\\alpha = 4.5/x$', '$\\frac{dx}{dt} = -0.9\\text{ m/s}$ (tiến lại gần)', 'Tại $x = 15\\text{ m}$'],
    find: 'Tốc độ thay đổi góc nhìn $\\frac{d\\alpha}{dt}$',
    keyFormulaLatex:
      '\\alpha = \\arctan\\left(\\frac{4.5}{x}\\right) \\implies \\frac{d\\alpha}{dt} = \\frac{-4.5}{x^2 + 4.5^2}\\frac{dx}{dt}',
  },
  {
    id: 'oisp-tr-7',
    topic: 'derivatives',
    source: 'AP HK261 Final Outline Q6',
    enText:
      'The depth gauge reads $h = 2\\text{ m}$ with a possible error of $\\pm 0.05\\text{ m}$. Use differentials to estimate the maximum percentage error in the computed volume of water.',
    keywords: [
      {
        term: 'possible error',
        vi: 'sai số có thể có',
        symbol: '$|dh| = 0.05\\text{ m}$',
      },
      {
        term: 'differentials',
        vi: 'vi phân',
        symbol: '$dV = V\'(h)\\,dh$',
      },
      {
        term: 'maximum percentage error',
        vi: 'sai số phần trăm tối đa',
        symbol: '$\\left|\\frac{dV}{V}\\right| \\times 100\\%$',
        note: 'Phân biệt với sai số tương đối ("relative error" $= |dV|/V$, không nhân $100\\%$).',
      },
    ],
    viTranslation:
      'Thước đo độ sâu chỉ $h = 2\\text{ m}$ với sai số tối đa $\\pm 0.05\\text{ m}$. Dùng vi phân để ước lượng sai số phần trăm lớn nhất của thể tích nước tính được.',
    given: ['$h = 2\\text{ m}$, $dh = \\pm 0.05\\text{ m}$', 'Hàm thể tích $V(h)$ của bể nón cụt'],
    find: 'Sai số phần trăm tối đa $\\frac{|dV|}{V(2)} \\times 100\\%$',
    keyFormulaLatex:
      '\\text{Percentage error} \\approx \\frac{|V\'(h)\\,dh|}{V(h)} \\times 100\\%',
  },

  // ===================== INTEGRALS (4) =====================
  {
    id: 'oisp-tr-8',
    topic: 'integrals',
    source: 'HK251 OISP 2301 Q5',
    enText:
      'Use the central Riemann sum with a uniform 10-segment partition of $[0, 1]$ to approximate $\\int_0^1 x\\arctan x\\,dx$.',
    keywords: [
      {
        term: 'central Riemann sum',
        vi: 'tổng Riemann trung điểm (midpoint rule)',
        symbol: '$M_n = \\Delta x \\sum_{i=1}^n f\\!\\left(\\frac{x_{i-1}+x_i}{2}\\right)$',
        note: 'Trong đề OISP, "central Riemann sum" = "midpoint rule".',
      },
      {
        term: 'uniform 10-segment partition',
        vi: 'chia đều thành 10 đoạn con',
        symbol: '$\\Delta x = \\frac{1 - 0}{10} = 0.1$',
      },
    ],
    viTranslation:
      'Sử dụng tổng Riemann trung điểm với phép chia đều thành 10 đoạn trên $[0, 1]$ để tính gần đúng $\\int_0^1 x\\arctan x\\,dx$.',
    given: ['Đoạn $[0, 1]$, $n = 10$ đoạn bằng nhau $\\implies \\Delta x = 0.1$'],
    find: 'Giá trị xấp xỉ $M_{10}$',
    keyFormulaLatex:
      'M_{10} = 0.1 \\sum_{k=0}^{9} (0.05 + 0.1k)\\arctan(0.05 + 0.1k)',
  },
  {
    id: 'oisp-tr-9',
    topic: 'integrals',
    source: 'HK243 OISP 1111 Q11',
    enText:
      'Evaluate the improper integral $\\int_0^9 \\frac{1}{\\sqrt{x}(x + 1)}\\,dx$.',
    keywords: [
      {
        term: 'Evaluate',
        vi: 'Tính giá trị',
        note: 'Đề OISP hay dùng "Evaluate" cho tính tích phân/đạo hàm/giới hạn.',
      },
      {
        term: 'improper integral',
        vi: 'tích phân suy rộng',
        note: 'Cần kiểm tra điểm kỳ dị: ở đây tại $x = 0$, $\\sqrt{x}$ ở mẫu làm hàm không bị chặn.',
      },
    ],
    viTranslation: 'Tính giá trị tích phân suy rộng $\\int_0^9 \\frac{1}{\\sqrt{x}(x + 1)}\\,dx$.',
    given: ['Tích phân có điểm gián đoạn vô cực tại $x = 0$'],
    find: 'Giá trị hội tụ của tích phân suy rộng',
    keyFormulaLatex:
      'u = \\sqrt{x} \\implies \\int_0^3 \\frac{2\\,du}{u^2 + 1} = 2\\arctan(3)',
  },
  {
    id: 'oisp-tr-10',
    topic: 'integrals',
    source: 'HK243 OISP 1111 Q7',
    enText:
      'Evaluate the average value of the piecewise function $f(x)$ on the interval $[-5, 5]$.',
    keywords: [
      {
        term: 'average value',
        vi: 'giá trị trung bình của hàm số',
        symbol: '$f_{\\text{ave}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$',
        note: 'Luôn nhớ chia cho độ dài đoạn $(b - a)$!',
      },
      {
        term: 'piecewise function',
        vi: 'hàm ghép nhánh (xác định theo từng khoảng)',
        note: 'Phải tách cận tích phân tại điểm đổi công thức (ở đây là $x = 0$).',
      },
    ],
    viTranslation:
      'Tính giá trị trung bình của hàm ghép nhánh $f(x)$ trên đoạn $[-5, 5]$.',
    given: ['Hàm $f(x)$ gồm 2 nhánh trên $[-5, 0]$ và $[0, 5]$'],
    find: 'Giá trị trung bình $f_{\\text{ave}}$ trên $[-5, 5]$',
    keyFormulaLatex:
      'f_{\\text{ave}} = \\frac{1}{5 - (-5)}\\left(\\int_{-5}^0 f(x)\\,dx + \\int_0^5 f(x)\\,dx\\right)',
  },
  {
    id: 'oisp-tr-11',
    topic: 'integrals',
    source: 'AP HK261 Final Outline Q22',
    enText:
      'The improper integral $\\int_0^1 \\frac{dx}{\\sqrt{x + x^3}}$ converges by comparison with $\\int_0^1 \\frac{dx}{\\sqrt{x}}$, whereas $\\int_1^\\infty \\frac{\\sin^2 x}{x^2}\\,dx$ also converges.',
    keywords: [
      {
        term: 'converges',
        vi: 'hội tụ (tích phân có giá trị hữu hạn)',
      },
      {
        term: 'by comparison with',
        vi: 'bằng tiêu chuẩn so sánh với',
        note: 'Nếu $0 \\le f(x) \\le g(x)$ và $\\int g$ hội tụ $\\implies \\int f$ hội tụ; ngược lại $\\int f$ phân kỳ $\\implies \\int g$ phân kỳ.',
      },
    ],
    viTranslation:
      'Tích phân suy rộng $\\int_0^1 \\frac{dx}{\\sqrt{x + x^3}}$ hội tụ theo tiêu chuẩn so sánh với $\\int_0^1 \\frac{dx}{\\sqrt{x}}$, trong khi $\\int_1^\\infty \\frac{\\sin^2 x}{x^2}\\,dx$ cũng hội tụ.',
    given: ['$0 < \\frac{1}{\\sqrt{x+x^3}} \\le \\frac{1}{\\sqrt{x}}$ trên $(0, 1]$', '$p = 1/2 < 1$ tại cận $0$'],
    find: 'Kết luận hội tụ/phân kỳ theo tiêu chuẩn so sánh',
    keyFormulaLatex:
      '0 \\le f(x) \\le g(x) \\;\\&\\; \\int g(x)\\,dx < \\infty \\implies \\int f(x)\\,dx \\text{ converges}',
  },

  // ===================== APPLICATIONS (4) =====================
  {
    id: 'oisp-tr-12',
    topic: 'applications',
    source: 'HK241 OISP 0707 Q12',
    enText:
      'The volume of the solid of revolution formed when $(H)$ rotates around the $y$-axis is calculated by which integral?',
    keywords: [
      {
        term: 'solid of revolution',
        vi: 'khối tròn xoay',
      },
      {
        term: 'rotates around the',
        vi: 'quay quanh trục',
        note: 'Xác định rõ trục quay ($x$-axis hay $y$-axis) để chọn đúng bán kính và công thức Disk/Shell!',
      },
    ],
    viTranslation:
      'Thể tích khối tròn xoay tạo thành khi miền $(H)$ quay quanh trục $Oy$ được tính bởi tích phân nào?',
    given: ['Miền $(H)$ giới hạn bởi $y = \\frac{x}{\\sqrt{x-2}}$, trục $Ox$, $2 < x \\le 6$'],
    find: 'Biểu thức tích phân tính $V_{Oy}$',
    keyFormulaLatex: 'V_{Oy}^{\\text{shell}} = 2\\pi \\int_2^6 x\\,y\\,dx = 2\\pi \\int_2^6 \\frac{x^2}{\\sqrt{x-2}}\\,dx',
  },
  {
    id: 'oisp-tr-13',
    topic: 'applications',
    source: 'K24 OISP Sample Q13',
    enText:
      'Find the area of the surface of revolution obtained by rotating the curve $y = 2\\sqrt{x} + 6$, where $1 \\le x \\le 12$ about the $x$-axis.',
    keywords: [
      {
        term: 'area of the surface of revolution',
        vi: 'diện tích mặt tròn xoay',
        symbol: '$S = 2\\pi \\int r\\,ds$',
        note: 'Khác với thể tích! Công thức có $2\\pi$ và yếu tố độ dài cung $ds = \\sqrt{1 + (y\')^2}\\,dx$.',
      },
      {
        term: 'about the',
        vi: 'quanh trục',
        note: 'Quay quanh $Ox$ thì bán kính $r = |y|$; quay quanh $Oy$ thì bán kính $r = |x|$.',
      },
    ],
    viTranslation:
      'Tính diện tích mặt tròn xoay thu được khi quay đường cong $y = 2\\sqrt{x} + 6$ ($1 \\le x \\le 12$) quanh trục $Ox$.',
    given: ['Đường cong $y = 2\\sqrt{x} + 6$, $x \\in [1, 12]$', 'Quay quanh trục $Ox$'],
    find: 'Diện tích mặt tròn xoay $S_{Ox}$',
    keyFormulaLatex:
      'S_{Ox} = 2\\pi \\int_1^{12} y\\sqrt{1 + (y\')^2}\\,dx = 2\\pi \\int_1^{12} (2\\sqrt{x}+6)\\sqrt{1 + \\frac{1}{x}}\\,dx',
  },
  {
    id: 'oisp-tr-14',
    topic: 'applications',
    source: 'HK243 OISP 1111 Q4',
    enText:
      'A particle is moving back and forth along a straight line with velocity $v(t) = 4.5\\cos(2\\pi t) + 6.5t$. Evaluate the displacement of the particle from $t = 1$ to $t = 3$.',
    keywords: [
      {
        term: 'back and forth',
        vi: 'chuyển động qua lại (đổi chiều)',
        note: 'Khi vật đổi chiều, độ dời $\\neq$ quãng đường!',
      },
      {
        term: 'displacement',
        vi: 'độ dời (có dấu)',
        symbol: '$\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt$',
        note: 'KHÔNG lấy trị tuyệt đối $|v(t)|$! Nếu đề hỏi "total distance traveled" mới lấy $\\int |v(t)|\\,dt$.',
      },
    ],
    viTranslation:
      'Một chất điểm chuyển động qua lại dọc theo đường thẳng với vận tốc $v(t) = 4.5\\cos(2\\pi t) + 6.5t$. Tính độ dời của chất điểm từ $t = 1$ đến $t = 3$.',
    given: ['Hàm vận tốc $v(t)$, khoảng thời gian $t \\in [1, 3]$'],
    find: 'Độ dời $\\Delta s$',
    keyFormulaLatex: '\\Delta s = \\int_1^3 v(t)\\,dt = \\int_1^3 \\big(4.5\\cos(2\\pi t) + 6.5t\\big)\\,dt',
  },
  {
    id: 'oisp-tr-15',
    topic: 'applications',
    source: 'AP HK261 Final Outline Q19',
    enText:
      'Find the work (in kJ) required to pump all of the water out over the top rim of the hemispherical tank.',
    keywords: [
      {
        term: 'work',
        vi: 'công cơ học',
        symbol: '$W = \\int F\\,dx$ (J hoặc kJ)',
      },
      {
        term: 'over the top rim',
        vi: 'qua miệng trên của bể',
        note: 'Khoảng nâng của lớp nước ở độ sâu $y$ chính là $y$ (tính từ miệng bể xuống). Chú ý đổi J sang kJ (chia $1000$).',
      },
      {
        term: 'hemispherical tank',
        vi: 'bể hình bán cầu',
        symbol: '$r^2 + y^2 = R^2$',
      },
    ],
    viTranslation:
      'Tính công (tính bằng kJ) cần thiết để bơm toàn bộ nước ra khỏi bể hình bán cầu qua miệng trên của bể.',
    given: ['Bể bán cầu bán kính $R = 4\\text{ m}$, mực nước sâu $2\\text{ m}$, $\\rho = 1000\\text{ kg/m}^3, g = 9.8\\text{ m/s}^2$'],
    find: 'Công bơm nước $W$ (kJ)',
    keyFormulaLatex:
      'W = \\frac{\\rho g}{1000}\\pi \\int_2^4 y(R^2 - y^2)\\,dy',
  },

  // ===================== ODE (3) =====================
  {
    id: 'oisp-tr-16',
    topic: 'ode',
    source: 'HK243 OISP 1111 Q2',
    enText:
      'According to Newton’s law of cooling, the rate of change in the temperature of water is proportional to the difference between the temperature of water and the room-temperature.',
    keywords: [
      {
        term: 'Newton’s law of cooling',
        vi: 'định luật làm nguội Newton',
        symbol: '$\\frac{dT}{dt} = k(T - T_{\\text{env}})$',
      },
      {
        term: 'proportional to the difference',
        vi: 'tỉ lệ thuận với hiệu số',
        note: 'Luôn lấy $T - T_{\\text{env}}$ (nhiệt độ vật trừ nhiệt độ môi trường) với $k < 0$ khi nguội đi.',
      },
    ],
    viTranslation:
      'Theo định luật làm nguội Newton, tốc độ biến thiên nhiệt độ của nước tỉ lệ thuận với hiệu giữa nhiệt độ nước và nhiệt độ phòng.',
    given: ['$T(0) = 100^\\circ\\text{C}$, $T_{\\text{room}} = 25^\\circ\\text{C}$, $T(10) = 55^\\circ\\text{C}$'],
    find: 'Thời gian $t$ để nước nguội xuống $30^\\circ\\text{C}$',
    keyFormulaLatex:
      'T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}})e^{-kt}',
  },
  {
    id: 'oisp-tr-17',
    topic: 'ode',
    source: 'HK241 OISP 0707 Q15–16',
    enText:
      'Which function is a solution of the homogeneous equation, and which form should be considered using the method of undetermined coefficients for a particular solution?',
    keywords: [
      {
        term: 'homogeneous equation',
        vi: 'phương trình thuần nhất (vế phải $= 0$)',
        symbol: '$y\'\' + ay\' + by = 0$',
      },
      {
        term: 'method of undetermined coefficients',
        vi: 'phương pháp hệ số bất định',
        note: 'Nhớ nhân thêm $x^s$ nếu $\\alpha + i\\beta$ trùng nghiệm phương trình đặc trưng!',
      },
      {
        term: 'particular solution',
        vi: 'nghiệm riêng $y_p$ (hay $y_r$)',
        symbol: '$y = y_h + y_p$',
      },
    ],
    viTranslation:
      'Hàm nào là nghiệm của phương trình thuần nhất, và dạng nào nên được xét khi dùng phương pháp hệ số bất định để tìm một nghiệm riêng?',
    given: ['PTVP cấp 2 hệ số hằng $y\'\' + 4y\' - 21y = -4e^{7x}$'],
    find: 'Nghiệm thuần nhất và dạng nghiệm riêng $y_p$',
    keyFormulaLatex:
      'r^2 + 4r - 21 = 0 \\implies r = -7, 3 \\neq 7 \\implies y_p = Ae^{7x}',
  },
  {
    id: 'oisp-tr-18',
    topic: 'ode',
    source: 'HK251 OISP 2301 Q21',
    enText:
      'A current will appear in the circuit that does not gradually die out over time (called a steady oscillating current), denoted $I_{sp}$, which is the particular solution of the differential equation.',
    keywords: [
      {
        term: 'die out over time',
        vi: 'tắt dần theo thời gian',
        note: 'Thành phần tắt dần ứng với nghiệm thuần nhất (khi có điện trở $R > 0$).',
      },
      {
        term: 'steady oscillating current',
        vi: 'dòng dao động ổn định (cưỡng bức)',
        symbol: '$I_{sp}(t)$',
        note: 'Chính là nghiệm riêng của mạch LC/RLC ứng với nguồn cưỡng bức $E(t) = E_0\\sin(\\omega t)$.',
      },
    ],
    viTranslation:
      'Trong mạch sẽ xuất hiện một dòng điện không tắt dần theo thời gian (gọi là dòng dao động ổn định), ký hiệu $I_{sp}$, chính là nghiệm riêng của phương trình vi phân.',
    given: ['Mạch LC: $L I\'\'(t) + \\frac{1}{C} I(t) = E\'(t)$ với $E(t) = 110\\sin(20t)$'],
    find: 'Dạng nghiệm riêng $I_{sp}(t)$ và biên độ tại $t = 1.5\\text{ s}$',
    keyFormulaLatex:
      'L I\'\' + \\frac{1}{C}I = E_0\\omega\\cos(\\omega t),\\quad \\omega \\neq \\frac{1}{\\sqrt{LC}} \\implies I_{sp} = A\\cos(\\omega t) + B\\sin(\\omega t)',
  },
];

export const OISP_GLOSSARY: OispGlossaryEntry[] = [
  // ===================== LIMITS (14) =====================
  {
    id: 'gl-lim-1',
    topic: 'limits',
    en: 'Domain',
    vi: 'Tập xác định (Miền xác định)',
    symbol: '$D_f$',
    trap: 'Chú ý điều kiện mẫu $\\neq 0$, trong căn bậc chẵn $\\ge 0$, biểu thức trong $\\ln(\\cdot) > 0$, và miền $[-1, 1]$ của $\\arcsin, \\arccos$.',
  },
  {
    id: 'gl-lim-2',
    topic: 'limits',
    en: 'Range',
    vi: 'Tập giá trị (Miền giá trị)',
    symbol: '$R_f$ hoặc $\\text{Im}(f)$',
    trap: 'Rất hay nhầm với Domain! Range là tập tất cả giá trị đầu ra $y = f(x)$.',
  },
  {
    id: 'gl-lim-3',
    topic: 'limits',
    en: 'Inverse function',
    vi: 'Hàm ngược',
    symbol: '$f^{-1}(x)$',
    trap: '$f^{-1}(x) \\neq \\frac{1}{f(x)}$! Đạo hàm hàm ngược tại $y_0 = f(x_0)$ là $(f^{-1})\'(y_0) = \\frac{1}{f\'(x_0)}$.',
  },
  {
    id: 'gl-lim-4',
    topic: 'limits',
    en: 'One-to-one (injective) function',
    vi: 'Hàm đơn ánh (1-1)',
    trap: 'Hàm chỉ có hàm ngược trên khoảng mà nó đơn điệu ngặt (kiểm tra bằng Horizontal Line Test).',
  },
  {
    id: 'gl-lim-5',
    topic: 'limits',
    en: 'Piecewise-defined function',
    vi: 'Hàm cho bởi nhiều biểu thức (ghép nhánh)',
    trap: 'Phải xét giới hạn trái và phải riêng tại điểm chuyển nhánh $x_0$.',
  },
  {
    id: 'gl-lim-6',
    topic: 'limits',
    en: 'Indeterminate form',
    vi: 'Dạng vô định',
    symbol: '$\\frac{0}{0}, \\frac{\\infty}{\\infty}, 0\\cdot\\infty, \\infty-\\infty, 1^\\infty, 0^0, \\infty^0$',
    trap: 'Chỉ $0/0$ và $\\infty/\\infty$ mới dùng trực tiếp quy tắc L\'Hospital; $1^\\infty$ phải đưa về $e^{\\lim g\\ln f}$.',
  },
  {
    id: 'gl-lim-7',
    topic: 'limits',
    en: 'Equivalent infinitesimal',
    vi: 'Vô cùng bé (VCB) tương đương',
    symbol: '$f(x) \\sim g(x)$ khi $x \\to x_0$',
    trap: 'CHỈ thay VCB trong phép nhân/chia; KHÔNG thay trực tiếp trong tổng/hiệu bị triệt tiêu bậc thấp!',
  },
  {
    id: 'gl-lim-8',
    topic: 'limits',
    en: 'Order of an infinitesimal',
    vi: 'Bậc của vô cùng bé',
    symbol: '$\\alpha(x) \\sim c(x - x_0)^k$',
    trap: 'Trong tổng hai VCB khác bậc, giữ lại bậc THẤP nhất; trong tổng hai VCL ($x\\to\\infty$), giữ lại bậc CAO nhất.',
  },
  {
    id: 'gl-lim-9',
    topic: 'limits',
    en: 'Squeeze (Sandwich) theorem',
    vi: 'Định lý kẹp',
    symbol: '$g(x) \\le f(x) \\le h(x)$',
    trap: 'Hay dùng khi xuất hiện $\\sin(\\dots)$ hoặc $\\cos(\\dots)$ dao động bị chặn trong $[-1, 1]$.',
  },
  {
    id: 'gl-lim-10',
    topic: 'limits',
    en: 'Continuous at a point',
    vi: 'Liên tục tại một điểm',
    symbol: '$\\lim_{x\\to a} f(x) = f(a)$',
    trap: 'Cần $3$ điều kiện: $f(a)$ xác định, $\\lim_{x\\to a} f(x)$ tồn tại hữu hạn, và hai giá trị bằng nhau.',
  },
  {
    id: 'gl-lim-11',
    topic: 'limits',
    en: 'Removable discontinuity',
    vi: 'Điểm gián đoạn khử được',
    trap: 'Giới hạn trái $=$ giới hạn phải hữu hạn, nhưng khác $f(a)$ (hoặc $f(a)$ chưa xác định).',
  },
  {
    id: 'gl-lim-12',
    topic: 'limits',
    en: 'Jump discontinuity',
    vi: 'Điểm gián đoạn bước nhảy',
    trap: 'Cả hai giới hạn một phía đều hữu hạn nhưng $\\lim_{x\\to a^-} f(x) \\neq \\lim_{x\\to a^+} f(x)$.',
  },
  {
    id: 'gl-lim-13',
    topic: 'limits',
    en: 'Taylor / Maclaurin polynomial',
    vi: 'Đa thức Taylor / Maclaurin',
    symbol: '$T_n(x) = \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x-a)^k$',
    trap: 'Hệ số của $(x-a)^k$ là $\\frac{f^{(k)}(a)}{k!}$, hay quên chia $k!$ khi tính ngược $f^{(k)}(a)$.',
  },
  {
    id: 'gl-lim-14',
    topic: 'limits',
    en: 'Intermediate Value Theorem (IVT)',
    vi: 'Định lý giá trị trung gian',
    trap: 'Yêu cầu $f$ liên tục trên đoạn đóng $[a, b]$ để khẳng định tồn tại nghiệm $f(c) = k$.',
  },

  // ===================== DERIVATIVES (14) =====================
  {
    id: 'gl-der-1',
    topic: 'derivatives',
    en: 'Differentiable at a point',
    vi: 'Khả vi (có đạo hàm) tại một điểm',
    trap: 'Khả vi $\\implies$ liên tục, nhưng liên tục KHÔNG suy ra khả vi (ví dụ $y = |x|$ tại $0$).',
  },
  {
    id: 'gl-der-2',
    topic: 'derivatives',
    en: 'Implicit differentiation',
    vi: 'Đạo hàm hàm ẩn',
    symbol: '$F(x, y) = 0 \\implies y\' = -\\frac{F_x}{F_y}$',
    trap: 'Khi đạo hàm biểu thức chứa $y$ theo $x$, phải nhân thêm $y\'$ theo quy tắc dây chuyền.',
  },
  {
    id: 'gl-der-3',
    topic: 'derivatives',
    en: 'Parametric curve',
    vi: 'Đường cong tham số',
    symbol: '$x = x(t),\\; y = y(t)$',
    trap: 'Đạo hàm cấp 2 là $y\'\'_{xx} = \\frac{(y\'_x)\'_t}{x\'(t)}$, KHÔNG phải $\\frac{y\'\'(t)}{x\'\'(t)}$!',
  },
  {
    id: 'gl-der-4',
    topic: 'derivatives',
    en: 'Linear approximation (Linearization)',
    vi: 'Xấp xỉ tuyến tính',
    symbol: '$L(x) = f(a) + f\'(a)(x - a)$',
    trap: 'Cẩn thận dấu của $(x - a)$ khi $x < a$ (ví dụ $x = 5.985 < a = 6.3$).',
  },
  {
    id: 'gl-der-5',
    topic: 'derivatives',
    en: 'Differential',
    vi: 'Vi phân',
    symbol: '$df = f\'(x)\\,dx$',
    trap: 'Sai số tuyệt đối $\\Delta f \\approx |df|$, sai số phần trăm $\\approx \\left|\\frac{df}{f}\\right|\\times 100\\%$.',
  },
  {
    id: 'gl-der-6',
    topic: 'derivatives',
    en: 'Tangent line / Normal line',
    vi: 'Tiếp tuyến / Pháp tuyến',
    trap: 'Hệ số góc tiếp tuyến $k_T = f\'(x_0)$; pháp tuyến vuông góc tiếp tuyến nên $k_N = -\\frac{1}{f\'(x_0)}$.',
  },
  {
    id: 'gl-der-7',
    topic: 'derivatives',
    en: 'Related rates',
    vi: 'Bài toán tốc độ liên quan',
    symbol: '$\\frac{d}{dt}[\\text{liên hệ hình học}]$',
    trap: 'Đại lượng đang GIẢM (vd đi lại gần đèn, nước rút) có đạo hàm theo $t$ mang dấu ÂM!',
  },
  {
    id: 'gl-der-8',
    topic: 'derivatives',
    en: 'Vertical asymptote (VA)',
    vi: 'Tiệm cận đứng (TCĐ)',
    symbol: '$x = a$ khi $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty$',
    trap: 'Mẫu $= 0$ chưa chắc là TCĐ nếu tử cũng $= 0$ và khử được vô định (như $y = \\frac{x-2}{\\sqrt{4-x^2}}$ tại $x=2$).',
  },
  {
    id: 'gl-der-9',
    topic: 'derivatives',
    en: 'Horizontal asymptote (HA)',
    vi: 'Tiệm cận ngang (TCN)',
    symbol: '$y = L = \\lim_{x\\to\\pm\\infty} f(x)$',
    trap: 'Phải xét riêng $x \\to +\\infty$ và $x \\to -\\infty$; nếu có TCN ở một phía thì phía đó không có tiệm cận xiên.',
  },
  {
    id: 'gl-der-10',
    topic: 'derivatives',
    en: 'Slant (Oblique) asymptote',
    vi: 'Tiệm cận xiên (TCX)',
    symbol: '$y = ax + b\\; (a \\neq 0)$',
    trap: '$a = \\lim \\frac{f(x)}{x}$ phải hữu hạn và KHÁC $0$; nếu $a = 0$ thì là TCN chứ không phải TCX.',
  },
  {
    id: 'gl-der-11',
    topic: 'derivatives',
    en: 'Critical point (number)',
    vi: 'Điểm tới hạn',
    symbol: '$f\'(c) = 0$ hoặc $\\nexists f\'(c)$ (với $c \\in D_f$)',
    trap: 'Điểm $c$ nằm ngoài tập xác định $D_f$ KHÔNG phải điểm tới hạn, không xét làm cực trị.',
  },
  {
    id: 'gl-der-12',
    topic: 'derivatives',
    en: 'Local (Relative) extremum',
    vi: 'Cực trị địa phương (cực đại / cực tiểu)',
    trap: 'Cực trị địa phương tại $c$ yêu cầu $f\'$ ĐỔI DẤU qua $c$ (không chỉ $f\'(c) = 0$).',
  },
  {
    id: 'gl-der-13',
    topic: 'derivatives',
    en: 'Inflection point',
    vi: 'Điểm uốn',
    symbol: '$f\'\'$ đổi dấu qua $x_0$',
    trap: 'Tại điểm uốn, $f\'\'(x_0) = 0$ (hoặc $\\nexists f\'\'$) VÀ $f\'\'$ phải ĐỔI DẤU (từ lồi sang lõm hoặc ngược lại).',
  },
  {
    id: 'gl-der-14',
    topic: 'derivatives',
    en: 'Concave upward / downward',
    vi: 'Bề lõm hướng lên ($f\'\' > 0$) / hướng xuống ($f\'\' < 0$)',
    trap: 'Thuật ngữ tiếng Anh: "concave up" = lõm lên ($f\'\' > 0$, hàm lồi); "concave down" = lõm xuống ($f\'\' < 0$).',
  },

  // ===================== INTEGRALS (14) =====================
  {
    id: 'gl-int-1',
    topic: 'integrals',
    en: 'Antiderivative (Indefinite integral)',
    vi: 'Nguyên hàm (Tích phân bất định)',
    symbol: '$\\int f(x)\\,dx = F(x) + C$',
    trap: 'Luôn có hằng số $+C$; dùng điều kiện đầu $F(x_0) = y_0$ hoặc $\\lim F(x)$ để tìm $C$.',
  },
  {
    id: 'gl-int-2',
    topic: 'integrals',
    en: 'Integration by substitution',
    vi: 'Phương pháp đổi biến số',
    symbol: '$u = g(x) \\implies du = g\'(x)\\,dx$',
    trap: 'Với tích phân xác định, nhớ ĐỔI CẬN theo biến $u$ và chú ý dấu trị tuyệt đối khi khai căn.',
  },
  {
    id: 'gl-int-3',
    topic: 'integrals',
    en: 'Integration by parts',
    vi: 'Phương pháp tích phân từng phần',
    symbol: '$\\int u\\,dv = uv - \\int v\\,du$',
    trap: 'Thứ tự ưu tiên chọn $u$: Nhất Loga – Nhì Đa – Tam Lượng – Tứ Mũ (LIATE).',
  },
  {
    id: 'gl-int-4',
    topic: 'integrals',
    en: 'Partial fraction decomposition',
    vi: 'Tách phân thức hữu tỉ thành tổng phân thức đơn giản',
    trap: 'Nếu bậc tử $\\ge$ bậc mẫu, PHẢI chia đa thức trước khi tách hệ số bất định!',
  },
  {
    id: 'gl-int-5',
    topic: 'integrals',
    en: 'Fundamental Theorem of Calculus (FTC)',
    vi: 'Định lý cơ bản của Giải tích',
    symbol: '$\\frac{d}{dx}\\int_{u(x)}^{v(x)} f(t)\\,dt = f(v)v\' - f(u)u\'$',
    trap: 'Hay quên nhân với đạo hàm cận $v\'(x)$ và $u\'(x)$ khi cận không phải $x$ đơn thuần (vd $5x+4$)!',
  },
  {
    id: 'gl-int-6',
    topic: 'integrals',
    en: 'Riemann sum (Left / Right / Midpoint)',
    vi: 'Tổng Riemann (Trái / Phải / Trung điểm)',
    symbol: '$M_n = \\Delta x \\sum f(x_i^*)$',
    trap: 'Midpoint rule trên bảng $2n+1$ mốc: $\\Delta x = \\frac{b-a}{n}$ và chỉ lấy các điểm CHÍNH GIỮA mỗi đoạn con.',
  },
  {
    id: 'gl-int-7',
    topic: 'integrals',
    en: 'Average value of a function',
    vi: 'Giá trị trung bình của hàm số trên $[a, b]$',
    symbol: '$f_{\\text{ave}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$',
    trap: 'Đừng nhầm với "average rate of change" $\\frac{f(b)-f(a)}{b-a}$!',
  },
  {
    id: 'gl-int-8',
    topic: 'integrals',
    en: 'Mean Value Theorem for integrals',
    vi: 'Định lý giá trị trung bình cho tích phân',
    symbol: '$\\exists c \\in [a, b]:\\; f(c) = f_{\\text{ave}}$',
    trap: 'Khi giải $f(c) = f_{\\text{ave}}$, phải chọn nghiệm $c$ nằm trong đoạn $[a, b]$ đang xét.',
  },
  {
    id: 'gl-int-9',
    topic: 'integrals',
    en: 'Improper integral (Type 1 / Type 2)',
    vi: 'Tích phân suy rộng (Loại 1: cận $\\infty$ / Loại 2: hàm không bị chặn)',
    trap: 'Cẩn thận điểm kỳ dị nằm GIỮA đoạn $[a, b]$ (phải tách thành 2 TPSR tại điểm kỳ dị đó!).',
  },
  {
    id: 'gl-int-10',
    topic: 'integrals',
    en: 'Convergent vs. Divergent',
    vi: 'Hội tụ vs. Phân kỳ',
    trap: '$\\int_1^\\infty x^{-p}dx$ hội tụ khi $p > 1$; $\\int_0^1 x^{-p}dx$ hội tụ khi $p < 1$ (ngược chiều nhau!).',
  },
  {
    id: 'gl-int-11',
    topic: 'integrals',
    en: 'Comparison test for integrals',
    vi: 'Tiêu chuẩn so sánh cho tích phân suy rộng',
    trap: 'Hàm lớn hơn hội tụ $\\implies$ hàm nhỏ hơn hội tụ; hàm nhỏ hơn phân kỳ $\\implies$ hàm lớn hơn phân kỳ.',
  },
  {
    id: 'gl-int-12',
    topic: 'integrals',
    en: 'Limit comparison test',
    vi: 'Tiêu chuẩn so sánh dạng giới hạn (VCB/VCL tương đương)',
    symbol: '$\\lim \\frac{f(x)}{g(x)} = k \\in (0, +\\infty)$',
    trap: 'Chỉ áp dụng cho hàm không âm $f(x), g(x) \\ge 0$ trên khoảng lấy tích phân.',
  },
  {
    id: 'gl-int-13',
    topic: 'integrals',
    en: 'Even / Odd symmetry on $[-a, a]$',
    vi: 'Tính chẵn lẻ trên đoạn đối xứng $[-a, a]$',
    trap: 'Hàm lẻ trên $[-a, a]$ cho tích phân $= 0$ (nếu hội tụ); hàm chẵn cho $2\\int_0^a f(x)\\,dx$.',
  },
  {
    id: 'gl-int-14',
    topic: 'integrals',
    en: 'Dummy variable of integration',
    vi: 'Biến giả dưới dấu tích phân',
    symbol: '$\\int_a^b f(t)\\,dt = \\int_a^b f(u)\\,du$',
    trap: 'Kết quả tích phân xác định KHÔNG phụ thuộc tên biến tích phân $t$, chỉ phụ thuộc các cận.',
  },

  // ===================== APPLICATIONS (14) =====================
  {
    id: 'gl-app-1',
    topic: 'applications',
    en: 'Area between two curves',
    vi: 'Diện tích miền phẳng giới hạn bởi hai đường cong',
    symbol: '$A = \\int_a^b |f(x) - g(x)|\\,dx$',
    trap: 'Phải tìm tất cả giao điểm trong $[a, b]$ để tách miền, hoặc lấy đường trên trừ đường dưới.',
  },
  {
    id: 'gl-app-2',
    topic: 'applications',
    en: 'Bounded by the coordinate axes',
    vi: 'Giới hạn bởi các trục tọa độ ($Ox$ và $Oy$)',
    symbol: '$y = 0$ và $x = 0$',
    trap: 'Đọc kỹ xem miền giới hạn bởi $x$-axis ($y=0$), $y$-axis ($x=0$), hay cả hai.',
  },
  {
    id: 'gl-app-3',
    topic: 'applications',
    en: 'Solid of revolution',
    vi: 'Khối tròn xoay',
    trap: 'Xác định rõ trục quay ($Ox$, $Oy$, hay đường $x = c$, $y = d$) trước khi viết tích phân.',
  },
  {
    id: 'gl-app-4',
    topic: 'applications',
    en: 'Disk / Washer method',
    vi: 'Phương pháp đĩa / vòng đệm (vành khăn)',
    symbol: '$V_{Ox} = \\pi\\int_a^b (R^2 - r^2)\\,dx$',
    trap: 'Lát cắt vuông góc trục quay. Sai lầm hay gặp: viết $(R - r)^2$ thay vì $(R^2 - r^2)$!',
  },
  {
    id: 'gl-app-5',
    topic: 'applications',
    en: 'Cylindrical shell method',
    vi: 'Phương pháp ống trụ (vỏ trụ)',
    symbol: '$V_{Oy} = 2\\pi\\int_a^b r\\,h\\,dx$',
    trap: 'Lát cắt song song trục quay; quay quanh $x = c$ thì bán kính ống trụ là $|x - c|$.',
  },
  {
    id: 'gl-app-6',
    topic: 'applications',
    en: 'Arc length',
    vi: 'Độ dài cung',
    symbol: '$L = \\int_a^b \\sqrt{1 + [y\'(x)]^2}\\,dx$',
    trap: 'Dưới căn là $1 + (y\')^2$, hay quên số $1$ hoặc quên bình phương $y\'$!',
  },
  {
    id: 'gl-app-7',
    topic: 'applications',
    en: 'Parametric arc length',
    vi: 'Độ dài cung tham số',
    symbol: '$L = \\int_{t_1}^{t_2} \\sqrt{[x\'(t)]^2 + [y\'(t)]^2}\\,dt$',
    trap: 'Cận tích phân phải là cận của tham số $t$, không phải $x$.',
  },
  {
    id: 'gl-app-8',
    topic: 'applications',
    en: 'Surface area of revolution',
    vi: 'Diện tích mặt tròn xoay',
    symbol: '$S = 2\\pi \\int r\\sqrt{1 + (y\')^2}\\,dx$',
    trap: 'Rất hay nhầm hệ số $2\\pi$ (mặt xoay) với $\\pi$ (thể tích đĩa) và nhầm thiếu $\\sqrt{1 + (y\')^2}$.',
  },
  {
    id: 'gl-app-9',
    topic: 'applications',
    en: 'Displacement',
    vi: 'Độ dời (có dấu)',
    symbol: '$\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt$',
    trap: 'Có thể âm, bằng $0$, hoặc dương; KHÔNG đặt trị tuyệt đối vào $v(t)$.',
  },
  {
    id: 'gl-app-10',
    topic: 'applications',
    en: 'Total distance traveled',
    vi: 'Tổng quãng đường đi được',
    symbol: '$d = \\int_{t_1}^{t_2} |v(t)|\\,dt$',
    trap: 'Phải giải $v(t) = 0$ để tách khoảng khi vận tốc đổi dấu!',
  },
  {
    id: 'gl-app-11',
    topic: 'applications',
    en: 'Work done by a variable force',
    vi: 'Công của lực biến thiên',
    symbol: '$W = \\int_a^b F(x)\\,dx$',
    trap: 'Với bài bơm nước, phải tính lực trọng lượng từng lát nước nhân với quãng đường nâng lên miệng bể.',
  },
  {
    id: 'gl-app-12',
    topic: 'applications',
    en: 'Cross-sectional area',
    vi: 'Diện tích thiết diện (lát cắt ngang)',
    symbol: '$V = \\int_a^b A(x)\\,dx$',
    trap: 'Dùng khi vật thể không phải khối tròn xoay (như đáy tròn lát cắt vuông/tam giác).',
  },
  {
    id: 'gl-app-13',
    topic: 'applications',
    en: 'Catenary curve',
    vi: 'Đường dây xích ($y = a\\cosh(x/a)$)',
    trap: 'Dùng hằng đẳng thức $1 + \\sinh^2 u = \\cosh^2 u$ để khử căn bậc hai cực gọn.',
  },
  {
    id: 'gl-app-14',
    topic: 'applications',
    en: 'Present / Future value of income stream',
    vi: 'Giá trị hiện tại / tương lai của dòng thu nhập liên tục',
    symbol: '$A = e^{rT}\\int_0^T R(t)e^{-rt}\\,dt$',
    trap: 'Lãi suất $r = 12\\%$ phải đổi sang thập phân $r = 0.12$ trước khi thế vào công thức.',
  },

  // ===================== ODE (14) =====================
  {
    id: 'gl-ode-1',
    topic: 'ode',
    en: 'Order of a differential equation',
    vi: 'Cấp của phương trình vi phân',
    trap: 'Là bậc đạo hàm CAO nhất xuất hiện trong phương trình (cấp 1: $y\'$; cấp 2: $y\'\'$).',
  },
  {
    id: 'gl-ode-2',
    topic: 'ode',
    en: 'Separable differential equation',
    vi: 'Phương trình vi phân tách biến',
    symbol: '$g(y)\\,dy = f(x)\\,dx$',
    trap: 'Khi chia cho $g(y)$, nhớ kiểm tra nghiệm hằng $g(y) = 0$ xem có bị sót nghiệm không.',
  },
  {
    id: 'gl-ode-3',
    topic: 'ode',
    en: 'First-order linear ODE',
    vi: 'Phương trình vi phân tuyến tính cấp 1',
    symbol: '$y\' + p(x)y = q(x)$',
    trap: 'Phải đưa về hệ số trước $y\'$ bằng $1$ trước khi tính thừa số tích phân $\\mu(x) = e^{\\int p(x)\\,dx}$.',
  },
  {
    id: 'gl-ode-4',
    topic: 'ode',
    en: 'Integrating factor',
    vi: 'Thừa số tích phân',
    symbol: '$\\mu(x) = e^{\\int p(x)\\,dx}$',
    trap: 'Không cần cộng $+C$ khi tính $\\int p(x)\\,dx$ để tìm $\\mu(x)$.',
  },
  {
    id: 'gl-ode-5',
    topic: 'ode',
    en: 'Initial Value Problem (IVP / Cauchy problem)',
    vi: 'Bài toán giá trị đầu (bài toán Cauchy)',
    symbol: '$y(x_0) = y_0,\\; y\'(x_0) = y_1$',
    trap: 'Tìm hằng số $C, C_1, C_2$ trên NGHIỆM TỔNG QUÁT $y = y_h + y_p$, không thay vào $y_h$ riêng lẻ!',
  },
  {
    id: 'gl-ode-6',
    topic: 'ode',
    en: 'General solution',
    vi: 'Nghiệm tổng quát',
    trap: 'Chứa đúng $1$ hằng số $C$ (cấp 1) hoặc $2$ hằng số $C_1, C_2$ (cấp 2).',
  },
  {
    id: 'gl-ode-7',
    topic: 'ode',
    en: 'Particular solution',
    vi: 'Nghiệm riêng',
    symbol: '$y_p$ (hoặc $y_r$)',
    trap: 'Có hai nghĩa trong đề: (1) nghiệm thỏa ĐK đầu, hoặc (2) nghiệm riêng ứng với vế phải $f(x)$ trong PTVP không thuần nhất.',
  },
  {
    id: 'gl-ode-8',
    topic: 'ode',
    en: 'Homogeneous vs. Nonhomogeneous ODE',
    vi: 'PTVP thuần nhất (VP $= 0$) vs. không thuần nhất (VP $= f(x)$)',
    trap: 'Từ "homogeneous" cũng dùng cho PTVP đẳng cấp $y\' = F(y/x)$ — đọc ngữ cảnh cấp 1 hay cấp 2!',
  },
  {
    id: 'gl-ode-9',
    topic: 'ode',
    en: 'Characteristic (Auxiliary) equation',
    vi: 'Phương trình đặc trưng',
    symbol: '$ar^2 + br + c = 0$',
    trap: 'Nghiệm phức $\\alpha \\pm i\\beta$ cho nghiệm thực $e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$, không giữ số ảo $i$.',
  },
  {
    id: 'gl-ode-10',
    topic: 'ode',
    en: 'Repeated (Double) root',
    vi: 'Nghiệm bội (nghiệm kép)',
    symbol: '$r_1 = r_2 = r \\implies (C_1 + C_2 x)e^{rx}$',
    trap: 'Hay quên nhân $x$ ở số hạng thứ hai $C_2 x e^{rx}$ khi $\\Delta = 0$.',
  },
  {
    id: 'gl-ode-11',
    topic: 'ode',
    en: 'Method of undetermined coefficients',
    vi: 'Phương pháp hệ số bất định',
    trap: 'Nếu vế phải có $e^{\\alpha x}\\cos(\\beta x)$ hoặc $e^{\\alpha x}\\sin(\\beta x)$, dạng thử PHẢI có đủ cả $\\cos(\\beta x)$ LẪN $\\sin(\\beta x)$!',
  },
  {
    id: 'gl-ode-12',
    topic: 'ode',
    en: 'Newton’s law of cooling',
    vi: 'Định luật làm nguội Newton',
    symbol: '$T\' = k(T - T_{\\text{env}})$',
    trap: 'Nhiệt độ vật tiến tiệm cận về $T_{\\text{env}}$ theo hàm mũ $T_{\\text{env}} + C e^{-kt}$.',
  },
  {
    id: 'gl-ode-13',
    topic: 'ode',
    en: 'Mixing / Salt-tank problem',
    vi: 'Bài toán hòa tan (nồng độ muối trong bể)',
    symbol: '$\\frac{dQ}{dt} = r_{\\text{in}} c_{\\text{in}} - r_{\\text{out}} \\frac{Q(t)}{V(t)}$',
    trap: 'Khi tốc độ vào $\\neq$ tốc độ ra, thể tích $V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t$ thay đổi theo thời gian!',
  },
  {
    id: 'gl-ode-14',
    topic: 'ode',
    en: 'Steady oscillating current ($I_{sp}$)',
    vi: 'Dòng dao động ổn định trong mạch LC / RLC',
    symbol: '$L I\'\' + R I\' + \\frac{1}{C}I = E\'(t)$',
    trap: 'Lưu ý vế phải phương trình dòng điện $I(t)$ là ĐẠO HÀM $E\'(t)$ của nguồn áp $E(t)$!',
  },
];

export const OISP_CONFUSABLE_PAIRS: OispConfusablePair[] = [
  {
    id: 'pair-1',
    leftEn: 'Continuous at $x_0$',
    leftVi: 'Liên tục tại $x_0$: $\\lim_{x\\to x_0} f(x) = f(x_0)$',
    rightEn: 'Differentiable at $x_0$',
    rightVi: 'Khả vi tại $x_0$: tồn tại hữu hạn $f\'(x_0)$',
    examTrapNote:
      'Khả vi $\\implies$ liên tục, nhưng liên tục KHÔNG đảm bảo khả vi (điển hình: góc nhọn $|x|$, $\\sqrt[3]{x}$ có tiếp tuyến đứng). Câu lý thuyết OISP hay hỏi phát biểu ngược sai.',
  },
  {
    id: 'pair-2',
    leftEn: 'Removable discontinuity',
    leftVi: 'Gián đoạn khử được: $\\lim_{x\\to a^-} f = \\lim_{x\\to a^+} f$ hữu hạn',
    rightEn: 'Jump discontinuity',
    rightVi: 'Gián đoạn bước nhảy: $\\lim_{x\\to a^-} f \\neq \\lim_{x\\to a^+} f$ (đều hữu hạn)',
    examTrapNote:
      'Cả hai đều là gián đoạn loại 1, nhưng "removable" có giới hạn hai bên BẰNG nhau (chỉ thiếu hoặc lệch $f(a)$), còn "jump" có hai giới hạn một phía KHÁC nhau.',
  },
  {
    id: 'pair-3',
    leftEn: 'Horizontal vs. Slant asymptote',
    leftVi: 'TCN ($a = 0$) và TCX ($a \\neq 0$) khi $x \\to \\pm\\infty$',
    rightEn: 'Vertical asymptote ($x = c$)',
    rightVi: 'TCĐ tại $x = c$ khi $\\lim_{x\\to c^\\pm} f(x) = \\pm\\infty$',
    examTrapNote:
      'Phải xét riêng $x \\to +\\infty$ và $x \\to -\\infty$! Với $f(x) = xe^x$, khi $x \\to -\\infty$ có TCN $y = 0$ ($a=0$), KHÔNG phải tiệm cận xiên.',
  },
  {
    id: 'pair-4',
    leftEn: 'Average value of $f$ on $[a, b]$',
    leftVi: 'Giá trị trung bình: $f_{\\text{ave}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$',
    rightEn: 'Average rate of change of $f$ on $[a, b]$',
    rightVi: 'Tốc độ biến thiên trung bình: $\\frac{f(b) - f(a)}{b - a}$',
    examTrapNote:
      'Đề hỏi "average value of $f$" phải tính TÍCH PHÂN chia $(b-a)$; chỉ khi hỏi "average rate of change" (hoặc "average velocity" từ $s(t)$) mới lấy $\\frac{\\Delta f}{\\Delta x}$.',
  },
  {
    id: 'pair-5',
    leftEn: 'Displacement ($\\Delta s = \\int_a^b v(t)\\,dt$)',
    leftVi: 'Độ dời (có thể âm hoặc $0$ nếu vật quay lại chỗ cũ)',
    rightEn: 'Total distance traveled ($\\int_a^b |v(t)|\\,dt$)',
    rightVi: 'Quãng đường đi được (luôn $\\ge 0$, tích phân của $|v(t)|$)',
    examTrapNote:
      'Trong HK243 OISP Q4, vật chuyển động qua lại ("back and forth") với $v(t) = 4.5\\cos(2\\pi t) + 6.5t$. Đề hỏi "displacement" nên tích phân trực tiếp KHÔNG lấy trị tuyệt đối.',
  },
  {
    id: 'pair-6',
    leftEn: 'Disk / Washer method ($\\pi\\int (R^2 - r^2)\\,dx$)',
    leftVi: 'Lát cắt VUÔNG GÓC trục quay (có $R^2 - r^2$)',
    rightEn: 'Cylindrical shell method ($2\\pi\\int r\\,h\\,dx$)',
    rightVi: 'Lát cắt SONG SONG trục quay (có $2\\pi$ và $r\\cdot h$)',
    examTrapNote:
      'Quay miền $y = f(x)$ quanh $Oy$ thường dùng Shell $2\\pi\\int x|f(x)|\\,dx$; nếu dùng Disk/Washer phải rút $x$ theo $y$. Hay nhầm thiếu số $2$ hoặc bình phương bán kính sai!',
  },
  {
    id: 'pair-7',
    leftEn: 'Volume of revolution ($V = \\pi\\int r^2\\,dx$)',
    leftVi: 'Thể tích tròn xoay (lũy thừa bậc 2 của $r$, nhân $\\pi$)',
    rightEn: 'Surface area of revolution ($S = 2\\pi\\int r\\sqrt{1 + (y\')^2}\\,dx$)',
    rightVi: 'Diện tích mặt xoay (bậc 1 của $r$, nhân $2\\pi$ và yếu tố cung $ds$)',
    examTrapNote:
      'Đề minh họa K24 OISP rất hay cho liên tiếp cả "volume" và "surface area" — tuyệt đối không nhầm $r^2\\,dx$ với $r\\,ds$.',
  },
  {
    id: 'pair-8',
    leftEn: 'Convergent $\\int_1^\\infty \\frac{dx}{x^p} \\iff p > 1$',
    leftVi: 'Tích phân suy rộng loại 1 (cận $\\infty$): hội tụ khi $p > 1$',
    rightEn: 'Convergent $\\int_0^1 \\frac{dx}{x^p} \\iff p < 1$',
    rightVi: 'Tích phân suy rộng loại 2 (tại $0$): hội tụ khi $p < 1$',
    examTrapNote:
      'Hai tiêu chuẩn $p$-integral có chiều bất đẳng thức NGƯỢC NHAU hoàn toàn! Riêng $p = 1$ ($\int dx/x$) luôn PHÂN KỲ ở cả hai loại.',
  },
  {
    id: 'pair-9',
    leftEn: 'General solution ($y = y_h + y_p$)',
    leftVi: 'Nghiệm tổng quát (chứa hằng số tự do $C$ hoặc $C_1, C_2$)',
    rightEn: 'Particular solution ($y_p$)',
    rightVi: 'Nghiệm riêng (không còn hằng số tự do, hoặc ứng với vế phải $f(x)$)',
    examTrapNote:
      'Với bài toán Cauchy ($y(0), y\'(0)$), PHẢI cộng $y = y_h + y_p$ TRƯỚC rồi mới thế điều kiện đầu để giải $C_1, C_2$.',
  },
  {
    id: 'pair-10',
    leftEn: 'RHS $\\alpha$ is NOT a root of $ar^2 + br + c = 0$',
    leftVi: 'Không cộng hưởng ($s = 0$): $y_p = A e^{\\alpha x}$',
    rightEn: 'RHS $\\alpha$ IS a root of multiplicity $s$',
    rightVi: 'Có cộng hưởng ($s = 1$ hoặc $2$): $y_p = x^s A e^{\\alpha x}$',
    examTrapNote:
      'Bẫy HK241 OISP Q16: PT $y\'\' + 4y\' - 21y = -4e^{7x}$ có nghiệm đặc trưng $-7$ và $3$. Vế phải là $e^{+7x}$ (không phải $-7x$!) nên $7$ KHÔNG trùng nghiệm $\\implies$ chọn $Ae^{7x}$, không nhân $x$!',
  },
  {
    id: 'pair-11',
    leftEn: 'Critical point ($f\'(c) = 0$ or $\\nexists f\'(c)$)',
    leftVi: 'Điểm tới hạn (ứng viên cực trị)',
    rightEn: 'Inflection point ($f\'\'$ changes sign)',
    rightVi: 'Điểm uốn (đổi chiều bề lõm)',
    examTrapNote:
      'Hàm $y = x^3$ có $f\'(0) = 0$ nhưng tại $x = 0$ là ĐIỂM UỐN (không phải cực trị) vì $f\'(x) = 3x^2 \\ge 0$ không đổi dấu.',
  },
  {
    id: 'pair-12',
    leftEn: 'Increasing BY $r$ / Decreasing AT rate $k$',
    leftVi: 'Tăng THÊM / Giảm VỚI TỐC ĐỘ $k \\implies \\frac{dx}{dt} = -k$',
    rightEn: 'Increasing TO $x_2$',
    rightVi: 'Tăng ĐẾN giá trị cuối $x_2$',
    examTrapNote:
      'Trong bài toán Related Rates & Cooling: "rate of decrease is $37.5^\\circ\\text{C/min}$" hoặc "walks towards the light at $0.9\\text{ m/s}$" nghĩa là đạo hàm mang DẤU ÂM ($T\'(0) = -37.5$, $x\'(t) = -0.9$).',
  },
];
