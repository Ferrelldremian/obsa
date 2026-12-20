#!/usr/bin/env python3
"""Mix voiceover + a phonk-style beat + sound effects.
Each line in timeline.json may have:
  "sfx": [[offset_seconds, "type", gain], ...]   types: boom clink whoosh knock rumble chime hit slot zap laugh swoosh_up thud
  "quiet": true   -> beat drops out during this line (for dramatic moments)
"""
import json, sys
import numpy as np, soundfile as sf

ep = sys.argv[1]
vo, sr = sf.read(f"{ep}/vo.wav")
if vo.ndim > 1: vo = vo.mean(1)
n = len(vo)
TL = json.load(open(f"{ep}/timeline.json"))
rng = np.random.default_rng(5)
music = np.zeros(n); fx = np.zeros(n)


def tt(d): return np.arange(int(d * sr)) / sr
def env(d, a=0.004, k=6):
    m = int(d * sr); e = np.exp(-np.linspace(0, k, m)); ai = max(1, int(a * sr)); e[:ai] *= np.linspace(0, 1, ai); return e
def add(buf, sig, t, g=1.0):
    i = int(t * sr)
    if i >= n or i + len(sig) <= 0: return
    j = min(n, i + len(sig)); buf[max(i, 0):j] += sig[max(0, -i):j - i] * g
def lp(x, k): return np.convolve(x, np.ones(k) / k, "same")

# ---------- instruments ----------
def kick(): t = tt(0.4); f = 45 + 110 * np.exp(-t * 28); return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / sr) * 2) * env(0.4, 0.002, 7)
def snare(): t = tt(0.25); return (rng.normal(0, 1, len(t)) * 0.7 + np.sin(2 * np.pi * 190 * t) * 0.5) * env(0.25, 0.002, 9)
def hat(o=False): d = 0.12 if o else 0.04; return np.diff(rng.normal(0, 1, int(d * sr) + 1)) * env(d, 0.001, 8) * 0.35
def bass808(f, d):
    t = tt(d); fr = f * (1 + 0.6 * np.exp(-t * 40)); x = np.sin(2 * np.pi * np.cumsum(fr) / sr)
    return np.tanh(x * 2.5) * np.minimum(1, (d - t) * 10) * np.minimum(1, t * 200)
def cowbell(f, d=0.22):
    t = tt(d); x = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + np.sign(np.sin(2 * np.pi * f * 1.48 * t)) * 0.5
    return lp(x, 3) * env(d, 0.002, 7) * 0.5

# ---------- beat (Am phonk loop, 128 bpm) ----------
bpm = 128; beat = 60 / bpm; step = beat / 4
quiet = [(l["start"] - 0.1, l["start"] + l["dur"] + 0.3) for l in TL if l.get("quiet")]
def is_quiet(t): return any(a <= t <= b for a, b in quiet)
A3, C4, D4, E4, G4, A4, C5, E5 = 220, 261.6, 293.7, 329.6, 392, 440, 523.3, 659.3
mel = [A4, 0, C5, A4, 0, E4, G4, 0, A4, 0, C5, 0, E5, 0, C5, A4,
       A4, 0, C5, A4, 0, E4, G4, 0, D4, 0, E4, 0, G4, 0, E4, D4]
