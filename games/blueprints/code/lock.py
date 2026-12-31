# Secret Box: opens only for your tags. MicroPython on an ESP32.
import json, time
from machine import Pin, I2C, PWM

i2c = I2C(0, sda=Pin(21), scl=Pin(22), freq=100_000)
servo = PWM(Pin(18), freq=50)
led = Pin(2, Pin.OUT, value=0)
learn = Pin(26, Pin.IN, Pin.PULL_UP)          # this button sits INSIDE the box
OPEN, SHUT = 95, 10                           # degrees of the bolt: try what fits your box

try:
    with open("tags.json") as f:
        mine = json.load(f)
except (OSError, ValueError):
    mine = []

def bolt(angle):
    servo.duty_ns(600_000 + angle * 10_000)
    time.sleep_ms(500)
    servo.duty_u16(0)                         # let go, so it doesn't hum

def nfc(data, n, wait=500):
    body = b"\xd4" + data
    size = len(body)
    i2c.writeto(0x24, b"\x00\x00\xff" + bytes([size, -size & 255]) + body + bytes([-sum(body) & 255, 0]))
    for length in (7, n + 10):                # first a short "got it", then the answer
        start = time.ticks_ms()
        while i2c.readfrom(0x24, 1)[0] != 1:
            if time.ticks_diff(time.ticks_ms(), start) > wait:
                return None
            time.sleep_ms(5)
        answer = i2c.readfrom(0x24, length)
    return answer[8:8 + answer[4] - 2]

def blink(times, ms):
    for _ in range(times):
        led.on()
        time.sleep_ms(ms)
        led.off()
        time.sleep_ms(ms)

while True:                                   # wake the reader; it may miss the first call
    try:
        nfc(b"\x14\x01\x14\x01", 0)
        nfc(b"\x32\x05\xff\x01\x02", 0)
        break
    except OSError:
        blink(1, 200)

is_open = not mine                            # a new box starts open, so you can reach the button
bolt(OPEN if is_open else SHUT)
wrong = 0
while True:
    a = nfc(b"\x4a\x01\x00", 20)
    if not a or a[0] != 1:
        time.sleep_ms(150)
        continue
    tag = a[6:6 + a[5]].hex()
    if learn.value() == 0 and is_open:        # hold the button and show a tag: it becomes a key
        if tag not in mine:
            mine.append(tag)
            with open("tags.json", "w") as f:
                json.dump(mine, f)
        blink(5, 60)
    elif tag in mine:
        wrong = 0
        is_open = not is_open
        bolt(OPEN if is_open else SHUT)
        blink(1, 300)
    else:
        wrong += 1
        blink(3, 100)
        time.sleep(min(60, 2 ** wrong))       # every wrong tag makes the next try wait longer
    time.sleep(1)
