# Wall Artist: you draw on your phone, and it draws the same on your wall. MicroPython on an ESP32.
import math, time, network, socket
from machine import Pin, PWM

NAME, WIFI_PASSWORD = "Wall Artist", "change-me-please"       # it makes its own Wi-Fi. At least 8 letters
WIDE = 600                                    # millimetres between the two points where the threads leave the spools
TOP = 250                                     # millimetres from that line down to the top edge of the paper
SIZE = 180                                    # the drawing is this wide and high, in millimetres
AROUND = 40.0                                 # millimetres of thread in one turn of a spool. Measure ten turns!
FLIP_LEFT, FLIP_RIGHT = False, True           # change one if that motor pulls when it should let go
DOWN, UP = 90, 50                             # degrees of the pen servo: touching the paper, and not

left = [Pin(p, Pin.OUT, value=0) for p in (13, 14, 27, 26)]
right = [Pin(p, Pin.OUT, value=0) for p in (25, 33, 32, 23)]
pen = PWM(Pin(18), freq=50)
PHASES = ((1, 1, 0, 0), (0, 1, 1, 0), (0, 0, 1, 1), (1, 0, 0, 1))
PER_MM = 2048 / AROUND                        # steps for one millimetre of thread

def threads(x, y):                            # how long must both threads be, so that the pen hangs at x, y?
    return math.sqrt(x * x + y * y), math.sqrt((WIDE - x) ** 2 + y * y)

HOME = (WIDE / 2, TOP)                        # where you hang the pen before you switch it on: middle of the top edge
here = HOME
at = [round(l * PER_MM) for l in threads(*HOME)]                           # steps of thread that are out now

def turn(pins, n, flip):
    for p, v in zip(pins, PHASES[(-n if flip else n) % 4]):
        p.value(v)

def rest():                                   # let go, or the motors get hot. The gears hold the pen
    for p in left + right:
        p.value(0)

def lift(angle):
    pen.duty_ns(600_000 + angle * 10_000)
    time.sleep_ms(250)

def go(x, y):                                 # a straight line, in pieces of a millimetre
    global here
    x0, y0 = here
    pieces = max(1, int(math.sqrt((x - x0) ** 2 + (y - y0) ** 2)))
    for i in range(1, pieces + 1):
        want = [round(l * PER_MM) for l in threads(x0 + (x - x0) * i / pieces, y0 + (y - y0) * i / pieces)]
        a, b = want[0] - at[0], want[1] - at[1]
        n = max(abs(a), abs(b))
        sa = sb = n // 2
        for _ in range(n):                    # both motors arrive at the same moment
            sa += abs(a)
            sb += abs(b)
            if sa >= n:
                sa -= n
                at[0] += 1 if a > 0 else -1
                turn(left, at[0], FLIP_LEFT)
            if sb >= n:
                sb -= n
                at[1] += 1 if b > 0 else -1
                turn(right, at[1], FLIP_RIGHT)
            time.sleep_us(2500)
    here = (x, y)

def draw(lines):                              # lines of points from 0 to 1000. Gives up when the phone says stop
    for line in lines:
        for i, (x, y) in enumerate(line):
            go(WIDE / 2 + (x / 1000 - 0.5) * SIZE, TOP + y / 1000 * SIZE)
            if i == 0:
                lift(DOWN)
            if listen(0) == "stop":
                lift(UP)
                return go(*HOME)
        lift(UP)
    go(*HOME)

