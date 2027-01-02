# Runs the gadget code in games/blueprints/code against pretend hardware. python3 tools/blueprints/test.py
# It proves the programs run and react as described. It does NOT prove that real parts behave the same.
import sys, types, time as T, random, os, json, tempfile, io
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.join(HERE, "../../games/blueprints/code/")
class Stop(Exception): pass
class W: pass          # the pretend world
def world():
    w = W(); w.us = 0; w.end = 60_000_000; w.pins = {}; w.out = []; w.screens = []; w.ir = None; w.sent = []; w.dist = lambda t: 50; w.pots = {}; w.tag = b"\x04\xa2\x19\x7f"; w.typed = []; w.spi = []; w.net = True; w.pixels = []; w.press = []; w.radio = None; w.nets = None; w.adverts = []; w.ask = []; w.replies = []; w.gyro = lambda i: (0, 0, 0); w.mpu = lambda t: ((0, 0, 0), (0, 0, 0)); w.light = None; w.typing = []; w.strips = []; w.beam = False; w.block = lambda t: False; w.cam = None; w.rtc = None; w.uv = None; w.colours = []; w.knock = []; w.sky = None; w.iss = None; w.told = []; w.storm = None; w.see = None; w.paper = []; w.nmea = None; return w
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
            if w.storm and s.n == 27: return w.storm.wire(w.us)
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
        def read_uv(s): tick(20); return w.uv(s.n)
        def read_u16(s):
            tick(20)
            if w.see: return max(0, min(65535, int(w.see(w.us, s.n))))
            if w.light: return w.light(w.us)
            return int(w.pots.get(s.n, 32768) + random.randint(-200, 200))
    class I2C:                                             # with a pretend PN532 at 0x24
        def __init__(s, *a, **k): s.q = []; s.asleep = True
        def writeto_mem(s, addr, reg, b):
            if w.storm: return w.storm.put(addr, reg, b)
            if w.cam and addr != 0x69: raise OSError(19)
            if w.rtc: assert addr == 0x68; w.rtc[reg:reg + len(b)] = b; return
            if not w.cam: s.mpu_set(addr, reg, b)
        def mpu_set(s, addr, reg, b): assert addr == 0x68 and isinstance(b, bytes) and len(b) == 1; w.regs = getattr(w, "regs", {}); w.regs[reg] = b[0]
        def readfrom_mem(s, addr, reg, n):
            if w.storm: return w.storm.get(addr, reg, n)
            if w.cam:                                      # a pretend AMG8833: 64 dots, 12 bits, a quarter of a degree each
                assert (addr, reg, n) == (0x69, 0x80, 128); tick(3000); return b"".join((round(v * 4) & 4095).to_bytes(2, "little") for v in w.cam(w.us))
            if w.rtc: assert addr == 0x68; tick(200); return bytes(w.rtc[reg:reg + n])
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
    class UART:
        def __init__(s, n, baudrate, tx, rx): assert (n, baudrate, tx, rx) == (2, 9600, 17, 16); s.last = 0
        def write(s, b): assert len(b) <= 256; w.paper.append((w.us, bytes(b)))
        def any(s): tick(200); return 1 if w.us // 1_000_000 > s.last else 0
        def read(s): s.last = w.us // 1_000_000
        def readline(s): s.last = w.us // 1_000_000; return w.nmea(w.us)
    m.UART = UART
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
    t = types.ModuleType("time"); t.sleep = lambda s: tick(int(s * 1e6)); t.sleep_ms = lambda s: tick(s * 1000); t.sleep_us = lambda s: tick(s); t.time = lambda: 830_000_000 + w.us // 1_000_000; t.localtime = T.gmtime; t.gmtime = lambda *a: tuple(T.gmtime(*([a[0] + 946_684_800] if a else [946_684_800 + w.rtcnow])))[:8]; t.mktime = lambda v: __import__("calendar").timegm(tuple(v[:6]) + (0, 0)) - 946_684_800
    def tms(): tick(3); return w.us // 1000
    t.ticks_ms = tms; t.ticks_diff = lambda a, b: a - b
    def tus(): tick(2); return w.us
    t.ticks_us = tus; t.ticks_add = lambda a, b: a + b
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
        hline = vline
        def show(s): tick(3000); w.screens.append((w.us, list(s.lines), s.dots))
    fb.FrameBuffer = FB; o = types.ModuleType("ssd1306"); o.SSD1306_I2C = lambda W, H, i: FB(None, W, H)
    n = types.ModuleType("network"); n.STA_IF = 0; n.AP_IF = 1
    class WLAN:
        def __init__(s, i): s.c = False
        def active(s, v): pass
        def isconnected(s): return s.c
        def connect(s, a, b): s.c = w.net
        def ifconfig(s): return ("192.168.1.50",)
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
        def write(s): w.pixels.append((w.us, sum(1 for x in s if any(x)))); w.strips.append((w.us, [any(x) for x in s])); w.colours.append((w.us, [tuple(x) for x in s]))
    np.NeoPixel = NeoPixel
    r = types.ModuleType("requests")
    class R:
        def __init__(s): w.visits += 7
        def json(s): return {"data": [{"visits": w.visits, "playing": 3}]}
        def close(s): pass
    def get(u, headers=None):
        if not w.net: raise OSError(1)
        if "adsb.lol" in u: w.told.append((w.us, u)); tick(900_000); return w.sky(u)
        if "wheretheiss" in u: tick(600_000); return types.SimpleNamespace(json=lambda: w.iss(w.us), close=lambda: None)
        assert "universeIds=" in u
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
        def __init__(s, q=None): s.q = q; s.to = .05; s.port = 0
        def setsockopt(s, *a): pass
        def bind(s, a): s.port = a[1]
        def listen(s, n): pass
        def settimeout(s, t): s.to = t
        def accept(s):
            if w.knock: k = w.knock.pop(0); assert k[1] == s.port; return Sock(list(k[3])), (k[2], 4000)
            tick(int(s.to * 1e6))
            if w.ask and callable(w.ask): q = w.ask(w.us); w.askd = q; return Sock([q]), None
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
        def register(s, f, k): s.f = getattr(s, "f", []) + [f]
        def poll(s, ms):
            if isinstance(s.f[0], Sock): w.knock and w.knock[0][0] <= w.us or tick(ms * 1000); return [(f, 1) for f in s.f if w.knock and w.knock[0][0] <= w.us and f.port == w.knock[0][1]]
            return [1] if w.typing and w.typing[0][0] <= w.us else []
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
import math
def warm(w): w.cam = lambda t: [-3 if i == 63 else 36 if i == int(t / 1e6) % 50 else 24 for i in range(64)]; w.press = [(17, 6_000_000, 7_000_000)]; w.end = 9_000_000
r = run("heat", warm); ok = [max(range(64), key=lambda i: sum(c[i])) == int((t - 90_000) / 1e6) % 50 or max(range(64), key=lambda i: sum(c[i])) == int(t / 1e6) % 50 for t, c in r.colours[20:]]; still = [t for t, _ in r.colours if 6.2e6 < t < 7e6]
check("heat vision: the hottest dot is the brightest, cold below zero is blue, hold stands still", all(ok) and len(ok) > 40 and not still and r.colours[-1][1][63] == (0, 0, 3) and max(max(x) for _, c in r.colours for x in c) <= 24, (sum(ok), len(ok), len(still), r.colours[-1][1][63]))
class Sky:                                                 # answers like api.adsb.lol does, in bites
    status_code = 200
    def __init__(s, l): s.b = io.BytesIO(json.dumps({"ac": l, "msg": "No error", "total": len(l)}, separators=(",", ":")).encode()); s.raw = s
    def read(s, n): return s.b.read(n)
    def close(s): pass
