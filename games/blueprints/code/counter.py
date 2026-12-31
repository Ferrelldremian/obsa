# Live Counter: how many people visited your Roblox game. MicroPython on an ESP32.
import time, network, framebuf, requests
from machine import Pin, SPI

WIFI, PASSWORD = "your wifi", "its password"
GAME = 0                       # your universe ID: Creator Dashboard > your game > ... > Copy Universe ID

spi = SPI(2, baudrate=1_000_000, sck=Pin(18), mosi=Pin(23), miso=Pin(19))
cs = Pin(5, Pin.OUT, value=1)
buf = bytearray(32)
fb = framebuf.FrameBuffer(buf, 32, 8, framebuf.MONO_HLSB)

def send(*pairs):              # one (register, value) pair for each of the four blocks
    cs.off()
    for reg, val in pairs:
        spi.write(bytes((reg, val)))
    cs.on()

def show():
    for row in range(8):
        send(*[(row + 1, buf[row * 4 + block]) for block in range(4)])

for reg, val in ((15, 0), (11, 7), (9, 0), (10, 2), (12, 1)):     # test off, 8 rows, plain dots, brightness, on
    send(*[(reg, val)] * 4)

def write(text):
    if len(text) <= 4:
        fb.fill(0)
        fb.text(text, 32 - len(text) * 8, 0)
        show()
        time.sleep(4)
        return
    for x in range(32, -len(text) * 8, -1):                       # too long: let it run through
        fb.fill(0)
        fb.text(text, x, 0)
        show()
        time.sleep_ms(35)

wlan = network.WLAN(network.STA_IF)
wlan.active(True)

def visits():
    if not wlan.isconnected():
        wlan.connect(WIFI, PASSWORD)
        for _ in range(40):
            if wlan.isconnected():
                break
            time.sleep_ms(500)
    r = requests.get("https://games.roblox.com/v1/games?universeIds=%d" % GAME)
    try:
        g = r.json()["data"][0]
        return g["visits"], g["playing"]
    finally:
        r.close()

old = None
while True:
    try:
        total, playing = visits()
        if old is not None and total > old:
            write("+%d" % (total - old))
        old = total
        for _ in range(4):                                        # ask again about once a minute
            write("%d visits" % total)
            write("%d playing" % playing)
    except (OSError, ValueError, IndexError, KeyError):
        write("no net")
        time.sleep(20)
