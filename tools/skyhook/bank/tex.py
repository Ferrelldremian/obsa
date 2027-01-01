"""The surfaces of the flying bank, drawn with numbers: 16 pictures of 512x512 that repeat. bank_c.webp: colour, bank_n.webp: bumps (red, green) and roughness (blue).   python3 tex.py"""
import numpy as np, os; from PIL import Image
from scipy.ndimage import gaussian_filter as gf
H = os.path.dirname(os.path.abspath(__file__)) + "/../../../games/skyhook/"; N = 512; r = np.random.default_rng(3); Y, X = np.mgrid[0:N, 0:N] / N
blur = lambda a, s: gf(a, s, mode="wrap"); noise = lambda s, k=1: (lambda a: (a - a.mean()) / a.std())(blur(r.standard_normal((N, N)), s)) * k
def fbm(o=(64, 32, 16, 8, 4, 2)): a = sum(noise(s) * s ** .5 for s in o); return (a - a.mean()) / a.std()
def scratches(n, l=(20, 160), ang=None, w=1):
    a = np.zeros((N, N))
    for _ in range(n):
        L = int(r.uniform(*l)); t = r.uniform(0, 6.28) if ang is None else r.normal(ang, .06); x, y = r.uniform(0, N, 2); q = np.arange(L); a[(y + q * np.sin(t)).astype(int) % N, (x + q * np.cos(t)).astype(int) % N] += r.uniform(.3, 1)
    return blur(a, .5) * w