PAGE = """<!DOCTYPE html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1,user-scalable=no"><title>Wall Artist</title>
<style>body{margin:0;padding:12px;background:#0d3679;color:#fff;font:700 18px sans-serif;user-select:none;-webkit-user-select:none}canvas{width:100%;max-width:520px;background:#fff;border-radius:8px;touch-action:none;display:block}
button{font:inherit;border:0;border-radius:8px;background:#ffd84d;color:#0a1c3d;padding:14px;margin:10px 6px 0 0}</style>
<canvas id=c width=1000 height=1000></canvas><button id=s>Draw it</button><button id=u>Undo</button><button id=q>Test square</button><button id=x>Stop</button><p id=p>Draw with your finger</p>
<script>const $=i=>document.getElementById(i),C=$("c"),c=C.getContext("2d");let L=[],l=null;
const show=()=>{c.clearRect(0,0,1000,1000);c.lineWidth=6;c.lineCap=c.lineJoin="round";for(const k of L){c.beginPath();k.forEach(p=>c.lineTo(...p));if(k.length<2)c.lineTo(k[0][0]+1,k[0][1]);c.stroke()}},
at=e=>{const r=C.getBoundingClientRect(),f=v=>Math.max(0,Math.min(1000,Math.round(v*1000/r.width)));return[f(e.clientX-r.left),f(e.clientY-r.top)]};
C.onpointerdown=e=>{C.setPointerCapture(e.pointerId);L.push(l=[at(e)]);show()};C.onpointermove=e=>{if(!l)return;const p=at(e),q=l[l.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>9){l.push(p);show()}};C.onpointerup=C.onpointercancel=()=>l=null;
const send=K=>{const t=K.map(k=>k.map(p=>p.join()).join(" ")).join(";");if(!t)return;if(t.length>20000)return $("p").textContent="Too much. Undo a few lines";let d=0;for(const k of K)for(let i=1;i<k.length;i++)d+=Math.hypot(k[i][0]-k[i-1][0],k[i][1]-k[i-1][1]);
fetch("/draw",{method:"POST",body:t}).then(r=>r.text()).then(()=>$("p").textContent="Drawing. About "+Math.ceil(d*SIZE/1000/400+K.length/12)+" minutes").catch(()=>$("p").textContent="It didn't answer. Is it still drawing?")};
$("s").onclick=()=>send(L);$("u").onclick=()=>{L.pop();show()};$("q").onclick=()=>send([[[0,0],[1000,0],[1000,1000],[0,1000],[0,0]]]);$("x").onclick=()=>fetch("/stop").then(()=>$("p").textContent="Stopped").catch(()=>{})</script>""".replace("SIZE", str(SIZE))

def points(text):                             # "0,0 500,20;30,30 40,90" are two lines
    return [[tuple(max(0, min(1000, int(n))) for n in p.split(",")) for p in line.split()] for line in text.split(";") if line.strip()]

def listen(wait):                             # has the phone asked for something? Gives back "stop", lines to draw, or None
    server.settimeout(wait)
    try:
        client, _ = server.accept()
    except OSError:
        return None
    try:
        client.settimeout(2)
        data = b""
        while b"\r\n\r\n" not in data and len(data) < 3000:
            more = client.recv(1024)
            if not more:
                break
            data += more
        head, _, body = data.partition(b"\r\n\r\n")
        word = head.split(b" ")[1]
        answer, kind, result = PAGE.encode(), b"text/html; charset=utf-8", None
        if word == b"/stop":
            answer, kind, result = b"ok", b"text/plain", "stop"
        elif word == b"/draw":
            size = 0
            for h in head.split(b"\r\n"):
                if h.lower().startswith(b"content-length:"):
                    size = min(20_000, int(h.split(b":")[1]))
            while len(body) < size:
                more = client.recv(1024)
                if not more:
                    break
                body += more
            answer, kind, result = b"ok", b"text/plain", points(body.decode())
            if any(len(p) != 2 for line in result for p in line):
                raise ValueError
        client.sendall(b"HTTP/1.0 200 OK\r\nContent-Type: %s\r\nContent-Length: %d\r\n\r\n" % (kind, len(answer)) + answer)
        return result
    except (OSError, IndexError, ValueError):
        return None
    finally:
        client.close()

ap = network.WLAN(network.AP_IF)
ap.active(True)
ap.config(ssid=NAME, key=WIFI_PASSWORD, security=3)
server = socket.socket()
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(("0.0.0.0", 80))
server.listen(2)
lift(UP)
while True:
    job = listen(0.2)
    if job and job != "stop":
        draw(job)
        rest()
