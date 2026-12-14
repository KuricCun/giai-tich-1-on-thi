import { QuestionTranslation } from '../../types';

export const EXAMS_EN_TO_VI: Record<string, QuestionTranslation> = {
  // ===================== HK251 OISP 2301 (22 Qs) =====================
  'gt-oisp251-1': {
    lang: 'vi',
    text: 'Cho hàm số $f(x)$ thỏa mãn $f(6.3) = 6.7$, $f\'(6.3) = 5$. Sử dụng xấp xỉ tuyến tính để ước lượng giá trị của $f(5.985)$, ta thu được',
    options: ['$5.1250$', '$2.8895$', '$8.275$', '$7.1105$'],
  },
  'gt-oisp251-2': {
    lang: 'vi',
    text: 'Tìm nghiệm tổng quát của phương trình vi phân $$y\' = x^2 y^2 + 9x^2 + 4y^2 + 36.$$',
    options: [
      '$y = \\tan\\left(3\\tan(x^3 + 12x)\\right) + C$',
      '$y = 3\\tan(x^3 + 12x + C)$',
      '$y = 3\\tan(x^3 + 12x) + C$',
      '$y = \\tan(x^3 + 12x + C)$',
    ],
  },
  'gt-oisp251-3': {
    lang: 'vi',
    text: 'Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $$x = \\sin t - 2t, \\quad y = 2(1 - \\cos(2t)).$$ Hàm số này nghịch biến trên khoảng nào sau đây?',
    options: [
      '$\\left(-\\dfrac{\\pi}{4}, \\dfrac{\\pi}{4}\\right)$',
      '$\\left(\\dfrac{\\pi}{2}, \\dfrac{3\\pi}{4}\\right)$',
      '$\\left(0, \\dfrac{\\pi}{4}\\right)$',
      '$\\left(\\dfrac{3\\pi}{4}, \\dfrac{5\\pi}{4}\\right)$',
    ],
  },
  'gt-oisp251-4': {
    lang: 'vi',
    text: 'Cho đường cong tham số: $$\\begin{cases} x = t^2 + 1, \\\\ y = \\sqrt{t + 2}. \\end{cases}$$ Phương trình tiếp tuyến của đường cong này tại $(1, 2)$ là',
    options: [
      '$4\\sqrt{3}x - y = 4\\sqrt{3} - 2$',
      '$4\\sqrt{3}x - y = 10$',
      'Không tồn tại tiếp tuyến',
      '$4x + y = 6$',
    ],
  },
  'gt-oisp251-5': {
    lang: 'vi',
    text: 'Sử dụng tổng Riemann trung điểm với phân hoạch đều $10$ đoạn của $[0, 1]$ để xấp xỉ $\\displaystyle \\int_0^1 x\\arctan x\\,dx$.',
    options: ['$0.2849$', '$0.2854$', '$0.2850$', '$0.2472$'],
  },
  'gt-oisp251-6': {
    lang: 'vi',
    text: 'Biết độ dài cung đường cong $y = \\cosh x$ trên đoạn $[0, \\ln 2]$ bằng $\\dfrac{a}{4}$. Xác định $a$.',
    options: ['$6$', '$\\dfrac{3}{2}$', '$5$', '$3$'],
  },
  'gt-oisp251-7': {
    lang: 'vi',
    text: 'Cho $f(x) = 10\\left(1 - e^{-t/3}\\right)$. Tìm $f^{-1}(9)$.',
    options: [
      '$3\\ln(10)$',
      '$-3\\ln\\left(\\dfrac{9}{10}\\right)$',
      '$-\\ln\\left(\\dfrac{11}{10}\\right)$',
      '$3\\ln\\left(\\dfrac{9}{10}\\right)$',
    ],
  },
  'gt-oisp251-8': {
    lang: 'vi',
    text: 'Tìm tất cả các giá trị của $a$ sao cho $$\\int_0^\\infty (x + 1)e^{ax}\\,dx = 2.$$',
    options: ['$a = -1$ hoặc $a = 1/2$', '$a = 1/2$', 'Không tồn tại $a$', '$a = -1$'],
  },
  'gt-oisp251-9': {
    lang: 'vi',
    text: 'Cho hàm số $F(x)$ thỏa mãn $F\'(x) = \\dfrac{\\arcsin^2 x}{\\sqrt{1 - x^2}}$. Biết rằng $\\lim_{x\\to 1^-} F(x) = 0$. Tìm $F(-0.9)$.',
    options: ['$-1.7599$', '$-1.0559$', '$-2.1119$', '$-1.2319$'],
  },
  'gt-oisp251-10': {
    lang: 'vi',
    text: 'Cho $y(x)$ là nghiệm của phương trình vi phân: $y\' + \\dfrac{2y}{x} = 3$, $y(1) = 1.8$, khi đó:',
    options: ['$y(2) = 2.8$', '$y(2) = 2.2$', '$y(2) = 2.5$', '$y(2) = 2.575$'],
  },
  'gt-oisp251-11': {
    lang: 'vi',
    text: 'Cho đường cong $y = \\dfrac{4}{x^2}$, với $x < 0$. Xét các hình chữ nhật có bốn đỉnh $(0, 0), (x, 0), (0, y), (x, y)$, trong đó $(x, y)$ nằm trên đồ thị hàm số trên. Tìm đỉnh $(x, y)$ của hình chữ nhật sao cho chu vi đạt giá trị nhỏ nhất.',
    options: [
      '$x = -1, y = 4$',
      '$x = -3, y = 1$',
      '$x = -2, y = 1$',
      '$x = -4, y = \\dfrac{1}{4}$',
    ],
  },
  'gt-oisp251-12': {
    lang: 'vi',
    text: 'Cho $F(x)$ là một nguyên hàm của hàm số $\\dfrac{\\ln x}{\\sqrt[3]{x}}$, thỏa mãn $F(1) = -2.25$. Phát biểu nào sau đây đúng?',
    options: [
      '$\\lim_{x\\to 0^+} F(x) = 0$',
      '$\\lim_{x\\to 0^+} F(x) = +\\infty$',
      '$\\lim_{x\\to 0^+} F(x) = 1$',
      'Các phát biểu khác đều sai.',
    ],
  },
  'gt-oisp251-13': {
    lang: 'vi',
    text: 'Cho hàm số $y = f(x)$ có đồ thị như hình vẽ bên dưới. Đặt $g(x) = \\displaystyle \\int_{-10}^x f(t)\\,dt$. Biết diện tích các miền $1$, $2$ và $3$ lần lượt là $1.3$, $3.5$ và $9.6$. Tìm giá trị lớn nhất của $g(x)$ với $-10 \\le x \\le 2$.',
    options: ['$-6.1$', '$1.5$', 'Đáp án khác', '$-7.4$'],
  },
  'gt-oisp251-14': {
    lang: 'vi',
    text: 'Tổng số đường tiệm cận (đứng, ngang, xiên) của đường cong $y = \\dfrac{x - 2}{\\sqrt{4 - x^2}}$ là',
    options: ['$3$', '$2$', '$0$', '$1$'],
  },
  'gt-oisp251-15': {
    lang: 'vi',
    text: 'Giả sử đường cong trong hình bên dưới là đồ thị của một nghiệm riêng của một trong bốn phương trình vi phân sau. Chọn phương trình đúng.',
    options: [
      '$y\' = 2y$',
      '$y\' = \\dfrac{-x^2}{y}$',
      '$y\' = -x^2 y$',
      '$y\' = -3y$',
    ],
  },
  'gt-oisp251-16': {
    lang: 'vi',
    text: 'Cho hàm số $f(x) = \\displaystyle \\int_3^{5x+4} t^3 \\sqrt{3 + t^2}\\,dt$. Tìm $f\'(-1)$.',
    options: ['$2$', '$-10$', '$0$', '$-2$'],
  },
  'gt-oisp251-17': {
    lang: 'vi',
    text: 'Hình dạng của một hồ phun nước được minh họa ở hình bên dưới. Bỏ qua bề dày thành và đáy hồ, thể tích của hồ bằng thể tích khối tròn xoay sinh ra khi quay miền phẳng giới hạn bởi đường cong $y = \\dfrac{-(x + 2)^3}{2} + \\dfrac{1}{2}$, hai trục tọa độ và đường thẳng $y = 1$ quanh trục $Oy$. Biết đơn vị trên các trục tọa độ là mét (m), thể tích của hồ bằng',
    options: ['$13.8230\\text{ m}^3$', '$16.9646\\text{ m}^3$', '$7.6296\\text{ m}^3$', '$14.4513\\text{ m}^3$'],
  },
  'gt-oisp251-18': {
    lang: 'vi',
    text: 'Tính giá trị trung bình của $f(x) = \\dfrac{x}{x^2 + 1}$ trên đoạn $-1 \\le x \\le 2$.',
    options: ['$0.4581$', '$-0.0333$', '$0.1527$', '$-0.05$'],
  },
  'gt-oisp251-19': {
    lang: 'vi',
    text: 'Cho hàm số $F(x)$ thỏa mãn $F\'(x) = \\dfrac{1}{x^2 + x + 1}$. Biết rằng $\\lim_{x\\to +\\infty} F(x) = 0$. Tìm $F(2)$.',
    options: ['$-0.4236$', '$-0.4621$', '$-0.3851$', '$-0.2311$'],
  },
  'gt-oisp251-20': {
    lang: 'vi',
    text: 'Cường độ dòng điện $I(t)$ (A - ampe) trong mạch LC gồm cuộn cảm $L$ (H - henry), tụ điện $C$ (F - fara) và nối với nguồn điện có hiệu điện thế $E(t)$ (V - vôn) thỏa mãn phương trình vi phân $$L \\cdot I\'\'(t) + \\frac{1}{C} \\cdot I(t) = E\'(t).$$ Xét mạch LC (công tắc tạm thời chưa đóng) với $L = 10\\text{ H}$, $C = 0.00625\\text{ F}$, nối với nguồn điện $E(t)$. Giả sử $E(t)$ là hằng số và khi đóng công tắc, cường độ dòng điện trong mạch thỏa mãn $I(0) = 2$, $I\'(0) = 1$, tính độ lớn của $I(3)$.',
    options: ['$1.5536\\text{ A}$', '$2.5541\\text{ A}$', '$0.5543\\text{ A}$', '$0.2455\\text{ A}$'],
  },
  'gt-oisp251-21': {
    lang: 'vi',
    text: 'Sử dụng mạch LC ở Câu 20 ($L = 10\\text{ H}$, $C = 0.00625\\text{ F}$), khi nối mạch với nguồn điện $E(t) = 110\\sin(20t)\\text{ V}$ và đóng công tắc, trong mạch xuất hiện một dòng điện không tắt dần theo thời gian (gọi là dòng dao động ổn định), ký hiệu là $I_{sp}$. Dòng điện này là nghiệm riêng (có thể tìm bằng phương pháp hệ số bất định) của phương trình vi phân $L \\cdot I\'\'(t) + \\dfrac{1}{C} \\cdot I(t) = E\'(t)$. Với các hằng số $A$ và $B$ nào đó, dạng của nghiệm riêng là',
    options: [
      '$t(A\\cos(20t) + B\\sin(20t))$',
      '$A\\sin(20t)$',
      '$At\\sin(20t)$',
      '$A\\cos(20t) + B\\sin(20t)$',
    ],
  },
  'gt-oisp251-22': {
    lang: 'vi',
    text: 'Sử dụng mạch LC và nguồn điện $E(t) = 110\\sin(20t)\\text{ V}$ ở Câu 21, tính độ lớn của $I_{sp}(1.5)$.',
    options: ['$0.0832\\text{ A}$', '$0.0884\\text{ A}$', '$0.8230\\text{ A}$', '$0.3228\\text{ A}$'],
  },

  // ===================== HK243 OISP 1111 (22 Qs) =====================
  'gt-oisp243-1': {
    lang: 'vi',
    text: 'Cho hàm số $y(x)$ thỏa mãn phương trình: $$y\' - \\frac{e^{-6x} + 2}{2}y = \\frac{e^{-6x} + 2}{2y},$$ với điều kiện $y(0) = 1$. Tính $y(1)$, biết $y(1) > 0$.',
    options: ['Đáp án khác', '$2.566$', '$-1.784$', '$4.056$', '$13.486$'],
  },
  'gt-oisp243-2': {
    lang: 'vi',
    text: 'Nước nóng ở nhiệt độ $100^\\circ\\text{C}$ được rót vào một cái ly đặt trong phòng có nhiệt độ phòng không đổi là $25^\\circ\\text{C}$. Sau $10$ phút, nhiệt độ của nước là $55^\\circ\\text{C}$. Hỏi mất bao lâu (tính bằng phút) để nước nguội xuống còn $30^\\circ\\text{C}$? Theo định luật làm nguội Newton, tốc độ biến thiên nhiệt độ của nước tỉ lệ thuận với hiệu giữa nhiệt độ của nước và nhiệt độ phòng.',
    options: ['$28.8945$', '$24.0145$', 'Đáp án khác', '$29.5545$', '$30.5745$'],
  },
  'gt-oisp243-3': {
    lang: 'vi',
    text: 'Tìm số nguyên nhỏ nhất trong tập giá trị của hàm số $f(x) = 16 + \\sqrt{16x - x^2}$.',
    options: ['$19$', '$14$', 'Đáp án khác', '$20$', '$16$'],
  },
  'gt-oisp243-4': {
    lang: 'vi',
    text: 'Một chất điểm chuyển động qua lại trên một đường thẳng. Vận tốc của nó tại thời điểm $t$ là $$v(t) = 4.5\\cos(2\\pi t) + 6.5t.$$ Tính độ dời của chất điểm từ $t = 1$ đến $t = 3$.',
    options: ['$26.36$', 'Đáp án khác', '$17.15$', '$26.0$', '$32.25$'],
  },
  'gt-oisp243-5': {
    lang: 'vi',
    text: 'Cho hàm số $f(x)$ thỏa mãn: $$f(5) = -1,\\; f\'(5) = 2,\\; f\'\'(5) = 1,\\; \\text{và } f\'\'\'(5) = -3.$$ Sử dụng khai triển Taylor đến bậc ba tại $x = 5$ để ước lượng giá trị của $f(4.9)$.',
    options: ['$-1.1945$', '$-6.5945$', '$-8.1245$', 'Đáp án khác', '$7.9155$'],
  },
  'gt-oisp243-6': {
    lang: 'vi',
    text: 'Xét phương trình vi phân $$y\'\'(x) - 16y\'(x) + 64y(x) = 6\\sin(8x).$$ Theo phương pháp tìm nghiệm riêng, ta tìm một nghiệm riêng $y_p$ có dạng: $$y_p = A\\cos(8x) + B\\sin(8x).$$ Tìm giá trị của $B$.',
    options: ['$4.09$', 'Đáp án khác', '$4.7$', '$0$', '$-6.02$'],
  },
  'gt-oisp243-7': {
    lang: 'vi',
    text: 'Tính giá trị trung bình của hàm số $f(x) = \\begin{cases} 7x, & \\text{nếu } 0 \\le x \\le 5 \\\\ 8\\sin(x), & \\text{nếu } -5 \\le x \\le 0 \\end{cases}$ trên đoạn $[-5, 5]$.',
    options: ['Đáp án khác', '$14.5669$', '$8.1769$', '$12.3369$', '$3.2669$'],
  },
  'gt-oisp243-8': {
    lang: 'vi',
    text: 'Cho $f(x) = \\begin{cases} 8x + 9 & \\text{nếu } x < 0 \\\\ \\sqrt{8x^2 + 16} & \\text{nếu } x \\ge 0. \\end{cases}$ Tính $f(-1)$.',
    options: ['$7.05$', '$-5.17$', 'Đáp án khác', '$-6.51$', '$1$'],
  },
  'gt-oisp243-9': {
    lang: 'vi',
    text: 'Xét hệ phương trình $$\\begin{cases} x\'(t) = 6x(t) - 36y(t) + t, \\\\ y\'(t) = 2x(t) - 12y(t) - \\frac{1}{36}, \\end{cases}$$ với điều kiện: $x(0) = y(0) = 0$. Tìm giá trị của $x(2.1)$.',
    options: ['Đáp án khác', '$4.41$', '$13.35$', '$9.89$', '$-2.74$'],
  },
  'gt-oisp243-10': {
    lang: 'vi',
    text: 'Tính diện tích miền phẳng nằm dưới đường cong $y = xe^{-x^2}$ và phía trên trục $Ox$, với $x \\ge 2$.',
    options: ['$1.9092$', '$4.5192$', '$9.1192$', 'Đáp án khác', '$0.0092$'],
  },
  'gt-oisp243-11': {
    lang: 'vi',
    text: 'Tính tích phân suy rộng $$\\int_0^9 \\frac{1}{\\sqrt{x}(x + 1)}\\,dx.$$',
    options: ['$2.4281$', 'Đáp án khác', '$8.0781$', '$-7.3419$', '$2.4981$'],
  },
  'gt-oisp243-12': {
    lang: 'vi',
    text: 'Cho hàm số $f(x)$ thỏa mãn $f(1) = 2$, $f(4) = -1$, $f\'(1) = -2$, và $f\'(4) = -4$. Tính $\\displaystyle \\int_1^4 xf\'\'(x)\\,dx$.',
    options: ['Đáp án khác', '$-3.22$', '$-5.87$', '$-11.0$', '$-15.49$'],
  },
  'gt-oisp243-13': {
    lang: 'vi',
    text: 'Cho $g(x) = 9x$ và hàm số $f(x)$ thỏa mãn $f^{-1}(12) = 2$ và $f\'(2) = 10$. Xét hàm số $h(x) = (g \\circ f^{-1})(x)$. Tính $h\'(12)$.',
    options: ['$2.48$', '$0.9$', '$10.51$', 'Đáp án khác', '$-2.84$'],
  },
  'gt-oisp243-14': {
    lang: 'vi',
    text: 'Điểm $M(a, b)$ nằm trên đồ thị của hàm số $f(x) = 1.3e^x - x$. Biết rằng tiếp tuyến của đồ thị tại $M$ song song với đường thẳng $y = 1.2x - 2.4$, tìm giá trị của $a$.',
    options: ['$-6.6139$', '$-0.9839$', '$-0.9039$', '$0.5261$', 'Đáp án khác'],
  },
  'gt-oisp243-15': {
    lang: 'vi',
    text: 'Đồ thị của hàm số $f(x) = xe^x$ có bao nhiêu đường tiệm cận xiên?',
    options: ['$2$', '$1$', '$0$', '$3$', 'Đáp án khác'],
  },
  'gt-oisp243-16': {
    lang: 'vi',
    text: 'Sử dụng quy tắc trung điểm với $n = 7$ để xấp xỉ tích phân: $\\displaystyle \\int_4^9 (x^2 + 7x)\\,dx$.',
    options: ['$450.3541$', '$447.0241$', '$448.3241$', '$448.9541$', 'Đáp án khác'],
  },
  'gt-oisp243-17': {
    lang: 'vi',
    text: 'Cho $f(x) = 2^x + 9x - 5$. Tính $(f^{-1})\'(6)$.',
    options: ['$0.0963$', '$-0.7337$', 'Đáp án khác', '$-8.5937$', '$-1.5737$'],
  },
  'gt-oisp243-18': {
    lang: 'vi',
    text: 'Cho $E$ là miền giới hạn bởi đường cong $y = 2 + 0.2x^2$, các đường thẳng $x = 0.5$, $x = R$ và trục $Ox$. Gọi $V$ là khối tròn xoay thu được khi quay $E$ quanh trục $Oy$. Biết rằng $R$ đang tăng với tốc độ $1.4\\text{ cm/s}$, hỏi thể tích của $V$ đang tăng nhanh cỡ nào (tính bằng $\\text{cm}^3/\\text{s}$) tại thời điểm $R = 3.2\\text{ cm}$?',
    options: ['$106.3458$', '$106.9458$', '$107.5958$', '$113.9458$', 'Đáp án khác'],
  },
  'gt-oisp243-19': {
    lang: 'vi',
    text: 'Một lực $F(x) = \\dfrac{x^4}{x^2 + 4}$ (newton) tác dụng lên một vật khi vật cách gốc tọa độ $x$ mét. Tính công thực hiện (tính bằng jun) để di chuyển vật từ $x = 3$ đến $x = 9$?',
    options: ['$222.8647$', '$212.9547$', '$219.1747$', 'Đáp án khác', '$214.0647$'],
  },
  'gt-oisp243-20': {
    lang: 'vi',
    text: 'Giả sử bán kính của một hình tròn đang tăng với tốc độ $1.5\\text{ mm/giây}$. Hỏi tốc độ biến thiên (tính bằng $\\text{mm}^2/\\text{giây}$) của diện tích hình tròn tại thời điểm diện tích bằng $395\\text{ mm}^2$ là bao nhiêu?',
    options: ['$105.6805$', 'Đáp án khác', '$98.1405$', '$98.7805$', '$110.7805$'],
  },
  'gt-oisp243-21': {
    lang: 'vi',
    text: 'Cho $a$ và $b$ là hai số thực sao cho $$8(x - 9)^{11} + 16(x - 9)^8 \\sim a(x - 9)^b \\text{ khi } x \\to 9.$$ Tìm giá trị của $b$.',
    options: ['$9$', 'Đáp án khác', '$8$', '$10$', '$11$'],
  },
  'gt-oisp243-22': {
    lang: 'vi',
    text: 'Giải phương trình vi phân $y\'\'(x) - 5y\'(x) + 6y(x) = 0$, ta thu được nghiệm tổng quát $y(x) = C_1 e^{3x} + C_2 e^{kx}$, với $C_1, C_2$ là hằng số. Tìm giá trị của $k$.',
    options: ['$4$', '$2$', '$5$', '$3$', 'Đáp án khác'],
  },

  // ===================== HK241 OISP 0707 (22 Qs) =====================
  'gt-oisp241-1': {
    lang: 'vi',
    text: 'Cho hàm số $f$ thỏa mãn $f(0) = 1$, $f\'(0) = -3$. Cho hàm số $g$ xác định bởi $g(x) = xf(-7x + 7)$. Tính $g\'(1)$.',
    options: ['$14$', '$28$', '$22$', 'Đáp án khác', '$42$'],
  },
  'gt-oisp241-2': {
    lang: 'vi',
    text: 'Cho $a > 1$ là hằng số. Tìm giá trị của $$\\int_a^{+\\infty} \\frac{1}{x\\ln^2 x}\\,dx.$$',
    options: [
      '$\\ln(\\ln^3(a))$',
      'Đáp án khác',
      '$-\\dfrac{4}{\\ln^4(a)}$',
      '$\\dfrac{4}{\\ln^4(a)}$',
      '$\\dfrac{1}{\\ln(a)}$',
    ],
  },
  'gt-oisp241-3': {
    lang: 'vi',
    text: 'Cho hàm số $f$ xác định bởi $f(x) = \\dfrac{1}{\\sqrt[4]{1 + 2x}}$. Sử dụng xấp xỉ tuyến tính của $f$ tại $x_0 = 0$ để xấp xỉ $f(0.083)$.',
    options: ['$1.0578$', '$0.9971$', '$1.0071$', 'Đáp án khác', '$0.9585$'],
  },
  'gt-oisp241-4': {
    lang: 'vi',
    text: 'Một người cao $1.5\\text{ m}$ đi thẳng về phía một cột đèn đường cao $6\\text{ m}$ như minh họa trong Hình 1. Tìm mối liên hệ giữa góc nhìn $\\alpha$ và khoảng cách $x$ từ người đó đến cột đèn.',
    options: [
      '$\\tan\\alpha = \\dfrac{x}{4.5}$',
      '$\\tan\\alpha = \\dfrac{4.5}{x}$',
      'Đáp án khác',
      '$\\tan\\alpha = \\dfrac{4.5}{\\sqrt{x^2 + 4.5^2}}$',
      '$\\tan\\alpha = 4.5x$',
    ],
  },
  'gt-oisp241-5': {
    lang: 'vi',
    text: 'Tham khảo Hình 1 (người cao $1.5\\text{ m}$, cột đèn cao $6\\text{ m}$). Giả sử người này đi về phía cột đèn với tốc độ không đổi $0.9\\text{ m/s}$, hỏi tốc độ biến thiên của góc nhìn $\\alpha$ (tính bằng radian trên giây) khi người đó cách cột đèn $15\\text{ m}$ là bao nhiêu?',
    options: ['Đáp án khác', '$0.0297$', '$0.0165$', '$0.015$', '$0.0044$'],
  },
  'gt-oisp241-6': {
    lang: 'vi',
    text: 'Cho $y = y(x)$ là hàm số xác định từ các phương trình tham số: $$x(t) = 3t + 7\\sqrt[3]{t + 1}, \\quad y(t) = 2 - t^2.$$ Kết luận nào đúng về cực trị của $y$ theo $x$?',
    options: [
      'Có một cực tiểu và không có cực đại',
      'Đáp án khác',
      'Có một cực đại và một cực tiểu',
      'Không có cực trị',
      'Có một cực đại và không có cực tiểu',
    ],
  },
  'gt-oisp241-7': {
    lang: 'vi',
    text: 'Cho $I = \\displaystyle \\int \\frac{1}{\\sqrt[3]{x^2} + 9}\\,dx$. Sử dụng phép đổi biến $x = t^3$, tích phân $I$ chuyển thành tích phân nào?',
    options: [
      '$\\displaystyle \\int \\frac{1}{t^2 + 9}\\,dt$',
      '$\\displaystyle \\int \\frac{3t^2}{t + 9}\\,dt$',
      'Đáp án khác',
      '$\\displaystyle \\int \\frac{3t^2}{t^2 + 9}\\,dt$',
      '$\\displaystyle \\int \\frac{1}{t + 9}\\,dt$',
    ],
  },
  'gt-oisp241-8': {
    lang: 'vi',
    text: 'Tiếp tục Câu 7 ($I = \\displaystyle \\int \\frac{1}{\\sqrt[3]{x^2} + 9}\\,dx$ với $x = t^3$), kết quả khi tính $I$ theo $t$ là gì?',
    options: [
      'Đáp án khác',
      '$3t - 9\\ln(t^2 + 9) + C$',
      '$3\\left[t + 9\\ln(t^2 + 9)\\right] + C$',
      '$3t - \\arctan\\dfrac{t}{3} + C$',
      '$3\\left(t - 3\\arctan\\dfrac{t}{3}\\right) + C$',
    ],
  },
  'gt-oisp241-9': {
    lang: 'vi',
    text: 'Cho hàm số $f$ có đồ thị của $f\'$ được cho như trong Hình 2, và $f(-2) = 2.41$. Giá trị của $f(3)$ là bao nhiêu?',
    options: ['$4.91$', '$5.91$', '$3.91$', '$5.41$', 'Đáp án khác'],
  },
  'gt-oisp241-10': {
    lang: 'vi',
    text: 'Tham khảo Hình 2 (đồ thị của $f\'$) và $f(-2) = 2.41$. Tìm giá trị nhỏ nhất của $f$ trên $[-2, 3]$.',
    options: ['Đáp án khác', '$1.91$', '$-1.09$', '$2.66$', '$2.91$'],
  },
  'gt-oisp241-11': {
    lang: 'vi',
    text: 'Cho $H$ là miền giới hạn bởi đường cong $y = \\dfrac{x}{\\sqrt{x - 2}}$ và trục $Ox$, với $2 < x \\le 6$ (bỏ qua đơn vị). Tính diện tích của $H$.',
    options: ['$6.6667$', '$13.3333$', '$+\\infty$', '$154.6667$', 'Đáp án khác'],
  },
  'gt-oisp241-12': {
    lang: 'vi',
    text: 'Cho $H$ là miền giới hạn bởi $y = \\dfrac{x}{\\sqrt{x - 2}}$ và trục $Ox$, với $2 < x \\le 6$. Thể tích của khối tròn xoay tạo thành khi quay $(H)$ quanh trục $Oy$ được tính bởi tích phân nào sau đây?',
    options: [
      '$\\pi\\displaystyle\\int_2^6 \\frac{x^2}{\\sqrt{x-2}}\\,dx$',
      '$\\pi\\displaystyle\\int_2^6 \\frac{x^2}{x-2}\\,dx$',
      'Đáp án khác',
      '$2\\pi\\displaystyle\\int_2^6 \\frac{x^2}{x-2}\\,dx$',
      '$2\\pi\\displaystyle\\int_2^6 \\frac{x^2}{\\sqrt{x-2}}\\,dx$',
    ],
  },
  'gt-oisp241-13': {
    lang: 'vi',
    text: 'Tìm giá trị thể tích ở Câu 12 ($2\\pi\\displaystyle\\int_2^6 \\frac{x^2}{\\sqrt{x-2}}\\,dx$).',
    options: ['$314.997$', '$+\\infty$', '$315.021$', '$315.009$', 'Đáp án khác'],
  },
  'gt-oisp241-14': {
    lang: 'vi',
    text: 'Cho hàm số $f$ xác định bởi $$f(x) = \\begin{cases} 2x + 1, & \\text{nếu } x \\le 6, \\\\ 13, & \\text{nếu } x > 6. \\end{cases}$$ Tính $\\displaystyle \\int_4^7 f(x)\\,dx$.',
    options: ['$3$', '$36$', 'Đáp án khác', '$35$', '$55$'],
  },
  'gt-oisp241-15': {
    lang: 'vi',
    text: 'Xét phương trình vi phân $$y\'\' + 4y\' - 21y = -4e^{7x} \\quad (1)$$ Hàm số nào dưới đây **không** phải là nghiệm của phương trình thuần nhất $y\'\' + 4y\' - 21y = 0$?',
    options: [
      '$-8e^{-7x}$',
      '$-4e^{-7x} + 6e^{3x}$',
      '$-8e^{-7x} + 6xe^{-7x}$',
      'Đáp án khác',
      '$26e^{3x}$',
    ],
  },
  'gt-oisp241-16': {
    lang: 'vi',
    text: 'Sử dụng phương pháp hệ số bất định để tìm một nghiệm riêng, dạng nào dưới đây cần được chọn để tìm nghiệm riêng của phương trình $(1)$: $y\'\' + 4y\' - 21y = -4e^{7x}$?',
    options: ['$(Ax + B)e^{7x}$', '$Ae^{-7x}$', '$Axe^{-7x}$', '$Axe^{7x}$', '$Ae^{7x}$'],
  },
  'gt-oisp241-17': {
    lang: 'vi',
    text: 'Tìm giá trị của $A$ trong Câu 16 ($y\'\' + 4y\' - 21y = -4e^{7x}$ với $y_p = Ae^{7x}$).',
    options: ['$13/28$', '$-1/14$', 'Đáp án khác', '$-1/7$', '$3/28$'],
  },
  'gt-oisp241-18': {
    lang: 'vi',
    text: 'Đồ thị nào trong Hình 3 tương ứng với một nghiệm của phương trình vi phân $y\'(x) = 2\\sqrt{y(x)}$?',
    options: ['Đồ thị (A)', 'Đồ thị (C)', 'Đáp án khác', 'Đồ thị (B)', 'Đồ thị (D)'],
  },
  'gt-oisp241-19': {
    lang: 'vi',
    text: 'Một tách trà nóng có nhiệt độ ban đầu là $93^\\circ\\text{C}$ được mang vào một căn phòng có nhiệt độ không đổi là $18^\\circ\\text{C}$. Biết rằng tốc độ giảm nhiệt độ của trà tỉ lệ thuận với hiệu giữa nhiệt độ của trà và nhiệt độ phòng. Gọi $T = T(t)$ là nhiệt độ (tính bằng $^\\circ\\text{C}$) của trà sau $t$ phút kể từ khi mang vào phòng. Chọn phát biểu đúng bên dưới (trong đó $k$ là hằng số).',
    options: [
      '$T\' = k(T - 18) - 18,\\; T(0) = 93$',
      '$T\' = k(93 - T) + 93,\\; T(0) = 18$',
      '$T\' = k(T - 18),\\; T(0) = 93$',
      '$T\' = k(93 - T),\\; T(0) = 18$',
      'Đáp án khác',
    ],
  },
  'gt-oisp241-20': {
    lang: 'vi',
    text: 'Trong bài toán làm nguội trà ($T\' = k(T - 18),\\; T(0) = 93$), biết thêm rằng ngay khi vừa mang trà vào phòng, tốc độ giảm nhiệt độ là $37.5^\\circ\\text{C/phút}$. Hàm số nào sau đây là nghiệm của phương trình ở Câu 19? Ở đây $C$ ký hiệu cho một hằng số.',
    options: [
      '$T(t) = 18 + Ce^{-0.5t}$.',
      '$T(t) = 18 - Ce^{0.5t}$.',
      '$T(t) = 93 - Ce^{0.5t}$.',
      'Đáp án khác',
      '$T(t) = 93 + Ce^{-0.5t}$.',
    ],
  },
  'gt-oisp241-21': {
    lang: 'vi',
    text: 'Với tách trà nóng ở các Câu 19–20 ($T(t) = 18 + Ce^{-0.5t}$ với $T(0) = 93$), kết quả nào gần nhất với nhiệt độ của trà sau $6$ phút ở trong phòng?',
    options: ['$40.2412\\;(^\\circ\\text{C})$', '$41.4112\\;(^\\circ\\text{C})$', '$21.7340\\;(^\\circ\\text{C})$', 'Đáp án khác', '$35.4133\\;(^\\circ\\text{C})$'],
  },
  'gt-oisp241-22': {
    lang: 'vi',
    text: 'Hàm số nào bên dưới là nghiệm của phương trình vi phân $xy\' - 3y = 4x^4 e^{1-x}$ với điều kiện $y(1) = 1$?',
    options: [
      'Đáp án khác',
      '$y = x^3(5 - 4e^{1-x})$',
      '$y = x^3(1 - 4e^{1-x})$',
      '$y = x^3(4 - 4e^{1-x})$',
      '$y = x^3(-3 + 4e^{1-x})$',
    ],
  },

  // ===================== AP HK261 (22 Qs) =====================
  'gt-ap261-1': {
    lang: 'vi',
    text: 'Hình vẽ cho đồ thị của một hàm số $f$ có miền xác định $[-1, 3]$: gồm ba đoạn thẳng nối các điểm được đánh dấu $(-1, 0)$, $(1, 2)$, $(2, -1)$ và $(3, 0)$. Đồ thị nào trong các đồ thị $(\\text{I})$–$(\\text{IV})$ là đồ thị của $y = -f(2 - x) + 1$?',
    options: ['Đồ thị $(\\text{I})$', 'Đồ thị $(\\text{II})$', 'Đồ thị $(\\text{III})$', 'Đồ thị $(\\text{IV})$'],
  },
  'gt-ap261-2': {
    lang: 'vi',
    text: 'Tìm $L = \\displaystyle \\lim_{n\\to\\infty} n\\left(\\sqrt{n^2 + 2n} - \\sqrt[3]{n^3 + 3n^2}\\right)$.',
    options: ['$L = 0$', '$L = 1$', '$L = \\dfrac{3}{2}$', '$L = \\dfrac{1}{2}$'],
  },
  'gt-ap261-3': {
    lang: 'vi',
    text: 'Cho $a \\neq 0$ là một hằng số thực và xét $$f(x) = \\begin{cases} \\dfrac{e^x + e^{-x} - 2\\cos x}{a x \\sin x}, & -\\pi < x < 0, \\\\ 1, & x = 0, \\\\ \\dfrac{\\sin(\\pi x)}{\\pi x |1 - x|}, & x > 0,\\; x \\neq 1. \\end{cases}$$ Phát biểu nào đúng?',
    options: [
      '$f$ liên tục tại $0$ chỉ khi $a = 2$; $f$ có gián đoạn bước nhảy tại $x = 1$.',
      '$f$ liên tục tại $0$ chỉ khi $a = 2$; $f$ có gián đoạn khử được tại $x = 1$.',
      '$f$ liên tục tại $0$ chỉ khi $a = 1$; $f$ có gián đoạn bước nhảy tại $x = 1$.',
      '$f$ liên tục tại $0$ chỉ khi $a = 1$; $f$ có gián đoạn khử được tại $x = 1$.',
    ],
  },
  'gt-ap261-4': {
    lang: 'vi',
    text: 'Một trạm xử lý nước chứa nước trong một bể có dạng hình nón cụt tròn xoay với trục thẳng đứng (xem hình): chiều cao $4\\text{ m}$, bán kính đáy $1\\text{ m}$ và bán kính miệng $3\\text{ m}$. Nước được bơm vào bể với tốc độ không đổi $2\\text{ m}^3/\\text{phút}$. Gọi $h$ là độ sâu của nước và $r$ là bán kính mặt thoáng của nước. Tại thời điểm $h = 2\\text{ m}$, hỏi $r$ đang tăng nhanh cỡ nào (tính bằng $\\text{m/phút}$)?',
    options: ['$0.0796$', '$0.1194$', '$0.1592$', '$0.0354$'],
  },
  'gt-ap261-5': {
    lang: 'vi',
    text: 'Một bể chứa thứ hai đóng kín gồm một hình trụ tròn bán kính $r$ gắn thêm hai bán cầu bán kính $r$ ở hai đầu; tổng thể tích của nó phải bằng $36\\pi\\text{ m}^3$. Tính trên mỗi mét vuông, vật liệu làm hai đầu bán cầu đắt gấp đôi vật liệu làm thành trụ. Tìm bán kính $r$ (tính bằng m) của bể chứa có chi phí rẻ nhất.',
    options: ['$1.6510$', '$1.8899$', '$2.0801$', '$3.0000$'],
  },
  'gt-ap261-6': {
    lang: 'vi',
    text: 'Đối với bể hình nón cụt ở Câu 4 (bán kính đáy $1\\text{ m}$, bán kính miệng $3\\text{ m}$, chiều cao $4\\text{ m}$), thể tích nước được tính từ số đọc của thước đo độ sâu. Thước đo chỉ $h = 2\\text{ m}$ với sai số cho phép là $\\pm 0.05\\text{ m}$. Sử dụng vi phân để ước lượng sai số phần trăm tối đa của thể tích nước tính được.',
    options: ['$2.5000\\%$', '$5.0000\\%$', '$9.6429\\%$', '$4.2857\\%$'],
  },
  'gt-ap261-7': {
    lang: 'vi',
    text: 'Gọi $T_3$ là đa thức Taylor bậc $3$ của $f(x) = \\sqrt[3]{1 + x}$ tại tâm $a = 0$. Sử dụng $T_3$ để xấp xỉ $\\sqrt[3]{1.1}$. Gọi $E = \\dfrac{M}{4!}(0.1)^4$, với $M = \\max_{[0, 0.1]} |f^{(4)}(x)|$, là cận trên sai số theo Bất đẳng thức Taylor. Cặp giá trị nào đúng?',
    options: [
      '$T_3(0.1) \\approx 1.0323,\\; E \\approx 4.12 \\times 10^{-6}$',
      '$T_3(0.1) \\approx 1.0345,\\; E \\approx 4.12 \\times 10^{-6}$',
      '$T_3(0.1) \\approx 1.0323,\\; E \\approx 2.47 \\times 10^{-5}$',
      '$T_3(0.1) \\approx 1.0323,\\; E \\approx 6.17 \\times 10^{-5}$',
    ],
  },
  'gt-ap261-8': {
    lang: 'vi',
    text: 'Một chất điểm chuyển động trong mặt phẳng sao cho vị trí của nó (tính bằng m) tại thời điểm $t \\ge 0$ (tính bằng s) là $$x = 3t^2, \\quad y = t^3 - 12t.$$ Một phần quỹ đạo của nó được cho trên hình vẽ (các chấm tròn là vị trí tại $t = 0, 1, 2, 3$). Tại thời điểm nào thì *tốc độ* của chất điểm nhỏ nhất, và tốc độ nhỏ nhất đó (tính bằng m/s) là bao nhiêu?',
    options: [
      '$t = 0\\text{ s}$; tốc độ nhỏ nhất $12\\text{ m/s}$',
      '$t = 2\\text{ s}$; tốc độ nhỏ nhất $12\\text{ m/s}$',
      '$t = \\sqrt{2}\\text{ s}$; tốc độ nhỏ nhất $6\\sqrt{3}\\text{ m/s}$',
      '$t = \\sqrt{2}\\text{ s}$; tốc độ nhỏ nhất $108\\text{ m/s}$',
    ],
  },
  'gt-ap261-9': {
    lang: 'vi',
    text: 'Cho $I = \\displaystyle \\int_{-2\\sqrt{2}}^{-2} \\frac{\\sqrt{x^2 - 4}}{x}\\,dx$. Sử dụng phép đặt $x = 2\\sec t$ với $\\dfrac{\\pi}{2} < t \\le \\pi$, khẳng định nào sau đây đúng?',
    options: [
      '$I = 2\\displaystyle\\int_{3\\pi/4}^{\\pi} \\tan^2 t\\,dt = 2 - \\frac{\\pi}{2}$',
      '$I = -2\\displaystyle\\int_{3\\pi/4}^{\\pi} \\tan^2 t\\,dt = -2 - \\frac{\\pi}{2}$',
      '$I = -2\\displaystyle\\int_{3\\pi/4}^{\\pi} \\tan t\\,dt = \\ln 2$',
      '$I = -2\\displaystyle\\int_{3\\pi/4}^{\\pi} \\tan^2 t\\,dt = \\frac{\\pi}{2} - 2$',
    ],
  },
  'gt-ap261-10': {
    lang: 'vi',
    text: 'Tính $I = \\displaystyle \\int_2^3 \\frac{x^3 + x^2 + x - 1}{x^3 - x}\\,dx$.',
    options: ['$0.8109$', '$1.8109$', '$1.0000$', '$2.3863$'],
  },
  'gt-ap261-11': {
    lang: 'vi',
    text: 'Tính $I = \\displaystyle \\int_0^{\\pi/3} \\tan^4 x\\,dx$.',
    options: ['$-1.0472$', '$0.0000$', '$1.0472$', '$2.4169$'],
  },
  'gt-ap261-12': {
    lang: 'vi',
    text: 'Trong một ca làm việc $12$ giờ tại một nhà máy xi măng ($t$ tính bằng giờ kể từ đầu ca), bụi được thải ra với tốc độ $r(t)$ (kg/giờ). Tại $t = 6$ một bộ lọc được bật lên, và với $6 \\le t \\le 12$ tốc độ được mô hình hóa bởi $r(t) = 20 + 12\\sin\\left(\\dfrac{\\pi t}{12}\\right)$. Tìm tổng lượng bụi (tính bằng kg) thải ra trong khoảng thời gian $6 \\le t \\le 12$.',
    options: ['$74.1634$', '$123.1416$', '$165.8366$', '$132.0000$'],
  },
  'gt-ap261-13': {
    lang: 'vi',
    text: 'Với nhà máy xi măng ở Câu 12, trong khoảng $0 \\le t \\le 6$ tốc độ phát thải $r(t)$ (kg/giờ) được đo mỗi giờ: $$\\begin{array}{|c|c|c|c|c|c|c|c|}\\hline t\\text{ (h)} & 0 & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline r(t)\\text{ (kg/h)} & 12 & 17 & 23 & 26 & 30 & 31 & 32 \\\\ \\hline \\end{array}$$ và với $6 \\le t \\le 12$, $r(t) = 20 + 12\\sin\\left(\\dfrac{\\pi t}{12}\\right)$. Ước lượng tổng lượng bụi (tính bằng kg) thải ra trong cả ca làm việc $0 \\le t \\le 12$, sử dụng Quy tắc trung điểm với $n = 3$ khoảng con có độ dài bằng nhau cho $0 \\le t \\le 6$ và giá trị chính xác cho $6 \\le t \\le 12$.',
    options: ['$295.8366$', '$239.8366$', '$335.8366$', '$313.8366$'],
  },
  'gt-ap261-14': {
    lang: 'vi',
    text: 'Với $r(t) = 20 + 12\\sin\\left(\\dfrac{\\pi t}{12}\\right)$ trên $[6, 12]$ từ Câu 12, gọi $r_{\\text{avg}}$ là giá trị trung bình của $r$ trên $[6, 12]$. Tìm $r_{\\text{avg}}$ (kg/giờ) và thời điểm $c \\in [6, 12]$ tại đó $r(c) = r_{\\text{avg}}$.',
    options: [
      '$r_{\\text{avg}} \\approx 27.6394,\\; c \\approx 2.6360$',
      '$r_{\\text{avg}} \\approx 27.6394,\\; c \\approx 9.0000$',
      '$r_{\\text{avg}} \\approx 26.0000,\\; c \\approx 10.0000$',
      '$r_{\\text{avg}} \\approx 27.6394,\\; c \\approx 9.3640$',
    ],
  },
  'gt-ap261-15': {
    lang: 'vi',
    text: 'Tiêm $A = 8\\text{ mg}$ chất nhuộm vào một tĩnh mạch gần tim, và nồng độ chất nhuộm trong động mạch chủ được mô hình hóa bởi $c(t) = 15t e^{-0.5t}\\;(\\text{mg/L}),\\; t \\ge 0$ (tính bằng giây), có đồ thị như hình vẽ. Nồng độ được ghi nhận trong khoảng $0 \\le t \\le 12$. Cung lượng tim là $F = \\dfrac{A}{\\int_0^{12} c(t)\\,dt}$ (tính bằng L/s). Tìm cung lượng tim, biểu diễn theo *lít trên phút*.',
    options: ['$8.1413$', '$8.0000$', '$16.5327$', '$0.1357$'],
  },
  'gt-ap261-16': {
    lang: 'vi',
    text: 'Sử dụng $c(t) = 15t e^{-0.5t}$ ($t \\ge 0$) ở Câu 15, *thời gian lưu trung bình* của chất nhuộm là $\\tau = \\dfrac{\\int_0^\\infty t c(t)\\,dt}{\\int_0^\\infty c(t)\\,dt}$. Tìm $\\tau$ (tính bằng giây).',
    options: ['$2.0000$', '$8.0000$', '$4.0000$', '$0.2500$'],
  },
  'gt-ap261-17': {
    lang: 'vi',
    text: 'Sử dụng $c(t) = 15t e^{-0.5t}$ ($t \\ge 0$) ở Câu 15, gọi $t^*$ là thời điểm mà nồng độ $c(t)$ đạt giá trị lớn nhất. Tìm nồng độ trung bình (tính bằng mg/L) của chất nhuộm trên khoảng thời gian $[0, t^*]$.',
    options: ['$5.5182$', '$7.9272$', '$4.9132$', '$15.8545$'],
  },
  'gt-ap261-18': {
    lang: 'vi',
    text: 'Một bể chứa có hình dạng bán cầu bán kính $4\\text{ m}$ với mặt tròn phẳng hướng lên trên (nằm ngang); bể chứa nước đến độ sâu $2\\text{ m}$ (xem hình). Dùng $\\rho = 1000\\text{ kg/m}^3$ và $g = 9.8\\text{ m/s}^2$. Tìm thể tích (tính bằng $\\text{m}^3$) của lượng nước trong bể.',
    options: ['$67.0206$', '$41.8879$', '$75.3982$', '$92.1534$'],
  },
  'gt-ap261-19': {
    lang: 'vi',
    text: 'Đối với bể bán cầu ở Câu 18 (bán kính $4\\text{ m}$, độ sâu nước $2\\text{ m}$, $\\rho = 1000\\text{ kg/m}^3$, $g = 9.8\\text{ m/s}^2$), tìm công (tính bằng kJ) cần thiết để bơm toàn bộ nước ra khỏi mép trên của bể.',
    options: ['$1108.3539$', '$533.6519$', '$2750.3596$', '$287.3510$'],
  },
  'gt-ap261-20': {
    lang: 'vi',
    text: 'Cho $\\mathcal{R}$ là miền nằm dưới đường cong $y = \\sqrt{x}$ và phía trên trục $Ox$, $0 \\le x \\le 9$ (xem hình). Với $0 < b < 3$, gọi $A(b)$ là diện tích phần của $\\mathcal{R}$ nằm bên dưới đường thẳng $y = b$. Tìm $A\'(1)$ và giá trị của $b$ sao cho đường thẳng $y = b$ chia $\\mathcal{R}$ thành hai phần có diện tích bằng nhau.',
    options: [
      '$A\'(1) = 8,\\; b = 1.5000$',
      '$A\'(1) \\approx 8.6667,\\; b \\approx 1.0419$',
      '$A\'(1) = 8,\\; b \\approx 1.0419$',
      '$A\'(1) = 1,\\; b \\approx 5.6696$',
    ],
  },
  'gt-ap261-21': {
    lang: 'vi',
    text: 'Một dây cáp võng xuống theo hình dạng đường dây xích $y = 2\\cosh\\dfrac{x}{2},\\; -2 \\le x \\le 2$ (độ dài tính bằng m). Tìm chiều dài $L$ của dây cáp và diện tích $S$ của mặt tròn xoay thu được khi quay dây cáp quanh trục $Ox$.',
    options: [
      '$L \\approx 4.7008,\\; S \\approx 59.0721$',
      '$L \\approx 2.3504,\\; S \\approx 35.3546$',
      '$L \\approx 4.7008,\\; S \\approx 91.1529$',
      '$L \\approx 4.7008,\\; S \\approx 70.7092$',
    ],
  },
  'gt-ap261-22': {
    lang: 'vi',
    text: 'Phát biểu nào sau đây đúng?',
    options: [
      '$\\displaystyle\\int_0^1 \\frac{dx}{\\sqrt{x + x^3}}$ hội tụ, theo tiêu chuẩn so sánh với $\\displaystyle\\int_0^1 \\frac{dx}{\\sqrt{x}}$, vì $0 < \\dfrac{1}{\\sqrt{x + x^3}} \\le \\dfrac{1}{\\sqrt{x}}$ với $0 < x \\le 1$.',
      '$\\displaystyle\\int_0^1 \\frac{dx}{\\sqrt{x + x^3}}$ phân kỳ, theo tiêu chuẩn so sánh với $\\displaystyle\\int_0^1 \\frac{dx}{x^3}$, vì $0 < \\dfrac{1}{\\sqrt{x + x^3}} \\le \\dfrac{1}{x^3}$ với $0 < x \\le 1$.',
      '$\\displaystyle\\int_1^\\infty \\frac{\\sin^2 x}{x^2}\\,dx$ phân kỳ, vì $\\sin^2 x$ không có giới hạn khi $x \\to \\infty$.',
      '$\\displaystyle\\int_1^\\infty \\frac{\\sin^2 x}{\\sqrt{x}}\\,dx$ hội tụ, theo tiêu chuẩn so sánh với $\\displaystyle\\int_1^\\infty \\frac{dx}{\\sqrt{x}}$, vì $0 \\le \\dfrac{\\sin^2 x}{\\sqrt{x}} \\le \\dfrac{1}{\\sqrt{x}}$ với $x \\ge 1$.',
    ],
  },

  // ===================== K24 OISP (36 Qs) =====================
  'gt-k24oisp-1': {
    lang: 'vi',
    text: 'Tìm nguyên hàm $F(x)$ của hàm số $f(x) = 8\\sin x + 3\\cos x$ thỏa mãn điều kiện $F\\left(\\dfrac{\\pi}{2}\\right) = 11$.',
    options: [
      '$8\\cos x - 3\\sin x - 8$.',
      '$-8\\cos x - 3\\sin x + 8$.',
      '$-8\\cos x + 3\\sin x + 8$.',
      '$-8\\cos x + 3\\sin x - 8$.',
      '$8\\cos x + 3\\sin x + 8$.',
    ],
  },
  'gt-k24oisp-2': {
    lang: 'vi',
    text: 'Tìm nguyên hàm $F(x)$ của hàm số $f(x) = 7e^x + 10x$ thỏa mãn điều kiện $F(0) = 14$.',
    options: [
      '$-7e^x + 5x^2 - 7$.',
      '$7e^x + 5x^2 - 7$.',
      '$-7e^x + x^2 + 7$.',
      '$e^x + 5x^2 + 7$.',
      '$7e^x + 5x^2 + 7$.',
    ],
  },
  'gt-k24oisp-3': {
    lang: 'vi',
    text: 'Giả sử $f\'\'(x) = -30x - 48\\sin(4x) + 4e^{2x}$ và $f\'(0) = 14$, $f(0) = -346$. Tính $f(2)$.',
    options: ['$-327.4338$.', '$-328.4338$.', '$-329.4338$.', '$-326.4338$.', '$-330.4338$.'],
  },
  'gt-k24oisp-4': {
    lang: 'vi',
    text: 'Nếu $\\displaystyle \\int_0^{\\frac{\\pi}{2}} f(x)\\,dx = 10$, hãy tính $I = \\displaystyle \\int_0^{\\frac{\\pi}{2}} \\left[8f(x) + 2\\sin x\\right]dx$.',
    options: ['$83$.', '$85$.', '$82$.', '$84$.', '$81$.'],
  },
  'gt-k24oisp-5': {
    lang: 'vi',
    text: 'Nếu $\\displaystyle \\int_{-1}^4 f(x)\\,dx = 6$ và $\\displaystyle \\int_{-1}^4 g(x)\\,dx = -3$, hãy tính $I = \\displaystyle \\int_{-1}^4 \\left[28x + 6f(x) - 2g(x)\\right]dx$.',
    options: ['$251$.', '$252$.', '$253$.', '$254$.', '$255$.'],
  },
  'gt-k24oisp-6': {
    lang: 'vi',
    text: 'Cho $g(x) = f^{-1}(x)$ là hàm ngược của $y = f(x) = e^{x/2} + 8.3$. Tính tích phân $\\displaystyle \\int_{9.3}^{15.45} g(x)\\,dx$.',
    options: ['$15.8297$.', '$18.8297$.', '$16.8297$.', '$17.8297$.', '$13.8297$.'],
  },
  'gt-k24oisp-7': {
    lang: 'vi',
    text: 'Tìm diện tích miền phẳng giới hạn bởi các đồ thị $y = \\dfrac{1}{8\\sqrt{9 - x^2}}$; $y = 0$; $x = 0$; và $x = 3$.',
    options: ['$\\dfrac{\\pi}{2}$.', '$\\dfrac{\\pi}{32}$.', '$\\dfrac{\\pi}{8}$.', '$\\dfrac{\\pi}{16}$.', '$\\dfrac{\\pi}{24}$.'],
  },
  'gt-k24oisp-8': {
    lang: 'vi',
    text: 'Tìm diện tích miền phẳng giới hạn bởi các đồ thị $y = e^{1.19x}$; $y = e^{2.31x}$; và $x = 3.99$.',
    options: ['$4260.9565$.', '$4258.9565$.', '$4261.9565$.', '$4262.9565$.', '$4259.9565$.'],
  },
  'gt-k24oisp-9': {
    lang: 'vi',
    text: 'Tìm độ dài cung của đường cong: $y = 3\\ln x$, với $5 \\le x \\le 9$.',
    options: ['$4.3800$.', '$5.3800$.', '$2.3800$.', '$6.3800$.', '$7.3800$.'],
  },
  'gt-k24oisp-10': {
    lang: 'vi',
    text: 'Một cơn gió đều thổi một con diều về hướng tây. Độ cao của con diều so với mặt đất từ vị trí nằm ngang $x = 0$ đến $x = a > 0$ mét được cho bởi $y = \\left(\\sqrt{1.17 + 2x}\\right)^3$. Tìm số thực $a$ sao cho quãng đường con diều bay được là $23.42$ mét.',
    options: ['$7.6196$.', '$4.6196$.', '$3.6196$.', '$6.6196$.', '$5.6196$.'],
  },
  'gt-k24oisp-11': {
    lang: 'vi',
    text: 'Tìm độ dài cung: $y = P(x)$, với $1 \\le x \\le 7$. Ở đây $P(x)$ là một đa thức bậc $2$ sao cho $P(1) = 19$, $P(3) = 63$, $P(7) = 247$.',
    options: ['$230.0930$.', '$228.0930$.', '$229.0930$.', '$231.0930$.', '$226.0930$.'],
  },
  'gt-k24oisp-12': {
    lang: 'vi',
    text: 'Tìm độ dài cung: $y = \\displaystyle \\int_3^x \\sqrt{7t^2 + 2}\\,dt$, với $3 \\le x \\le 11$.',
    options: ['$150.8956$.', '$149.8956$.', '$151.8956$.', '$146.8956$.', '$148.8956$.'],
  },
  'gt-k24oisp-13': {
    lang: 'vi',
    text: 'Tìm diện tích của mặt tròn xoay thu được khi quay đường cong $y = 2\\sqrt{x} + 6$, với $1 \\le x \\le 12$ quanh trục $Ox$.',
    options: ['$825.0325$.', '$830.0325$.', '$829.0325$.', '$827.0325$.', '$828.0325$.'],
  },
  'gt-k24oisp-14': {
    lang: 'vi',
    text: 'Quay đường cong $x = -\\sqrt{y^2 + 2}$, với $0 \\le y \\le 6$ quanh trục $Oy$, tính diện tích mặt tròn xoay thu được.',
    options: ['$174.2207$.', '$176.2207$.', '$173.2207$.', '$171.2207$.', '$175.2207$.'],
  },
  'gt-k24oisp-15': {
    lang: 'vi',
    text: 'Lãi suất mà Madison Finance áp dụng cho các khoản vay mua ô tô đã qua sử dụng trong một giai đoạn $7$ tháng vào năm $2022$ được xấp xỉ bởi hàm số $$r(t) = -\\frac{1}{21}t^3 + \\frac{1}{3}t^2 - 2t + 29, \\quad (0 \\le t \\le 7)$$ trong đó $t$ tính theo tháng và $r(t)$ là lãi suất phần trăm hàng năm. Lãi suất trung bình của các khoản vay mua ô tô do Madison cung cấp trong giai đoạn $7$ tháng đó là bao nhiêu?',
    options: ['$25.36$.', '$23.36$.', '$24.36$.', '$26.36$.', '$20.36$.'],
  },
  'gt-k24oisp-16': {
    lang: 'vi',
    text: 'Tính xấp xỉ độ dời của một chất điểm có vận tốc $v(t) = 7\\arcsin(t)\\;(\\text{m/s})$ từ $t = 0\\text{ s}$ đến $t = 0.5\\text{ s}$.',
    options: ['$0.8948$.', '$1.895$.', '$-0.1052$.', '$2.895$.', '$-1.105$.'],
  },
  'gt-k24oisp-17': {
    lang: 'vi',
    text: 'Vận tốc của một xe đua sau $t$ giây kể từ lúc rời vạch xuất phát là $v(t) = 65t e^{-0.6t}\\text{ ft/sec}$. Tìm giá trị xấp xỉ của quãng đường xe đua đi được trong $14$ giây đầu tiên.',
    options: ['$174.1739$.', '$177.1739$.', '$183.1739$.', '$186.1739$.', '$180.1739$.'],
  },
  'gt-k24oisp-18': {
    lang: 'vi',
    text: 'Giá trị tích lũy, hay tổng giá trị tương lai sau $T$ năm của một dòng thu nhập $R(t)$ nghìn đô la mỗi năm, hưởng lãi suất $r$ mỗi năm tính lãi kép liên tục, được cho bởi $A = e^{rT}\\displaystyle\\int_0^T R(t)e^{-rt}\\,dt$. Một công ty vừa mua một máy rửa xe tự động dự kiến mang lại doanh thu $3$ nghìn đô la mỗi năm, tính từ bây giờ đến $t$ năm sau, trong $5$ năm tới. Nếu thu nhập này được tái đầu tư vào một hoạt động kinh doanh có lãi suất $r = 12\\%$ mỗi năm tính lãi kép liên tục, hãy tìm tổng giá trị tích lũy của dòng thu nhập này sau $5$ năm.',
    options: ['$21.5530$.', '$22.5530$.', '$23.5530$.', '$20.5530$.', '$19.5530$.'],
  },
  'gt-k24oisp-19': {
    lang: 'vi',
    text: 'Tìm giá trị lớn nhất và giá trị nhỏ nhất của $$f(x) = \\int_{-4}^x (t^2 - 10t - 39)\\,dt$$ trên đoạn $[-4, 4]$.',
    options: [
      '$f_{\\max} = 25/3;\\; f_{\\min} = -808/3$.',
      '$f_{\\max} = 25/3;\\; f_{\\min} = -805/3$.',
      '$f_{\\max} = 22/3;\\; f_{\\min} = -805/3$.',
      '$f_{\\max} = 28/3;\\; f_{\\min} = -805/3$.',
      '$f_{\\max} = 22/3;\\; f_{\\min} = -808/3$.',
    ],
  },
  'gt-k24oisp-20': {
    lang: 'vi',
    text: 'Sử dụng quy tắc trung điểm với $5$ khoảng đều để ước lượng tích phân sau $I = \\displaystyle\\int_3^{12} f(x)\\,dx$, trong đó $f(x)$ được cho bởi bảng sau: $$\\begin{array}{|c|c|c|c|c|c|c|c|c|c|c|c|}\\hline x & 3 & 3.9 & 4.8 & 5.7 & 6.6 & 7.5 & 8.4 & 9.3 & 10.2 & 11.1 & 12 \\\\ \\hline f(x) & 6.3 & 4.5 & 6.5 & 5.8 & 6.0 & 3.4 & 6.7 & 5.9 & 4.1 & 7.0 & 5.7 \\\\ \\hline \\end{array}$$',
    options: ['$47.88$.', '$50.88$.', '$49.88$.', '$51.88$.', '$48.88$.'],
  },
  'gt-k24oisp-21': {
    lang: 'vi',
    text: 'Cho miền $\\mathcal{D}$ giới hạn bởi đường cong $y = \\sqrt{6x^2 + 3}$, trục $Ox$ và các đường thẳng $x = 0$, $x = 5$. Tính thể tích $V$ của khối tròn xoay khi quay miền $\\mathcal{D}$ quanh trục $Ox$.',
    options: ['$280\\pi$.', '$40$.', '$265\\pi$.', '$310\\pi$.', '$265$.'],
  },
  'gt-k24oisp-22': {
    lang: 'vi',
    text: 'Tìm thể tích của khối tròn xoay thu được khi quay miền giới hạn bởi các đường $x = 0$, $y = -16$, $y = x^2 - 8x$ quanh trục $Oy$.',
    options: ['$64/3$.', '$128/3$.', '$\\pi \\cdot 128/3$.', '$\\pi \\cdot 64/3$.', '$32/3$.'],
  },
  'gt-k24oisp-23': {
    lang: 'vi',
    text: 'Khi một chất điểm ở cách gốc tọa độ một khoảng $x$ mét, một lực $F(x) = \\dfrac{1}{x^2 + 4x + 40}$ (newton) tác dụng lên nó. Tính công thực hiện khi di chuyển chất điểm từ $x = 4$ đến $x = 6\\sqrt{3} - 2$?',
    options: ['$\\dfrac{\\pi}{19}$.', '$\\dfrac{\\pi}{12}$.', '$\\dfrac{\\pi}{18}$.', '$\\dfrac{\\pi}{72}$.', '$\\dfrac{\\pi}{6}$.'],
  },
  'gt-k24oisp-24': {
    lang: 'vi',
    text: 'Khi một chất điểm ở cách gốc tọa độ một khoảng $x$ mét, một lực $F(x) = \\dfrac{1}{\\sqrt{-16x^2 + 128x + 528}}$ (newton) tác dụng lên nó. Tính công thực hiện khi di chuyển chất điểm từ $x = 7.5$ đến $x = 11$?',
    options: ['$\\dfrac{\\pi}{4}$.', '$\\dfrac{\\pi}{3}$.', '$\\dfrac{\\pi}{12}$.', '$\\dfrac{\\pi}{9}$.', '$\\dfrac{\\pi}{7}$.'],
  },
  'gt-k24oisp-25': {
    lang: 'vi',
    text: 'Khi một chất điểm ở cách gốc tọa độ một khoảng $x$ mét, một lực $F(x) = \\ln(7 + 3x)$ (newton) tác dụng lên nó. Tính công thực hiện khi di chuyển chất điểm từ $x = 1$ đến $x = 5$?',
    options: ['$10.9924$.', '$12.9924$.', '$8.9924$.', '$9.9924$.', '$11.9924$.'],
  },
  'gt-k24oisp-26': {
    lang: 'vi',
    text: 'Khi một chất điểm ở cách gốc tọa độ một khoảng $x$ mét, một lực $F(x) = \\dfrac{79}{\\sqrt{144 - x^2}}$ (newton) tác dụng lên nó. Tính công thực hiện khi di chuyển chất điểm từ $x = 1$ đến $x = 7$?',
    options: ['$44.6123$.', '$42.6123$.', '$43.6123$.', '$40.6123$.', '$41.6123$.'],
  },
  'gt-k24oisp-27': {
    lang: 'vi',
    text: 'Tính tích phân $$\\int_1^{+\\infty} \\frac{4x^2\\,dx}{6 + x^4}.$$',
    options: ['$1.6309$.', '$4.6309$.', '$2.6309$.', '$0.6309$.', '$3.6309$.'],
  },
  'gt-k24oisp-28': {
    lang: 'vi',
    text: 'Tính tích phân $$\\int_{\\sqrt{2145}}^{+\\infty} \\frac{dx}{x \\cdot \\sqrt[4]{x^2 + 256}}.$$',
    options: ['$-1.708$.', '$-0.7078$.', '$0.2922$.', '$2.292$.', '$1.292$.'],
  },
  'gt-k24oisp-29': {
    lang: 'vi',
    text: 'Tổng lợi nhuận của một công ty (tính bằng đô la) khi sản xuất $x$ đơn vị sản phẩm là $P(x)$. Công ty xác định được lợi nhuận biên của mình là $P\'(x) = 152e^{-0.04x}$. Giả sử công ty có thể sản xuất vô hạn đơn vị sản phẩm này. Khi đó tổng lợi nhuận sẽ là bao nhiêu?',
    options: ['$3802.0$.', '$3798.0$.', '$3799.0$.', '$3800.0$.', '$3801.0$.'],
  },
  'gt-k24oisp-30': {
    lang: 'vi',
    text: 'Tính tích phân $$\\int_5^{+\\infty} \\frac{9\\,dx}{\\sqrt{x^2 + x^4}}.$$',
    options: ['$4.7882$.', '$3.7882$.', '$2.7882$.', '$5.7882$.', '$1.7882$.'],
  },
  'gt-k24oisp-31': {
    lang: 'vi',
    text: 'Cho $a$ là số thực sao cho $$\\lim_{x\\to +\\infty} \\left(\\sqrt{x^2 + 6x + 6} - x - a\\right) = 0.$$ Tính $$a + \\int_6^{+\\infty} \\frac{dx}{(x + a)(x - 3)^2}.$$',
    options: ['$7.0250$.', '$3.0250$.', '$6.0250$.', '$4.0250$.', '$5.0250$.'],
  },
  'gt-k24oisp-32': {
    lang: 'vi',
    text: 'Tìm giá trị xấp xỉ của $m$ thỏa mãn $$\\int_0^8 \\frac{m\\,dx}{\\sqrt{64 - x^2}} = \\int_1^5 \\frac{x^2\\,dx}{\\sqrt{x - 1}}.$$',
    options: ['$15.4858$.', '$17.4858$.', '$14.4858$.', '$16.4858$.', '$18.4858$.'],
  },
  'gt-k24oisp-33': {
    lang: 'vi',
    text: 'Hàm số nào là nghiệm của phương trình vi phân $y\' + \\dfrac{9}{x}y = 5x$, với $C$ là hằng số tùy ý?',
    options: [
      '$y = \\dfrac{5}{12}x^2 + Cx^{-9}$.',
      '$y = \\dfrac{5}{11}x^2 + Cx^{9}$.',
      '$y = \\dfrac{1}{2}x^2 + Cx^{9}$.',
      '$y = \\dfrac{5}{11}x^2 + Cx^{-9}$.',
      '$y = \\dfrac{1}{2}x^2 + Cx^{-9}$.',
    ],
  },
  'gt-k24oisp-34': {
    lang: 'vi',
    text: 'Cho $y(x)$ là hàm số thỏa mãn $y\'\' - 5y\' = 2x^2 + 3$, $y(0) = 0$, $y\'(0) = 0$. Tính $y(2)$.',
    options: ['$2779.3682$.', '$2783.3682$.', '$2781.3682$.', '$2782.3682$.', '$2780.3682$.'],
  },
  'gt-k24oisp-35': {
    lang: 'vi',
    text: 'Cho $y(x)$ là hàm số thỏa mãn $y\'\' - 5y\' - 14y = 0$, $y(0) = 7$, $y\'(0) = 22$. Tính $y(1.14)$.',
    options: ['$11689.0311$.', '$11686.0311$.', '$11688.0311$.', '$11690.0311$.', '$11687.0311$.'],
  },
  'gt-k24oisp-36': {
    lang: 'vi',
    text: 'Cho $y(x) = axe^{5x}$ là hàm số thỏa mãn $y\'\' - 12y\' + 35y = -5.92e^{5x}$. Tìm giá trị của $a$.',
    options: ['$0.96$.', '$2.96$.', '$1.96$.', '$4.96$.', '$3.96$.'],
  },
};
