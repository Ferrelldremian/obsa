# Speed Radar: how fast is that ball, bike or dog? MicroPython on a Raspberry Pi Pico.
# Once, in Thonny under Tools, Manage packages: ssd1306
import math, time, framebuf
from machine import Pin, I2C, ADC
from ssd1306 import SSD1306_I2C

N, RATE = 256, 10_000                         # 256 looks, 10,000 a second. Fastest it can see: 110 km/h
HZ = 44.7                                     # a 24.125 GHz wave comes back 44.7 Hz higher for every km/h
LOW = 4                                       # below this is the hum of the wall sockets. It means 3.5 km/h
SURE = 25                                     # one tone must be this much stronger than the rest

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(4), scl=Pin(5), freq=400_000))
ear = ADC(Pin(26))
button = Pin(17, Pin.IN, Pin.PULL_UP)

SOFT = [0.5 - 0.5 * math.cos(2 * math.pi * i / N) for i in range(N)]      # fade in and out, or the ends click
TURN = [complex(math.cos(2 * math.pi * i / N), -math.sin(2 * math.pi * i / N)) for i in range(N // 2)]
SWAP = [int("".join(reversed("{:08b}".format(i))), 2) for i in range(N)]
looks = [0] * N

def listen():                                 # 256 numbers, exactly 100 millionths of a second apart
    gap, t = 1_000_000 // RATE, time.ticks_us()
    for i in range(N):
        while time.ticks_diff(time.ticks_us(), t) < 0:
            pass
        looks[i] = ear.read_u16()
        t = time.ticks_add(t, gap)

def tones():                                  # FFT: which tones are in there, and how strong is each?
    middle = sum(looks) / N
    x = [complex((looks[j] - middle) * SOFT[j], 0) for j in SWAP]
    size = 1
    while size < N:
        jump = N // (2 * size)
        for start in range(0, N, 2 * size):
            for k in range(size):
                a, b = x[start + k], x[start + k + size] * TURN[k * jump]
                x[start + k], x[start + k + size] = a + b, a - b
        size *= 2
    return [v.real * v.real + v.imag * v.imag for v in x[:N // 2]]

def speed():                                  # km/h, or None when nothing moves
    listen()
    p = tones()
    hills = [i for i in range(LOW, N // 2 - 1) if p[i - 1] < p[i] >= p[i + 1]]                # a tone is a hill, hum only slopes down
    if not hills:
        return None
    top = max(hills, key=lambda i: p[i])
    rest = [p[i] for i in range(LOW, N // 2 - 1) if abs(i - top) > 2]
    if p[top] < SURE * (sum(rest) / len(rest) + 1):
        return None
    near = p[top - 1] + p[top] + p[top + 1]
    exact = ((top - 1) * p[top - 1] + top * p[top] + (top + 1) * p[top + 1]) / near
    return exact * RATE / N / HZ

small = framebuf.FrameBuffer(bytearray(8 * 3), 24, 8, framebuf.MONO_HLSB)

def big(text, x, y, k):                       # the small letters, each dot k times as wide and high
    small.fill(0)
    small.text(text, 0, 0, 1)
    for b in range(8):
        for a in range(8 * len(text)):
            if small.pixel(a, b):
                oled.fill_rect(x + a * k, y + b * k, k, k, 1)

def draw(now, best):
    oled.fill(0)
    big("%3d" % round(now) if now else " --", 0, 2, 4)
    oled.text("km/h", 96, 26)
    oled.text("Best %d" % round(best), 0, 52)
    oled.show()

now, best, seen = 0, 0, time.ticks_ms()
draw(now, best)
while True:
    v = speed()
    if v:
        fresh = time.ticks_diff(time.ticks_ms(), seen) > 1500
        now = v if fresh else max(now, v)     # of one throw, keep the fastest moment
        best = max(best, v)
        seen = time.ticks_ms()
        draw(now, best)
    elif now and time.ticks_diff(time.ticks_ms(), seen) > 4000:
        now = 0
        draw(now, best)
    if button.value() == 0:                   # a new round
        now = best = 0
        draw(now, best)
        while button.value() == 0:
            time.sleep_ms(10)
