# 3D Scanner: turns a thing round, feels its shape with light and writes a 3D model. MicroPython on an ESP32.
# When it's done, open scan.obj in Blender, or in any free 3D viewer.
import math, time
from machine import Pin, ADC

ROUND = 72                                    # how many points on each ring
HIGH = 60                                     # stop at this height in millimetres
LAYER = 2                                     # millimetres between two rings
MIDDLE = 150                                  # millimetres from the sensor to the middle of the plate. Measure it!
THREAD = 1.25                                 # millimetres the sensor climbs in one turn of an M8 rod
FULL = 2048                                   # steps in one turn of this motor

plate = [Pin(p, Pin.OUT, value=0) for p in (13, 14, 27, 26)]
lift = [Pin(p, Pin.OUT, value=0) for p in (25, 33, 32, 23)]
eye = ADC(Pin(34), atten=ADC.ATTN_11DB)
button = Pin(4, Pin.IN, Pin.PULL_UP)
led = Pin(2, Pin.OUT, value=0)
PHASES = ((1, 1, 0, 0), (0, 1, 1, 0), (0, 0, 1, 1), (1, 0, 0, 1))
at = {"plate": 0, "lift": 0}

def step(name, pins, n):
    way = 1 if n > 0 else -1
    for _ in range(abs(n)):
        at[name] += way
        for p, v in zip(pins, PHASES[at[name] % 4]):
            p.value(v)
        time.sleep_ms(3)

def rest(pins):                               # let go, or the motor gets hot
    for p in pins:
        p.value(0)

def distance():                               # the middle 10 of 30 looks, in millimetres
    v = []
    for _ in range(30):
        v.append(eye.read_uv())
        time.sleep_ms(1)
    volt = max(0.2, sum(sorted(v)[10:20]) / 10 / 1_000_000)
    return 120.8 * volt ** -1.058             # this sensor: 2.7 V is close, 0.3 V is far

def ring():
    out = []
    for i in range(ROUND):
        d = distance()
        out.append(MIDDLE - d if 45 < d < MIDDLE - 2 else 0)       # 0 means: nothing there
        step("plate", plate, (i + 1) * FULL // ROUND - i * FULL // ROUND)
    return out

def smooth(r):                                # one wild point between two good ones gets their height
    return [sorted((r[i - 1], r[i], r[(i + 1) % ROUND]))[1] for i in range(ROUND)]

def write(f, n, r):                           # one ring of points, and the walls down to the ring below
    for i, v in enumerate(r):
        a = i * 2 * math.pi / ROUND
        f.write("v %.2f %.2f %.2f\n" % (v * math.cos(a), v * math.sin(a), n * LAYER))
    if n:
        for i in range(ROUND):
            a, b = n * ROUND + i + 1, n * ROUND + (i + 1) % ROUND + 1
            f.write("f %d %d %d %d\n" % (a - ROUND, b - ROUND, b, a))

def scan():
    rings = climbed = 0
    with open("scan.obj", "w") as f:
        for n in range(HIGH // LAYER):
            r = smooth(ring())
            if sum(1 for v in r if v > 0) < ROUND // 8:            # we are above the top of it
                break
            write(f, n, r)
            rings += 1
            up = int((n + 1) * LAYER / THREAD * FULL) - climbed
            step("lift", lift, up)
            climbed += up
            rest(lift)
            led.value(n % 2)
        if rings:                             # a lid on the top and one on the bottom, so it can be printed
            last = (rings - 1) * ROUND
            f.write("f " + " ".join(str(last + i + 1) for i in range(ROUND)) + "\n")
            f.write("f " + " ".join(str(ROUND - i) for i in range(ROUND)) + "\n")
    step("lift", lift, -climbed)              # back down for the next one
    rest(lift)
    rest(plate)
    return rings

while True:
    if button.value() == 0:
        led.on()
        n = scan()
        print(n, "rings, saved as scan.obj" if n else "I saw nothing. Is it in the middle of the plate?")
        led.off()
    time.sleep_ms(50)
