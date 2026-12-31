# Invisible Tripwire: beeps when somebody walks through your door, and counts them. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
import time
from machine import Pin, PWM, I2C
from ssd1306 import SSD1306_I2C

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
beam = PWM(Pin(5), freq=38_000, duty_u16=0)    # light you can't see, blinking 38,000 times a second
eye = Pin(4, Pin.IN)                           # 0 = it sees the beam
buzzer = PWM(Pin(27), freq=2000, duty_u16=0)
button = Pin(26, Pin.IN, Pin.PULL_UP)

def seen():                                    # one short flash. The eye goes blind if the light never stops
    beam.duty_u16(22_000)
    time.sleep_us(700)
    hit = eye.value() == 0
    beam.duty_u16(0)
    time.sleep_ms(9)
    return hit

def clear():                                   # really there? 3 of 5 flashes, so one flicker doesn't count
    return sum(seen() for _ in range(5)) >= 3

def show(a, b="", c=""):
    oled.fill(0)
    oled.text(a, 0, 4)
    oled.text(b, 0, 26)
    oled.text(c, 0, 48)
    oled.show()

def beep(f, ms):
    buzzer.freq(f)
    buzzer.duty_u16(20_000)
    time.sleep_ms(ms)
    buzzer.duty_u16(0)

good = 0
while good < 5:                                # help with pointing the two sides at each other
    ok = clear()
    good = good + 1 if ok else 0
    show("AIM", "I see it" if ok else "Turn it a bit")
    if ok:
        beep(1500, 20)

quiet, count, open_ = False, 0, True
began = time.ticks_ms()
show("GUARDING", "0 times", "Sound on")
while True:
    now = clear()
    if open_ and not now:                      # something stands in the light
        count += 1
        m = time.ticks_diff(time.ticks_ms(), began) // 60000
        show("SOMEBODY!", "%d times" % count, "after %d min" % m)
        if not quiet:
            beep(2400, 120)
            beep(1800, 120)
    if now and not open_:
        show("GUARDING", "%d times" % count, "Sound off" if quiet else "Sound on")
    open_ = now
    if button.value() == 0:
        quiet = not quiet
        show("GUARDING", "%d times" % count, "Sound off" if quiet else "Sound on")
        while button.value() == 0:
            time.sleep_ms(10)
