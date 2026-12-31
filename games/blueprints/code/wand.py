# Magic Wand: flick it and the TV obeys. MicroPython on an ESP32.
# Teach it once: hold the button, press a key on your remote, then flick the wand the way you want for that key.
import time, json, esp32
from machine import Pin, I2C

i2c = I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000)
MPU = 0x68
time.sleep_ms(100)
i2c.writeto_mem(MPU, 0x6B, b"\x00")            # wake the sensor up
i2c.writeto_mem(MPU, 0x1B, b"\x18")            # up to 2000 degrees a second
ir_in = Pin(4, Pin.IN)
button = Pin(26, Pin.IN, Pin.PULL_UP)
light = Pin(2, Pin.OUT)
rmt = esp32.RMT(0, pin=Pin(5), clock_div=80, tx_carrier=(38000, 33, 1))

try:
    spells = json.load(open("spells.json"))
except (OSError, ValueError):
    spells = {}

def turning():                                 # degrees a second round the three axes
    b = i2c.readfrom_mem(MPU, 0x43, 6)
    v = []
    for k in (0, 2, 4):
        n = b[k] << 8 | b[k + 1]
        v.append((n - 65536 if n > 32767 else n) / 16.4)
    return v

def flick(wait=0):                             # waits for one quick move and gives it a name
    start = time.ticks_ms()
    while True:
        x, y, z = turning()
        if max(abs(x), abs(y), abs(z)) > 250:
            break
        if wait and time.ticks_diff(time.ticks_ms(), start) > wait:
            return None
        if not wait and button.value() == 0:
            return None
        time.sleep_ms(8)
    big = [x, y, z]
    for _ in range(16):                        # look at the strongest moment of the move
        now = turning()
        if max(map(abs, now)) > max(map(abs, big)):
            big = now
        time.sleep_ms(8)
    n = max(range(3), key=lambda k: abs(big[k]))
    time.sleep_ms(350)                         # the hand swings back: don't count that
    return ("up", "down")[big[n] < 0] if n == 0 else ("twist", "untwist")[big[n] < 0] if n == 1 else ("left", "right")[big[n] < 0]

def listen(limit=6000):                        # writes down how long every flash of the remote is
    start = time.ticks_ms()
    while ir_in.value():
        if time.ticks_diff(time.ticks_ms(), start) > limit:
            return None
    times, level, t = [], 0, time.ticks_us()
    while len(times) < 200:
        while ir_in.value() == level:
            if time.ticks_diff(time.ticks_us(), t) > 15_000:
                return times if len(times) > 10 else None
        now = time.ticks_us()
        times.append(time.ticks_diff(now, t))
        t, level = now, 1 - level
    return times

def blink(n):
    for _ in range(n):
        light.value(1)
        time.sleep_ms(90)
        light.value(0)
        time.sleep_ms(90)

blink(1)
while True:
    if button.value() == 0:                    # teach
        light.value(1)
        code = listen()
        light.value(0)
        while button.value() == 0:
            time.sleep_ms(10)
        if code:
            blink(2)
            move = flick(5000)
            if move:
                spells[move] = code
                with open("spells.json", "w") as f:
                    json.dump(spells, f)
                blink(4)
        continue
    move = flick()
    if move in spells:
        rmt.write_pulses(spells[move], 1)
        blink(1)
