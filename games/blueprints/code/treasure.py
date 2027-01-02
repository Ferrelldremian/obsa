# Treasure Box: opens at one place on Earth and nowhere else. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
# Locked out? Plug in USB, delete place.json in Thonny and start it again: then it opens.
import json, math, time
from machine import Pin, PWM, I2C, UART
from ssd1306 import SSD1306_I2C

NEAR = 30                                     # metres. GPS is often 5 to 10 m wrong, so don't go below 20
HINTS = 50                                    # so many times it says how far. After that it only opens
OPEN, SHUT = 95, 10                           # degrees of the bolt: try what fits your box

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
gps = UART(2, baudrate=9600, tx=17, rx=16)
servo = PWM(Pin(18), freq=50)
ask = Pin(26, Pin.IN, Pin.PULL_UP)            # the button on the lid
hide = Pin(27, Pin.IN, Pin.PULL_UP)           # the button INSIDE the box

def show(*lines):
    oled.fill(0)
    for i, line in enumerate(lines):
        oled.text(line, 0, i * 13)
    oled.show()

def bolt(angle):
    servo.duty_ns(600_000 + angle * 10_000)
    time.sleep_ms(500)
    servo.duty_u16(0)                         # let go, so it doesn't hum

def load():
    try:
        with open("place.json") as f:
            return json.load(f)
    except (OSError, ValueError):
        return None

def save(box):
    with open("place.json", "w") as f:
        json.dump(box, f)

def degrees(text, side):                      # "0309.1234", "N" means 3 degrees and 9.1234 minutes. We count in millionths
    dot = text.index(".")
    d = int(text[:dot - 2]) * 1_000_000 + int(float(text[dot - 2:]) * 1_000_000 / 60)
    return -d if side in "SW" else d

def read(line):                               # one sentence from the satellites' receiver: where are we?
    try:
        text, check = line.decode().strip()[1:].split("*")
        x = 0
        for c in text:
            x ^= ord(c)
        f = text.split(",")
        if x != int(check, 16) or f[0][2:] != "GGA" or f[6] == "0":
            return None
        if int(f[7]) < 5 or float(f[8]) > 4:  # too few satellites, or all in one corner of the sky
            return None
        return degrees(f[2], f[3]), degrees(f[4], f[5])
    except (ValueError, IndexError):          # half a sentence
        return None

def where(wait=180):                          # asks until it knows, or gives up
    while gps.any():                          # throw away what's old
        gps.read()
    start = time.ticks_ms()
    while time.ticks_diff(time.ticks_ms(), start) < wait * 1000:
        line = gps.readline() if gps.any() else None
        spot = read(line) if line else None
        if spot:
            return spot
        show("Looking for", "satellites" + "." * (time.ticks_ms() // 500 % 4), "", "Go under the", "open sky")
        time.sleep_ms(50)
    return None

def metres(a, b):                             # the shortest way over a round Earth
    def rad(v):
        return math.radians(v / 1_000_000)
    up, side = rad(b[0] - a[0]), rad(b[1] - a[1])
    h = math.sin(up / 2) ** 2 + math.cos(rad(a[0])) * math.cos(rad(b[0])) * math.sin(side / 2) ** 2
    return 12_742_000 * math.asin(min(1, math.sqrt(h)))

def held(button, ms):
    start = time.ticks_ms()
    while button.value() == 0:
        if time.ticks_diff(time.ticks_ms(), start) > ms:
            return True
        time.sleep_ms(10)
    return False

def set_place():                              # the box is open. Carry it to the secret place
    bolt(OPEN)
    show("I'm open.", "Take me to the", "secret place and", "hold the button", "inside")
    while not held(hide, 2000):
        time.sleep_ms(20)
    spot = where()
    if not spot:
        show("No satellites.", "Try outside")
        time.sleep(3)
        return None
    for s in range(20, 0, -1):
        show("Place saved.", "Close the lid!", "", "Locked in %d" % s)
        time.sleep(1)
    box = {"place": spot, "tries": 0}
    save(box)
    bolt(SHUT)
    return box

box = load()
while True:
    while not box:
        box = set_place()
    show("Press the button", "", "%d hints left" % max(0, HINTS - box["tries"]))
    off = time.ticks_ms()
    while ask.value():
        if time.ticks_diff(time.ticks_ms(), off) > 20_000:
            oled.fill(0)                      # dark, to save the battery
            oled.show()
            off = time.ticks_ms()
        time.sleep_ms(20)
    spot = where()
    if not spot:
        show("I can't see any", "satellites here")
        time.sleep(4)
        continue
    far = metres(spot, box["place"])
    if far <= NEAR:
        show("", "   YOU FOUND", "     IT!")
        bolt(OPEN)
        save(None)                            # open again, ready for the next treasure
        time.sleep(30)
        box = None
        continue
    if box["tries"] < HINTS:
        box["tries"] += 1
        save(box)
        show("Not here.", "", "%d m away" % far if far < 1000 else "%.1f km away" % (far / 1000) if far < 100_000 else "%d km away" % (far / 1000), "", "Hint %d of %d" % (box["tries"], HINTS))
    else:
        show("Not here.", "", "No hints left")
    time.sleep(8)
