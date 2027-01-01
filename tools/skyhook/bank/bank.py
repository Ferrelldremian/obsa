"""The flying bank as real models: body, cabin, vault, torn holes, Dot's plane, the jets and the rifle. Metres, y up, forward is -z, the same places as jack() in games/skyhook/core.js.
Each group is a Kit whose colours are names of materials (see MATS in bake.py)."""
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + "/../hi")
from lib import *
F, HZ, DZ, T0, T1 = -4.9, -20, -60, -46, -34
R = np.random.default_rng(7); G = {}
def kit(n): return G.setdefault(n, Kit())
def sheet(P, flip=False):   # a grid of points [i][j][3] as a smooth surface
    P = np.array(P, float); a, b = P.shape[:2]; du = np.gradient(P, axis=0) if a > 1 else P * 0; dv = np.gradient(P, axis=1); n = np.cross(du, dv); n *= -1 if flip else 1; v = P.reshape(-1, 3); n = n.reshape(-1, 3); n = n / np.maximum(1e-9, np.linalg.norm(n, axis=1))[:, None]; return v, n, fix(v, n, grid(b, a, False))
def zs(a, b, st): n = max(1, round(abs(b - a) / st)); return np.linspace(a, b, n + 1)
# ---------- the body ----------
OUT = [(0, 0), (1.3, 0), (2.6, 0), (3.8, -.01), (4.7, -.06), (5.2, -.34), (5.62, -.95), (5.9, -1.7), (6.03, -2.6), (6.05, -3.5), (5.95, -4.4), (5.65, -5.3), (5.1, -6.1), (4.3, -6.8), (3.2, -7.3), (1.7, -7.62), (0, -7.72)]
def skin(y, x): return "red" if -5.6 < y < -4.3 else "grey" if y <= -5.6 else "hull"
def body(k, z0, z1, sides=(1, -1), kf=lambda z: (1, 0), st=2., rng=(0, 16)):
    Z = zs(z0, z1, st)
    for s in sides:
        i = rng[0]
        while i < rng[1]:   # strips of one paint
            m = skin((OUT[i][1] + OUT[i + 1][1]) / 2, 0); j = i
            while j < rng[1] and skin((OUT[j][1] + OUT[j + 1][1]) / 2, 0) == m: j += 1
            P = []
            for z in Z:
                q, dy = kf(z); P.append([(s * OUT[a][0] * q, OUT[a][1] * q + dy, z) for a in range(i, j + 1)])
            v, n, f = sheet(P); c = np.array([0, -3.6, 0]); w = v - c; w[:, 2] = 0; n = np.where((n * w).sum(1)[:, None] < 0, -n, n); k.add(v, n, fix(v, n, f), m); i = j
    return k
def tailk(z): u = (z - 26) / 21; return max(.06, 1 - .93 * u ** 1.55), 3.3 * u ** 1.6
def nosek(z): u = min(1, (-84 - z) / 13.5); return max(.02, math.sqrt(max(0, 1 - u ** 2.1))), -3.1 * u ** 2.1
def oval(w, h, n=28, p=3.2): T = np.linspace(0, 2 * math.pi, n, endpoint=False); c, s = np.cos(T), np.sin(T); return np.c_[np.sign(c) * np.abs(c) ** (2 / p) * w / 2, np.sign(s) * np.abs(s) ** (2 / p) * h / 2]
WIN = [15.0 - 1.65 * i for i in range(45)]   # a window every 1.65 m
def outwin(k, s, z):   # a dark oval with a bright rim on the outside
    o = oval(.5, .7); x = s * 6.065; v = np.array([(x + s * .012, -2.95, z)] + [(x + s * .012, -2.95 + b, z + a) for a, b in o]); n = np.tile([s, 0, 0], (len(v), 1)); k.add(v, n, fix(v, n, np.array([[0, 1 + i, 1 + (i + 1) % 28] for i in range(28)])), "glass")
    pts = [(x, -2.95 + b * 1.06, z + a * 1.06) for a, b in o]; P = [[np.array(p) + np.array([s * h, 0, 0]) + np.array([0, p[1] + 2.95, p[2] - z]) * g for p in pts + pts[:1]] for h, g in ((.0, .13), (.03, .08), (.035, .0), (.012, -.05))]; v, n, f = sheet(P); n = np.where(n[:, :1] * s < -.05, -n, n); k.add(v, n, fix(v, n, f), "steel")
B, S, L = kit("main"), kit("side"), kit("lid")
for (a, b) in ((T1, HZ - 2), (HZ + 2, 26)): body(B, a, b)
body(B, HZ - 2, HZ + 2, rng=(5, 16)); body(B, T0, T1, (1,)); body(B, T0, T1, (-1,), rng=(0, 5)); body(B, T0, T1, (-1,), rng=(11, 16)); body(S, T0, T1, (-1,), rng=(5, 11)); body(B, -84, T0)
for s in (1, -1):   # the roof on both sides of the loose plate
    P = [[(s * x, y, z) for x, y in ((2, 0), (3.1, 0), (4.1, -.02), (4.7, -.06), (5.2, -.34))] for z in zs(HZ - 2, HZ + 2, 1)]; v, n, f = sheet(P); n = np.where(n[:, 1:2] < 0, -n, n); B.add(v, n, fix(v, n, f), "hull")
body(B, 26, 47, kf=tailk, st=1.2); body(B, -97.5, -84, kf=nosek, st=.9)
for z in WIN + [-62, -63.65]:
    for s in (1, -1):
        if DZ + 1 < z: outwin(S if s < 0 and T0 < z < T1 else B, s, z)
# panel lines: thin raised seams round the body
for z in range(22, -84, -6):
    for s in (1, -1):
        if s < 0 and T0 - .5 < z < T1 + .5: continue
        P = [[(s * x + s * .012 * (i < 15), y + (.012 if i < 5 else 0), z + d) for i, (x, y) in enumerate(OUT[4:])] for d in (-.05, .05)]; v, n, f = sheet(P); w = v - [0, -3.6, 0]; w[:, 2] = 0; n = np.where((n * w).sum(1)[:, None] < 0, -n, n); B.add(v, n, fix(v, n, f), "seam")
# nose glass
for s in (1, -1):
    for a, b, c, d in ((.12, 1.25, -88.9, -91.5), (1.4, 2.5, -88.3, -90.9), (2.66, 3.35, -87.5, -89.9)):
        P = []
        for t in np.linspace(0, 1, 7):
            z = c + (d - c) * t; q, dy = nosek(z); P.append([(s * (a + (b - a) * u) * (1 - .12 * t), None, z) for u in np.linspace(0, 1, 6)]); r = []
            for x, _, z in P[-1]: X = np.array([o[0] * q for o in OUT]); Y = np.array([o[1] * q + dy for o in OUT]); r.append((x, float(np.interp(abs(x), X[:10], Y[:10])) + .035, z))
            P[-1] = r
        v, n, f = sheet(P); n = np.where(n[:, 1:2] < 0, -n, n); B.add(v, n, fix(v, n, f), "glass")
