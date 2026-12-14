import { QuestionTranslation } from '../../types';

export const SBT_TO_EN: Record<string, QuestionTranslation> = {
  // ===================== CHAPTER 1 (10 Qs) =====================
  'sbt-gt-1-1': {
    lang: 'en',
    text: '[Exercise 1.5.1 (1), p. 21] Evaluate the limit of the sequence $L = \\lim_{n \\to \\infty} \\left(\\sqrt{n^2 + 4n} - n + 1\\right)$.',
    options: ['$2$', '$3$', '$1$', '$+\\infty$'],
  },
  'sbt-gt-1-2': {
    lang: 'en',
    text: '[Exercise 1.5.1 (30), p. 22] Evaluate the limit of the sequence $L = \\lim_{n \\to \\infty} \\left(\\frac{n - 1}{n + 1}\\right)^{n + 1}$.',
    options: ['$e^{-2}$', '$e^{-1}$', '$e^2$', '$1$'],
  },
  'sbt-gt-1-3': {
    lang: 'en',
    text: '[Exercise 2.6.1 (1), p. 57] Given the function $y = f(x) = \\frac{x - 1}{x + 1}$ for $x \\neq -1$. The formula for the inverse function $f^{-1}(y)$ (for $y \\neq 1$) is:',
    options: [
      '$f^{-1}(y) = \\frac{y + 1}{y - 1}$',
      '$f^{-1}(y) = \\frac{y - 1}{y + 1}$',
      '$f^{-1}(y) = \\frac{y + 1}{1 - y}$',
      '$f^{-1}(y) = \\frac{1 - y}{1 + y}$',
    ],
  },
  'sbt-gt-1-4': {
    lang: 'en',
    text: '[Question 6.1.2, p. 197] Find the domain $D$ of the function $f(x) = \\sinh\\left(\\arccos\\frac{x}{x^2 + 1}\\right)$.',
    options: ['$(0, +\\infty)$', '$\\mathbb{R}$', '$[0, \\pi]$', '$[-1, 1]$'],
  },
  'sbt-gt-1-5': {
    lang: 'en',
    text: '[Exercise 2.6.3 (6), p. 57] Find the equivalent infinitesimal of the form $Ax^\\alpha$ for the function $f(x) = \\tan x - \\sin x$ as $x \\to 0$.',
    options: [
      '$-\\frac{x^3}{2}$',
      '$\\frac{x^3}{3}$',
      '$\\frac{x^3}{6}$',
      '$\\frac{x^3}{2}$',
    ],
  },
  'sbt-gt-1-6': {
    lang: 'en',
    text: '[Exercise 2.6.6 (4), p. 57] Evaluate the limit $L = \\lim_{x \\to 0} \\frac{(e^x - 1)(\\cos x - 1)}{\\sin^3 x + 2x^4}$.',
    options: ['$\\frac{1}{2}$', '$-\\frac{1}{2}$', '$0$', '$-1$'],
  },
  'sbt-gt-1-7': {
    lang: 'en',
    text: '[Exercise 2.6.10 (5), p. 58] Evaluate the limit $L = \\lim_{x \\to 0} (\\cos x)^{\\frac{1}{x^2}}$.',
    options: ['$\\sqrt{e}$', '$1$', '$\\frac{1}{\\sqrt{e}}$', '$e^{-1}$'],
  },
  'sbt-gt-1-8': {
    lang: 'en',
    text: '[Exercise 2.6.13 (4), p. 59] Find the constants $a, b$ such that the function $f(x) = \\begin{cases} (x - 1)^3, & x \\le 0 \\\\ ax + b, & 0 < x < 1 \\\\ \\sqrt{x}, & x \\ge 1 \\end{cases}$ is continuous on its domain $\\mathbb{R}$.',
    options: [
      '$a = 2, \\; b = -1$',
      '$a = -2, \\; b = 1$',
      '$a = 1, \\; b = -1$',
      '$a = 2, \\; b = 1$',
    ],
  },
  'sbt-gt-1-9': {
    lang: 'en',
    text: '[Exercise 3.8.13 (5), p. 95] The Maclaurin expansion of the function $f(x) = e^{2x - x^2}$ up to order 3 is:',
    options: [
      '$1 + 2x - x^2 + \\frac{4}{3}x^3 + o(x^3)$',
      '$1 + 2x + 2x^2 - \\frac{2}{3}x^3 + o(x^3)$',
      '$1 + 2x + x^2 + \\frac{2}{3}x^3 + o(x^3)$',
      '$1 + 2x + x^2 - \\frac{2}{3}x^3 + o(x^3)$',
    ],
  },
  'sbt-gt-1-10': {
    lang: 'en',
    text: '[Question 6.1.13, p. 198] The coefficient of $(x - 1)^2$ in the Taylor expansion of $f(x) = \\sqrt[3]{x}$ at $x_0 = 1$ up to degree 2 is:',
    options: ['$-\\frac{1}{3}$', '$-\\frac{1}{9}$', '$\\frac{1}{9}$', '$\\frac{1}{3}$'],
  },

  // ===================== CHAPTER 2 (10 Qs) =====================
  'sbt-gt-2-1': {
    lang: 'en',
    text: '[Exercise 3.8.3, p. 94] Find $a, b$ such that the function $f(x) = \\begin{cases} ae^x - b, & x > 0 \\\\ x^2 - a, & x \\le 0 \\end{cases}$ is differentiable at $x_0 = 0$.',
    options: [
      '$a = 0, \\; b = 0$',
      '$a = 1, \\; b = 2$',
      '$a = 0, \\; b = 1$',
      '$a = 1, \\; b = 0$',
    ],
  },
  'sbt-gt-2-2': {
    lang: 'en',
    text: '[Exercise 3.8.5, p. 94] Given the function $y = f(x) = e^{3x} + 2x$. The derivative of the inverse function $(f^{-1})\'(1)$ equals:',
    options: ['$\\frac{1}{3}$', '$\\frac{1}{5}$', '$5$', '$\\frac{1}{2}$'],
  },
  'sbt-gt-2-3': {
    lang: 'en',
    text: '[Exercise 3.8.6, p. 94] Let $y = y(x)$ be defined by the parametric equations $\\begin{cases} x = t^3 + 3t \\\\ y = \\ln\\left(t + \\sqrt{t^2 - 3}\\right) \\end{cases}$ (for $t > \\sqrt{3}$). The value of $y\'(x)$ at $x_0 = 14$ equals:',
    options: ['$\\frac{1}{5}$', '$15$', '$\\frac{1}{15}$', '$\\frac{1}{12}$'],
  },
  'sbt-gt-2-4': {
    lang: 'en',
    text: '[Exercise 3.8.7, p. 94] Let $y = f(x)$ be defined by the parametric equations $\\begin{cases} x = te^t - 1 \\\\ y = t^2 + t \\end{cases}$. The values of $y\'(-1)$ and $y\'\'(-1)$ are, respectively:',
    options: [
      '$y\'(-1) = 0, \\; y\'\'(-1) = 1$',
      '$y\'(-1) = 1, \\; y\'\'(-1) = -2$',
      '$y\'(-1) = -1, \\; y\'\'(-1) = 0$',
      '$y\'(-1) = 1, \\; y\'\'(-1) = 0$',
    ],
  },
  'sbt-gt-2-5': {
    lang: 'en',
    text: '[Example 3.30, p. 240] Using the linear approximation (first-order differential) of $f(x) = \\sin x$ at $x_0 = \\frac{\\pi}{6}$ to approximate $\\sin 29^\\circ$, which of the following expressions is obtained?',
    options: [
      '$\\frac{1}{2}\\left(1 + \\frac{\\pi\\sqrt{3}}{180}\\right)$',
      '$\\frac{1}{2}\\left(1 - \\frac{\\pi\\sqrt{3}}{180}\\right)$',
      '$\\frac{\\sqrt{3}}{2} - \\frac{\\pi}{360}$',
      '$\\frac{1}{2} - \\frac{\\pi}{180}$',
    ],
  },
  'sbt-gt-2-6': {
    lang: 'en',
    text: '[Exercise 3.8.17 (3), p. 96] Find all asymptotes of the graph of the function $y = \\sqrt{\\frac{x^3}{x - 2}}$.',
    options: [
      'Vertical asymptote $x = 2$; only one slant asymptote $y = x + 1$.',
      'Vertical asymptotes $x = 0, x = 2$; slant asymptote $y = x + 1$.',
      'Vertical asymptote $x = 2$; slant asymptotes $y = x + 1$ (as $x \\to +\\infty$) and $y = -x - 1$ (as $x \\to -\\infty$).',
      'Vertical asymptote $x = 2$; horizontal asymptote $y = 1$.',
    ],
  },
  'sbt-gt-2-7': {
    lang: 'en',
    text: '[Exercise 3.8.17 (4), p. 96] How many asymptotes does the graph of $y = (x + 2)e^{1/x}$ have, and what are their equations?',
    options: [
      '2 asymptotes: vertical asymptote $x = 0$ (right-hand side) and slant asymptote $y = x + 3$.',
      '2 asymptotes: vertical asymptote $x = 0$ and horizontal asymptote $y = 1$.',
      '1 asymptote: only vertical asymptote $x = 0$.',
      '2 asymptotes: vertical asymptote $x = 0$ and slant asymptote $y = x + 2$.',
    ],
  },
  'sbt-gt-2-8': {
    lang: 'en',
    text: '[Example 3.6.10, pp. 91–93] Let $y = \\sqrt[3]{1 - x^3}$ have the graph shown in Figure 3.3. Which of the following statements is **true** regarding the inflection points and slant asymptote of the graph?',
    options: [
      'The graph has no inflection points and has the slant asymptote $y = x$.',
      'The graph has only one inflection point $(0, 1)$ and the slant asymptote $y = -x$.',
      'The graph has two inflection points $(0, 1)$, $(1, 0)$ and the horizontal asymptote $y = -1$.',
      'The graph has two inflection points $(0, 1)$, $(1, 0)$ and the slant asymptote $y = -x$.',
    ],
  },
  'sbt-gt-2-9': {
    lang: 'en',
    text: '[Exercise 3.8.18 (1), p. 96] Find the absolute maximum (Max) and absolute minimum (Min) values of the function $f(x) = \\sqrt{\\frac{3x + 5}{x^2 + 6x + 10}}$ on the closed interval $[-1, 1]$.',
    options: [
      '$\\text{Max} = \\frac{2\\sqrt{2}}{\\sqrt{17}}$ at $x = 1$, $\\text{Min} = \\sqrt{\\frac{2}{5}}$ at $x = -1$',
      '$\\text{Max} = \\frac{1}{\\sqrt{2}}$ at $x = 0$, $\\text{Min} = \\sqrt{\\frac{2}{5}}$ at $x = -1$',
      '$\\text{Max} = \\frac{1}{\\sqrt{2}}$ at $x = 0$, $\\text{Min} = \\frac{2\\sqrt{2}}{\\sqrt{17}}$ at $x = 1$',
      '$\\text{Max} = 1$ at $x = 0$, $\\text{Min} = \\frac{1}{\\sqrt{2}}$ at $x = 1$',
    ],
  },
  'sbt-gt-2-10': {
    lang: 'en',
    text: '[Question 6.1.16, p. 199] Find the value of the parameter $a$ such that the function $f(x) = x\\left(1 + \\frac{a}{x}\\right)^3$ has a local maximum at $x = -2$.',
    options: ['$a = 1$', '$a = 2$', '$a = -1$', 'No such $a$ exists'],
  },

  // ===================== CHAPTER 3 (10 Qs) =====================
  'sbt-gt-3-1': {
    lang: 'en',
    text: '[Exercise 4.11.2 (2), p. 158] Evaluate the definite integral $I = \\int_0^{\\ln 8} \\frac{dx}{\\sqrt{e^x + 1}}$.',
    options: [
      '$\\ln\\frac{2\\sqrt{2} + 1}{\\sqrt{2} - 1}$',
      '$\\ln\\frac{\\sqrt{2} + 1}{2\\sqrt{2} - 2}$',
      '$\\frac{1}{2}\\ln\\frac{\\sqrt{2} + 1}{2\\sqrt{2} - 2}$',
      '$\\ln(3 + 2\\sqrt{2})$',
    ],
  },
  'sbt-gt-3-2': {
    lang: 'en',
    text: '[Exercise 4.11.2 (7), p. 158] Evaluate the definite integral $I = \\int_0^1 x \\arctan x\\,dx$.',
    options: [
      '$\\frac{\\pi}{2} - 1$',
      '$\\frac{\\pi}{4} + \\frac{1}{2}$',
      '$\\frac{\\pi}{4} - \\frac{1}{2}$',
      '$\\frac{\\pi}{8} - \\frac{1}{4}$',
    ],
  },
  'sbt-gt-3-3': {
    lang: 'en',
    text: '[Example 4.7.12, pp. 128–129] Evaluate the definite integral $I = \\int_{-1}^1 \\frac{x^2 \\arctan x}{\\sqrt{1 + x^2}}\\,dx$.',
    options: ['$0$', '$\\frac{\\pi}{2} - 1$', '$2\\ln(1 + \\sqrt{2})$', '$\\frac{\\pi}{4}$'],
  },
  'sbt-gt-3-4': {
    lang: 'en',
    text: '[Example 4.7.3, p. 124] Given the function $F(x) = \\int_0^{x^3} \\arcsin t\\,dt$ for $x \\in [0, 1]$. The derivative $F\'(x)$ is:',
    options: [
      '$\\frac{3x^2}{\\sqrt{1 - x^6}}$',
      '$\\arcsin(x^3)$',
      '$3x^2 \\arcsin x$',
      '$3x^2 \\arcsin(x^3)$',
    ],
  },
  'sbt-gt-3-5': {
    lang: 'en',
    text: '[Example 4.33, p. 260] Evaluate the limit $L = \\lim_{x \\to 0} \\frac{\\int_0^x \\cos(t^2)\\,dt}{x}$.',
    options: ['$0$', '$1$', '$\\frac{1}{2}$', 'Does not exist'],
  },
  'sbt-gt-3-6': {
    lang: 'en',
    text: '[Example 4.34, p. 260] Evaluate the limit $L = \\lim_{n \\to \\infty} \\frac{1}{n}\\left(\\sqrt{1 + \\frac{1}{n}} + \\sqrt{1 + \\frac{2}{n}} + \\cdots + \\sqrt{1 + \\frac{n}{n}}\\right)$.',
    options: [
      '$2\\sqrt{2} - 1$',
      '$\\frac{4}{3}(\\sqrt{2} - 1)$',
      '$\\frac{2}{3}(2\\sqrt{2} - 1)$',
      '$\\frac{2}{3}(2\\sqrt{2} + 1)$',
    ],
  },
  'sbt-gt-3-7': {
    lang: 'en',
    text: '[Exercise 4.11.3 (7), p. 158] Evaluate the improper integral $I = \\int_0^{+\\infty} x e^{-x^2}\\,dx$.',
    options: ['$\\frac{1}{2}$', '$1$', '$\\frac{1}{2e}$', 'Divergent'],
  },
  'sbt-gt-3-8': {
    lang: 'en',
    text: '[Exercise 4.11.3 (17), p. 159] Evaluate the improper integral $I = \\int_0^2 \\frac{\\sqrt{x + 2}}{\\sqrt{2 - x}}\\,dx$.',
    options: ['Divergent', '$\\pi - 2$', '$2\\pi$', '$\\pi + 2$'],
  },
  'sbt-gt-3-9': {
    lang: 'en',
    text: '[Exercise 4.11.5 (6), p. 159] Find all real values of $\\alpha$ for which the improper integral $I = \\int_1^{+\\infty} \\frac{\\ln x}{x^\\alpha}\\,dx$ converges.',
    options: ['$\\alpha > 0$', '$\\alpha > 1$', '$\\alpha \\ge 1$', '$\\alpha < 1$'],
  },
  'sbt-gt-3-10': {
    lang: 'en',
    text: '[Exercise 4.11.5 (10), p. 159] Find all real values of $\\alpha$ for which the improper integral $I = \\int_0^\\pi \\frac{1 - \\cos x}{x^\\alpha}\\,dx$ converges.',
    options: ['$\\alpha > 3$', '$\\alpha < 1$', '$\\alpha < 3$', '$1 < \\alpha < 3$'],
  },

  // ===================== CHAPTER 4 (10 Qs) =====================
  'sbt-gt-4-1': {
    lang: 'en',
    text: '[Example 4.10.1, pp. 150–151] Find the area of the plane region bounded by the curve $y = 4x - x^2$ and the $x$-axis ($Ox$) (Figure 4.13).',
    options: ['$\\frac{16}{3}$', '$\\frac{32}{3}$', '$8$', '$\\frac{64}{3}$'],
  },
  'sbt-gt-4-2': {
    lang: 'en',
    text: '[Example 4.55, p. 267] Find the area of the plane region bounded by the two curves $y = 2 - x^2$ and $y^3 = x^2$ (the horizontally shaded region in the figure).',
    options: ['$\\frac{4}{15}$', '$\\frac{16}{15}$', '$\\frac{32}{15}$', '$\\frac{8}{5}$'],
  },
  'sbt-gt-4-3': {
    lang: 'en',
    text: '[Exercise 4.11.6, p. 159] Find the area of the plane region bounded by the two curves $y = x - x^2$ and $y = x\\sqrt{1 - x}$.',
    options: ['$\\frac{1}{15}$', '$\\frac{1}{10}$', '$\\frac{7}{30}$', '$\\frac{1}{6}$'],
  },
  'sbt-gt-4-4': {
    lang: 'en',
    text: '[Example 4.63, p. 270] Find the volume of the solid in $Oxyz$ space bounded by the two cylinders $x^2 + y^2 = a^2$ and $y^2 + z^2 = a^2$ ($a > 0$), given that the figure illustrates $1/8$ of the solid in the first octant whose cross-section perpendicular to the $y$-axis ($Oy$) is a square.',
    options: ['$\\frac{8}{3}a^3$', '$\\frac{4}{3}\\pi a^3$', '$\\frac{16}{3}a^3$', '$4a^3$'],
  },
  'sbt-gt-4-5': {
    lang: 'en',
    text: '[Exercise 4.11.7 (1), p. 159] Find the volume of the solid of revolution generated by rotating the plane region in the first quadrant bounded by $y = x^2$, $y = 0$, and $x + y = 2$ about the $x$-axis ($Ox$).',
    options: ['$\\frac{32\\pi}{15}$', '$\\frac{16\\pi}{15}$', '$\\frac{\\pi}{3}$', '$\\frac{8\\pi}{15}$'],
  },
  'sbt-gt-4-6': {
    lang: 'en',
    text: '[Example 4.10.3, p. 154] Find the volume of the solid of revolution generated by rotating the plane region bounded by $y^2 = (x - 1)^3$, $y \\ge 0$, and $x = 2$ about the $x$-axis ($Ox$) (Figure 4.18).',
    options: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{5}$', '$\\frac{\\pi}{3}$'],
  },
  'sbt-gt-4-7': {
    lang: 'en',
    text: '[Example 4.65b, pp. 270–271] Find the volume of the solid of revolution generated by rotating the plane region bounded by the parabola $y = x^2$ and the line $y = 4$ about the vertical line $x = 2$.',
    options: ['$\\frac{64\\pi}{3}$', '$\\frac{128\\pi}{3}$', '$8\\pi$', '$32\\pi$'],
  },
  'sbt-gt-4-8': {
    lang: 'en',
    text: '[Exercise 4.11.8 (1), p. 160] Find the arc length of the curve $y = \\frac{x^3}{12} + \\frac{1}{x}$ for $1 \\le x \\le 4$.',
    options: ['$4$', '$\\frac{13}{2}$', '$6$', '$\\frac{23}{4}$'],
  },
  'sbt-gt-4-9': {
    lang: 'en',
    text: '[Example 4.10.5, p. 156] Find the arc length of the curve $y = \\frac{x^2}{2} - \\frac{\\ln x}{4}$ on the interval $1 \\le x \\le 3$ (Figure 4.21).',
    options: [
      '$4 - \\frac{1}{4}\\ln 3$',
      '$2 + \\frac{1}{4}\\ln 3$',
      '$4 + \\frac{1}{2}\\ln 3$',
      '$4 + \\frac{1}{4}\\ln 3$',
    ],
  },
  'sbt-gt-4-10': {
    lang: 'en',
    text: '[Example 4.10.6, p. 157] Find the surface area of revolution generated by rotating the arc $y = \\sin 2x$, $0 \\le x \\le \\frac{\\pi}{2}$, about the $x$-axis ($Ox$) (Figure 4.23).',
    options: [
      '$\\frac{\\pi}{2}\\left[2\\sqrt{5} + \\ln(2 + \\sqrt{5})\\right]$',
      '$\\pi\\left[2\\sqrt{5} + \\ln(2 + \\sqrt{5})\\right]$',
      '$\\frac{\\pi}{4}\\left[2\\sqrt{5} + \\ln(2 + \\sqrt{5})\\right]$',
      '$\\frac{\\pi}{2}\\left[\\sqrt{5} + \\ln(2 + \\sqrt{5})\\right]$',
    ],
  },

  // ===================== CHAPTER 5 (10 Qs) =====================
  'sbt-gt-5-1': {
    lang: 'en',
    text: '[Section 5.1.3, pp. 163–164] According to Newton\'s law of cooling, the temperature $T(\\tau)$ of a freshly baked loaf of bread drops from $100^\\circ\\text{C}$ to $60^\\circ\\text{C}$ in $20$ minutes in a room at a constant temperature of $25^\\circ\\text{C}$ (Figure 5.1). How many minutes after being taken out of the oven does the bread cool down to $30^\\circ\\text{C}$? (Round to the nearest integer.)',
    options: ['$65$ minutes', '$71$ minutes', '$58$ minutes', '$80$ minutes'],
  },
  'sbt-gt-5-2': {
    lang: 'en',
    text: '[Exercise 5.2.1 (1), pp. 176–177] The general solution (in general integral form) of the differential equation $x^2(y + 1)\\,dx + (x^3 - 1)(y - 1)\\,dy = 0$ (with $x \\neq 1, y \\neq -1$) is:',
    options: [
      '$\\frac{1}{3}\\ln|x^3 - 1| + y + 2\\ln|y + 1| = C$',
      '$\\ln|x^3 - 1| + y - 2\\ln|y + 1| = C$',
      '$\\frac{1}{3}\\ln|x^3 - 1| + y - 2\\ln|y + 1| = C$',
      '$\\frac{1}{3}\\ln|x^3 - 1| - y + 2\\ln|y + 1| = C$',
    ],
  },
  'sbt-gt-5-3': {
    lang: 'en',
    text: '[Example 5.1.4, p. 168] Find the solution of the first-order linear differential equation $y\' + \\frac{1}{x}y = 3x$ ($x > 0$) satisfying the initial condition $y(1) = 1$.',
    options: ['$y = x^2$', '$y = x^2 + \\frac{1}{x}$', '$y = \\frac{3}{2}x^2 - \\frac{1}{2x}$', '$y = x^3$'],
  },
  'sbt-gt-5-4': {
    lang: 'en',
    text: '[Exercise 5.2.2 (3), p. 177] The particular solution of the differential equation $(1 - x)(y\' + y) = e^{-x}$ satisfying $y(2) = 1$ (for $x > 1$) is:',
    options: [
      '$y = e^{-x}\\left[\\ln|1 - x| + e^2\\right]$',
      '$y = e^{-x}\\left[-\\ln|1 - x| + e^2\\right]$',
      '$y = e^{x}\\left[-\\ln|1 - x| + e^{-2}\\right]$',
      '$y = e^{-x}\\left[-\\ln|1 - x| + 1\\right]$',
    ],
  },
  'sbt-gt-5-5': {
    lang: 'en',
    text: '[Exercise 5.2.3, p. 177] The solution of the initial value problem $2(x + y)\\,dy + (3x + 3y - 1)\\,dx = 0$, $y(0) = 2$ (in implicit form) is:',
    options: [
      '$3x + 2y + 2\\ln|1 - x - y| = 4$',
      '$2x + 3y + 2\\ln|1 - x - y| = 6$',
      '$3x + 2y - 2\\ln|1 - x - y| = 4$',
      '$3x + 2y + \\ln|1 - x - y| = 4$',
    ],
  },
  'sbt-gt-5-6': {
    lang: 'en',
    text: '[Exercise 5.4.1 (4), p. 185] The general solution of the second-order differential equation $y\'\' - 2y\' + y = 2e^x$ is:',
    options: [
      '$y = (C_1 + C_2 x)e^x + 2x^2 e^x$',
      '$y = (C_1 + C_2 x)e^x + x e^x$',
      '$y = C_1 e^x + C_2 e^{-x} + x^2 e^x$',
      '$y = (C_1 + C_2 x)e^x + x^2 e^x$',
    ],
  },
  'sbt-gt-5-7': {
    lang: 'en',
    text: '[Exercise 5.4.1 (6), p. 185] The general solution of the differential equation $y\'\' + y = \\cos x$ is:',
    options: [
      '$y = C_1\\cos x + C_2\\sin x + \\frac{1}{2}\\cos x$',
      '$y = C_1\\cos x + C_2\\sin x + x\\sin x$',
      '$y = C_1\\cos x + C_2\\sin x + \\frac{1}{2}x\\sin x$',
      '$y = C_1\\cos x + C_2\\sin x - \\frac{1}{2}x\\cos x$',
    ],
  },
  'sbt-gt-5-8': {
    lang: 'en',
    text: '[Exercise 5.4.1 (14), p. 185] Find a particular solution $y_r(x)$ of the differential equation $y\'\' - 4y\' + 4y = 8e^{2x}$ using the method of undetermined coefficients.',
    options: [
      '$y_r = 4x^2 e^{2x}$',
      '$y_r = 8x^2 e^{2x}$',
      '$y_r = 4x e^{2x}$',
      '$y_r = 2x^2 e^{2x}$',
    ],
  },
  'sbt-gt-5-9': {
    lang: 'en',
    text: '[Exercise 5.4.1 (18), p. 185] Find a particular solution $y_r(x)$ of the differential equation $y\'\' - 5y\' + 6y = 5\\cos 2x$.',
    options: [
      '$y_r = \\frac{5}{52}\\cos 2x + \\frac{25}{52}\\sin 2x$',
      '$y_r = \\frac{5}{52}\\cos 2x - \\frac{25}{52}\\sin 2x$',
      '$y_r = -\\frac{5}{52}\\cos 2x - \\frac{25}{52}\\sin 2x$',
      '$y_r = \\frac{25}{52}\\cos 2x - \\frac{5}{52}\\sin 2x$',
    ],
  },
  'sbt-gt-5-10': {
    lang: 'en',
    text: '[Exercise 5.6.2, p. 195] Given the system of differential equations $\\begin{cases} x\'(t) = 4x - 3y + e^{-t} \\\\ y\'(t) = 2x - y \\end{cases}$. Eliminating $x(t)$ from the system yields the second-order differential equation for $y(t)$:',
    options: [
      '$y\'\' + 3y\' + 2y = 2e^{-t}$',
      '$y\'\' - 3y\' + 2y = e^{-t}$',
      '$y\'\' - 3y\' - 2y = 2e^{-t}$',
      '$y\'\' - 3y\' + 2y = 2e^{-t}$',
    ],
  },
};
