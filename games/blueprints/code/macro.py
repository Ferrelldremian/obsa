# Code Keypad. CircuitPython on a Raspberry Pi Pico. Save it as code.py on the CIRCUITPY drive.
# Also copy the folder adafruit_hid from the CircuitPython library bundle into "lib".
import board, keypad, usb_hid
from adafruit_hid.keyboard import Keyboard
from adafruit_hid.keyboard_layout_us import KeyboardLayoutUS
from adafruit_hid.keycode import Keycode as K

keys = keypad.Keys((board.GP2, board.GP3, board.GP4,
                    board.GP5, board.GP6, board.GP7,
                    board.GP8, board.GP9, board.GP10), value_when_pressed=False, pull=True)
kb = Keyboard(usb_hid.devices)
write = KeyboardLayoutUS(kb).write

# A text is typed. A list of keys is pressed together. Change them to what you use most.
MAP = [
    [K.CONTROL, K.C],  [K.CONTROL, K.V],            [K.CONTROL, K.Z],
    [K.CONTROL, K.S],  [K.CONTROL, K.F],            [K.ALT, K.TAB],
    "print()",         "for i in range(10):\n",     "git add . && git commit -m \"",
]

while True:
    event = keys.events.get()
    if event and event.pressed:
        what = MAP[event.key_number]
        if isinstance(what, str):
            write(what)
        else:
            kb.send(*what)
