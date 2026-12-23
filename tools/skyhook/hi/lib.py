"""Small modelling kit for Skyhook: rounded boxes, turned shapes, lofts, extrusions. Everything is metres, y up, people face +z."""
import numpy as np, math
from mathutils import Matrix, Vector, Euler
class Mesh:
    def __init__(s): s.v = []; s.n = []; s.c = []; s.f = []; s.k = 0
    def add(s, v, n, f, col):
        v = np.asarray(v, float); n = np.asarray(n, float); f = np.asarray(f, int)
        s.v.append(v); s.n.append(n / np.maximum(1e-9, np.linalg.norm(n, axis=1))[:, None]); s.f.append(f + s.k); s.c += [col] * len(v); s.k += len(v); return s
    def join(s): return np.concatenate(s.v), np.concatenate(s.n), np.array(s.c), np.concatenate(s.f)
def rot(rx=0, ry=0, rz=0): return np.array(Matrix.Rotation(rx, 3, 'X') @ Matrix.Rotation(ry, 3, 'Y') @ Matrix.Rotation(rz, 3, 'Z'))   # same order as three.js and CFrame.Angles
def place(v, n, p, r): R = rot(*r); return v @ R.T + np.array(p), n @ R.T
def grid(nu, nv, wrap):
    f = []
    for i in range(nv - 1):
        for j in range(nu if wrap else nu - 1):
            a, b = i * nu + j, i * nu + (j + 1) % nu; c, d = a + nu, b + nu; f += [[a, c, b], [b, c, d]]
    return np.array(f)
def rbox(w, h, d, r=None, seg=None):
    seg = seg or (1 if max(w, h, d) < .3 or min(w, h, d) < .06 else 2)
    m = min(w, h, d); r = min(m * .5, m * .24 if r is None else r, .16 if r is None else 9); V, N, F = [], [], []; k = 0; hs = np.array([w, h, d]) / 2
    ang = np.linspace(0, 1, seg + 1); pat = np.concatenate([-1 - (1 - ang[:-1]), [-1], [1], 1 + ang[1:]])   # beyond 1 is the corner
    for ax in range(3):
        for sg in (-1, 1):
            u, w2 = (ax + 1) % 3, (ax + 2) % 3; A, B = np.meshgrid(pat, pat); p = np.zeros((A.size, 3)); e = np.zeros((A.size, 3))
            for q, X in ((u, A.ravel()), (w2, B.ravel())): p[:, q] = np.clip(X, -1, 1) * (hs[q] - r); e[:, q] = np.sign(X) * np.maximum(0, np.abs(X) - 1)
            p[:, ax] = sg * (hs[ax] - r); e[:, u], e[:, w2] = np.tan(e[:, u] * math.pi / 4), np.tan(e[:, w2] * math.pi / 4); e[:, ax] = sg; e /= np.linalg.norm(e, axis=1)[:, None]
            f = grid(len(pat), len(pat), False); f = f[:, ::-1] if sg > 0 else f
            V.append(p + e * r); N.append(e); F.append(f + k); k += len(p)
    v, n, f = np.concatenate(V), np.concatenate(N), np.concatenate(F); return v, n, fix(v, n, f)
def fix(v, n, f):   # every triangle faces the way its normals do
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; g = np.cross(b - a, c - a); ar = np.linalg.norm(g, axis=1); bad = (g * n[f].mean(1)).sum(1) < 0; f = f.copy(); f[bad] = f[bad][:, ::-1]; return f[ar > 1e-10]
def lathe(prof, seg=24, sharp=35):
    m_ = max(p[0] for p in prof); seg = min(seg, 12 if m_ < .06 else 18 if m_ < .12 else 26 if m_ < .6 else 36) if m_ != .5 else seg
    """prof: [(radius, y)...] from bottom to top, on the outside. Corners sharper than `sharp` get their own normals."""
    prof = [np.array(p, float) for p in prof]; T = np.linspace(0, 2 * math.pi, seg, endpoint=False); V, N, F = [], [], []; k = 0; runs = []; cur = [0]
    d = [prof[i + 1] - prof[i] for i in range(len(prof) - 1)]; nr = [np.array([q[1], -q[0]]) / max(1e-9, np.hypot(*q)) for q in d]
    for i in range(1, len(prof) - 1):
        cur.append(i)
        if np.degrees(np.arccos(np.clip(nr[i - 1] @ nr[i], -1, 1))) > sharp: runs.append(cur); cur = [i]
    cur.append(len(prof) - 1); runs.append(cur)
    for r in runs:
        for a in r:
            q = [nr[i] for i in (a - 1, a) if r[0] <= i < r[-1]]; m = np.sum(q, axis=0); m = m / max(1e-9, np.hypot(*m)); V.append(np.c_[prof[a][0] * np.sin(T), np.full(seg, prof[a][1]), prof[a][0] * np.cos(T)]); N.append(np.c_[m[0] * np.sin(T), np.full(seg, m[1]), m[0] * np.cos(T)])
        F.append(grid(seg, len(r), True) + k); k += seg * len(r)
    v, n, f = np.concatenate(V), np.concatenate(N), np.concatenate(F); return v, n, fix(v, n, f)
