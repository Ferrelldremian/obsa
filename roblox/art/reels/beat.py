# Original dark trap/phonk-style beat (synthesised, royalty free), 13 seconds.
import numpy as np, wave
sr, bpm, dur = 44100, 140, 13.0
n = int(sr * dur); t = np.arange(n) / sr
out = np.zeros(n)
beat = 60 / bpm
def add(sig, start):
    i = int(start * sr); j = min(n, i + len(sig))
    if i < n: out[i:j] += sig[: j - i]
def kick():
    tt = np.arange(int(0.35 * sr)) / sr
    f = 120 * np.exp(-tt * 18) + 42
    return 0.9 * np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-tt * 7)
def hat(open_=False):
    tt = np.arange(int((0.12 if open_ else 0.04) * sr)) / sr
    nz = np.random.default_rng(1).standard_normal(len(tt))
    nz = np.diff(np.concatenate([[0], nz]))
    return 0.18 * nz * np.exp(-tt * (25 if open_ else 90))
def snare():
    tt = np.arange(int(0.25 * sr)) / sr
    nz = np.random.default_rng(2).standard_normal(len(tt))
    return 0.45 * (nz * np.exp(-tt * 18) + 0.6 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 25))
def cowbell(f):
    tt = np.arange(int(0.22 * sr)) / sr
    s = np.sign(np.sin(2 * np.pi * f * tt)) + np.sign(np.sin(2 * np.pi * f * 1.48 * tt))
    return 0.07 * s * np.exp(-tt * 9)
# bars
notes = [0, 0, 3, 5, 0, 0, 7, 6]  # minor-ish phonk riff (semitones)
for b in range(int(dur / beat) + 1):
    s = b * beat
    if b % 4 in (0, 2) or (b % 8 == 7): add(kick(), s)
    if b % 4 in (1, 3): add(snare(), s)
    for k in range(4): add(hat(k == 3 and b % 2 == 1), s + k * beat / 4)
    if b >= 4: add(cowbell(560 * 2 ** (notes[b % 8] / 12)), s)
# 808 bass
for b in range(0, int(dur / beat), 2):
    tt = np.arange(int(beat * 2 * sr)) / sr
    f = 55 * 2 ** (notes[b % 8] / 12)
    sig = 0.5 * np.tanh(3 * np.sin(2 * np.pi * f * tt)) * np.exp(-tt * 1.2)
    add(sig, b * beat)
# eerie pad intro swell
pad = 0.06 * (np.sin(2 * np.pi * 110 * t) + np.sin(2 * np.pi * 130.8 * t) + np.sin(2 * np.pi * 164.8 * t)) * np.clip(t / 2, 0, 1)
out += pad
out[: int(beat * 4 * sr)] *= np.linspace(0.3, 1, int(beat * 4 * sr))  # build-up
out *= np.clip((dur - t) / 0.8, 0, 1)  # fade out
out = np.tanh(out * 1.3) * 0.85
pcm = (np.column_stack([out, out]) * 32767).astype(np.int16)
with wave.open("beat.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())
print("ok")
