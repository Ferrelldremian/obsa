# Air Writer: wave it in the dark and a word hangs in the air. MicroPython on an ESP32.
import time
from machine import Pin, I2C
from neopixel import NeoPixel
import framebuf

WORDS = ["DREX", "HELLO", "WOW!"]
COLOURS = [(90, 0, 20), (0, 70, 90), (80, 60, 0)]   # keep them low: 8 lights at full power pull half an ampere

np = NeoPixel(Pin(13), 8)
button = Pin(26, Pin.IN, Pin.PULL_UP)
i2c = I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000)
time.sleep_ms(100)
i2c.writeto_mem(0x68, 0x6B, b"\x00")           # wake the motion sensor
i2c.writeto_mem(0x68, 0x1C, b"\x18")           # it may feel up to 16 g, waving is rough

def push():                                    # how hard it is pushed sideways
    b = i2c.readfrom_mem(0x68, 0x3B, 2)
    n = b[0] << 8 | b[1]
    return (n - 65536 if n > 32767 else n) / 2048

def columns(word):                             # turns the word into columns of 8 dots
    w = len(word) * 8
    fb = framebuf.FrameBuffer(bytearray(w), w, 8, framebuf.MONO_HLSB)
    fb.fill(0)
    fb.text(word, 0, 0)
    return [[fb.pixel(x, y) for y in range(8)] for x in range(w)]

def off():
    for i in range(8):
        np[i] = (0, 0, 0)
    np.write()

pick = 0
dots = columns(WORDS[0])
sweep = 160                                    # ms for one wave from side to side, measured again and again
side, turned = 0, time.ticks_ms()
off()
while True:
    if button.value() == 0:                    # next word
        pick = (pick + 1) % len(WORDS)
        dots = columns(WORDS[pick])
        while button.value() == 0:
            time.sleep_ms(10)
    g = push()
    if abs(g) < 1.5:
        continue
    new = 1 if g > 0 else -1                   # you push hardest where the wave turns round
    if new == side:
        continue
    now = time.ticks_ms()
    took = time.ticks_diff(now, turned)
    side, turned = new, now
    if not 60 < took < 500:                    # the first wave only measures
        continue
    sweep = (sweep * 3 + took) // 4
    time.sleep_ms(sweep // 6)                  # skip the slow end
    step = sweep * 1000 * 2 // 3 // len(dots)
    for col in (dots if side > 0 else reversed(dots)):   # on the way back, write it backwards
        for i in range(8):
            np[i] = COLOURS[pick % len(COLOURS)] if col[i] else (0, 0, 0)
        np.write()
        time.sleep_us(max(0, step - 300))      # filling the lights takes about 0.3 ms
    off()