def wing(k, root, tip, c0, c1, t0, t1, m="hull", n=9, flip=False):   # an aerofoil between two places. c: length, t: thickness
    A = [(0, 0), (.02, .32), (.08, .6), (.2, .86), (.34, 1), (.55, .84), (.8, .4), (1, .03), (.8, -.16), (.5, -.38), (.25, -.5), (.06, -.36), (0, 0)]; P = []
    for u in np.linspace(0, 1, n):
        o = np.array(root) * (1 - u) + np.array(tip) * u; c = c0 + (c1 - c0) * u; t = t0 + (t1 - t0) * u; P.append([(o[0] + (0 if not flip else b * t), o[1] + (b * t if not flip else 0), o[2] + a * c) for a, b in A])
    v, nn, f = sheet(P); ce = np.array(P).mean(1); cc = np.repeat(ce, len(A), 0); w = v - cc; w[:, 2] *= .02; nn = np.where((nn * w).sum(1)[:, None] < 0, -nn, nn); k.add(v, nn, fix(v, nn, f), m); tipp = np.array(P[-1]); k._(ball(t1 * .9 if not flip else t1, t1, c1, 16), m, tuple(tipp.mean(0))); return P
for s in (1, -1):
    wing(B, (s * 4.6, -5.9, -32), (s * 44, -3.5, -9), 15.5, 3.6, 1.7, .32, n=14); wing(B, (s * 44, -3.5, -8.6), (s * 46.2, -.3, -5.6), 3.2, 1.5, .3, .14, "red", n=5)
    for i in range(5): u0 = .16 + i * .15; x = lambda u: s * (4.6 + 39.4 * u); zz = lambda u, e: -32 + 23 * u + (15.5 - 11.9 * u) * e; yy = lambda u: -5.9 + 2.4 * u; B.pipe("seam", [(x(u0), yy(u0) + .62 * (1 - u0), zz(u0, .66)), (x(u0 + .14), yy(u0 + .14) + .62 * (.86 - u0), zz(u0 + .14, .66))], .03)
    B._(ball(.22, .22, .5), "lampred" if s < 0 else "lampgreen", (s * 44.2, -3.45, -9.1))
    for x, z, y in ((15, -33.5, -8.1), (27.5, -25.5, -7.3)):
        B.turn("hull", [(1.42, 0), (1.58, .1), (1.66, .5), (1.62, 1.8), (1.42, 3.6), (1.1, 4.7), (.98, 4.9)], (s * x, y, z), (math.pi / 2, 0, 0), 36); B.turn("steel", [(1.3, .55), (1.3, .2), (1.36, .02), (1.47, -.04), (1.59, .08)], (s * x, y, z), (math.pi / 2, 0, 0), 36); B.turn("dark", [(1.3, .56), (.0, .9)][::-1], (s * x, y, z), (math.pi / 2, 0, 0), 36)
        for i in range(22): a = i / 22 * 6.283; B.box("steel", (s * x + math.sin(a) * .78, y + math.cos(a) * .78, z + .62), (.16, 1.02, .03), (0, .7, -a), .01)
        B.turn("grey", [(0, -.35), (.2, -.2), (.34, .1), (.36, .5)][::-1], (s * x, y, z + .4), (math.pi / 2, 0, 0), 24); B.turn("burnt", [(.95, 4.6), (.74, 5.3), (.5, 5.7)], (s * x, y, z), (math.pi / 2, 0, 0), 30); B.turn("jetglow", [(.02, 5.0), (.7, 5.02)][::-1], (s * x, y, z), (math.pi / 2, 0, 0), 24)
        wing(B, (s * x, y + 1.4, z + .8), (s * x, y + 2.7, z + 3.3), 4.6, 5, .3, .3, "hull", 4, True)
    wing(B, (s * 1.3, 2.3, 35.5), (s * 13.5, 3.4, 42.5), 6.2, 2.6, .7, .2, n=7)
P = wing(B, (0, 1.2, 31), (0, 13.6, 41.5), 10.5, 4.4, .55, .2, "red", 9, True); B.turn("red", [(0, 0), (.3, .5), (.36, 1.6), (.2, 3)], (0, .1, 26.5), (1.3, 0, 0), 20); B._(ball(.16, .3, .16), "lampred", (0, 13.9, 44))
B.box("grey", (0, -7.5, -28), (6.4, 1.3, 17), bev=.6)
# ---------- things on the roof ----------
for z in [q for q in np.arange(23, -82, -2.05) if abs(q - HZ) > 2.9]: B.box("grip", (0, .012, float(z)), (1.9, .03, 1.86), bev=.012)
for s in (1, -1):
    for z0, z1 in ((HZ + 2.4, 25), (-83, HZ - 2.4)): B.box("red", (s * 4.28, .005, (z0 + z1) / 2), (.13, .02, z1 - z0), bev=.005)
def unit(x, z, w, h, d, kind):   # the boxes you hide behind: cooling units, a hatch, a radio
    B.box("grey", (x, h * .5, z), (w, h, d), bev=.09); B.box("steel", (x, .06, z), (w + .16, .12, d + .16), bev=.03)
    for s in (1, -1):
        for i in range(7): B.box("dark", (x, .3 + i * (h - .5) / 6.5, z + s * (d / 2 + .004)), (w * .74, .07, .03), (s * .5, 0, 0), .01)
        B.box("yellow", (x + s * (w / 2 - .03), h * .5, z), (.1, h + .03, d + .03), bev=.03)
        for a in (1, -1):
            for b in (.1, h - .1): B.ball("steel", (x + s * (w / 2 - .25), b, z + a * (d / 2 + .01)), (.06, .06, .04))
    if kind == 0: B.cyl("dark", (x, h + .03, z), (min(w, d) * .72, .07)); B.ring("steel", (x, h + .07, z), (min(w, d) * .95, min(w, d) * .95, .4), (math.pi / 2, 0, 0), .1); [B.box("steel", (x, h + .1, z), (min(w, d) * .74, .025, .05), (0, a, 0), .008) for a in (0, .785, 1.571, 2.356)]
    else: B.turn("hull", [(.5, 0), (.5, .12), (.36, .4), (0, .52)][::1], (x, h, z), (0, 0, 0), 24); B.pipe("dark", [(x + .8, h, z), (x + .8, h + 1.1, z)], .018)
