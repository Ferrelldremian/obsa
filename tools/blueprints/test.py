# Runs the gadget code in games/blueprints/code against pretend hardware. python3 tools/blueprints/test.py
# It proves the programs run and react as described. It does NOT prove that real parts behave the same.
import sys, types, time as T, random, os, json, tempfile, io
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.join(HERE, "../../games/blueprints/code/")
class Stop(Exception): pass
class W: pass          # the pretend world
def world():
    w = W(); w.us = 0; w.end = 60_000_000; w.pins = {}; w.out = []; w.screens = []; w.ir = None; w.sent = []; w.dist = lambda t: 50; w.pots = {}; w.tag = b"\x04\xa2\x19\x7f"; w.typed = []; w.spi = []; w.net = True; w.pixels = []; w.press = []; return w
w = world()
def tick(us):
    w.us += us
    if w.us > w.end: raise Stop
def fakes():
    m = types.ModuleType("machine")
    class Pin:
        IN, OUT, PULL_UP = 0, 1, 2
        def __init__(s, n, mode=0, pull=None, value=None): s.n = n; s.v = value or 0; s.pull = pull; s.mode = mode
        def value(s, v=None):
            if v is not None: s.v = v; w.out.append((w.us, "pin", s.n, v)); return
            tick(4)
            if w.ir and s.n == w.ir[0]:
                t = w.us - w.ir[1]
                if t < 0: return 1
                for i, d in enumerate(w.ir[2]):
                    if t < d: return i & 1
                    t -= d
                return 1
            if s.pull == 2: return 0 if any(n == s.n and a <= w.us < b for n, a, b in w.press) else 1
            return s.v
        def on(s): s.value(1)
        def off(s): s.value(0)
    class PWM:
        def __init__(s, pin, freq=None): s.n = pin.n
        def freq(s, f): assert 7 < f < 40_000_000; w.out.append((w.us, "freq", s.n, f))
        def duty_u16(s, d): assert 0 <= d <= 65535 and isinstance(d, int), d; w.out.append((w.us, "duty", s.n, d))
        def duty_ns(s, d): assert 500_000 <= d <= 2_500_000 and isinstance(d, int), d; w.out.append((w.us, "ns", s.n, d))
    class ADC:
        ATTN_11DB = 3
        def __init__(s, pin, atten=0): s.n = pin.n
        def read_u16(s): return int(w.pots.get(s.n, 32768) + random.randint(-200, 200))
    class I2C:                                             # with a pretend PN532 at 0x24
        def __init__(s, *a, **k): s.q = []; s.asleep = True
        def writeto(s, addr, b):
            assert addr == 0x24
            if s.asleep: s.asleep = False; raise OSError(19)
            assert b[:3] == b"\0\0\xff" and (b[3] + b[4]) & 255 == 0 and b[5] == 0xd4 and (sum(b[5:5 + b[3]]) + b[5 + b[3]]) & 255 == 0 and b[-1] == 0 and len(b) == b[3] + 7, b
            cmd = b[6]; data = b""
            if cmd == 0x4a: data = b"\0" if not w.tag else bytes([1, 1, 0, 4, 8, len(w.tag)]) + w.tag
            body = bytes([0xd5, cmd + 1]) + data
            s.q = [b"\1\0\0\xff\0\xff\0", b"\1\0\0\xff" + bytes([len(body), -len(body) & 255]) + body + bytes([-sum(body) & 255, 0])]
        def readfrom(s, addr, n):
            tick(100)
            if n == 1: return b"\1" if s.q else b"\0"
            return (s.q.pop(0) + b"\0" * 40)[:n]
    class SPI:
        def __init__(s, *a, **k): pass
        def write(s, b): w.spi.append(bytes(b))
    def pulse(pin, level, limit):
        d = w.dist(w.us, pin.n); tick(int(min(d * 58, limit))); return int(d * 58) if d * 58 < limit else -1
    m.Pin, m.PWM, m.ADC, m.I2C, m.SPI, m.time_pulse_us = Pin, PWM, ADC, I2C, SPI, pulse
    t = types.ModuleType("time"); t.sleep = lambda s: tick(int(s * 1e6)); t.sleep_ms = lambda s: tick(s * 1000); t.sleep_us = lambda s: tick(s); t.ticks_ms = lambda: w.us // 1000; t.ticks_diff = lambda a, b: a - b
    def tus(): tick(2); return w.us
    t.ticks_us = tus
    fb = types.ModuleType("framebuf"); fb.MONO_HLSB = 0
    class FB:
        def __init__(s, buf=None, W=128, H=64, f=0): s.W, s.H = W, H; s.lines = []; s.buf = buf; s.dots = 0
        def fill(s, c): s.lines = []; s.dots = 0
        def text(s, x, a, b, c=1): assert isinstance(x, str); s.lines.append(x)
        def _i(s, *v):
            assert all(isinstance(q, int) for q in v), v; s.dots += 1
        def pixel(s, x, y, c): s._i(x, y)
        def line(s, *v): s._i(*v)
        def fill_rect(s, *v): s._i(*v)
        rect = fill_rect
        def vline(s, *v): s._i(*v)
        def show(s): tick(3000); w.screens.append((w.us, list(s.lines), s.dots))
    fb.FrameBuffer = FB; o = types.ModuleType("ssd1306"); o.SSD1306_I2C = lambda W, H, i: FB(None, W, H)
    n = types.ModuleType("network"); n.STA_IF = 0
    class WLAN:
        def __init__(s, i): s.c = False
        def active(s, v): pass
        def isconnected(s): return s.c
        def connect(s, a, b): s.c = w.net
        def scan(s): tick(2_000_000); return [(b"Home", b"", 6, -48, 3, 0), (b"", b"", 11, -80, 3, 1), (b"Neighbour with a long name", b"", 1, -66, 3, 0)]
    n.WLAN = WLAN
    e = types.ModuleType("esp32")
    class RMT:
        def __init__(s, ch, **k): assert k["tx_carrier"][0] == 38000
        def write_pulses(s, d, l): assert all(0 < x < 32768 for x in d) and l == 1; w.sent.append(d)
    e.RMT = RMT
    np = types.ModuleType("neopixel")
    class NeoPixel(list):
        def __init__(s, pin, k): super().__init__([(0, 0, 0)] * k)
        def write(s): w.pixels.append((w.us, sum(1 for x in s if any(x))))
    np.NeoPixel = NeoPixel
    r = types.ModuleType("requests")
    class R:
        def __init__(s): w.visits += 7
        def json(s): return {"data": [{"visits": w.visits, "playing": 3}]}
        def close(s): pass
    def get(u):
        assert "universeIds=" in u
        if not w.net: raise OSError(1)
        return R()
    r.get = get; w.visits = 1000
    b = types.ModuleType("board")
    for i in range(29): setattr(b, "GP%d" % i, i)
    k = types.ModuleType("keypad"); u = types.ModuleType("usb_hid"); u.devices = []
    class Ev: pass
    class Keys:
        def __init__(s, pins, **kw): assert len(set(pins)) == 9; s.i = 0; s.events = s
        def get(s):
            s.i += 1
            if s.i > 18: raise Stop
            e = Ev(); e.key_number = (s.i - 1) // 2; e.pressed = s.i % 2 == 1; return e
    k.Keys = Keys; mods = {"machine": m, "time": t, "framebuf": fb, "ssd1306": o, "network": n, "esp32": e, "neopixel": np, "requests": r, "board": b, "keypad": k, "usb_hid": u}
    class KC: CONTROL, ALT, C, V, Z, S, F, TAB = "ctrl alt c v z s f tab".split()
    for name, attr, val in (("adafruit_hid", None, None), ("adafruit_hid.keyboard", "Keyboard", lambda d: types.SimpleNamespace(send=lambda *a: w.typed.append(a))), ("adafruit_hid.keyboard_layout_us", "KeyboardLayoutUS", lambda kb: types.SimpleNamespace(write=w.typed.append)), ("adafruit_hid.keycode", "Keycode", KC)):
        x = types.ModuleType(name); attr and setattr(x, attr, val); mods[name] = x
    return mods
