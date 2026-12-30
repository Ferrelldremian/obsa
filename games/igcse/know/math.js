// Must know, Additional Maths 0606 (2025 to 2027). (given) means it's in the formula list in the exam. Signs: see bio.js
IG.know("math", String.raw`
# fn
= Words
A {function} gives exactly {one} output for every input
The {domain} is all the inputs, the {range} is all the outputs
A {one-one} function never gives the same output twice; a {many-one} function does
Only a {one-one} function has an inverse
= Composite and inverse
fg(x) means do {g} first, then {f}
gf exists only if the range of {f} fits inside the domain of {g}
f^2(x) means {ff(x)}, not f(x) squared
> Finding an inverse: write y = f(x) > swap x and y > make y the subject > write f^−1(x) =
The graph of f^−1 is the graph of f reflected in {y = x}
The domain of f^−1 is the {range} of f
= Modulus graphs
For y = |f(x)|, reflect the parts below the {x-axis} up
|f(x)| can never be {negative}

# quad
= Completing the square
x^2 + bx = (x + {b/2})^2 − {(b/2)^2}
y = a(x − h)^2 + k has its turning point at {(h, k)}
If a > 0 the turning point is a {minimum}; if a < 0 it's a {maximum}
= The discriminant
The discriminant is {b^2 − 4ac}
Two real roots: b^2 − 4ac {> 0}
Equal roots: b^2 − 4ac {= 0}
No real roots: b^2 − 4ac {< 0}
A line is a {tangent} to a curve when the discriminant is 0; they don't meet when it's {negative}
Real roots (one or two): b^2 − 4ac {≥ 0}
= Inequalities
> Solving a quadratic inequality: get 0 on one side > factorise > find the two roots > sketch the curve > read off the part you want
For (x − 1)(x − 4) < 0 the answer is {1 < x < 4}
For (x − 1)(x − 4) > 0 the answer is {x < 1 or x > 4}

# poly
= The two theorems
Remainder theorem: divide f(x) by (x − a) and the remainder is {f(a)}
Factor theorem: if f(a) = {0}, then {(x − a)} is a factor
For a factor (ax − b), put in x = {b/a}
= Cubics
> Solving a cubic: try small numbers until f(a) = 0 > write the factor (x − a) > divide to get a quadratic > factorise or use the formula > write all the roots
Numbers worth trying are the factors of the {constant} term
If there are two unknowns, make {two} equations and solve them together

# ineq
= Modulus equations
|A| = c gives A = {c} or A = {−c}
|A| = |B| gives A = {B} or A = {−B}, or square both sides
After solving |ax + b| = cx + d always {check} the answers, because some may be false
|x| < a means {−a < x < a}
|x| > a means {x < −a or x > a}
= Substitution
An equation is a hidden quadratic when one power is {double} the other
In e^(2x) − 5e^x + 6 = 0 let u = {e^x}, so e^(2x) = {u^2}
= Cubic graphs
y = (x − a)(x − b)(x − c) crosses the x-axis at {a, b and c}
A cubic with a positive x^3 starts at the bottom {left} and ends at the top {right}
A squared factor means the curve {touches} the x-axis there
For f(x) ≥ 0 read off where the curve is on or {above} the x-axis

# sim
= Simultaneous equations
> One line, one curve: make x or y the subject of the linear one > substitute into the other > solve the quadratic > find the other value for each > write the pairs
Always put the answers together in {pairs}
Two solutions: the line cuts the curve {twice}. One: it's a {tangent}
Substitute back into the {linear} equation, not the curve

# log
= Meaning
y = a^x is the same as x = {log_a y}
log_a a = {1} and log_a 1 = {0}
lg means base {10}, ln means base {e}
ln(e^x) = {x} and e^(ln x) = {x}
You can only take the log of a {positive} number
= Laws
log a + log b = {log ab}
log a − log b = {log (a/b)}
n log a = {log a^n}
Change of base: log_a b = {log_c b} ÷ {log_c a}
log_a b = 1 ÷ {log_b a}
= Solving and graphs
To solve a^x = b take {logs} of both sides: x = {lg b ÷ lg a}
e^x is always {positive}; its graph crosses the y-axis at {(0, 1)}
y = ln x crosses the x-axis at {(1, 0)}; its asymptote is {x = 0}
y = ke^(nx) + a has the asymptote {y = a}
y = e^x and y = ln x are reflections of each other in {y = x}

# line
= Lines
gradient m = {(y_2 − y_1)} ÷ {(x_2 − x_1)}
y − y_1 = {m(x − x_1)}
Parallel lines have {equal} gradients
Perpendicular lines: m_1 × m_2 = {−1}
Midpoint = ({(x_1 + x_2)/2}, {(y_1 + y_2)/2})
Length = √({(x_2 − x_1)^2 + (y_2 − y_1)^2})
A perpendicular bisector goes through the {midpoint} at right angles
= Turning curves into lines
y = Ax^n: plot {lg y} against {lg x}; the gradient is {n} and the intercept is lg A
y = Ab^x: plot {lg y} against {x}; the gradient is {lg b} and the intercept is lg A
To get A from an intercept of lg A, work out {10^c}

# circ
= The circle
(x − a)^2 + (y − b)^2 = r^2 has centre {(a, b)} and radius {r} (given)
From x^2 + y^2 + 2gx + 2fy + c = 0: centre {(−g, −f)}, radius {√(g^2 + f^2 − c)}
To find the centre from the long form, {complete the square} for x and for y
= Lines and circles
Substitute the line into the circle: discriminant > 0 is a {chord}, = 0 a {tangent}, < 0 they {don't meet}
A tangent is {perpendicular} to the radius at the point of contact
Gradient of the tangent = {−1} ÷ gradient of the {radius}
The perpendicular from the centre to a chord {bisects} it
= Two circles
{Subtract} one equation from the other to get the line of the common chord
They touch outside when the distance between centres = {r_1 + r_2}
They touch inside when the distance between centres = {r_1 − r_2}

# circm
= Radians
π radians = {180°}
Degrees to radians: × {π/180}. Radians to degrees: × {180/π}
Arc length s = {rθ} (not given)
Sector area A = {½r^2θ} (not given)
θ has to be in {radians}
= Mixed shapes
Segment area = sector − {triangle} = {½r^2(θ − sin θ)}
Triangle area = {½ab sin C} (given)
Perimeter of a sector = {2r + rθ}
Chord length = {2r sin(θ/2)}
Set your calculator to {radian} mode

# trig
= The other three
sec θ = 1 ÷ {cos θ}
cosec θ = 1 ÷ {sin θ}
cot θ = 1 ÷ {tan θ} = cos θ ÷ {sin θ}
tan θ = {sin θ} ÷ {cos θ}
= Identities
sin^2 θ + cos^2 θ = {1} (given)
sec^2 θ = {1 + tan^2 θ} (given)
cosec^2 θ = {1 + cot^2 θ} (given)
= Exact values
sin 30° = {½}, cos 30° = {√3/2}, tan 30° = {1/√3}
sin 45° = {1/√2}, tan 45° = {1}
sin 60° = {√3/2}, cos 60° = {½}, tan 60° = {√3}
= Which quadrant
> Positive in quadrants 1 to 4: all > sin > tan > cos
! All Students Take Calculus: All, Sin, Tan, Cos
Second sine angle: {180° − θ}. Second cosine angle: {360° − θ}. Tan repeats every {180°}
= Graphs
In y = a sin bx + c the amplitude is {a}, the period is {360° ÷ b} and the midline is y = {c}
The period of y = a tan bx + c is {180° ÷ b}
The highest value of a sin bx + c is {c + a} (a positive)
tan x has asymptotes at {90°} and {270°}
When solving, change the {range} for bx before you find the angles
To prove an identity start with {one side} and work towards the other

# perm
= Which one
Order matters: {permutation}. Order doesn't matter: {combination}
n! = n × (n − 1) × … × {1}, and 0! = {1}
^nP_r = n! ÷ {(n − r)!}
^nC_r = n! ÷ ({r!} × {(n − r)!})
= Tricks
Things that must stay together: treat them as {one} thing, then arrange them inside
Never together = {all} arrangements − arrangements with them {together}
"At least one" = total − {none}
AND means {multiply}, OR means {add}
Numbers with a condition: fill the {restricted} place first
^nC_r = {^nC_(n − r)}

# ser
= Binomial
(a + b)^n has {n + 1} terms
General term of (a + b)^n: ^nC_r × {a^(n − r)} × {b^r}
The term independent of x is the one where the power of x is {0}
The powers in each term add up to {n}
= Arithmetic
An arithmetic progression {adds} the same number d each time
nth term = {a + (n − 1)d} (given)
S_n = {½n(2a + (n − 1)d)} (given)
S_n = ½n(a + {l}), where l is the last term
= Geometric
A geometric progression {multiplies} by the same number r each time
nth term = {ar^(n − 1)} (given)
S_n = a(1 − r^n) ÷ {(1 − r)} (given)
It converges only when {−1 < r < 1}
Sum to infinity = {a} ÷ {(1 − r)} (given)
Three terms in a GP: second ÷ first = {third ÷ second}

# vec
= Vectors
The magnitude of xi + yj is {√(x^2 + y^2)}
A unit vector is the vector ÷ its {magnitude}
AB = {b − a}, where a and b are position vectors
Parallel vectors are {multiples} of each other
Points A, B and C are in a line if AB = {k} × BC and they share a {point}
If pa + qb = ra + sb, then p = {r} and q = {s}
= Moving things
position at time t = {start} + {t} × velocity
Speed is the {magnitude} of the velocity
To get a velocity with speed v in a direction: v × the {unit vector}
Two things collide if they have the same {position} at the same {time}

# calc
= Rules (none are given)
d/dx of x^n = {nx^(n − 1)}
d/dx of sin x = {cos x}
d/dx of cos x = {−sin x}
d/dx of tan x = {sec^2 x}
d/dx of e^x = {e^x}
d/dx of ln x = {1/x}
Chain rule: dy/dx = {dy/du} × {du/dx}
d/dx of e^(ax + b) = {ae^(ax + b)}
d/dx of ln(f(x)) = {f′(x)} ÷ {f(x)}
Product rule: d/dx of uv = {u dv/dx} + {v du/dx}
Quotient rule: d/dx of u/v = ({v du/dx − u dv/dx}) ÷ {v^2}
In calculus with trig, x is in {radians}
= Using it
The gradient of a curve at a point is {dy/dx}
Gradient of the normal = {−1} ÷ gradient of the {tangent}
At a stationary point dy/dx = {0}
d^2y/dx^2 > 0 is a {minimum}, < 0 is a {maximum}
Small changes: δy ≈ {dy/dx} × {δx}
Connected rates: dy/dt = {dy/dx} × {dx/dt}
> A max or min problem: write the thing as a formula > use the condition to get one variable > differentiate > set it equal to 0 > check it's a max or min

# integ
= Rules (none are given)
Integration is the {reverse} of differentiation; don't forget {+ c}
∫ x^n dx = {x^(n + 1)} ÷ {(n + 1)} + c, for n ≠ −1
∫ 1/x dx = {ln x} + c
∫ e^x dx = {e^x} + c
∫ sin x dx = {−cos x} + c
∫ cos x dx = {sin x} + c
∫ sec^2 x dx = {tan x} + c
∫ (ax + b)^n dx = (ax + b)^(n + 1) ÷ {a(n + 1)} + c
∫ 1/(ax + b) dx = {(1/a) ln(ax + b)} + c
∫ e^(ax + b) dx = {(1/a)e^(ax + b)} + c
∫ sin(ax + b) dx = {−(1/a) cos(ax + b)} + c
= Areas
A definite integral is value at the {top} limit − value at the {bottom} limit
Area under a curve = {∫ y dx} between the limits
Area below the x-axis comes out {negative}, so do it separately
Area between two curves = ∫ ({top} − {bottom}) dx
= Kinematics
velocity v = {ds/dt}
acceleration a = {dv/dt}
To go back: v = {∫ a dt} and s = {∫ v dt}
At rest means v = {0}
Total distance: find when v = 0 and add the parts without their {signs}
On a velocity-time graph the gradient is the {acceleration} and the area is the {displacement}
`);
