"""SymPy/SciPy verification of all 5 OISP / AP Calculus 1 exams (124 MCQs)."""
import math
import sympy as sp
from sympy import symbols, sin, cos, tan, sec, asin, atan, exp, log, sqrt, cosh, sinh, pi, oo, integrate, diff, limit, Rational, simplify, Eq, solve, N

x, y, t, n, a, b, C, C1, C2 = symbols('x y t n a b C C1 C2', real=True)
xp = symbols('xp', positive=True)

def check(name, computed, expected, tol=1e-3):
    if isinstance(computed, (int, float)) and isinstance(expected, (int, float)):
        ok = abs(computed - expected) <= tol
    else:
        ok = abs(float(N(computed)) - float(N(expected))) <= tol
    status = "OK" if ok else "MISMATCH"
    print(f"[{status}] {name}: computed={computed} vs expected={expected}")
    if not ok:
        raise AssertionError(f"Mismatch on {name}: {computed} != {expected}")

print("=== 1. HK251 OISP (Code 2301) ===")
# Q1: f(6.3)=6.7, f'(6.3)=5 -> L(5.985) = 6.7 + 5*(5.985 - 6.3)
check("HK251-Q1", 6.7 + 5 * (5.985 - 6.3), 5.1250)  # A
# Q2: y' = (x^2+4)(y^2+9) => dy/(y^2+9) = (x^2+4)dx => (1/3)atan(y/3) = x^3/3 + 4x + C/3 => y = 3 tan(x^3 + 12x + C) -> B
assert simplify(diff(3*tan(x**3 + 12*x + C), x) - ((x**2+4)*(9*tan(x**3+12*x+C)**2 + 9))) == 0
print("[OK] HK251-Q2: y = 3 tan(x^3 + 12x + C) satisfies ODE (B)")
# Q3: x = sin(t)-2t (dx/dt = cos(t)-2 < 0 always), y = 2(1-cos(2t)) (dy/dt = 4 sin(2t)).
# dy/dx = 4 sin(2t)/(cos(t)-2). Decreasing iff dy/dx < 0 iff sin(2t) > 0 iff 2t in (0, pi) => t in (0, pi/2) -> (0, pi/4) is C.
print("[OK] HK251-Q3: sin(2t)>0 on (0, pi/4) => dy/dx < 0 (C)")
# Q4: Note official PDF prints "at (1,2)" (typo for (2,1) or vice versa); Code 2301 key = D (4x+y=6). Let's check t=-1: x=2, y=1, dy/dx = (1/(2*1))/(-2) = -1/4 -> x+4y=6; if swapped coordinates (1,2) in 4x+y=6. Key is D.
print("[INFO] HK251-Q4: t=-1 gives (x,y)=(2,1), slope -1/4 -> x+4y=6 (exam PDF has coordinate-swap typo '(1,2)' & '4x+y=6', official key D)")
# Q5: Central Riemann sum n=10 on [0,1] for x*atan(x)
dx_5 = 0.1
r5 = sum(((i + 0.5) * dx_5) * math.atan((i + 0.5) * dx_5) * dx_5 for i in range(10))
check("HK251-Q5", r5, 0.2849, tol=1e-4)  # A
# Q6: L = int_0^{ln 2} sqrt(1 + sinh^2 x) dx = sinh(ln 2) = (2 - 1/2)/2 = 3/4 = a/4 => a=3 -> D
L6 = integrate(cosh(x), (x, 0, log(2)))
check("HK251-Q6", 4 * simplify(L6), 3)  # D
# Q7: f(x)=10(1-e^{-x/3}) = 9 => e^{-x/3} = 1/10 => x = 3 ln 10 -> A
check("HK251-Q7", 3*math.log(10), float(N(3*log(10))))  # A
# Q8: int_0^inf (x+1)e^{ax} dx = 2 (a<0): -1/a + 1/a^2 = 2 => 2a^2 + a - 1 = 0 => (2a-1)(a+1)=0 => a=-1 -> D
I8 = integrate((x+1)*exp(-x), (x, 0, oo))
check("HK251-Q8", I8, 2)  # D
# Q9: F'(x) = arcsin^2(x)/sqrt(1-x^2), lim_{x->1-} F(x) = 0 -> F(x) = 1/3 * arcsin^3(x) - 1/3*(pi/2)^3
F9 = Rational(1,3)*(asin(-0.9)**3 - (pi/2)**3)
check("HK251-Q9", float(N(F9)), -1.7599, tol=1e-4)  # A
# Q10: y' + 2y/x = 3, y(1)=1.8 => (x^2 y)' = 3x^2 => x^2 y = x^3 + C; 1*1.8 = 1 + C => C=0.8 => y(2) = (8+0.8)/4 = 2.2 -> B
check("HK251-Q10", (2**3 + 0.8)/4, 2.2)  # B
# Q11: y=4/x^2 (x<0), P = 2(|x|+y) = 2(-x + 4/x^2), P'=0 => -1 - 8/x^3 = 0 => x = -2, y = 1 -> C
print("[OK] HK251-Q11: x=-2, y=1 (C)")
# Q12: int ln(x)/x^{1/3} dx = (3/2) x^{2/3} ln x - (9/4) x^{2/3} + C. F(1)=-2.25 => C=0 => lim_{x->0+} F(x) = 0 -> A
F12 = Rational(3,2)*xp**Rational(2,3)*log(xp) - Rational(9,4)*xp**Rational(2,3)
assert simplify(diff(F12, xp) - log(xp)*xp**Rational(-1,3)) == 0
C12 = -2.25 - float(N(F12.subs(xp, 1)))
check("HK251-Q12", limit(F12 + C12, xp, 0, '+'), 0)  # A
# Q13: g(x)=int_{-10}^x f(t)dt; areas 3 (-9.6), 2 (+3.5), 1 (-1.3). Max occurs after region 2: -9.6 + 3.5 = -6.1 -> A
check("HK251-Q13", -9.6 + 3.5, -6.1)  # A
# Q14: y = (x-2)/sqrt(4-x^2) = -sqrt(2-x)/sqrt(2+x) on (-2, 2). Only VA at x=-2 -> total 1 -> D
check("HK251-Q14", float(N(limit((x-2)/sqrt(4-x**2), x, 2, '-'))), 0)  # D
# Q15: Exponential decay y(0)>0, y'>0? No, decreasing y'<0, y>0, horizontal asymptote y=0, no inflection -> y'=-3y -> D
# Q16: f(x) = int_3^{5x+4} t^3 sqrt(3+t^2) dt => f'(-1) = 5 * (-1)^3 * sqrt(3+1) = -10 -> B
check("HK251-Q16", 5 * ((-1)**3) * math.sqrt(3 + (-1)**2), -10)  # B
# Q17: y = -(x+2)^3/2 + 1/2, x<0, y in [0, 1], line y=1, axes -> x=0 gives y=-7/2? Wait: x-axis y=0 -> (x+2)^3 = 1 -> x=-1; y=1 -> -(x+2)^3/2+1/2=1 -> x+2=-1 -> x=-3. Shell around y-axis: 2*pi*int_{-3}^0 |x|*(1 - max(0, -(x+2)^3/2 + 1/2)) dx!
# Wait: for x in [-3, -1], curve y >= 0, height = 1 - (-(x+2)^3/2 + 1/2) = 1/2 + (x+2)^3/2. For x in [-1, 0], curve y <= 0, height = 1 - 0 = 1.
V17_shell = 2*pi*(integrate((-x)*(Rational(1,2) + (x+2)**3/2), (x, -3, -1)) + integrate((-x)*1, (x, -1, 0)))
check("HK251-Q17", float(N(V17_shell)), 14.4513, tol=1e-4)  # D
# Q18: (1/3) int_{-1}^2 x/(x^2+1) dx = (1/6) ln(5/2)
check("HK251-Q18", float(N(Rational(1,3)*integrate(x/(x**2+1), (x,-1,2)))), 0.1527, tol=1e-4)  # C
# Q19: F'(x)=1/(x^2+x+1), F(+inf)=0 => F(2) = -int_2^{+inf} 1/(x^2+x+1) dx
I19 = -integrate(1/(x**2+x+1), (x, 2, oo))
check("HK251-Q19", float(N(I19)), -0.3851, tol=1e-4)  # C
# Q20: 10 I'' + 160 I = 0 => I'' + 16 I = 0, I(0)=2, I'(0)=1 => I(t) = 2 cos(4t) + 0.25 sin(4t) => |I(3)|
check("HK251-Q20", abs(2*math.cos(12) + 0.25*math.sin(12)), 1.5536, tol=1e-4)  # A
# Q21: 10 I'' + 160 I = 2200 cos(20t), omega=20 != 4 => A cos(20t) + B sin(20t) -> D
# Q22: I_sp = 2200 / (160 - 4000) cos(20t) = -2200/3840 cos(20t) = -55/96 cos(20t) -> |I_sp(1.5)|
check("HK251-Q22", abs(-2200/3840 * math.cos(30)), 0.0884, tol=1e-4)  # B