unit(-2.6, 2, 2.6, 1.5, 1.6, 0); unit(2.7, -5, 2.6, 1.5, 1.8, 1); unit(-2.4, -12, 2.4, 1.4, 1.6, 0); unit(2.8, -28, 2.6, 1.6, 2, 1)
for z in (8, -32, -52, -70): B.cyl("steel", (-3.9, .08, z), (.34, .16)); B.pipe("dark", [(-3.9, .1, z), (-3.9, 2.1, z)], .045); B._(ball(.26, .34, .26), "lampamber", (-3.9, 2.28, z)); B.ring("steel", (-3.9, 2.14, z), (.34, .34, .3), (1.571, 0, 0), .12)
B.cyl("steel", (0, .08, 21), (.6, .16)); B.cyl("stripe", (0, .9, 21), (.22, 1.7)); B.ring("yellow", (0, 1.8, 21), (.7, .7, .5), (0, 0, 0), .18)
# the loose plate
L.box("grey", (0, -.02, HZ), (3.94, .1, 3.94), bev=.03)
for a in range(4):
    c, s = math.cos(a * math.pi / 2), math.sin(a * math.pi / 2); L.box("stripe", (c * 1.8, .05, HZ + s * 1.8), (.28, .03, 3.9) if a % 2 == 0 else (3.3, .03, .28), bev=.01)
    for i in range(9): q = -1.6 + i * .4; L.ball("steel", ((c * 1.8 + (q if a % 2 else 0)), .07, HZ + s * 1.8 + (0 if a % 2 else q)), (.07, .05, .07))
L.box("grey", (0, .05, HZ), (1.3, .06, 1.3), bev=.03); L.ring("steel", (0, .1, HZ), (.5, .5, .5), (math.pi / 2, 0, 0), .14); L.box("stripe", (0, -.78, HZ), (3.96, .04, 3.96), bev=.01); L.box("liner", (0, -.8, HZ), (3.9, .03, 3.9), bev=.01)
# ---------- the cabin ----------
WALL = [(4.385, -4.9), (4.385, -4.78), (4.40, -4.38), (4.41, -3.9), (4.41, -3.5), (4.40, -3.1), (4.385, -2.7), (4.35, -2.38), (4.29, -2.14), (4.2, -2.0)]
def wallx(y): return float(np.interp(y, [p[1] for p in WALL], [p[0] for p in WALL]))
def bay(k, s, z, w=1.65, win=True):   # one piece of wall with a window in it
    y0, y1, cy = -4.4, -2.0, -2.95; hw = w / 2
    if not win:
        P = [[(s * wallx(y), y, zz) for zz in (z - hw, z, z + hw)] for y in np.linspace(y0, y1, 7)]; v, n, f = sheet(P); n = np.where(n[:, :1] * s > 0, -n, n); k.add(v, n, fix(v, n, f), "wall")
    else:
        m = 40; T = np.linspace(0, 2 * math.pi, m, endpoint=False) + .0001; out = []
        for t in T: c, q = math.cos(t), math.sin(t); r = min(hw / max(1e-6, abs(c)), ((y1 - cy) if q > 0 else (cy - y0)) / max(1e-6, abs(q))); out.append((c * r, q * r))
        co = [(a, b) for a in (-hw, hw) for b in (y0 - cy, y1 - cy)]
        for a, b in co: i = int(np.argmin([math.hypot(a - p[0], b - p[1]) for p in out])); out[i] = (a, b)
        out = np.array(out); i0 = oval(.60, .80, m); i1 = oval(.50, .70, m); i2 = oval(.46, .66, m); V = lambda q, dx: [(s * (wallx(cy + b) + dx), cy + b, z + a) for a, b in q]
        P = [V(out, 0), V(out * .66 + i0 * .34, 0), V(out * .36 + i0 * .64, 0), V(out * .14 + i0 * .86, 0), V(i0, 0)]; P = [p + p[:1] for p in P]; v, n, f = sheet(P); n = np.where(n[:, :1] * s > 0, -n, n); k.add(v, n, fix(v, n, f), "wall")
        P = [p + p[:1] for p in (V(i0, 0), V(i0 * .5 + i1 * .5, -.018), V(i1, .0), V(i2, .09), V(i2 * .97, .15))]; v, n, f = sheet(P); c = np.array([0, cy, z]); w2 = c - v; w2[:, 0] = -s * .25; n = np.where((n * w2).sum(1)[:, None] < 0, -n, n); k.add(v, n, fix(v, n, f), "trim")
        g = np.array([(s * (wallx(cy) + .14), cy, z)] + V(i2, .14)); n = np.tile([-s, 0, 0], (m + 1, 1)); k.add(g, n, fix(g, n, np.array([[0, 1 + i, 1 + (i + 1) % m] for i in range(m)])), "pane"); k.box("trim", (s * (wallx(cy) + .07), cy + .25, z), (.02, .17, .44), bev=.008)
    k.box("seam", (s * 4.405, -3.2, z + hw), (.012, 2.4, .02), bev=.004)
def rail(k, s, z0, z1, pts, m, flip=None):   # a shape pulled along the cabin
    P = [[(s * x, y, z) for x, y in pts] for z in zs(z0, z1, 1.1)]; v, n, f = sheet(P); w = np.array([0, -3, 0]) - v; w[:, 2] = 0; n = np.where((n * w).sum(1)[:, None] < 0, -n, n); k.add(v, n, fix(v, n, f), m)
def cabin(k, s, z0, z1):   # z0 < z1
    for z in WIN:
        if z0 - .01 < z - .825 and z + .825 < z1 + .01: bay(k, s, z, win=abs(z - HZ) > 3.2)
    lo = min([z - .825 for z in WIN if z0 - .01 < z - .825 and z + .825 < z1 + .01]); hi = max([z + .825 for z in WIN if z0 - .01 < z - .825 and z + .825 < z1 + .01])
    for a, b in ((z0, lo), (hi, z1)):
        if b - a > .02: bay(k, s, (a + b) / 2, b - a, False)
    rail(k, s, z0, z1, [(4.385, -4.9), (4.36, -4.87), (4.36, -4.76), (4.375, -4.74)], "steel"); rail(k, s, z0, z1, [(4.375, -4.74), (4.37, -4.42), (4.33, -4.40), (4.33, -4.36), (4.40, -4.345)], "wood")
    rail(k, s, z0, z1, [(4.2, -2.0), (4.12, -1.95), (3.96, -1.93)], "trim"); rail(k, s, z0, z1, [(3.96, -1.935), (3.72, -1.925)], "striplight"); rail(k, s, z0, z1, [(3.72, -1.93), (3.2, -1.90), (3.05, -1.86), (2.97, -1.78)], "liner")
    Z = zs(z0, z1, 1.65)
    for a, b in zip(Z[:-1], Z[1:]):   # the lockers: one door after another, with a gap and a handle
        P = [[(s * x, y, z) for x, y in ((2.965, -1.77), (2.90, -1.6), (2.89, -1.42), (2.93, -1.24), (3.03, -1.1), (3.14, -1.03))] for z in (a + .012, a + .05, (a + b) / 2, b - .05, b - .012)]; v, n, f = sheet(P); n = np.where(n[:, :1] * s > 0, -n, n); k.add(v, n, fix(v, n, f), "liner"); k.box("seam", (s * 3.06, -1.4, b), (.1, .76, .03), bev=.01); k.box("steel", (s * 2.90, -1.68, (a + b) / 2), (.03, .05, .24), (0, 0, s * .3), .012)
        k.box("dark", (s * 3.45, -1.925, (a + b) / 2), (.3, .02, .46), bev=.008); [k._(cyl(.075, .02, .075, 12), "bulb", (s * (3.45 + e), -1.936, (a + b) / 2 + g)) for e, g in ((-.07, -.13), (-.07, .13))]; k.box("sign", (s * 3.5, -1.94, (a + b) / 2), (.1, .012, .14), bev=.003)
    rail(k, s, z0, z1, [(3.14, -1.03), (3.24, -.97), (3.3, -.93)], "trim"); rail(k, s, z0, z1, [(3.3, -.93), (3.16, -.84), (2.98, -.8)], "striplight")
