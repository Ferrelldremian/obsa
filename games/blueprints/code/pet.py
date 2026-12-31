# Desk Pet: looks around, falls asleep, and loves your hand. MicroPython on a Raspberry Pi Pico.
# Copy ssd1306.py onto the Pico first (Thonny: Tools > Manage packages > ssd1306).
import time, random
from machine import Pin, I2C, PWM, time_pulse_us
from ssd1306 import SSD1306_I2C

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(4), scl=Pin(5), freq=400_000))
trig, echo = Pin(14, Pin.OUT, value=0), Pin(15, Pin.IN)
neck, voice = PWM(Pin(16)), PWM(Pin(17))
neck.freq(50)

def turn(angle):
    neck.duty_ns(int(600_000 + angle * 10_000))

def distance():
    trig.value(1)
    time.sleep_us(10)
    trig.value(0)
    us = time_pulse_us(echo, 1, 12_000)
    return us / 58 if us > 0 else 999

def sound(*notes):
    for f in notes:
        voice.freq(f)
        voice.duty_u16(9000)
        time.sleep_ms(70)
    voice.duty_u16(0)

def eyes(mood, look=0):                        # look: -1 left to 1 right
    oled.fill(0)
    for cx in (34, 94):
        x = cx + int(look * 10)
        if mood == "open":
            oled.fill_rect(x - 15, 14, 30, 36, 1)
            oled.fill_rect(x - 5 + int(look * 6), 24, 11, 15, 0)
        elif mood == "blink":
            oled.fill_rect(x - 15, 31, 30, 4, 1)
        elif mood == "happy":                  # ^ ^
            for i in range(16):
                oled.fill_rect(x - 16 + i, 40 - i, 2, 7, 1)
                oled.fill_rect(x + 14 - i, 40 - i, 2, 7, 1)
        else:                                  # asleep
            oled.fill_rect(x - 13, 40, 26, 4, 1)
    if mood == "asleep":
        oled.text("z", 60, 20 - time.ticks_ms() // 500 % 3 * 6)
    oled.show()

angle, goal, look = 90, 90, 0
bored = 0                                      # how many steps nobody came near
asleep = False
sound(660, 880, 1100)
while True:
    cm = distance()
    if cm < 12:                                # a hand!
        if asleep:
            sound(440, 660, 990)
        asleep, bored = False, 0
        eyes("happy")
        for d in (-12, 12, -12, 12, 0):        # wiggle
            turn(max(20, min(160, angle + d)))
            time.sleep_ms(90)
        sound(random.choice((880, 990, 1180)), 1320)
        continue
    bored = 0 if cm < 45 else bored + 1
    if bored > 400:
        if not asleep:
            sound(520, 390, 260)
            turn(90)
            angle = goal = 90
        asleep = True
        eyes("asleep")
        time.sleep_ms(120)
        continue
    if asleep:                                 # somebody sat down at the desk
        asleep = False
        sound(520, 780)
    if random.random() < .02:
        goal = random.randint(40, 140)
        look = (goal - 90) / 50
    if random.random() < .03:
        eyes("blink")
        time.sleep_ms(110)
    if angle != goal:                          # soft, small steps
        angle += max(-2, min(2, goal - angle))
        turn(angle)
    eyes("open", look)
    time.sleep_ms(30)
