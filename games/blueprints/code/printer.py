# Note Printer: your family sends you notes and drawings, and they come out on paper. MicroPython on an ESP32.
# Press the button and it prints a new maze. No two are the same.
import random, time, network, socket
from machine import Pin, UART

WIFI, PASSWORD = "your wifi", "its password"
BAUD = 9600                                   # hold the printer's own button while you plug it in: it prints this number
OTHER_WAY = False                             # True if drawings and mazes come out as strange letters

paper = UART(2, baudrate=BAUD, tx=17, rx=16)  # we only talk, so pin 16 stays empty
button = Pin(26, Pin.IN, Pin.PULL_UP)

def say(data):                                # not faster than the wire can carry
    paper.write(data)
    time.sleep_ms(len(data) * 10_000 // BAUD + 2)

def start():
    say(b"\x1b@")                             # forget old settings
    say(b"\x1b7\x0b\x78\x28")                 # how hot and how long each dot burns
    time.sleep_ms(50)

def line(text="", bold=False, middle=False):
    say(b"\x1ba" + bytes([1 if middle else 0]) + b"\x1bE" + bytes([1 if bold else 0]))
    say(text.encode() + b"\n")

def feed(n=3):                                # push the paper out, so you can tear it off
    say(b"\x1bd" + bytes([n]))

def clean(text):                              # the printer only knows plain letters
    for a, b in (("\u2018", "'"), ("\u2019", "'"), ("\u201c", '"'), ("\u201d", '"'), ("\u2026", "...")):
        text = text.replace(a, b)
    return "".join(c if c == "\n" or " " <= c <= "~" else "" if c == "\r" else "?" for c in text)

def wrap(text, n=32):                         # 32 letters fit, and no word gets cut unless it's longer than that
    out = []
    for part in text.split("\n"):
        row = ""
        for word in part.split(" "):
            while len(word) > n:
                if row:
                    out.append(row)
                    row = ""
                out.append(word[:n])
                word = word[n:]
            if row and len(row) + 1 + len(word) > n:
                out.append(row)
                row = word
            else:
                row = row + " " + word if row else word
        out.append(row)
    return out

def picture(rows):                            # every row is 48 bytes: 384 dots, 1 burns black
    block = b""
    for row in rows:
        block += row
        if len(block) == 48 * 16:
            band(block)
            block = b""
    if block:
        band(block)

def band(block):
    n = len(block) // 48
    say(b"\x1dv0\x00\x30\x00" + bytes([n, 0]) if OTHER_WAY else b"\x12*" + bytes([n, 48]))
    for i in range(0, len(block), 48):
        say(block[i:i + 48])

W, H = 23, 24                                 # the maze, in little rooms

def maze():                                   # a mole digs: go to a room nobody was in. Stuck? Go back a bit
    up, side, been = bytearray(W * H), bytearray(W * H), bytearray(W * H)       # 1 = no wall above, no wall on the left
    way = [random.randrange(W * H)]
    been[way[0]] = 1
    while way:
        i = way[-1]
        x, y = i % W, i // W
        free = [j for ok, j in ((x > 0, i - 1), (x < W - 1, i + 1), (y > 0, i - W), (y < H - 1, i + W)) if ok and not been[j]]
        if not free:
            way.pop()
            continue
        j = random.choice(free)
        if abs(i - j) == 1:
            side[max(i, j)] = 1
        else:
            up[max(i, j)] = 1
        been[j] = 1
        way.append(j)
    up[0] = 1                                 # the way in, top left
    return up, side

def maze_rows(up, side):                      # a room is 16 dots, its walls are 2 dots thick
    for y in range(H):
        wall = b"".join(b"\xc0\x00" if up[y * W + x] else b"\xff\xff" for x in range(W)) + b"\xc0\x00"
        room = b"".join(b"\x00\x00" if side[y * W + x] else b"\xc0\x00" for x in range(W)) + b"\xc0\x00"
        for k in range(16):
            yield wall if k < 2 else room
    for k in range(2):
        yield b"\xff\xff" * (W - 1) + b"\xc0\x00\xc0\x00"                  # the way out, bottom right

PAGE = """<!DOCTYPE html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Note Printer</title>
<style>body{margin:0;padding:16px;background:#0d3679;color:#fff;font:600 17px sans-serif}textarea,canvas{box-sizing:border-box;width:100%;max-width:384px;border:0;border-radius:8px;background:#fff;color:#000;display:block;margin:8px 0;font:16px monospace;padding:0}textarea{padding:10px}canvas{touch-action:none}
button{font:inherit;border:0;border-radius:8px;background:#ffd84d;color:#0a1c3d;padding:13px 16px;margin:4px 6px 16px 0}</style>
<label>Write something<textarea id=t rows=4 maxlength=400></textarea></label><button id=a>Print the note</button>
<div>Or draw something</div><canvas id=c width=384 height=256></canvas><button id=b>Print the drawing</button><button id=e>Clear</button><p id=p></p>
<script>const $=i=>document.getElementById(i),C=$("c"),c=C.getContext("2d");let d=0;const wipe=()=>{c.fillStyle="#fff";c.fillRect(0,0,384,256)};wipe();
const at=e=>{const r=C.getBoundingClientRect();return[(e.clientX-r.left)*384/r.width,(e.clientY-r.top)*256/r.height]};
C.onpointerdown=e=>{C.setPointerCapture(e.pointerId);d=at(e)};C.onpointermove=e=>{if(!d)return;const q=at(e);c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(...d);c.lineTo(...q);c.stroke();d=q};C.onpointerup=C.onpointercancel=()=>d=0;$("e").onclick=wipe;
const send=(u,b)=>{$("p").textContent="Sending";fetch(u,{method:"POST",body:b}).then(r=>r.text()).then(t=>$("p").textContent=t).catch(()=>$("p").textContent="It didn't answer. Is it still printing?")};
$("a").onclick=()=>{const t=$("t").value.trim();if(t)send("/note",t)};
$("b").onclick=()=>{const p=c.getImageData(0,0,384,256).data,o=new Uint8Array(48*256);for(let i=0;i<384*256;i++)if(p[i*4]<128)o[i>>3]|=128>>(i&7);send("/draw",o)}</script>"""

def serve(client):                            # one visitor. Gives back what to print
    data = b""
    while b"\r\n\r\n" not in data and len(data) < 3000:
        more = client.recv(1024)
        if not more:
            break
        data += more
    head, _, body = data.partition(b"\r\n\r\n")
    word, size = head.split(b" ")[1], 0
    for h in head.split(b"\r\n"):
        if h.lower().startswith(b"content-length:"):
            size = int(h.split(b":")[1])
    answer, kind, job = PAGE.encode(), b"text/html; charset=utf-8", None
    if word in (b"/note", b"/draw"):
        if size > 48 * 256:
            raise ValueError
        while len(body) < size:
            more = client.recv(1024)
            if not more:
                raise ValueError
            body += more
        job = (word, body)
        answer, kind = b"Printing now", b"text/plain"
    client.sendall(b"HTTP/1.0 200 OK\r\nContent-Type: %s\r\nContent-Length: %d\r\n\r\n" % (kind, len(answer)) + answer)
    return job

def do(job):
    word, body = job
    if word == b"/note":
        line("A NOTE FOR YOU", True, True)
        for row in wrap(clean(body.decode())[:400])[:40]:
            line(row)
    else:
        picture(body[i:i + 48] for i in range(0, len(body) - 47, 48))
    feed()

start()
wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect(WIFI, PASSWORD)
for _ in range(40):
    if wlan.isconnected():
        break
    time.sleep_ms(500)
if wlan.isconnected():
    line("Send me something:")
    line("http://" + wlan.ifconfig()[0], True)
else:
    line("No Wi-Fi. Mazes still work.")
feed()
server = socket.socket()
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(("0.0.0.0", 80))
server.listen(2)
server.settimeout(0.05)
while True:
    if button.value() == 0:
        line("Find the way out", True, True)
        picture(maze_rows(*maze()))
        feed()
    try:
        client, _ = server.accept()
    except OSError:
        continue
    job = None
    try:
        client.settimeout(3)
        job = serve(client)
    except (OSError, IndexError, ValueError):
        pass
    finally:
        client.close()
    if job:
        try:
            do(job)
        except ValueError:                    # letters that aren't letters
            pass