def plane(f, dst, way, alt, gs=450, tr=90): return {"hex": "75%04x" % (len(f) * 7), "type": "adsb_icao", "flight": f.ljust(8), "r": "9M-XXX", "alt_baro": alt, "gs": gs, "track": tr, "track_rate": 0.0, "lat": 3.1, "lon": 101.6, "nav_modes": ["autopilot", "vnav"], "mlat": [], "seen": .1, "rssi": -20.1, "dst": dst, "dir": way}
def sky(w): w.sky = lambda u: Sky([plane("MAS123", 20, 270, 30000), plane("ONGRND", 1, 0, "ground"), plane("AXM7", 10, 45, 5000, 0)] + [plane("FAR%d" % i, 30 + i, i * 8, 36000) for i in range(40)]) if w.us < 20e6 else Sky([]); w.press = [(26, 40_000_000, 40_100_000)]; w.end = 2_400_000_000
r = run("planes", sky); a = [l for t, l, _ in r.screens if 2e6 < t < 20e6]; asks = [t for t, _ in r.told]; check("plane radar: nearest first, ignores planes on the ground, few questions later", a[0] == ["AXM7", "18 km", "NE", "1524 m", "50km"] and not seen(r, "ONGRND") and seen(r, "no one") and seen(r, "100km") and "/27" in r.told[0][1] and len([t for t in asks if t < 800e6]) < 32 and len([t for t in asks if t > 1100e6]) <= 5, (a[0], len(asks)))
def fly(w): w.sky = lambda u: Sky([plane("MAS123", 10, 270, 30000, 486, 90)]); w.end = 29_000_000
r = run("planes", fly); a = [(t, l) for t, l, _ in r.screens]; check("plane radar: flies on between two answers", a[5][1][1] == "18 km" and abs(int(a[-1][1][1].split()[0]) - (18.52 - 900 / 3600 * (a[-1][0] - a[0][0]) / 1e6)) < 1.1, (a[5], a[-1]))
def over(w): w.sky = lambda u: Sky([plane("MAS123", 2, 270, 30000, 0)]); w.end = 25_000_000
r = run("planes", over); check("plane radar: beeps once for a close one", sum(1 for _, k, _, v in r.out if k == "duty" and v) == 1)
def nosky(w): w.net = False; w.end = 90_000_000
r = run("planes", nosky); check("plane radar survives without Wi-Fi", seen(r, "no net"))
def iss(la, lo, h=420, e=14_000_000):
    def f(w): w.iss = lambda t: {"latitude": la, "longitude": lo, "altitude": h, "visibility": "daylight"}; w.end = e
    return f
