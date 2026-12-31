# Tracker Finder: finds Bluetooth tags near you. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
import bluetooth, time
from machine import Pin, I2C, PWM
from ssd1306 import SSD1306_I2C

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
button = Pin(26, Pin.IN, Pin.PULL_UP)
buzzer = PWM(Pin(25), freq=1800, duty_u16=0)
seen = {}                                     # address: [kind, power, when last heard, when first heard]

def kind(data):                               # an advert is a row of blocks: length, type, content
    i = 0
    while i + 1 < len(data) and data[i]:
        what, body = data[i + 1], data[i + 2:i + 1 + data[i]]
        if what == 0xFF and body[:4] == b"\x4c\x00\x12\x19":
            return "Apple tag"                # away from its owner
        if what == 0x16 and len(body) > 2:
            if body[:2] == b"\x5a\xfd":
                return "Samsung tag"
            if body[:2] == b"\xaa\xfe" and body[2] in (0x40, 0x41):
                return "Google tag"
            if body[:2] == b"\xed\xfe":
                return "Tile"
        i += 1 + data[i]
    return None

def heard(event, data):
    if event == 5:                            # 5 = somebody is calling
        _, addr, _, power, advert = data
        key, now = bytes(addr), time.ticks_ms()
        old = seen.get(key)
        if old:
            old[1] = (old[1] * 3 + power) // 4
            old[2] = now
            old[0] = old[0] or kind(bytes(advert))
        elif len(seen) < 80:
            seen[key] = [kind(bytes(advert)), power, now, now]

ble = bluetooth.BLE()
ble.active(True)
ble.irq(heard)
ble.gap_scan(0, 60_000, 30_000)               # listen for ever, without asking anybody anything

pick = 0
while True:
    now = time.ticks_ms()
    for key in [k for k, v in list(seen.items()) if time.ticks_diff(now, v[2]) > 30_000]:
        del seen[key]
    tags = sorted([v for v in list(seen.values()) if v[0]], key=lambda v: -v[1])
    if button.value() == 0:
        pick += 1
        while button.value() == 0:
            time.sleep_ms(10)
    oled.fill(0)
    if tags:
        name, power, _, first = tags[pick % len(tags)]
        near = max(0, min(100, (power + 95) * 100 // 60))      # -95 is far away, -35 is touching it
        oled.text("%s %d/%d" % (name, pick % len(tags) + 1, len(tags)), 0, 0)
        oled.rect(0, 16, 128, 18, 1)
        oled.fill_rect(2, 18, near * 124 // 100, 14, 1)
        oled.text("%d dBm" % power, 0, 40)
        oled.text("here %d min" % (time.ticks_diff(now, first) // 60_000), 0, 52)
        oled.show()
        buzzer.duty_u16(8000)
        time.sleep_ms(25)
        buzzer.duty_u16(0)
        time.sleep_ms(60 + (100 - near) * 9)                   # closer = faster
    else:
        oled.text("NO TAGS", 0, 0)
        oled.text("%d other things" % len(seen), 0, 16)
        oled.text("with Bluetooth", 0, 28)
        oled.show()
        time.sleep_ms(300)
