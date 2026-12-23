"""Skyhook's music: seven original pieces, played by the FluidR3 orchestra (MIT licence).  python3 make.py
   Writes games/skyhook/m/<name>.mp3 (each loops) and, for Roblox, /tmp/mu/SkyhookMusic1.ogg, SkyhookMusic2.ogg and loops.json"""
import mido, subprocess, os, random, json, numpy as np, wave
OUT = os.path.dirname(os.path.abspath(__file__)) + "/../../../games/skyhook/m/"; os.makedirs(OUT, exist_ok=True); SF = "/usr/share/sounds/sf2/FluidR3_GM.sf2"; SR = 44100
N = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
def p(s): o = int(s[-1]); a = s[1:-1]; return 12 * (o + 1) + N[s[0]] + a.count("#") - a.count("b")
CH = {"m": (0, 3, 7), "M": (0, 4, 7), "7": (0, 4, 7, 10), "m7": (0, 3, 7, 10), "m9": (0, 3, 7, 14), "M7": (0, 4, 7, 11), "m6": (0, 3, 7, 9), "s": (0, 5, 7), "o": (0, 3, 6), "7b9": (0, 4, 10, 13), "mM": (0, 3, 7, 11)}
class T:
    def __init__(s, bpm, bars, swing=0): s.bpm, s.beats, s.sw, s.ev, s.ch, s.rng = bpm, bars * 4, swing, [], {}, random.Random(7)
    def inst(s, name, prog, vol=100, pan=64, rev=40, drum=False):
        c = 9 if drum else [i for i in range(16) if i != 9][len([1 for v in s.ch.values() if v != 9])]; s.ch[name] = c; s.ev += [(0, 0, mido.Message("program_change", channel=c, program=prog)), (0, 0, mido.Message("control_change", channel=c, control=7, value=vol)), (0, 0, mido.Message("control_change", channel=c, control=10, value=pan)), (0, 0, mido.Message("control_change", channel=c, control=91, value=rev))]; return s
    def n(s, i, b, d, k, v=90):
        if isinstance(k, str): k = p(k)
        if s.sw and abs(b % 1 - .5) < .01: b += s.sw
        j = s.rng.uniform(-.006, .006) if b > .02 else 0; v = max(1, min(127, int(v + s.rng.uniform(-5, 5)))); c = s.ch[i]; s.ev += [(max(0, b + j), 2, mido.Message("note_on", channel=c, note=k, velocity=v)), (b + d * .96, 1, mido.Message("note_off", channel=c, note=k))]
    def line(s, i, b, txt, v=92, tr=0):   # "D5:1.5 A4:.5 -:1"
        for w in txt.split():
            if w == "|": continue
            k, d = w.split(":"); d = float(d)
            if k != "-": s.n(i, b, d, p(k) + tr, v + (6 if b % 4 == 0 else 0))
            b += d
        return b
    def chord(s, i, b, d, root, q, v=70, inv=0, strum=0):
        for j, o in enumerate(CH[q]): k = p(root) + o; k += 12 if j < inv else 0; s.n(i, b + j * strum, d, k, v)
    def drums(s, b, pat, v=1.0):   # {note: "x..x..o."} sixteen steps a bar
        for k, st in pat.items():
            for j, c in enumerate(st):
                if c != ".": s.n("dr", b + j * 4 / len(st), .1, k, {"x": 104, "o": 74, "-": 48, "X": 122}[c] * v)
    def bend(s, i, b, pts): [s.ev.append((b + t, 1, mido.Message("pitchwheel", channel=s.ch[i], pitch=int(x * 4096)))) for t, x in pts]
    def swell(s, i, b, d, a, z): [s.ev.append((b + d * j / 12, 1, mido.Message("control_change", channel=s.ch[i], control=11, value=int(a + (z - a) * j / 12)))) for j in range(13)]
    def render(s, name, gain=.55, drive=1.3, loop=True, tail=4):
        m = mido.MidiFile(ticks_per_beat=480); t = mido.MidiTrack(); m.tracks.append(t); t.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(s.bpm))); last = 0
        for b, _, e in sorted(s.ev, key=lambda q: (q[0], q[1])): k = round(b * 480); t.append(e.copy(time=k - last)); last = k
        t.append(mido.MetaMessage("end_of_track", time=480 * 4)); m.save(f"/tmp/mu/{name}.mid"); subprocess.run(["fluidsynth", "-ni", "-q", "-g", str(gain), "-r", str(SR), "-o", "synth.reverb.room-size=.55", "-o", "synth.reverb.level=.7", "-F", f"/tmp/mu/{name}.wav", SF, f"/tmp/mu/{name}.mid"], check=True)
        w = wave.open(f"/tmp/mu/{name}.wav"); x = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2) / 32768; L = round(s.beats * 60 / s.bpm * SR); x = np.vstack([x, np.zeros((max(0, L + tail * SR - len(x)), 2))])
        if loop: y = x[:L].copy(); t_ = x[L:L + tail * SR]; y[:len(t_)] += t_   # what rings on at the end is there when it starts again
        else: y = x[:L + tail * SR]
        # glue: a slow leveller, a little warmth, then loud but not clipped
        e = np.sqrt(np.convolve((y ** 2).mean(1), np.ones(8820) / 8820, "same") + 1e-6); y = y * (np.maximum(e, .03) ** -.3)[:, None]; y /= np.sqrt((y ** 2).mean()) / .17; y = np.tanh(y * drive) / np.tanh(drive); y *= .92 / np.abs(y).max(); np.save(f"/tmp/mu/{name}.npy", y.astype("f4")); return y
