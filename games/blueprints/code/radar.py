# Desk Radar. MicroPython on a Raspberry Pi Pico.
# Once, in the console:  import mip; mip.install("ssd1306")   (needs a Pico W or 2 W for that; else copy ssd1306.py over)
import math, time
from machine import Pin, I2C, PWM, time_pulse_us
from ssd1306 import SSD1306_I2C

RANGE = 100                                   # centimetres at the edge of the screen
oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(4), scl=Pin(5), freq=400_000))
trig, echo = Pin(14, Pin.OUT, value=0), Pin(15, Pin.IN)
servo = PWM(Pin(16))
servo.freq(50)

def turn(angle):                              # 0 to 180 degrees = a pulse of 0.6 to 2.4 ms
    servo.duty_ns(int(600_000 + angle * 10_000))

def distance():
    trig.on()
    time.sleep_us(10)
    trig.off()
    us = time_pulse_us(echo, 1, 12_000)
    return us / 58 if us > 0 else None        # sound needs 58 microseconds for 1 cm there and back

def spot(angle, cm):
    r, a = cm / RANGE * 60, math.radians(angle)
    return int(64 + r * math.cos(a)), int(63 - r * math.sin(a))

seen = {}
angle, step = 10, 4
while True:
    turn(angle)
    time.sleep_ms(45)
    cm = distance()
    seen[angle] = cm if cm and cm < RANGE else None
    oled.fill(0)
    for ring in (20, 40, 60):                 # rings at a third, two thirds and the edge
        for a in range(0, 181, 6):
            oled.pixel(int(64 + ring * math.cos(math.radians(a))), int(63 - ring * math.sin(math.radians(a))), 1)
    x, y = spot(angle, RANGE)
    oled.line(64, 63, x, y, 1)
    for a, d in seen.items():
        if d:
            x, y = spot(a, d)
            oled.fill_rect(x - 1, y - 1, 3, 3, 1)
    if cm:
        oled.text("%d" % cm, 0, 0)
    oled.show()
    if not 10 <= angle + step <= 170:
        step = -step
    angle += step
