# Space Station Pointer: an arrow that follows the real space station across the sky. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
# Where it is comes from wheretheiss.at. Free, and please not more than one question a second.
import time, math, network, requests
from machine import Pin, PWM, I2C
from ssd1306 import SSD1306_I2C

WIFI, PASSWORD = "your wifi", "its password"
LAT, LON = 3.15, 101.70                       # where you are. In a maps app, hold your finger on your home to see it
FLIP_TURN, FLIP_TILT = False, False           # True if that servo goes the wrong way round

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
turn, tilt = PWM(Pin(18), freq=50), PWM(Pin(19), freq=50)
buzzer = PWM(Pin(25), freq=1800, duty_u16=0)
wlan = network.WLAN(network.STA_IF)
wlan.active(True)

def point(lat, lon, km):                      # a place on or above the Earth, as x, y, z from its middle
    a, b = math.radians(lat), math.radians(lon)
    r = 6371 + km
    return r * math.cos(a) * math.cos(b), r * math.cos(a) * math.sin(b), r * math.sin(a)

def look(lat, lon, km):                       # which way to look: degrees from north, degrees up, and how far
    me, it = point(LAT, LON, 0), point(lat, lon, km)
    x, y, z = (q - p for p, q in zip(me, it))
    a, b = math.radians(LAT), math.radians(LON)
    east = -math.sin(b) * x + math.cos(b) * y
    north = -math.sin(a) * math.cos(b) * x - math.sin(a) * math.sin(b) * y + math.cos(a) * z
    up = math.cos(a) * math.cos(b) * x + math.cos(a) * math.sin(b) * y + math.sin(a) * z
    return math.degrees(math.atan2(east, north)) % 360, math.degrees(math.atan2(up, math.sqrt(east ** 2 + north ** 2))), math.sqrt(x * x + y * y + z * z)

def servo(s, angle, flip):
    angle = max(0, min(180, 180 - angle if flip else angle))
    s.duty_ns(int(600_000 + angle * 10_000))

def aim(way, high):                           # a servo only turns half a circle, so for the west side the arrow leans over backwards
    if way >= 180:
        way, high = way - 180, 180 - high
    return way, high

def ask():
    if not wlan.isconnected():
        wlan.connect(WIFI, PASSWORD)
        for _ in range(30):
            if wlan.isconnected():
                break
            time.sleep_ms(500)
    r = requests.get("https://api.wheretheiss.at/v1/satellites/25544")
    try:
        d = r.json()
        return d["latitude"], d["longitude"], d["altitude"], d["visibility"]
    finally:
        r.close()

now_at = [90.0, 0.0]                          # where the arrow is
above = False
while True:
    try:
        lat, lon, km, light = ask()
    except (OSError, ValueError, KeyError):
        oled.fill(0)
        oled.text("no net", 0, 0, 1)
        oled.show()
        time.sleep(10)
        continue
    way, high, far = look(lat, lon, km)
    if high > 0 and not above:                # it just came up over the horizon
        for f in (1200, 1500, 1800):
            buzzer.freq(f)
            buzzer.duty_u16(9000)
            time.sleep_ms(150)
        buzzer.duty_u16(0)
    above = high > 0
    oled.fill(0)
    oled.text("ABOVE YOU" if above else "under the ground", 0, 0, 1)
    oled.text("%d km away" % round(far), 0, 16, 1)
    oled.text("%s, %d up" % (("N", "NE", "E", "SE", "S", "SW", "W", "NW")[int((way + 22.5) % 360 // 45)], round(high)), 0, 28, 1)
    oled.text("over %d%s %d%s" % (abs(lat), "N" if lat >= 0 else "S", abs(lon), "E" if lon >= 0 else "W"), 0, 40, 1)
    oled.text("in the sun" if light == "daylight" else "in the dark", 0, 54, 1)
    oled.show()
    goal = aim(way, max(0, high))             # while it's under the ground, the arrow lies flat and shows the direction
    for _ in range(100):                      # five seconds of slow, smooth turning
        for i in (0, 1):
            step = goal[i] - now_at[i]
            now_at[i] += max(-1.5, min(1.5, step))
        servo(turn, now_at[0], FLIP_TURN)
        servo(tilt, now_at[1], FLIP_TILT)
        time.sleep_ms(50)
