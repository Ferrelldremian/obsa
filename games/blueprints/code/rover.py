# Self-Driving Rover. MicroPython on a Raspberry Pi Pico. Save it as main.py.
import random, time
from machine import Pin, PWM, time_pulse_us

STOP_AT = 22                                  # centimetres
trig, echo = Pin(14, Pin.OUT, value=0), Pin(15, Pin.IN)
button = Pin(20, Pin.IN, Pin.PULL_UP)

def pwm(pin):
    p = PWM(Pin(pin))
    p.freq(1000)
    p.duty_u16(0)
    return p

LEFT, RIGHT = (pwm(6), pwm(7)), (pwm(8), pwm(9))

def motor(m, speed):                          # -100 to 100
    duty = int(min(100, abs(speed)) * 655)
    m[0].duty_u16(duty if speed > 0 else 0)
    m[1].duty_u16(duty if speed < 0 else 0)

def drive(l, r):
    motor(LEFT, l)
    motor(RIGHT, r)

def distance():
    trig.on()
    time.sleep_us(10)
    trig.off()
    us = time_pulse_us(echo, 1, 25_000)
    return us / 58 if us > 0 else 400         # no echo = nothing in the way

def clear():                                  # the middle one of three, so one bad reading doesn't matter
    d = []
    for _ in range(3):
        d.append(distance())
        time.sleep_ms(12)
    return sorted(d)[1]

on = False
while True:
    if button.value() == 0:
        on = not on
        drive(0, 0)
        time.sleep_ms(400)
    if not on:
        time.sleep_ms(20)
        continue
    cm = clear()
    if cm > 60:
        drive(80, 80)
    elif cm > STOP_AT:
        drive(50, 50)                         # something ahead: slow down
    else:
        drive(-60, -60)                       # back, turn, look again
        time.sleep_ms(350)
        side = random.choice((-65, 65))
        drive(side, -side)
        time.sleep_ms(random.randint(250, 550))
        drive(0, 0)
        time.sleep_ms(100)
