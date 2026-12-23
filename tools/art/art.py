"""Builds scenes for pt.c and finishes the pictures. Units are free; +y is up and robots face +z.
Shapes use the same lists as the Roblox game: {shape, x, y, z, width, height, depth, colour, rotX, rotY, rotZ}, with b box, c cylinder, k cone, s ball, h half ball, t ring."""
import math, os, subprocess
import numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)); BIN = "/tmp/pt"
lin = lambda h: tuple((int(h.lstrip("#")[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))
def rot(x=0, y=0, z=0):  # the same order as Roblox: X, then Y, then Z
    a, b, c = np.array([[1, 0, 0], [0, math.cos(x), -math.sin(x)], [0, math.sin(x), math.cos(x)]]), np.array([[math.cos(y), 0, math.sin(y)], [0, 1, 0], [-math.sin(y), 0, math.cos(y)]]), np.array([[math.cos(z), -math.sin(z), 0], [math.sin(z), math.cos(z), 0], [0, 0, 1]])
    return a @ b @ c
class At:  # a place and a direction
    def __init__(s, x=0, y=0, z=0, rx=0, ry=0, rz=0, R=None, p=None): s.p = np.array([x, y, z], float) if p is None else p; s.R = rot(rx, ry, rz) if R is None else R
    def __mul__(s, o): return At(p=s.p + s.R @ o.p, R=s.R @ o.R)
class Scene:
    def __init__(s): s.l = []; s.o = []
    def set(s, *a): s.l.append(" ".join(str(q) if isinstance(q, str) else "%.5g" % q for q in a))
    def cam(s, e, t, fov=40, blur=0, focus=None): s.set("cam", *e, *t, fov); blur and s.set("lens", blur, focus or math.dist(e, t))
    def sun(s, d, c="fff0d2", k=3, soft=.05): s.set("sun", *d, *[q * k for q in lin(c)], soft)
    def sky(s, z, h, k=1): s.set("sky", *[q * k for q in lin(z)], *[q * k for q in lin(h)])
    def fog(s, d, start, c, k=1): s.set("fog", d, start, *[q * k for q in lin(c)])
    def light(s, p, c, k, r=.5): s.set("light", *p, *[q * k for q in lin(c)], r)
    def add(s, t, at, h, c, r=0, glow=0, rough=.45, metal=0): col = lin(c) if isinstance(c, str) else c; s.o.append("o %d %s %s %s %.4g %s %s %.3g %.3g" % (t, "%.4f %.4f %.4f" % tuple(at.p), " ".join("%.5f" % q for q in at.R.flatten()), "%.4f %.4f %.4f" % tuple(max(.004, q) for q in h), r, "%.4f %.4f %.4f" % tuple(col), "%.4f %.4f %.4f" % tuple(q * glow for q in col), rough, metal))
    def shape(s, q, at=None, k=1, glow=0, rough=.4, metal=0, tint=None):
        t, x, y, z, w, h, d, c = q[:8]; a = (at or At()) * At(x * k, y * k, z * k, *(list(q[8:11]) + [0, 0, 0])[:3]); w, h, d = w * k / 2, h * k / 2, d * k / 2; c = tint(c) if tint else c; g = dict(glow=glow, rough=rough, metal=metal); m = min(w, h, d)
        if t == "b": s.add(0, a, (w, h, d), c, min(m * .45, .09 * k), **g)
        elif t == "c": s.add(1, a, (w, h, d), c, min(m * .4, .06 * k), **g)
        elif t == "k": s.add(3, a, (w, h, d), c, min(m * .2, .05 * k), **g)
        elif t == "s": s.add(2, a, (w, h, d), c, **g)
        elif t == "h": s.add(6, At(p=a.p + a.R @ np.array([0, h / 2, 0]), R=a.R), (w, h / 2, d), c, **g)
        elif t == "t": s.add(4, a, (w, h, .1 * d * 2), c, .1 * d * 2, **g)
    def shapes(s, l, at=None, k=1, **g): [s.shape(q, at, k, **g) for q in l]
    def part(s, p, glow=1.6):  # a part written out of the Roblox game: [shape, position, rotation, size, colour, transparency, material]
        t, pos, R, z, c, tr, mat = p; R = np.array(R, float).reshape(3, 3); h = [q / 2 for q in z]; c = tuple(q ** 2.2 for q in c); g = dict(glow=glow if mat == "Neon" else 0, rough={"Metal": .3, "DiamondPlate": .35, "Marble": .25, "CorrodedMetal": .6, "Sand": .9, "Basalt": .8, "Slate": .8, "Brick": .8}.get(mat, .45)); a = At(p=np.array(pos, float), R=R); m = min(h)
        if t == "Cylinder": s.add(1, a * At(rz=math.pi / 2), (h[1], h[0], h[2]), c, min(m * .35, .12), **g)
        elif t in ("Ball", "Ell"): s.add(2, a, h, c, **g)
        elif t == "Cor": s.add(5, a, h, c, **g)
        else: s.add(0, a, h, c, min(m * .35, .22), **g)
    def draw(s, out, w=1280, h=720, spp=64, expo=1.0, sat=1.08, bloom=.16, words=None, vig=.22):
        src = HERE + "/pt.c"
        if not os.path.exists(BIN) or os.path.getmtime(BIN) < os.path.getmtime(src): subprocess.run(["gcc", "-O3", "-march=native", "-ffast-math", "-fopenmp", "-w", src, "-o", BIN, "-lm"], check=True)
        f = "/tmp/_%s.txt" % os.path.basename(out); open(f, "w").write("\n".join(["size %d %d %d" % (w, h, spp)] + s.l + s.o)); subprocess.run([BIN, f, f + ".bin"], check=True); a = np.fromfile(f + ".bin", np.float32).reshape(h, w, 3) * expo; os.remove(f + ".bin")
        b = np.clip(a - .9, 0, 6); g = sum(cv2.GaussianBlur(cv2.resize(b, (w // 4, h // 4), interpolation=cv2.INTER_AREA), (0, 0), q * w / 1280) for q in (2, 7, 20)) / 3; a = a + cv2.resize(g, (w, h)) * bloom * 6
        a = np.clip((a * (2.51 * a + .03)) / (a * (2.43 * a + .59) + .14), 0, 1); y = a @ np.array([.21, .72, .07], np.float32); a = np.clip(y[..., None] + (a - y[..., None]) * sat, 0, 1) ** (1 / 2.2)
        X, Y = np.meshgrid(np.linspace(-1, 1, w), np.linspace(-1, 1, h)); a *= (1 - vig * np.clip((X * X + Y * Y) / 2, 0, 1) ** 1.4)[..., None].astype(np.float32); im = (np.clip(a, 0, 1)[..., ::-1] * 255 + .5).astype(np.uint8); cv2.imwrite(out, im, [cv2.IMWRITE_JPEG_QUALITY, 94]); return im
