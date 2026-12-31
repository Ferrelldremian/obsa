# Runs the gadget code in games/blueprints/code against pretend hardware. python3 tools/blueprints/test.py
# It proves the programs run and react as described. It does NOT prove that real parts behave the same.
import sys, types, time as T, random, os, json, tempfile, io
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.join(HERE, "../../games/blueprints/code/")
class Stop(Exception): pass
class W: pass          # the pretend world
def world():
    w = W(); w.us = 0; w.end = 60_000_000; w.pins = {}; w.out = []; w.screens = []; w.ir = None; w.sent = []; w.dist = lambda t: 50; w.pots = {}; w.tag = b"\x04\xa2\x19\x7f"; w.typed = []; w.spi = []; w.net = True; w.pixels = []; w.press = []; w.radio = None; w.nets = None; w.adverts = []; w.ask = []; w.replies = []; w.gyro = lambda i: (0, 0, 0); w.mpu = lambda t: ((0, 0, 0), (0, 0, 0)); w.light = None; w.typing = []; w.strips = []; w.beam = False; w.block = lambda t: False; return w
w = world()
def tick(us):
    w.us += us
    while w.adverts and w.adverts[0][0] <= w.us and getattr(w, "hear", None): w.hear(5, w.adverts.pop(0)[1])
    if w.us > w.end: raise Stop
