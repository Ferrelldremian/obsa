"""Pictures for DREX > My Games, drawn from a game's own world without Roblox. The figures and a few props are added by hand, so it is promo art, not a screenshot.
1. node roblox-games/tools/sim/shots.mjs <folder with node_modules/luau-web> thief,pillow,...  2. a web server in the repo on port 8765  3. python3 tools/roblox-pics/promo.py [id,id]"""
import json, math, os, re, sys, io
from PIL import Image
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, "../.."); out = os.path.join(root, "pics/games")
PAGE = re.search(r'PAGE = """(.*?)"""', open(os.path.join(root, "roblox-games/cats-vs-dogs/tools/tests/view.py")).read(), re.S)[1].replace("\\\\n", "\\n")
def hx(c): return [int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]
def rot(yaw, pitch=0, roll=0):
    cy, sy, cp, sp, cr, sr = math.cos(yaw), math.sin(yaw), math.cos(pitch), math.sin(pitch), math.cos(roll), math.sin(roll)
    A = [[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]; B = [[1, 0, 0], [0, cp, -sp], [0, sp, cp]]; C = [[cr, -sr, 0], [sr, cr, 0], [0, 0, 1]]
    m = lambda a, b: [[sum(a[i][k] * b[k][j] for k in range(3)) for j in range(3)] for i in range(3)]; return m(m(A, B), C)
def fig(x, y, z, shirt, legs="#2b3a67", yaw=0, skin="#f2c79b", s=1.6, arms=0.0, lean=0.0, hair="#4a2c1a", extra=()):
    """a blocky person, feet at y"""
    R, P = rot(yaw, lean), []
    def add(shape, p, size, col, pitch=0.0, roll=0.0, mat="Plastic", al=0.0):
        q = [x + sum(R[i][k] * p[k] * s for k in range(3)) * (1 if i == 0 else 0) if i == 0 else (y if i == 1 else z) + sum(R[i][k] * p[k] * s for k in range(3)) for i in range(3)]
        r = rot(0, pitch, roll); M = [sum(R[i][k] * r[k][j] for k in range(3)) for i in range(3) for j in range(3)]; P.append([shape, q, M, [v * s for v in size], hx(col), al, mat])
    add("Block", [-.5, 1, .35 * (arms > 0)], [.95, 2, .95], legs, -.35 * (arms > 0)); add("Block", [.5, 1, -.35 * (arms > 0)], [.95, 2, .95], legs, .35 * (arms > 0)); add("Block", [0, 3, 0], [2, 2, 1], shirt)
    for sx in (-1, 1): a = arms if arms > 0 else -.12; add("Block", [sx * 1.5, 3.9 - math.cos(a) * .95, math.sin(a) * .95], [.95, 2, .95], skin, -a)
    add("Block", [0, 4.65, 0], [1.25, 1.25, 1.25], skin); add("Block", [0, 5.25, -.06], [1.4, .4, 1.4], hair); add("Block", [0, 4.9, -.5], [1.4, .9, .5], hair)
    for sx in (-.28, .28): add("Block", [sx, 4.75, .64], [.16, .3, .04], "#1a1a1a")
    add("Block", [0, 4.35, .64], [.5, .1, .04], "#7a2f2a")
    for e in extra: add(*e)
    return P
def ell(x, y, z, a, b, c, col, al=0.0, mat="Plastic"): return [["Ell", [x, y, z], [1, 0, 0, 0, 1, 0, 0, 0, 1], [a, b, c], hx(col), al, mat]]
def cam(t, dist, elev, yaw, fov=50):
    e, a = math.radians(elev), math.radians(yaw); p = [t[0] + dist * math.cos(e) * math.sin(a), t[1] + dist * math.sin(e), t[2] + dist * math.cos(e) * math.cos(a)]
    b = [(p[i] - t[i]) / dist for i in range(3)]; r = [b[2], 0, -b[0]]; n = math.hypot(*r); r = [v / n for v in r]; u = [b[1] * r[2] - b[2] * r[1], b[2] * r[0] - b[0] * r[2], b[0] * r[1] - b[1] * r[0]]
    return {"p": p, "r": [r[0], u[0], b[0], r[1], u[1], b[1], r[2], u[2], b[2]], "fov": fov}
PIL = lambda c: ("Block", [0, 4.6, 1.1], [2.2, 1.3, .8], c)
ANT = lambda c: ("Cylinder", [0, 5.9, 0], [.9, .16, .16], c, 0, math.pi / 2)
def ham(x, y, z, col, s=5, yaw=0):
    c, n = math.sin(yaw), math.cos(yaw); f = lambda a, b, d: (x + (b * n + a * c) * s, z + (a * n - b * c) * s, y + d * s); P = ell(x, y + s * .5, z, s, s * .95, s, col)
    X, Z, Y = f(.36, 0, .4); P += ell(X, Y, Z, s * .5, s * .45, s * .5, "#fff3e0")
    for b in (-.18, .18): X, Z, Y = f(.42, b, .66); P += ell(X, Y, Z, s * .12, s * .14, s * .12, "#1a1a1a"); X, Z, Y = f(0, b * 1.8, .97); P += ell(X, Y, Z, s * .24, s * .24, s * .16, col)
    X, Z, Y = f(.6, 0, .52); return P + ell(X, Y, Z, s * .1, s * .08, s * .1, "#e8788a")
def goo(x, y, z, yaw=0, s=1.9): return fig(x, y, z, "#5fd13a", "#4fb52e", yaw, "#7bea52", s, 1.35, 0, "#3f9a22") + ell(x, y + .2, z, 7, .7, 7, "#6fe046", .15)
def veg(x, y, z, r, col, leaf="#2f8f3a"): return sum([ell(x + math.cos(i * 1.047) * r * .3, y + r * .42, z + math.sin(i * 1.047) * r * .3, r * .85, r * .9, r * .85, col) for i in range(6)], []) + ell(x, y + r * .95, z, r * .16, r * .5, r * .16, leaf)
C = ["#e8483f", "#2f7fd6", "#f2b21c", "#8a4fd0", "#2fa866", "#ef6ea8"]
# id: scene, added figures, [picture 1, picture 2], icon
G = {
 "dt": ("thief-3later", fig(24, 0, -13, C[0], yaw=2.2, arms=1.4, extra=[("Block", [0, 4.2, 1.6], [1.3, 1.5, 1], "#ffd23c")]) + fig(-20, 0, -16, C[1], yaw=-2.3, arms=1.4, extra=[("Ball", [0, 4.4, 1.6], [1.5, 1.5, 1.5], "#e33b63")]) + fig(4, 0, -31, C[4], yaw=3.0, arms=.8), [cam([0, 5, -6], 52, 24, 196), cam([8, 5, -8], 40, 14, 152)], cam([3, 6, -3], 40, 16, 156)),
 "pw": ("pillow-2play", fig(16, 0, 14, "#ff6fae", "#ffc2dc", 1.7, arms=2.2, extra=[PIL("#ffffff")]) + fig(26, 0, 2, "#ff6fae", "#ffc2dc", 1.5, arms=2.4, extra=[PIL("#ffd9ea")]) + fig(-14, 0, 6, "#3f8ef0", "#bcd8ff", -1.6, arms=2.2, extra=[PIL("#ffffff")]) + fig(-24, 0, 18, "#3f8ef0", "#bcd8ff", -1.4, arms=2.4, extra=[PIL("#d6e8ff")]) + [["Block", [1, 13, 9], [1, 0, 0, 0, .9, -.4, 0, .4, .9], [5, 3, 2], hx("#ffffff"), 0, "Plastic"], ["Block", [6, 17, 4], [.8, -.6, 0, .6, .8, 0, 0, 0, 1], [5, 3, 2], hx("#ffd9ea"), 0, "Plastic"]], [cam([0, 6, 6], 62, 20, 12), cam([4, 6, 8], 46, 12, -24)], cam([1, 7, 4], 40, 13, -22)),
 "sr": ("climb-3later", fig(-9, 9.5, 14, C[2], yaw=.3, arms=2.6) + fig(-20, 0, 12, C[0], yaw=.6, arms=2.8) + ell(0, -2, 0, 108, 9, 108, "#4fdc3f", .12), [cam([-4, 14, 0], 66, 12, 30, 58), cam([0, 26, 0], 76, -4, 12, 60)], cam([-6, 18, 4], 58, 2, 14, 56)),
 "sh": ("spot-2play", fig(-18, 0, 8, "#8d99ab", "#667086", .2, "#c3ccd8", 1.6, .9, 0, "#667086", [ANT("#ff5a4a")]) + fig(-6, 0, 12, "#8d99ab", "#667086", .2, "#c3ccd8", 1.6, .9, 0, "#667086", [ANT("#ff5a4a")]) + fig(6, 0, 10, "#8d99ab", "#667086", .1, "#f2c79b", 1.6, .9, 0, "#667086", [ANT("#ffd23c")]) + fig(18, 0, 9, "#8d99ab", "#667086", -.2, "#c3ccd8", 1.6, .9, 0, "#667086", [ANT("#ff5a4a")]) + fig(1, 0, 26, "#b9793a", "#5a3a1c", 3.2, arms=1.5, hair="#8a5626"), [cam([0, 5, 8], 48, 20, -16), cam([2, 5, 8], 34, 9, 12)], cam([1, 6, 12], 32, 13, -14)),
 "pb": ("bomb-2play", fig(4, 0, 8, C[0], yaw=-.8, arms=2.9, extra=[("Ball", [0, 7.4, .2], [2.6, 2.6, 2.6], "#23232b"), ("Ball", [.5, 8.9, .2], [.6, .6, .6], "#ffb52e", 0, 0, "Neon")]) + fig(-14, 0, 14, C[1], yaw=-1.9, arms=1.2) + fig(14, 0, 22, C[2], yaw=.9, arms=1.2) + fig(-6, 0, -10, C[4], yaw=2.8, arms=1.2), [cam([0, 5, 6], 54, 24, -32), cam([2, 7, 8], 38, 12, -18)], cam([3, 7, 9], 27, 8, -18)),
 "hs": ("sumo-2play", [], [cam([0, 58, 0], 74, 26, 200), cam([4, 56, 0], 48, 14, 160)], cam([2, 60, -1], 36, 14, 158)),
 "dd": ("disco-0open", fig(-9, 0, 9, C[5], yaw=.3, arms=2.8) + fig(6, 0, 2, C[1], yaw=-.3, arms=2.6) + fig(20, 0, 12, C[2], yaw=-.5, arms=1.4) + fig(-22, 0, -4, C[4], yaw=.5, arms=2.9), [cam([0, 64, 0], 74, 20, 10), cam([2, 65, 4], 50, 10, -16)], cam([-2, 66, 6], 32, 8, 2)),
 "gt": ("goo-2play", goo(-10, 0, 8, .9) + goo(-22, 0, -6, 1.0, 1.7) + fig(8, 0, 16, C[0], yaw=.7, arms=1.5) + fig(20, 0, 8, C[1], yaw=1.0, arms=1.5), [cam([-2, 6, 6], 60, 22, 62), cam([0, 6, 10], 40, 10, 40)], cam([-2, 6, 12], 30, 10, 42)),
 "sf": ("fish-2play", fig(-4, 1, 24, C[2], yaw=.4, arms=1.5, extra=[("Cylinder", [1.5, 5.6, 4.3], [7, .18, .18], "#6b4423", 0, 0), ]) + fig(12, 1, 22, C[0], yaw=.2, arms=1.2), [cam([0, 10, 0], 92, 20, 24, 55), cam([0, 9, 8], 56, 12, -20, 55)], cam([0, 10, 6], 58, 12, -20)),
 "gg": ("garden-0open", veg(-36, 4, -30, 16, "#f08a24") + veg(-57, 4, -34, 9, "#e2453b") + veg(-14, 4, -30, 8, "#8e4fc0") + veg(-36, 4, -56, 11, "#7ac943") + fig(-24, 0, -10, C[1], yaw=.2, arms=2.6), [cam([-36, 8, -30], 64, 22, 14), cam([-36, 8, -32], 46, 12, -22)], cam([-32, 9, -24], 42, 10, 6)),
}
if __name__ == "__main__":
    pick = sys.argv[1].split(",") if len(sys.argv) > 1 else list(G)
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); g = b.new_page(viewport={"width": 1100, "height": 688}); g.on("pageerror", lambda e: print("ERROR", e))
        g.route("**/rbx-view.html", lambda r: r.fulfill(body=PAGE, content_type="text/html")); g.goto("http://localhost:8765/rbx-view.html"); g.wait_for_function("window.ok", timeout=60000)
        for k in pick:
            scene, add, cams, ic = G[k]; d = json.load(open(f"/tmp/cd-{scene}.json"))
            d["parts"] = [q for q in d["parts"] if not (max(q[4]) < .02 and q[3] == [2, 2, 1])]; d["boards"] = []; top = max([q[1][1] + q[3][1] / 2 for q in d["parts"] if abs(q[1][0]) < 30 and abs(q[1][2]) < 30 and q[0] == "Block" and k in ("hs", "dd") and 40 < q[1][1] < 70] or [0])
            if k == "hs": add = ham(-6, top, 2, "#e8963a", 9, .9) + ham(8, top, -3, "#b9865a", 9, -2.2) + ham(18, top, 14, "#f0e0c8", 8, 2.6) + ham(-20, top, -14, "#8d7f78", 8, .4)
            if k == "dd": add = [[q[0], [q[1][0], q[1][1] + top, q[1][2]], *q[2:]] for q in add]
            d["parts"] += add
            for n, c in ((1, cams[0]), (2, cams[1]), ("icon", ic)):
                g.evaluate("([d,c])=>show(d,c,false)", [d, c]); im = Image.open(io.BytesIO(g.screenshot(type="png"))).convert("RGB")
                (im.crop((206, 0, 894, 688)).resize((512, 512), Image.LANCZOS) if n == "icon" else im.resize((880, 550), Image.LANCZOS)).save(f"{out}/{k}-{n}.webp", quality=84)
        b.close()
