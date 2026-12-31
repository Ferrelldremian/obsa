# Off-Grid Messenger: chat over radio, without internet or phone network. MicroPython on an ESP32.
# Build two. Put the same SECRET in both, and a different NAME.
# Once, in the console:  import mip; mip.install("ssd1306")
import cryptolib, hashlib, json, network, os, socket, time
from machine import Pin, SPI, I2C
from ssd1306 import SSD1306_I2C

NAME = "Alpha"
SECRET = "change this to a long sentence only you two know"
WIFI_PASSWORD = "drexdrex1"                   # for the little Wi-Fi your phone joins, 8 letters or more
FREQUENCY = 433_500_000                       # look up which band is free to use in your country

oled = SSD1306_I2C(128, 64, I2C(0, sda=Pin(21), scl=Pin(22), freq=400_000))
spi = SPI(2, baudrate=4_000_000, sck=Pin(18), mosi=Pin(23), miso=Pin(19))
cs, reset = Pin(5, Pin.OUT, value=1), Pin(14, Pin.OUT, value=1)
log = []

# ---------- the radio, an SX1278 ----------
def put(reg, *values):
    cs.off()
    spi.write(bytes((reg | 0x80,) + values))
    cs.on()

def get(reg, n=1):
    cs.off()
    spi.write(bytes((reg,)))
    data = spi.read(n)
    cs.on()
    return data if n > 1 else data[0]

def radio_on():
    reset.off()
    time.sleep_ms(10)
    reset.on()
    time.sleep_ms(10)
    if get(0x42) != 0x12:
        return False
    put(0x01, 0x88)                           # sleep, LoRa, low band
    f = (FREQUENCY << 19) // 32_000_000
    put(0x06, f >> 16 & 255, f >> 8 & 255, f & 255)
    put(0x0E, 0, 0)                           # one shared memory for sending and receiving
    put(0x09, 0x88)                           # 10 milliwatts
    put(0x1D, 0x72, 0x94, 0x04)               # narrow and slow, so it gets far, with a checksum
    put(0x01, 0x8D)                           # listen
    return True

def send(data):
    put(0x01, 0x89)
    put(0x0D, 0)
    put(0x00, *data)
    put(0x22, len(data))
    put(0x12, 0xFF)
    put(0x01, 0x8B)
    start = time.ticks_ms()
    while not get(0x12) & 0x08 and time.ticks_diff(time.ticks_ms(), start) < 4000:
        time.sleep_ms(5)
    put(0x12, 0xFF)
    put(0x01, 0x8D)

def receive():
    flags = get(0x12)
    if not flags & 0x40:
        return None
    put(0x12, 0xFF)
    n = get(0x13)
    if flags & 0x20 or n < 2:                 # arrived broken
        return None
    put(0x0D, get(0x10))
    return get(0x00, n)

# ---------- the lock ----------
key = hashlib.sha256(SECRET.encode()).digest()

def seal(box):                                # shows that nobody changed the message
    return hashlib.sha256(key[16:] + box).digest()[:8]

def lock(text):
    data = text.encode()
    pad = 16 - len(data) % 16
    iv = os.urandom(16)
    box = iv + cryptolib.aes(key[:16], 2, iv).encrypt(data + bytes([pad]) * pad)
    return box + seal(box)

def unlock(data):
    box, end = data[:-8], data[-8:]
    if len(box) < 32 or len(box) % 16 or seal(box) != end:
        return None                           # not for us
    plain = cryptolib.aes(key[:16], 2, box[:16]).decrypt(box[16:])
    return plain[:-plain[-1]].decode()

def note(line):
    log.append(line)
    del log[:-30]
    oled.fill(0)
    oled.text(line.split(":")[0][:16], 0, 0)
    words = line.split(":", 1)[1].strip()
    for i in range(4):
        oled.text(words[i * 16:i * 16 + 16], 0, 14 + i * 12)
    oled.show()

# ---------- the page on your phone ----------
PAGE = """<!DOCTYPE html><meta name=viewport content="width=device-width,initial-scale=1"><title>Messenger</title>
<style>body{font:18px sans-serif;margin:0;background:#0d3679;color:#fff}#l{padding:12px 12px 80px}p{background:#fff2;padding:10px;margin:8px 0;border-radius:6px}
form{position:fixed;bottom:0;left:0;right:0;display:flex}input{flex:1;font:18px sans-serif;padding:16px;border:0}button{font:18px sans-serif;padding:0 20px;border:0;background:#ffd84d}</style>
<div id=l></div><form><input maxlength=150 autocomplete=off><button>Send</button></form><script>
const L=document.querySelector("#l"),I=document.querySelector("input");let old="";
async function get(){try{const t=await(await fetch("/log")).text();if(t!==old){old=t;L.textContent="";for(const m of JSON.parse(t)){const p=document.createElement("p");p.textContent=m;L.append(p)}scrollTo(0,1e6)}}catch(e){}}
document.querySelector("form").onsubmit=async e=>{e.preventDefault();const t=I.value.trim();if(t){I.value="";await fetch("/send",{method:"POST",body:t});get()}};
setInterval(get,2000);get()</script>"""

def answer(client):
    client.settimeout(2)
    head, _, body = client.recv(1500).partition(b"\r\n\r\n")
    size = 0
    for line in head.split(b"\r\n"):
        if line.lower().startswith(b"content-length:"):
            size = min(700, int(line.split(b":")[1]))
    while len(body) < size:
        more = client.recv(700)
        if not more:
            break
        body += more
    kind, out = "text/html; charset=utf-8", PAGE
    if head.startswith(b"POST /send"):
        text = NAME + ": " + body.decode()[:150]
        while len(text.encode()) > 180:       # emoji take more room, and the radio takes 255 at most
            text = text[:-1]
        send(lock(text))
        note(text)
        out = "ok"
    elif head.startswith(b"GET /log"):
        kind, out = "application/json", json.dumps(log)
    out = out.encode()
    client.sendall(b"HTTP/1.0 200 OK\r\nContent-Type: %s\r\nContent-Length: %d\r\n\r\n" % (kind.encode(), len(out)) + out)

ap = network.WLAN(network.AP_IF)
ap.active(True)
ap.config(ssid="Radio " + NAME, key=WIFI_PASSWORD, security=3)
server = socket.socket()
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(("0.0.0.0", 80))
server.listen(2)
server.settimeout(0.05)
note("Ready: Wi-Fi Radio " + NAME + ", open 192.168.4.1" if radio_on() else "Radio: not found, check its wires")

while True:
    try:
        client, _ = server.accept()
        try:
            answer(client)
        finally:
            client.close()
    except (OSError, ValueError):
        pass                                  # nobody asked for anything just now
    data = receive()
    if data:
        try:
            text = unlock(data)
        except (ValueError, IndexError):
            text = None
        if text and ":" in text:
            note(text)