def fakes():
    m = types.ModuleType("machine")
    class Pin:
        IN, OUT, PULL_UP = 0, 1, 2
        def __init__(s, n, mode=0, pull=None, value=None): s.n = n; s.v = value or 0; s.pull = pull; s.mode = mode
        def value(s, v=None):
            if v is not None:
                s.v = v; w.out.append((w.us, "pin", s.n, v))
                if w.radio and s.n == 5: w.radio.first = True
                return
            tick(4)
            if w.ir and s.n == w.ir[0]:
                t = w.us - w.ir[1]
                if t < 0: return 1
                for i, d in enumerate(w.ir[2]):
                    if t < d: return i & 1
                    t -= d
                return 1
            if w.beam and s.n == 4: return 0 if w.duty.get(5) and not w.block(w.us) else 1
            if s.pull == 2: return 0 if any(n == s.n and a <= w.us < b for n, a, b in w.press) else 1
            return s.v
        def on(s): s.value(1)
        def off(s): s.value(0)
    class PWM:
        def __init__(s, pin, freq=None, duty_u16=0, invert=False): s.n = pin.n; w.duty = getattr(w, "duty", {}); w.inv = getattr(w, "inv", {}); w.inv[pin.n] = invert
        def freq(s, f): assert 7 < f < 40_000_000; w.out.append((w.us, "freq", s.n, f))
        def duty_u16(s, d): assert 0 <= d <= 65535 and isinstance(d, int), d; w.duty[s.n] = d; w.out.append((w.us, "duty", s.n, d))
        def duty_ns(s, d): assert 500_000 <= d <= 2_500_000 and isinstance(d, int), d; w.out.append((w.us, "ns", s.n, d))
    class ADC:
        ATTN_11DB = 3
        def __init__(s, pin, atten=0): s.n = pin.n
        def read_u16(s):
            tick(20)
            if w.light: return w.light(w.us)
            return int(w.pots.get(s.n, 32768) + random.randint(-200, 200))
    class I2C:                                             # with a pretend PN532 at 0x24
        def __init__(s, *a, **k): s.q = []; s.asleep = True
        def writeto_mem(s, addr, reg, b): assert addr == 0x68 and isinstance(b, bytes) and len(b) == 1; w.regs = getattr(w, "regs", {}); w.regs[reg] = b[0]
        def readfrom_mem(s, addr, reg, n):
            assert addr == 0x68 and w.regs[0x6B] == 0; tick(200); acc, gyro = w.mpu(w.us)
            raw = [int(a * {0: 16384, 0x18: 2048}[w.regs.get(0x1C, 0)]) for a in acc] + [0] + [int(g * {0: 131, 0x18: 16.4}[w.regs.get(0x1B, 0)]) for g in gyro]
            return b"".join((max(-32768, min(32767, v)) & 65535).to_bytes(2, "big") for v in raw)[reg - 0x3B:][:n]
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
        def write(s, b):
            w.spi.append(bytes(b))
            if w.radio: w.radio.write(bytes(b))
        def read(s, n): return w.radio.read(n)
    def pulse(pin, level, limit):
        d = w.dist(w.us, pin.n); tick(int(min(d * 58, limit))); return int(d * 58) if d * 58 < limit else -1
    class TouchPad:
        def __init__(s, pin): assert pin.n in (0, 2, 4, 12, 13, 14, 15, 27, 32, 33); s.n = pin.n
        def read(s):
            tick(500)
            if random.random() < .02: raise ValueError
            return w.leaf(w.us, s.n)
    m.TouchPad = TouchPad; m.Pin, m.PWM, m.ADC, m.I2C, m.SPI, m.time_pulse_us = Pin, PWM, ADC, I2C, SPI, pulse
    t = types.ModuleType("time"); t.sleep = lambda s: tick(int(s * 1e6)); t.sleep_ms = lambda s: tick(s * 1000); t.sleep_us = lambda s: tick(s); t.time = lambda: 830_000_000 + w.us // 1_000_000; t.localtime = T.gmtime
    def tms(): tick(3); return w.us // 1000
    t.ticks_ms = tms; t.ticks_diff = lambda a, b: a - b
    def tus(): tick(2); return w.us
    t.ticks_us = tus
    fb = types.ModuleType("framebuf"); fb.MONO_HLSB = 0
    class FB:
        def __init__(s, buf=None, W=128, H=64, f=0): s.W, s.H = W, H; s.lines = []; s.buf = buf; s.dots = 0
        def fill(s, c): s.lines = []; s.dots = 0
        def text(s, x, a, b, c=1): assert isinstance(x, str); s.lines.append(x)
        def _i(s, *v):
            assert all(isinstance(q, int) for q in v), v; s.dots += 1
        def pixel(s, x, y, c=None):
            if c is None: return 1 if s.lines and (x * 3 + y) % 4 == 0 else 0
            s._i(x, y)
        def write_cmd(s, c): assert 0 <= c < 256
        def line(s, *v): s._i(*v)
        def fill_rect(s, *v): s._i(*v)
        rect = fill_rect
        def vline(s, *v): s._i(*v)
        def show(s): tick(3000); w.screens.append((w.us, list(s.lines), s.dots))
    fb.FrameBuffer = FB; o = types.ModuleType("ssd1306"); o.SSD1306_I2C = lambda W, H, i: FB(None, W, H)
    n = types.ModuleType("network"); n.STA_IF = 0; n.AP_IF = 1
    class WLAN:
        def __init__(s, i): s.c = False
        def active(s, v): pass
        def isconnected(s): return s.c
        def connect(s, a, b): s.c = w.net
        def status(s, q): assert q == "rssi" and s.c; return w.rssi(w.us)
        def config(s, **k): assert len(k["key"]) >= 8 and k["security"] == 3
        def scan(s):
            tick(2_000_000)
            if w.nets: return w.nets(w.us)
            return [(b"Home", b"", 6, -48, 3, 0), (b"", b"", 11, -80, 3, 1), (b"Neighbour with a long name", b"", 1, -66, 3, 0)]
    n.WLAN = WLAN
    e = types.ModuleType("esp32")
    class RMT:
        def __init__(s, ch, **k): assert k["tx_carrier"][0] == 38000
        def write_pulses(s, d, l): assert all(0 < x < 32768 for x in d) and l == 1; w.sent.append(d)
    e.RMT = RMT
    np = types.ModuleType("neopixel")
    class NeoPixel(list):
        def __init__(s, pin, k): super().__init__([(0, 0, 0)] * k)
        def write(s): w.pixels.append((w.us, sum(1 for x in s if any(x)))); w.strips.append((w.us, [any(x) for x in s]))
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
    bt = types.ModuleType("bluetooth")
    class BLE:
        def active(s, v): pass
        def irq(s, f): s.f = f; w.hear = f
        def gap_scan(s, a, b, c): assert c <= b
    bt.BLE = BLE; cr = types.ModuleType("cryptolib")
    class aes:
        def __init__(s, key, mode, iv):
            from cryptography.hazmat.primitives.ciphers import Cipher, algorithms as A, modes as M
            assert mode == 2 and len(key) == 16 and len(iv) == 16; s.c = Cipher(A.AES(key), M.CBC(iv))
        def encrypt(s, d): assert len(d) % 16 == 0; return s.c.encryptor().update(d)
        def decrypt(s, d): return s.c.decryptor().update(d)
    cr.aes = aes; so = types.ModuleType("socket"); so.SOL_SOCKET = so.SO_REUSEADDR = 1
    class Sock:
        def __init__(s, q=None): s.q = q
        def setsockopt(s, *a): pass
        def bind(s, a): pass
        def listen(s, n): pass
        def settimeout(s, t): pass
        def accept(s):
            tick(50_000)
            if w.ask: return Sock(list(w.ask.pop(0))), None
            raise OSError(110)
        def recv(s, n): return s.q.pop(0) if s.q else b""
        def sendall(s, b): w.replies.append(b)
        def close(s): pass
    so.socket = Sock
    dio = types.ModuleType("digitalio"); dio.Pull = types.SimpleNamespace(UP=1)
    class DIO:
        def __init__(s, pin): s.p = Pin(pin, 0, 2)
        def switch_to_input(s, pull): assert pull == 1
        value = property(lambda s: bool(s.p.value()))
    dio.DigitalInOut = DIO; bio = types.ModuleType("busio"); bio.I2C = lambda scl, sda: (scl, sda); mpu = types.ModuleType("adafruit_mpu6050")
    class MPU:
        def __init__(s, i): assert i == (5, 4)
        gyro = property(lambda s: w.gyro(w.us))
    mpu.MPU6050 = MPU
    class Mouse:
        LEFT_BUTTON, RIGHT_BUTTON = 1, 2
        def __init__(s, d): pass
        def move(s, x, y): assert isinstance(x, int) and abs(x) < 128 and abs(y) < 128; w.typed.append(("move", x, y))
        def press(s, b): w.typed.append(("press", b))
        def release(s, b): w.typed.append(("release", b))
    nt = types.ModuleType("ntptime")
    def settime():
        if not w.net: raise OSError(110)
    nt.settime = settime; se = types.ModuleType("select"); se.POLLIN = 1
    class Poll:
        def register(s, f, k): pass
        def poll(s, ms): return [1] if w.typing and w.typing[0][0] <= w.us else []
    se.poll = Poll; sy = types.ModuleType("sys"); sy.__dict__.update(sys.__dict__); sy.stdin = types.SimpleNamespace(readline=lambda: w.typing.pop(0)[1] + "\n"); mods.update({"ntptime": nt, "select": se, "sys": sy})
    mods.update({"bluetooth": bt, "cryptolib": cr, "socket": so, "digitalio": dio, "busio": bio, "adafruit_mpu6050": mpu})
    class KC: CONTROL, ALT, C, V, Z, S, F, TAB = "ctrl alt c v z s f tab".split()
    for name, attr, val in (("adafruit_hid", None, None), ("adafruit_hid.keyboard", "Keyboard", lambda d: types.SimpleNamespace(send=lambda *a: w.typed.append(a))), ("adafruit_hid.keyboard_layout_us", "KeyboardLayoutUS", lambda kb: types.SimpleNamespace(write=w.typed.append)), ("adafruit_hid.keycode", "Keycode", KC), ("adafruit_hid.mouse", "Mouse", Mouse)):
        x = types.ModuleType(name); attr and setattr(x, attr, val); mods[name] = x
    return mods
