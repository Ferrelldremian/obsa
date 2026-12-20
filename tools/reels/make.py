#!/usr/bin/env python3
"""Make one Short:  python3 make.py <episode_dir> [stills t1,t2,...]
episode_dir has lines.json and episode.js. Output: <episode_dir>/<name>.mp4"""
import asyncio, base64, json, os, sys, subprocess
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30


def voiceover(ep):
    lines = json.load(open(f"{ep}/lines.json"))
    if os.path.exists(f"{ep}/timeline.json") and os.path.exists(f"{ep}/vo.wav"):
        old = json.load(open(f"{ep}/timeline.json"))
        if [l["text"] for l in old] == [l["text"] for l in lines]:
            for o, l in zip(old, lines):
                o.update({k: v for k, v in l.items() if k not in ("start", "dur")})
            return old
    sys.path.insert(0, "/home/claude/tts")
    from kokoro_onnx import Kokoro
    k = Kokoro("/home/claude/tts/kokoro-v1.0.int8.onnx", "/home/claude/tts/voices-v1.0.bin")
    sr = 24000; t = 0.35; chunks = [np.zeros(int(sr * t))]
    for L in lines:
        s, sr = k.create(L["text"], voice=L.get("voice", "am_michael"), speed=L.get("speed", 1.08), lang="en-us")
        idx = np.where(np.abs(s) > 0.01)[0]
        s = s[max(idx[0] - 200, 0): idx[-1] + 400]
        gap = L.get("gap", 0.32)
        L["start"] = round(t, 3); L["dur"] = round(len(s) / sr, 3)
        chunks += [s, np.zeros(int(sr * gap))]
        t += len(s) / sr + gap
    chunks.append(np.zeros(int(sr * 1.4)))
    sf.write(f"{ep}/vo.wav", np.concatenate(chunks), sr)
    json.dump(lines, open(f"{ep}/timeline.json", "w"), indent=1)
    return lines


async def render(ep, tl, mode, arg):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome",
                                    args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 720, "height": 1280})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.add_init_script("window.TIMELINE=" + json.dumps(tl) + ";window.EPISODE_FILE=" + json.dumps("file://" + os.path.abspath(f"{ep}/episode.js")))
        await pg.goto("file://" + os.path.join(HERE, "page.html"))
        try:
            await pg.wait_for_function("window.READY===true", timeout=60000)
        except Exception:
            print("\n".join(errs)); raise
        await pg.evaluate('document.fonts.load("80px Anton")')
        if mode == "stills":
            from PIL import Image
            ims = []
            for t in [float(x) for x in arg.split(",")]:
                await pg.evaluate(f"renderAt({t})")
                d = await pg.evaluate("frameJPEG()")
                fn = f"{ep}/still_{t:05.2f}.jpg"; open(fn, "wb").write(base64.b64decode(d.split(",")[1]))
                ims.append(Image.open(fn).resize((240, 427)))
            cols = min(7, len(ims)); rows = (len(ims) + cols - 1) // cols
            sheet = Image.new("RGB", (240 * cols, 427 * rows))
            for i, im in enumerate(ims): sheet.paste(im, ((i % cols) * 240, (i // cols) * 427))
            sheet.save(f"{ep}/sheet.jpg", quality=85)
        else:
            os.makedirs(f"{ep}/frames", exist_ok=True)
            n = int(arg * FPS)
            for i in range(n):
                await pg.evaluate(f"renderAt({i / FPS})")
                d = await pg.evaluate("frameJPEG()")
                open(f"{ep}/frames/{i:05d}.jpg", "wb").write(base64.b64decode(d.split(",")[1]))
        if errs: print("PAGE ERRORS:", "\n".join(errs[:8]))
        await b.close()


def main():
    ep = sys.argv[1].rstrip("/")
    tl = voiceover(ep)
    if len(sys.argv) > 2 and sys.argv[2] == "stills":
        asyncio.run(render(ep, tl, "stills", sys.argv[3])); return
    dur = sf.info(f"{ep}/vo.wav").duration - 0.1
    subprocess.run(["rm", "-rf", f"{ep}/frames"])
    asyncio.run(render(ep, tl, "video", dur))
    subprocess.run([sys.executable, os.path.join(HERE, "audio.py"), ep], check=True)
    name = os.path.basename(ep)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", f"{ep}/frames/%05d.jpg", "-i", f"{ep}/mix.wav",
                    "-vf", "scale=1080:1920:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", f"{ep}/{name}.mp4"], check=True)
    print("made", f"{ep}/{name}.mp4")


main()
