#!/usr/bin/env python3
"""Film-style score and sound effects, made from scratch (no samples, so nothing to license).  score.py <episode> <dir>
Moods: dread (slow, heartbeat), chase (drums, pulsing strings), wonder (warm pads, bells), comic (plucks), epic (big drums, brass)."""
import json, os, sys, zlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
HERE = os.path.dirname(os.path.abspath(__file__)); name, d = sys.argv[1:3]; ep = json.load(open(os.environ.get("EPFILE") or f"{HERE}/episodes/{name}.json")); tl = json.load(open(f"{d}/lines.json")); vo, SR = sf.read(f"{d}/vo.wav"); n = len(vo); TOT = n / SR; rng = np.random.default_rng(zlib.crc32(name.encode()))
t_ = lambda s: np.arange(int(s * SR)) / SR; noise = lambda s: rng.normal(0, 1, int(s * SR))
def filt(x, lo=None, hi=None, o=2): return sosfilt(butter(o, [lo, hi] if lo and hi else (hi or lo), "band" if lo and hi else "low" if hi else "high", fs=SR, output="sos"), x)
def env(x, a=.005, k=5.): m = len(x); e = np.exp(-np.linspace(0, k, m)); i = max(1, int(a * SR)); e[:i] *= np.linspace(0, 1, i)[:len(e[:i])]; j = min(m, int(.01 * SR)); e[-j:] *= np.linspace(1, 0, j); return x * e
def swell(x, p=2.): return x * np.linspace(0, 1, len(x)) ** p
def sine(f, s, ph=0): f = np.broadcast_to(f, int(s * SR)); return np.sin(2 * np.pi * np.cumsum(f) / SR + ph)
def saws(f, s, det=(-.006, 0, .007)):
    tt = t_(s); return sum(2 * ((f * (1 + q) * tt + rng.random()) % 1) - 1 for q in det) / len(det)
def ir(s, hi=5200): x = noise(s) * np.exp(-np.linspace(0, 7, int(s * SR))); return filt(x, 180, hi) / np.sqrt(s * SR) * 1.9
HALL = [ir(2.6), ir(2.6)]; ROOM = [ir(.7, 7000), ir(.7, 7000)]
def verb(st, irs, wet): return np.stack([st[:, c] + wet * fftconvolve(st[:, c], irs[c])[:len(st)] for c in (0, 1)], 1)
mus = np.zeros((n, 2)); sfx = np.zeros((n, 2)); dry = np.zeros((n, 2))
def add(buf, x, t, g=1., pan=0.):
    i = int(t * SR); 
    if i >= n or i + len(x) <= 0: return
    a = max(0, -i); j = min(n, i + len(x)); y = x[a:a + j - max(i, 0)] * g; buf[max(i, 0):j, 0] += y * min(1, 1 - pan); buf[max(i, 0):j, 1] += y * min(1, 1 + pan)
