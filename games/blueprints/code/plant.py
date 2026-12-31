# Plant Piano: touch a leaf and it sings. MicroPython on an ESP32.
import time
from machine import Pin, PWM, TouchPad

LEAVES = [4, 13, 14, 27, 33]                   # pins that can feel a finger. One wire to each plant
NOTES = [523, 587, 659, 784, 880]              # five notes that always sound good together
FEEL = 0.12                                    # how much the number must drop. Smaller feels more

pads = [TouchPad(Pin(p)) for p in LEAVES]
buzzer = PWM(Pin(25), freq=523, duty_u16=0)

def read(pad):                                 # three times, and take the middle one
    v = []
    for _ in range(3):
        try:
            v.append(pad.read())
        except ValueError:                     # sometimes it can't make up its mind
            pass
        time.sleep_ms(2)
    return sorted(v)[len(v) // 2] if v else None

def start(pad):
    v = [x for x in (read(pad) for _ in range(20)) if x is not None]
    return sum(v) / len(v) if v else 0

print("Don't touch the plants for a second")
calm = [start(p) for p in pads]
for f in NOTES:                                # ready
    buzzer.freq(f)
    buzzer.duty_u16(9000)
    time.sleep_ms(70)
buzzer.duty_u16(0)

playing, since = -1, 0
while True:
    best, most = -1, FEEL
    for i, pad in enumerate(pads):
        v = read(pad)
        if v is None or calm[i] <= 0:
            continue
        drop = 1 - v / calm[i]                 # a finger makes the number smaller
        if drop > most:
            best, most = i, drop
        if drop < FEEL / 2:                    # nobody there: follow the plant, it dries and gets watered
            calm[i] += (v - calm[i]) * 0.02
    now = time.ticks_ms()
    if best != playing:
        playing, since = best, now
        if best >= 0:
            buzzer.freq(NOTES[best])
            print("leaf", best + 1)
    if playing < 0:
        buzzer.duty_u16(0)
    else:                                      # loud first, then softer, and it shakes a little like a singer
        t = time.ticks_diff(now, since)
        buzzer.duty_u16(max(2500, 16000 - t * 12))
        if t > 300:
            buzzer.freq(NOTES[playing] + (3 if t // 90 % 2 else -3))
        if t > 20_000:                         # nobody holds a leaf that long: something changed, so start again
            calm[playing] = start(pads[playing])
