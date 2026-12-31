# Sound Levitator: two small speakers push air so fast that you hear nothing, and tiny foam balls hang between them.
# MicroPython on a Raspberry Pi Pico.
import time
from machine import Pin, PWM

LOW, HIGH, STEP = 39_000, 41_000, 100          # every pair of speakers has its own best note near 40,000

try:
    with open("note.txt") as f:                # the note you liked best last time
        note = int(f.read())
except (OSError, ValueError):
    note = 40_000
note = min(HIGH, max(LOW, note))

lamp = Pin(25, Pin.OUT)
button = Pin(17, Pin.IN, Pin.PULL_UP)

# GP14 and GP15 belong to the same timer. One is the exact opposite of the other, so when one pushes, the other pulls.
a = PWM(Pin(14), freq=note, duty_u16=0)
b = PWM(Pin(15), freq=note, duty_u16=0, invert=True)

def sound(on):
    a.duty_u16(32768 if on else 0)
    b.duty_u16(32768 if on else 65535)         # upside down: 65535 is off here
    lamp.value(1 if on else 0)

def play(f):
    a.freq(f)
    b.freq(f)
    print("note:", f)

on = True
play(note)
sound(True)
while True:
    if button.value() == 0:
        held = 0
        while button.value() == 0 and held < 800:
            time.sleep_ms(10)
            held += 10
        if held >= 800:                        # long press: sound off or on
            on = not on
            sound(on)
            while button.value() == 0:
                time.sleep_ms(10)
        elif held >= 30:                       # short press: try the next note
            note = note + STEP if note < HIGH else LOW
            play(note)
            with open("note.txt", "w") as f:
                f.write(str(note))
    time.sleep_ms(10)