def arrow(r): return [[v for _, k, p, v in r.out if k == "ns" and p == n][-1] / 10_000 - 60 for n in (18, 19)]
def height(deg): g = math.radians(deg); return math.degrees(math.atan2(math.cos(g) - 6371 / 6791, math.sin(g)))      # the same thing worked out another way
r = run("station", iss(3.15, 101.70)); check("station pointer: right above is straight up", abs(arrow(r)[1] - 90) < 3 and seen(r, "ABOVE YOU") and seen(r, "420 km away"), (arrow(r), r.screens[-1]))
r = run("station", iss(13.15, 101.70, e=40_000_000)); check("station pointer: 10 degrees north", abs(arrow(r)[1] - height(10)) < .2 and min(arrow(r)[0], 180 - arrow(r)[0]) < .5 and seen(r, "N, 15 up"), (arrow(r), height(10), r.screens[-1]))
r = run("station", iss(3.15, 91.70, e=40_000_000)); q = arrow(r); check("station pointer: west, so it leans over backwards", abs(q[0] - 90) < 1 and abs(q[1] - (180 - height(10))) < .3 and seen(r, "W, 15 up"), (q, r.screens[-1]))
r = run("station", iss(-40, -70, e=40_000_000)); check("station pointer: lies flat when it's under the ground", min(arrow(r)[1], 180 - arrow(r)[1]) < .1 and seen(r, "under the ground") and seen(r, "over 40S 70W") and not any(k == "duty" and v for _, k, _, v in r.out), arrow(r))
def knock(w): w.knock = [(3_000_000, 23, "192.168.1.77", [b"admin,x\r\n"]), (4_000_000, 80, "192.168.1.77", [b"GET / HTTP/1.0"]), (5_000_000, 21, "192.168.1.77", []), (60_000_000, 23, "192.168.1.9", [b"\xff\xfb\x1f"])]; w.press = [(26, 61_000_000, 61_200_000)]; w.end = 80_000_000; w.trapfile = None
class Keep(Exception): pass
def trap(w): knock(w); w.keep = os.getcwd()
r = run("trap", trap); f = open(os.path.join(r.keep, "trap.csv")).read().splitlines(); first = next(l for t, l, _ in r.screens if l[0].startswith("KNOCKS")); loud = [t for t, k, _, v in r.out if k == "duty" and v]
check("trap: sees a knock, then a scan, writes it down, can be quiet", first == ["KNOCKS: 1", "192.168.1.77", "door: login", "admin.x.."] and seen(r, "SCANS ALL DOORS") and r.screens[-1][1][2] == "door: login" and len(f) == 4 and f[0].endswith("192.168.1.77,23,admin.x..") and f[2].endswith(",21,") and min(loud) < 3.3e6 and max(loud) < 61.3e6 and any(b"401" in x for x in r.replies), (first, f, r.screens[-1][1]))
def steps(at): 
    def f(w): w.rtcnow = at - 946_684_800; w.rtc = bytearray(16); w.rtc[15] = 128; w.end = 3_000_000
    return f
