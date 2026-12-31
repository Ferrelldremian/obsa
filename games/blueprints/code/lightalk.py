# Light Messenger: sends words with nothing but light. MicroPython on a Raspberry Pi Pico. The same program goes on both boxes.
# Write in Thonny's console and press Enter. The other box shows it on its screen.
import time, sys, select
from machine import Pin, I2C, ADC
from ssd1306 import SSD1306_I2C

BIT = 25                                       # ms for one bit. Smaller is faster, until it makes mistakes
lamp = Pin(15, Pin.OUT, value=0)
eye = ADC(Pin(26))
oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(4), scl=Pin(5), freq=400_000))

def show(top, text):
    oled.fill(0)
    oled.text(top, 0, 0)
    for i in range(0, min(len(text), 96), 16):
        oled.text(text[i:i + 16], 0, 14 + i // 16 * 8)
    oled.show()

def bright():
    return sum(eye.read_u16() for _ in range(4)) // 4

def wait_until(t):
    while time.ticks_diff(t, time.ticks_ms()) > 0:
        pass

def send(text):
    data = text.encode()[:120]
    data = bytes([len(data)]) + data
    data += bytes([sum(data) & 255])           # a check number at the end
    t = time.ticks_ms()
    def put(v):
        nonlocal t
        lamp.value(v)
        t += BIT
        wait_until(t)
    for v in (1, 0, 1, 0, 1, 1):               # "listen, here comes something"
        put(v)
    for byte in data:
        put(0)                                 # one dark and one light bit in front of every letter
        put(1)
        for k in range(8):
            put(byte >> k & 1)
    lamp.value(0)

def edge(up, limit):                           # waits for the light to go on (or off)
    start = time.ticks_ms()
    while (bright() > level) != up:
        if time.ticks_diff(time.ticks_ms(), start) > limit:
            return None
    return time.ticks_ms()

def receive():
    for up in (False, True, False, True):      # follow 1 0 1 0 1 1
        if edge(up, BIT * 2) is None:
            return None
    out, need = b"", 1
    while len(out) < need:
        t = edge(False, BIT * 3)               # dark, then light: set the clock again for every letter
        if t is None:
            return None
        t = edge(True, BIT * 2)
        if t is None:
            return None
        byte = 0
        for k in range(8):
            wait_until(t + BIT + BIT // 2 + k * BIT)
            byte |= (bright() > level) << k
        wait_until(t + BIT * 9 - BIT // 4)
        out += bytes([byte])
        if len(out) == 1:
            if not 0 < byte <= 120:
                return None
            need = byte + 2
        if out[-1] >> 7 == 0 and len(out) < need:
            continue                           # it is dark already: the next letter starts with dark
    if sum(out[:-1]) & 255 != out[-1]:
        return "?"
    return out[1:-1].decode()

room = bright()
level = room + 6000
keys = select.poll()
keys.register(sys.stdin, select.POLLIN)
show("READY", "Point the boxes at each other")
while True:
    b = bright()
    if b > level:
        text = receive()
        if text:
            show("GOT", "Mistake. Send it again" if text == "?" else text)
    else:
        room = (room * 63 + b) // 64           # follow the light in the room slowly
        level = room + 6000
    if keys.poll(0):
        text = sys.stdin.readline().strip()
        if text:
            show("SENDING", text)
            send(text)
            show("SENT", text)