KICK, SNARE, RIM, CH_, OH, RIDE, CRASH, T1, T2, T3, TAMB, CONGA, CONGL, SHAKE, COW, CLAP, RIDEB, STICK, TIMB, BRUSH = 36, 38, 37, 42, 46, 51, 49, 48, 45, 41, 54, 63, 64, 70, 56, 39, 53, 37, 65, 40
TH = "D5:1.5 A4:.5 Bb4:1 G4:1 | F4:1.5 G4:.5 A4:2 | D5:1.5 F5:.5 E5:1 C5:1 | A4:3 -:1"   # Wren's tune. It comes back in every piece
def gala():   # a cocktail bar with something wrong
    t = T(104, 32, .14); t.inst("bass", 32, 112, 60, 20).inst("vib", 11, 92, 84, 60).inst("gtr", 27, 84, 40, 50).inst("sax", 59, 96, 58, 60).inst("str", 48, 60, 64, 80).inst("ep", 4, 62, 90, 40).inst("dr", 40, 88, 64, 40, True)
    prog = [("D", "m9"), ("D", "m6"), ("G", "m7"), ("A", "7b9")] * 2 + [("Bb", "M7"), ("G", "m7"), ("E", "o"), ("A", "7")]; prog = prog + [("D", "m9"), ("F", "7"), ("Bb", "M7"), ("A", "7b9")]
    for b in range(32):
        r, q = prog[b % 16]; B = b * 4; R = p(r + "2") - (12 if p(r + "2") > p("F2") else 0); t5 = CH[q][min(2, len(CH[q]) - 1)]; nx = p(prog[(b + 1) % 16][0] + "2"); nx -= 12 if nx > p("F2") else 0
        for j, k in enumerate((R, R + CH[q][1], R + t5, nx + (1 if nx < R else -1))): t.n("bass", B + j, .92, k, 96 - j * 3)
        if b % 4 == 3: t.n("bass", B + 2.5, .4, R + 12, 70)
        t.chord("ep", B + .5, .5, r + "3", q, 52); t.chord("ep", B + 2.5, .4, r + "3", q, 46)
        t.drums(B, {RIDE: "x..ox..ox..ox..o"[:16], CH_: "....o.......o...", KICK: "o.......-.....-.", RIM: "............-..." if b % 2 else "................"}, .72)
        if b % 8 == 7: t.drums(B, {SNARE: "..........-.o-oo"}, .7)
        if b >= 8: t.chord("gtr", B + 1, .18, r + "3", q, 62, 1); t.chord("gtr", B + 3, .18, r + "3", q, 62, 1)
        if 16 <= b < 24: t.chord("str", B, 4, r + "4", q, 56)
    for o in (0, 4): t.line("vib", o * 4, TH, 80); 
    for o in (8,): t.line("sax", o * 4, "F5:1 E5:.5 D5:1.5 -:1 | Bb4:1 D5:1 F5:1.5 E5:.5 | G5:1.5 F5:.5 E5:.5 D5:.5 C#5:1 | E5:3 -:1", 88)
    t.line("vib", 48, "A5:.5 F5:.5 D5:.5 A4:.5 -:2 | G5:.5 F5:.5 C5:.5 A4:.5 -:2 | F5:.5 D5:.5 Bb4:.5 F4:.5 -:2 | C#5:.5 E5:.5 G5:.5 Bb5:.5 A5:2", 74)
    t.line("sax", 64, TH, 92); t.line("vib", 64.5, "-:3 D5:.5 F5:.5 | -:3 C5:.5 D5:.5 | -:3 G5:.5 A5:.5 | -:2 A5:.5 G5:.5 E5:.5 C#5:.5", 62); t.line("sax", 80, TH.replace("A4:3 -:1", "A5:3 -:1"), 94)
    t.line("vib", 96, "F5:1 E5:.5 D5:1.5 -:1 | Bb4:1 D5:1 F5:1.5 E5:.5 | G5:1.5 F5:.5 E5:.5 D5:.5 C#5:1 | E5:3 -:1", 80); t.line("gtr", 112, "D4:.5 E4:.5 F4:.5 A4:.5 D5:1 -:1 | C5:.5 A4:.5 F4:.5 Eb4:.5 -:2 | D4:.5 F4:.5 Bb4:.5 D5:.5 F5:1 -:1 | E5:.5 C#5:.5 Bb4:.5 G4:.5 A4:2", 84); return t