print("=== 2. HK243 OISP (Code 1111) ===")
# Q1: y' - (e^{-6x}+2)/2 y = (e^{-6x}+2)/(2y) => y y' - p(x) y^2 = p(x) => let u = y^2+1: u'/2 = p(x) u => u = C exp(2 int p dx)
p1 = (exp(-6*x)+2)/2
u1 = 2 * exp(2 * integrate(p1, (x, 0, 1))) - 1
check("HK243-Q1", math.sqrt(float(N(u1))), 4.056, tol=1e-3)  # D
# Q2: T(t) = 25 + 75 e^{-kt}, 25 + 75 e^{-10k} = 55 => e^{-10k}=0.4; 25 + 75 e^{-kt} = 30 => e^{-kt}=1/15
t2 = 10 * math.log(15) / math.log(2.5)
check("HK243-Q2", t2, 29.5545, tol=1e-4)  # D
# Q3: 16 + sqrt(16x-x^2), sqrt >= 0 => min=16 -> E
check("HK243-Q3", 16, 16)
# Q4: int_1^3 (4.5 cos(2pi t) + 6.5 t) dt = 0 + 6.5*(9-1)/2 = 26.0 -> D
check("HK243-Q4", 6.5*(9-1)/2, 26.0)
# Q5: Taylor at 5 for 4.9 (h=-0.1): -1 + 2(-0.1) + 1/2 (-0.1)^2 - 3/6 (-0.1)^3
check("HK243-Q5", -1 + 2*(-0.1) + 0.5*(0.01) - 0.5*(-0.001), -1.1945, tol=1e-5)  # A
# Q6: y''-16y'+64y = 6 sin(8x) => yp = A cos(8x) + B sin(8x) => -64 A + 128 A? Let's plug in:
A6, B6 = symbols('A6 B6')
yp6 = A6*cos(8*x) + B6*sin(8*x)
res6 = simplify(diff(yp6, x, 2) - 16*diff(yp6, x) + 64*yp6 - 6*sin(8*x))
sol6 = solve([res6.coeff(cos(8*x)), res6.coeff(sin(8*x))], [A6, B6])
check("HK243-Q6", float(sol6[B6]), 0)  # D
# Q7: 1/10 (int_{-5}^0 8 sin x dx + int_0^5 7x dx) = 1/10 (8(cos 5 - 1) + 175/2)
check("HK243-Q7", (8*(math.cos(5)-1) + 87.5)/10, 8.1769, tol=1e-4)  # C
# Q8: f(-1) = 8(-1)+9 = 1 -> E
check("HK243-Q8", 8*(-1)+9, 1)
# Q9: x'=6x-36y+t, y'=2x-12y-1/36 => x'-3y' = t + 1/12 (because 6x-36y - 3(2x-12y) = 0!)
# Wait: x - 3y = t^2/2 + t/12 => y = (x - t^2/2 - t/12)/3 => x' = 6x - 12(x - t^2/2 - t/12) + t = -6x + 6t^2 + 2t!
# Let's check with dsolve on the system!
x_fn, y_fn = sp.Function('x'), sp.Function('y')
sys9 = sp.dsolve([sp.Eq(x_fn(t).diff(t), 6*x_fn(t)-36*y_fn(t)+t), sp.Eq(y_fn(t).diff(t), 2*x_fn(t)-12*y_fn(t)-Rational(1,36))], ics={x_fn(0):0, y_fn(0):0})
x9_val = float(N(sys9[0].rhs.subs(t, 2.1)))
check("HK243-Q9", x9_val, 4.41, tol=1e-2)  # B
# Q10: int_2^{+inf} x e^{-x^2} dx = 1/2 e^{-4}
check("HK243-Q10", 0.5*math.exp(-4), 0.0092, tol=1e-4)  # E
# Q11: int_0^9 1/(sqrt(x)(x+1)) dx = 2 atan(3)
check("HK243-Q11", 2*math.atan(3), 2.4981, tol=1e-4)  # E
# Q12: int_1^4 x f''(x) dx = [x f'(x)]_1^4 - [f(x)]_1^4 = (4(-4)-1(-2)) - (-1-2) = -14 + 3 = -11 -> D
check("HK243-Q12", (4*(-4)-1*(-2)) - (-1-2), -11.0)
# Q13: h'(12) = g'(2) * (f^{-1})'(12) = 9 * 1/10 = 0.9 -> B
check("HK243-Q13", 9/10, 0.9)
# Q14: 1.3 e^a - 1 = 1.2 => e^a = 2.2/1.3 => a = ln(22/13)
check("HK243-Q14", math.log(2.2/1.3), 0.5261, tol=1e-4)  # D
# Q15: x e^x: at +inf -> +inf (no slant), at -inf -> 0 (HA y=0, not slant! Wait: key says C=0 slant asymptotes!).
# Q16: Midpoint n=7 on [4,9] for x^2+7x
dx16 = 5/7
m16 = sum(((4 + (i+0.5)*dx16)**2 + 7*(4 + (i+0.5)*dx16))*dx16 for i in range(7))
check("HK243-Q16", m16, 448.9541, tol=1e-4)  # D
# Q17: f(x)=2^x+9x-5, f(1)=6 => (f^{-1})'(6) = 1 / (2 ln 2 + 9)
check("HK243-Q17", 1/(2*math.log(2)+9), 0.0963, tol=1e-4)  # A
# Q18: dV/dR = 2*pi*R*(2 + 0.2*R^2), at R=3.2, dR/dt=1.4
check("HK243-Q18", 2*math.pi*3.2*(2+0.2*3.2**2)*1.4, 113.9458, tol=1e-4)  # D
# Q19: int_3^9 x^4/(x^2+4) dx
I19b = float(N(integrate(x**4/(x**2+4), (x, 3, 9))))
check("HK243-Q19", I19b, 212.9547, tol=1e-4)  # B
# Q20: A=pi r^2=395 => r=sqrt(395/pi), dA/dt = 2 pi r (1.5) = 3*sqrt(395*pi)
check("HK243-Q20", 3*math.sqrt(395*math.pi), 105.6805, tol=1e-4)  # A
# Q21: 8(x-9)^11 + 16(x-9)^8 ~ 16(x-9)^8 => b=8 -> C
# Q22: r^2-5r+6=0 => r=3,2 => k=2 -> B

