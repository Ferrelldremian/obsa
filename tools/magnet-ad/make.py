#!/usr/bin/env python3
"""The Magnet for Robots ad.  python3 make.py [stills "0.5,2,..."]   Voices and sounds come from ../reels2, the map and robots from the Roblox game (parts.lua)."""
import asyncio, base64, functools, http.server, io, json, os, shutil, subprocess, sys, threading, time
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(HERE + "/../.."); OUT = os.environ.get("OUT", "/tmp/reels"); D = OUT + "/magnet"; os.makedirs(D, exist_ok=True); TESTS = ROOT + "/roblox-games/magnet-for-robots/tools/tests"
src = open(HERE + "/../reels2/make.py").read(); R = {"__file__": HERE + "/../reels2/make.py", "__name__": "reels2"}; exec(compile(src[:src.rindex("main()")], "reels2/make.py", "exec"), R)
ep = json.load(open(HERE + "/episode.json")); tl = R["voices"](ep, D); print("%.1fs" % tl["total"], [(l["id"], l["start"], l["dur"]) for l in tl["lines"]])
if not os.path.exists("/tmp/mg-ad.json") or os.environ.get("PARTS"): shutil.copy(HERE + "/parts.lua", TESTS + "/ad.lua"); subprocess.run(["node", TESTS + "/run.mjs", os.environ.get("LUAU", "/tmp/lu"), "720", "1280", "ad"], check=True); os.remove(TESTS + "/ad.lua")
LIL = os.environ.get("LILITA", "/tmp/lilita/node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2")
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p): p = p.split("?")[0]; return {"/lilita.woff2": LIL, "/parts.json": "/tmp/mg-ad.json"}.get(p) or (HERE + p[3:] if p.startswith("/ad/") else ROOT + p)
    def log_message(self, *a): pass
H.extensions_map[".js"] = "text/javascript"
async def film(stills):
    from playwright.async_api import async_playwright
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); pg = await b.new_page(viewport=dict(width=1080, height=1920)); pg.on("pageerror", lambda e: print("ERR", e)); pg.on("console", lambda m: print("CON", m.text[:300]) if m.type == "error" else None)
        await pg.add_init_script("window.TIMELINE=" + json.dumps(tl)); await pg.goto(f"http://127.0.0.1:{s.server_address[1]}/ad/page.html"); await pg.wait_for_function("window.READY===true", timeout=90000)
        shot = lambda t: pg.evaluate("t=>{renderAt(t);return frame()}", t); t0 = time.time()
        if stills:
            from PIL import Image
            ims = [Image.open(io.BytesIO(base64.b64decode((await shot(t)).split(",")[1]))).resize((360, 640), Image.LANCZOS) for t in stills]; print("per frame %.2fs" % ((time.time() - t0) / len(ims))); c = min(6, len(ims)); S = Image.new("RGB", (360 * c, 640 * -(-len(ims) // c))); [S.paste(m, (i % c * 360, i // c * 640)) for i, m in enumerate(ims)]; S.save(D + "/sheet.jpg", quality=88)
        else:
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-i", D + "/mix.wav", "-vf", "format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-maxrate", "10M", "-bufsize", "20M", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", OUT + "/_magnet.mp4"], stdin=subprocess.PIPE)
            for i in range(int(tl["total"] * 30)): ff.stdin.write(base64.b64decode((await shot(i / 30)).split(",")[1])); i % 90 or print(i, "%.0fs" % (time.time() - t0), flush=True)
            ff.stdin.close(); assert ff.wait() == 0; os.replace(OUT + "/_magnet.mp4", OUT + "/magnet-ad.mp4"); print("made", OUT + "/magnet-ad.mp4")
        await b.close()
if len(sys.argv) > 2: asyncio.run(film([float(x) for x in sys.argv[2].split(",")]))
else: subprocess.run([sys.executable, HERE + "/../reels2/score.py", "magnet", D], check=True, env=dict(os.environ, EPFILE=HERE + "/episode.json")); asyncio.run(film(None))