def chase():   # surf guitar and brass, flat out
    t = T(164, 48); t.inst("bass", 34, 112, 60, 14).inst("gtr", 27, 118, 44, 90).inst("g2", 28, 84, 90, 40).inst("br", 61, 104, 72, 60).inst("tr", 56, 92, 56, 60).inst("str", 48, 78, 64, 70).inst("dr", 16, 108, 64, 34, True)
    A = [("E", "m"), ("E", "m"), ("C", "M"), ("B", "7")]; B2 = [("A", "m"), ("E", "m"), ("C", "M"), ("B", "7")]; seq = A * 4 + B2 * 2 + A * 2 + [("C", "M"), ("D", "M"), ("E", "m"), ("E", "m"), ("C", "M"), ("D", "M"), ("B", "7"), ("B", "7")] + A * 2
    RIFF = ["E3:.5 E3:.5 G3:.5 E3:.5 A3:.5 E3:.5 Bb3:.25 A3:.25 G3:.5", "E3:.5 E3:.5 G3:.5 E3:.5 B3:.5 A3:.5 G3:.5 D3:.5", "C3:.5 C3:.5 E3:.5 G3:.5 C4:.5 B3:.5 G3:.5 E3:.5", "B2:.5 D#3:.5 F#3:.5 A3:.5 B3:.5 A3:.5 F#3:.5 D#3:.5"]
    for b, (r, q) in enumerate(seq):
        B = b * 4; R = p(r + "2"); R -= 12 if R >= p("A2") else 0; full = b >= 4
        for j in range(8): t.n("bass", B + j * .5, .44, R + (12 if j in (3, 6) else 0), 100 if j % 2 == 0 else 84)
        if b < 16 or b >= 40: t.line("gtr", B, RIFF[b % 4], 104)
        if full: t.drums(B, {KICK: "x.....x.x.x.....", SNARE: "....x.o.....x..o", CH_: "x.x.x.x.x.x.x.x.", T3: "................"}, .95)
        else: t.drums(B, {T3: "x.xox.xox.xox.xo", CH_: "x...x...x...x..."}, .8)
        if b % 8 == 4: t.n("dr", B, 1, CRASH, 100)
        if b % 8 == 3: t.drums(B, {SNARE: "........xxxxXXXX", T1: "....xx..........", T2: "......xx........"}, .9)
        for j in (.5, 1.5, 2.5, 3.5):
            if full: t.chord("g2", B + j, .2, r + "3", q, 74)
        if b >= 16: t.chord("str", B, 3.9, r + "4", q, 66)
        if 8 <= b < 16 and b % 2: t.chord("br", B + 2, .3, r + "4", q, 104); t.chord("br", B + 2.75, .3, r + "4", q, 96); t.chord("br", B + 3.5, .45, r + "4", q, 112)
    M = "E5:1.5 B4:.5 C5:1 A4:1 | G4:1.5 A4:.5 B4:2 | E5:1.5 G5:.5 F#5:1 D#5:1 | B4:3 -:1"; t.line("gtr", 64, "A4:1.5 E4:.5 A4:1 C5:1 | B4:1.5 G4:.5 E4:2 | C5:1.5 E5:.5 D5:1 C5:1 | B4:2 D#5:1 F#5:1", 108); t.line("tr", 80, "A5:1.5 E5:.5 A5:1 C6:1 | B5:1.5 G5:.5 E5:2 | C5:1.5 E5:.5 D5:1 C5:1 | B4:4", 96); t.line("br", 96, M, 108); t.line("br", 112, M, 108, 0); t.line("gtr", 112, M, 100, 12)
    t.line("tr", 128, "G5:3 E5:1 | F#5:3 A5:1 | G5:2 E5:2 | B5:4 | G5:3 E5:1 | F#5:3 A5:1 | B5:4 | D#6:2 B5:2", 100); t.line("br", 128, "E4:4 | D4:4 | E4:4 | G4:4 | E4:4 | D4:4 | F#4:4 | A4:4", 96); return t
