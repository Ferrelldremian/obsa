# Plane Radar: shows the real planes in the sky around you, right now. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
# The planes come from adsb.lol, people all over the world who share what their antennas hear. Free, 500 questions a day.
import time, math, network, requests
from machine import Pin, PWM, I2C
from ssd1306 import SSD1306_I2C

WIFI, PASSWORD = "your wifi", "its password"
LAT, LON = 3.15, 101.70                       # where you are. In a maps app, hold your finger on your home to see it
CLOSE = 6                                     # beeps when a plane comes closer than this, in km

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
buzzer = PWM(Pin(25), freq=1500, duty_u16=0)
button = Pin(26, Pin.IN, Pin.PULL_UP)
wlan = network.WLAN(network.STA_IF)
wlan.active(True)

def number(text, name):                       # finds  "name":12.5  in the answer
    i = text.find('"' + name + '":')
    if i < 0:
        return None
    i += len(name) + 3
    while text[i:i + 1] == " ":
        i += 1
    end = i
    while end < len(text) and text[end] in "0123456789.-":
        end += 1
    try:
        return float(text[i:end])
    except ValueError:                        # a plane on the ground says "ground" instead of a height
        return None

def read(text):                               # one plane: name, km to the east, km to the north, km an hour both ways, metres
    far, way, up = number(text, "dst"), number(text, "dir"), number(text, "alt_baro")
    if far is None or way is None or up is None:
        return None
    way, far = math.radians(way), far * 1.852
    speed, to = (number(text, "gs") or 0) * 1.852, math.radians(number(text, "track") or 0)
    i = text.find('"flight":')
    name = (text[i + 9:i + 30].split('"') + ["", ""])[1].strip() if i >= 0 else ""
    return [name or "?", far * math.sin(way), far * math.cos(way), speed * math.sin(to), speed * math.cos(to), up * 0.3048]

def ask(km):                                  # reads the answer in small bites, because all of it may not fit in the memory
    if not wlan.isconnected():
        wlan.connect(WIFI, PASSWORD)
        for _ in range(30):
            if wlan.isconnected():
                break
            time.sleep_ms(500)
    r = requests.get("https://api.adsb.lol/v2/point/%.3f/%.3f/%d" % (LAT, LON, km / 1.852 + 1), headers={"User-Agent": "plane-radar"})
    found, rest = [], ""
    try:
        if r.status_code != 200:              # 429 means: too many questions today
            raise OSError(r.status_code)
        while len(found) < 30:
            bite = r.raw.read(512)
            rest += bite.decode("ascii", "ignore") if bite else ""
            while True:
                end = rest.find('"hex"', 6)   # every plane starts with its number
                if end < 0 and bite:
                    break
                p = read(rest[:end] if end >= 0 else rest)
                if p:
                    found.append(p)
                rest = rest[end:] if end >= 0 else ""
                if not rest:
                    return found
            rest = rest[-4000:]
    finally:
        r.close()
    return found

planes, km, asked, awake, told, trouble = [], 50, None, time.ticks_ms(), set(), ""
before = time.ticks_ms()
while True:
    now = time.ticks_ms()
    if button.value() == 0:                   # press: see closer or further. It also wakes the radar up
        km = {50: 100, 100: 20, 20: 50}[km]
        awake, asked = now, None
        time.sleep_ms(300)
    busy = time.ticks_diff(now, awake) < 15 * 60_000
    if asked is None or time.ticks_diff(now, asked) > (30_000 if busy else 300_000):    # every half minute, later every five
        asked = now
        try:
            planes, trouble = ask(km), ""
            before = time.ticks_ms()
        except (OSError, ValueError, MemoryError):
            trouble = "no net"
    now = time.ticks_ms()
    hours = time.ticks_diff(now, before) / 3_600_000
    before = now
    for p in planes:                          # between two answers they fly on by themselves
        p[1] += p[3] * hours
        p[2] += p[4] * hours
    planes.sort(key=lambda p: p[1] ** 2 + p[2] ** 2)
    oled.fill(0)
    for a in range(0, 360, 12):               # two dotted circles, and you in the middle
        x, y = math.sin(math.radians(a)), math.cos(math.radians(a))
        oled.pixel(int(32 + 31 * x), int(32 - 31 * y), 1)
        oled.pixel(int(32 + 15 * x), int(32 - 15 * y), 1)
    oled.fill_rect(31, 31, 2, 2, 1)
    angle = math.radians(now // 12 % 360)
    oled.line(32, 32, int(32 + 30 * math.sin(angle)), int(32 - 30 * math.cos(angle)), 1)
    for p in planes:
        x, y = 32 + p[1] / km * 31, 32 - p[2] / km * 31
        if (x - 32) ** 2 + (y - 32) ** 2 < 31 ** 2:
            oled.fill_rect(int(x) - 1, int(y) - 1, 3, 3, 1)
    if planes and not trouble:
        p = planes[0]
        far = math.sqrt(p[1] ** 2 + p[2] ** 2)
        side = ("N", "NE", "E", "SE", "S", "SW", "W", "NW")[int((math.degrees(math.atan2(p[1], p[2])) + 382.5) % 360 // 45)]
        for i, s in enumerate((p[0][:7], "%d km" % far, side, "%d m" % p[5])):
            oled.text(s, 70, 2 + i * 13, 1)
        if far < CLOSE and p[0] not in told:  # once for each plane: look up!
            told.add(p[0])
            buzzer.duty_u16(8000)
            time.sleep_ms(120)
            buzzer.duty_u16(0)
    else:
        oled.text(trouble or "no one", 70, 2, 1)
    if len(told) > 50:
        told.clear()
    oled.text("%dkm" % km, 70, 56, 1)
    oled.show()
    time.sleep_ms(40)
