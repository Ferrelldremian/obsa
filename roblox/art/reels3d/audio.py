# Original synthesised phonk-style beat + sound effects (royalty free). usage: audio.py out.wav dur bpm seed json_events
import numpy as np, wave, sys, json
out_path, dur, bpm, sd = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4])
ev = json.loads(sys.argv[5])
sr = 44100; n = int(sr * dur); t = np.arange(n) / sr
mus = np.zeros(n); fx = np.zeros(n); rng = np.random.default_rng(sd)
beat = 60 / bpm
def add(buf, sig, start, g=1.0):
    i = int(start * sr); j = min(n, i + len(sig))
    if 0 <= i < n: buf[i:j] += g * sig[: j - i]
def env(L, a): tt = np.arange(int(L * sr)) / sr; return tt, np.exp(-tt * a)
def kick():
    tt, e = env(0.35, 7); f = 120 * np.exp(-tt * 18) + 42
    return 0.9 * np.sin(2 * np.pi * np.cumsum(f) / sr) * e
def hat(o=False):
    tt, e = env(0.12 if o else 0.04, 25 if o else 90); nz = np.diff(np.concatenate([[0], rng.standard_normal(len(tt))])); return 0.16 * nz * e
def snare():
    tt, e = env(0.25, 18); return 0.42 * (rng.standard_normal(len(tt)) * e + 0.6 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 25))
def cowbell(f):
    tt, e = env(0.22, 9); return 0.07 * (np.sign(np.sin(2 * np.pi * f * tt)) + np.sign(np.sin(2 * np.pi * f * 1.48 * tt))) * e
riffs = [[0, 0, 3, 5, 0, 0, 7, 6], [0, 3, 0, 7, 5, 3, 0, -2], [0, 0, 5, 3, 0, 7, 6, 3]]
notes = riffs[sd % 3]
drop = ev.get('drop', 0)  # drums kick in at this time
for b in range(int(dur / beat) + 1):
    s = b * beat
    if s >= drop:
        if b % 4 in (0, 2) or b % 8 == 7: add(mus, kick(), s)
        if b % 4 in (1, 3): add(mus, snare(), s)
        for k in range(4): add(mus, hat(k == 3 and b % 2 == 1), s + k * beat / 4)
    add(mus, cowbell(560 * 2 ** (notes[b % 8] / 12)), s)
for b in range(0, int(dur / beat), 2):
    tt = np.arange(int(beat * 2 * sr)) / sr; f = 55 * 2 ** (notes[b % 8] / 12)
    if b * beat >= drop: add(mus, 0.5 * np.tanh(3 * np.sin(2 * np.pi * f * tt)) * np.exp(-tt * 1.2), b * beat)
mus += 0.05 * (np.sin(2 * np.pi * 110 * t) + np.sin(2 * np.pi * 130.8 * t) + np.sin(2 * np.pi * 164.8 * t))
# sound effects
for e in ev.get('fx', []):
    k, at = e[0], e[1]
    if k == 'boom':
        tt, en = env(1.8, 2.6); f = 70 * np.exp(-tt * 3) + 28
        sig = 1.1 * np.sin(2 * np.pi * np.cumsum(f) / sr) * en + 0.6 * rng.standard_normal(len(tt)) * np.exp(-tt * 6)
        add(fx, sig, at)
    elif k == 'riser':
        L = e[2]; tt = np.arange(int(L * sr)) / sr; f = 200 + 1400 * (tt / L) ** 2
        add(fx, 0.18 * (tt / L) ** 1.5 * (np.sin(2 * np.pi * np.cumsum(f) / sr) + 0.5 * rng.standard_normal(len(tt))), at)
    elif k == 'clink':
        tt, en = env(0.18, 30); add(fx, 0.22 * (np.sin(2 * np.pi * 1800 * tt) + 0.5 * np.sin(2 * np.pi * 2700 * tt) + 0.4 * rng.standard_normal(len(tt))) * en, at)
    elif k == 'thud':
        tt, en = env(0.25, 18); add(fx, 0.35 * (np.sin(2 * np.pi * 90 * tt) + 0.6 * rng.standard_normal(len(tt)) * np.exp(-tt * 40)) * en, at)
    elif k == 'coins':
        for i in range(14): tt, en = env(0.12, 40); add(fx, 0.12 * np.sin(2 * np.pi * (2400 + rng.random() * 1600) * tt) * en, at + i * 0.045)
    elif k == 'shot':
        tt, en = env(0.5, 9); add(fx, 0.7 * rng.standard_normal(len(tt)) * np.exp(-tt * 22) + 0.6 * np.sin(2 * np.pi * 60 * tt) * en, at)
    elif k == 'siren':
        L = e[2]; tt = np.arange(int(L * sr)) / sr; f = 520 + 140 * np.sign(np.sin(2 * np.pi * 1.6 * tt))
        add(fx, 0.06 * np.sign(np.sin(2 * np.pi * np.cumsum(f) / sr)) * np.clip(tt * 4, 0, 1), at)
    elif k == 'whoosh':
        tt = np.arange(int(1.0 * sr)) / sr; nz = rng.standard_normal(len(tt))
        nz = np.convolve(nz, np.ones(30) / 30, 'same'); add(fx, 0.9 * nz * np.sin(np.pi * tt), at)
    elif k == 'sting':
        tt, en = env(1.4, 2.2); add(fx, 0.12 * sum(np.sin(2 * np.pi * f * tt) for f in (523, 659, 784, 1046)) * en, at)
duck = np.ones(n)
for e in ev.get('fx', []):
    if e[0] == 'boom': i = int(e[1] * sr); duck[i:i + int(1.2 * sr)] = np.linspace(0.25, 1, min(n - i, int(1.2 * sr)))
outp = mus * duck * 0.8 + fx
outp[: int(0.3 * sr)] *= np.linspace(0.4, 1, int(0.3 * sr))
outp *= np.clip((dur - t) / 0.8, 0, 1)
outp = np.tanh(outp * 1.2) * 0.88
with wave.open(out_path, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.column_stack([outp, outp]) * 32767).astype(np.int16).tobytes())
print('ok', out_path)