line = lambda d, w: np.clip(1 - np.abs(d) / w, 0, 1); wrapd = lambda a, p: np.abs((a * p + .5) % 1 - .5) / p
C, B = [], []
def add(col, h, rough, k=1.0): C.append(np.clip(col if np.ndim(col) == 3 else np.dstack([col] * 3), 0, 1)); gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; B.append(np.clip(np.dstack([.5 - gx * .5, .5 - gy * .5, rough]), 0, 1))
F = fbm(); D = np.clip(fbm((40, 20, 10)) * .5 + .5, 0, 1)
# 0 plain
add(.93 + .03 * F, noise(1.2) * .1, .5 + .05 * F)
# 1 painted plates with seams and rivets
g = np.minimum(wrapd(X, 2), wrapd(Y, 3)); seam = line(g, .0035); px, py = (X * 2) % 1, (Y * 3) % 1; riv = np.zeros((N, N))
for ex in (.03, .97): d = np.hypot((px - ex) / 2, ((Y * 3 * 9) % 1 - .5) / 27); riv = np.maximum(riv, np.clip(1 - d / .0055, 0, 1))
for ey in (.045, .955): d = np.hypot(((X * 2 * 13) % 1 - .5) / 26, (py - ey) / 3); riv = np.maximum(riv, np.clip(1 - d / .0055, 0, 1))
tone = np.array([[.0, .035, -.02], [-.03, .02, .01]])[(X * 2).astype(int) % 2, (Y * 3).astype(int) % 3]; streak = blur(np.clip(r.standard_normal((N, N)) - 2.2, 0, 1), (26, 1.2)); streak /= streak.max()
add(.95 + tone + .025 * F - .5 * seam - .16 * streak - .12 * np.clip(blur(riv, 3) - .03, 0, 1), -seam * 1.6 + np.sqrt(riv) * .9 + noise(20) * .1, .42 + .12 * D + .3 * seam + .25 * streak - .1 * riv, 1.4)
# 2 brushed metal
br = blur(r.standard_normal((N, N)), (.6, 22)); br /= br.std(); add(.9 + .05 * br + .03 * F, br * .12, .5 + .12 * br + .1 * D)
# 3 carpet: navy with a small gold and blue pattern
def weave(k): return (np.sin(X * 6.283 * k) * np.sin(Y * 6.283 * k)) * .5 + .5
tuft = np.clip(weave(64) + noise(.8) * .25, 0, 1.3); u, v2 = (X * 4) % 1 - .5, (Y * 4 + .5 * ((X * 4).astype(int) % 2)) % 1 - .5; dia = np.abs(u) + np.abs(v2); m1 = line(dia - .42, .05); m2 = (dia < .13) * 1.; m3 = line(dia - .25, .035); col = np.dstack([.055 + 0 * X, .085 + 0 * X, .17 + 0 * X])
for m, c in ((m1, (.11, .17, .32)), (m3, (.08, .13, .25)), (m2, (.62, .44, .17))): col = col * (1 - m[..., None]) + np.array(c) * m[..., None]
add(col * (.62 + .55 * tuft[..., None]) * (1 + .1 * F[..., None]), tuft * .9, .95 + 0 * X, 1.2)
# 4 runner: deep red with a border pattern
u, v2 = (X * 3) % 1 - .5, (Y * 3) % 1 - .5; d = np.hypot(u, v2); m1 = line(d - .36, .05); m2 = line(np.abs(u) + np.abs(v2) - .2, .05); col = np.dstack([.42 + 0 * X, .045 + 0 * X, .065 + 0 * X])
for m, c in ((m1, (.58, .1, .1)), (m2, (.72, .46, .2))): col = col * (1 - m[..., None] * .8) + np.array(c) * m[..., None] * .8
add(col * (.62 + .55 * tuft[..., None]) * (1 + .1 * F[..., None]), tuft * .9, .95 + 0 * X, 1.2)
# 5 leather: little cells
pts = r.uniform(0, 1, (1500, 2)); from scipy.spatial import cKDTree; P = np.concatenate([pts + [a, b] for a in (-1, 0, 1) for b in (-1, 0, 1)]); d, _ = cKDTree(P).query(np.c_[X.ravel(), Y.ravel()], k=2); cell = np.clip((d[:, 1] - d[:, 0]) * 70, 0, 1).reshape(N, N); cell = blur(cell, .8); add(.86 + .12 * cell + .04 * F, cell * .8 + F * .1, .62 - .18 * cell + .06 * D, 1.2)
# 6 cloth
w1 = np.sin(X * 6.283 * 48) ; w2 = np.sin(Y * 6.283 * 48); wv = np.where(((X * 48).astype(int) + (Y * 48).astype(int)) % 2 == 0, np.abs(w1), np.abs(w2)); add(.72 + .26 * wv + .04 * F + .04 * noise(1), wv * .8, .9 + 0 * X, 1)
# 7 wood
gr = np.sin((Y * 9 + .35 * blur(r.standard_normal((N, N)), (10, 70)) / .03 * .02 + fbm((90, 40)) * .16) * 6.283); fi = blur(r.standard_normal((N, N)), (.7, 30)); fi /= fi.std(); add(np.dstack([.82 + .14 * gr + .06 * fi, .78 + .17 * gr + .07 * fi, .74 + .2 * gr + .07 * fi]), fi * .06, .45 + .05 * fi)
# 8 ceiling: panels with tiny holes
hol = np.zeros((N, N)); d = np.hypot((X * 24) % 1 - .5, (Y * 24) % 1 - .5); hol = np.clip(1.6 - d * 7, 0, 1); rim = np.minimum(np.minimum(X, 1 - X), np.minimum(Y, 1 - Y)); hol *= rim > .07; sm = line(rim, .006); add(.96 - .5 * hol * .7 - .35 * sm + .015 * F, -hol * .9 - sm * 1.5, .6 + .2 * hol)
# 9 wall lining: fine grain
fg = noise(1.1); add(.95 + .018 * fg + .02 * F, fg * .22, .55 + .05 * D)
# 10 vault steel: brushed, scratched, rivets
sc = scratches(260); add(.84 + .05 * br + .06 * F + .22 * np.clip(sc, 0, 1) - .1 * D, br * .1 - sc * .5, .52 + .1 * br - .18 * np.clip(sc, 0, 1) + .14 * D)
# 11 burnt: black soot, bare bright scratches, rust
so = np.clip(fbm((50, 25, 12, 6)) * .55 + .45, 0, 1); ru = np.clip(fbm((30, 12, 5, 2)) * .6 - .1, 0, 1); col = np.dstack([.9 - .78 * so, .86 - .76 * so, .82 - .74 * so]); col = col * (1 - ru[..., None] * .6) + np.array([.55, .26, .1]) * ru[..., None] * .6 * (1 - so[..., None] * .7); sc = scratches(160); add(col + .3 * np.clip(sc, 0, 1)[..., None], fbm((8, 4, 2)) * .35 - sc * .5 + blur(ru, 1) * .6, .6 + .35 * so, 1.3)
# 12 anti-slip plate: raised lozenges
a, b = (X * 8) % 1 - .5, (Y * 8) % 1 - .5; od = ((X * 8).astype(int) + (Y * 8).astype(int)) % 2 == 0; p = np.where(od, a + b, a - b) / 1.414; q = np.where(od, a - b, a + b) / 1.414; loz = blur(np.clip((1 - np.hypot(p / .1, q / .36)) * 3, 0, 1), .8); add(.72 + .24 * loz + .06 * F + .1 * np.clip(scratches(120), 0, 1), loz * 1.4, .72 - .28 * loz + .1 * D, 1.3)
# 13 hazard stripes, worn
s = ((X + Y) * 2) % 1; st = np.clip((np.abs(s - .5) - .25) * 90 + .5, 0, 1); wear = np.clip(fbm((20, 8, 3, 1.5)) * 1.4 - 1.5, 0, 1); col = np.array([.93, .66, .07]) * st[..., None] + np.array([.045, .04, .05]) * (1 - st[..., None]); add(col * (1 - wear[..., None]) + .5 * wear[..., None], -wear * .5, .5 + .2 * wear)
# 14 gold
sc = scratches(300, (8, 70)); add(.92 + .05 * F + .1 * np.clip(sc, 0, 1), noise(9) * .5 - sc * .35 + noise(1.5) * .06, .5 + .22 * D - .15 * np.clip(sc, 0, 1))
# 15 kitchen doors
add(.94 + .03 * br * .5 + .02 * F, br * .05 - scratches(40) * .3, .5 + .07 * D)
im = lambda L: np.concatenate([(np.clip(a, 0, 1) * 255).astype(np.uint8) for a in L]); Image.fromarray(im(C)).save(H + "bank_c.webp", quality=82, method=6); Image.fromarray(im(B)).save(H + "bank_n.webp", quality=84, method=6)
Image.fromarray(np.concatenate([np.concatenate([im([C[i + 8 * j]]) for i in range(8)], 1)[::2, ::2] for j in range(2)])).save("/tmp/o.jpg"); print(len(C), [os.path.getsize(H + f) // 1024 for f in ("bank_c.webp", "bank_n.webp")], "KB")
