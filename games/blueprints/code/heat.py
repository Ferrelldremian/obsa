# Heat Vision: 64 dots that show how warm things are. MicroPython on a Raspberry Pi Pico. Save it as main.py.
import time
from machine import Pin, I2C
from neopixel import NeoPixel

BRIGHT = 24                                   # 0 to 255. More than 40 is too much for a USB port
TURN = 0                                      # 0, 1, 2 or 3: turns the picture a quarter each time
MIRROR = False                                # True if left and right are swapped
ZIGZAG = False                                # True if every second row of your lights runs backwards

i2c = I2C(0, sda=Pin(4), scl=Pin(5), freq=400_000)
lights = NeoPixel(Pin(15), 64)
hold = Pin(17, Pin.IN, Pin.PULL_UP)
COLOURS = ((0, 0, 40), (0, 20, 255), (170, 0, 200), (255, 40, 0), (255, 170, 0), (255, 255, 255))   # cold to hot

def colour(k):                                # k from 0 to 1, anything between two colours gets mixed
    k = min(0.999, max(0, k)) * (len(COLOURS) - 1)
    a, b = COLOURS[int(k)], COLOURS[int(k) + 1]
    k -= int(k)
    return tuple(int((x + (y - x) * k) * BRIGHT / 255) for x, y in zip(a, b))

def place(i):                                 # which light belongs to which dot of the sensor
    x, y = i % 8, i // 8
    if MIRROR:
        x = 7 - x
    for _ in range(TURN):
        x, y = 7 - y, x
    if ZIGZAG and y % 2:
        x = 7 - x
    return y * 8 + x

def find():                                   # the sensor sits at one of two addresses
    while True:
        for a in (0x69, 0x68):
            try:
                i2c.writeto_mem(a, 0x00, b"\x00")     # wake up
                time.sleep_ms(50)
                i2c.writeto_mem(a, 0x01, b"\x3f")     # start fresh
                time.sleep_ms(50)
                i2c.writeto_mem(a, 0x02, b"\x00")     # ten pictures a second
                return a
            except OSError:
                pass
        lights[0] = (20, 0, 0)                # one red light: I can't find the sensor, check its wires
        lights.write()
        time.sleep(1)

address = find()
time.sleep_ms(300)
low, high = 22.0, 32.0
while True:
    if hold.value() == 0:                     # hold the button and the picture stands still
        time.sleep_ms(50)
        continue
    try:
        raw = i2c.readfrom_mem(address, 0x80, 128)
    except OSError:
        address = find()
        continue
    heat = []
    for i in range(64):
        n = (raw[i * 2 + 1] & 15) << 8 | raw[i * 2]
        heat.append((n - 4096 if n > 2047 else n) / 4)        # four steps make one degree
    low += (min(heat) - low) * 0.2            # the coldest dot is blue and the hottest white, whatever they are
    high += (max(heat) - high) * 0.2
    span = max(5, high - low)                 # a wall with one temperature should stay calm
    for i in range(64):
        lights[place(i)] = colour((heat[i] - low) / span)
    lights.write()
    time.sleep_ms(90)