def sneak():   # creeping about inside a very big plane
    t = T(112, 32); t.inst("bass", 38, 104, 64, 20).inst("piz", 45, 104, 48, 70).inst("mar", 12, 78, 84, 60).inst("str", 44, 62, 64, 90).inst("low", 43, 84, 40, 60).inst("cl", 71, 84, 74, 70).inst("dr", 48, 84, 64, 50, True)
    seq = [("D", "m"), ("D", "m"), ("Bb", "M"), ("A", "7"), ("D", "m"), ("G", "m"), ("E", "o"), ("A", "7")] * 4
    for b, (r, q) in enumerate(seq):
        B = b * 4; R = p(r + "2"); R -= 12 if R >= p("G2") else 0
        for j, (o, v) in enumerate(((0, 100), (0, 50), (12, 66), (0, 80), (0, 48), (7, 72), (0, 88), (12, 56))): t.n("bass", B + j * .5, .32, R + o, v)
        c = CH[q]; pt = [0, 1, 2, 1, 3 % len(c), 2, 1, 2]
        for j, k in enumerate(pt):
            if (b // 4) % 4 != 0 or j % 2 == 0: t.n("mar", B + j * .5, .3, p(r + "4") + c[k % len(c)] + (12 if j == 4 else 0), 62 if j % 4 else 76)
        t.drums(B, {KICK: "x.......o.x.....", RIM: "....x.......x..-", SHAKE: "-.o-..o--.o-..o-", CONGL: "..............o." if b % 2 else "......o........."}, .85)
        if b >= 8: t.chord("str", B, 4, r + "4", q, 50 + (b % 8) * 2)
        if b % 4 == 3: t.n("low", B + 2, 2, R, 90); t.n("low", B + 3.5, .5, R + 1, 96)
    for o in (4, 12, 20): t.line("piz", o * 4, TH, 100, 0 if o != 20 else 12)
    for o in (16, 28): t.line("cl", o * 4, "D4:.5 F4:.5 A4:1 G#4:1 A4:1 | G4:1.5 F4:.5 D4:2 | E4:.5 G4:.5 Bb4:1 A4:1 G4:1 | A4:3 C#4:1", 84)
    return t
def sky():   # on top of the clouds
    t = T(138, 40); t.inst("bass", 33, 104, 60, 20).inst("hrn", 60, 118, 50, 80).inst("tr", 56, 96, 76, 70).inst("str", 48, 100, 64, 80).inst("spi", 45, 84, 84, 50).inst("choir", 52, 70, 64, 90).inst("tim", 47, 108, 64, 70).inst("harp", 46, 70, 96, 80).inst("dr", 48, 104, 64, 60, True)
    A = [("D", "M"), ("B", "m"), ("G", "M"), ("A", "M")]; B2 = [("G", "M"), ("A", "M"), ("F#", "m"), ("B", "m"), ("G", "M"), ("E", "m"), ("A", "s"), ("A", "M")]; seq = A * 2 + A * 2 + B2 + A * 2 + B2
    for b, (r, q) in enumerate(seq):
        B = b * 4; R = p(r + "2"); R -= 12 if R >= p("G2") else 0; c = CH[q]; big = b >= 8
        for j in range(8): t.n("bass", B + j * .5, .45, R + (12 if j == 7 else 0), 92 if j % 2 == 0 else 74)
        for j in range(16): t.n("spi", B + j * .25, .22, p(r + "4") + c[(j * 2) % 3] + (12 if j % 4 == 3 else 0), 84 if j % 4 == 0 else 58)
        t.chord("str", B, 3.95, r + "4", q, 78)
        if big: t.chord("choir", B, 4, r + "4", q, 66)
        t.drums(B, {KICK: "x.....x.o.x.....", SNARE: "....x.......x.oo" if b % 4 == 3 else "....x.......x...", CH_: "o-o-o-o-o-o-o-o-", TAMB: "....o.......o..."} if big else {KICK: "x.......x.......", SHAKE: "o-o-o-o-o-o-o-o-"}, .85)
        if b % 8 == 0 and big: t.n("dr", B, 1, CRASH, 104)
        t.n("tim", B, 1, R + 12 if R + 12 < 50 else R, 96)
        if b % 4 == 3: [t.n("tim", B + 2 + j * .25, .25, p("A2"), 70 + j * 6) for j in range(8)]
        if not big: [t.n("harp", B + j * .5, 1, p(r + "4") + (list(c) + [x + 12 for x in c])[j % 6], 66) for j in range(8)]
    M = "D5:1.5 A4:.5 B4:1 G4:1 | F#4:1.5 G4:.5 A4:2 | D5:1.5 F#5:.5 E5:1 C#5:1 | A4:3 -:1"; t.line("hrn", 0, M, 100, -12); t.line("hrn", 16, M, 104, 0); t.line("hrn", 32, M, 110); t.line("tr", 48, M, 100); t.line("hrn", 48, M, 100, -12)
    X = "B4:1 D5:1 G5:2 | A5:1.5 G5:.5 E5:2 | F#5:1.5 E5:.5 C#5:1 A4:1 | D5:3 -:1 | B4:1 D5:1 G5:2 | B5:1.5 A5:.5 G5:1 E5:1 | D5:2 E5:2 | E5:1 C#5:1 A4:2"; t.line("tr", 64, X, 100); t.line("hrn", 64, X, 100, -12); t.line("hrn", 96, M, 112); t.line("tr", 112, M, 104); t.line("hrn", 112, M, 104, -12); t.line("tr", 128, X, 106); t.line("hrn", 128, X, 108, -12); return t
def boss():   # something very large has just stood up
    t = T(148, 40); t.inst("bass", 38, 108, 64, 10).inst("dg", 30, 82, 44, 30).inst("dg2", 29, 74, 88, 30).inst("br", 61, 110, 64, 60).inst("tb", 57, 108, 52, 50).inst("str", 48, 92, 70, 60).inst("spi", 44, 74, 84, 60).inst("tim", 47, 112, 64, 60).inst("choir", 52, 84, 64, 80).inst("dr", 16, 112, 64, 34, True)
    seq = [("D", "m")] * 3 + [("Eb", "M")] + [("D", "m")] * 2 + [("Bb", "M"), ("A", "7")]; seq = seq * 2 + [("G", "m"), ("D", "m"), ("Eb", "M"), ("A", "7")] * 2 + seq + [("Bb", "M"), ("C", "M"), ("D", "m"), ("D", "m"), ("Bb", "M"), ("C", "M"), ("Eb", "M"), ("A", "7")]
    G = "x.xx.x.xx.xx.x.x"
    for b, (r, q) in enumerate(seq):
        B = b * 4; R = p(r + "2"); R -= 12 if R >= p("G2") else 0
        for j, c in enumerate(G):
            if c == "x": t.n("bass", B + j * .25, .2, R, 104); (t.n("dg", B + j * .25, .2, R + 12, 92), t.n("dg", B + j * .25, .2, R + 19, 88), t.n("dg2", B + j * .25, .2, R + 12, 80)) if b >= 4 else 0
        if b >= 4: t.drums(B, {KICK: "x..x..x.x..x..x.", SNARE: "....X.......X..o", CH_ if b < 24 else RIDE: "x.o.x.o.x.o.x.o.", T3: "x.......x......." if b % 2 else "................"}, .95)
        else: t.drums(B, {T3: "x..x..x.x..x.xxx", KICK: "x.......x......."}, 1)
        if b % 8 == 4: t.n("dr", B, 1, CRASH, 110)
        if b % 8 == 7: t.drums(B, {SNARE: "........xxxxXXXX", T1: "....xx..........", T3: "......xx........"}, .9)
        t.n("tim", B, .9, R + 12, 110); t.n("tim", B + 2.5, .4, R + 12, 88)
        for j in range(8): t.n("spi", B + j * .5, .45, p(r + "5") + CH[q][[0, 1, 2, 1][j % 4] % len(CH[q])], 66)
        if 16 <= b < 24 or b >= 32: t.chord("choir", B, 4, r + "4", q, 90); t.chord("str", B, 3.9, r + "4", q, 90)
        if b < 16 and b % 4 == 3: t.chord("br", B, .4, r + "4", q, 116); t.chord("br", B + 1.5, .4, r + "4", q, 112); t.chord("br", B + 3, .8, r + "4", q, 120)
    L = "D4:1.5 A3:.5 Bb3:1 G3:1 | F3:1.5 G3:.5 A3:2 | D4:1.5 F4:.5 E4:1 D4:1 | Eb4:3 -:1"; t.line("tb", 16, L, 112); t.line("tb", 32, L, 114); t.line("br", 48, L, 108, 12); t.line("tb", 48, L, 112)
    t.line("br", 64, "G4:3 Bb4:1 | A4:2 F4:2 | G4:1.5 Bb4:.5 Eb5:2 | C#5:2 A4:2 | G4:3 Bb4:1 | A4:2 D5:2 | Eb5:2 G5:2 | E5:2 C#5:2", 112); t.line("tb", 96, L, 116); t.line("br", 96, L, 110, 12); t.line("tb", 112, L, 116); t.line("br", 128, "D5:3 F5:1 | E5:3 G5:1 | F5:2 D5:2 | A5:4 | D5:3 F5:1 | E5:3 G5:1 | G5:2 Bb5:2 | A5:2 C#5:2", 114); return t
def vale():   # the man who stole the sky: a waltz that has lost its manners
    t = T(126, 32); t.beats = 32 * 3; t.inst("bass", 43, 112, 50, 40).inst("org", 19, 74, 64, 70).inst("str", 48, 100, 70, 70).inst("br", 61, 104, 60, 60).inst("harp", 6, 84, 86, 50).inst("choir", 52, 84, 64, 80).inst("tim", 47, 112, 64, 60).inst("vl", 40, 100, 76, 70).inst("dr", 48, 100, 64, 50, True)
    seq = [("D", "m"), ("D", "m"), ("G", "m"), ("G", "m"), ("E", "o"), ("A", "7"), ("D", "m"), ("A", "7")] * 2 + [("Bb", "M"), ("F", "M"), ("G", "m"), ("D", "m"), ("Eb", "M"), ("Bb", "M"), ("E", "o"), ("A", "7")] + [("D", "m"), ("D", "m"), ("G", "m"), ("G", "m"), ("Eb", "M"), ("A", "7"), ("D", "m"), ("A", "7")]
    for b, (r, q) in enumerate(seq):
        B = b * 3; R = p(r + "2"); R -= 12 if R >= p("G2") else 0; t.n("bass", B, .9, R, 112); t.n("tim", B, .8, R + 12, 100)
        for j in (1, 2): t.chord("harp", B + j, .4, r + "4", q, 84); t.chord("str", B + j, .5, r + "3", q, 76)
        for j in range(6): t.n("harp", B + j * .5, .3, p(r + "5") + CH[q][j % 3], 56)
        if b >= 8: t.chord("choir", B, 3, r + "4", q, 84); t.chord("org", B, 3, r + "3", q, 74); t.drums(B, {KICK: "x.....o.....", SNARE: "....o...x.o.", CH_: "x.o.x.o.x.o."}, .8)
        if b % 8 == 0 and b: t.n("dr", B, 1, CRASH, 100)
        if b >= 16 and b % 4 == 3: t.chord("br", B, .4, r + "4", q, 112); t.chord("br", B + 2, .8, r + "4", q, 112)
    V = "D5:2 A4:1 | Bb4:1 A4:1 G4:1 | Bb4:2 D5:1 | G5:3 | G5:1 F5:1 E5:1 | C#5:2 E5:1 | D5:3 | A4:3"; t.line("vl", 0, V, 100); t.line("vl", 24, V, 104); t.line("br", 24, V, 96, -12); t.line("vl", 48, "F5:2 D5:1 | C5:2 A4:1 | Bb4:1 D5:1 G5:1 | F5:3 | G5:2 Eb5:1 | F5:2 D5:1 | E5:1 G5:1 Bb5:1 | A5:3", 106); t.line("br", 72, V, 112, -12); t.line("vl", 72, V, 108, 12); t.line("br", 72, V, 108); return t
def home():   # after it's all over
    t = T(84, 16); t.inst("pn", 0, 100, 60, 60).inst("str", 49, 92, 64, 90).inst("fl", 73, 88, 78, 80).inst("hrn", 60, 92, 48, 80).inst("bass", 32, 92, 60, 30).inst("harp", 46, 76, 90, 80).inst("dr", 40, 60, 64, 40, True)
    seq = [("D", "M"), ("B", "m"), ("G", "M"), ("A", "M"), ("D", "M"), ("F#", "m"), ("G", "M"), ("A", "7")] * 2
    for b, (r, q) in enumerate(seq):
        B = b * 4; c = CH[q]; R = p(r + "2"); R -= 12 if R >= p("G2") else 0; t.n("bass", B, 1.9, R, 80); t.n("bass", B + 2, 1.9, R + 7, 70); [t.n("pn", B + j * .5, .9, p(r + "3") + (list(c) + [x + 12 for x in c])[[0, 2, 3, 4, 5, 4, 3, 2][j] % (2 * len(c))], 70 if j % 4 == 0 else 54) for j in range(8)]
        if b >= 4: t.chord("str", B, 4, r + "4", q, 62)
        if b >= 8: t.drums(B, {SHAKE: "-.o.-.o.-.o.-.o.", KICK: "o.......o.......", RIM: "....-.......-..."}, .7)
    M = "D5:1.5 A4:.5 B4:1 G4:1 | F#4:1.5 G4:.5 A4:2 | D5:1.5 F#5:.5 E5:1 C#5:1 | A4:3 -:1"; t.line("pn", 0, M, 88); t.line("fl", 16, "D5:1.5 A4:.5 B4:1 D5:1 | C#5:1.5 A4:.5 F#4:2 | B4:1.5 D5:.5 G5:1 F#5:1 | E5:4", 84); t.line("fl", 32, M, 88, 12); t.line("hrn", 32, M, 84, -12); t.line("fl", 48, "D6:1.5 A5:.5 B5:1 D6:1 | C#6:1.5 A5:.5 F#5:2 | B5:1.5 A5:.5 G5:1 E5:1 | A5:4", 86); t.line("hrn", 48, "F#4:4 | A4:4 | G4:4 | E4:4", 80); return t
if __name__ == "__main__":
    F = {1: [0, []], 2: [0, []]}; L = {}
    for f in (gala, chase, sneak, sky, boss, vale, home):
        n = f.__name__; y = f().render(n); mp = f"/tmp/mu/{n}_.wav"; w = wave.open(mp, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32000).astype("<i2").tobytes()); w.close(); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp, "-c:a", "libmp3lame", "-b:a", "112k", OUT + n + ".mp3"], check=True)
        pre = y[-SR // 2:]; post = y[:SR // 2]; k = 1 if n in ("gala", "chase", "sneak", "vale") else 2; pos = F[k][0]; F[k][1] += [pre, y, post, np.zeros((SR // 2, 2))]; L[n] = [k, round((pos + SR // 2) / SR, 4), round((pos + SR // 2 + len(y)) / SR, 4)]; F[k][0] += len(y) + SR * 3 // 2; print(n, round(len(y) / SR, 1), "s, peak", round(float(np.abs(y).max()), 2), "rms", round(float(np.sqrt((y ** 2).mean())), 3))
    for k, (pos, al) in F.items():   # Roblox: two long files, each piece with a little of itself before and after so the loop has no gap
        a = np.vstack(al); w = wave.open("/tmp/mu/all.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a * 32000).astype("<i2").tobytes()); w.close(); subprocess.run(f"ffmpeg -y -loglevel error -i /tmp/mu/all.wav -c:a libvorbis -q:a 5 /tmp/mu/SkyhookMusic{k}.ogg", shell=True, check=True); print(k, round(len(a) / SR), "s")
    json.dump(L, open("/tmp/mu/loops.json", "w")); print(L)
