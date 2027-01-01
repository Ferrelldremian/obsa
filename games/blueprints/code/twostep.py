# Two-Step Key: makes the six numbers that change every 30 seconds, without your phone and without internet.
# MicroPython on an ESP32. Once, in the console:  import mip; mip.install("ssd1306")
import time, hashlib, network, ntptime
from machine import Pin, I2C
from ssd1306 import SSD1306_I2C

WIFI, PASSWORD = "your wifi", "its password"  # only needed to set the clock
KEYS = [                                      # name, and the letters a site shows under "can't scan the code?"
    ("Test", "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"),
    ("Second", "JBSWY3DPEHPK3PXP"),
]

i2c = I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000)
oled = SSD1306_I2C(128, 64, i2c)
button = Pin(26, Pin.IN, Pin.PULL_UP)
SINCE = 946_684_800 if time.gmtime(0)[0] == 2000 else 0       # this board counts from 2000, the world from 1970

def letters(text):                            # the letters are really numbers from 0 to 31
    bits = value = 0
    out = bytearray()
    for c in text.upper().replace(" ", "").rstrip("="):
        value = (value << 5 | "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".index(c)) & 0xFFFF
        bits += 5
        if bits >= 8:
            bits -= 8
            out.append(value >> bits & 255)
    return bytes(out)

def stamp(key, data):                         # HMAC: only somebody with the same key gets the same result
    if len(key) > 64:
        key = hashlib.sha1(key).digest()
    key = key + bytes(64 - len(key))
    inside = hashlib.sha1(bytes(k ^ 0x36 for k in key) + data).digest()
    return hashlib.sha1(bytes(k ^ 0x5C for k in key) + inside).digest()

def code(secret, seconds):                    # the same sum that your bank and your phone do
    h = stamp(letters(secret), (seconds // 30).to_bytes(8, "big"))
    i = h[19] & 15
    n = int.from_bytes(h[i:i + 4], "big") & 0x7FFFFFFF
    return "%06d" % (n % 1_000_000)

# ---------- the clock, a DS3231. It keeps time on its own small battery ----------
def two(n):                                   # it writes 59 as 0x59
    return n // 10 << 4 | n % 10

def one(b):
    return (b >> 4) * 10 + (b & 15)

def set_clock():
    w = network.WLAN(network.STA_IF)
    w.active(True)
    w.connect(WIFI, PASSWORD)
    for _ in range(40):
        if w.isconnected():
            break
        time.sleep_ms(250)
    try:
        ntptime.settime()
    except OSError:
        return False
    finally:
        w.active(False)                       # from now on it's offline again
    y, mo, d, h, m, s, wd, _ = time.gmtime()
    i2c.writeto_mem(0x68, 0, bytes([two(s), two(m), two(h), wd + 1, two(d), two(mo), two(y - 2000)]))
    i2c.writeto_mem(0x68, 0x0F, b"\x00")      # "the time is right"
    return True

def clock():                                  # seconds since 1970, or None if the clock lost its time
    if i2c.readfrom_mem(0x68, 0x0F, 1)[0] & 128:
        return None
    b = i2c.readfrom_mem(0x68, 0, 7)
    return time.mktime((2000 + one(b[6]), one(b[5] & 31), one(b[4]), one(b[2] & 63), one(b[1]), one(b[0]), 0, 0)) + SINCE

def show(a, b, c=""):
    oled.fill(0)
    oled.text(a, 0, 0, 1)
    oled.text(b, 0, 26, 1)
    oled.text(c, 0, 44, 1)
    oled.show()

if button.value() == 0 or clock() is None:    # hold the button while it starts to set the clock again
    while True:
        show("Setting clock", WIFI[:16])
        if set_clock():
            break
        show("No Wi-Fi", "Trying again")
        time.sleep(5)

which = pressed = 0
seen = time.ticks_ms()
while True:
    if button.value() == 0:
        if not pressed:
            which = (which + 1) % len(KEYS)
            seen = time.ticks_ms()
        pressed = 1
    else:
        pressed = 0
    if time.ticks_diff(time.ticks_ms(), seen) > 60_000:       # a minute later it hides itself
        oled.fill(0)
        oled.show()
    else:
        now = clock() or 0
        c = code(KEYS[which][1], now)
        oled.fill(0)
        oled.text(KEYS[which][0][:16], 0, 0, 1)
        oled.text(c[:3] + " " + c[3:], 36, 26, 1)
        oled.fill_rect(0, 54, (30 - now % 30) * 128 // 30, 6, 1)      # how long it's still good
        oled.show()
    time.sleep_ms(100)
