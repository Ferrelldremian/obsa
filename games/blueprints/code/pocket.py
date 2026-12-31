# Pocket Multitool. MicroPython on an ESP32-S3.
# Once, in the console:  import mip; mip.install("ssd1306")
import json, os, time, network, esp32
from machine import Pin, I2C
from ssd1306 import SSD1306_I2C

i2c = I2C(0, sda=Pin(8), scl=Pin(9), freq=100_000)
oled = SSD1306_I2C(128, 64, i2c)
ir_in = Pin(4, Pin.IN)
ir_out = esp32.RMT(0, pin=Pin(5), clock_div=80, tx_carrier=(38000, 33, 1))   # 1 tick = 1 microsecond
KEYS = {n: Pin(p, Pin.IN, Pin.PULL_UP) for n, p in
        (("up", 10), ("down", 11), ("ok", 13), ("back", 14))}

def key(wait=True):
    while True:
        for name, pin in KEYS.items():
            if pin.value() == 0:
                time.sleep_ms(20)
                while pin.value() == 0:
                    time.sleep_ms(5)
                return name
        if not wait:
            return None
        time.sleep_ms(10)

def show(*lines):
    oled.fill(0)
    for i, line in enumerate(lines[:6]):
        oled.text(str(line)[:16], 0, i * 11)
    oled.show()

def choose(title, items):
    at = 0
    while True:
        top = max(0, at - 3)
        show(title, *[(">" if top + i == at else " ") + s for i, s in enumerate(items[top:top + 4])])
        k = key()
        if k == "back":
            return None
        if k == "ok":
            return at
        at = (at + (1 if k == "down" else -1)) % len(items)

# ---------- 1. learn a button of your own remote, send it again ----------
def learn():
    start = time.ticks_ms()
    while ir_in.value():
        if time.ticks_diff(time.ticks_ms(), start) > 10_000:
            return None
    times, level, t0 = [], 0, time.ticks_us()
    while len(times) < 300:
        now = time.ticks_us()
        if ir_in.value() != level:
            times.append(time.ticks_diff(now, t0))
            t0, level = now, 1 - level
        elif time.ticks_diff(now, t0) > 20_000:
            break
    return times if len(times) > 10 else None

def remote():
    try:
        with open("remote.json") as f:
            saved = json.load(f)
    except (OSError, ValueError):
        saved = [None] * 4
    while True:
        i = choose("REMOTE", ["Slot %d %s" % (n + 1, "ready" if s else "empty") for n, s in enumerate(saved)])
        if i is None:
            return
        what = choose("SLOT %d" % (i + 1), ["Send", "Learn"])
        if what == 0 and saved[i]:
            ir_out.write_pulses(tuple(saved[i]), 1)
            show("Sent")
            time.sleep_ms(500)
        elif what == 1:
            show("Point the remote", "here and press", "one button")
            got = learn()
            if got:
                saved[i] = got
                with open("remote.json", "w") as f:
                    json.dump(saved, f)
            show("Learned" if got else "Nothing came")
            time.sleep_ms(900)

# ---------- 2. read the number of an NFC tag ----------
def nfc(data, n, wait=500):
    body = b"\xd4" + data
    size = len(body)
    i2c.writeto(0x24, b"\x00\x00\xff" + bytes([size, -size & 255]) + body + bytes([-sum(body) & 255, 0]))
    for length in (7, n + 10):                       # first a short "got it", then the answer
        start = time.ticks_ms()
        while i2c.readfrom(0x24, 1)[0] != 1:
            if time.ticks_diff(time.ticks_ms(), start) > wait:
                return None
            time.sleep_ms(5)
        answer = i2c.readfrom(0x24, length)
    return answer[8:8 + answer[4] - 2]

def tag():
    for _ in range(3):                               # the reader sleeps at first and may miss a call
        try:
            nfc(b"\x14\x01\x14\x01", 0)              # wake up, normal mode
            nfc(b"\x32\x05\xff\x01\x02", 0)          # give up quickly when no tag is there
            break
        except OSError:
            time.sleep_ms(50)
    else:
        show("NFC reader not", "found. Check its", "wires.")
        key()
        return
    show("TAG READER", "Hold a tag here")
    while key(False) != "back":
        a = nfc(b"\x4a\x01\x00", 20)
        if a and a[0] == 1:
            uid = a[6:6 + a[5]]
            show("TAG READER", "Number:", " ".join("%02X" % b for b in uid[:4]), " ".join("%02X" % b for b in uid[4:]), "%d bytes" % len(uid))
        time.sleep_ms(150)

# ---------- 3. how strong is the Wi-Fi here ----------
def wifi():
    w = network.WLAN(network.STA_IF)
    w.active(True)
    while key(False) != "back":
        found = sorted(w.scan(), key=lambda n: -n[3])[:5]
        show("WI-FI   ch  dBm", *["%-8s%3d %4d" % ((n[0].decode("utf-8") or "hidden")[:8], n[2], n[3]) for n in found])
    w.active(False)

# ---------- 4. a password nobody can guess ----------
def password():
    letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789"
    while True:
        p = ""
        while len(p) < 16:
            b = os.urandom(1)[0]
            if b < 256 // len(letters) * len(letters):   # keeps every letter equally likely
                p += letters[b % len(letters)]
        show("PASSWORD", "", p, "", "OK = new one")
        if key() == "back":
            return

TOOLS = (("Remote", remote), ("Tag reader", tag), ("Wi-Fi", wifi), ("Password", password))
while True:
    i = choose("MULTITOOL", [t[0] for t in TOOLS])
    if i is not None:
        TOOLS[i][1]()