for at, want in ((1111111109, "081 804"), (1234567890, "005 924"), (2000000000, "279 037")):      # the numbers in the official test list, RFC 6238
    r = run("twostep", steps(at)); check("two-step key: official number for " + str(at), r.screens[-1][1][:2] == ["Test", want] and r.rtc[15] == 0, r.screens[-1])
def kept(w): steps(1234567890)(w); w.rtc[:7] = bytes([0x30, 0x31, 0x23, 5, 0x13, 0x02, 0x09]); w.rtc[15] = 0; w.net = False; w.press = [(26, 2_000_000, 2_200_000)]; w.end = 70_000_000
r = run("twostep", kept); check("two-step key: works offline, next key, hides itself after a minute", seen(r, "005 924") and seen(r, "Second") and not seen(r, "Setting") and r.screens[-1][1] == [], r.screens[-1])
def stand(kick, lean0=1.5, g=.09, tau=.07, trim=0.0, top=.75):                             # a robot made of numbers: a stick on wheels, with slow motors that hum below 22 %
    def f(w):
        w.a, w.da, w.v, w.at, w.tr, w.x = math.radians(lean0), 0.0, 0.0, 0, [], 0.0; w.press = [(27, 1_000_000, 1_200_000)]; w.end = 40_000_000
        def go(t):
            while w.at < t:
                dt = .001; w.at += 1000; w.let = getattr(w, 'let', 0) or (w.at + 300_000 if any(p == 2 and v for _, k, p, v in w.out[:50] if k == 'pin') else 0); held = not w.let or w.at < w.let; d = getattr(w, "duty", {}); p = (d.get(25, 0) - d.get(26, 0)) / 65535
                want = 0 if abs(p) < .2 else math.copysign((abs(p) - .2) / .8 * top, p); acc = (want - w.v) / tau; w.v += acc * dt; w.x += w.v * dt
                if held: w.a, w.da = math.radians(lean0), 0.0
                else:
                    w.da += (9.81 / g * math.sin(w.a + math.radians(trim)) - acc / g * math.cos(w.a)) * .75 * dt; w.a += w.da * dt
                    if kick and abs(w.at - 10e6) < 600: w.da += kick
                    if abs(w.a) > 1.3: w.a = math.copysign(1.3, w.a); w.da = 0
                if w.at % 50_000 == 0: w.tr.append((w.at, math.degrees(w.a), w.x))
        def mpu(t): go(t); return ((-math.sin(w.a) + random.gauss(0, .03), 0, math.cos(w.a) + random.gauss(0, .03)), (0, math.degrees(w.da) + 2.5 + random.gauss(0, .3), 0))
        w.mpu = mpu
    return f
random.seed(1); worst = lambda r, a=3.5e6: max(abs(x[1]) for x in r.tr if x[0] > a)
r = run("balance", stand(0)); check("balance robot stays up for 38 seconds", worst(r) < 8, (worst(r), r.tr[-1]))
r = run("balance", stand(.7)); check("balance robot: a push doesn't throw it over", worst(r) < 25 and worst(r, 14e6) < 8, (worst(r), worst(r, 14e6), r.tr[-1]))
r = run("balance", stand(0, trim=1.5)); check("balance robot: stands with its weight a bit off the middle", worst(r) < 12, (worst(r), r.tr[-1]))
r = run("balance", stand(6)); check("balance robot: switches off when it fell", worst(r) > 70 and r.duty[25] == r.duty[26] == r.duty[32] == r.duty[33] == 0, (worst(r), r.duty))
def phone(seq):
    def f(w):
        def ask(t):
            m = next((m for a, b, m in seq if a <= t < b), None)
            if m is None or t - getattr(w, "lastq", 0) < 350_000: raise OSError(110)
            w.lastq = t; return b"GET /%s HTTP/1.1\r\n\r\n" % m.encode()
        w.ask = ask; w.end = 14_000_000
    return f
def legs(r, a, b):                                         # the knees over time: how many feet are on the floor
    K = {25: 1, 33: -1, 32: 1, 18: -1}; now, low, most = {}, 4, 0
    for t, k, p, v in r.out:
        if k == "ns" and p in K:
            now[p] = (v - 1_500_000) / 10_000 * K[p]
            if a < t < b and len(now) == 4 and p == 32: low = min(low, sum(1 for x in now.values() if x < 21)); most = max(most, max(now.values()))
    return low, most
