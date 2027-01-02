# Lightning Catcher: hears lightning up to 40 km away and says how far the storm is. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
import time
from machine import Pin, PWM, I2C
from ssd1306 import SSD1306_I2C

OUTDOORS = False                              # True if it stands outside, under a roof
CLOSE = 10                                    # three beeps when lightning is this near, in km

i2c = I2C(0, sda=Pin(21), scl=Pin(22), freq=100_000)
oled = SSD1306_I2C(128, 64, i2c)
buzzer = PWM(Pin(25), freq=1500, duty_u16=0)
bell = Pin(27, Pin.IN)                        # the sensor lifts this wire when it heard something
EAR = 0x03                                    # the sensor's address

def get(reg):
    return i2c.readfrom_mem(EAR, reg, 1)[0]

def put(reg, value, mask=255):                # change only the bits in the mask
    if mask != 255:
        value |= get(reg) & ~mask & 255
    i2c.writeto_mem(EAR, reg, bytes([value]))

def show(*lines):
    oled.fill(0)
    for i, line in enumerate(lines):
        oled.text(line, 0, i * 13)
    oled.show()

def beep(times, note=1500):
    for _ in range(times):
        buzzer.freq(note)
        buzzer.duty_u16(20_000)
        time.sleep_ms(90)
        buzzer.duty_u16(0)
        time.sleep_ms(70)

def swing(turns=200):                         # how fast the antenna swings, in Hz
    def edge():                               # waits until the wire goes up
        start = time.ticks_us()
        while bell.value():
            if time.ticks_diff(time.ticks_us(), start) > 5000:
                return False
        while not bell.value():
            if time.ticks_diff(time.ticks_us(), start) > 5000:
                return False
        return True
    if not edge():
        return 0
    start = time.ticks_us()
    for _ in range(turns):
        if not edge():
            return 0
    return 128 * turns * 1_000_000 // time.ticks_diff(time.ticks_us(), start)

def tune():                                   # the antenna must swing 500,000 times a second. Try all 16 settings
    put(0x03, 0xC0, 0xC0)                     # let us hear every 128th swing on the wire
    best = (1_000_000, 0, 0)
    for cap in range(16):
        put(0x08, 0x80 | cap)
        time.sleep_ms(5)
        hz = swing()
        best = min(best, (abs(hz - 500_000), cap, hz))
    put(0x08, best[1])
    return best

def wake():
    put(0x3C, 0x96)                           # forget everything
    time.sleep_ms(3)
    put(0x00, (0b01110 if OUTDOORS else 0b10010) << 1)
    off, cap, hz = tune()
    put(0x3D, 0x96)                           # set its two inner clocks by the antenna
    put(0x08, 0x40, 0x40)
    time.sleep_ms(3)
    put(0x08, 0, 0x40)
    return off, hz

def trend(strikes):                           # the last three against the three before
    if len(strikes) < 6:
        return ""
    new, old = sum(k for _, k in strikes[-3:]) / 3, sum(k for _, k in strikes[-6:-3]) / 3
    return "coming closer" if new < old - 2 else "going away" if new > old + 2 else "staying there"

def draw(now):
    if not strikes:
        words = ["No lightning", "", "for %d min" % min(30, (now - began) // 60 + 1)]
    else:
        t, km = strikes[-1]
        ago = (now - t) // 60
        words = ["RIGHT HERE" if km <= 1 else "Far away" if km > 40 else "%d km away" % km, "%d min ago" % ago if ago else "just now", trend(strikes) or "%d so far" % len(strikes)]
    if noise > 10:
        words[1] = "Move me, noisy!"
    oled.fill(0)
    for i, line in enumerate(words):
        oled.text(line, 0, i * 12)
    oled.hline(0, 63, 128, 1)
    for t, km in strikes:                     # the last 30 minutes, now is on the right. A tall line is a near one
        x, h = 127 - (now - t) * 127 // 1800, max(2, 24 - km // 2)
        oled.vline(x, 63 - h, h, 1)
    oled.show()

while True:
    show("Tuning...")
    try:
        off, hz = wake()
        break
    except OSError:
        show("No sensor.", "Check SDA, SCL,", "SI, A0 and A1")
        time.sleep(3)
show("Antenna", "%d kHz" % (hz // 1000), "good" if off < 17_500 else "NOT GOOD", "500 is perfect")
print("antenna:", hz, "Hz. Good is 482500 to 517500")
time.sleep(3)

strikes, noise, began, minute, drawn = [], 0, time.time(), time.time(), 0
while True:
    now = time.time()
    if bell.value():
        time.sleep_ms(3)                      # it needs a moment to think
        what = get(0x03) & 15
        if what == 8:                         # lightning
            km = get(0x07) & 63               # 63 means too far to say, 1 means above you
            strikes = (strikes + [(now, km)])[-60:]
            drawn = 0
            beep(3 if km <= CLOSE else 1, 2000 if km <= CLOSE else 1500)
        elif what == 4:                       # a lamp, a motor, a phone: not lightning
            noise += 1
        elif what == 1:                       # too much noise all the time: listen less carefully
            noise += 1
            level = get(0x01) >> 4 & 7
            if level < 7:
                put(0x01, (level + 1) << 4, 0x70)
    strikes = [s for s in strikes if now - s[0] < 1800]
    if now - minute >= 60:
        noise, minute = noise // 2, now
    if now - drawn >= 5:
        draw(now)
        drawn = now
    time.sleep_ms(20)