for s in (1, -1):
    if s > 0: cabin(B, s, DZ + .3, 16)
    else: cabin(B, s, DZ + .3, T0); cabin(S, s, T0, T1); cabin(B, s, T1, 16)
def ceiling(z0, z1):
    P = [[(x, -.8 + .05 * (1 - (x / 2.98) ** 2), z) for x in np.linspace(-2.98, 2.98, 15)] for z in zs(z0, z1, .55)]; v, n, f = sheet(P); n = np.where(n[:, 1:2] > 0, -n, n); B.add(v, n, fix(v, n, f), "ceiling")
ceiling(DZ + .3, HZ - 2); ceiling(HZ + 2, 16)
for s in (1, -1): P = [[(s * x, -.8 + .05 * (1 - (x / 2.98) ** 2), z) for x in (2, 2.5, 2.98)] for z in zs(HZ - 2, HZ + 2, .5)]; v, n, f = sheet(P); n = np.where(n[:, 1:2] > 0, -n, n); B.add(v, n, fix(v, n, f), "ceiling")
for i in range(18):   # light panels, and between them vents, speakers and smoke alarms
    z = 13.6 - i * 4.4
    if z < DZ + 1.2: break
    if abs(z - HZ) > 3.1:
        B.box("trim", (0, -.772, z), (2.0, .05, 1.1), bev=.02); B.box("lightpanel", (0, -.797, z), (1.84, .02, .94), bev=.006)
        for q in (-.47, 0, .47): B.box("trim", (q, -.806, z), (.02, .014, .94), bev=.004)
    y = z - 2.2
    if y > DZ + 1 and abs(y - HZ) > 2.9:
        for s in (1, -1):
            B.box("trim", (s * 1.25, -.79, y), (1.0, .03, .5), (0, 0, -s * .012), .012); [B.box("dark", (s * 1.25, -.806, y - .17 + j * .068), (.86, .012, .034), bev=.003) for j in range(6)]; B.cyl("trim", (s * .32, -.77, y), (.3, .05)); B.cyl("dark", (s * .32, -.797, y), (.2, .012))
        B.box("seam", (0, -.757, y + .55), (5.8, .012, .025), bev=.004); B.box("seam", (0, -.757, y - .55), (5.8, .012, .025), bev=.004)
def floor(z0, z1, m0, m1, w=1.0):
    for a, b, m in ((-4.385, -w, m0), (-w, w, m1), (w, 4.385, m0)):
        P = [[(x, F, z) for x in zs(a, b, .5)] for z in zs(z0, z1, .55)]; v, n, f = sheet(P); n = np.where(n[:, 1:2] < 0, -n, n); B.add(v, n, fix(v, n, f), m)
floor(DZ + .3, 16, "carpet", "runner"); floor(-78, DZ - .3, "plate", "plate")
for s in (1, -1):
    B.box("steel", (s * 1.02, F + .006, (DZ + 16) / 2), (.05, .02, 16 - DZ - .6), bev=.006)
    for i in range(70): B.box("path", (s * 1.12, F + .008, 15.4 - i * 1.07), (.05, .02, .34), bev=.006)
# seats: one wide row for each side, used again and again
SL = [z for z in [12 - 3.3 * i for i in range(21)] if abs(z - HZ) >= 3 and z >= DZ + 5]
def seat(k, x, z, s):
    for a in (-1, 1):
        k.cut("shell", [(-.34, .05), (.5, .05), (.6, .9), (.62, 1.24), (.5, 1.3), (.3, 1.24), (.1, .82), (-.3, .7)], .07, (x + a * .6, F, z), bev=.025); k.box("leather", (x + a * .5, F + .62, z - .02), (.15, .13, .72), bev=.05); k.box("wood", (x + a * .5, F + .695, z - .08), (.13, .03, .5), bev=.014)
    k.box("shell", (x, F + .68, z + .55), (1.2, 1.22, .09), (.06, 0, 0), .045); k.box("steel", (x, F + .08, z), (.8, .12, .6), bev=.03); k.box("shell", (x, F + .24, z - .02), (1.06, .24, .82), bev=.07)
    for j in range(3): k.box("leather", (x, F + .45, z - .27 + j * .245), (.86, .2, .25), bev=.075)
    for j in range(5): k.box("leather", (x, F + .6 + j * .135, z + .33 + j * .018), (.84, .145, .2), (.14, 0, 0), .065)
    for a in (-1, 1): k.box("leather", (x + a * .39, F + .84, z + .31), (.14, .66, .26), (.14, 0, 0), .06)
    k.box("linen", (x, F + 1.24, z + .38), (.6, .26, .19), (.1, 0, 0), .085); k.box("dark", (x, F + .98, z + .607), (.6, .36, .03), (.06, 0, 0), .014); k.box("screen", (x, F + .98, z + .625), (.54, .30, .008), (.06, 0, 0), .003); k.box("wood", (x, F + .68, z + .62), (.72, .04, .05), (.06, 0, 0), .012); k.box("steel", (x + .05, F + .56, z - .1), (.13, .03, .07), bev=.01); k.box("dark", (x, F + .555, z - .1), (.84, .012, .045), bev=.004); k.box("redcloth", (x, F + .5, z + .625), (.5, .17, .02), (.06, 0, 0), .01)
for s, n in ((1, "rowR"), (-1, "rowL")): [seat(kit(n), s * q, 0, s) for q in (2.29, 3.58)]
# where the loose plate is, kitchens stand on both sides
for s in (1, -1):
    x = s * 4.0; B.box("liner", (x, F + 1.45, HZ), (.78, 2.9, 4.5), bev=.04); B.box("steel", (s * 3.56, F + 1.06, HZ), (.16, .05, 4.4), bev=.02)
    for i in range(6):
        z = HZ - 1.84 + i * .735
        for y, h in ((F + .56, .86), (F + 1.62, .62), (F + 2.34, .62)): B.box("galley", (s * 3.6, y, z), (.05, h, .69), bev=.02); B.box("steel", (s * 3.565, y + h / 2 - .1, z), (.03, .05, .2), bev=.012); B.box("redcloth" if (i + int(y)) % 5 == 0 else "dark", (s * 3.573, y - h / 2 + .1, z + .22), (.01, .07, .1), bev=.003)
    for e in (1, -1):
        B.box("liner", (s * 3.0, F + 1.65, HZ + e * 2.55), (2.8, 3.3, .12), bev=.03); B.box("trim", (s * 1.62, F + 1.65, HZ + e * 2.55), (.08, 3.3, .2), bev=.03); B.box("wood", (s * 3.0, F + .5, HZ + e * 2.62), (2.66, .9, .03), bev=.01)
