# Hacker Trap: pretends to be an old, badly locked gadget in your own Wi-Fi. Nobody has a reason to touch it.
# So whoever knocks is looking around where they shouldn't. MicroPython on an ESP32.
# Once, in the console:  import mip; mip.install("ssd1306")
import time, network, socket, select
from machine import Pin, PWM, I2C
from ssd1306 import SSD1306_I2C

WIFI, PASSWORD = "your own Wi-Fi", "its password"
DOORS = {21: ("files", b"220 FTP ready\r\n"), 23: ("login", b"CAM-2 login: "), 80: ("web page", b""), 554: ("camera", b"")}
FRIENDS = ()                                  # addresses that may knock, like ("192.168.1.1",) if your router keeps checking

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
buzzer = PWM(Pin(27), freq=2200, duty_u16=0)
button = Pin(26, Pin.IN, Pin.PULL_UP)

def show(*lines):
    oled.fill(0)
    for i, s in enumerate(lines):
        oled.text(s[:16], 0, i * 13, 1)
    oled.show()

wlan = network.WLAN(network.STA_IF)
wlan.active(True)

def join():
    while not wlan.isconnected():
        show("Looking for", WIFI)
        try:
            wlan.connect(WIFI, PASSWORD)
        except OSError:
            pass
        for _ in range(40):
            if wlan.isconnected():
                break
            time.sleep_ms(250)
    return wlan.ifconfig()[0]

def open_doors():
    found = {}
    for port in DOORS:
        s = socket.socket()
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        s.bind(("0.0.0.0", port))
        s.listen(2)
        s.settimeout(0.2)
        poll.register(s, select.POLLIN)
        found[port] = s
    return found

def clean(data):                              # only plain letters, so nobody can write nonsense into your list
    return "".join(chr(c) if 32 <= c < 127 and c != 44 else "." for c in data[:60])

def visit(port, server):                      # says hello, listens for a moment, lets nobody in
    client, who = server.accept()
    said = b""
    try:
        client.settimeout(1.5)
        if DOORS[port][1]:
            client.sendall(DOORS[port][1])
        said = client.recv(200)
        if port == 80:
            client.sendall(b"HTTP/1.0 401 Unauthorized\r\nWWW-Authenticate: Basic realm=\"CAM-2\"\r\n\r\n")
    except OSError:
        pass                                  # they ran away. The knock still counts
    finally:
        client.close()
    return who[0], clean(said or b"")

poll = select.poll()
address = join()
doors = open_doors()
knocks, count, loud, lately = [], 0, 0, {}
while True:
    now = time.ticks_ms()
    for s, _ in poll.poll(100):
        port = next((p for p, d in doors.items() if d is s), None)
        if port is None:
            continue
        try:
            who, said = visit(port, s)
        except OSError:
            continue
        if who in FRIENDS:
            continue
        count += 1
        tried = lately.setdefault(who, {})
        tried[port] = now
        for p in [p for p, t in tried.items() if time.ticks_diff(now, t) > 20_000]:
            del tried[p]
        what = "SCANS ALL DOORS" if len(tried) >= 3 else "door: " + DOORS[port][0]
        knocks = [(who, what, said)] + knocks[:9]
        loud = time.ticks_ms()
        if len(lately) > 20:
            lately.clear()
        if count <= 500:                      # so that nobody can fill up the memory
            with open("trap.csv", "a") as f:
                f.write("%d,%d,%s,%d,%s\n" % (count, now // 1000, who, port, said))
    ringing = loud and time.ticks_diff(now, loud) < 6000
    buzzer.duty_u16(12_000 if ringing and now // 200 % 2 else 0)
    if button.value() == 0:                   # quiet, I've seen it
        loud = 0
    if not wlan.isconnected():
        address = join()
    if knocks:
        show("KNOCKS: %d" % count, knocks[0][0], knocks[0][1], knocks[0][2])
    else:
        show("Trap is set", address, "", "Nobody knocked")
