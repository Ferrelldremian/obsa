# Robot Arm that copies your moves. MicroPython on an ESP32.
import time
from machine import Pin, ADC, PWM

POTS = [ADC(Pin(p), atten=ADC.ATTN_11DB) for p in (32, 33, 34, 35)]
SERVOS = [PWM(Pin(p), freq=50) for p in (18, 19, 21, 22)]     # base, shoulder, elbow, claw
LIMIT = [(0, 180), (20, 160), (10, 170), (60, 130)]           # how far each joint may go, in degrees
record, play = Pin(26, Pin.IN, Pin.PULL_UP), Pin(27, Pin.IN, Pin.PULL_UP)
led = Pin(2, Pin.OUT)

def move(i, angle):
    SERVOS[i].duty_ns(int(600_000 + angle * 10_000))

def knobs():
    out = []
    for pot, (lo, hi) in zip(POTS, LIMIT):
        v = sum(pot.read_u16() for _ in range(8)) / 8 / 65535
        out.append(lo + (hi - lo) * v)
    return out

now = knobs()
moves, recording = [], False
while True:
    if record.value() == 0:                   # press to start, press again to stop
        recording = not recording
        if recording:
            moves = []
        led.value(recording)
        while record.value() == 0:
            time.sleep_ms(10)
    if play.value() == 0 and moves:
        recording = False
        led.value(0)
        while play.value() == 0:
            time.sleep_ms(10)
        while play.value():                   # over and over, until you press again
            for pose in moves:
                for i, a in enumerate(pose):
                    now[i] += (a - now[i]) * 0.4
                    move(i, now[i])
                time.sleep_ms(20)
                if play.value() == 0:
                    break
        while play.value() == 0:
            time.sleep_ms(10)
    for i, a in enumerate(knobs()):           # smooth, so the arm doesn't shake
        now[i] += (a - now[i]) * 0.2
        move(i, now[i])
    if recording and len(moves) < 1500:       # 30 seconds
        moves.append(bytes(int(a) for a in now))
    time.sleep_ms(20)
