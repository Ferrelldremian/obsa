# Robot Spider: four legs, eight servos, and your phone is the remote. MicroPython on an ESP32. Save it as main.py.
import time, math, network, socket
from machine import Pin, PWM

NAME, WIFI_PASSWORD = "Spider", "change-me-please"            # the spider makes its own Wi-Fi. At least 8 letters
#        front left, front right, back left, back right
HIPS = [13, 14, 27, 26]
KNEES = [25, 33, 32, 18]
FIX = {13: 0, 14: 0, 27: 0, 26: 0, 25: 0, 33: 0, 32: 0, 18: 0}    # degrees, if a leg stands a bit crooked
SIDE = (1, -1, 1, -1)                         # servos on the right side look the other way
DOWN, UP, STEP = 20, 55, 25                   # knee on the floor, knee in the air, how far a leg swings

servos = {}

def put(pin, angle):                          # 0 is the middle
    angle = max(-80, min(80, angle + FIX[pin]))
    if pin not in servos:
        servos[pin] = PWM(Pin(pin), freq=50)
    servos[pin].duty_ns(int(1_500_000 + angle * 10_000))

def leg(i, swing, lift):                      # swing: plus is forwards. lift: 0 on the floor, 1 in the air
    put(HIPS[i], SIDE[i] * swing)
    put(KNEES[i], SIDE[i] * (DOWN + (UP - DOWN) * lift))

ORDER = (0, 3, 1, 2)                          # one leg after the other, so three always carry the body

def walk(t, left, right):                     # left and right: 1 forwards, -1 backwards, 0 stays
    for n, i in enumerate(ORDER):
        way = left if i % 2 == 0 else right
        p = (t + n / 4) % 1
        if p < 0.25:                          # a quarter of the time in the air, swinging to the front
            k = p * 4
            leg(i, way * STEP * (2 * k - 1), math.sin(k * math.pi) if way else 0)
        else:                                 # the rest on the floor, pushing the body along
            leg(i, way * STEP * (1 - 2 * (p - 0.25) / 0.75), 0)

def stand(t):
    for i in range(4):
        leg(i, 0, 0)

def wave(t):                                  # says hello with the front right leg
    leg(0, -10, 0)
    leg(2, 20, 0)
    leg(3, 15, 0)
    leg(1, 30 + 20 * math.sin(t * 9), 1)

def dance(t):
    for i in range(4):
        leg(i, 15 * math.sin(t * 5), 0.25 + 0.25 * math.sin(t * 5 + (i % 2) * math.pi))

MOVES = {"go": lambda t: walk(t, 1, 1), "back": lambda t: walk(t, -1, -1), "left": lambda t: walk(t, -1, 1),
         "right": lambda t: walk(t, 1, -1), "stand": stand, "wave": wave, "dance": dance}

PAGE = """<!DOCTYPE html><meta name=viewport content="width=device-width,initial-scale=1,user-scalable=no"><title>Spider</title>
<style>body{margin:0;background:#0d3679;color:#fff;font:700 20px sans-serif;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:12px;height:100vh;box-sizing:border-box;touch-action:none;user-select:none;-webkit-user-select:none}
button{font:inherit;border:0;border-radius:8px;background:#ffd84d;color:#0a1c3d}button:active{background:#fff}i{display:block}</style>
<i></i><button data-m=go>Go</button><i></i><button data-m=left>Left</button><button data-m=stand>Stop</button><button data-m=right>Right</button><button data-t=wave>Wave</button><button data-m=back>Back</button><button data-t=dance>Dance</button>
<script>let m="",w;const say=x=>fetch("/"+x).catch(()=>{});
document.querySelectorAll("button").forEach(b=>{b.onpointerdown=()=>{clearInterval(w);m=b.dataset.m||b.dataset.t;say(m);if(b.dataset.m)w=setInterval(()=>say(m),400)};
const up=()=>{clearInterval(w);if(b.dataset.m)say("stand")};b.onpointerup=up;b.onpointercancel=up;b.oncontextmenu=()=>false})</script>"""

ap = network.WLAN(network.AP_IF)
ap.active(True)
ap.config(ssid=NAME, key=WIFI_PASSWORD, security=3)
server = socket.socket()
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(("0.0.0.0", 80))
server.listen(2)
server.settimeout(0.01)

def listen():                                 # has the phone asked for something?
    try:
        client, _ = server.accept()
    except OSError:
        return None
    try:
        client.settimeout(0.3)
        word = client.recv(600).split(b" ")[1][1:].decode()
        body = b"ok" if word in MOVES else PAGE.encode()
        client.sendall(b"HTTP/1.0 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: %d\r\n\r\n" % len(body) + body)
        return word if word in MOVES else None
    except (OSError, IndexError, UnicodeError):
        return None
    finally:
        client.close()

for i in range(4):                            # one leg at a time, so they don't all pull current at once
    leg(i, 0, 0)
    time.sleep_ms(300)
move, heard, began = "stand", time.ticks_ms(), time.ticks_ms()
while True:
    word = listen()
    now = time.ticks_ms()
    if word:
        heard = now
        if word != move:
            move, began = word, now
    if time.ticks_diff(now, heard) > (4000 if move in ("wave", "dance") else 1200):
        move = "stand"                        # the phone is gone: stop, don't walk off the table
    t = time.ticks_diff(now, began) / 1000
    MOVES[move](t * 0.8 if move in ("go", "back", "left", "right") else t)
    time.sleep_ms(10)