def run(name, setup):
    global w; w = world(); here = os.getcwd(); os.chdir(tempfile.mkdtemp()); setup(w); mods = fakes(); old = {k: sys.modules.get(k) for k in mods}; sys.modules.update(mods)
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
def again(w): open("remote.json", "w").write(json.dumps([[9000, 4500] * 8, None, None, None])); w.press = presses([OK, OK, OK]); w.end = 6_000_000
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
HOME = lambda t: [(b"Home", b"\1\2", 6, -48, 3, 0), (b"Cafe", b"\7\7", 1, -60, 3, 0)] + ([(b"Home", b"\6\6", 6, -30, 0, 0)] if 20e6 < t < 30e6 else [(b"Home", b"\5\5", 6, -30, 3, 0)] if t > 40e6 else [])
def dog(w): w.nets = HOME; w.press = [(26, 1_500_000, 2_500_000)]; w.end = 60_000_000
r = run("watchdog", dog); first = lambda s: next((t for t, l, _ in r.screens if l and l[0] == s), 0); check("Wi-Fi detector learns, then catches the copy", first("Learned") and first("ALL GOOD") < 20e6 < first("!! FAKE") < 32e6 and first("!! new box") > 40e6 and any(k == "duty" and v for _, k, _, v in r.out), (first("ALL GOOD"), first("!! FAKE"), first("!! new box")))
def tags(w): w.adverts = [(i * 200_000 + 5, (0, b"AAAAAA", 0, -90 + min(50, i), b"\x1e\xff\x4c\x00\x12\x19" + b"\0" * 25)) for i in range(120)] + [(i * 200_000 + 9, (0, b"BBBBBB", 0, -60, b"\2\1\6\4\x09abc")) for i in range(120)]; w.adverts.sort(key=lambda a: a[0]); w.end = 70_000_000
r = run("tracker", tags); near = [int(l[1].split()[0]) for _, l, _ in r.screens if l[0].startswith("Apple tag")]; check("tracker finder: tag comes closer, then is gone", near and near[0] < -80 and near[-1] > -50 and r.screens[-1][1][0] == "NO TAGS", (near[:1], near[-1:], r.screens[-1]))
class Radio:                                               # a pretend SX1278
    def __init__(s): s.r = {0x42: 0x12, 0x12: 0, 0x13: 0, 0x10: 0, 1: 9}; s.fifo = b""; s.first = True; s.sent = []; s.at = 0; s.inbox = []
    def write(s, b):
        assert s.first; s.first = False; s.at = b[0] & 127
        if b[0] & 128:
            if s.at == 0: s.fifo = b[1:]
            else:
                for i, v in enumerate(b[1:]): s.set(s.at + i, v)
    def set(s, r, v):
        if r == 0x12: s.r[r] &= ~v
        else: s.r[r] = v
        if r == 1 and v == 0x8b: assert s.r[0x22] == len(s.fifo) <= 255; s.sent.append(s.fifo); s.r[0x12] |= 8
        if r == 1: assert v & 0x88 == 0x88
    def read(s, n):
        if s.at == 0x12 and s.r[1] == 0x8d and s.inbox and not s.r[0x12]: m = s.inbox.pop(0); s.fifo = m; s.r[0x13] = len(m); s.r[0x12] = 0x50
        return s.fifo[:n] if s.at == 0 else bytes(s.r.get(s.at + i, 0) for i in range(n))