def run(name, setup):
    global w; w = world(); setup(w); mods = fakes(); old = {k: sys.modules.get(k) for k in mods}; sys.modules.update(mods); here = os.getcwd(); os.chdir(tempfile.mkdtemp())
    if setup.__name__ == "again": json.dump([[9000, 4500] * 8, None, None, None], open("remote.json", "w"))
    try: exec(compile(open(CODE + name + ".py").read(), name, "exec"), {"__name__": "__main__"})
    except Stop: pass
    finally:
        os.chdir(here)
        for k, v in old.items():
            if v is None: sys.modules.pop(k, None)
            else: sys.modules[k] = v
    return w
def presses(l, first=500, gap=600): return [(pin, (first + i * gap) * 1000, (first + i * gap + 120) * 1000) for i, pin in enumerate(l)]
UP, DOWN, OK, BACK = 10, 11, 13, 14; fails = 0
def check(what, good, more=""):
    global fails; fails += not good; print("ok  " if good else "FAIL", what, more if not good else "")
seen = lambda w, s: any(s in l for _, ls, _ in w.screens for l in ls)
NEC = [9000, 4500] + [560, 560, 560, 1690] * 16 + [560]
def learn(w): w.press = presses([OK, OK, DOWN, OK]); w.ir = (4, 4_000_000, NEC); w.end = 9_000_000
r = run("pocket", learn); check("multitool learns a remote", seen(r, "Learned") and seen(r, "Slot 1 ready"))
def again(w): w.press = presses([OK, OK, OK]); w.end = 6_000_000
r = run("pocket", again); check("multitool sends it again", len(r.sent) == 1 and r.sent[0][0] == 9000)
def tag(w): w.press = presses([DOWN, OK]); w.end = 5_000_000
r = run("pocket", tag); check("multitool reads a tag number", seen(r, "04 A2 19 7F"), r.screens[-1])
def notag(w): tag(w); w.tag = None
r = run("pocket", notag); check("multitool waits without a tag", seen(r, "Hold a tag here") and not seen(r, "Number:"))
def wifi(w): w.press = presses([DOWN, DOWN, OK]); w.end = 9_000_000
r = run("pocket", wifi); check("multitool lists the Wi-Fi", seen(r, "Home      6  -48") and seen(r, "hidden"), r.screens[-1])
def pw(w): w.press = presses([UP, OK, OK, OK]); w.end = 5_000_000
r = run("pocket", pw); p = {l[2] for _, l, _ in r.screens if l[0] == "PASSWORD"}; check("multitool makes new passwords of 16", len(p) == 3 and all(len(x) == 16 for x in p), p)
def wall(w): w.dist = lambda t, n: 42 if t % 3_000_000 < 1_500_000 else 400; w.end = 20_000_000
r = run("radar", wall); ns = [x[3] for x in r.out if x[1] == "ns"]; check("radar sweeps and draws", min(ns) == 700_000 and max(ns) == 2_300_000 and seen(r, "42"), (min(ns), max(ns)))
r = run("macro", lambda w: None); check("keypad sends all nine keys", len(r.typed) == 9 and r.typed[0] == ("ctrl", "c") and r.typed[6] == "print()", r.typed)
def game(w): w.press = [(12, 400_000, 500_000)] + [(12, i * 400_000, i * 400_000 + 300_000) for i in range(2, 900)] + [(10 + i % 2, i * 700_000, i * 700_000 + 600_000) for i in range(1, 500)]; w.end = 300_000_000
random.seed(4); r = run("console", game); check("console: a whole game", seen(r, "METEOR") and seen(r, "GAME OVER") and max(int(l[0]) for _, l, _ in r.screens if l[0].isdigit()) > 5)
def road(w): w.press = [(20, 500_000, 600_000)]; w.dist = lambda t, n: 15 if 4_000_000 < t < 5_000_000 else 40 if 3_000_000 < t < 4_000_000 else 200; w.end = 9_000_000
r = run("rover", road); d = [(t, p, v) for t, k, p, v in r.out if k == "duty" and v]; check("rover drives, slows down, backs off", any(v == 52400 for _, p, v in d) and any(v == 32750 and p in (6, 8) for _, p, v in d) and any(p == 7 and v == 39300 for _, p, v in d) and all(t > 500_000 for t, _, _ in d))
def arm(w): w.press = [(26, 1_000_000, 1_100_000), (26, 3_000_000, 3_100_000), (27, 4_000_000, 4_100_000), (27, 8_000_000, 8_100_000)]; w.pots = {32: 60000, 33: 3000, 34: 30000, 35: 60000}; w.end = 9_000_000
r = run("arm", arm); n = [t for t, k, p, v in r.out if k == "ns" and 4_200_000 < t < 7_900_000]; led = [v for t, k, p, v in r.out if k == "pin" and p == 2]; check("arm copies, records and plays", len(n) > 300 and led[:2] == [True, False], (len(n), led))
def air(w): w.dist = lambda t, n: (400 if t < 1_000_000 else 5 + (t - 1_000_000) / 100_000) if n == 11 else 10; w.end = 6_000_000
r = run("synth", air); f = [v for t, k, p, v in r.out if k == "freq"]; check("synth climbs through eight notes", f == [262, 294, 330, 392, 440, 523, 587, 659], f)
r = run("counter", lambda w: setattr(w, "end", 200_000_000)); check("counter writes to the blocks", len(r.spi) > 1000 and all(len(x) == 2 and x[0] < 16 for x in r.spi))
def off(w): w.net = False; w.end = 90_000_000
r = run("counter", off); check("counter survives without Wi-Fi", len(r.spi) > 100)
print(fails, "fails"); sys.exit(bool(fails))