for z in (HZ + 3.0, HZ - 3.0, DZ + 1.2, 14.6): B.box("dark", (0, -1.0, z), (.98, .36, .12), bev=.04); [B.box("exit", (0, -1.0, z + e * .064), (.88, .27, .01), bev=.004) for e in (1, -1)]; [B.pipe("steel", [(e * .36, -.84, z), (e * .36, -.77, z)], .014) for e in (1, -1)]
# the back wall, with a door
B.box("wall", (0, F + 2.1, 16.05), (8.9, 4.2, .12), bev=.02); B.box("trim", (0, F + 1.25, 15.97), (1.5, 2.5, .08), bev=.04); B.box("galley", (0, F + 1.22, 15.93), (1.22, 2.3, .06), bev=.05); B.box("steel", (.44, F + 1.15, 15.87), (.07, .3, .06), bev=.02); [B.box("wood", (s * 2.6, F + .8, 15.96), (3, 1.5, .05), bev=.02) for s in (1, -1)]; B.ring("gold", (0, F + 2.95, 15.95), (.9, .9, .5), (0, 0, 0), .16)
# ---------- the vault ----------
for s in (1, -1):
    B.box("vault", (s * 2.98, F + 2.06, DZ), (3.1, 4.12, .6), bev=.04)
    for i in range(3): B.box("vault", (s * 2.95, F + .7 + i * 1.3, DZ + .33), (2.7, 1.16, .1), bev=.04); [B.ball("steel", (s * 2.95 + a * 1.22, F + .7 + i * 1.3 + b * .47, DZ + .39), (.08, .08, .05)) for a in (-1, -.33, .33, 1) for b in (-1, 1)]
    B.box("stripe", (s * 1.45, F + 1.5, DZ), (.2, 3.0, .84), bev=.03); B.box("lampredbox", (s * 1.95, F + 3.0, DZ + .42), (.3, .18, .1), bev=.03)
B.box("vault", (0, F + 3.6, DZ), (3.0, 1.1, .6), bev=.04); B.box("stripe", (0, F + 3.1, DZ), (3.1, .2, .84), bev=.03); B.box("dark", (0, F + 3.62, DZ + .33), (2.3, .5, .06), bev=.03); B.box("vaultsign", (0, F + 3.62, DZ + .365), (2.2, .42, .01), bev=.003)
V = kit("vd"); V.box("vault", (0, F + 1.5, DZ), (2.68, 2.98, .42), bev=.06); V.turn("steel", [(1.2, 0), (1.2, .1), (1.12, .16), (.95, .18), (.9, .12), (0, .12)][::1], (0, F + 1.55, DZ + .2), (math.pi / 2, 0, 0), 40)
for i in range(12): a = i / 12 * 6.283; V.cyl("gold", (math.cos(a) * 1.05, F + 1.55 + math.sin(a) * 1.05, DZ + .38), (.13, .1), (math.pi / 2, 0, 0))
V.ring("gold", (0, F + 1.55, DZ + .56), (1.1, 1.1, .6), (0, 0, 0), .1); [V.pipe("gold", [(math.cos(a) * -.44, F + 1.55 - math.sin(a) * .44, DZ + .56), (math.cos(a) * .44, F + 1.55 + math.sin(a) * .44, DZ + .56)], .035) for a in (0, 1.047, 2.094)]; V.cyl("steel", (0, F + 1.55, DZ + .48), (.26, .28), (math.pi / 2, 0, 0)); [V.box("steel", (-1.2, F + y, DZ + .24), (.24, .36, .12), bev=.04) for y in (.7, 2.4)]; V.box("dark", (.92, F + .62, DZ + .24), (.34, .44, .08), bev=.03); V.box("keypad", (.92, F + .62, DZ + .285), (.28, .38, .008), bev=.003)
for s in (1, -1):   # steel walls with ribs
    P = [[(s * 4.38, y, z) for y in np.linspace(F, -.8, 9)] for z in zs(-78, DZ - .3, .8)]; v, n, f = sheet(P); n = np.where(n[:, :1] * s > 0, -n, n); B.add(v, n, fix(v, n, f), "vault")
    for i in range(7): z = -62.1 - i * 2.55; B.box("vault", (s * 4.28, F + 2.05, z), (.2, 4.1, .22), bev=.04); B.box("vault", (s * 2.2, -.9, z), (4.3, .2, .22), bev=.04)
    for i in range(6):
        for h in (1.2, 2.5): B.box("steel", (s * 4.33, F + h, -63.4 - i * 2.55), (.06, 1.1, 2.2), bev=.03)
P = [[(x, -.82, z) for x in np.linspace(-4.38, 4.38, 9)] for z in zs(-78, DZ - .3, .8)]; v, n, f = sheet(P); n = np.where(n[:, 1:2] > 0, -n, n); B.add(v, n, fix(v, n, f), "vault")
P = [[(x, y, -78.08) for x in np.linspace(-4.38, 4.38, 9)] for y in np.linspace(F, -.8, 7)]; v, n, f = sheet(P); n = np.where(n[:, 2:3] < 0, -n, n); B.add(v, n, fix(v, n, f), "vault")
def ingot(x, y, z, r=0, q=.0): a, b, h = .2, .5, .105; v, n, f = rbox(a * 2, h, b * 2, .02, 1); v = v * np.c_[1 - .22 * (v[:, 1] / h + .5), np.ones(len(v)), 1 - .09 * (v[:, 1] / h + .5)]; return v, n, f
IN = ingot(0, 0, 0)
for s in (1, -1):
    for i in range(5):
        z = -63.4 - i * 3.1; lay = 5 + (i * 3 + (s > 0)) % 5; B.box("wood", (s * 3.5, F + .19, z), (1.5, .05, 2.3), bev=.015); [B.box("wood", (s * 3.5, F + .09, z + q), (1.5, .14, .16), bev=.02) for q in (-.95, 0, .95)]
        for y in range(lay):
            for c in range(3):
                for d in range(2):
                    if y == lay - 1 and (c * 2 + d + i) % 3 == 0: continue
                    B._(IN, "gold", (s * (3.06 + c * .44), F + .27 + y * .108, z - .52 + d * 1.04), (0, float(R.normal(0, .02)), 0))
    for z in np.arange(-62.2, -77.5, -.34): B.pipe("steel", [(s * 2.52, F, z), (s * 2.52, -.84, z)], .016, seg=6) if int(round((z + 62.2) / .34)) % 9 not in (0,) else None
    for h in (.9, 2.0, 3.1): B.box("steel", (s * 2.52, F + h, -69.8), (.06, .05, 15.4), bev=.015)
