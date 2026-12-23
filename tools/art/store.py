"""Magnet for Robots store pictures, traced from the game's own map. First: node roblox-games/magnet-for-robots/tools/tests/run.mjs <dep folder> 1280 720 pictures
python3 tools/art/store.py [quick] [names]"""
import json, sys
from art import *
OUT = os.path.join(HERE, "../../roblox-games/magnet-for-robots/art/"); quick = "quick" in sys.argv; names = [n for n in sys.argv[1:] if n != "quick"] or ["icon", "shot", "mix", "shop", "haunted", "candy"]
LOOK = dict(icon=dict(sun=2.6, sky=.75), shot=dict(sun=2.3, sky=.62), mix=dict(sun=1.9, sky=.6), shop=dict(sun=2.2, sky=.8), haunted=dict(sun=1.7, sky=.95), candy=dict(sun=1.35, sky=.55))
for n in names:
    d = json.load(open(f"/tmp/mg-art-{n}.json")); k = LOOK[n]; s = Scene(); s.cam(d["from"], d["to"], d["fov"]); s.sun((-.55, .7, .5), "ffe0b4", k["sun"], .05); s.sky(d["sky"][0], d["sky"][1], k["sky"]); s.fog(.0022, 110, d["sky"][1], k["sky"])
    for p in d["parts"]: s.part(p, 1.15)
    for t, p, R, w, h, face, c in d["boards"]:
        R = np.array(R, float).reshape(3, 3); R = R if face == "Back" else R @ rot(y=math.pi); p = np.array(p) + R @ np.array([0, 0, .4])
        if (np.array(d["from"]) - p) @ R[:, 2] > 0 and t: s.board(t, p, R, w, h, "#%02x%02x%02x" % tuple(int(q) for q in c[4:-1].split(",")))
    W, H = (1024, 1024) if n == "icon" else (1920, 1080)
    if quick: W, H = W // 3, H // 3
    im = s.draw(f"/tmp/store_{n}.jpg", W, H, 24 if quick else 72, bloom=.07, sat=1.0, expo=1.12)
    if not quick: cv2.imwrite(OUT + n + ".png", cv2.resize(im, (512, 512), interpolation=cv2.INTER_AREA) if n == "icon" else im)
    print(n, flush=True)