bassline = [55, 55, 65.4, 49]
start = 0.35; total_steps = int((n / sr - start - 1.0) / step)
for s in range(total_steps):
    t = start + s * step
    if is_quiet(t): continue
    bar16 = s % 16
    if bar16 in (0, 6, 10): add(music, kick(), t, 0.9)
    if bar16 in (4, 12): add(music, snare(), t, 0.45)
    if s % 2 == 0: add(music, hat(bar16 == 14), t, 0.5)
    if bar16 == 0: add(music, bass808(bassline[(s // 16) % 4], beat * 3.6), t, 0.55)
    note = mel[s % 32]
    if note: add(music, cowbell(note), t, 0.45)

# duck the beat under the voice
venv = lp(np.abs(vo), int(0.05 * sr))
duck = 1 - 0.55 * np.clip(venv / (venv.max() * 0.25 + 1e-9), 0, 1)
music *= duck

# ---------- effects ----------
def clink(): t = tt(0.25); return (np.sin(2 * np.pi * 2400 * t) + 0.6 * np.sin(2 * np.pi * 3700 * t)) * env(0.25, 0.001, 14) * 0.4 + rng.normal(0, 1, len(t)) * env(0.25, 0.001, 30) * 0.2
def boom(): t = tt(1.6); return np.tanh((np.sin(2 * np.pi * (38 + 70 * np.exp(-t * 4)) * t) * 1.3 + lp(rng.normal(0, 1, len(t)), 40) * 3) * 1.5) * env(1.6, 0.003, 4)
def rumble(d=2.0): t = tt(d); return lp(rng.normal(0, 1, len(t)), 300) * 30 * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.3) * 0.5
def knock(): t = tt(0.3); return (np.sin(2 * np.pi * 90 * t) + 0.5 * np.sin(2 * np.pi * 180 * t)) * env(0.3, 0.001, 12) * 1.1
def whoosh(d=1.2): t = tt(d); return lp(rng.normal(0, 1, len(t)), 25) * 4 * np.sin(np.pi * t / d) ** 2 * 0.4
def swoosh_up(d=0.6): t = tt(d); return np.sin(2 * np.pi * np.cumsum(300 + 1500 * t / d) / sr) * np.sin(np.pi * t / d) * 0.25 + whoosh(d) * 0.5
def hit(): t = tt(0.3); return np.tanh((rng.normal(0, 1, len(t)) * 0.8 + np.sin(2 * np.pi * 120 * t)) * 2) * env(0.3, 0.001, 10) * 0.7
def thud(): t = tt(0.45); return np.sin(2 * np.pi * (60 + 60 * np.exp(-t * 20)) * t) * env(0.45, 0.002, 6)
def zap(): t = tt(0.35); return np.sign(np.sin(2 * np.pi * np.cumsum(1800 * np.exp(-t * 6) + 200) / sr)) * env(0.35, 0.001, 6) * 0.25
def slot():
    s = np.zeros(int(1.2 * sr))
    for i in range(12): add_local = int(i * 0.09 * sr); c = clink() * 0.5; s[add_local:add_local + len(c)] += c[:len(s) - add_local]
    return s
def chime():
    s = np.zeros(int(2.6 * sr))
    for i, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
        d = 2.6 - i * 0.12; t = tt(d); seg = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * env(d, 0.005, 4) * 0.28
        k = int(i * 0.12 * sr); s[k:k + len(seg)] += seg
    return s
def laugh():
    s = np.zeros(int(1.0 * sr))
    for i in range(5):
        t = tt(0.12); seg = np.sin(2 * np.pi * (300 + 40 * (i % 2)) * t) * np.sin(np.pi * t / 0.12) * 0.25 * (1 + 0.3 * rng.normal(0, 1, len(t)) * 0.1)
        k = int(i * 0.16 * sr); s[k:k + len(seg)] += seg
    return s
FX = dict(boom=boom, clink=clink, whoosh=whoosh, knock=knock, rumble=rumble, chime=chime, hit=hit, slot=slot, zap=zap, laugh=laugh, swoosh_up=swoosh_up, thud=thud)
for l in TL:
    for e in l.get("sfx", []):
        off, kind = e[0], e[1]; g = e[2] if len(e) > 2 else 1.0
        add(fx, FX[kind](), l["start"] + off, g)
    if l.get("cut"): add(fx, whoosh(0.5), l["start"] - 0.15, 0.6)

mix = vo * 1.0 + music * 0.32 + fx * 0.55
mix /= max(1.0, np.abs(mix).max() / 0.95)
sf.write(f"{ep}/mix.wav", mix, sr)
print("audio ok", round(n / sr, 2))