def put(x, i, c): c = c[:max(0, len(x) - i)]; x[i:i + len(c)] += c
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# ---- instruments
def drum(f=52, s=1.1, hard=1): x = np.tanh(sine(f + 95 * np.exp(-t_(s) * 26), s) * 1.9); return env(x, .002, 5.5) + env(filt(noise(s), 60, 900), .001, 22) * .9 * hard
def tom(f=95): x = np.tanh(sine(f + 60 * np.exp(-t_(.5) * 24), .5) * 1.6); return env(x, .002, 6) + env(filt(noise(.5), 300, 3000), .001, 26) * .5
def tick(): return env(filt(noise(.05), 5000), .0008, 7) * .5
def string(m, s, br=1700): x = filt(saws(hz(m), s, (-.008, -.003, .004, .009)), 90, br); k = np.minimum(1, t_(s) / .012) * np.exp(-t_(s) * 2.2 / s * 1.6); return x * k * (1 + .06 * sine(5.6, s))
def pad(m, s, br=900): x = filt(saws(hz(m), s, (-.009, -.004, 0, .005, .01)), 70, br); a = min(1.2, s * .35); e = np.minimum(1, t_(s) / a) * np.minimum(1, (s - t_(s)) / a); return x * e
def braam(m, s=2.2): f = hz(m); x = np.tanh((saws(f, s) + .8 * saws(f / 2, s) + .5 * saws(f * 1.5, s)) * 1.8); y = filt(x, None, 1500); return y * np.minimum(1, t_(s) / .03) * np.exp(-t_(s) * 1.5)
def bell(m, s=2.4): f = hz(m); return sum(env(sine(f * r, s), .002, k) * g for r, g, k in ((1, 1, 5), (2.01, .5, 7), (3.9, .22, 11), (6.2, .1, 16))) * .5
def pluck(m, s=.5): f = hz(m); return env(filt(saws(f, s, (0, .004)), 100, 2600) + sine(f, s) * .5, .002, 8)
# ---- effects
def heart(): return np.concatenate([env(sine(48 + 24 * np.exp(-t_(.26) * 20), .26), .004, 5), env(sine(42 + 18 * np.exp(-t_(.4) * 20), .4), .004, 5) * .75])
def boom(): return drum(38, 2.4) * 1.1 + env(filt(noise(2.4), 30, 240), .003, 5) * 1.6
def whoosh(s=.7): x = noise(s); a = filt(x, 300, 1400) + filt(x, 1500, 6000) * np.linspace(0, .9, len(x)); return a * np.sin(np.pi * np.linspace(0, 1, len(x)) ** 1.7) ** 2 * .8
def riser(s=1.2): return swell(filt(noise(s), 900, 7000) * .5 + sine(180 * 2 ** (np.linspace(0, 2, int(s * SR))), s) * .16, 2.4)
def clang(b=1.): s = 1.6; return sum(env(sine(f * b * (1 + rng.normal(0, .004)), s), .0008, k) * g for f, g, k in ((1180, .5, 9), (2093, .6, 11), (3170, .5, 13), (4420, .4, 15), (6100, .28, 20))) * .5 + env(filt(noise(s), 3000), .0005, 60) * .8
def step(): return env(filt(noise(.16), 70, 700), .002, 8) * 1.5 + env(filt(noise(.16), 1500, 4500), .001, 26) * .3
def roar(): s = 1.9; f = 74 + 26 * np.sin(np.linspace(0, 3, int(s * SR))); x = np.tanh((saws(1, s) * 0 + sine(f, s) + .8 * sine(f * 1.51, s) + filt(noise(s), 80, 700) * 1.6) * (1 + .7 * sine(27, s)) * 2.2); return filt(x, 50, 1900) * np.sin(np.pi * np.linspace(0, 1, len(x)) ** .55) * .9
def coin(): f = rng.uniform(3300, 4600); return env(sine(f, .5) + .7 * sine(f * 1.47, .5) + .4 * sine(f * 2.3, .5), .0006, 9) * .32
def coins(): x = np.zeros(int(1.3 * SR)); [put(x, i, c * g) for i, c, g in ((int(rng.beta(1.3, 2.4) * .8 * SR), coin(), rng.uniform(.4, 1)) for _ in range(18))]; return x
def creak(): s = 1.7; f = 130 + 60 * np.sin(np.linspace(0, 7, int(s * SR))) + 40 * np.linspace(0, 1, int(s * SR)); p = (np.cumsum(f) / SR) % 1; x = filt((p < .06).astype(float) - .06, 250, 3400) * 5; return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** .7 * (1 + .4 * np.sin(np.linspace(0, 40, len(x))))
def knock(): x = env(sine(150 + 90 * np.exp(-t_(.28) * 40), .28), .001, 9) + env(filt(noise(.28), 200, 1600), .001, 18) * .9; return x * 1.2
def snuff(): return env(filt(noise(.6), 500, 3800), .01, 7) * .8
def shimmer(): x = np.zeros(int(2.2 * SR)); [put(x, int(i * .055 * SR), b * .5) for i, b in enumerate(bell(m, 1.4) for m in (76, 79, 83, 88, 91, 95, 100, 103))]; return x
def zap(): s = .8; return env(np.tanh(sine(1500 * np.exp(-t_(s) * 5) + 120, s) * 2 + filt(noise(s), 1200) * .7), .001, 6) * .6
def fire(): s = 1.8; return filt(noise(s), 90, 1500) * np.sin(np.pi * np.linspace(0, 1, int(s * SR)) ** .5) * .8 + env(drum(60, s), .001, 4) * .5
def bones(): x = np.zeros(int(1. * SR)); [put(x, i, c) for i, c in ((int(rng.random() * .6 * SR), env(sine(rng.uniform(500, 1500), .09), .0006, 8) * .5 + env(filt(noise(.09), 900, 5000), .0005, 12) * .4) for _ in range(14))]; return x
def thud(): return env(sine(64 + 70 * np.exp(-t_(.5) * 24), .5), .002, 6) * 1.2 + env(filt(noise(.5), 80, 1000), .001, 14)
def steps(): x = np.zeros(int(1.5 * SR)); [put(x, i, c * .8) for i, c in ((int(k * .115 * SR), step()) for k in range(12))]; return x
def sting(): s = 2.; return (filt(saws(hz(76), s) + saws(hz(77), s) + saws(hz(82), s), 400, 5200) * np.minimum(1, t_(s) / .01) * np.exp(-t_(s) * 2.4)) * .5 + drum(40, s) * .8
def sub(): return env(sine(34 + 10 * np.exp(-t_(2.2) * 3), 2.2), .05, 3.2) * 1.3
def door(): return np.concatenate([creak() * .6, boom()[:int(1.4 * SR)] * .7])
def pop(): return env(sine(420 + 900 * np.linspace(0, 1, int(.12 * SR)), .12), .002, 5) * .7
def slurp(): return env(sine(900 - 600 * np.linspace(0, 1, int(.35 * SR)), .35), .01, 3) * .5
def breath(): s = 1.3; return filt(noise(s), 400, 2600) * np.sin(np.pi * np.linspace(0, 1, int(s * SR))) ** 2 * .5
def crackle(): x = np.zeros(int(3. * SR)); [put(x, i, c * rng.uniform(.1, .6)) for i, c in ((int(rng.random() * 2.9 * SR), env(filt(noise(.03), 1500), .0004, 7)) for _ in range(60))]; return x + filt(noise(3.), 60, 400) * .1
FX = dict(heart=heart, boom=boom, whoosh=whoosh, riser=riser, clang=clang, step=step, steps=steps, roar=roar, coin=coin, coins=coins, creak=creak, knock=knock, snuff=snuff, portal=shimmer, shimmer=shimmer, zap=zap, fire=fire, bones=bones, thud=thud, sting=sting, sub=sub, door=door, pop=pop, slurp=slurp, breath=breath, crackle=crackle, bell=lambda: bell(84), braam=lambda: braam(33))
L = {l["id"]: l for l in tl["lines"]}
for l in tl["lines"]:
    for o, k, *g in l.get("fx", []): add(sfx, FX[k](), l["start"] + o, (g[0] if g else .8) * .5, rng.uniform(-.25, .25) if k not in ("boom", "sub", "heart", "roar", "braam", "sting") else 0)
    if l.get("cut"): add(sfx, whoosh(.45), l["start"] - .22, .22)
