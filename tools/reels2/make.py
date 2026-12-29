#!/usr/bin/env python3
"""Make a story Reel.   python3 make.py <episode> [stills "0.5,2,..."]   Needs: sherpa_onnx, soundfile, playwright, ffmpeg.
Voices: Supertonic 2 (Open RAIL-M, computer-made voices). Music and sound effects are made in score.py. Output goes to $OUT (default /tmp/reels)."""
import asyncio, base64, importlib.util, json, os, re, subprocess, sys, http.server, threading, functools
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT", "/tmp/reels"); SR = 44100; FPS = 30
MODEL = os.environ.get("SUPERTONIC", "/tmp/k/sherpa-onnx-supertonic-3-tts-int8-2026-05-11"); ASR = os.environ.get("WHISPER", "/tmp/v/sherpa-onnx-whisper-base.en"); THREE = os.environ.get("THREE", "/tmp/vid/node_modules/three")
VOICE = dict(sarah=0, lily=1, jessica=2, olivia=3, emily=4, alex=5, james=6, robert=7, sam=8, daniel=9)
DG = {"1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten"}
norm = lambda t: [DG.get(w, w) for w in re.sub(r"[^a-z0-9' ]", "", t.lower().replace("-", " ")).split()]
def wer(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p = d[:]; d[0] = i
        for j, y in enumerate(b, 1): d[j] = min(p[j] + 1, d[j - 1] + 1, p[j - 1] + (x != y))
    return d[-1]
def tools():
    import sherpa_onnx as s
    m = MODEL + "/"; t = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=m + "duration_predictor.int8.onnx", text_encoder=m + "text_encoder.int8.onnx", vector_estimator=m + "vector_estimator.int8.onnx", vocoder=m + "vocoder.int8.onnx", tts_json=m + "tts.json", unicode_indexer=m + "unicode_indexer.bin", voice_style=m + "voice.bin"), num_threads=2)))
    w = ASR + "/base.en-"; r = s.OfflineRecognizer.from_whisper(encoder=w + "encoder.int8.onnx", decoder=w + "decoder.int8.onnx", tokens=w + "tokens.txt"); return s, t, r
def shift(a, k):   # deeper (k<1) or higher voice, keeping the length
    if k == 1: return a
    p = "/tmp/_v.wav"; q = "/tmp/_w.wav"; sf.write(p, a, SR); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", p, "-af", f"asetrate={int(SR * k)},aresample={SR},atempo={1 / k:.4f}", q], check=True); return sf.read(q, dtype="float32")[0]
def voices(ep, d):
    f = f"{d}/lines.json"; key = json.dumps([[l["text"], l.get("voice"), l.get("speed"), l.get("pitch"), l.get("gap"), l.get("pre")] for l in ep["lines"]]) 
    if os.path.exists(f):
        o = json.load(open(f))
        if o["key"] == key: 
            for a, b in zip(o["lines"], ep["lines"]): a.update(b)
            return o
    s, tts, asr = tools(); T = ep.get("lead", .12); out = []; parts = []
    for l in ep["lines"]:
        best = None
        for n in range(7):
            g = s.GenerationConfig(); g.sid = VOICE[l.get("voice", ep.get("voice", "james"))]; g.num_steps = 14; g.speed = l.get("speed", ep.get("speed", 1.08)); g.extra = {"lang": "en"}
            o = tts.generate(l["text"], g); a = np.array(o.samples, np.float32); q = asr.create_stream(); q.set_option('max_tokens_per_second', '14'); q.accept_waveform(o.sample_rate, np.concatenate([np.zeros(12000, np.float32), a, np.zeros(26000, np.float32)])); asr.decode_stream(q); e = wer(norm(l.get("hear", l["text"])), norm(q.result.text))
            if best is None or e < best[0]: best = (e, a, q.result.text)
            if e == 0: break
        a = best[1]
        if best[0]: print("  check:", l["text"], "| heard:", best[2])
        k = np.where(np.abs(a) > .012)[0]; a = a[max(0, k[0] - 500):k[-1] + 1200]; a = shift(a, l.get("pitch", 1)); a = a * (.8 / np.abs(a).max()) * l.get("vol", 1); T += l.get("pre", 0); dur = len(a) / SR
        w = l["text"].split(); wt = [len(re.sub(r"[^A-Za-z0-9]", "", x)) + 1.6 + (4.5 if re.search(r"[.?!…]$", x) else 2.4 if x[-1] in ",;:" else 0) for x in w]; tot = sum(wt) - (4.5 if re.search(r"[.?!…]$", w[-1]) else 0); c = 0; W = []
        for x, y in zip(w, wt): W.append(dict(w=x, t=round(T + dur * c / tot, 3))); c += y
        e = [float(np.sqrt((a[i:i + 1470] ** 2).mean())) for i in range(0, len(a), 1470)]; mx = max(e); out.append(dict(l, start=round(T, 3), dur=round(dur, 3), words=W, env=[round(x / mx, 2) for x in e])); parts.append((T, a)); T += dur + l.get("gap", .26)
    end = T + ep.get("hold", .1); total = end + ep.get("card", 1.5); v = np.zeros(int(total * SR) + 1, np.float32)
    for t, a in parts: i = int(t * SR); v[i:i + len(a)] += a[:len(v) - i]
    sf.write(f"{d}/vo.wav", v, SR); o = dict(key=key, lines=out, end=round(end, 3), total=round(total, 3)); json.dump(o, open(f, "w")); return o
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p): p = p.split("?")[0]; return THREE + p[6:] if p.startswith("/three") else HERE + p[6:]
    def log_message(self, *a): pass