r = run("spider", phone([(2e6, 2.1e6, ""), (3e6, 7e6, "go"), (9e6, 9.3e6, "wave")])); hip = [(t, (v - 1_500_000) / 10_000) for t, k, p, v in r.out if k == "ns" and p == 13]
check("spider: three feet always on the floor, a full step, stops when the phone is gone", legs(r, 3.5e6, 7e6)[0] >= 3 and legs(r, 3.5e6, 7e6)[1] > 50 and legs(r, 8.5e6, 8.9e6) == (4, 20) and legs(r, 9.5e6, 12e6)[1] > 50 and legs(r, 13.5e6, 14e6) == (4, 20) and min(v for t, v in hip if 3.5e6 < t < 7e6) < -23 and max(v for t, v in hip if 3.5e6 < t < 7e6) > 23 and any(b"Spider" in x for x in r.replies), [legs(r, 3.5e6, 7e6), legs(r, 8.5e6, 8.9e6), legs(r, 9.5e6, 12e6), legs(r, 13.5e6, 14e6)])
def brick(w):                                              # a square block, 50 by 50 mm and 21 mm high, on the plate
    w.keep = os.getcwd(); w.press = [(4, 100_000, 200_000)]; w.end = 600_000_000; w.pos = {"p": 0, "l": 0}; w.ph = {}
    Q = [(1, 1, 0, 0), (0, 1, 1, 0), (0, 0, 1, 1), (1, 0, 0, 1)]; w.done = 0
    def uv(n):
        while w.done < len(w.out):
            t, k, p, v = w.out[w.done]; w.done += 1
            for nm, pins in (("p", (13, 14, 27, 26)), ("l", (25, 33, 32, 23))):
                if k == "pin" and p in pins:
                    w.ph[p] = v; s = tuple(w.ph.get(q, 0) for q in pins)
                    if p == pins[3] and s in Q: d = (Q.index(s) - w.ph.get(nm, 0) + 1) % 4 - 1; w.ph[nm] = Q.index(s); w.pos[nm] += d
        a, z = w.pos["p"] * 2 * math.pi / 2048, w.pos["l"] / 2048 * 1.25; d = 150 - 25 / max(abs(math.cos(a)), abs(math.sin(a))) if z < 21 else 400
        return int((120.8 / d) ** (1 / 1.058) * 1e6 + random.gauss(0, 4000))
    w.uv = uv
r = run("scanner", brick); L = open(os.path.join(r.keep, "scan.obj")).read().splitlines(); r.uv(0); V = [tuple(map(float, l.split()[1:])) for l in L if l[0] == "v"]; F = [list(map(int, l.split()[1:])) for l in L if l[0] == "f"]
off = [abs(max(abs(x), abs(y)) - 25) for x, y, z in V]; check("scanner: a block comes out as that block, closed, and the sensor goes down again", len(V) == 11 * 72 and max(z for _, _, z in V) == 20 and sorted(off)[int(len(off) * .9)] < 1 and len(F) == 10 * 72 + 2 and all(1 <= i <= len(V) for f in F for i in f) and abs(r.pos["l"]) <= 2 * 4, (len(V), sorted(off)[-1], len(F), r.pos))
class Storm:                                               # a pretend AS3935. Its antenna swings at 500 kHz with setting 9
    def __init__(s, hits, best=9, noisy=0): s.r = {0: 0x24, 1: 0x22, 2: 2, 3: 0, 7: 63, 8: 0}; s.hits = sorted(hits); s.best = best; s.up = False; s.log = []; s.noisy = noisy
    def hz(s): return 500_000 * (1 + .004 * (s.best - (s.r[8] & 15)))
    def wire(s, t):
        if s.r[8] & 0x80: assert s.r[3] >> 6 == 3; return int(t * s.hz() / 128 / 1e6 * 2) % 2
        if s.hits and s.hits[0][0] <= t and not s.up: _, s.r[3], s.r[7] = s.hits.pop(0); s.up = True; s.since = t
        return int(s.up)
    def put(s, a, reg, b): assert a == 3 and isinstance(b, bytes) and len(b) == 1; tick(300); s.log.append((reg, b[0])); s.r[reg] = b[0]
    def get(s, a, reg, n):
        assert a == 3 and n == 1; tick(300)
        if reg == 3 and s.up: assert w.us - s.since >= 2000; s.up = False
        return bytes([s.r[reg]])
def storm(hits, **k):
    def f(w): w.storm = Storm([(t * 1_000_000, what, km) for t, what, km in hits], **k); w.end = 1_200_000_000
    return f