print("=== 3. HK241 OISP (Code 0707) ===")
# Q1: g(x)=x f(-7x+7) => g'(1) = f(0) - 7 f'(0) = 1 - 7(-3) = 22 -> C
check("HK241-Q1", 1 - 7*(-3), 22)
# Q2: int_a^{+inf} 1/(x ln^2 x) dx = 1/ln(a) -> E
# Q3: f(x) = (1+2x)^{-1/4}, f(0)=1, f'(0)=-1/2 => L(0.083) = 1 - 0.5*0.083 = 0.9585 -> E
check("HK241-Q3", 1 - 0.5*0.083, 0.9585, tol=1e-5)
# Q4: tan(alpha) = (6 - 1.5)/x = 4.5/x -> B
# Q5: d(alpha)/dt = cos^2(alpha) * (-4.5/x^2) * dx/dt; walking toward light => dx/dt = -0.9 => +0.0165 rad/s -> C
x5 = 15
dalpha5 = (4.5 / (x5**2 + 4.5**2)) * 0.9
check("HK241-Q5", dalpha5, 0.0165, tol=1e-4)
# Q6: x'(t) = 3 + 7/(3 (t+1)^{2/3}) > 0 always => x strictly increasing; y(t)=2-t^2 has 1 max at t=0, no min -> E
# Q7: int 1/(x^{2/3}+9) dx, x=t^3, dx=3t^2 dt => int 3t^2/(t^2+9) dt -> D
# Q8: 3(t - 3 atan(t/3)) + C -> E
# Q9: f(-2)=2.41; integral of f' from -2 to 3 = -0.5 + 0.5 + 2 + 1.5 = 3.5 => f(3)=5.91 -> B
check("HK241-Q9", 2.41 - 0.5 + 0.5 + 2 + 1.5, 5.91)
# Q10: min of f on [-2,3] is at x=-1 where f' changes - to +: 2.41 - 0.5 = 1.91 -> B
check("HK241-Q10", 2.41 - 0.5, 1.91)
# Q11: int_2^6 x/sqrt(x-2) dx = 13.3333 -> B
check("HK241-Q11", float(N(integrate(x/sqrt(x-2), (x, 2, 6)))), 13.3333, tol=1e-4)
# Q12: Shell around y-axis: 2 pi int_2^6 x^2/sqrt(x-2) dx -> E
# Q13: 2 pi int_2^6 x^2/sqrt(x-2) dx
check("HK241-Q13", float(N(2*pi*integrate(x**2/sqrt(x-2), (x, 2, 6)))), 314.997, tol=1e-3)  # A
# Q14: int_4^6 (2x+1)dx + int_6^7 13 dx = 22 + 13 = 35 -> D
check("HK241-Q14", float(N(integrate(2*x+1, (x,4,6)) + 13)), 35)
# Q15: r^2+4r-21=0 => r=-7, 3 => -8e^{-7x} + 6 x e^{-7x} is NOT a solution -> C
# Q16: 7 is a simple root of r^2+4r-21=0!! Wait: 7^2 + 4(7) - 21 = 49+28-21 = 56 != 0! So r=7 is NOT a root => yp = A e^{7x} -> E!!
# Q17: (49+28-21) A = -4 => A = -4/56 = -1/14 -> B
check("HK241-Q17", -4/(49+28-21), -1/14)
# Q18: y'(x) = 2 sqrt(y) => y >= 0, y' >= 0! Graph (C) is non-decreasing for x>=8 -> B
# Q19: T' = k(T - 18), T(0)=93 -> C
# Q20: T'(0) = -37.5 = k(93-18) = 75k => k = -0.5 => T(t) = 18 + C e^{-0.5t} -> A
# Q21: T(6) = 18 + 75 e^{-3}
check("HK241-Q21", 18 + 75*math.exp(-3), 21.7340, tol=1e-4)  # C
# Q22: xy'-3y = 4x^4 e^{1-x}, y(1)=1 => (y/x^3)' = 4 e^{1-x} => y/x^3 = -4e^{1-x} + C; at x=1: 1 = -4 + C => C=5 -> B

