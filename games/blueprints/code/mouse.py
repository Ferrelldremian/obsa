# Air Mouse: point at the screen by moving your hand. CircuitPython on a Raspberry Pi Pico. Save it as code.py.
# Copy these from the CircuitPython library bundle into "lib": adafruit_hid, adafruit_mpu6050.mpy, adafruit_register, adafruit_bus_device
import time, board, busio, digitalio, usb_hid
import adafruit_mpu6050
from adafruit_hid.mouse import Mouse

SPEED = 14                                     # bigger = faster
sensor = adafruit_mpu6050.MPU6050(busio.I2C(board.GP5, board.GP4))
mouse = Mouse(usb_hid.devices)

def button(pin):
    b = digitalio.DigitalInOut(pin)
    b.switch_to_input(pull=digitalio.Pull.UP)
    return b

left, right, hold = button(board.GP10), button(board.GP11), button(board.GP12)

time.sleep(1)                                  # lie still for a moment: every sensor drifts a little
n = 100
still = [0, 0]
for _ in range(n):
    gx, gy, gz = sensor.gyro
    still[0] += gz / n
    still[1] += gx / n
    time.sleep(0.005)

rest_x = rest_y = 0
down = {}
while True:
    gx, gy, gz = sensor.gyro                   # how fast it turns
    if not hold.value:                         # only moves while you hold this button
        rest_x -= (gz - still[0]) * SPEED
        rest_y -= (gx - still[1]) * SPEED
        x, y = int(rest_x), int(rest_y)
        rest_x -= x                            # keep the small rest, so slow moves work too
        rest_y -= y
        if x or y:
            mouse.move(x, y)
    for name, b, code in (("l", left, Mouse.LEFT_BUTTON), ("r", right, Mouse.RIGHT_BUTTON)):
        if b.value == down.get(name, False):   # changed since last time
            down[name] = not b.value
            (mouse.press if down[name] else mouse.release)(code)
    time.sleep(0.01)
