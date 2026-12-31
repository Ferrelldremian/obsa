# Air Synth: play music without touching anything. MicroPython on a Raspberry Pi Pico.
import time
from machine import Pin, PWM, time_pulse_us
from neopixel import NeoPixel

NOTES = (262, 294, 330, 392, 440, 523, 587, 659)      # a scale in which nothing sounds wrong
COLOURS = ((60, 0, 0), (60, 25, 0), (50, 50, 0), (0, 60, 0), (0, 45, 45), (0, 0, 70), (35, 0, 60), (60, 0, 35))
pitch = (Pin(10, Pin.OUT, value=0), Pin(11, Pin.IN))
loud = (Pin(12, Pin.OUT, value=0), Pin(13, Pin.IN))
speaker = PWM(Pin(15))
lights = NeoPixel(Pin(16), 8)

def distance(sensor):
    trig, echo = sensor
    trig.on()
    time.sleep_us(10)
    trig.off()
    us = time_pulse_us(echo, 1, 4_000)
    return us / 58 if us > 0 else None

last = None
while True:
    cm = distance(pitch)
    time.sleep_ms(8)                                  # let the first sound die away
    hand = distance(loud)
    note = int((cm - 5) / 5) if cm and 5 <= cm < 45 else None
    if note is None:
        speaker.duty_u16(0)
    else:
        volume = 1 - min(1, max(0, ((hand or 5) - 5) / 30))   # right hand down is loud, away is loud too
        if note != last:
            speaker.freq(NOTES[note])
        speaker.duty_u16(int(300 + 20_000 * volume * volume))
    if note != last:
        for i in range(8):
            lights[i] = COLOURS[i] if note is not None and i <= note else (0, 0, 0)
        lights.write()
    last = note
    time.sleep_ms(8)