r = run("lightning", storm([(60, 8, 31), (100, 4, 0), (120, 8, 27), (200, 8, 24), (300, 8, 17), (400, 8, 12), (500, 8, 8), (900, 8, 1), (901, 1, 0)])); first = [t for t, k, p, v in r.out if k == "duty" and v]
check("lightning: tunes the antenna, counts seven, says it comes closer, three beeps when near, listens less when noisy", r.storm.r[8] == 9 and seen(r, "500 kHz") and seen(r, "31 km away") and seen(r, "coming closer") and seen(r, "RIGHT HERE") and len(first) == 5 + 3 + 3 and r.storm.r[1] >> 4 == 3 and (0x3D, 0x96) in r.storm.log, (r.storm.r, len(first), r.screens[-1]))
r = run("lightning", storm([(20, 8, 5)] + [(25 + i, 8, 5 + i * 4) for i in range(1, 7)] + [(60 + i, 4, 0) for i in range(30)], best=12)); check("lightning: storm goes away, and the place is noisy", not seen(r, "NOT GOOD") and seen(r, "going away") and seen(r, "Move me, noisy!"), r.screens[-1])
class Bad(Storm):
    def hz(s): return 440_000
def far(w): w.storm = Bad([]); w.end = 10_000_000
r = run("lightning", far); check("lightning: warns about a badly tuned antenna", seen(r, "NOT GOOD"), r.screens[:3])
def gga(la, lo, q=1, sats=8, hdop=1.1):
    def part(v, n, p, m): a = abs(v); return "%0*d%07.4f,%s" % (n, int(a), a % 1 * 60, p if v >= 0 else m)
    t = "GPGGA,120000.00,%s,%s,%d,%02d,%.1f,40.0,M,-4.0,M,," % (part(la, 2, "N", "S"), part(lo, 3, "E", "W"), q, sats, hdop); x = 0
    for c in t: x ^= ord(c)
    return ("$%s*%02X\r\n" % (t, x)).encode()
def hunt(w):                                               # hide it at one place, ask 1.11 km away, then 12 m away
    w.keep = os.getcwd(); w.press = [(27, 2_000_000, 5_000_000), (26, 50_000_000, 50_200_000), (26, 90_000_000, 90_200_000)]; w.end = 110_000_000
    w.nmea = lambda t: b"$GPGSV,3,1*7" if t // 1_000_000 % 3 == 0 else gga(0, 0, 0, 0) if t < 12e6 or 90e6 < t < 92e6 else gga(3.15, 101.7) if t < 40e6 else gga(3.16, 101.7) if t < 80e6 else gga(3.1501, 101.70004)
r = run("treasure", hunt); pos = [(t, v) for t, k, _, v in r.out if k == "ns"]; check("treasure box: locks, says 1.1 km, opens at the place only", [v for _, v in pos] == [1_550_000, 700_000, 1_550_000] and pos[2][0] > 90e6 and seen(r, "1.1 km away") and seen(r, "Hint 1 of 50") and seen(r, "satellites") and json.load(open(os.path.join(r.keep, "place.json"))) is None, (pos, r.screens[-1]))
def lost(w): open("place.json", "w").write(json.dumps({"place": [-33_865_143, -151_209_900], "tries": 50})); w.press = [(26, 1_000_000, 1_200_000)]; w.end = 12_000_000; w.nmea = lambda t: gga(-33.865143, -151.2009); w.keep = os.getcwd()
r = run("treasure", lost); check("treasure box: south and west work, no more hints after fifty", seen(r, "No hints left") and not any(k == "ns" for _, k, _, _ in r.out), r.screens[-1])
def lost1(w): lost(w); open("place.json", "w").write(json.dumps({"place": [-33_865_143, -151_209_900], "tries": 7}))
r = run("treasure", lost1); far = next((l[2] for _, l, _ in r.screens if l[:1] == ["Not here."]), ""); check("treasure box: 830 m west is 830 m", far.endswith(" m away") and 828 <= int(far.split()[0]) <= 834, far)
def moves(parts, hiss=60):                                 # (from, to, km/h, how strong) heard as tones, with 50 Hz hum from the socket
    def f(w): w.see = lambda t, n: 32768 + 900 * math.sin(t / 1e6 * 2 * math.pi * 50) + 400 * math.sin(t / 1e6 * 2 * math.pi * 100) + random.gauss(0, hiss) + sum(a * math.sin(t / 1e6 * 2 * math.pi * 44.7 * v) for x, y, v, a in parts if x <= t < y); w.end = 20_000_000; w.press = [(17, 15_000_000, 15_200_000)]
    return f
