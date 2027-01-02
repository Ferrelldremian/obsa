# Robot Sunflower: turns its face to the brightest light and goes to sleep in the dark. MicroPython on an ESP32.
import time
from machine import Pin, PWM, ADC

# In a sunny window take 1 k resistors instead of 10 k, or all four eyes are blinded
eyes = [ADC(Pin(p), atten=ADC.ATTN_11DB) for p in (32, 33, 34, 35)]        # top left, top right, bottom left, bottom right
turn, tilt = PWM(Pin(18), freq=50), PWM(Pin(19), freq=50)
FLIP_TURN, FLIP_TILT = False, False           # True if it runs away from the light
NIGHT = 3000                                  # darker than this (0 to 65535) is night. Try your own number
CALM = 0.04                                   # so much difference doesn't matter, or it would tremble

def put(servo, angle, flip):
    servo.duty_ns(int(600_000 + (180 - angle if flip else angle) * 10_000))

def look():                                   # every eye, eight times, because one look is never exact
    return [sum(e.read_u16() for _ in range(8)) / 8 for e in eyes]

def near(a, b, most):                         # go from a towards b, but not faster than this
    return a + max(-most, min(most, b - a))

side, high, asleep = 90.0, 60.0, False        # 90 is the middle. High: 0 looks at the floor in front, 90 straight up
while True:
    tl, tr, bl, br = look()
    light = (tl + tr + bl + br) / 4
    if light < (NIGHT * 1.5 if asleep else NIGHT):                          # a bit more light to wake up than to fall asleep
        asleep = True
        side, high = near(side, 90, 0.5), near(high, 10, 0.5)              # bow the head, slowly
    else:
        if asleep:                            # good morning: stretch
            asleep = False
            for k in range(60):
                high = near(high, 80, 1.5)
                put(tilt, high, FLIP_TILT)
                time.sleep_ms(20)
        total = tl + tr + bl + br
        x, y = (tr + br - tl - bl) / total, (tl + tr - bl - br) / total    # -1 to 1: where is it brighter?
        if abs(x) > CALM:
            side = max(5, min(175, side + max(-2, min(2, x * 5))))
        if abs(y) > CALM:
            high = max(10, min(130, high + max(-2, min(2, y * 5))))
    put(turn, side, FLIP_TURN)
    put(tilt, high, FLIP_TILT)
    time.sleep_ms(30)