def serve():
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); H.extensions_map[".js"] = "text/javascript"; threading.Thread(target=s.serve_forever, daemon=True).start(); return s.server_address[1]
JOBS = int(os.environ.get("JOBS", min(3, os.cpu_count() or 1)))   # how many browsers draw at the same time
async def draw(p, port, name, tl, times):   # the picture at each time, as jpegs, drawn by several browsers at once
    out = [None] * len(times); todo = iter(enumerate(times))
    async def one():
        b = await p.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); pg = await b.new_page(viewport=dict(width=720, height=1280)); pg.on("pageerror", lambda e: print("ERR", e)); pg.on("console", lambda m: print("CON", m.text[:300]) if m.type == "error" else None)
        await pg.add_init_script("window.TIMELINE=" + json.dumps(tl) + ";window.EPISODE=" + json.dumps(name)); await pg.goto(f"http://127.0.0.1:{port}/tools/page.html"); await pg.wait_for_function("window.READY===true", timeout=90000)
        for i, t in todo: out[i] = base64.b64decode((await pg.evaluate("t=>{renderAt(t);return frame()}", t)).split(",")[1])
        await b.close()
    await asyncio.gather(*[one() for _ in range(min(JOBS, len(times)))]); return out
async def render(name, tl, d, stills):
    from playwright.async_api import async_playwright
    port = serve()
    async with async_playwright() as p:
        if stills:
            from PIL import Image
            import io, time
            t0 = time.time(); ims = [Image.open(io.BytesIO(x)).resize((360, 640), Image.LANCZOS) for x in await draw(p, port, name, tl, stills)]
            print("per frame %.2fs" % ((time.time() - t0) / len(stills))); c = min(5, len(ims)); S = Image.new("RGB", (360 * c, 640 * -(-len(ims) // c)))
            for i, m in enumerate(ims): S.paste(m, (i % c * 360, i // c * 640))
            S.save(f"{d}/sheet.jpg", quality=88)
        else:
            fr = await draw(p, port, name, tl, [i / FPS for i in range(int(tl["total"] * FPS))])
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", "-i", f"{d}/mix.wav", "-vf", "scale=1080:1920:flags=lanczos,unsharp=5:5:0.35,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-maxrate", "9M", "-bufsize", "18M", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", f"{OUT}/{name}.mp4"], stdin=subprocess.PIPE)
            for x in fr: ff.stdin.write(x)
            ff.stdin.close(); ff.wait()
def main():
    name = sys.argv[1]; d = f"{OUT}/{name}"; os.makedirs(d, exist_ok=True); ep = json.load(open(f"{HERE}/episodes/{name}.json")); tl = voices(ep, d); print(name, "%.1fs" % tl["total"], [(l["id"], l["start"]) for l in tl["lines"]], "end", tl["end"])
    if len(sys.argv) > 2 and sys.argv[2] == "voice": return
    if len(sys.argv) > 2: return asyncio.run(render(name, tl, d, [float(x) for x in sys.argv[3].split(",")]))
    subprocess.run([sys.executable, f"{HERE}/score.py", name, d], check=True); asyncio.run(render(name, tl, d, None)); print("made", f"{OUT}/{name}.mp4")
main()
