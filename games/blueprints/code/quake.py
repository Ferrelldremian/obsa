# Earthquake Catcher: feels shaking that you can't, draws it and writes it down. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
import time
from machine import Pin, PWM, I2C
from ssd1306 import SSD1306_I2C

START, STOP = 3.5, 1.5                         # how many times stronger than normal. Real stations use this trick too

i2c = I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000)
oled = SSD1306_I2C(128, 64, i2c)
buzzer = PWM(Pin(27), freq=1200, duty_u16=0)
time.sleep_ms(100)
i2c.writeto_mem(0x68, 0x6B, b"\x00")           # wake the sensor
i2c.writeto_mem(0x68, 0x1A, b"\x03")           # let it smooth out the fastest noise

def read():                                    # push on all three sides, in thousandths of g
    b = i2c.readfrom_mem(0x68, 0x3B, 6)
    out = []
    for i in (0, 2, 4):
        n = b[i] << 8 | b[i + 1]
        out.append((n - 65536 if n > 32767 else n) / 16.384)
    return out

rest = read()                                  # what lying still feels like. It drifts, so it's always learned again
short = long = 2.0
bars, big, count = [0] * 128, 0, 0
shaking, began, peak, warm = False, 0, 0, 0
last = "Nothing yet"
n = 0
while True:
    v = read()
    size = 0
    for i in range(3):
        d = v[i] - rest[i]
        rest[i] += d * 0.02
        size += d * d
    size = size ** 0.5
    short += (size - short) * 0.05             # the last half second
    if not shaking:
        long += (size - long) * (0.02 if warm < 500 else 0.001)   # the last few minutes
    warm += 1
    big = max(big, size)
    ratio = short / max(0.5, long)
    if not shaking and warm > 600 and ratio > START:
        shaking, began, peak = True, time.ticks_ms(), 0
    if shaking:
        peak = max(peak, size)
        took = time.ticks_diff(time.ticks_ms(), began) / 1000
        buzzer.duty_u16(9000 if took > 3 and n % 40 < 20 else 0)   # a slammed door is over after a second, so wait before you beep
        if ratio < STOP or took > 180:
            shaking = False
            buzzer.duty_u16(0)
            if took > 180:                     # it never stopped: that's the new normal
                long = short
            count += 1
            last = "%d mg %d s" % (peak, took)
            with open("shakes.csv", "a") as f:
                f.write("%d,%d,%.1f,%d\n" % (count, time.ticks_ms() // 1000, took, peak))
    n += 1
    if n % 20 == 0:                            # five times a second, one new line in the picture
        bars = bars[1:] + [min(20, int(big / max(0.5, long) * 2))]
        big = 0
    if n % 100 == 0 or shaking and n % 20 == 0:
        oled.fill(0)
        oled.text("SHAKING" if shaking else "Quiet" if warm > 600 else "Learning", 0, 0)
        oled.text(str(count), 104, 0)
        for x, h in enumerate(bars):
            oled.vline(x, 34 - h, h * 2 + 1, 1)
        oled.text(last, 0, 56)
        oled.show()
    time.sleep_ms(9)
