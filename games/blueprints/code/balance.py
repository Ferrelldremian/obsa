# Balancing Robot: two wheels, and it doesn't fall over. MicroPython on an ESP32. Save it as main.py.
import math, time
from machine import Pin, PWM, I2C

KP, KI, KD = 9.0, 60.0, 0.5                   # the three numbers you have to tune. See the Build page
BRAKE, SLOW = 0.05, 0.02                      # how much it leans against its own driving
TRIM = 0.0                                    # degrees. Leaning by itself? Change this a little
LOWEST = 22                                   # below this much power, in percent, the motors only hum
TURNED = False                                # True if it drives away from where it falls

def pwm(pin):
    p = PWM(Pin(pin))
    p.freq(5000)
    p.duty_u16(0)
    return p

LEFT, RIGHT = (pwm(25), pwm(26)), (pwm(32), pwm(33))
button = Pin(27, Pin.IN, Pin.PULL_UP)
led = Pin(2, Pin.OUT, value=0)
i2c = I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000)
time.sleep_ms(100)
i2c.writeto_mem(0x68, 0x6B, b"\x00")          # wake the sensor
i2c.writeto_mem(0x68, 0x1A, b"\x03")          # let it smooth out the shaking of the motors

def motors(power):                            # -100 to 100, forwards is plus
    if TURNED:
        power = -power
    strong = min(100, LOWEST + abs(power) * (100 - LOWEST) / 100) if abs(power) > 0.5 else 0
    duty = int(strong * 655)
    for m in (LEFT, RIGHT):
        m[0].duty_u16(duty if power > 0 else 0)
        m[1].duty_u16(duty if power < 0 else 0)

def feel():                                   # how far it leans forwards, in degrees, and how fast it's falling
    b = i2c.readfrom_mem(0x68, 0x3B, 14)
    n = [b[i] << 8 | b[i + 1] for i in (0, 4, 10)]
    x, z, g = (v - 65536 if v > 32767 else v for v in n)
    return math.degrees(math.atan2(-x, z)), g / 131

def learn():                                  # lying still, the sensor still says it turns a little. Remember how much
    return sum(feel()[1] for _ in range(200)) / 200

drift = learn()
on, lean, total, offset, speed, slow = False, 0.0, 0.0, 0.0, 0.0, 0.0
last = time.ticks_us()
while True:
    now = time.ticks_us()
    dt = time.ticks_diff(now, last) / 1_000_000
    if dt < 0.005:                            # 200 times a second
        continue
    last = now
    angle, rate = feel()
    rate -= drift
    dt = min(dt, 0.02)
    # the turning sensor is fast but wanders off, the falling sensor is shaky but always right in the end
    lean = 0.995 * (lean + rate * dt) + 0.005 * angle
    if button.value() == 0:
        on = False
        motors(0)
        led.off()
        time.sleep_ms(400)
        total = offset = speed = 0.0
        last = time.ticks_us()
        lean = feel()[0]
        armed = True
        while button.value() == 0:
            pass
        while armed:                          # now hold it upright. When the light comes on, let go at once
            lean = feel()[0]
            if abs(lean - TRIM) < 2:
                armed, on = False, True
                led.on()
            time.sleep_ms(20)
        last = time.ticks_us()
        continue
    if not on:
        continue
    if abs(lean) > 40:                        # it fell. Stop, so that the wheels don't run wild on the floor
        on = False
        motors(0)
        led.off()
        continue
    wrong = lean - TRIM - offset
    total = max(-1.5, min(1.5, total + wrong * dt))
    power = max(-100, min(100, KP * wrong + KI * total + KD * rate))
    speed += (power - speed) * dt * 3         # how fast it has been driving lately
    slow = max(-3, min(3, slow - speed * dt * SLOW))          # always driving one way? Then the weight isn't in the middle
    offset = max(-5, min(5, slow - speed * BRAKE))            # lean a little against the way it drives, so it stays in its place
    motors(power)
