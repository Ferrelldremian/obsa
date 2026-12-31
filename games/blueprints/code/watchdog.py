# Fake Wi-Fi Detector. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
import json, network, time
from machine import Pin, I2C, PWM
from ssd1306 import SSD1306_I2C

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
trust = Pin(26, Pin.IN, Pin.PULL_UP)
buzzer = PWM(Pin(25), freq=1000, duty_u16=0)
wlan = network.WLAN(network.STA_IF)
wlan.active(True)

try:
    with open("known.json") as f:
        known = json.load(f)           # name: [is it locked, [the boxes that send it]]
except (OSError, ValueError):
    known = {}

def show(*lines):
    oled.fill(0)
    for i, line in enumerate(lines[:6]):
        oled.text(line[:16], 0, i * 11)
    oled.show()

def look():
    found = {}
    for name, box, channel, power, lock, hidden in wlan.scan():
        name = name.decode("utf-8")
        if name:
            n = found.setdefault(name, [])
            n.append((box.hex(), power, lock > 0))
    return found

def check(found):
    bad = []
    for name, boxes in found.items():
        if name in known:
            locked, mine = known[name]
            for box, power, lock in boxes:
                if locked and not lock:
                    bad.append(("FAKE", name, power))       # your network has a lock, this copy has none
                elif box not in mine:
                    bad.append(("new box", name, power))    # could be a new router or repeater, or a copy
    return sorted(bad, key=lambda b: (b[0] != "FAKE", -b[2]))

while True:
    found = look()
    if trust.value() == 0:                                  # hold the button: everything here is fine
        for name, boxes in found.items():
            old = known.get(name, [False, []])
            known[name] = [old[0] or all(b[2] for b in boxes), sorted(set(old[1] + [b[0] for b in boxes]))]
        with open("known.json", "w") as f:
            json.dump(known, f)
        show("Learned", "%d networks" % len(found))
        time.sleep(2)
        continue
    bad = check(found)
    if not known:
        show("Hold the button", "at home to learn", "your networks")
    elif bad:
        kind, name, power = bad[0]
        show("!! " + kind, name, "%d dBm" % power, "", "Don't log in" if kind == "FAKE" else "Did you change", "" if kind == "FAKE" else "your router?")
        if kind == "FAKE":
            for hz in (1500, 1100) * 3:
                buzzer.freq(hz)
                buzzer.duty_u16(12_000)
                time.sleep_ms(120)
            buzzer.duty_u16(0)
    else:
        show("ALL GOOD", "%d networks" % len(found), "%d known" % sum(n in known for n in found))
    time.sleep(3)