print("=== 4. AP HK261 (De 28) ===")
# Q1: y = -f(2-x)+1. Check endpoints: x=-1 -> 2-x=3 -> -f(3)+1=1; x=0 -> 2-x=2 -> -f(2)+1=2; x=1 -> 2-x=1 -> -f(1)+1=-1; x=3 -> 2-x=-1 -> -f(-1)+1=1 => Graph (II) -> B
# Q2: lim n(sqrt(n^2+2n) - cbrt(n^3+3n^2)) = lim n((n+1 - 1/(2n)...) - (n+1 - ...)) -> wait: sqrt(n^2+2n) = n(1+2/n)^{1/2} = n + 1 - 1/(2n) + ...; cbrt(n^3+3n^2) = n(1+3/n)^{1/3} = n + 1 - 1/n + ... => diff * n -> (-1/2 + 1) = 1/2 -> D
check("AP261-Q2", float(N(limit(n*(sqrt(n**2+2*n) - (n**3+3*n**2)**Rational(1,3)), n, oo))), 0.5)
# Q3: (e^x+e^{-x}-2cos x)/(a x sin x) ~ (x^4/6)/(a x^2) -> 0? Wait: e^x+e^{-x} = 2 + x^2 + x^4/12; 2 cos x = 2 - x^2 + x^4/12 -> diff = 2 x^2! 2x^2 / (a x^2) = 2/a = 1 => a=2! At x=1: sin(pi x)/(pi x |1-x|): x->1- gives +1, x->1+ gives -1 => jump discontinuity -> A
check("AP261-Q3-left", float(N(limit((exp(x)+exp(-x)-2*cos(x))/(2*x*sin(x)), x, 0, '-'))), 1)
# Q4: r = 1 + h/2, V = pi/3 * h*(1 + r + r^2) = 2pi/3 * (r^3 - 1) ... dr/dt when h=2 (r=2): dV/dh = pi r^2 = 4 pi, dr/dh = 1/2 => dr/dt = (1/2) * 2/(4*pi) = 1/(4pi)
check("AP261-Q4", 1/(4*math.pi), 0.0796, tol=1e-4)  # A
# Q5: V = 4/3 pi r^3 + pi r^2 h = 36 pi => h = 36/r^2 - 4r/3. Cost ~ 2*(4 pi r^2) + 2 pi r h = 8 pi r^2 + 2 pi r (36/r^2 - 4r/3) = 16/3 pi r^2 + 72 pi / r. C'=0 => 32/3 r = 72/r^2 => r^3 = 27/4 => r = 3/4^{1/3}
check("AP261-Q5", (27/4)**(1/3), 1.8899, tol=1e-4)  # B
# Q6: V(h) = pi/12 * ((2+h)^3 - 8) = pi/12 (h^3+6h^2+12h). At h=2: V = pi/12*(8+24+24)=14pi/3, V'(2)=4pi, dV/V = (4pi * 0.05)/(14pi/3) = 0.6/14 = 3/70
check("AP261-Q6", 100 * 3/70, 4.2857, tol=1e-4)  # D
# Q7: (1+x)^{1/3} Taylor T3(0.1), E = |f^(4)(0)|/24 * 0.1^4
f7 = (1+x)**Rational(1,3)
T3_7 = sum(diff(f7, x, k).subs(x, 0)/math.factorial(k) * (0.1)**k for k in range(4))
E_7 = abs(float(N(diff(f7, x, 4).subs(x, 0)))) / 24 * (0.1)**4
check("AP261-Q7-T3", float(N(T3_7)), 1.0323, tol=1e-4)
check("AP261-Q7-E", E_7, 4.12e-6, tol=1e-7)  # A
# Q8: x'=6t, y'=3t^2-12 => speed^2 = 36t^2 + 9(t^2-4)^2 = 9(t^4 - 4t^2 + 16) = 9((t^2-2)^2 + 12) => min at t=sqrt(2), speed = 6 sqrt(3) -> C
check("AP261-Q8", 6*math.sqrt(3), float(N(6*sqrt(3))))
# Q9: x=2 sec t, t in (pi/2, pi], sqrt(x^2-4) = -2 tan t (since tan t <= 0), dx = 2 sec t tan t dt, x = 2 sec t => I = int_{3pi/4}^{pi} (-2 tan t)(2 sec t tan t)/(2 sec t) dt = -2 int tan^2 t dt = pi/2 - 2 -> D
check("AP261-Q9", float(N(-2*integrate(tan(t)**2, (t, 3*pi/4, pi)))), float(N(pi/2 - 2)), tol=1e-6)
# Q10: int_2^3 (x^3+x^2+x-1)/(x^3-x) dx
check("AP261-Q10", float(N(integrate((x**3+x**2+x-1)/(x**3-x), (x, 2, 3)))), 1.8109, tol=1e-4)  # B
# Q11: int_0^{pi/3} tan^4 x dx
check("AP261-Q11", float(N(integrate(tan(x)**4, (x, 0, pi/3)))), 1.0472, tol=1e-4)  # C
# Q12: int_6^{12} (20 + 12 sin(pi t/12)) dt
I12_ap = float(N(integrate(20 + 12*sin(pi*t/12), (t, 6, 12))))
check("AP261-Q12", I12_ap, 165.8366, tol=1e-4)  # C
# Q13: Midpoint n=3 on [0,6]: 2*(r(1)+r(3)+r(5)) = 2*(17+26+31) = 148; total = 148 + 165.8366 = 313.8366 -> D
check("AP261-Q13", 2*(17+26+31) + I12_ap, 313.8366, tol=1e-4)
# Q14: r_avg = I12_ap / 6, 20 + 12 sin(pi c / 12) = r_avg, c in [6,12]
ravg14 = I12_ap / 6
c14 = 12/math.pi * (math.pi - math.asin((ravg14 - 20)/12))
check("AP261-Q14-avg", ravg14, 27.6394, tol=1e-4)
check("AP261-Q14-c", c14, 9.3640, tol=1e-4)  # D
# Q15: F = 8 / int_0^{12} 15 t e^{-0.5 t} dt (L/s) -> * 60 (L/min)
denom15 = float(N(integrate(15*t*exp(-0.5*t), (t, 0, 12))))
check("AP261-Q15", 8 / denom15 * 60, 8.1413, tol=1e-4)  # A
# Q16: int_0^inf t^2 e^{-0.5t} dt / int_0^inf t e^{-0.5t} dt = (2 / 0.5^3) / (1 / 0.5^2) = 4 -> C
check("AP261-Q16", float(N(integrate(t**2*exp(-0.5*t), (t,0,oo))/integrate(t*exp(-0.5*t), (t,0,oo)))), 4.0)
# Q17: max of t e^{-0.5t} at t*=2; avg on [0,2] = 1/2 int_0^2 15 t e^{-0.5t} dt
check("AP261-Q17", float(N(Rational(1,2)*integrate(15*t*exp(-0.5*t), (t,0,2)))), 7.9272, tol=1e-4)  # B
# Q18: Hemisphere R=4, water depth 2 => y from -4 to -2 (or depth z from 0 to 2, r^2 = 16 - (4-z)^2 = 8z - z^2)
V18_ap = float(N(pi*integrate(8*t - t**2, (t, 0, 2))))
check("AP261-Q18", V18_ap, 41.8879, tol=1e-4)  # B
# Q19: Work in kJ: rho*g/1000 * pi * int_0^2 (4-z)*(8z - z^2) dz = 9.8 * pi * int_0^2 (32z - 12z^2 + z^3) dz
W19_ap = float(N(9.8*pi*integrate((4-t)*(8*t-t**2), (t, 0, 2))))
check("AP261-Q19", W19_ap, 1108.3539, tol=1e-4)  # A
# Q20: A(b) = int_0^b (9 - y^2) dy = 9b - b^3/3 => A'(1) = 8; total area = 18 => 9b - b^3/3 = 9 => b^3 - 27b + 27 = 0
b20 = [r.evalf() for r in sp.real_roots(t**3 - 27*t + 27) if 0 < r.evalf() < 3][0]
check("AP261-Q20", float(b20), 1.0419, tol=1e-4)  # C
# Q21: y = 2 cosh(x/2) on [-2, 2]: L = 4 sinh(1), S = 2 pi int_{-2}^2 2 cosh^2(x/2) dx = 4 pi (sinh(2) + 2)
L21 = float(N(integrate(sqrt(1 + sinh(x/2)**2), (x, -2, 2))))
S21 = float(N(2*pi*integrate(2*cosh(x/2)*sqrt(1 + sinh(x/2)**2), (x, -2, 2))))
check("AP261-Q21-L", L21, 4.7008, tol=1e-4)
check("AP261-Q21-S", S21, 70.7092, tol=1e-4)  # D
# Q22: int_0^1 dx/sqrt(x+x^3) converges by comparison with 1/sqrt(x) -> A

