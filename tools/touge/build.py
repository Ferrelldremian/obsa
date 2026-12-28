#!/usr/bin/env python3
"""DREX Touge lives in two places with the same code: DREX (games/touge.html) and a private page on claude.ai.
    python3 tools/touge/build.py in  FOLDER    FOLDER (index.html + js/) -> DREX
    python3 tools/touge/build.py out FOLDER    DREX -> FOLDER, ready to update the Claude page
games/touge/drex.js is only for DREX and is never copied."""
import glob, os, re, shutil, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."); way, F = sys.argv[1:3]
WEB = '{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js"}}'; APP = '{"imports":{"three":"../vendor/three.module.min.js"}}'
META = '<meta name="claude:search" content="A top-down drifting game on Japanese mountain roads. Slide a rear-wheel-drive car down four winding passes through cedar forest, autumn maples, cherry trees or walls of snow, by day, at sunset, at night or in the rain. Beat eight rivals, watch replays with film cameras, and choose from twelve cars in a garage. Realistic 3D seen from above, with touch, keyboard, controller and wheel controls. Also called a touge game or drift racer.">\n'
DESC = '<meta name="description" content="Drift down four Japanese mountain roads in twelve cars. Beat eight rivals or race your friends. Seen from above, in real 3D."><meta property="og:title" content="DREX Touge"><meta property="og:description" content="Drift down four Japanese mountain roads. Beat eight rivals or race your friends."><meta property="og:image" content="https://ferrelldremian.github.io/obsa/games/covers/touge.webp">\n'
ADD = '<script src="score.js"></script><script src="touge/drex.js"></script>\n<script type="module" src="touge/main.js">'
page = os.path.join(R, "games/touge.html"); code = os.path.join(R, "games/touge")
def swap(s, a, b): assert s.count(a) == 1, a; return s.replace(a, b)
if way == "in":
    s = open(os.path.join(F, "index.html")).read(); s = re.sub(r'<meta name="claude:search"[^>]*>\n', DESC, s); s = swap(s, WEB, APP); s = swap(s, '<script type="module" src="js/main.js">', ADD); open(page, "w").write(s)
    os.makedirs(code, exist_ok=True)
    for f in glob.glob(os.path.join(F, "js/*.js")): shutil.copy(f, code)
else:
    os.makedirs(os.path.join(F, "js"), exist_ok=True); s = open(page).read(); s = swap(s, APP, WEB); s = swap(s, ADD, '<script type="module" src="js/main.js">'); s = swap(s, DESC, ''); s = swap(s, '<title>DREX Touge</title>\n', '<title>DREX Touge</title>\n' + META); open(os.path.join(F, "index.html"), "w").write(s)
    for f in glob.glob(os.path.join(code, "*.js")):
        if not f.endswith("drex.js"): shutil.copy(f, os.path.join(F, "js"))