random.seed(3); BIG = []; r = run("speed", moves([(3e6, 4e6, 5, 400), (8e6, 8.2e6, 43, 300), (8.2e6, 8.3e6, 38, 300)])); best = [l[-1] for _, l, _ in r.screens]; best = [b for i, b in enumerate(best) if not i or b != best[i - 1]]
check("speed radar: a walker at 5, a ball at 43, nothing else, button clears", best[0] == "Best 0" and best[1] == "Best 5" and "Best 43" in best and best[-1] == "Best 0" and not any(t < 3e6 for t, _, _ in r.screens[1:]) and all(b in ("Best 0", "Best 5", "Best 43") for b in best), best)
for v in (4.5, 20, 60, 105):
    got = []; r = run("speed", moves([(1e6, 2e6, v, 300)])); b = max(int(l[-1].split()[1]) for _, l, _ in r.screens); check("speed radar: %s km/h" % v, abs(b - v) <= 1, b)
def sun(path):                                             # four eyes that lean outwards, and a lamp that wanders
    def f(w):
        w.head = {18: 90.0, 19: 60.0}; w.at = 0
        def see(t, n):
            for o in w.out[w.at:]:
                if o[1] == "ns": w.head[o[2]] = (o[3] - 600_000) / 10_000
            w.at = len(w.out); p = path(t)
            if p is None: return 800 + random.gauss(0, 60)
            dx, dy = p[0] - w.head[18] - (-20 if n in (32, 34) else 20), p[1] - w.head[19] - (20 if n in (32, 33) else -20); return 4000 + 40000 * max(0, math.cos(math.radians(dx))) * max(0, math.cos(math.radians(dy))) + random.gauss(0, 200)
        w.see = see; w.end = 40_000_000
    return f
def day(t): return (140, 40) if t < 10e6 else (30, 100) if t < 20e6 else None if t < 30e6 else (60, 70)
r = run("sunflower", sun(day)); head = lambda s, e: [round([v for t, k, p, v in r.out if k == "ns" and p == n and s < t < e][-1] / 10_000 - 60) for n in (18, 19)]
a = [head(0, 9.9e6), head(0, 19.9e6), head(0, 29.9e6), head(0, 39e6)]; check("sunflower: follows the light, bows at night, wakes up", all(abs(x - y) <= 8 for p, q in zip(a, ((140, 40), (30, 100), (90, 10), (60, 70))) for x, y in zip(p, q)), a)
ns = [(t, v) for t, k, p, v in r.out if k == "ns" and p == 18 and 5e6 < t < 9.9e6]; check("sunflower: stands still in steady light", max(v for _, v in ns) - min(v for _, v in ns) < 20_000, (min(ns), max(ns)))
def web(path, body=b""): return [b"POST %s HTTP/1.1\r\nHost: x\r\nContent-Length: %d\r\n\r\n" % (path, len(body)) + body[:5]] + [body[i:i + 900] for i in range(5, len(body), 900)]
def trace(r):                                              # where was the pen, worked out from the magnets in both motors
    Q = [(1, 1, 0, 0), (0, 1, 1, 0), (0, 0, 1, 1), (1, 0, 0, 1)]; M = {"l": [(13, 14, 27, 26), {}, None, 0], "r": [(25, 33, 32, 23), {}, None, 0]}; L0 = math.hypot(300, 250); down, out = False, []
    for t, k, p, v in r.out:
        if k == "ns" and p == 18: down = v == 1_500_000; out.append(None) if down else None
        for nm, m in M.items():
            if k == "pin" and p in m[0]:
                m[1][p] = v
                if p == m[0][3] and any(m[1].values()):
                    i = Q.index(tuple(m[1][q] for q in m[0]))
                    if m[2] is None: m[2] = round(L0 * 51.2) * (-1 if nm == "r" else 1) % 4
                    d = (i - m[2] + 1) % 4 - 1; assert abs(d) <= 1; m[2] = i; m[3] += -d if nm == "r" else d
                    a, b = L0 + M["l"][3] / 51.2, L0 + M["r"][3] / 51.2; x = (a * a - b * b + 360_000) / 1200; out.append((x, math.sqrt(a * a - x * x), down, t))
    return out