for z in (-64.4, -69.6, -74.8): B.box("dark", (0, -.86, z), (1.4, .08, .5), bev=.03); B.box("lightpanel", (0, -.905, z), (1.24, .02, .36), bev=.006)
for s in (1, -1): rail(B, s, -77.9, DZ - .5, [(4.3, -1.02), (3.95, -.94)], "striplight"); rail(B, s, -77.9, DZ - .5, [(4.36, -1.12), (4.3, -1.02)], "steel")
for i in range(26): B._(IN, "gold", (float(R.uniform(-2, 2)), F + .055, float(R.uniform(-77, -73))), (0, float(R.uniform(0, 3)), 0))
# ---------- burnt and torn metal ----------
def petal(k, a, b, d, ln, curl, m="burnt", nu=6, nv=6, seed=0, back="liner"):   # torn plate: from the edge a-b, out along d, bending over by curl (radians) towards up
    r = np.random.default_rng(seed); a, b, d = np.array(a, float), np.array(b, float), np.array(d, float); d /= np.linalg.norm(d); e = b - a; w = np.linalg.norm(e); e /= w; up = np.cross(e, d); P = []; prof = .55 + .45 * np.interp(np.linspace(0, 1, nu + 1), np.linspace(0, 1, 5), r.random(5)); tw = r.normal(0, .25); dj = r.normal(0, .03, (nv + 1, nu + 1, 3))
    for j in range(nv + 1):
        t = j / nv; row = []
        for i in range(nu + 1):
            u = i / nu; l = ln * prof[i] * t; an = curl * t * (1 + tw * (u - .5)); q = a + e * w * (.5 + (u - .5) * (1 - .32 * t * t)) + d * l * math.cos(an * .6) + up * l * math.sin(an * .75) + dj[j, i] * t * 1.3; row.append(q)
        P.append(row)
    v, n, f = sheet(P); k.add(v, n, f, m); k.add(v - n * .025, -n, f[:, ::-1], back)
def wires(k, a, n, ln, seed, sp=.5):
    r = np.random.default_rng(seed)
    for i in range(n): p = np.array(a) + r.normal(0, sp, 3) * [1, .1, 1]; q = p + [r.normal(0, .2), -ln * r.uniform(.5, 1), r.normal(0, .2)]; k.pipe(["dark", "redcloth", "yellow"][i % 3], [p, (p + q) / 2 + r.normal(0, .12, 3), q, q + r.normal(0, .1, 3)], .013, seg=6)
H = kit("hole")
for a in range(4):
    c, s = round(math.cos(a * math.pi / 2)), round(math.sin(a * math.pi / 2)); o = np.array([c * 2.02, 0, HZ + s * 2.02]); e = np.array([-s, 0, c], float)
    for i in range(6): u0 = -2.05 + i * .68; up = i % 2 == 0; petal(H, o + e * u0 + [0, -.01, 0], o + e * (u0 + .74) + [0, -.01, 0], (-c * .35, 1 if up else -.9, -s * .35), R.uniform(.5, 1.05), (-1 if up else 1) * R.uniform(.5, 1.5), seed=a * 10 + i, back="burnt")
    for i in range(5): u0 = -2.05 + i * .82; petal(H, o + e * u0 + [0, -.74, 0], o + e * (u0 + .86) + [0, -.74, 0], (-c * .25, -1, -s * .25), R.uniform(.35, .8), -R.uniform(.2, 1.1), m="burntliner", seed=a * 10 + 50 + i)
    H.box("burnt", tuple(o + [c * .03, -.4, s * .03]), (.08, .7, 4.1) if c else (4.1, .7, .08), bev=.02); [H.box("grey", tuple(o + e * q + [-c * .02, -.4, -s * .02]), (.12, .68, .1) if c else (.1, .68, .12), bev=.02) for q in (-1.5, -.5, .5, 1.5)]
wires(H, (1.5, -.7, HZ - 1.7), 7, 1.4, 1, .25); wires(H, (-1.6, -.7, HZ + 1.5), 7, 1.7, 2, .25); wires(H, (-1.5, -.7, HZ - 1.6), 4, 1., 5, .3)
for i in range(16): H.box("burnt", (float(R.uniform(-2.4, 2.4)), F + .03, HZ + float(R.uniform(-2, 2))), (float(R.uniform(.1, .5)), .03, float(R.uniform(.1, .4))), (0, float(R.uniform(0, 3)), float(R.normal(0, .1))), .01)
T = kit("torn"); ins = lambda y: (float(np.interp(y, [-4.9, -4.4, -3.4, -2.6, -1.7, -.95, -.34], [5.8, 5.95, 6.05, 6.03, 5.9, 5.62, 5.2])))
for i in range(12):   # above and below
    z = T0 + .1 + i; petal(T, (-5.2, -.34, z), (-5.2, -.34, z + 1.05), (-.75, -.7, 0), R.uniform(.5, 1.5), R.uniform(-1.3, .2), seed=100 + i, back="burntliner"); petal(T, (-4.4, -.86, z), (-4.4, -.86, z + 1.05), (-.3, -1, 0), R.uniform(.4, 1.3), R.uniform(-.2, 1.2), m="burntliner", seed=130 + i, back="burntliner"); petal(T, (-5.75, -5.0, z + 1.05), (-5.75, -5.0, z), (-.6, .55, 0), R.uniform(.3, .9), R.uniform(-1.4, -.3), seed=160 + i, back="burnt"); petal(T, (-4.3, F, z + 1.05), (-4.3, F, z), (-1, .1, 0), R.uniform(.5, 1.2), R.uniform(.3, 1.3), m="burntliner", seed=190 + i, back="burnt")
for e, z in ((1, T0), (-1, T1)):   # both ends
    for i in range(7): y = -4.9 + i * .62; x = ins(y); petal(T, (-x, y, z), (-x + .05, y + .68, z), (-.35, 0, e), R.uniform(.5, 1.6), e * R.uniform(.3, 1.3), seed=220 + i + (z > -40) * 20, back="burnt"); petal(T, (-4.4, y, z), (-4.4, y + .66, z), (.25, 0, e), R.uniform(.3, 1.1), -e * R.uniform(.2, 1.2), m="burntliner", seed=260 + i + (z > -40) * 20, back="burntliner")
    T.box("burnt", (-5.15, -2.8, z), (1.5, 4.1, .1), bev=.02); [T.box("grey", (-5.15, -4.6 + q * .6, z + e * .08), (1.4, .07, .06), bev=.015) for q in range(7)]
for z in (-43, -40, -37):   # bent ribs still standing across the hole
    cut = R.uniform(-3.6, -2.4); T.pipe("grey", [(-5.25, -.5, z), (-5.75, -1.2, z + .05), (-5.95, cut, z + .2), (-6.3, cut - .35, z + .35)], .055); T.pipe("burnt", [(-5.9, -4.9, z), (-6.0, -4.3, z - .05), (-6.3, -3.9, z - .2)], .055)