# ---- the score: sections change mood at the lines that say so ("mood": "...")
secs = [[0., ep.get("mood", "dread")]] + [[l["start"] - l.get("early", .05), l["score"]] for l in tl["lines"] if l.get("score")]; secs = [(a, m, (secs[i + 1][0] if i + 1 < len(secs) else TOT)) for i, (a, m) in enumerate(secs)]; root = ep.get("root", 45)
MIN = [0, 3, 7]; 
for a, m, b in secs:
    s = b - a
    if s <= .1 or m == "none": continue
    if m == "dread":
        for k, q in ((-12, .5), (0, .32), (7, .12), (1, .07)): add(mus, pad(root + k, s + .6, 420), a, q, (k % 5 - 2) * .15)
        for i in range(int(s / 1.2)): add(mus, drum(40, 1.2, .3), a + i * 1.2 + .1, .3)
        for i in range(int(s / 2.4) + 1): add(mus, bell(root + 36 + [0, 1, 7, 6][i % 4], 2.6), a + i * 2.4 + .6, .10, .4 * (-1) ** i)
    elif m == "chase":
        bp = 60 / ep.get("bpm", 150); prog = [0, 0, -4, -2]; 
        for i in range(int(s / (bp / 2))): 
            t = a + i * bp / 2; bar = i // 8; r = root + prog[bar % 4]; add(mus, string(r + 12 + [0, 0, 7, 0, 3, 0, 7, 10][i % 8], bp * .5), t, .42, .3 * (-1) ** i); add(mus, tick(), t, .22, -.3)
            if i % 8 in (0, 3, 6): add(mus, drum(50, .8), t, .62)
            if i % 8 in (4,): add(mus, tom(150), t, .5, .2)
            if i % 16 in (13, 14, 15): add(mus, tom(100 + i % 4 * 20), t, .4, -.2)
            if i % 8 == 0: add(mus, pad(r - 12, min(bp * 4.2, b - t + .1), 500), t, .42)
    elif m == "wonder":
        ch = [[0, 7, 12, 16, 19], [-3, 9, 12, 16, 21], [-7, 5, 9, 12, 17], [-5, 7, 11, 14, 19]]; q = 1.9
        for i in range(int(s / q) + 1):
            c = ch[i % 4]; t = a + i * q; w = min(q + .5, b - t + .3)
            if w <= .3: break
            for k in c: add(mus, pad(root + 3 + k, w, 1300), t, .17, (k % 7 - 3) * .1)
            for j in range(4): add(mus, bell(root + 27 + c[1 + j % 4], 1.8), t + j * q / 4, .13, .35 * (-1) ** j)
    elif m == "comic":
        bp = 60 / 112
        for i in range(int(s / (bp / 2))): 
            t = a + i * bp / 2
            if i % 4 == 0: add(mus, pluck(root - 12 + [0, 7, 5, 7][i // 4 % 4], .5), t, .5)
            if i % 4 == 2: [add(mus, pluck(root + 12 + k, .3), t, .2, .2) for k in (0, 3, 7)]
            if [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0][i % 16]: add(mus, pluck(root + 24 + [0, 3, 2, 0, -2, 3, 7, 0][i % 8], .35), t, .24, -.25)
            if i % 2: add(mus, tick(), t, .16)
    elif m == "party":   # bright, four on the floor
        bp = 60 / 126; ch = [0, 7, 9, 5]
        for i in range(int(s / (bp / 2))):
            t = a + i * bp / 2; r = root + 3 + ch[i // 8 % 4]; r -= 12 * (r > root + 9); third = 3 if ch[i // 8 % 4] == 9 else 4
            if i % 2 == 0: add(mus, drum(50, .45), t, .75)
            if i % 4 == 2: add(mus, env(filt(noise(.18), 900, 6000), .001, 9), t, .42)
            if i % 2: add(mus, tick(), t, .34, .2); [add(mus, pluck(r + 12 + k, .28), t, .2, (k - 4) * .06) for k in (0, third, 7)]
            add(mus, pluck(r - 12, .3), t, .5 if i % 2 else .3)
            if [1, 0, 1, 1, 0, 1, 1, 0][i % 8]: add(mus, bell(root + 27 + [0, 4, 7, 12, 9, 7, 4, 7][(i * 3) % 8], .5), t, .13, .3 * (-1) ** i)
    elif m == "epic":
        bp = 60 / 88
        for i in range(int(s / bp) + 1): 
            t = a + i * bp; r = root + [0, -4, 3, -2][i // 4 % 4]
            if i % 4 == 0:
                for k in (-12, 0, 7, 12, 15 if r == root else 16): add(mus, pad(r + k, min(bp * 4.3, b - t + .2), 1700), t, .2, (k % 5 - 2) * .15)
                add(mus, braam(r - 12, 2.4), t, .16)
            add(mus, drum(46, 1.2), t, .55 if i % 2 == 0 else .3); [add(mus, string(r + 12 + k, bp / 4), t + j * bp / 4, .26, .3 * (-1) ** j) for j, k in enumerate((0, 7, 12, 7))]
for l in tl["lines"]:      # a moment of silence before a big line
    if l.get("hush"): i, j = int((l["start"] - l["hush"]) * SR), int((l["start"] + l.get("hushfor", 0)) * SR); g = np.ones(n); f = int(.06 * SR); g[max(0, i):j] = .04; g = np.convolve(g, np.ones(f) / f, "same"); mus *= g[:, None]
amb = filt(noise(TOT + .01)[:n], 50, 300) * .012; dry[:, 0] += amb; dry[:, 1] += np.roll(amb, 4000)
mus = verb(mus, HALL, .5); sfx = verb(sfx, HALL, .38); v = np.stack([vo, vo], 1); v = v + .05 * verb(v, ROOM, 1.)
w = int(.09 * SR); e = np.convolve(np.abs(vo), np.ones(w) / w, "same"); duck = 1 - .55 * np.clip(e / .09, 0, 1); duck = np.convolve(duck, np.ones(w) / w, "same")[:, None]
norm = lambda x: x / (np.sqrt((x ** 2).mean()) + 1e-9)
mix = v * 1.05 + norm(mus) * .062 * ep.get("music", 1) * duck + sfx * .62 * (duck * .5 + .5) + dry; f = int(.25 * SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]; mix = np.tanh(mix * 1.25) / np.tanh(1.25) * .93; mix *= min(1., .93 / np.abs(mix).max()); sf.write(f"{d}/mix.wav", mix, SR); print("sound ok", round(TOT, 1), "voice %.3f music %.3f fx %.3f" % (np.sqrt((v ** 2).mean()), np.sqrt((norm(mus) * .062 * duck) ** 2).mean(), np.sqrt((sfx ** 2).mean())))
