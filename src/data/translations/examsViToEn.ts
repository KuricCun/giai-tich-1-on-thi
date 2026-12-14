import { QuestionTranslation } from '../../types';

export const EXAMS_VI_TO_EN: Record<string, QuestionTranslation> = {
  // ===================== HK251 CA 1 (22 Qs) =====================
  'gt-hk251c1-1': {
    lang: 'en',
    text: 'The total number of asymptotes (vertical, horizontal, slant) of the curve $y = \\dfrac{x - 2}{\\sqrt{4 - x^2}}$ is',
    options: ['$0$', '$3$', '$1$', '$2$'],
  },
  'gt-hk251c1-2': {
    lang: 'en',
    text: 'Find all values of $a$ such that $\\displaystyle\\int_0^{\\infty} (x + 1)e^{ax}\\,dx = 2$.',
    options: [
      '$a = -1$ or $a = 1/2$',
      '$a = -1$',
      '$a = 1/2$',
      '$a$ does not exist',
    ],
  },
  'gt-hk251c1-3': {
    lang: 'en',
    text: 'Let $y(x)$ be the solution of the differential equation $y\' + \\dfrac{2y}{x} = 3$, $y(1) = 1.8$. Then:',
    options: ['$y(2) = 2.575$', '$y(2) = 2.2$', '$y(2) = 2.8$', '$y(2) = 2.5$'],
  },
  'gt-hk251c1-4': {
    lang: 'en',
    text: 'Let $f(x)$ be a function satisfying $f(6.3) = 6.7$ and $f\'(6.3) = 5$. Using the linear approximation to estimate the value of $f(5.985)$, we obtain',
    options: ['$8.275$', '$2.8895$', '$5.1250$', '$7.1105$'],
  },
  'gt-hk251c1-5': {
    lang: 'en',
    text: 'Given that the length of the curve $y = \\cosh x$ on the interval $[0, \\ln 2]$ equals $\\dfrac{a}{4}$, choose the correct value of $a$.',
    options: ['$6$', '$5$', '$\\dfrac{3}{2}$', '$3$'],
  },
  'gt-hk251c1-6': {
    lang: 'en',
    text: 'A water fountain basin has a solid-of-revolution shape as shown below. Neglecting the thickness of the wall and base, the volume of the water basin equals the volume of the solid of revolution generated when the plane region bounded by the curve $y = \\dfrac{1}{2} - \\dfrac{(x + 2)^3}{2}$, the two coordinate axes, and the line $y = 1$ is rotated about the $y$-axis. Given that the units on the coordinate axes are in meters (m), the volume of the water basin is',
    options: ['$14.4513\\text{ m}^3$', '$13.8230\\text{ m}^3$', '$16.9646\\text{ m}^3$', '$7.6296\\text{ m}^3$'],
  },
  'gt-hk251c1-7': {
    lang: 'en',
    text: 'Let $f(x) = \\displaystyle\\int_3^{5x+4} t^3\\sqrt{3 + t^2}\\,dt$. The value of $f\'(-1)$ is',
    options: ['$0$', '$2$', '$-2$', '$-10$'],
  },
  'gt-hk251c1-8': {
    lang: 'en',
    text: 'Let $y = y(x)$ be the function defined by the parametric equations $x = \\sin t - 2t$, $y = 2(1 - \\cos(2t))$. On which of the following intervals for $t$ is this function decreasing?',
    options: [
      '$\\left(\\dfrac{\\pi}{2}, \\dfrac{3\\pi}{4}\\right)$',
      '$\\left(\\dfrac{3\\pi}{4}, \\dfrac{5\\pi}{4}\\right)$',
      '$\\left(0, \\dfrac{\\pi}{4}\\right)$',
      '$\\left(-\\dfrac{\\pi}{4}, \\dfrac{\\pi}{4}\\right)$',
    ],
  },
  'gt-hk251c1-9': {
    lang: 'en',
    text: 'Let $y = f(x)$ have the graph shown below.\n\nSet $g(x) = \\displaystyle\\int_{-10}^x f(t)\\,dt$. Given that the areas of regions $1$, $2$, and $3$ are $1.3$, $3.5$, and $9.6$, respectively, the maximum value of $g(x)$ for $-10 \\le x \\le 2$ is',
    options: ['$1.5$', 'Another option', '$-6.1$', '$-7.4$'],
  },
  'gt-hk251c1-10': {
    lang: 'en',
    text: 'The general solution of the differential equation $y\' = x^2y^2 + 9x^2 + 4y^2 + 36$ is',
    options: [
      '$y = 3\\tan(x^3 + 12x) + C$',
      '$y = 3\\tan(x^3 + 12x + C)$',
      '$y = \\tan(x^3 + 12x + C)$',
      '$y = \\tan(3\\tan(x^3 + 12x)) + C$',
    ],
  },
  'gt-hk251c1-11': {
    lang: 'en',
    text: 'Consider the curve $y = \\dfrac{4}{x^2}$ with $x < 0$. Consider rectangles with vertices $(0, 0)$, $(x, 0)$, $(0, y)$, and $(x, y)$ such that $(x, y)$ lies on the graph. Find the coordinates $(x, y)$ that minimize the perimeter of the rectangle.',
    options: ['$x = -1, y = 4$', '$x = -3, y = 1$', '$x = -4, y = \\dfrac{1}{4}$', '$x = -2, y = 1$'],
  },
  'gt-hk251c1-12': {
    lang: 'en',
    text: 'Let $F(x)$ satisfy $F\'(x) = \\dfrac{\\arcsin^2 x}{\\sqrt{1 - x^2}}$. Given that $\\lim_{x \\to 1^-} F(x) = 0$, the value of $F(-0.9)$ is',
    options: ['$-1.2319$', '$-1.0559$', '$-2.1119$', '$-1.7599$'],
  },
  'gt-hk251c1-13': {
    lang: 'en',
    text: 'Compute the average value of $f(x) = \\dfrac{x}{x^2 + 1}$ on $-1 \\le x \\le 2$.',
    options: ['$0.1527$', '$-0.0333$', '$-0.05$', '$0.4581$'],
  },
  'gt-hk251c1-14': {
    lang: 'en',
    text: 'Given that the figure below is the graph of a particular solution of one of the four equations in the choices, select the correct equation.',
    options: ['$y\' = 2y$', '$y\' = \\dfrac{-x^2}{y}$', '$y\' = -3y$', '$y\' = -x^2y$'],
  },
  'gt-hk251c1-15': {
    lang: 'en',
    text: 'Let $F(x)$ satisfy $F\'(x) = \\dfrac{1}{x^2 + x + 1}$. Given that $\\lim_{x \\to +\\infty} F(x) = 0$, the value of $F(2)$ is',
    options: ['$-0.3851$', '$-0.4621$', '$-0.2311$', '$-0.4236$'],
  },
  'gt-hk251c1-16': {
    lang: 'en',
    text: 'Use the midpoint Riemann sum with a uniform partition of $10$ subintervals of $[0, 1]$ to approximate $\\displaystyle\\int_0^1 x\\arctan x\\,dx$.',
    options: ['$0.2849$', '$0.2854$', '$0.2472$', '$0.2850$'],
  },
  'gt-hk251c1-17': {
    lang: 'en',
    text: 'Given the parametric curve $\\begin{cases} x = t^2 + 1 \\\\ y = \\sqrt{t + 2} \\end{cases}$, the equation of the tangent line to this curve at $(2, 1)$ is',
    options: [
      '$4\\sqrt{3}x - y = 4\\sqrt{3} - 2$',
      '$x + 4y = 6$',
      'The tangent line does not exist',
      '$4\\sqrt{3}x - y = 10$',
    ],
  },
  'gt-hk251c1-18': {
    lang: 'en',
    text: 'Find an antiderivative $F(x)$ of $\\dfrac{\\ln x}{\\sqrt[3]{x}}$ satisfying $F(1) = -2.25$.',
    options: [
      '$\\lim_{x \\to 0^+} F(x) = +\\infty$',
      'All are incorrect.',
      '$\\lim_{x \\to 0^+} F(x) = 1$',
      '$\\lim_{x \\to 0^+} F(x) = 0$',
    ],
  },
  'gt-hk251c1-19': {
    lang: 'en',
    text: 'Let $f(x) = 10\\left(1 - e^{-\\frac{x}{3}}\\right)$. The value of $f^{-1}(9)$ is',
    options: [
      '$3\\ln\\left(\\dfrac{9}{10}\\right)$',
      '$-3\\ln\\left(\\dfrac{9}{10}\\right)$',
      '$-\\ln\\left(\\dfrac{11}{10}\\right)$',
      '$3\\ln(10)$',
    ],
  },
  'gt-hk251c1-20': {
    lang: 'en',
    text: 'The electric current $I(t)$ ($\\text{A}$ – ampere) in an $LC$ circuit containing an inductor $L$ ($\\text{H}$ – henry) and a capacitor $C$ ($\\text{F}$ – farad) connected to a voltage source $E(t)$ ($\\text{V}$ – volt) satisfies the differential equation $L \\cdot I\'\'(t) + \\dfrac{1}{C} \\cdot I(t) = E\'(t)$.\n\nConsider an $LC$ circuit (with the switch initially open) with $L = 10\\text{ H}$ and $C = 0.00625\\text{ F}$ connected to a voltage source $E(t)$.\n\nGiven that $E(t)$ is constant (i.e., $E(t) = \\text{constant}$) and upon closing the switch, the current satisfies $I(0) = 2$ and $I\'(0) = 1$, find $I(3)$.',
    options: ['$2.5545\\text{ A}$', '$0.5540\\text{ A}$', '$0.4552\\text{ A}$', '$1.5536\\text{ A}$'],
  },
  'gt-hk251c1-21': {
    lang: 'en',
    text: 'When connecting the $LC$ circuit above ($L = 10\\text{ H}$, $C = 0.00625\\text{ F}$, equation $L\\cdot I\'\'(t) + \\dfrac{1}{C}\\cdot I(t) = E\'(t)$) to a voltage source $E(t) = 110\\sin(20t)\\text{ V}$ and closing the switch, a non-decaying current over time (called the steady-state oscillating current), denoted $I_{sp}$, appears in the circuit. This current is a particular solution (which can be found by the method of undetermined coefficients) of the differential equation above.\n\nFor some constants $A$ and $B$, the form of the particular solution $I_{sp}$ is',
    options: [
      '$tA\\sin(20t)$',
      '$A\\sin(20t)$',
      '$A\\cos(20t) + B\\sin(20t)$',
      '$t(A\\cos(20t) + B\\sin(20t))$',
    ],
  },
  'gt-hk251c1-22': {
    lang: 'en',
    text: 'With the assumptions of the $LC$ circuit problem in Question 21 ($10I\'\' + 160I = E\'(t)$, $E(t) = 110\\sin(20t)\\text{ V}$), calculate the magnitude of $I_{sp}(1.5)$.',
    options: ['$0.8232\\text{ A}$', '$0.0832\\text{ A}$', '$0.0884\\text{ A}$', '$0.0328\\text{ A}$'],
  },

  // ===================== HK251 CA 2 (22 Qs) =====================
  'gt-hk251c2-1': {
    lang: 'en',
    text: 'Let $y = y(x)$ be the function defined by the parametric equations $x = \\sin t - 2t$, $y = 2(1 - \\cos(2t))$. For $x \\in (-2\\pi, 2\\pi)$, how many local minimum points does this function have?',
    options: ['$2$', '$3$', '$1$', '$4$'],
  },
  'gt-hk251c2-2': {
    lang: 'en',
    text: 'Let $F(x) = \\displaystyle\\int \\dfrac{\\ln x}{x^2}\\,dx$ satisfy $F(1) = -1$. The value of $F(2)$ is',
    options: ['$-0.5926$', '$-0.7619$', '$-0.5080$', '$-0.8466$'],
  },
  'gt-hk251c2-3': {
    lang: 'en',
    text: 'Let $f(x) = \\displaystyle\\int_{-1}^x (t^3 - 1)\\sqrt{3 + t^2}\\,dt$. Which of the following conclusions is true about the local extrema of $f$?',
    options: [
      '$f$ has a local minimum at $x = 1$',
      '$f$ has no local extrema',
      '$f$ has a local minimum at $x = 0$',
      '$f$ has a local maximum at $x = 0$',
    ],
  },
  'gt-hk251c2-4': {
    lang: 'en',
    text: 'Let point $M(x, y)$ move along the curve $y = e^{-2x}$ with $x > 0$. Consider the triangle formed by the three points $A(0, 1)$, $B(x, 0)$, and $M(x, y)$. Find the coordinates of point $M$ that maximize the area of the triangle.',
    options: [
      '$(1, e^{-2})$',
      '$\\left(\\dfrac{1}{4}, e^{-\\frac{1}{2}}\\right)$',
      '$(0, 1)$',
      '$\\left(\\dfrac{1}{2}, e^{-1}\\right)$',
    ],
  },
  'gt-hk251c2-5': {
    lang: 'en',
    text: 'Let functions $f$ and $g$ be defined for all $x$ with some values given in the table below. Use the information in the table to compute $(g \\circ f)(5)$ and $(f \\circ f)(2)$; the results in order are\n$$\\begin{array}{|c|c|c|c|c|c|c|c|c|c|c|} \\hline x & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 \\\\ \\hline f(x) & 10 & 6 & 4 & 2 & 5 & 8 & 1 & 3 & 9 & 7 \\\\ \\hline g(x) & 2 & 5 & 8 & 9 & 6 & 3 & 1 & 4 & 7 & 10 \\\\ \\hline \\end{array}$$',
    options: ['$8, 9$', '$8, 6$', '$6, 8$', '$6, 3$'],
  },
  'gt-hk251c2-6': {
    lang: 'en',
    text: 'Let $f$ be continuous on $[28, 43.2]$ with some values given in the table below. Using the left Riemann sum with a uniform partition of $8$ subintervals to approximate $\\displaystyle\\int_{28}^{43.2} (x + 2)f(x)\\,dx$, we obtain\n$$\\begin{array}{|c|c|c|c|c|c|c|c|c|c|} \\hline x & 28 & 29.9 & 31.8 & 33.7 & 35.6 & 37.5 & 39.4 & 41.3 & 43.2 \\\\ \\hline f(x) & 2 & -3 & 2 & -8 & -9 & 5 & -8 & 6 & 4 \\\\ \\hline \\end{array}$$',
    options: ['$-541.88$', '$-655.88$', 'All other options are incorrect', '$-885.4$'],
  },
  'gt-hk251c2-7': {
    lang: 'en',
    text: 'The surface area of revolution generated by rotating the arc of the curve $y = \\cosh x$, for $x \\in [0, \\ln 2]$, about the $x$-axis equals',
    options: ['$1.6956$', '$2.3562$', '$5.1228$', '$2.5614$'],
  },
  'gt-hk251c2-8': {
    lang: 'en',
    text: 'Let $f(x) = x^3 - 2x + 1$. How many values of $c \\in [0, 3]$ satisfy that $f(c)$ equals the average value of $f$ on $[0, 3]$?',
    options: ['$3$', '$1$', '$2$', '$0$'],
  },
  'gt-hk251c2-9': {
    lang: 'en',
    text: 'The total number of asymptotes (vertical, horizontal, slant) of the curve $y = \\dfrac{\\sqrt{x^2 - 4}}{2 - x}$ is',
    options: ['$3$', '$2$', '$1$', '$3$'],
  },
  'gt-hk251c2-10': {
    lang: 'en',
    text: 'Let $y(x)$ be the solution of the differential equation $y\' - 2xy = 4x^3 e^{x^2}$, $y(0) = 1.5$. Then:',
    options: ['$y(1) \\in (6; 7)$', '$y(1) \\in (7; 8)$', '$y(1) \\in (9; 10)$', '$y(1) \\in (8; 9)$'],
  },
  'gt-hk251c2-11': {
    lang: 'en',
    text: 'Let $f(x) = (x + 1)e^{3x}$. The linear approximation formula for $f(x)$ at $x_0 = 0$ is',
    options: ['$1 + 3x$', '$2 + 3x$', '$1 + 4x$', '$3 + x$'],
  },
  'gt-hk251c2-12': {
    lang: 'en',
    text: 'Given that the figure below is the graph of a particular solution of one of the four differential equations below, select the correct equation.',
    options: [
      '$y\' = x^2\\left(\\dfrac{y}{5} - 1\\right)$',
      '$y\' = -y\\left(1 - \\dfrac{y}{5}\\right)$',
      '$y\' = y\\left(1 - \\dfrac{y}{5}\\right)$',
      '$y\' = -x^2\\left(1 - \\dfrac{y}{5}\\right)$',
    ],
  },
  'gt-hk251c2-13': {
    lang: 'en',
    text: 'A ceramic tile has dimensions $20\\text{ cm} \\times 20\\text{ cm}$ and is patterned as shown below. If the unit on the axes is $10\\text{ cm}$, the curves forming the pattern are the parabolas $y = \\pm x^2$ and $x = \\pm y^2$. The shaded region in the figure is colored, and the remaining part is a white background. The area of the white background is',
    options: ['$201.6400\\text{ cm}^2$', '$266.6667\\text{ cm}^2$', '$220.6140\\text{ cm}^2$', '$180.149\\text{ cm}^2$'],
  },
  'gt-hk251c2-14': {
    lang: 'en',
    text: 'Let $F(x)$ satisfy $F\'(x) = \\dfrac{\\arccos^2 x}{\\sqrt{1 - x^2}}$. Given that $\\lim_{x \\to 1^-} F(x) = 0$, the value of $F(-0.3)$ is',
    options: ['$-1.7592$', '$-2.1990$', '$-2.6388$', '$-1.3194$'],
  },
  'gt-hk251c2-15': {
    lang: 'en',
    text: 'Let $F(x)$ satisfy $F\'(x) = \\dfrac{1}{\\sqrt{-5x^2 + 10}}$. Given that $\\lim_{x \\to \\sqrt{2}^-} F(x) = 0$, the value of $F(1.19)$ is',
    options: ['$-0.2553$', '$-0.2042$', '$-0.1787$', '$-0.1532$'],
  },
  'gt-hk251c2-16': {
    lang: 'en',
    text: 'Find the value of $a$ such that $\\displaystyle\\int_1^{\\infty} \\dfrac{a}{x^a}\\,dx = 3$.',
    options: ['$a = 1$', '$a = 3/2$', '$a = 3/4$', '$a$ does not exist'],
  },
  'gt-hk251c2-17': {
    lang: 'en',
    text: 'The general solution of the differential equation $y\' = \\sqrt{\\dfrac{9 - y^2}{x^2 + 1}}$ is',
    options: [
      '$y = 3\\sin\\left(\\ln\\left(\\sqrt{x^2 + 1} + x\\right)\\right) + C$',
      '$y = 3\\sin\\left(2\\ln\\left(\\sqrt{x^2 + 1} + x\\right) + C\\right)$',
      '$y = 3\\sin\\left(\\ln\\left(\\sqrt{x^2 + 1} + x\\right) + C\\right)$',
      '$y = 3\\sin\\left(2\\ln\\left(\\sqrt{x^2 + 1} + x\\right)\\right) + C$',
    ],
  },
  'gt-hk251c2-18': {
    lang: 'en',
    text: 'Given the parametric curve $\\begin{cases} x = \\sqrt{t} \\\\ y = \\sin t \\end{cases}$, $t \\in [0, 4\\pi]$, with endpoints $A$ and $B$. Determine the number of points (other than $A$ and $B$) at which the tangent line to the curve is parallel to the segment $AB$.',
    options: ['$3$', '$4$', '$5$', '$2$'],
  },
  'gt-hk251c2-19': {
    lang: 'en',
    text: 'Let $f(x) = \\displaystyle\\int_0^x \\dfrac{1 - 3t}{t^2 - t + 2}\\,dt$. The value of $\\lim_{x \\to 1} \\dfrac{f(x) - f(1)}{x - 1}$ is',
    options: ['$-1$', '$1$', 'Does not exist', '$0$'],
  },
  'gt-hk251c2-20': {
    lang: 'en',
    text: 'The oscillation $x(t)$ of a mass attached to a spring on a frictionless horizontal plane acted upon by an external force $F(t)$ satisfies the differential equation $x\'\'(t) + kx(t) = F(t)$ with a positive constant $k$. Consider such a vibrating system with $k = 9$.\n\nWhen there is no external force (i.e., $F(t) = 0$) and $x(0) = 2$, $x\'(0) = 1$, find $x(2)$.',
    options: ['$1.8272$', '$-0.2388$', '$2.2780$', '$-2.8272$'],
  },
  'gt-hk251c2-21': {
    lang: 'en',
    text: 'For the spring-mass system $x\'\'(t) + 9x(t) = F(t)$, when $F(t) = 13\\cos(2t)$, the motion of the mass is the superposition of the free oscillation $x_0(t)$ (with no external force) and the forced oscillation $x_r(t)$ (with external force). This forced oscillation $x_r(t)$ is a particular solution (which can be found by the method of undetermined coefficients) of the second-order nonhomogeneous linear differential equation. For some constants $A$ and $B$, the form of the particular solution $x_r$ is',
    options: [
      '$tA\\cos(2t)$',
      '$A\\cos(2t)$',
      '$t(A\\cos(2t) + B\\sin(2t))$',
      '$A\\cos(2t) + B\\sin(2t)$',
    ],
  },
  'gt-hk251c2-22': {
    lang: 'en',
    text: 'For the vibrating system $x\'\'(t) + 9x(t) = 13\\cos(2t)$ in Question 21 and its particular solution $x_r(t)$, find $x_r(3)$.',
    options: ['All other options are incorrect', '$2.4964$', '$1.9640$', '$1.4962$'],
  },

  // ===================== HK243 (22 Qs) =====================
  'gt-hk243-1': {
    lang: 'en',
    text: 'An object moves along a semicircular trajectory of radius $4\\text{ m}$ as shown in **Figure 1**. Find the average height above the ground reached by the object as it moves along this trajectory.',
    options: ['$2.0000\\text{ m}$', '$1.7321\\text{ m}$', 'All other options are incorrect', '$1.5708\\text{ m}$', '$3.1416\\text{ m}$'],
  },
  'gt-hk243-2': {
    lang: 'en',
    text: 'Let $f$ be continuous on the interval $[2, 8]$. A table of values of $f$ is given as follows:\n$$\\begin{array}{|c|c|c|c|c|c|c|c|} \\hline x & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\\\ \\hline f(x) & 2 & -2 & -3 & -4 & -5 & -2 & -1 \\\\ \\hline \\end{array}$$\nThe approximation of the integral $\\displaystyle\\int_2^8 f(x)\\,dx$ using the left Riemann sum with a uniform partition of $3$ subintervals of $[2, 8]$ is:',
    options: ['$-18$', '$-42$', '$-12$', 'All other options are incorrect', '$-38$'],
  },
  'gt-hk243-3': {
    lang: 'en',
    text: 'In the $xy$-plane, let $D$ be the region lying above the $x$-axis, to the right of the line $x = 1$, and below the curve $y = x^{-3}$. Compute the area of region $D$ (ignoring units).',
    options: ['$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\pi$', '$1$', 'All other options are incorrect'],
  },
  'gt-hk243-4': {
    lang: 'en',
    text: 'Let $f(x)$ be a continuous function with an antiderivative $F(x)$. Find $\\displaystyle\\int x f(x^2)\\,dx$.',
    options: ['$2F(x^2) + C$', 'All other options are incorrect', '$F(x) + C$', '$0.5F(x^2) + C$', '$0.5F(x) + C$'],
  },
  'gt-hk243-5': {
    lang: 'en',
    text: 'Suppose a spherical balloon is being inflated and its volume increases at a rate of $25\\text{ cm}^3/\\text{min}$. Determine the rate of change of the radius of the balloon when its radius is $15\\text{ cm}$.',
    options: [
      '$0.0265\\text{ cm/min}$',
      '$0.0088\\text{ cm/min}$',
      'All other options are incorrect',
      '$0.0178\\text{ cm/min}$',
      '$0.0177\\text{ cm/min}$',
    ],
  },
  'gt-hk243-6': {
    lang: 'en',
    text: 'An object moves along a straight line with velocity $v(t) = 0.03t^2 + 1\\text{ (m/s)}$, where $t$ is the travel time (seconds). Calculate the distance traveled by the object during the first $20$ seconds from the start of observation ($t = 0$).',
    options: ['$80\\text{ m}$', '$100\\text{ m}$', 'All other options are incorrect', '$20\\text{ m}$', '$200\\text{ m}$'],
  },
  'gt-hk243-7': {
    lang: 'en',
    text: 'Let $f(x)$ be a function with the graph shown in **Figure 2**. Compute $(f^{-1})\'(3)$.',
    options: ['All other options are incorrect', '$0$', '$\\dfrac{1}{2}$', '$1$', '$2$'],
  },
  'gt-hk243-8': {
    lang: 'en',
    text: 'The general solution of the differential equation $y\'\' + y = 0$ is:',
    options: [
      '$y = C_1 e^x + C_2 e^{-x}$',
      '$y = C_1 e^x + C_2 x e^x$',
      'All other options are incorrect',
      '$y = C_1 \\sin x + C_2 \\cos x$',
      '$y = C_1 e^x \\sin x + C_2 e^x \\cos x$',
    ],
  },
  'gt-hk243-9': {
    lang: 'en',
    text: 'Evaluate the integral $I = \\displaystyle\\int_0^1 (x + 1)^{2025}\\,dx$.',
    options: [
      '$2^{2025}$',
      '$\\dfrac{2^{2026} - 1}{2026}$',
      'All other options are incorrect',
      '$2^{2026} - 1$',
      '$\\dfrac{1}{2026}2^{2026} - 1$',
    ],
  },
  'gt-hk243-10': {
    lang: 'en',
    text: 'A population initially has $100$ individuals. Suppose the rate of growth of the number of individuals at time $t$ is proportional to the number of individuals at that time, and in year $2$ the population has $200$ individuals. Find the number of individuals in year $4$.',
    options: ['All other options are incorrect', '$300$', '$450$', '$400$', '$350$'],
  },
  'gt-hk243-11': {
    lang: 'en',
    text: 'Find the minimum value of the function $y = 2\\cosh x - \\sinh x$ on the interval $[0, 1]$.',
    options: ['$\\dfrac{e}{2}$', '$\\dfrac{e + 3e^{-1}}{2}$', '$2$', '$\\sqrt{3}$', 'All other options are incorrect'],
  },
  'gt-hk243-12': {
    lang: 'en',
    text: 'Which of the following functions is a solution of the differential equation $y\'\'\' + y\' = y - \\sin x$?',
    options: ['$y = \\cos x$', 'All other options are incorrect', '$y = e^x$', '$y = e^{-x}$', '$y = \\sin x$'],
  },
  'gt-hk243-13': {
    lang: 'en',
    text: 'Consider a solid $\\Omega$ in $xyz$-space as shown in **Figure 3**. Given that the $xy$-plane intersects $\\Omega$ in the cross-section shown in **Figure 4**, and planes $x = k$ ($0 \\le k \\le 4$) intersect $\\Omega$ in circular cross-sections, compute the volume of $\\Omega$ (ignoring units).',
    options: ['$1.4142$', '$1.5708$', '$1.7321$', 'All other options are incorrect', '$3.1416$'],
  },
  'gt-hk243-14': {
    lang: 'en',
    text: 'Let $f$ be a continuous function on $[a, b]$. Let $L_n$ and $R_n$ denote the left and right Riemann sums of $f$ corresponding to a uniform partition of $[a, b]$ into $n$ subintervals, respectively. Consider the following statements:\n\n(a) For each $n$, $L_n$ depends only on the values of $f$ at the left endpoints of each subinterval.\n\n(b) If $f$ is increasing on $[a, b]$, then $R_n \\le \\displaystyle\\int_a^b f(x)\\,dx$.\n\n(c) If $f$ is a constant function, then $L_n = R_n$ always holds.\n\n(d) As the number of subintervals $n$ approaches infinity, both $L_n$ and $R_n$ converge to the same value.\n\nHow many of the statements above are true?',
    options: ['$0$', '$4$', '$2$', '$3$', '$1$'],
  },
  'gt-hk243-15': {
    lang: 'en',
    text: 'Which of the following functions is an antiderivative of $y = \\sin(2x + 1)$?',
    options: [
      '$-0.5\\sin(2x + 1)$',
      '$-\\sin(2x + 1)$',
      '$0.5\\cos(2x + 1)$',
      '$0.5\\cos(2x + 1) + 2$',
      'All other options are incorrect',
    ],
  },
  'gt-hk243-16': {
    lang: 'en',
    text: 'A village wants to build a public water storage tank in the shape of a right circular cylinder with a capacity of $1000\\text{ m}^3$. The inner wall and the bottom of the tank must be maintained annually by cleaning and reinforcing the base. The labor cost to maintain the inner wall is twice the cost to maintain the bottom (*per square meter*). Find the height $h$ of the tank that minimizes the annual maintenance labor cost.',
    options: ['$3.9000\\text{ m}$', 'All other options are incorrect', '$6.2500\\text{ m}$', '$5.0000\\text{ m}$', '$4.3013\\text{ m}$'],
  },
  'gt-hk243-17': {
    lang: 'en',
    text: 'Let $f(x)$ be continuous on $[0, 1]$ and have an antiderivative $F(x)$. Given $F(1) = 3$ and $\\displaystyle\\int_0^1 F(x)\\,dx = 2$, compute $\\displaystyle\\int_0^1 x f(x)\\,dx$.',
    options: ['$0$', '$3$', '$2$', 'All other options are incorrect', '$1$'],
  },
  'gt-hk243-18': {
    lang: 'en',
    text: 'Let $y = \\operatorname{arccot} x$. Determine $dy$ at $x = \\sqrt{2}$ given $dx = 0.2405$.',
    options: ['All other options are incorrect', '$-3.4463$', '$0.0042$', '$0.0175$', '$-0.0802$'],
  },
  'gt-hk243-19': {
    lang: 'en',
    text: 'Evaluate the integral $\\displaystyle\\int_1^2 \\dfrac{dx}{\\sqrt{4 - x^2}}$.',
    options: ['$\\dfrac{\\pi}{2}$', 'All other options are incorrect', '$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{3}$'],
  },
  'gt-hk243-20': {
    lang: 'en',
    text: 'Let $y = f(x)$ be the solution of the differential equation $y\' = x e^{-\\sin x} - y\\cos x$. Given $f(0) = 0$, compute $f(\\pi)$.',
    options: ['All other options are incorrect', '$\\dfrac{\\pi}{2}e$', '$\\dfrac{\\pi}{2}$', '$\\dfrac{\\pi^2}{2}$', '$\\dfrac{\\pi^2}{2}e$'],
  },
  'gt-hk243-21': {
    lang: 'en',
    text: 'Let $f(x) = \\displaystyle\\int_0^{2x + \\frac{1}{2}} \\arcsin(\\sqrt{t})\\,dt$. Compute $f\'(0)$.',
    options: ['$\\dfrac{\\pi}{4}$', 'All other options are incorrect', '$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{2}$'],
  },
  'gt-hk243-22': {
    lang: 'en',
    text: 'Consider the system of differential equations\n$$\\begin{cases} u\'(x) = 2u(x) + v(x) + \\cos x \\\\ v\'(x) = u(x) + 5v(x) + \\sin x \\end{cases}$$\nEliminating $v(x)$ from the system above yields which differential equation?',
    options: [
      '$u\'\' - 7u\' + 9u = -5\\cos x$',
      'All other options are incorrect',
      '$u\'\' + 7u\' - 9u = -5\\sin x$',
      '$u\'\' + 7u\' - 9u = -5\\cos x$',
      '$u\'\' - 7u\' + 9u = -5\\sin x$',
    ],
  },

  // ===================== HK241 CA 1 (22 Qs) =====================
  'gt-hk241c1-1': {
    lang: 'en',
    text: 'Using the left Riemann sum with $4$ equal subintervals to approximate $\\displaystyle\\int_4^8 \\sqrt{x^2 + 7x}\\,dx$, we obtain',
    options: ['$32.8152$', '$33.1105$', 'All other options are incorrect.', '$33.4105$', '$33.6104$'],
  },
  'gt-hk241c1-2': {
    lang: 'en',
    text: 'The surface area of revolution generated by rotating the curve $x = 12\\sqrt{y}$, for $0 \\le x \\le 2$, about the $x$-axis equals',
    options: ['$0.0270$', '$0.1264$', '$0.1164$', 'All other options are incorrect.', '$1.0071$'],
  },
  'gt-hk241c1-3': {
    lang: 'en',
    text: 'Let $f(x) = x + \\arctan\\left(\\dfrac{x}{5}\\right)$. Using the linear approximation of $f(x)$ at $x_0 = 0$ to approximate $f(-0.085)$, we obtain',
    options: ['$-0.1020$', 'All other options are incorrect.', '$-0.0650$', '$-0.1157$', '$-0.1257$'],
  },
  'gt-hk241c1-4': {
    lang: 'en',
    text: 'Let $f$ be differentiable everywhere and satisfy $f(3) = -8$, $f\'(3) = -9$. Setting $g(x) = (x + 1)f(-6x^2 + 2x + 3)$, $g\'(0)$ equals which of the following values?',
    options: ['$28$', '$82$', '$10$', 'All other options are incorrect.', '$-26$'],
  },
  'gt-hk241c1-5': {
    lang: 'en',
    text: 'Let $y = y(x)$ be defined by the parametric equations $$x(t) = \\ln(t - 1) + 4t + 7, \\quad y(t) = 7t - \\sqrt{t^2 - 1}.$$ Which conclusion is correct about the local extrema of $y$ as a function of $x$?',
    options: [
      'Only $1$ local minimum and no local maximum',
      'All other options are incorrect.',
      'Only $1$ local maximum and no local minimum',
      'No local extrema',
      'Only $1$ local maximum and $1$ local minimum',
    ],
  },
  'gt-hk241c1-6': {
    lang: 'en',
    text: 'Let $$f(x) = \\int_0^{x^2 - 2x + 4} t e^{t^3}\\,dt$$ Which statement is true about the local extrema of $f$ on $\\mathbb{R}$?',
    options: [
      '$f$ has a local minimum at $x = 1$.',
      '$f$ has a local maximum at $x = 0$.',
      '$f$ has a local maximum at $x = 1$.',
      'All other options are incorrect',
      '$f$ has no local extrema.',
    ],
  },
  'gt-hk241c1-7': {
    lang: 'en',
    text: 'Let $f(x) = \\dfrac{7x - 4}{x^2 - 4x + 5}$. Which of the following decompositions is correct for $f(x)$?',
    options: [
      '$f(x) = 7\\dfrac{2x - 4}{x^2 - 4x + 5} + \\dfrac{10}{x^2 - 4x + 5}$',
      '$f(x) = \\dfrac{7}{2}\\dfrac{2x - 4}{x^2 - 4x + 5} + \\dfrac{10}{x^2 - 4x + 5}$',
      '$f(x) = 7\\dfrac{2x - 4}{x^2 - 4x + 5} + \\dfrac{3}{x^2 - 4x + 5}$',
      'All other options are incorrect.',
      '$f(x) = \\dfrac{7}{2}\\dfrac{2x - 4}{x^2 - 4x + 5} + \\dfrac{3}{x^2 - 4x + 5}$',
    ],
  },
  'gt-hk241c1-8': {
    lang: 'en',
    text: 'For $f(x) = \\dfrac{7x - 4}{x^2 - 4x + 5}$, which of the following functions is an antiderivative of $f$?',
    options: [
      'All other options are incorrect.',
      '$7\\ln(x^2 - 4x + 5) - \\dfrac{10}{(x^2 - 4x + 5)^2}$',
      '$\\dfrac{7}{2}\\ln(x^2 - 4x + 5) + 10\\arctan(x - 2)$',
      '$\\dfrac{7}{2}\\ln(x^2 - 4x + 5) - 3\\arctan(x - 2)$',
      '$\\dfrac{7}{2}\\ln(x^2 - 4x + 5) + 10\\arctan(x^2 - 4x + 5)$',
    ],
  },
  'gt-hk241c1-9': {
    lang: 'en',
    text: 'Let $y = f(x)$ have the graph shown in **Figure 1**. The average value $f_{\\text{avg}}$ of $f$ on $[-2, 3]$ is',
    options: ['$0.4$', 'All other options are incorrect.', '$0.6$', '$0.5$', '$0.7$'],
  },
  'gt-hk241c1-10': {
    lang: 'en',
    text: 'Let $y = f(x)$ have the graph shown in **Figure 1**. Given that there exists $x_0 \\in [-2, 3]$ such that $f(x_0) = f_{\\text{avg}}$, which of the following intervals can $x_0$ belong to?',
    options: ['$[-1, 0]$', 'All other options are incorrect.', '$[0, 1]$', '$[2, 3]$', '$[1, 2]$'],
  },
  'gt-hk241c1-11': {
    lang: 'en',
    text: 'Let $a$ be an arbitrary positive constant. The area of the region bounded by the curve $y = \\dfrac{1}{x\\sqrt{x - a}}$ and the $x$-axis for $a < x < +\\infty$ equals which of the following values?',
    options: ['$\\dfrac{\\pi}{2}$', '$\\dfrac{\\pi}{\\sqrt{a}}$', 'All other options are incorrect.', '$\\dfrac{\\pi}{2\\sqrt{a}}$', '$\\dfrac{2\\pi}{\\sqrt{a}}$'],
  },
  'gt-hk241c1-12': {
    lang: 'en',
    text: 'Let $(H)$ be the plane region bounded by the curves $y = x$, $x = \\dfrac{8}{y^2}$, and $y = 4$ as shown in **Figure 2** (ignoring units). The area of region $(H)$ equals',
    options: ['$4$', '$3$', '$7$', 'All other options are incorrect.', '$5$'],
  },
  'gt-hk241c1-13': {
    lang: 'en',
    text: 'The volume of the solid of revolution generated by rotating the plane region $(H)$ (in **Figure 2**) about the $x$-axis is given by which of the following integrals?',
    options: [
      '$2\\pi\\displaystyle\\int_2^4 y\\left(y - \\dfrac{8}{y^2}\\right)\\,dy$',
      '$\\pi\\displaystyle\\int_2^4 y\\left(y - \\dfrac{8}{y^2}\\right)\\,dy$',
      '$2\\pi\\displaystyle\\int_{1/2}^4 \\left(x^2 - \\dfrac{8}{x^2}\\right)\\,dx$',
      '$\\pi\\displaystyle\\int_{1/2}^4 \\left(4 - \\dfrac{8}{x^2}\\right)\\,dx$',
      'All other options are incorrect',
    ],
  },
  'gt-hk241c1-14': {
    lang: 'en',
    text: 'The volume in Question 13 equals which of the following values?',
    options: ['$41.5524$', '$56.4655$', '$39.6271$', '$82.4447$', 'All other options are incorrect'],
  },
  'gt-hk241c1-15': {
    lang: 'en',
    text: 'Which figure below could be the graph of a solution to the differential equation $y\'(x) = 2y^2(x)$?',
    options: ['None of the figures.', 'Figure (B)', 'Figure (A)', 'Figure (D)', 'Figure (C)'],
  },
  'gt-hk241c1-16': {
    lang: 'en',
    text: 'Consider the system of differential equations $$\\begin{cases} x\'(t) = 2x(t) - 30y(t) + t \\\\ y\'(t) = x(t) - 9y(t) + 2t \\end{cases} \\quad (1).$$ Which differential equation below is used to find $x = x(t)$ after eliminating $y(t)$ from system $(1)$?',
    options: [
      'All other options are incorrect.',
      '$x\'\' + 4x\' - 12x = -1 + 51t$',
      '$x\'\' + 7x\' - 9x = 2 - 51t$',
      '$x\'\' + 7x\' + 12x = 1 - 51t$',
      '$x\'\' - 4x\' + 12x = 0$',
    ],
  },
  'gt-hk241c1-17': {
    lang: 'en',
    text: 'For the equation found in Question 16 ($x\'\' + 7x\' + 12x = 1 - 51t$), the general solution $x_0 = x_0(t)$ of the associated homogeneous equation is',
    options: [
      '$C_1 e^{-4t} + C_2 e^{3t}$',
      '$C_1 e^{2t} + C_2 e^{-3t}$',
      '$C_1 e^{-4t} + C_2 e^{-3t}$',
      '$C_1 e^{4t} + C_2 e^{-3t}$',
      'All other options are incorrect.',
    ],
  },
  'gt-hk241c1-18': {
    lang: 'en',
    text: 'For the equation found in Question 16 ($x\'\' + 7x\' + 12x = 1 - 51t$), a particular solution $x_r = x_r(t)$ is',
    options: [
      '$-\\dfrac{17t}{8} + \\dfrac{41}{16}$',
      '$-\\dfrac{17t}{8} - \\dfrac{41}{16}$',
      '$-\\dfrac{17t}{4} + \\dfrac{127}{48}$',
      '$-\\dfrac{17t}{4} + \\dfrac{41}{16}$',
      'All other options are incorrect.',
    ],
  },
  'gt-hk241c1-19': {
    lang: 'en',
    text: 'A simple electric circuit consists of a resistor $R = 10\\ \\Omega$, an inductor $L = 4\\text{ H}$, and an electromotive force producing a voltage $E(t) = 13t\\text{ (V)}$ and current $I(t)\\text{ (A)}$ at time $t$ seconds. Given that the voltage drops across the resistor and the inductor are $R \\times I$ and $L \\times \\dfrac{dI}{dt}$, respectively, and the total voltage drop equals the supplied voltage $E(t)$, the differential equation for the current in this circuit is:',
    options: [
      '$4\\dfrac{dI}{dt} + 13I = 10t$',
      '$4\\dfrac{dI}{dt} + 10I = 13t$',
      '$\\dfrac{dI}{dt} - 10I = 13t$',
      'All other options are incorrect.',
      '$4\\dfrac{dI}{dt} - 10I = 13t$',
    ],
  },
  'gt-hk241c1-20': {
    lang: 'en',
    text: 'With $I(0) = 0$, the particular solution of the equation you selected in Question 19 is',
    options: [
      '$I(t) = \\dfrac{13}{10}t + \\dfrac{13}{25} + \\dfrac{13}{25}e^{-5t/2}$',
      '$I(t) = \\dfrac{13}{10}t + \\dfrac{13}{25} - \\dfrac{13}{25}e^{-5t/2}$',
      'All other options are incorrect.',
      '$I(t) = \\dfrac{13}{10}t - \\dfrac{13}{25} + \\dfrac{13}{25}e^{-5t/2}$',
      '$I(t) = \\dfrac{13}{10}t - \\dfrac{13}{25} - \\dfrac{13}{25}e^{-5t/2}$',
    ],
  },
  'gt-hk241c1-21': {
    lang: 'en',
    text: 'After $4$ seconds, the electric current in the circuit (from Question 20) is',
    options: ['All other options are incorrect.', '$5.55\\text{ (A)}$', '$4.55\\text{ (A)}$', '$5.48\\text{ (A)}$', '$4.68\\text{ (A)}$'],
  },
  'gt-hk241c1-22': {
    lang: 'en',
    text: 'Consider the differential equation $2xyy\' = x^2 + 4xy + y^2$. By substituting $u(x) = \\dfrac{y}{x}$, the given equation becomes which of the following equations?',
    options: [
      'All other options are incorrect.',
      '$2u\'x = \\dfrac{1 + 4u + u^2}{u}$',
      '$2u\'x = \\dfrac{1 + 4u}{u}$',
      '$2u\'x = \\dfrac{1 + 2u + u^2}{u}$',
      '$2u\'x = \\dfrac{1 + 4u - u^2}{u}$',
    ],
  },

  // ===================== HK241 CA 2 (22 Qs) =====================
  'gt-hk241c2-1': {
    lang: 'en',
    text: 'Let $f(x) = \\dfrac{1}{\\sqrt{1 - 6x}}$. Using the linear approximation of $f(x)$ at $x_0 = 0$ to approximate $f(-0.027)$, we obtain',
    options: ['All other options are incorrect.', '$0.9190$', '$0.9561$', '$0.9053$', '$0.8953$'],
  },
  'gt-hk241c2-2': {
    lang: 'en',
    text: 'Let $a > 1$ be an arbitrary constant. The value of $\\displaystyle\\int_a^{+\\infty} \\dfrac{1}{x\\ln^5 x}\\,dx$, in terms of $a$, equals which of the following expressions?',
    options: [
      '$-\\dfrac{6}{\\ln^6(a)}$',
      'All other options are incorrect.',
      '$\\dfrac{6}{\\ln^6(a)}$',
      '$\\dfrac{1}{4\\ln^4(a)}$',
      '$\\ln(\\ln^5(a))$',
    ],
  },
  'gt-hk241c2-3': {
    lang: 'en',
    text: 'Let $f$ be differentiable everywhere and satisfy $f(11) = -2$, $f\'(11) = 1$. Setting $g(x) = x f(3x + 8)$, $g\'(1)$ equals which of the following values?',
    options: ['$1$', '$11$', 'All other options are incorrect.', '$3$', '$6$'],
  },
  'gt-hk241c2-4': {
    lang: 'en',
    text: 'A person of height $1.55\\text{ m}$ walks along a straight path toward a streetlamp of height $6\\text{ m}$ (as shown in **Figure 1**). The relationship between the viewing angle $\\alpha$ and the distance $x$ from this person to the lamp is',
    options: [
      '$\\tan\\alpha = \\dfrac{4.45}{\\sqrt{x^2 + 4.45^2}}$',
      '$\\tan\\alpha = 4.45x$',
      'All other options are incorrect.',
      '$\\tan\\alpha = \\dfrac{4.45}{x}$',
      '$\\tan\\alpha = \\dfrac{x}{4.45}$',
    ],
  },
  'gt-hk241c2-5': {
    lang: 'en',
    text: 'Suppose this person (in **Figure 1**) walks at a constant speed of $1.2\\text{ m/s}$. When the person is $11.5\\text{ m}$ from the lamp, what is the rate of change of the viewing angle $\\alpha$ in rad/s?',
    options: ['$0.0483$', '$0.0336$', 'All other options are incorrect.', '$0.0230$', '$0.0351$'],
  },
  'gt-hk241c2-6': {
    lang: 'en',
    text: 'Let $y = y(x)$ be defined by the parametric equations $$x(t) = 9t + 7\\sqrt[3]{t + 1}, \\quad y(t) = -9t + \\ln(t^2 - 1).$$ Which conclusion is correct about the local extrema of $y$ as a function of $x$?',
    options: [
      'All other options are incorrect',
      'No local extrema',
      'Only $1$ local maximum and no local minimum',
      'Only $1$ local minimum and no local maximum',
      'Only $1$ local maximum and $1$ local minimum',
    ],
  },
  'gt-hk241c2-7': {
    lang: 'en',
    text: 'Let $I = \\displaystyle\\int \\dfrac{1}{\\sqrt[3]{x^2} + 36}\\,dx$. Using the substitution $x = t^3$, $I$ transforms into which of the following integrals?',
    options: [
      '$\\displaystyle\\int \\dfrac{3t^2}{t^2 + 36}\\,dt$',
      '$\\displaystyle\\int \\dfrac{1}{t^2 + 36}\\,dt$',
      '$\\displaystyle\\int \\dfrac{1}{t + 36}\\,dt$',
      '$\\displaystyle\\int \\dfrac{3t^2}{t + 36}\\,dt$',
      'All other options are incorrect.',
    ],
  },
  'gt-hk241c2-8': {
    lang: 'en',
    text: 'What is the result when evaluating $I = \\displaystyle\\int \\dfrac{1}{\\sqrt[3]{x^2} + 36}\\,dx$ in terms of $t$ (with $x = t^3$)?',
    options: [
      'All other options are incorrect.',
      '$3\\big[t + 36\\ln(t^2 + 36)\\big] + C$',
      '$3t - \\arctan\\dfrac{t}{6} + C$',
      '$3\\left(t - 6\\arctan\\dfrac{t}{6}\\right) + C$',
      '$3t - 36\\ln(t^2 + 36) + C$',
    ],
  },
  'gt-hk241c2-9': {
    lang: 'en',
    text: 'Let $y = f(x)$ have the graph of its derivative $y = f\'(x)$ shown in **Figure 2**, and $f(-2) = -6.05$. The value of $f(3)$ is',
    options: ['$-4.55$', '$-2.55$', '$-3.55$', '$-3.05$', 'All other options are incorrect.'],
  },
  'gt-hk241c2-10': {
    lang: 'en',
    text: 'For the function $y = f(x)$ whose derivative $y = f\'(x)$ is shown in **Figure 2** and $f(-2) = -6.05$, the minimum value of $f(x)$ on $[-2, 3]$ is',
    options: ['$-6.55$', '$-5.8$', '$-9.55$', 'All other options are incorrect.', '$-5.55$'],
  },
  'gt-hk241c2-11': {
    lang: 'en',
    text: 'Let $(H)$ be the plane region bounded by the curve $y = \\dfrac{x}{\\sqrt{x - 4}}$ and the $x$-axis, for $4 < x \\le 8$ (ignoring units). The area of region $(H)$ equals',
    options: ['All other options are incorrect.', '$330.6667$', '$+\\infty$', '$21.3333$', '$10.6667$'],
  },
  'gt-hk241c2-12': {
    lang: 'en',
    text: 'Choose the correct integral to compute the volume of the solid of revolution generated by rotating the plane region $(H)$ (in Question 11) about the $y$-axis.',
    options: [
      '$2\\pi\\displaystyle\\int_4^8 \\dfrac{x^2}{\\sqrt{x - 4}}\\,dx$',
      '$2\\pi\\displaystyle\\int_4^8 \\dfrac{x^2}{x - 4}\\,dx$',
      '$\\pi\\displaystyle\\int_4^8 \\dfrac{x^2}{x - 4}\\,dx$',
      '$\\pi\\displaystyle\\int_4^8 \\dfrac{x^2}{\\sqrt{x - 4}}\\,dx$',
      'All other options are incorrect',
    ],
  },
  'gt-hk241c2-13': {
    lang: 'en',
    text: 'The volume in Question 12 equals which of the following values?',
    options: ['$750.6312$', '$750.6552$', '$750.6432$', 'All other options are incorrect', '$+\\infty$'],
  },
  'gt-hk241c2-14': {
    lang: 'en',
    text: 'Let $$f(x) = \\begin{cases} 2x + 4, & \\text{if } x \\le -1 \\\\ 2, & \\text{if } x > -1 \\end{cases}$$ The value of $\\displaystyle\\int_{-3}^0 f(x)\\,dx$ is',
    options: ['All other options are incorrect', '$3$', '$-6$', '$-3$', '$2$'],
  },
  'gt-hk241c2-15': {
    lang: 'en',
    text: 'Consider the differential equation $y\'\' + y\' - 30y = 14e^{-5x}\\ (1)$. Which of the following expressions for $y = y(x)$ is **not** a solution to the homogeneous equation $y\'\' + y\' - 30y = 0$?',
    options: [
      '$29e^{5x}$',
      'All other options satisfy the equation.',
      '$3e^{-6x}$',
      '$14e^{5x} - 9e^{-6x}$',
      '$29e^{5x} - 9xe^{5x}$',
    ],
  },
  'gt-hk241c2-16': {
    lang: 'en',
    text: 'For some constants $A, B$, a particular solution of equation $(1)$ ($y\'\' + y\' - 30y = 14e^{-5x}$) found by the method of undetermined coefficients has the form',
    options: ['$Axe^{-5x}$', '$Ae^{-5x}$', '$Ae^{5x}$', '$(Ax + B)e^{-5x}$', '$Axe^{5x}$'],
  },
  'gt-hk241c2-17': {
    lang: 'en',
    text: 'The value of $A$ in Question 16 is',
    options: ['$-3/10$', '$-7/5$', '$9/10$', 'All other options are incorrect.', '$-29/10$'],
  },
  'gt-hk241c2-18': {
    lang: 'en',
    text: 'Which graph in **Figure 3** is the graph of a solution to the differential equation $y\'(x) = 2\\sqrt{y(x)}$?',
    options: ['Figure (B)', 'None of the figures.', 'Figure (D)', 'Figure (A)', 'Figure (C)'],
  },
  'gt-hk241c2-19': {
    lang: 'en',
    text: 'A cup of hot tea at temperature $96^\\circ\\text{C}$ is brought into a room with a constant temperature of $28^\\circ\\text{C}$. Suppose the rate of cooling of the cup of tea is proportional to the difference between its temperature and the room temperature. Let $T = T(t)$ be the temperature ($^\\circ\\text{C}$) of the cup of tea $t$ minutes after being brought into the room. Which differential equation and initial condition below describe this temperature change ($k$ is the proportionality constant)?',
    options: [
      '$T\' = k(96 - T) + 96,\\; T(0) = 28$',
      '$T\' = k(T - 28),\\; T(0) = 96$',
      '$T\' = k(96 - T),\\; T(0) = 28$',
      'Another answer.',
      '$T\' = k(T - 28) - 28,\\; T(0) = 96$',
    ],
  },
  'gt-hk241c2-20': {
    lang: 'en',
    text: 'Given that when first brought into the room, the cooling rate of the cup of tea (in Question 19) is $20.4^\\circ\\text{C/min}$, the general solution of the differential equation you selected in Question 19 is',
    options: [
      '$T(t) = 28 + Ce^{0.3t}$',
      '$T(t) = 96 + Ce^{0.3t}$',
      '$T(t) = 28 + Ce^{-0.3t}$',
      'Another answer.',
      '$T(t) = 96 + Ce^{-0.3t}$',
    ],
  },
  'gt-hk241c2-21': {
    lang: 'en',
    text: 'The temperature of the cup of tea $5$ minutes after being brought into the room is closest to which of the following results?',
    options: ['Another answer.', '$35.17\\ (^\\circ\\text{C})$', '$40.65\\ (^\\circ\\text{C})$', '$35.65\\ (^\\circ\\text{C})$', '$43.17\\ (^\\circ\\text{C})$'],
  },
  'gt-hk241c2-22': {
    lang: 'en',
    text: 'The solution of the differential equation $xy\' - 2y = 5x^3 e^{1 - x}$ satisfying the condition $y(1) = 1$ is',
    options: [
      'Another answer.',
      '$y = x^2(6 - 5e^{1 - x})$',
      '$y = x^2(5 - 4e^{1 - x})$',
      '$y = x^2(5 - 5e^{1 - x})$',
      '$y = x^2(-4 + 5e^{1 - x})$',
    ],
  },

  // ===================== HK233 (20 Qs) =====================
  'gt-hk233-1': {
    lang: 'en',
    text: 'For an arbitrary real number $a$, which conclusion is true about $I = \\displaystyle\\int_{-\\infty}^a x e^{-x^2}\\,dx$?',
    options: [
      'All other options are incorrect',
      '$I = -\\dfrac{e^{-a^2}}{2}$',
      '$I = e^{-a^2} - 1$',
      '$I = -2e^{-a^2}$',
      '$I$ diverges',
    ],
  },
  'gt-hk233-2': {
    lang: 'en',
    text: 'Let $y = f(x)$ be continuous and have the graph on $[-5; 0]$ shown in **Figure 1**. Given that regions $S_1$ and $S_2$ have areas $S_1 = 268$ and $S_2 = 178$, respectively, then $\\displaystyle\\int_{-5}^0 \\big[f(x) + 2\\big]\\,dx$ equals',
    options: ['$-80$', '$-456$', '$456$', 'All other options are incorrect.', '$446$'],
  },
  'gt-hk233-3': {
    lang: 'en',
    text: 'The number of critical points (points where the derivative is $0$ or does not exist) of the function $y = \\sqrt[3]{2x^2 + 3x - 5}$ is',
    options: ['$2$', '$0$', '$1$', '$3$', 'All other options are incorrect'],
  },
  'gt-hk233-4': {
    lang: 'en',
    text: 'Which of the following functions is an antiderivative of $f(x) = \\dfrac{2 - x}{1 + x^2}$?',
    options: [
      '$2\\arctan x$',
      'All other options are incorrect',
      '$2\\arctan x + \\dfrac{1}{2}\\ln(1 + x^2)$',
      '$\\dfrac{1}{2}\\ln(1 + x^2)$',
      '$2\\arctan x - \\dfrac{1}{2}\\ln(1 + x^2)$',
    ],
  },
  'gt-hk233-5': {
    lang: 'en',
    text: 'Consider the differential equation $y\'(x) + \\dfrac{y}{x} = 15x$, with $x > 0$. If $y(1) = 0$, then the value of $y(4)$ is',
    options: ['$77.75$', '$80.75$', '$79.25$', '$78.75$', 'All other options are incorrect'],
  },
  'gt-hk233-6': {
    lang: 'en',
    text: 'The range of the function $y = \\arcsin(x^4)$ is',
    options: [
      '$\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$',
      'All other options are incorrect',
      '$[-\\pi, \\pi]$',
      '$[0, \\pi]$',
      '$\\left[0, \\dfrac{\\pi}{2}\\right]$',
    ],
  },
  'gt-hk233-7': {
    lang: 'en',
    text: 'Let $f$ be continuous on $[9, 20.6]$ with some values given in the table below. Using the midpoint Riemann sum with a uniform partition of $4$ subintervals to compute $\\displaystyle\\int_9^{20.6} (x + 7)f(x)\\,dx$, we obtain\n$$\\begin{array}{|c|c|c|c|c|c|c|c|c|c|} \\hline x & 9 & 10.45 & 11.9 & 13.35 & 14.8 & 16.25 & 17.7 & 19.15 & 20.6 \\\\ \\hline f(x) & -1 & 2 & -6 & 7 & -6 & 4 & 7 & -5 & 5 \\\\ \\hline \\end{array}$$',
    options: ['$139.6$', '$202.42$', 'All other options are incorrect', '$279.2$', '$404.84$'],
  },
  'gt-hk233-8': {
    lang: 'en',
    text: 'A cone has base radius $6\\text{ cm}$ and height $8\\text{ cm}$. If the base radius increases at a rate of $0.5\\text{ cm/s}$ and the height increases at a rate of $0.7\\text{ cm/s}$, then the rate of increase of the cone\'s volume ($\\text{cm}^3/\\text{s}$) is',
    options: ['$85.4508$', '$76.6549$', 'All other options are incorrect', '$78.4587$', '$89.2212$'],
  },
  'gt-hk233-9': {
    lang: 'en',
    text: 'During an epidemic outbreak in a community, based on statistics, the number of new cases on day $t$ from the detection of the first cases is estimated to grow at a rate of $r(t) = 57e^{0.018t}\\text{ (cases/day)}$ ($0 \\le t \\le 30$). Using a definite integral to determine the number of cases from day $4$ to day $8$, we obtain (rounded to the nearest integer)',
    options: ['All other options are incorrect', '$254$', '$267$', '$25$', '$316$'],
  },
  'gt-hk233-10': {
    lang: 'en',
    text: 'In the $xy$-plane, let $D$ be the plane region bounded by $y \\le 3 - 2x^2$, $y \\ge x$, and $x \\ge 0$ (ignoring units). The area of $D$ equals',
    options: ['$1.8333$', '$2.6250$', 'All other options are incorrect.', '$0.6750$', '$2.1206$'],
  },
  'gt-hk233-11': {
    lang: 'en',
    text: 'The perimeter of the plane region $D$ (bounded by $y \\le 3 - 2x^2$, $y \\ge x$, and $x \\ge 0$, ignoring units) equals',
    options: ['$6.3333$', '$6.7376$', '$6.2341$', '$6.3234$', 'All other options are incorrect.'],
  },
  'gt-hk233-12': {
    lang: 'en',
    text: 'Given that the differential equation $y\'\' + ky\' + 9y = \\cos 3x$ has a particular solution of the form $y_r(x) = x(a\\cos 3x + b\\sin 3x)$ for some real numbers $a$ and $b$, which of the following values can $k$ be?',
    options: ['All other options are incorrect.', '$6$', '$-6$', '$0$', '$5$'],
  },
  'gt-hk233-13': {
    lang: 'en',
    text: 'Let $y(x)$ satisfy the differential equation $y\'\' - 6y\' + 9y = 0$, $y(0) = 2$, $y\'(0) = 7$. Compute $y(0.5)$.',
    options: ['All other options are incorrect.', '$11.5311$', '$11.2042$', '$11.1123$', '$11.3121$'],
  },
  'gt-hk233-14': {
    lang: 'en',
    text: 'A rockery has the shape of a solid of revolution symmetric about the $y$-axis as shown in **Figure 2**. Suppose the rockery rests on the bottom of a pond lying in the plane passing through the $x$-axis and perpendicular to the $y$-axis. Units on the axes are in meters ($\\text{m}$). The lateral surface area ($\\text{m}^2$) of the rockery is',
    options: ['All other options are incorrect', '$2.2611$', '$0.6667$', '$3.9725$', '$0.1305$'],
  },
  'gt-hk233-15': {
    lang: 'en',
    text: 'Initially the pond has no water; as water is pumped into the pond, the rockery gradually becomes submerged (see **Figure 2**). Let $h(t)$ be the height of the submerged part. The volume of the **unsubmerged** part of the rockery is given by which of the following integrals?',
    options: [
      '$2\\pi\\displaystyle\\int_{h(t)}^1 \\dfrac{1 - y}{4}\\,dy$',
      'All other options are incorrect',
      '$2\\pi\\displaystyle\\int_{h(t)}^1 x\\big[1 - 4x^2 - h(t)\\big]\\,dx$',
      '$2\\pi\\displaystyle\\int_{h(t)}^1 y\\dfrac{\\sqrt{1 - y}}{2}\\,dy$',
      '$\\pi\\displaystyle\\int_{h(t)}^1 \\dfrac{1 - y}{4}\\,dy$',
    ],
  },
  'gt-hk233-16': {
    lang: 'en',
    text: 'When the water submerges $1/3$ of the rockery\'s height (in **Figure 2**), the water level rises at a rate of $0.05\\text{ m/s}$. At that moment, the volume of the unsubmerged part of the rockery decreases at a rate ($\\text{m}^3/\\text{s}$) of',
    options: ['$0.0524$', '$0.0825$', '$0.0349$', 'All other options are incorrect', '$0.0262$'],
  },
  'gt-hk233-17': {
    lang: 'en',
    text: 'Which differential equation below has a solution whose graph is the curve shown in **Figure 3**?',
    options: [
      '$y\' = -\\dfrac{1}{2y}$',
      '$y\' = \\dfrac{y}{2x}$',
      '$y\' = \\dfrac{1}{2y}$',
      'All other options are incorrect',
      '$y\' = -\\dfrac{y}{2x}$',
    ],
  },
  'gt-hk233-18': {
    lang: 'en',
    text: 'An object of mass $m = 120\\text{ kg}$ is released from rest from a sufficiently large height. Given that the equation relating its falling velocity under air resistance is $$m\\dfrac{dv}{dt} = mg - kv$$ where $g = 10\\text{ m/s}^2$ is the gravitational acceleration, $v(t)\\text{ (m/s)}$ is the falling velocity at time $t$ seconds after release, and $k = 0.5$ is the air resistance coefficient. The velocity of the object $12$ seconds after release is closest to which of the following numbers?',
    options: ['$145\\text{ m/s}$', '$117\\text{ m/s}$', '$162\\text{ m/s}$', 'All other options are incorrect', '$182\\text{ m/s}$'],
  },
  'gt-hk233-19': {
    lang: 'en',
    text: 'In an isolated habitat, two species compete with each other. The populations of each species at time $t$ are $x_1(t)$ and $x_2(t)$, respectively. Through observation, the following growth model is proposed: $$\\begin{cases} x_1\'(t) = 2.5x_1(t) - 0.5x_2(t) \\\\ x_2\'(t) = -1.5x_1(t) + 1.5x_2(t) \\end{cases}$$ Using the elimination method to eliminate $x_2(t)$, we obtain which of the following equations?',
    options: [
      '$x_1\'\'(t) - 3x_1\'(t) + 4x_1(t) = 0$',
      '$x_1\'\'(t) - 4x_1\'(t) + 3x_1(t) = 0$',
      '$x_1\'\'(t) + 3x_1\'(t) - 4x_1(t) = 0$',
      '$x_1\'\'(t) + 4x_1\'(t) + 3x_1(t) = 0$',
      'All other options are incorrect',
    ],
  },
  'gt-hk233-20': {
    lang: 'en',
    text: 'For the system of equations in Question 19, at time $t = 0$, the populations of the two species are $x_1(0) = 10$ and $x_2(0) = 14$. At time $t = 2$, what is the population of the first species? (rounded to the nearest integer)',
    options: ['$1546$', '$1630$', 'All other options are incorrect', '$1853$', '$1789$'],
  },

  // ===================== HK231 (16 Qs) =====================
  'gt-hk231-1': {
    lang: 'en',
    text: 'Given that the volume of a right circular cylinder is $V = \\pi \\cdot r^2 \\cdot h$, where $r$ is the base radius and $h$ is the height of the cylinder. Consider a right circular cylinder with base radius $8\\text{ cm}$ and height $5\\text{ cm}$. The base radius increases at a rate of $0.76\\text{ cm/s}$, and the height increases at a rate of $0.85\\text{ cm/s}$. The rate of increase of the cylinder\'s volume is',
    options: ['$361.3940$', 'All other options are incorrect', '$361.9115$', '$362.3400$', '$362.2503$'],
  },
  'gt-hk231-2': {
    lang: 'en',
    text: 'Find an antiderivative $F(x)$ of $f(x) = 8\\sin x + 3\\cos x$ given that $F\\left(\\dfrac{\\pi}{2}\\right) = 14$.',
    options: [
      '$8\\cos x + 3\\sin x + 11$',
      '$-8\\cos x - 3\\sin x + 11$',
      '$-8\\cos x + 3\\sin x + 11$',
      'All other options are incorrect',
      '$-8\\cos x + 3\\sin x - 11$',
    ],
  },
  'gt-hk231-3': {
    lang: 'en',
    text: 'Given $\\displaystyle\\int_0^{\\pi/2} f(x)\\,dx = 9.55$, compute $I = \\displaystyle\\int_0^{\\pi/2} \\big[6.27f(x) + 2.41\\sin x\\big]\\,dx$.',
    options: ['$62.2885$', '$61.303$', 'All other options are incorrect', '$62.9418$', '$61.6931$'],
  },
  'gt-hk231-4': {
    lang: 'en',
    text: 'Using the midpoint Riemann sum with $[4; 13]$ partitioned into $5$ equal subintervals, approximate the integral $I = \\displaystyle\\int_4^{13} f(x)\\,dx$ where $f(x)$ is given by the following table:\n$$\\begin{array}{|c|c|c|c|c|c|c|c|c|c|c|c|} \\hline x & 4 & 4.9 & 5.8 & 6.7 & 7.6 & 8.5 & 9.4 & 10.3 & 11.2 & 12.1 & 13 \\\\ \\hline f(x) & 4.4 & 4.6 & 4.4 & 5.2 & 6.2 & 6.7 & 6.4 & 3.2 & 5.7 & 4.4 & 6.7 \\\\ \\hline \\end{array}$$',
    options: ['$42.8407$', '$43.0849$', '$43.5291$', '$43.38$', 'All other options are incorrect'],
  },
  'gt-hk231-5': {
    lang: 'en',
    text: 'Find the maximum and minimum values of $$f(x) = \\int_{-6}^x (t^2 - 10t - 24)\\,dt$$ on the interval $[-6, 6]$.',
    options: [
      '$f_{\\max} \\approx 133.3551;\\; f_{\\min} \\approx -143.1735$',
      '$f_{\\max} \\approx 132.8718;\\; f_{\\min} \\approx -143.5239$',
      'All other options are incorrect',
      '$f_{\\max} \\approx 133.8941;\\; f_{\\min} \\approx -143.0481$',
      '$f_{\\max} \\approx 133.3333;\\; f_{\\min} \\approx -144$',
    ],
  },
  'gt-hk231-6': {
    lang: 'en',
    text: 'Compute the area of the plane region bounded by the graphs of $y = \\dfrac{1}{7\\sqrt{4 - x^2}}$, $y = 0$, $x = 0$, and $x = 2$.',
    options: ['$0.4055$', '$0.9591$', '$0.4778$', 'All other options are incorrect', '$0.2244$'],
  },
  'gt-hk231-7': {
    lang: 'en',
    text: 'Compute the volume of the solid generated by rotating the plane region bounded by the curves $x = 0$, $y = -9$, and $y = x^2 - 6x$ about the $y$-axis.',
    options: ['$42.4115$', '$42.6830$', 'All other options are incorrect', '$43.3877$', '$43.3308$'],
  },
  'gt-hk231-8': {
    lang: 'en',
    text: 'Compute the arc length of the curve $y = \\displaystyle\\int_4^x \\sqrt{7t^2 + 2}\\,dt$, for $4 \\le x \\le 10$.',
    options: ['All other options are incorrect', '$111.6395$', '$111.8646$', '$110.8718$', '$112.1466$'],
  },
  'gt-hk231-9': {
    lang: 'en',
    text: 'Compute the area of the surface generated by rotating the curve $y = 2\\sqrt{x} + 5$, for $4 \\le x \\le 12$, about the $x$-axis.',
    options: ['$567.3221$', '$566.9901$', '$567.5300$', '$566.5501$', 'All other options are incorrect'],
  },
  'gt-hk231-10': {
    lang: 'en',
    text: 'When a particle is located at a distance $x$ meters from the origin, a force $F(x) = \\ln(8 + 5x)\\text{ (newton)}$ acts on it. Compute the work done in moving the particle from $x = 3$ to $x = 6$ using $W = \\displaystyle\\int_3^6 F(x)\\,dx$.',
    options: ['$10.2111$', 'All other options are incorrect', '$9.4642$', '$10.2224$', '$10.4256$'],
  },
  'gt-hk231-11': {
    lang: 'en',
    text: 'The rate of change of profit of Madison Finance from used car rentals during a $7$-month period in $2022$ is approximated by the function $$r(t) = -\\dfrac{1}{24}t^3 + \\dfrac{1}{2}t^2 - 5t + 24, \\quad (0 \\le t \\le 7)$$ where $t$ is measured in months and $r(t)$ is measured in percent per year. Find the average rate of change of profit from car rentals for Madison over this $7$-month period.',
    options: ['$11.0938$', '$12.0466$', '$11.4810$', '$10.3731$', 'All other options are incorrect'],
  },
  'gt-hk231-12': {
    lang: 'en',
    text: 'Evaluate $\\displaystyle\\int_1^{+\\infty} \\dfrac{5x^2}{9 + x^4}\\,dx$.',
    options: ['All other options are incorrect', '$3.7080$', '$3.3803$', '$2.8555$', '$3.0294$'],
  },
  'gt-hk231-13': {
    lang: 'en',
    text: 'Find a real number $m$ such that $\\displaystyle\\int_0^7 \\dfrac{m\\,dx}{\\sqrt{49 - x^2}} = \\int_1^3 \\dfrac{x^2\\,dx}{\\sqrt{x - 1}}$.',
    options: ['$5.3700$', '$5.1008$', '$4.9700$', '$5.6420$', 'All other options are incorrect'],
  },
  'gt-hk231-14': {
    lang: 'en',
    text: 'Which function is a solution of the differential equation $$y\' + \\dfrac{9}{x}y = 4x,$$ where $C$ is an arbitrary constant?',
    options: [
      '$y = \\dfrac{4}{11}x^2 + Cx^{-9}$',
      '$y = \\dfrac{2}{5}x^2 + Cx^{-9}$',
      '$y = \\dfrac{2}{5}x^2 + Cx^9$',
      'All other options are incorrect',
      '$y = \\dfrac{4}{11}x^2 + Cx^9$',
    ],
  },
  'gt-hk231-15': {
    lang: 'en',
    text: 'Let $y(x)$ satisfy the differential equation $y\'\' - 4y\' - 32y = 0$, $y(0) = 7$, $y\'(0) = 20$. Compute $y(0.47)$.',
    options: ['All other options are incorrect', '$172.3782$', '$171.6166$', '$172.3218$', '$172.2515$'],
  },
  'gt-hk231-16': {
    lang: 'en',
    text: 'Let $y(x) = axe^{2x}$ satisfy the differential equation $y\'\' - 6y\' + 8y = -9.5712e^{2x}$. Find the real number $a$.',
    options: ['$5.2718$', '$4.1028$', '$5.7407$', '$4.7856$', 'All other options are incorrect'],
  },

  // ===================== HK261 DISTILLED (30 Qs) =====================
  'gt-hk261d-1': {
    lang: 'en',
    text: 'Find the range of the function $f(x) = \\frac{x}{1 + |x|}$ on $\\mathbb{R}$.',
    options: ['$(-1, 1)$', '$[-1, 1]$', '$[0, 1)$', '$(-1, 1]$'],
  },
  'gt-hk261d-2': {
    lang: 'en',
    text: 'Let $f(x) = \\begin{cases} 4, & x \\ge 0, \\\\ -1, & x < 0. \\end{cases}$ Compute $\\lim_{x \\to 0} f(-x^2)$.',
    options: ['$4$', '$-1$', '$0$', 'Does not exist'],
  },
  'gt-hk261d-3': {
    lang: 'en',
    text: 'Use equivalent infinitesimals to find $a \\in \\mathbb{R}$ such that $\\lim_{x \\to 0} \\frac{\\sin(ax)}{\\ln(1 + 3x)} = 2$.',
    options: ['$2$', '$6$', '$3$', '$-6$'],
  },
  'gt-hk261d-4': {
    lang: 'en',
    text: 'Let $f(x) = x^2 \\ln x$. Which polynomial below is the Taylor polynomial of degree $3$ of $f$ centered at $x_0 = 1$?',
    options: [
      '$(x - 1) + \\frac{3}{2}(x - 1)^2 - \\frac{1}{3}(x - 1)^3$',
      '$(x - 1) + \\frac{3}{2}(x - 1)^2 + \\frac{1}{3}(x - 1)^3$',
      '$(x - 1) + \\frac{1}{2}(x - 1)^2 + \\frac{1}{3}(x - 1)^3$',
      '$1 + (x - 1) + \\frac{3}{2}(x - 1)^2 + \\frac{1}{3}(x - 1)^3$',
    ],
  },
  'gt-hk261d-5': {
    lang: 'en',
    text: 'Given the graphs of $y = f(x)$ and $y = g(x)$ as shown below, compute $f(g(3))$.',
    options: ['$5$', '$6$', '$2$', '$0$'],
  },
  'gt-hk261d-6': {
    lang: 'en',
    text: 'Let $f(x)$ be differentiable everywhere and satisfy $f(-5) = 0$, $f\'(-5) = 1$. Set $g(x) = x e^{f(x)}$. Using the linear approximation of $g(x)$ at $x = -5$ to approximate $g(-5.1)$, we obtain',
    options: ['$-4.4$', '$-4.6$', '$-0.9$', '$-5.4$'],
  },
  'gt-hk261d-7': {
    lang: 'en',
    text: 'Find all asymptotes of the graph of $y = x \\arctan\\left(\\frac{x}{x + 2}\\right)$, for $x \\neq -2$.',
    options: [
      'Only $x = -2$',
      '$x = -2$ and $y = \\frac{\\pi}{4}x - 1$',
      'Only $y = \\frac{\\pi}{4}x$',
      'Only $y = \\frac{\\pi}{4}x - 1$',
    ],
  },
  'gt-hk261d-8': {
    lang: 'en',
    text: 'Consider the parametric curve $x(t) = t + \\sin t$, $y(t) = t + 2\\cos t$, $0 \\le t \\le 2\\pi$. Determine the shortest distance from the curve to the $x$-axis.',
    options: ['$0.8859$', '$2.2556$', '$2$', '$0.5708$'],
  },
  'gt-hk261d-9': {
    lang: 'en',
    text: 'The Consumer Price Index (CPI) of a country is modeled by $I(t) = -0.2t^3 + 3t^2 + 100$, $0 \\le t \\le 10$, where $t = 0$ corresponds to the year $1998$ (CPI measures price levels, and the rate of change of the price level is regarded as the inflation rate). Which statement is true?',
    options: [
      'The inflation rate is lowest in 2003.',
      'The CPI reaches its maximum value in 2003.',
      'The inflation rate is highest in 2003.',
      'The CPI reaches its minimum value in 2003.',
    ],
  },
  'gt-hk261d-10': {
    lang: 'en',
    text: 'A pumping station $A$ is on the opposite bank, at a perpendicular distance of $3\\text{ km}$ from a straight riverbank. Let $H$ be the orthogonal projection of $A$ onto this bank. A water intake point $B$ lies on the bank, $8\\text{ km}$ from $H$. A pipeline runs straight from $A$ to a point $P$ on segment $HB$, and then along the bank from $P$ to $B$. The cost per kilometer of pipeline underwater and along the bank is $5$ and $4$ billion VND, respectively. What are the minimum and maximum total costs, respectively?',
    options: [
      '$41$ and $47$ billion VND',
      '$41$ and $5\\sqrt{73}$ billion VND',
      '$5\\sqrt{73}$ and $47$ billion VND',
      '$40$ and $47$ billion VND',
    ],
  },
  'gt-hk261d-11': {
    lang: 'en',
    text: 'Let $I = \\int_0^1 x^3 e^{-x^2}\\,dx$. Using integration by parts with $u = x^2$ and $dv = x e^{-x^2}\\,dx$, choose the correct equality:',
    options: [
      '$I = -\\frac{1}{e} + 2\\int_0^1 x e^{-x^2}\\,dx$',
      '$I = -\\frac{1}{2e} + \\int_0^1 x e^{-x^2}\\,dx$',
      '$I = -\\frac{1}{2e} - \\frac{1}{2}\\int_0^1 x e^{-x^2}\\,dx$',
      '$I = \\frac{1}{2e} - 2\\int_0^1 x e^{-x^2}\\,dx$',
    ],
  },
  'gt-hk261d-12': {
    lang: 'en',
    text: 'A bacterial population has $5000$ bacteria at $t = 0$ and grows at a rate of $800 \\times 3^t$ bacteria per hour after $t$ hours. The increase in the number of bacteria from hour $4$ to hour $6$ is',
    options: ['$270333$', '$341511$', '$471868$', '$459806$'],
  },
  'gt-hk261d-13': {
    lang: 'en',
    text: 'Let $f(x) = \\int_0^x \\arcsin(t^2)\\,dt$, $x \\in [0, 1]$. The value of $f\'(0.5)$ is',
    options: [
      '$\\arcsin(0.5)$',
      '$\\frac{\\arcsin(0.5)}{2}$',
      '$\\arcsin(0.25)$',
      '$\\frac{\\arcsin(0.25)}{4}$',
    ],
  },
  'gt-hk261d-14': {
    lang: 'en',
    text: 'Let $f$ be continuous on $\\mathbb{R}$ with $f(1) = f(4) = 0$, $f(t) > 0$ when $t < 1$ or $t > 4$, and $f(t) < 0$ when $1 < t < 4$. Set $F(x) = \\int_0^{x^2} f(t)\\,dt$. The number of local extrema of $F$ on $\\mathbb{R}$ equals',
    options: ['$4$', '$3$', '$5$', '$2$'],
  },
  'gt-hk261d-15': {
    lang: 'en',
    text: 'Let $f$ be continuous on $\\mathbb{R}$ and satisfy the equation $\\int_0^x f(t)\\,dt = x e^{2x} + \\int_0^x e^{-t} f(t)\\,dt$. The correct expression for $f(x)$ is',
    options: [
      '$e^{2x} + \\frac{1 + 2x}{1 + e^{-x}}$',
      '$e^{2x} - \\frac{1 + x}{1 - e^{-x}}$',
      '$e^{2x}\\frac{1 + x}{1 + e^{-x}}$',
      '$e^{2x}\\frac{1 + 2x}{1 - e^{-x}}$',
    ],
  },
  'gt-hk261d-16': {
    lang: 'en',
    text: 'Using the midpoint Riemann sum with a uniform partition of $29$ subintervals to approximate $\\int_3^8 (x^3 - 3x)e^{-x}\\,dx$, we obtain',
    options: ['$3.068$', '$3.378$', '$3.0412$', '$2.3112$'],
  },
  'gt-hk261d-17': {
    lang: 'en',
    text: 'Consider $f(x) = \\frac{1}{x}$ on $[1, 2]$. Find the number $c \\in [1, 2]$ such that $f(c)$ equals the average value of $f$ on $[1, 2]$.',
    options: ['$c = \\ln 2$', '$c = 2\\ln 2$', '$c = \\frac{1}{\\ln 2}$', '$c = \\frac{2}{\\ln 2}$'],
  },
  'gt-hk261d-18': {
    lang: 'en',
    text: 'For a non-negative real number $a$, which statement is true about $I = \\int_a^{+\\infty} \\frac{x^2}{(x^3 + 2)^2}\\,dx$?',
    options: [
      '$I = \\frac{1}{9(a^3 + 2)^3}$',
      '$I = \\frac{1}{3(a^3 + 2)}$',
      '$I = -\\frac{1}{9(a^3 + 2)^3}$',
      '$I$ diverges',
    ],
  },
  'gt-hk261d-19': {
    lang: 'en',
    text: 'Let $a \\in \\mathbb{R}$. The improper integral $I(a) = \\int_1^{+\\infty} \\frac{\\ln x}{x^a}\\,dx$ converges if and only if which of the following conditions is satisfied, and what is its value then?',
    options: [
      '$a > 0$ and $I(a) = \\frac{1}{a^2}$',
      '$a > 1$ and $I(a) = \\frac{1}{(a - 1)^2}$',
      '$a > 1$ and $I(a) = \\frac{1}{a - 1}$',
      '$a < 1$ and $I(a) = \\frac{1}{(a - 1)^2}$',
    ],
  },
  'gt-hk261d-20': {
    lang: 'en',
    text: 'A solid has a base that is the region $D$ bounded by $y = \\ln x$, $y = -\\ln x$, and $x = e$. Every cross-section perpendicular to the $x$-axis is an isosceles right triangle whose **hypotenuse** has length equal to the segment lying in $D$ at the corresponding $x$-coordinate. The volume of the solid equals',
    options: ['$2e - 4$', '$e - 2$', '$\\frac{e - 2}{2}$', '$4e - 8$'],
  },
  'gt-hk261d-21': {
    lang: 'en',
    text: 'Let $D$ be the plane region bounded by the curve $y = x^2$, the $y$-axis, and the two lines $y = 1$ and $y = 4$ (as shown in the figure, ignoring units). The volume of the solid generated when $D$ is rotated about the $y$-axis equals',
    options: ['$23.5619$', '$9.4248$', '$14.1372$', '$30.8465$'],
  },
  'gt-hk261d-22': {
    lang: 'en',
    text: 'Let $D$ be the plane region bounded by $y = 1 + x^2$, the $x$-axis, the $y$-axis, and the line $x = 1$. Rotate $D$ one full revolution about the $y$-axis to form a solid of revolution. Compute the total surface area of the solid.',
    options: [
      '$\\frac{\\pi}{6}(5\\sqrt{5} - 1)$',
      '$\\frac{\\pi}{6}(5\\sqrt{5} + 5)$',
      '$\\frac{\\pi}{6}(5\\sqrt{5} + 23)$',
      '$\\frac{\\pi}{6}(5\\sqrt{5} + 29)$',
    ],
  },
  'gt-hk261d-23': {
    lang: 'en',
    text: 'Let $f$ be differentiable on $[8, 21]$ with some values of $f\'$ given in the table below. Using the midpoint Riemann sum with a uniform partition of $5$ subintervals of $f\'$ on $[8, 21]$ to compute the arc length of the curve $y = f(x)$ on this domain, we obtain $$\\begin{array}{|c|ccccccccccc|} \\hline x & 8 & 9.3 & 10.6 & 11.9 & 13.2 & 14.5 & 15.8 & 17.1 & 18.4 & 19.7 & 21 \\\\ \\hline f\'(x) & -4 & -3.1 & -2 & -2.4 & 0 & 1.5 & 1.6 & 2.6 & 3 & 4 & 4.2 \\\\ \\hline \\end{array}$$',
    options: ['$37.8790$', '$18.9395$', '$14.3422$', '$20.2050$'],
  },
  'gt-hk261d-24': {
    lang: 'en',
    text: 'The following graph is a solution of one of the four given equations. At $A(1, 2)$, the dashed tangent line passes through $B(0, 3)$. Choose the correct equation.',
    options: ['$y\' = y - 1$', '$y\' = -(y - 1)^2$', '$y\' = -xy$', '$y\' = 1 - y^2$'],
  },
  'gt-hk261d-25': {
    lang: 'en',
    text: 'A tank initially contains $10$ liters of pure water. A brine solution of concentration $0.15\\text{ kg/liter}$ flows in at a rate of $2\\text{ liters/min}$. The mixture is kept uniform and flows out at a rate of $1\\text{ liter/min}$. The tank is sufficiently large. Let $M(t)$ be the amount of salt (kg) after $t$ minutes. After $10$ minutes, how many kg of salt are in the tank?',
    options: ['$1.5$', '$2$', '$3$', '$2.25$'],
  },
  'gt-hk261d-26': {
    lang: 'en',
    text: 'From observations of a mosquito population in a locality, the population is found to grow according to the Gompertz model $P\'(t) = 0.2 P(t) \\ln\\left(\\frac{2000}{P(t)}\\right)$, where $P(t)$ is the number of mosquitoes $t$ weeks after observation begins. If the mosquito population at $t = 0$ is $400$, then the number of mosquitoes after $5$ weeks is (rounded to the nearest integer)',
    options: ['$2722$', '$1106$', '$1212$', '$1586$'],
  },
  'gt-hk261d-27': {
    lang: 'en',
    text: 'A water tank begins draining when a valve is opened at $t = 0$. Let $h(t)$ be the water level height (meters) after $t$ minutes. Before the tank empties, the water level decreases according to the model $h\'(t) = -k\\sqrt{h(t)}$ ($k > 0$), given $h(0) = 9$ and $h(4) = 4$. According to the model, how many minutes after opening the valve does it take for the tank to drain completely?',
    options: ['$6$ minutes', '$9$ minutes', '$12$ minutes', '$16$ minutes'],
  },
  'gt-hk261d-28': {
    lang: 'en',
    text: 'Let $k$ be a constant. Given that the differential equation $y\'\' - 14y\' + ky = 0$ has a particular solution of the form $y = e^{7x}(2\\cos x + 5\\sin x)$, a possible value of $k$ is',
    options: ['$7$', '$50$', '$15$', '$k$ does not exist'],
  },
  'gt-hk261d-29': {
    lang: 'en',
    text: 'For a real value $m$, given that the differential equation $y\'\' - 22y\' + my = 117x$ has a solution of the form $y = x + c$, where $c$ is some constant, the general solution of the equation is',
    options: [
      '$y = C_1 e^{13x} + C_2 e^{9x} + x + \\frac{22}{117}$',
      '$y = C_1 e^{13x} + C_2 e^{-9x} + x + \\frac{22}{117}$',
      '$y = C_1 e^{-13x} + C_2 e^{-9x} + x + \\frac{22}{117}$',
      '$y = C_1 e^{-13x} + C_2 e^{9x} + x + \\frac{22}{117}$',
    ],
  },
  'gt-hk261d-30': {
    lang: 'en',
    text: 'Find the general solution of the differential equation $y\'\' + 4y\' + 4y = 6x e^{-2x}$, with $C_1, C_2 \\in \\mathbb{R}$.',
    options: [
      '$y = (C_1 + C_2 x + 3x^2)e^{-2x}$',
      '$y = (C_1 + C_2 x - x^3)e^{-2x}$',
      '$y = C_1 e^{-2x} + C_2 e^{2x} + x^3 e^{-2x}$',
      '$y = (C_1 + C_2 x + x^3)e^{-2x}$',
    ],
  },
};