T.box("plate", (-5.0, -5.02, -40), (1.5, .14, 12), bev=.03)
for z, sd in ((-44.5, 11), (-41.5, 12), (-38.4, 13), (-35.4, 14)): wires(T, (-4.5, -.9, z), 6, 1.9, sd, .4)
for i in range(18): T.box("burnt", (float(R.uniform(-4.2, -1)), F + .03, float(R.uniform(T0, T1))), (float(R.uniform(.1, .6)), .03, float(R.uniform(.1, .5))), (0, float(R.uniform(0, 3)), float(R.normal(0, .1))), .01)
# ---------- Dot's plane ----------
D = kit("sp"); X, Y = 15, 8; secs = [(61.5, 2.2, 1.2, 0, -.9, 2.6), (58, 4.6, 2.8, 0, -1.25, 3.2), (52, 6.3, 4.4, 0, -2.18, 4.6), (44, 6.5, 4.7, 0, -2.34, 5), (39, 6.3, 4.6, 0, -2.3, 4.4), (35.5, 5.4, 4.0, 0, -2.35, 3.4), (32.5, 3.9, 2.9, 0, -2.5, 2.7), (30.6, 1.8, 1.3, 0, -2.7, 2.2)]
D.loft("peach", secs, (X, Y, 0), axis="z", seg=44, soft=5); D.box("teal", (X, Y - 2.6, 47), (6.62, .5, 20), bev=.2); [D.box("grip", (X, Y + .015, z), (1.6, .03, 1.8), bev=.01) for z in np.arange(38.6, 57, 2)]
for s in (1, -1):
    wing(D, (X + s * 2.8, Y - .9, 45), (X + s * 8.6, Y - .45, 46), 5.4, 3.6, .55, .25, "peach", 6); D.box("teal", (X + s * 8.6, Y - .3, 47.8), (.35, .7, 3.6), bev=.15); D.turn("teal", [(0, -.5), (.3, -.35), (.52, 0), (.6, .5), (.58, 1.8), (.3, 3), (.05, 3.3)], (X + s * 5.2, Y - .75, 43.6), (math.pi / 2, 0, 0), 26); D.cyl("prop", (X + s * 5.2, Y - .75, 43.3), (3.0, .012), (math.pi / 2, 0, 0)); wing(D, (X + s * 1.7, Y - .5, 56.8), (X + s * 3.0, Y + 3.6, 59.2), 3.4, 1.8, .22, .12, "teal", 6, True)
    D.cut("glass", [(33.4, -1.6), (36.2, -.72), (37.6, -.72), (37.4, -1.7), (34.2, -2.1)], .06, (X + s * 2.9, Y - .1, 0), (0, 0, 0), .02)
D.cut("glass", [(32.4, -1.75), (34.6, -.62), (35.0, -.52), (34.4, -1.2), (32.6, -2.0)], 3.3, (X, Y, 0), bev=.05); D.cyl("steel", (X, Y + .06, 42), (.5, .12)); D.cyl("stripe", (X, Y + .75, 42), (.2, 1.4)); D.ring("yellow", (X, Y + 1.5, 42), (.7, .7, .5), (0, 0, 0), .18)
# ---------- a jet: nose at -z here ----------
J = kit("jet"); J.loft("navy", [(-8.6, .05, .05, 0, -.1, 2), (-7.4, .55, .5, 0, -.08, 2), (-5.6, 1.05, 1.0, 0, 0, 2.2), (-3, 1.35, 1.35, 0, .05, 2.4), (-.5, 2.3, 1.3, 0, 0, 3), (3, 2.7, 1.15, 0, 0, 3.4), (5.2, 2.3, .95, 0, 0, 3.2)], axis="z", seg=32, soft=4); J.loft("glass", [(-6.0, .1, .1, 0, .46, 2), (-5.2, .62, .5, 0, .52, 2), (-4.2, .78, .8, 0, .58, 2), (-2.9, .68, .66, 0, .62, 2), (-1.7, .2, .2, 0, .62, 2)], axis="z", seg=20, soft=4); J.loft("navy", [(-2.2, .5, .5, 0, .5, 2), (-.5, .9, .7, 0, .52, 2.4), (3, .7, .5, 0, .5, 2.4), (5, .2, .2, 0, .4, 2)], axis="z", seg=20, soft=3)
for s in (1, -1):
    wing(J, (s * 1.0, 0, -1.4), (s * 5.6, -.05, 2.6), 5.6, 1.5, .22, .07, "navy", 7); wing(J, (s * 1.1, -.05, 3.4), (s * 3.1, -.05, 5.4), 2.6, 1.2, .14, .06, "navy", 4); wing(J, (s * 1.0, .3, 2.4), (s * 1.75, 2.7, 4.6), 2.9, 1.3, .14, .07, "navy", 5, True); wing(J, (s * 1.62, 2.28, 4.2), (s * 1.77, 2.72, 4.62), 1.66, 1.28, .11, .09, "red", 3, True); J.box("red", (s * 4.1, .03, 3.2), (.9, .05, .5), (0, s * .5, 0), .015)
    J.box("dark", (s * .98, -.12, -2.5), (.62, .78, .1), (0, s * .18, 0), .1); J.box("navy", (s * 1.0, -.15, -1.0), (.8, .96, 3.1), bev=.2); J.turn("burnt", [(.62, 0), (.64, .5), (.5, 1.35)], (s * .66, 0, 4.9), (math.pi / 2, 0, 0), 26); J.turn("jetglow", [(0, .5), (.5, .52)][::-1], (s * .66, 0, 4.9), (math.pi / 2, 0, 0), 20)
    for q in (2.6, 3.8): J.turn("hull", [(0, -1.3), (.07, -1.05), (.09, -.6), (.09, 1.3), (.06, 1.4)], (s * q, -.32, 1.5 + (q - 2.6) * .8), (math.pi / 2, 0, 0), 12); J.box("dark", (s * q, -.16, 1.6 + (q - 2.6) * .8), (.06, .22, .9), bev=.02); [J.box("red", (s * q, -.32, 2.6 + (q - 2.6) * .8), (.34, .02, .28), (0, 0, g), .006) for g in (.78, -.78)]