post = lambda t: [b"POST /send HTTP/1.1\r\nContent-Length: %d\r\n\r\n" % len(t.encode()), t.encode()[:3], t.encode()[3:]]
def chat(w): w.radio = Radio(); w.ask = [[b"GET / HTTP/1.1\r\n\r\n"], post("Hello <b>there</b>"), post("\U0001f600" * 150), [b"GET /log HTTP/1.1\r\n\r\n"]]; w.end = 6_000_000
r = run("messenger", chat); air = r.radio.sent; f = 433_500_000; frf = (r.radio.r[6] << 16 | r.radio.r[7] << 8 | r.radio.r[8]) * 32e6 / 2 ** 19
check("messenger: page, sending, long emoji", len(air) == 2 and b"Hello" not in air[0] and max(map(len, air)) <= 255 and abs(frf - f) < 100 and b"<!DOCTYPE" in r.replies[0] and json.loads(r.replies[-1].split(b"\r\n\r\n")[1])[1] == "Alpha: Hello <b>there</b>", ([len(a) for a in air], frf))
def hear(w): w.radio = Radio(); w.radio.inbox = [air[0], air[0][:-1] + b"x", b"noise", air[0][:40]]; w.end = 6_000_000
r = run("messenger", hear); check("messenger: the other one reads it, and refuses a changed one", seen(r, "Hello <b>there</") and sum(l[0] == "Alpha" for _, l, _ in r.screens) == 1)
def dead(w): w.radio = Radio(); w.radio.r[0x42] = 0; w.end = 1_000_000
r = run("messenger", dead); check("messenger says when the radio is missing", seen(r, "not found"))
def wave(w): w.gyro = lambda t: (.05, .3, .02) if t < 2_000_000 else (.05, .3, 1.02) if t < 4_000_000 else (.05, .3, .02); w.press = [(12, 1_900_000, 9_000_000), (10, 5_000_000, 5_200_000)]; w.end = 8_000_000
r = run("mouse", wave); mv = [x for x in r.typed if x[0] == "move"]; check("air mouse moves, clicks and doesn't drift", 1500 < -sum(m[1] for m in mv) < 3500 and abs(sum(m[2] for m in mv)) <= 1 and r.typed[-2:] == [("press", 1), ("release", 1)], (sum(m[1] for m in mv), sum(m[2] for m in mv), r.typed[-2:]))
def box(w): w.press = [(26, 0, 3_000_000)]; w.end = 12_000_000
r = run("lock", box); pos = [v for _, k, _, v in r.out if k == "ns"]; check("box learns a tag, then shuts and opens with it", pos[:3] == [1_550_000, 700_000, 1_550_000], pos)
def thief(w): w.end = 60_000_000; w.tag = b"\1\2\3\4"
def locked(w): thief(w); open("tags.json", "w").write('["04a2197f"]')
r = run("lock", locked); pos = [v for _, k, _, v in r.out if k == "ns"]; check("box stays shut for a strange tag", pos == [700_000], pos)
swing = lambda t, at, axis, v: tuple(v if k == axis and at < t < at + 120_000 else 3 for k in range(3))
def teach(w): w.press = [(26, 500_000, 3_000_000)]; w.ir = (4, 1_500_000, NEC); w.mpu = lambda t: ((0, 0, 1), swing(t, 4_000_000, 2, 500) if t < 6_000_000 else swing(t, 8_000_000, 2, -500) if t < 9_000_000 else swing(t, 10_000_000, 2, 600)); w.end = 12_000_000
r = run("wand", teach); check("wand learns a key, ignores another flick, sends it on the right one", len(r.sent) == 1 and abs(r.sent[0][0] - 9000) < 60, [len(r.sent)] + [x[0] for x in r.sent])
def look(w): w.press = [(26, 14_000_000, 15_000_000), (26, 16_000_000, 16_100_000), (26, 19_000_000, 19_100_000), (26, 21_000_000, 22_000_000), (26, 23_000_000, 23_100_000)]; w.end = 26_000_000
r = run("glasses", look); ls = [l for _, l, _ in r.screens]; sw = [l[1] for l in ls if l[0] == "stopwatch"]; check("glasses: clock, stopwatch stops at 3 s, notes", any(":" in l[0] for l in ls) and sw[-1].startswith("0:03") and ["Physics: F = m", "x a"] in ls and ls[-1] == ["Buy milk"], (sw[-1:], ls[-1]))
def nonet(w): w.net = False; w.end = 30_000_000
r = run("glasses", nonet); check("glasses work without Wi-Fi", seen(r, "no time"))
def hand(w): w.dist = lambda t, n: 8 if 5e6 < t < 6e6 else 300 if t < 60e6 else 30; w.end = 70_000_000
random.seed(2); r = run("pet", hand); z = [t for t, l, _ in r.screens if l == ["z"]]; ns = [v for _, k, _, v in r.out if k == "ns"]; check("pet moves, sleeps when nobody is there, wakes up", z and 10e6 < z[0] < 59e6 and z[-1] < 60.5e6 and r.screens[-1][0] > 69e6 and 1_000_000 <= min(ns) and max(ns) <= 2_200_000, (z[:1], z[-1:], min(ns), max(ns)))
def shake(w): w.mpu = lambda t: ((3 if t // 150_000 % 2 else -3, 0, 0), (0, 0, 0)); w.press = [(26, 3_000_000, 3_100_000)]; w.end = 5_000_000
r = run("airwriter", shake); lit = [q for q in r.strips if any(q[1])]; gaps = [b[0] - a[0] for a, b in zip(r.strips, r.strips[1:]) if b[0] - a[0] < 20_000]; check("air writer fits the word into each wave", len(lit) > 300 and 2_000 < sorted(gaps)[len(gaps) // 2] < 4_200, (len(lit), sorted(gaps)[len(gaps) // 2]))
def talk(w): w.typing = [(300_000, "Hello Aaron!"), (9_000_000, "ok")]; w.light = lambda t: 9000; w.end = 20_000_000
r = run("lightalk", talk); flashes = [(t, v) for t, k, p, v in r.out if k == "pin" and p == 15]; import bisect; FT = [t for t, _ in flashes]
def lampnow(t): i = bisect.bisect_right(FT, t); return flashes[i - 1][1] if i else 0
def catch(noise, eat=None):
    def f(w): w.light = lambda t: int(8000 + 3000 * (t / 2e7) + random.randint(-noise, noise) + (22000 if lampnow(t - 4000) and not (eat and eat[0] < t < eat[1]) else 0)); w.end = 20_000_000
    return f
r = run("lightalk", catch(900)); got = [l[1] for _, l, _ in r.screens if l[0] == "GOT"]; check("light messenger: the other box reads both messages", got == ["Hello Aaron!", "ok"], got)
r = run("lightalk", catch(900, (1_500_000, 1_620_000))); got = [l[1] for _, l, _ in r.screens if l[0] == "GOT"]; check("light messenger never shows a broken message", "Hello Aaron!" not in got and all(g in ("ok", "Mistake. Send i") or g.startswith("Mistake") for g in got) and got[-1:] == ["ok"], got)
def door(w): w.beam = True; w.block = lambda t: t < 2e6 or 8e6 < t < 8.4e6 or 12e6 < t < 12.3e6 or 15e6 < t < 15.012e6; w.press = [(26, 10_000_000, 10_200_000)]; w.end = 18_000_000
r = run("beam", door); loud = [t for t, k, p, v in r.out if k == "duty" and p == 27 and v and t > 7e6]; check("tripwire: helps to aim, counts two, ignores a flicker, can be quiet", seen(r, "Turn it a bit") and r.screens[-1][1][1:] == ["2 times", "Sound off"] and len(loud) == 2, (r.screens[-1], len(loud)))
def lev(w): w.press = [(17, 1_000_000, 1_200_000), (17, 2_000_000, 2_200_000), (17, 3_000_000, 4_500_000)]; w.end = 6_000_000
r = run("levitate", lev); last = {p: v for t, k, p, v in r.out if k == "duty"}; mid = [(p, v) for t, k, p, v in r.out if k == "duty" and t < 3_000_000]; fr = {p: v for t, k, p, v in r.out if k == "freq"}
check("levitator: two opposite signals, next note, long press is silence", r.inv == {14: False, 15: True} and mid[-2:] == [(14, 32768), (15, 32768)] and fr == {14: 40200, 15: 40200} and last == {14: 0, 15: 65535}, (r.inv, fr, last))
def walk(w): w.rssi = lambda t: int(-55 + random.gauss(0, .5) + (random.gauss(0, 4) if 60e6 < t < 66e6 or 90e6 < t < 95e6 else 0)); w.end = 120_000_000
random.seed(4); r = run("sixth", walk); some = [t for t, l, _ in r.screens if l[0] == "SOMEBODY"]; check("sixth sense: feels two visits, quiet in the empty room", r.screens[-1][1] == ["empty", "2"] and all(60e6 < t < 74e6 or 90e6 < t < 103e6 for t in some), (r.screens[-1], [t // 1000000 for t in some[:1] + some[-1:]]))
def calmroom(w): w.rssi = lambda t: int(-60 + random.gauss(0, 1)); w.end = 600_000_000
r = run("sixth", calmroom); check("sixth sense: at most two mistakes in ten empty minutes", int(r.screens[-1][1][1]) <= 2, r.screens[-1][1])
def leaves(w): w.leaf = lambda t, n: int(600 - t / 1e6 * 3 + random.randint(-12, 12) - (200 if n == 14 and 3e6 < t < 4e6 or n == 33 and 6e6 < t < 7e6 else 0)); w.end = 30_000_000
r = run("plant", leaves); on = [(t, v) for t, k, p, v in r.out if k == "duty" and v and t > 1.5e6]; nt = [v for t, k, p, v in r.out if k == "freq" and t > 1.5e6]; check("plants: two leaves, two notes, silent when they dry", {n for n in nt if n in (523, 587, 659, 784, 880)} == {659, 880} and all(3e6 < t < 4.1e6 or 6e6 < t < 7.1e6 for t, _ in on), (sorted(set(nt)), len(on)))
def ground(w):
    w.end = 90_000_000
    def mpu(t):
        a = 40 * __import__("math").sin(t / 1e6 * 25) if 40e6 < t < 52e6 else 300 if 70e6 < t < 70.05e6 else 0
        return ((random.gauss(0, 2) + a) / 1000, random.gauss(0, 2) / 1000, 1 + random.gauss(0, 3) / 1000), (0, 0, 0)
    w.mpu = mpu
r = run("quake", ground); bp = [t for t, k, p, v in r.out if k == "duty" and v]; shk = [t for t, l, _ in r.screens if l[0] == "SHAKING"]; check("earthquake: catches 12 s of shaking, beeps after 3 s, not for a slammed door", shk and 40e6 < shk[0] < 41.5e6 and bp and 43e6 < min(bp) < 45e6 and max(bp) < 56e6 and r.screens[-1][1][1] in "12", (r.screens[-1][1], [t // 1000000 for t in shk[:1] + bp[:1] + bp[-1:]]))
print(fails, "fails"); sys.exit(bool(fails))
