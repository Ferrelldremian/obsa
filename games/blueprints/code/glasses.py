# Smart Glasses: the time, a stopwatch and your notes float in front of one eye. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
import time, network, ntptime
from machine import Pin, I2C
from ssd1306 import SSD1306_I2C

WIFI, PASSWORD = "your phone's hotspot", "its password"
HOURS = 8                                      # Malaysia is 8 hours ahead of UTC
NOTES = ["Physics: F = m x a", "Buy milk", "Bus at 7:10"]

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
oled.write_cmd(0xA0)                           # you see it in a mirror, so draw it the wrong way round
button = Pin(26, Pin.IN, Pin.PULL_UP)

def screen(*lines):                            # only the middle: the edges are out of focus
    oled.fill(0)
    for i, s in enumerate(lines):
        oled.text(s, (128 - len(s) * 8) // 2, 12 + i * 16)
    oled.show()

def get_time():
    w = network.WLAN(network.STA_IF)
    w.active(True)
    w.connect(WIFI, PASSWORD)
    for _ in range(30):
        if w.isconnected():
            break
        time.sleep_ms(400)
    try:
        ntptime.settime()
        ok = True
    except OSError:
        ok = False
    w.active(False)                            # the radio eats the battery, so switch it off again
    return ok

screen("Hello")
right = get_time()

def pressed():                                 # "" nothing, "short", "long"
    if button.value():
        return ""
    t = time.ticks_ms()
    while button.value() == 0:
        time.sleep_ms(10)
    return "long" if time.ticks_diff(time.ticks_ms(), t) > 600 else "short"

page, note, began, stopped = 0, 0, None, 0
while True:
    p = pressed()
    if p == "long":                            # next page
        page = (page + 1) % 3
    if p == "short" and page == 1:             # start and stop the watch
        if began is None:
            began, stopped = time.ticks_ms(), 0
        elif stopped:
            began = None
        else:
            stopped = time.ticks_diff(time.ticks_ms(), began) or 1
    if p == "short" and page == 2:
        note = (note + 1) % len(NOTES)
    if page == 0:
        t = time.localtime(time.time() + HOURS * 3600)
        screen("%d:%02d" % (t[3], t[4]) if right else "no time", "%d/%d" % (t[2], t[1]) if right else "")
    elif page == 1:
        ms = 0 if began is None else stopped or time.ticks_diff(time.ticks_ms(), began)
        screen("stopwatch", "%d:%02d.%d" % (ms // 60000, ms // 1000 % 60, ms // 100 % 10))
    else:
        words, line, lines = NOTES[note].split(), "", []
        for w in words:                        # cut the note into lines of 14 letters
            if len(line) + len(w) + 1 > 14:
                lines.append(line)
                line = ""
            line = (line + " " + w).strip()
        screen(*(lines + [line])[:3])
    time.sleep_ms(60)
