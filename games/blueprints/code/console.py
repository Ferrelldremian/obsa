# Pocket Console with the game Meteor. MicroPython on a Raspberry Pi Pico. Save it as main.py so it starts by itself.
# Copy ssd1306.py to the Pico first (Thonny: Tools > Manage packages > ssd1306).
import random, time
from machine import Pin, I2C, PWM
from ssd1306 import SSD1306_I2C

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(4), scl=Pin(5), freq=400_000))
left, right, fire = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10, 11, 12)]
buzzer = PWM(Pin(15))
best = 0

def beep(hz, ms):
    buzzer.freq(hz)
    buzzer.duty_u16(9000)
    time.sleep_ms(ms)
    buzzer.duty_u16(0)

def words(*lines):
    oled.fill(0)
    for i, s in enumerate(lines):
        oled.text(s, (128 - len(s) * 8) // 2, 8 + i * 14)
    oled.show()

def play():
    x, score, rocks, shots, tick, lives = 60, 0, [], [], 0, 3
    while lives:
        tick += 1
        x += 3 * (right.value() == 0) - 3 * (left.value() == 0)
        x = max(0, min(120, x))
        if fire.value() == 0 and tick % 6 == 0:
            shots.append([x + 4, 54])
        if random.random() < 0.04 + score / 1500:
            rocks.append([random.randint(0, 120), 0, 0.6 + random.random() + score / 100])
        for s in shots:
            s[1] -= 4
        for r in rocks:
            r[1] += r[2]
        hit = 0
        for r in rocks[:]:
            for s in shots[:]:
                if r[0] - 1 <= s[0] <= r[0] + 8 and r[1] <= s[1] + 4 and s[1] <= r[1] + 7:
                    rocks.remove(r)
                    shots.remove(s)
                    hit = 1
                    break
            else:
                if r[1] > 56:
                    rocks.remove(r)
                    if abs(r[0] - x) < 8:
                        lives -= 1
                        beep(120, 150)
        shots = [s for s in shots if s[1] > 0]
        score += hit
        oled.fill(0)
        oled.fill_rect(x + 3, 54, 2, 4, 1)           # your ship
        oled.fill_rect(x, 58, 8, 3, 1)
        for r in rocks:
            oled.rect(int(r[0]), int(r[1]), 7, 7, 1)
        for s in shots:
            oled.vline(s[0], int(s[1]), 3, 1)
        oled.text(str(score), 0, 0)
        oled.text("*" * lives, 104, 0)
        oled.show()
        if hit:
            beep(1400, 12)
        else:
            time.sleep_ms(12)
    return score

while True:
    words("METEOR", "best %d" % best, "press fire")
    while fire.value():
        time.sleep_ms(20)
    for hz in (440, 660, 880):
        beep(hz, 60)
    score = play()
    best = max(best, score)
    words("GAME OVER", "score %d" % score)
    beep(200, 400)
    time.sleep(1)
