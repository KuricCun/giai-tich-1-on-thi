import { QuestionTranslation } from '../../types';

export const THEORY_EXTRA_TRANS: Record<string, QuestionTranslation> = {
  'th-ch1-1': {
    lang: 'en',
    text: 'How many of the following $4$ limits are **indeterminate forms**: $L_1 = \\lim_{x\\to +\\infty}(x\\sqrt{x^2+4} - x^2)$, $L_2 = \\lim_{x\\to \\pi/2}\\left(2 - \\frac{2x}{\\pi}\\right)^{\\tan x}$, $L_3 = \\lim_{x\\to 0}(x + e^x)^{\\sin x}$, $L_4 = \\lim_{x\\to 0^+}(e^{-1/x} + \\ln x)$?',
    options: ['$1$', '$2$', '$3$', '$4$'],
  },
  'th-ch1-2': {
    lang: 'en',
    text: 'When evaluating a $\\frac{0}{0}$ limit as $x \\to 0$, why is replacing $\\lim_{x\\to 0}\\dfrac{\\tan x - \\sin x}{x^3} = \\lim_{x\\to 0}\\dfrac{x - x}{x^3} = 0$ **INCORRECT**?',
    options: [
      'Because $\\tan x$ and $\\sin x$ are not infinitesimals as $x \\to 0$',
      'Because substituting equivalent infinitesimals directly in a difference cancels out the leading-order terms ($1\\cdot x - 1\\cdot x = 0$)',
      'Because equivalent infinitesimals only apply as $x \\to +\\infty$',
      'Because $x^3$ in the denominator goes to $0$ faster than the numerator',
    ],
  },
  'th-ch1-3': {
    lang: 'en',
    text: 'As $x \\to +\\infty$, the order of growth **from slowest to fastest** among the following infinities is:',
    options: [
      '$x^5 \\ll (\\ln x)^{10} \\ll 2^x \\ll x^x$',
      '$(\\ln x)^{10} \\ll x^5 \\ll 2^x \\ll x^x$',
      '$(\\ln x)^{10} \\ll 2^x \\ll x^5 \\ll x^x$',
      '$2^x \\ll (\\ln x)^{10} \\ll x^5 \\ll x^x$',
    ],
  },
  'th-ch1-4': {
    lang: 'en',
    text: 'Let $f$ be infinitely differentiable at $x_0$. The coefficient of $(x - x_0)^3$ in the Taylor polynomial of $f$ centered at $x_0$ is:',
    options: [
      '$f\'\'\'(x_0)$',
      '$\\dfrac{f\'\'\'(x_0)}{3}$',
      '$\\dfrac{f\'\'\'(x_0)}{6}$',
      '$\\dfrac{f\'\'(x_0)}{2}$',
    ],
  },
  'th-ch2-1': {
    lang: 'en',
    text: 'Which of the following statements is **always true** for a function $y = f(x)$ defined in a neighborhood of $x_0$?',
    options: [
      'If $f$ is continuous at $x_0$, then $f$ is differentiable at $x_0$',
      'If $f$ is differentiable at $x_0$, then $f$ is continuous at $x_0$',
      'If $f\'(x_0) = 0$, then $x_0$ is a local extremum of $f$',
      'If $f\'(x_0)$ does not exist, then $f$ is discontinuous at $x_0$',
    ],
  },
  'th-ch2-2': {
    lang: 'en',
    text: 'At most how many **horizontal asymptotes** can the graph of a function $y = f(x)$ defined on $\\mathbb{R}$ have?',
    options: ['$1$', '$2$', '$3$', 'Infinitely many'],
  },
  'th-ch2-3': {
    lang: 'en',
    text: 'Let $y = y(x)$ be defined parametrically by $\\begin{cases} x = x(t) \\\\ y = y(t) \\end{cases}$, twice differentiable with $x\'(t) \\neq 0$. The correct formula for $y\'\'_{xx}$ is:',
    options: [
      '$\\dfrac{y\'\'(t)}{x\'\'(t)}$',
      '$\\dfrac{y\'\'(t)x\'(t) - y\'(t)x\'\'(t)}{[x\'(t)]^2}$',
      '$\\dfrac{y\'\'(t)x\'(t) - y\'(t)x\'\'(t)}{[x\'(t)]^3}$',
      '$\\dfrac{(y\'(t))\'_t}{x\'\'(t)}$',
    ],
  },
  'th-ch2-4': {
    lang: 'en',
    text: 'Let $y = f(x)$ be an invertible function such that $f(a) = b$ and $f$ is differentiable at $a$ with $f\'(a) \\neq 0$. Then $(f^{-1})\'(b)$ equals:',
    options: [
      '$\\dfrac{1}{f\'(b)}$',
      '$\\dfrac{1}{f\'(a)}$',
      '$-\\dfrac{1}{f\'(a)}$',
      '$f\'\\left(\\dfrac{1}{b}\\right)$',
    ],
  },
  'th-ch3-1': {
    lang: 'en',
    text: 'Let $f$ be continuous on $\\mathbb{R}$ and $u(x), v(x)$ be differentiable. For $G(x) = \\displaystyle\\int_{u(x)}^{v(x)} f(t)\\,dt$, which formula is correct?',
    options: [
      '$G\'(x) = f(v(x)) - f(u(x))$',
      '$G\'(x) = f(v(x))v\'(x) - f(u(x))u\'(x)$',
      '$G\'(x) = f\'(v(x))v\'(x) - f\'(u(x))u\'(x)$',
      '$G\'(x) = f(v(x))u\'(x) - f(u(x))v\'(x)$',
    ],
  },
  'th-ch3-2': {
    lang: 'en',
    text: 'The necessary and sufficient condition on the real number $p$ for both improper integrals $I_1 = \\displaystyle\\int_1^{+\\infty} \\frac{dx}{x^p}$ and $I_2 = \\displaystyle\\int_0^1 \\frac{dx}{x^p}$ to **both converge** is:',
    options: [
      '$p > 1$',
      '$p < 1$',
      '$0 < p < 1$',
      'No real number $p$ makes both converge simultaneously',
    ],
  },
  'th-ch3-3': {
    lang: 'en',
    text: 'Which of the following integrals is a **divergent improper integral** (where the Fundamental Theorem of Calculus cannot be applied directly across $[a, b]$)?',
    options: [
      '$\\displaystyle\\int_{-1}^1 \\frac{dx}{1 + x^2}$',
      '$\\displaystyle\\int_{-1}^1 \\frac{dx}{x^2}$',
      '$\\displaystyle\\int_0^2 |x - 1|\\,dx$',
      '$\\displaystyle\\int_0^{\\pi/2} \\sin(2x)\\,dx$',
    ],
  },
  'th-ch3-4': {
    lang: 'en',
    text: 'For a continuous function $f$, the limit of the Riemann sum $L = \\displaystyle\\lim_{n\\to\\infty} \\frac{2}{n} \\sum_{k=1}^{n} f\\!\\left(1 + \\frac{2k}{n}\\right)$ equals which definite integral?',
    options: [
      '$\\displaystyle\\int_0^2 f(x)\\,dx$',
      '$\\displaystyle\\int_1^2 f(x)\\,dx$',
      '$\\displaystyle\\int_1^3 f(x)\\,dx$',
      '$2\\displaystyle\\int_0^1 f(x)\\,dx$',
    ],
  },
  'th-ch4-1': {
    lang: 'en',
    text: 'Let $D$ be the region bounded by $y = f(x) \\ge 0$, the $x$-axis, and $x = a, x = b$ ($0 < a < b < c$). When $D$ is revolved about the vertical line **$x = c$**, the volume by the **cylindrical shells** method is:',
    options: [
      '$V = \\pi \\displaystyle\\int_a^b (c - x)[f(x)]^2\\,dx$',
      '$V = 2\\pi \\displaystyle\\int_a^b (c - x)f(x)\\,dx$',
      '$V = 2\\pi \\displaystyle\\int_a^b (x - c)f(x)\\,dx$',
      '$V = 2\\pi \\displaystyle\\int_a^b x f(x)\\,dx$',
    ],
  },
  'th-ch4-2': {
    lang: 'en',
    text: 'When a smooth curve $y = f(x) \\ge 0$, $x \\in [a, b]$ is revolved about the **$x$-axis**, the correct formula for the **surface area of revolution** $S_{Ox}$ is:',
    options: [
      '$S_{Ox} = \\pi \\displaystyle\\int_a^b [f(x)]^2\\sqrt{1 + [f\'(x)]^2}\\,dx$',
      '$S_{Ox} = 2\\pi \\displaystyle\\int_a^b f(x)\\sqrt{1 + [f\'(x)]^2}\\,dx$',
      '$S_{Ox} = 2\\pi \\displaystyle\\int_a^b x\\sqrt{1 + [f\'(x)]^2}\\,dx$',
      '$S_{Ox} = 2\\pi \\displaystyle\\int_a^b f(x)\\,dx$',
    ],
  },
  'th-ch5-1': {
    lang: 'en',
    text: 'What type is the differential equation $2xyy\' = x^2 + 4xy + y^2$ ($x > 0$) and what is the standard substitution to solve it?',
    options: [
      'First-order linear ODE, integrating factor $\\mu(x) = x^2$',
      'First-order homogeneous ODE, substitute $u(x) = \\dfrac{y}{x}$',
      'Directly separable ODE upon dividing by $2xy$',
      'Second-order ODE missing $x$',
    ],
  },
  'th-ch5-2': {
    lang: 'en',
    text: 'Consider $y\'\' - 6y\' + 9y = 5e^{3x}$. Using the method of undetermined coefficients, the correct form of a **particular solution** $y_p(x)$ is:',
    options: [
      '$y_p(x) = Ae^{3x}$',
      '$y_p(x) = Axe^{3x}$',
      '$y_p(x) = Ax^2 e^{3x}$',
      '$y_p(x) = (Ax + B)e^{3x}$',
    ],
  },
  'th-ch5-3': {
    lang: 'en',
    text: 'Consider $y\'\' + 16y = 3\\cos(4x)$. The correct form of a particular solution $y_p(x)$ using undetermined coefficients is:',
    options: [
      '$y_p(x) = A\\cos(4x) + B\\sin(4x)$',
      '$y_p(x) = x\\big(A\\cos(4x) + B\\sin(4x)\\big)$',
      '$y_p(x) = Ax\\cos(4x)$',
      '$y_p(x) = x^2\\big(A\\cos(4x) + B\\sin(4x)\\big)$',
    ],
  },
  'th-ch5-4': {
    lang: 'en',
    text: 'If the characteristic equation $ak^2 + bk + c = 0$ of $ay\'\' + by\' + cy = 0$ has a **repeated root** $k_1 = k_2 = -5$, the general solution is:',
    options: [
      '$y(x) = C_1 e^{-5x} + C_2 e^{5x}$',
      '$y(x) = (C_1 + C_2 x)e^{-5x}$',
      '$y(x) = C_1 e^{-5x} + C_2 \\cos(5x)$',
      '$y(x) = C_1 e^{-5x} + C_2 x^2 e^{-5x}$',
    ],
  },
};