def square(w): w.ask = [[b"GET / HTTP/1.1\r\n\r\n"], web(b"/draw", b"0,0 1000,0 1000,1000 0,1000 0,0;500,500 600,500"), web(b"/draw", b"hello"), web(b"/draw", b"1,2,3")]; w.end = 600_000_000
r = run("plotter", square); T_ = trace(r); ink = [q for q in T_ if q and q[2]]; X, Y = [q[0] for q in ink], [q[1] for q in ink]
off = [min(abs(x - 210), abs(x - 390), abs(y - 250), abs(y - 430)) for x, y, _, _ in ink if not (295 < x < 325 and 335 < y < 345)]; end = [q for q in T_ if q][-1]
check("wall artist: the square is 180 mm, straight, and the pen goes home", max(off) < .1 and max(abs(min(X) - 210), abs(max(X) - 390), abs(min(Y) - 250), abs(max(Y) - 430)) < .1 and T_.count(None) == 2 and math.hypot(end[0] - 300, end[1] - 250) < .1 and end[3] < 300e6 and b"Wall Artist" in r.replies[0] and len(r.replies) == 2, (max(off), min(X), max(X), min(Y), max(Y), end, len(r.replies)))
last = {p: v for _, k, p, v in r.out if k == "pin"}; check("wall artist: motors are off when it's done", not any(last.values()), last)
def halt(w): w.ask = [web(b"/draw", b"0,0 200,0 400,0 600,0 800,0 1000,0"), [b"GET /stop HTTP/1.1\r\n\r\n"]]; w.end = 120_000_000
r = run("plotter", halt); T_ = [q for q in trace(r) if q]; check("wall artist: stop lifts the pen and goes home", max([q[0] for q in T_ if q[2]], default=0) < 260 and math.hypot(T_[-1][0] - 300, T_[-1][1] - 250) < .1, T_[-1])
def paper(r):                                              # reads what came out: text lines and dots, like the printer would
    b, i, text, dots, now = b"".join(x for _, x in r.paper), 0, [], [], b""
    while i < len(b):
        if b[i:i + 2] == b"\x1b@": i += 2
        elif b[i:i + 2] == b"\x1b7": i += 5
        elif b[i] == 27: assert chr(b[i + 1]) in "aEd"; i += 3
        elif b[i:i + 2] == b"\x12*": h, n = b[i + 2], b[i + 3]; assert n == 48 and h; dots += [b[i + 4 + k * 48:i + 4 + k * 48 + 48] for k in range(h)]; i += 4 + h * 48
        elif b[i] == 10: text.append(now.decode()); now = b""; i += 1
        else: assert 32 <= b[i] < 127; now += b[i:i + 1]; i += 1
    return text, dots
def mail(w): w.ask = [[b"GET / HTTP/1.1\r\n\r\n"], web(b"/note", "Dinner is ready \U0001f35c it\u2019s noodles, come down before your brother eats all of it\nDonaudampfschifffahrtsgesellschaftskapitaen".encode()), web(b"/draw", bytes(i % 251 for i in range(48 * 256))), web(b"/draw", b"x" * 20_000), web(b"/note", b"\xff\xfe"), web(b"/note", b"ok")]; w.end = 60_000_000
r = run("printer", mail); text, dots = paper(r); check("note printer: wraps words, prints the drawing dot for dot, refuses nonsense", "http://192.168.1.50" in text and "Dinner is ready ? it's noodles," in text and text[-1] == "ok" and all(len(l) <= 32 for l in text) and b"".join(dots) == bytes(i % 251 for i in range(48 * 256)) and sum(len(x) for _, x in r.paper) / (r.paper[-1][0] / 1e6) <= 960, (text, len(dots)))
def puzzle(w): w.net = False; w.press = [(26, 22_000_000, 22_200_000)]; w.end = 60_000_000
random.seed(5); r = run("printer", puzzle); text, dots = paper(r); px = lambda x, y: dots[y][x >> 3] >> (7 - (x & 7)) & 1; walk = {(8, 0)}; todo = [(8, 0)]
while todo:
    x, y = todo.pop()
    for q in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= q[0] < 384 and 0 <= q[1] < len(dots) and q not in walk and not px(*q): walk.add(q); todo.append(q)
rooms = sum((x * 16 + 8, y * 16 + 8) in walk for x in range(23) for y in range(24)); doors = sum(not px(x * 16, y * 16 + 8) for x in range(1, 23) for y in range(24)) + sum(not px(x * 16 + 8, y * 16) for x in range(23) for y in range(1, 24))
check("note printer: a maze without Wi-Fi, one way in, one way out, every room reached, no circles", "No Wi-Fi. Mazes still work." in text and len(dots) == 386 and rooms == 552 and doors == 551 and (22 * 16 + 8, 385) in walk and sum(1 for x in range(0, 368) if not px(x, 385)) == 14 and not any(x > 369 for x, _ in walk), (len(dots), rooms, doors))
print(fails, "fails"); sys.exit(bool(fails))
