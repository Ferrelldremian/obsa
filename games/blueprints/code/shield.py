# Home Shield, the little screen. Python 3 on a Raspberry Pi. Pi-hole does the blocking, this shows how the box is doing.
# First:  sudo apt install python3-luma.oled   and turn on I2C in  sudo raspi-config
import socket, time
from luma.core.interface.serial import i2c
from luma.core.render import canvas
from luma.oled.device import ssd1306

screen = ssd1306(i2c(port=1, address=0x3C))

def address():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("192.0.2.1", 9))            # sends nothing, only asks which address would be used
        return s.getsockname()[0]
    except OSError:
        return "no network"
    finally:
        s.close()

def ads(name="ad.doubleclick.net"):            # a known ad address: the shield should answer 0.0.0.0
    try:
        return "blocked" if socket.gethostbyname(name) == "0.0.0.0" else "getting through"
    except OSError:
        return "can't tell"

def read(path):
    with open(path) as f:
        return f.read()

while True:
    heat = int(read("/sys/class/thermal/thermal_zone0/temp")) / 1000
    hours = float(read("/proc/uptime").split()[0]) / 3600
    with canvas(screen) as d:
        d.text((0, 0), "HOME SHIELD", fill="white")
        d.text((0, 16), address(), fill="white")
        d.text((0, 32), "ads: " + ads(), fill="white")
        d.text((0, 48), "%d C   on %d h" % (heat, hours), fill="white")
    time.sleep(10)
