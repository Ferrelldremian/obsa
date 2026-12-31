# Wi-Fi Sixth Sense: feels somebody walk through your room, because people are full of water and Wi-Fi doesn't like water.
# MicroPython on an ESP32. Once, in the console:  import mip; mip.install("ssd1306")
import time, network
from machine import Pin, PWM, I2C
from ssd1306 import SSD1306_I2C

WIFI, PASSWORD = "your own Wi-Fi", "its password"
TOUCHY = 2.5                                   # smaller feels more, and makes more mistakes

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
buzzer = PWM(Pin(27), freq=2000, duty_u16=0)

def show(a, b=""):
    oled.fill(0)
    oled.text(a, 0, 4)
    oled.text(b, 0, 26)
    oled.show()

wlan = network.WLAN(network.STA_IF)
wlan.active(True)

def join():
    while not wlan.isconnected():
        show("Looking for", WIFI[:16])
        try:
            wlan.connect(WIFI, PASSWORD)
        except OSError:
            pass
        for _ in range(40):
            if wlan.isconnected():
                break
            time.sleep_ms(250)

def spread(v):                                 # how much the numbers jump about
    m = sum(v) / len(v)
    return (sum((x - m) ** 2 for x in v) / len(v)) ** 0.5

def feel(n):                                   # n numbers, ten a second. -40 is strong, -80 is weak
    out = []
    while len(out) < n:
        try:
            out.append(wlan.status("rssi"))
        except OSError:                        # the Wi-Fi is gone
            join()
        time.sleep_ms(100)
    return out

join()
for s in range(10, 0, -1):
    show("Leave the room", "%d" % s)
    time.sleep(1)
show("Learning what", "empty feels like")
calm = max(0.4, spread(feel(120)))             # the numbers never stand quite still, also in an empty room

last, bars, home = feel(20), [0] * 32, False
quiet_for, visits = 0, 0
while True:
    last = last[5:] + feel(5)
    much = spread(last) / calm
    bars = bars[1:] + [min(30, int(much * 5))]
    if much > TOUCHY:
        quiet_for = 0
        if not home:
            home = True
            visits += 1
            buzzer.duty_u16(12_000)
            time.sleep_ms(80)
            buzzer.duty_u16(0)
    else:
        quiet_for += 1
        if quiet_for > 10:                     # five seconds without a jump
            home = False
        calm = calm * 0.998 + max(0.4, spread(last)) * 0.002   # the room changes slowly, so learn slowly
    oled.fill(0)
    oled.text("SOMEBODY" if home else "empty", 0, 2)
    oled.text(str(visits), 104, 2)
    for i, h in enumerate(bars):
        oled.fill_rect(i * 4, 62 - h, 3, h + 1, 1)
    line = 62 - int(TOUCHY * 5)
    oled.line(0, line, 127, line, 1)
    oled.show()
