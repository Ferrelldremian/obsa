#!/usr/bin/env python3
"""Headwind lives in two places with the same code: DREX (games/headwind.html) and a private page on claude.ai.
    python3 tools/headwind/build.py in  FOLDER    FOLDER (index.html + src/) -> DREX
    python3 tools/headwind/build.py out FOLDER    DREX -> FOLDER, ready to update the Claude page"""
import glob, os, re, shutil, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."); way, F = sys.argv[1:3]
CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0/"
WEB = f'{{"imports":{{"three":"{CDN}build/three.module.js","three/addons/":"{CDN}examples/jsm/"}}}}'
APP = '{"imports":{"three":"../vendor/three.module.min.js","three/addons/":"./headwind/addons/"}}'
page = os.path.join(R, "games/headwind.html"); code = os.path.join(R, "games/headwind")
def swap(s, a, b): assert s.count(a) == 1, a; return s.replace(a, b)
if way == "in":
    s = open(os.path.join(F, "index.html")).read(); s = re.sub(r'<meta name="claude:search"[^>]*>\n', "", s); s = swap(s, WEB, APP); s = swap(s, 'src="./src/game.js"' if './src/game.js' in s else 'src="src/game.js"', 'src="headwind/game.js"')
    s = swap(s, '<script type="module"', '<script src="headwind/drex.js"></script>\n<script type="module"'); open(page, "w").write(s)
    for f in glob.glob(os.path.join(F, "src/*.js")): shutil.copy(f, code)
else:
    os.makedirs(os.path.join(F, "src"), exist_ok=True); s = open(page).read(); s = swap(s, APP, WEB); s = swap(s, '<script src="headwind/drex.js"></script>\n', ""); s = swap(s, 'src="headwind/game.js"', 'src="src/game.js"'); open(os.path.join(F, "index.html"), "w").write(s)
    for f in glob.glob(os.path.join(code, "*.js")):
        if not f.endswith("drex.js"): shutil.copy(f, os.path.join(F, "src"))