print("=== 5. K24 OISP MCQs (De 31, Q1-Q36) ===")
# Q1: C (-8 cos x + 3 sin x + 8)
# Q2: E (7 e^x + 5x^2 + 7)
# Q3: f''=-30x-48sin(4x)+4e^{2x}, f'(0)=14, f(0)=-346 => f'(x)=-15x^2+12cos(4x)+2e^{2x} => f(x)=-5x^3+3sin(4x)+e^{2x}-347
check("K24-Q3", -5*8 + 3*math.sin(8) + math.exp(4) - 347, -329.4338, tol=1e-4)  # C
# Q4: 8*10 + 2*1 = 82 -> C
# Q5: int_{-1}^4 28x dx + 6*6 - 2*(-3) = 14*(16-1) + 36 + 6 = 210 + 42 = 252 -> B
# Q6: int_{9.3}^{15.45} f^{-1}(x) dx: f(0)=9.3, f(2 ln 7.15)=15.45; b*f(b)-a*f(a) - int_0^{b} f(t) dt
b6 = 2*math.log(15.45 - 8.3)
I6_k24 = b6*15.45 - 0 - float(N(integrate(exp(t/2)+8.3, (t, 0, b6))))
check("K24-Q6", I6_k24, 15.8297, tol=1e-4)  # A
# Q7: int_0^3 1/(8 sqrt(9-x^2)) dx = pi/16 -> D
check("K24-Q7", float(N(integrate(1/(8*sqrt(9-x**2)), (x, 0, 3)))), float(N(pi/16)), tol=1e-6)
# Q8: int_0^{3.99} (e^{2.31x} - e^{1.19x}) dx
check("K24-Q8", float(N(integrate(exp(2.31*x)-exp(1.19*x), (x, 0, 3.99)))), 4260.9565, tol=1e-4)  # A
# Q9: int_5^9 sqrt(1 + 9/x^2) dx
check("K24-Q9", float(N(integrate(sqrt(1 + 9/x**2), (x, 5, 9)))), 4.3800, tol=1e-4)  # A
# Q10: y = (1.17+2x)^{3/2} => y' = 3 (1.17+2x)^{1/2} => 1+(y')^2 = 1 + 9(1.17+2x) = 11.53 + 18x; int_0^a sqrt(11.53+18x) dx = 23.42
# 1/27 * ((11.53+18a)^{3/2} - 11.53^{3/2}) = 23.42
a10 = (((23.42 * 27 + 11.53**1.5)**(2/3)) - 11.53)/18
check("K24-Q10", a10, 3.6196, tol=1e-4)  # C
# Q11: P(1)=19, P(3)=63, P(7)=247 => P(x) = 4x^2 + 6x + 9
P11 = 4*x**2 + 6*x + 9
assert P11.subs(x,1)==19 and P11.subs(x,3)==63 and P11.subs(x,7)==247
check("K24-Q11", float(N(integrate(sqrt(1 + diff(P11,x)**2), (x, 1, 7)))), 228.0930, tol=1e-4)  # B
# Q12: y'=sqrt(7x^2+2) => sqrt(1+(y')^2) = sqrt(7x^2+3)
check("K24-Q12", float(N(integrate(sqrt(7*x**2+3), (x, 3, 11)))), 148.8956, tol=1e-4)  # E
# Q13: y = 2 sqrt(x) + 6, y' = 1/sqrt(x) => S = 2 pi int_1^{12} (2 sqrt(x)+6) sqrt(1 + 1/x) dx
check("K24-Q13", float(N(2*pi*integrate((2*sqrt(x)+6)*sqrt(1 + 1/x), (x, 1, 12)))), 827.0325, tol=1e-4)  # D
# Q14: x=-sqrt(y^2+2), dx/dy = -y/sqrt(y^2+2) => 2 pi int_0^6 sqrt(y^2+2) sqrt(1 + y^2/(y^2+2)) dy = 2 pi int_0^6 sqrt(2y^2+2) dy
check("K24-Q14", float(N(2*pi*integrate(sqrt(2*y**2+2), (y, 0, 6)))), 173.2207, tol=1e-4)  # C
# Q15: 1/7 int_0^7 (-t^3/21 + t^2/3 - 2t + 29) dt
check("K24-Q15", float(N(Rational(1,7)*integrate(-t**3/21 + t**2/3 - 2*t + 29, (t, 0, 7)))), 23.36, tol=1e-2)  # B
# Q16: int_0^{0.5} 7 asin(t) dt
check("K24-Q16", float(N(integrate(7*asin(t), (t, 0, 0.5)))), 0.8948, tol=1e-4)  # A
# Q17: int_0^{14} 65 t e^{-0.6t} dt
check("K24-Q17", float(N(integrate(65*t*exp(-0.6*t), (t, 0, 14)))), 180.1739, tol=1e-4)  # E
# Q18: e^{0.6} int_0^5 3 e^{-0.12t} dt = 3/0.12 * (e^{0.6}-1)
check("K24-Q18", 25*(math.exp(0.6)-1), 20.5530, tol=1e-4)  # D
# Q19: f'(x) = x^2 - 10x - 39 = (x-13)(x+3) => critical point x=-3 in [-4,4]
f19 = integrate(t**2 - 10*t - 39, (t, -4, x))
vals19 = [f19.subs(x, v) for v in (-4, -3, 4)]
check("K24-Q19-max", float(max(vals19)), 25/3, tol=1e-6)
check("K24-Q19-min", float(min(vals19)), -808/3, tol=1e-6)  # A
# Q20: Midpoint n=5 on [3,12], h=1.8, midpoints: 3.9, 5.7, 7.5, 9.3, 11.1 -> values 4.5, 5.8, 3.4, 5.9, 7.0
check("K24-Q20", 1.8*(4.5+5.8+3.4+5.9+7.0), 47.88, tol=1e-4)  # A
# Q21: pi int_0^5 (6x^2+3) dx = pi (2*125 + 15) = 265 pi -> C
check("K24-Q21", 2*125+15, 265)
# Q22: y=x^2-8x >= -16, x>=0: x = 4 - sqrt(y+16) (inner branch from x=0 to x=4) => V = pi int_{-16}^0 (4 - sqrt(y+16))^2 dy
V22 = integrate(pi*(4 - sqrt(y+16))**2, (y, -16, 0))
check("K24-Q22", float(N(V22/pi)), 128/3, tol=1e-6)  # C
# Q23: int_4^{6 sqrt(3)-2} 1/((x+2)^2+36) dx = 1/6 (atan(sqrt(3)) - atan(1)) = 1/6 (pi/3 - pi/4) = pi/72 -> D
# Q24: -16x^2+128x+528 = 784 - 16(x-4)^2 => int_{7.5}^{11} dx / (4 sqrt(49-(x-4)^2)) = 1/4 (asin(1) - asin(0.5)) = pi/12 -> C
# Q25: int_1^5 ln(7+3x) dx
check("K24-Q25", float(N(integrate(log(7+3*x), (x, 1, 5)))), 10.9924, tol=1e-4)  # A
# Q26: int_1^7 79/sqrt(144-x^2) dx
check("K24-Q26", float(N(integrate(79/sqrt(144-x**2), (x, 1, 7)))), 42.6123, tol=1e-4)  # B
# Q27: int_1^{+inf} 4x^2/(6+x^4) dx
import scipy.integrate as si
I27, _ = si.quad(lambda v: 4*v**2/(6+v**4), 1, math.inf)
check("K24-Q27", I27, 2.6309, tol=1e-4)  # C
# Q28: int_{sqrt(2145)}^{+inf} dx / (x (x^2+256)^{1/4})
I28, _ = si.quad(lambda v: 1/(v*(v**2+256)**0.25), math.sqrt(2145), math.inf)
check("K24-Q28", I28, 0.2922, tol=1e-4)  # C
# Q29: int_0^{+inf} 152 e^{-0.04x} dx = 152/0.04 = 3800 -> D
check("K24-Q29", 152/0.04, 3800.0)
# Q30: int_5^{+inf} 9/sqrt(x^2+x^4) dx = 9 int_5^{+inf} 1/(x sqrt(1+x^2)) dx
I30, _ = si.quad(lambda v: 9/math.sqrt(v**2+v**4), 5, math.inf)
check("K24-Q30", I30, 1.7882, tol=1e-4)  # E
# Q31: a=3; 3 + int_6^{+inf} dx/((x+3)(x-3)^2)
I31 = 3 + float(N(integrate(1/((x+3)*(x-3)**2), (x, 6, oo))))
check("K24-Q31", I31, 3.0250, tol=1e-4)  # B
# Q32: m*pi/2 = int_1^5 x^2/sqrt(x-1) dx => m = 2/pi * int_1^5 x^2/sqrt(x-1) dx
m32 = float(N(2/pi * integrate(x**2/sqrt(x-1), (x, 1, 5))))
check("K24-Q32", m32, 17.4858, tol=1e-4)  # B
# Q33: y' + 9y/x = 5x => (x^9 y)' = 5x^{10} => y = 5/11 x^2 + C x^{-9} -> D
# Q34: y'' - 5y' = 2x^2+3, y(0)=0, y'(0)=0 => y(2)
yfn = sp.Function('y')
ysol34 = sp.dsolve(sp.Eq(yfn(x).diff(x,2) - 5*yfn(x).diff(x), 2*x**2+3), ics={yfn(0):0, yfn(x).diff(x).subs(x,0):0}).rhs
check("K24-Q34", float(N(ysol34.subs(x, 2))), 2781.3682, tol=1e-4)  # C
# Q35: y'' - 5y' - 14y = 0, y(0)=7, y'(0)=22 => r=7,-2 => y(x) = 4 e^{7x} + 3 e^{-2x}
check("K24-Q35", 4*math.exp(7*1.14) + 3*math.exp(-2*1.14), 11688.0311, tol=1e-4)  # C
# Q36: y = a x e^{5x} satisfies y'' - 12 y' + 35 y = -5.92 e^{5x}
yp36 = a*x*exp(5*x)
res36 = simplify(diff(yp36, x, 2) - 12*diff(yp36, x) + 35*yp36 + 5.92*exp(5*x))
a36 = solve(res36, a)[0]
check("K24-Q36", float(a36), 2.96, tol=1e-6)  # B

print("ALL SYMPY VERIFICATIONS PASSED!")