# ---------- your rifle and your hands. Pointing at -z, the grip is the middle ----------
W = kit("gun"); W.cut("gunmetal", [(.14, .0), (.15, .075), (-.18, .082), (-.2, .05), (-.2, .01), (-.1, -.01), (.05, -.012)], .046, bev=.007); W.cut("gunmetal", [(.1, -.01), (.1, -.045), (-.02, -.05), (-.11, -.04), (-.12, .0)], .042, bev=.006); W.cut("polymer", [(.035, -.045), (.085, -.045), (.118, -.165), (.07, -.178), (.045, -.12)], .034, bev=.01); W.box("gunmetal", (0, -.072, -.0), (.014, .006, .075), bev=.002); W.cut("gunmetal", [(-.035, -.045), (-.03, -.075), (-.024, -.045)], .008, bev=.002)
W.cut("polymer", [(-.05, -.045), (-.105, -.045), (-.135, -.235), (-.085, -.25), (-.06, -.15)], .026, bev=.006); [W.box("polymer", (0, -.08 - i * .03, -.083 - i * .007), (.03, .012, .052), (-.2, 0, 0), .003) for i in range(6)]; W.cut("yellow", [(-.118, -.2), (-.134, -.24), (-.086, -.253), (-.076, -.212)], .0275, bev=.004)
W.box("polymer", (0, .042, -.335), (.05, .058, .29), bev=.013)
for i in range(6): [W.box("dark", (s * .0252, .045, -.225 - i * .044), (.004, .018, .027), bev=.0015) for s in (1, -1)]
for i in range(26): W.box("gunmetal", (0, .088, .12 - i * .0235), (.021, .011, .012), bev=.0025)
W.turn("gunmetal", [(.010, 0), (.010, .13), (.0155, .135), (.0165, .15), (.0165, .2), (.0135, .207), (.006, .208)], (0, .043, -.47), (-math.pi / 2, 0, 0), 20); [W.box("dark", (s * .0155, .043, -.64 - i * .017), (.006, .016, .007), bev=.002) for s in (1, -1) for i in range(3)]; W.box("gunmetal", (0, .068, -.5), (.02, .03, .03), bev=.005)
W.turn("gunmetal", [(.0165, 0), (.0165, .17)], (0, .045, .14), (math.pi / 2, 0, 0), 16); W.cut("polymer", [(.2, .068), (.34, .072), (.345, -.058), (.325, -.062), (.29, .012), (.2, .022)], .034, bev=.008); W.box("rubber", (0, .006, .349), (.037, .142, .016), bev=.006)
W.box("gunmetal", (0, .105, -.04), (.036, .022, .07), bev=.005); W.turn("gunmetal", [(.0235, 0), (.0255, .006), (.0255, .06), (.0215, .066), (.0195, .06), (.0195, .004)], (0, .139, -.008), (-math.pi / 2, 0, 0), 26); W.turn("lens", [(0, 0), (.0195, .002)][::-1], (0, .139, -.066), (-math.pi / 2, 0, 0), 22); W.turn("gunmetal", [(.007, 0), (.007, .012), (0, .012)], (0, .164, -.036), (0, 0, 0), 12)
W.box("gunmetal", (.0245, .052, .05), (.006, .02, .06), bev=.002); W.box("steel", (.0245, .05, -.02), (.004, .024, .062), bev=.002); W.ball("steel", (.026, .02, .03), (.012, .012, .012)); W.box("polymer", (.033, .045, -.38), (.02, .024, .075), bev=.006); W.turn("lamptip", [(0, 0), (.009, 0)][::-1], (.033, .045, -.4185), (-math.pi / 2, 0, 0), 12)
def hand(k, at, r, s=1):   # a gloved fist round something, and the sleeve behind it
    M = Kit(); M.box("glove", (0, 0, .0), (.088, .05, .096), bev=.022); [M.pipe("glove", [(-s * .034, -.012, -.036 + i * .0245), (-s * .05, -.036, -.038 + i * .0245), (-s * .026, -.062, -.036 + i * .0235), (s * .012, -.06, -.034 + i * .0235)], .0118, seg=9) for i in range(4)]; M.pipe("glove", [(s * .034, .0, -.01), (s * .052, -.024, -.036), (s * .026, -.05, -.06)], .0135, seg=9); [M.box("polymer", (-s * .036, .012, -.036 + i * .0245), (.022, .016, .018), bev=.005) for i in range(4)]; M.box("polymer", (0, .027, .012), (.056, .008, .05), bev=.003)
    M.turn("glove", [(.038, 0), (.043, .03), (.044, .05)], (0, 0, .04), (math.pi / 2, 0, 0), 20); M.turn("yellow", [(.0445, 0), (.0475, .004), (.0475, .02), (.0445, .024)], (0, 0, .078), (math.pi / 2, 0, 0), 20); M.turn("jacket", [(.044, 0), (.054, .02), (.062, .12), (.066, .26), (.075, .5)], (0, 0, .1), (math.pi / 2, 0, 0), 24); [M.ring("jacket", (0, 0, .13 + i * .055), (.14 + i * .008, .135 + i * .008, .09), (0, .05 * (-1) ** i, 0), .16) for i in range(6)]
    for v, n, c, f in parts(M): v, n = place(v, n, at, r); k.add(v, n, fix(v, n, f), c)
def parts(m):
    off = 0
    o = 0
    for v, n, f in zip(m.v, m.n, m.f): yield v, n, m.c[o], f - o; o += len(v)
hand(W, (.0, -.1, .075), (.5, .0, 0), 1)
# the grapple launcher in your left hand, and its claw
Q = kit("grap"); Q.cut("gunmetal", [(.1, -.02), (.11, .05), (-.16, .055), (-.18, .03), (-.17, -.005), (-.02, -.03)], .056, bev=.01); Q.box("yellow", (0, .057, -.03), (.03, .012, .2), bev=.004); Q.cut("polymer", [(.03, -.03), (.085, -.03), (.115, -.15), (.062, -.165), (.04, -.11)], .036, bev=.01); Q.cut("gunmetal", [(-.02, -.03), (-.045, -.06), (-.035, -.1), (.02, -.115), (.022, -.108), (-.026, -.094), (-.034, -.062), (-.01, -.035)], .01, bev=.003)
for s in (1, -1): Q.turn("gunmetal", [(.0, 0), (.05, .002), (.052, .008), (.052, .012), (.0, .014)][::1], (s * .03, .012, .03), (0, 0, -s * math.pi / 2), 28); Q.turn("yellow", [(.034, .0), (.034, .01), (.028, .016)], (s * .042, .012, .03), (0, 0, -s * math.pi / 2), 24); Q.turn("steel", [(.012, 0), (.012, .02), (0, .021)], (s * .042, .012, .03), (0, 0, -s * math.pi / 2), 12); [Q.ball("steel", (s * .053, .012 + math.sin(a) * .042, .03 + math.cos(a) * .042), (.008, .008, .008)) for a in np.arange(0, 6.2, 1.047)]
for i in range(6): Q.ring("steel", (0, .012, .03), (.19 - i * .0, .19, .05), (0, math.pi / 2, 0), .05) if i == 0 else None
Q.turn("gunmetal", [(.026, 0), (.026, .1), (.032, .105), (.034, .12), (.034, .15), (.028, .155), (.02, .155)], (0, .022, -.17), (-math.pi / 2, 0, 0), 24); [Q.box("stripe", (0, .022, -.215 - i * .03), (.056, .056, .008), bev=.003) for i in range(2)]; Q.pipe("dark", [(.03, .03, .08), (.05, .0, .12), (.03, -.07, .12)], .006, seg=8); hand(Q, (.0, -.088, .072), (.5, 0, 0), -1)
C = kit("claw"); C.turn("steel", [(.012, 0), (.014, .02), (.02, .028), (.02, .06), (.013, .07), (0, .072)], (0, 0, 0), (-math.pi / 2, 0, 0), 18); C.ring("yellow", (0, 0, -.045), (.05, .05, .07), (0, 0, 0), .16)
for i in range(3): a = i * 2.094 + math.pi / 2; d = np.array([math.cos(a), math.sin(a), 0]); C.pipe("steel", [tuple(d * .014 + [0, 0, -.06]), tuple(d * .05 + [0, 0, -.1]), tuple(d * .078 + [0, 0, -.085]), tuple(d * .09 + [0, 0, -.045]), tuple(d * .084 + [0, 0, -.022])], .0075, seg=9); C.ball("steel", tuple(d * .05 + [0, 0, -.1]), (.02, .02, .02))