def cyl(w, h, d, seg=24, bev=None, w2=None):
    seg = min(seg, 8 if w < .05 else 12 if w < .12 else 18 if w < .4 else 26)
    k = min(w, h) ; b = min(.09, k * .16) / max(w, 1e-6) if bev is None else bev / w; by = b * w; t = (w2 if w2 is not None else w) / w * .5
    v, n, f = lathe([(0, -h / 2), (.5 - b, -h / 2), (.5 - b * .3, -h / 2 + by * .3), (.5, -h / 2 + by), (t, h / 2 - by), (t - b * .3, h / 2 - by * .3), (t - b, h / 2), (0, h / 2)], seg, 50); return scale(v, n, f, (w, 1, d))
def scale(v, n, f, s): s = np.array(s, float); return v * s, n / np.maximum(s, 1e-6), f
def ball(w, h, d, seg=None): seg = seg or (6 if max(w, h, d) < .045 else 8 if max(w, h, d) < .09 else 12 if max(w, h, d) < .2 else 16 if max(w, h, d) < .5 else 24); P = np.linspace(-math.pi / 2, math.pi / 2, seg // 2 + 1); return scale(*lathe([(.5 * math.cos(a), .5 * math.sin(a)) for a in P], seg, 180), (w, h, d))
def dome(w, h, d, seg=24): P = np.linspace(0, math.pi / 2, 8); return scale(*lathe([(0, 0)] + [(.5 * math.cos(a), .5 * math.sin(a)) for a in P], seg, 60), (w, h, d))
def cone(w, h, d, seg=24, tip=.08): return scale(*lathe([(0, -h / 2), (.46, -h / 2), (.5, -h / 2 + min(h * .1, .03)), (tip, h / 2 - tip * h * .5), (tip * .5, h / 2 - tip * h * .12), (0, h / 2)], seg, 60), (w, 1, d))
def ring(w, h, d, tube=.2, su=None, sv=8):
    su = su or (12 if w < .15 else 18 if w < .4 else 28)
    V, N = [], []
    for i in range(su + 1):
        a = i / su * 2 * math.pi
        for j in range(sv): b = j / sv * 2 * math.pi; o = np.array([math.cos(a) * math.cos(b), math.sin(a) * math.cos(b), math.sin(b)]); V.append(np.array([math.cos(a) * .4, math.sin(a) * .4, 0]) + o * tube / 2); N.append(o)
    V, N = np.array(V), np.array(N); f = grid(sv, su + 1, True); v, n, f = scale(V, N, f, (w, h, d)); return v, n, fix(v, n, f)
def loft(secs, axis='y', seg=28, cap=True, sharp=False):
    """secs: [(t, width, depth, offset sideways, offset forward, squareness 2=round 5=boxy)...]. axis y: t is height, depth is z. axis z: t is forward, depth is height."""
    T = np.linspace(0, 2 * math.pi, seg, endpoint=False); R = []
    secs = [tuple(s) + (0, 0, 2.4)[len(s) - 3:] if len(s) < 6 else s for s in secs]
    for t, w, d, ox, oy, n in secs:
        c, s = np.cos(T), np.sin(T); x = np.sign(c) * np.abs(c) ** (2 / n) * w / 2 + ox; y = np.sign(s) * np.abs(s) ** (2 / n) * d / 2 + oy; R.append(np.c_[x, np.full(seg, t), y] if axis == 'y' else np.c_[x, y, np.full(seg, t)])
    R = np.array(R); du = np.roll(R, -1, 1) - np.roll(R, 1, 1); dv = np.gradient(R, axis=0) if len(R) > 1 else R * 0; n = np.cross(dv, du); mid = R.mean(1, keepdims=True); s = np.sign(((R - mid) * n).sum(2).sum()); n *= s if s else 1
    V, N, F = [R.reshape(-1, 3)], [n.reshape(-1, 3)], [grid(seg, len(R), True)]; k = len(V[0])
    if cap:
        for e, sg in ((0, -1), (len(R) - 1, 1)):
            nn = np.array([0, sg, 0] if axis == 'y' else [0, 0, sg], float) * (1 if secs[-1][0] > secs[0][0] else -1); V.append(np.vstack([R[e], R[e].mean(0)])); N.append(np.tile(nn, (seg + 1, 1))); F.append(np.array([[j, (j + 1) % seg, seg] for j in range(seg)]) + k); k += seg + 1
    v, n, f = np.concatenate(V), np.concatenate(N), np.concatenate(F); return v, n, fix(v, n, f)
def smooth(secs, m=4):   # more sections in between, on a soft curve
    secs = np.array([tuple(s) + (0, 0, 2.4)[len(s) - 3:] if len(s) < 6 else s for s in secs], float); P = np.vstack([2 * secs[0] - secs[1], secs, 2 * secs[-1] - secs[-2]]); o = []
    for i in range(1, len(P) - 2):
        for j in range(m): t = j / m; o.append(.5 * (2 * P[i] + (P[i + 1] - P[i - 1]) * t + (2 * P[i - 1] - 5 * P[i] + 4 * P[i + 1] - P[i + 2]) * t * t + (3 * P[i] - P[i - 1] - 3 * P[i + 1] + P[i + 2]) * t ** 3))
    o.append(P[-2]); o = np.array(o); o[:, 1:3] = np.maximum(o[:, 1:3], .002); o[:, 5] = np.clip(o[:, 5], 2, 8); return [tuple(q) for q in o]
def extrude(pts, w, bev=.02):
    """A side view (z, y) pushed out sideways by w, with bevelled edges."""
    from mathutils.geometry import tessellate_polygon
    P = np.array(pts, float); ar = .5 * np.sum(P[:, 0] * np.roll(P[:, 1], -1) - np.roll(P[:, 0], -1) * P[:, 1]); P = P if ar > 0 else P[::-1]; e = np.roll(P, -1, 0) - P; en = np.c_[e[:, 1], -e[:, 0]] / np.maximum(1e-9, np.linalg.norm(e, axis=1))[:, None]; b = en + np.roll(en, 1, 0); b = b / np.maximum(.35, (b * en).sum(1))[:, None]
    I = P - b * bev; tri = np.array(tessellate_polygon([[Vector((x, y, 0)) for x, y in I]])); V, N, F = [], [], []; k = 0
    for s in (-1, 1):
        V.append(np.c_[np.full(len(I), s * w / 2), I[:, 1], I[:, 0]]); N.append(np.tile([s, 0, 0], (len(I), 1))); F.append(tri + k); k += len(I)
        for i in range(len(P)):
            j = (i + 1) % len(P); q = np.array([en[i][0] * .7, en[i][1] * .7]); V.append(np.array([[s * w / 2, I[i][1], I[i][0]], [s * w / 2, I[j][1], I[j][0]], [s * (w / 2 - bev), P[i][1], P[i][0]], [s * (w / 2 - bev), P[j][1], P[j][0]]])); N.append(np.tile([s * .7, q[1], q[0]], (4, 1))); F.append(np.array([[0, 1, 2], [1, 3, 2]]) + k); k += 4
    for i in range(len(P)): j = (i + 1) % len(P); V.append(np.array([[-(w / 2 - bev), P[i][1], P[i][0]], [-(w / 2 - bev), P[j][1], P[j][0]], [w / 2 - bev, P[i][1], P[i][0]], [w / 2 - bev, P[j][1], P[j][0]]])); N.append(np.tile([0, en[i][1], en[i][0]], (4, 1))); F.append(np.array([[0, 1, 2], [1, 3, 2]]) + k); k += 4
    v, n, f = np.concatenate(V), np.concatenate(N), np.concatenate(F); return v, n, fix(v, n, f)
def tube(pts, r, seg=10, m=4):
    seg = min(seg, 6 if r < .02 else 8 if r < .05 else 12)   # a pipe through points
    P = [np.array(p, float) for p in pts]; Q = []; X = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]
    for i in range(1, len(X) - 2):
        for j in range(m): t = j / m; Q.append(.5 * (2 * X[i] + (X[i + 1] - X[i - 1]) * t + (2 * X[i - 1] - 5 * X[i] + 4 * X[i + 1] - X[i + 2]) * t * t + (3 * X[i] - X[i - 1] - 3 * X[i + 1] + X[i + 2]) * t ** 3))
    Q.append(P[-1]); Q = np.array(Q); T = np.gradient(Q, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; up = np.array([0, 0, 1.]) if abs(T[0][2]) < .9 else np.array([1., 0, 0]); V, N = [], []
    for q, t in zip(Q, T):
        a = np.cross(up, t); a /= np.linalg.norm(a); up = np.cross(t, a)
        for j in range(seg): g = j / seg * 2 * math.pi; o = a * math.cos(g) + up * math.sin(g); V.append(q + o * r); N.append(o)
    v, n = np.array(V), np.array(N); f = grid(seg, len(Q), True); k = len(v); caps = [(0, -T[0]), (len(Q) - 1, T[-1])]
    for e, t in caps: v = np.vstack([v, v[e * seg:(e + 1) * seg], Q[e]]); n = np.vstack([n, np.tile(t, (seg + 1, 1))]); f = np.vstack([f, np.array([[j, (j + 1) % seg, seg] for j in range(seg)]) + k]); k = len(v)
    return v, n, fix(v, n, f)
def old(m, q):   # one shape in models.js, drawn the better way
    t, x, y, z, w, h, d, c = q[:8]; r = (list(q[8:11]) + [0, 0, 0])[:3]
    s = {'b': rbox, 'c': cyl, 's': ball, 'h': dome, 'k': cone, 't': ring}[t](w, h, d); v, n, f = s; v, n = place(v, n, (x, y, z), r); m.add(v, n, fix(v, n, f), c)
class Kit(Mesh):   # handy names: k.box(colour, at, size, turn)
    def _(s, sh, c, at=(0, 0, 0), r=(0, 0, 0), mir=False):
        v, n, f = sh; v, n = place(v, n, at, r); s.add(v, n, fix(v, n, f), c)
        if mir: s.add(v * [-1, 1, 1], n * [-1, 1, 1], fix(v * [-1, 1, 1], n * [-1, 1, 1], f), c)
        return s
    def box(s, c, at, sz, r=(0, 0, 0), bev=None, mir=False): return s._(rbox(*sz, bev), c, at, r, mir)
    def cyl(s, c, at, sz, r=(0, 0, 0), w2=None, mir=False, seg=24): return s._(cyl(sz[0], sz[1], sz[2] if len(sz) > 2 else sz[0], seg, None, w2), c, at, r, mir)
    def ball(s, c, at, sz, r=(0, 0, 0), mir=False): return s._(ball(*sz), c, at, r, mir)
    def dome(s, c, at, sz, r=(0, 0, 0), mir=False): return s._(dome(*sz), c, at, r, mir)
    def cone(s, c, at, sz, r=(0, 0, 0), mir=False): return s._(cone(*sz), c, at, r, mir)
    def ring(s, c, at, sz, r=(0, 0, 0), tube=.2, mir=False): return s._(ring(*sz, tube), c, at, r, mir)
    def loft(s, c, secs, at=(0, 0, 0), r=(0, 0, 0), axis='y', seg=28, soft=4, mir=False): return s._(loft(smooth(secs, soft) if soft else secs, axis, seg), c, at, r, mir)
    def cut(s, c, pts, w, at=(0, 0, 0), r=(0, 0, 0), bev=.02, mir=False): return s._(extrude(pts, w, bev), c, at, r, mir)
    def turn(s, c, prof, at=(0, 0, 0), r=(0, 0, 0), seg=24, mir=False): return s._(lathe(prof, seg), c, at, r, mir)
    def pipe(s, c, pts, rad, mir=False, seg=10): return s._(tube(pts, rad, seg), c, mir=mir)
    def bolts(s, c, pts, sz=.05, n=(0, 0, 1), mir=False):
        for p in pts: s.ball(c, p, (sz, sz, sz), mir=mir)
        return s
