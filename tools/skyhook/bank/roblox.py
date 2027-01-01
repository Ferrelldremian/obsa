"""The flying bank for Roblox: a lighter copy of the models, with colour and baked light in the corners, cut into meshes Roblox accepts.
python3 roblox.py           makes upload.rbxlx (open it in Studio and run upload.luau there) and roblox-games/skyhook/art/bank.json (ids still empty)
python3 roblox.py ids FILE  puts the ids that upload.luau printed into bank.json"""
import bpy, sys, os, json, base64, math, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, H + "/../hi"]; ART = H + "/../../../roblox-games/skyhook/art/bank.json"; S = 3.0
if len(sys.argv) > 2 and sys.argv[1] == "ids":
    j = json.load(open(ART)); d = dict(l.split("=", 1) for l in open(sys.argv[2]).read().split() if "=" in l); n = 0
    for q in j["meshes"]: q["id"] = d.get(q["n"], q.get("id", "")); n += bool(q["id"])
    for q in j["textures"]: q["id"] = d.get(q["n"], q.get("id", ""))
    json.dump(j, open(ART, "w"), indent=0); print(n, "of", len(j["meshes"]), "have ids"); sys.exit()
import lib; r0, l0, b0, t0_ = lib.rbox, lib.lathe, lib.ball, lib.tube
full = __import__("bank").G; from scipy.spatial import cKDTree; Z = np.load("/tmp/bank_bake.npz"); FULL = {k: (*g.join()[:2], Z[k]) for k, g in full.items()}; del sys.modules["bank"]
def box12(w, h, d):   # a plain box for the small things
    V, N, F = [], [], []
    for ax in range(3):
        for sg in (-1, 1): a, b = (ax + 1) % 3, (ax + 2) % 3; q = np.zeros((4, 3)); q[:, ax] = sg; q[:, a] = (-1, 1, 1, -1); q[:, b] = (-1, -1, 1, 1); n = np.zeros((4, 3)); n[:, ax] = sg; F.append(np.array([[0, 1, 2], [0, 2, 3]]) + len(V) * 4); V.append(q * [w / 2, h / 2, d / 2]); N.append(n)
    v, n, f = np.concatenate(V), np.concatenate(N), np.concatenate(F); return v, n, lib.fix(v, n, f)
lib.rbox = lambda w, h, d, r=None, seg=None: box12(w, h, d) if sorted((w, h, d))[1] < .13 or min(w, h, d) < .035 or seg == 1 else r0(w, h, d, r, 1); lib.lathe = lambda p, seg=24, sharp=35: l0(p, max(8, int(seg * .55)), sharp); lib.tube = lambda p, r, seg=10, m=4: t0_(p, r, min(seg, 5), 2); lib.ball = lambda w, h, d, seg=None: b0(w, h, d, 6)
import importlib.util as iu; src = open(H + '/bank.py').read().replace('m = 40; T', 'm = 20; T').replace('range(28)])), "glass"', 'range(28)])), "glass"'); bank = iu.module_from_spec(iu.spec_from_loader('bank', None)); bank.__file__ = H + '/bank.py'; exec(compile(src, H + '/bank.py', 'exec'), bank.__dict__); G = bank.G
exec(open(H + "/bake.py").read().split("NAMES = list(MATS)")[0].split("# name: picture layer")[1].split("\n", 1)[1])
lin = lambda h: np.array([((int(h[i:i + 2], 16) / 255) / 12.92 if int(h[i:i + 2], 16) < 11 else ((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4) for i in (1, 3, 5)]); srgb = lambda c: np.where(c < .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)
LOOK = {}   # which Roblox surface each material becomes
for k, l in dict(Plastic="wall trim liner ceiling shell galley seam dark linen sign rubber polymer prop keypad vaultsign", Hull="hull red peach teal navy", Steel="grey steel gunmetal", Vault="vault", Gold="gold", Carpet="carpet", Runner="runner", Leather="leather redcloth glove jacket", Wood="wood", Grip="grip plate", Stripe="stripe yellow", Burnt="burnt burntliner", Glow="lightpanel striplight bulb path pane exit screen lampred lampredbox lampgreen lampamber jetglow lamptip lens", Glass="glass").items():
    for m in l.split(): LOOK[m] = k
TINT = dict(carpet="#ffffff", runner="#ffffff", stripe="#ffffff", lightpanel="#fff2dc", striplight="#ffdcae", bulb="#fff0d0", pane="#dcecff", screen="#4a9be0")
out, data = [], []
for g, k in G.items():
    v, n, c, f = k.join(); fv, fn, fl = FULL[g]; d, i = cKDTree(np.c_[fv, fn * .12]).query(np.c_[v, n * .12], k=3); w = 1 / (d + 1e-3); L = (fl[i] * w[..., None]).sum(1) / w.sum(1)[:, None]
    lum = L @ [.3, .55, .15]; inside = (np.abs(v[:, 0]) < 4.6) & (v[:, 1] < -.7) & (v[:, 1] > -4.95) & (v[:, 2] > -78.5) & (v[:, 2] < 16.5) if g not in ("sp", "jet", "gun", "grap", "claw", "rowL", "rowR") else np.zeros(len(v), bool)
    if g.startswith("row"): inside[:] = True
    lum = lum * np.where(inside & (v[:, 2] < -60), 2.5, 1.0) if g in ('main', 'vd') else lum   # the vault has more light, like in the DREX version
    ref = np.where(inside, .75, .8); E = np.clip((lum / ref), 0.02, 1.25) ** np.where(inside, .8, .6); tint = L / np.maximum(lum, 1e-3)[:, None]; tint = 1 + (tint - 1) * np.where(inside, .7, .15)[:, None]
    names = sorted(set(c)); base = np.zeros((len(v), 3))
    for m in names: base[c == m] = lin(TINT.get(m, MATS[m][2]))
    glow = np.array([LOOK[m] == "Glow" for m in c]); col = np.where(glow[:, None], base, base * E[:, None] * tint); col = np.clip(srgb(np.clip(col, 0, 1)), 0, 1); look = np.array([LOOK[m] for m in c])
    v = v * S
    for lk in sorted(set(look)):
        F_ = f[look[f[:, 0]] == lk]
        if not len(F_): continue
        ce = v[F_].mean(1); order = np.argsort(ce[:, 2], kind="stable"); F_ = F_[order]; parts = max(1, math.ceil(len(F_) / 17000))
        for p, q in enumerate(np.array_split(F_, parts)):
            u, inv = np.unique(q, return_inverse=True)
            while len(u) > 58000: raise SystemExit("too many corners")
            P, lo, hi = v[u], v[u].min(0), v[u].max(0); mid = (lo + hi) / 2; sz = np.maximum(hi - lo, .05); name = f"{g}_{lk}_{p}"
            b = np.array([len(u), len(q)], np.uint32).tobytes() + (P - mid).astype(np.float32).tobytes() + np.round(n[u] * 127).astype(np.int8).tobytes() + (col[u] * 255 + .5).astype(np.uint8).tobytes(); b += b"\0" * (-len(b) % 4) + inv.reshape(-1, 3).astype(np.uint32).tobytes()
            data.append((name, b)); out.append(dict(n=name, g=g, k=lk, p=[round(float(x), 4) for x in mid], s=[round(float(x), 4) for x in sz], t=len(q)))
from PIL import Image
im = [np.array(Image.open(H + f"/../../../games/skyhook/bank_{x}.webp").convert("RGB")) for x in "cn"]; TX = dict(Hull=(1, 12), Steel=(2, 4), Vault=(10, 5), Carpet=(3, 3.3), Runner=(4, 3), Leather=(5, 1.5), Wood=(7, 3.3), Grip=(12, 1.5), Stripe=(13, 2.4), Burnt=(11, 2.4), Gold=(14, 1.2)); tex = []; os.makedirs("/mnt/user-data/outputs/roblox/banktex", exist_ok=True)
for k, (l, st) in TX.items():
    a, b = im[0][l * 512:(l + 1) * 512], im[1][l * 512:(l + 1) * 512].astype(float) / 255; nx, ny = (b[..., 0] - .5) * 1.6, (b[..., 1] - .5) * 1.6; nz = np.sqrt(np.maximum(.05, 1 - nx * nx - ny * ny)); Image.fromarray(a).save(f"/mnt/user-data/outputs/roblox/banktex/{k}_c.png"); Image.fromarray(((np.dstack([nx, ny, nz]) * .5 + .5) * 255).astype(np.uint8)).save(f"/mnt/user-data/outputs/roblox/banktex/{k}_n.png")
    tex += [dict(n=k + "_c", k=k, st=st), dict(n=k + "_n", k=k, st=st)]
tex += [dict(n=n, k="", st=0) for n in ["cloud0_a", "cloud1_a", "cloud2_a", "flat64_a", "flat102_a", "flat150_a", "flat255_a"]]
old = json.load(open(ART)) if os.path.exists(ART) else {}; ids = {q["n"]: q.get("id", "") for q in old.get("meshes", []) + old.get("textures", [])}
for q in tex: q["id"] = ids.get(q["n"], "")
json.dump(dict(meshes=[dict(q, id=ids.get(q["n"], "") if "keep" in sys.argv else "") for q in out], textures=tex, rows=[z * S for z in bank.SL]), open(ART, "w"), indent=0)
for q in [q for q in tex if q["k"]]:   # pictures: 200 colours + one number a pixel, or the plain pixels for the bumps
    a = Image.open(f"/mnt/user-data/outputs/roblox/banktex/{q['n']}.png").convert("RGB")
    if q["n"].endswith("_c"): a = a.quantize(256); pal = np.array(a.getpalette()[:768] + [0] * 768, np.uint8)[:768]; data.append((q["n"], b"P" + pal.tobytes() + np.array(a).astype(np.uint8).tobytes()))
    else: data.append((q["n"], b"N" + np.array(a)[..., :2].tobytes()))
it = "".join(f'<Item class="StringValue" referent="U{i}"><Properties><string name="Name">{n}</string><string name="Value">{base64.b64encode(b).decode()}</string></Properties></Item>' for i, (n, b) in enumerate(data))
open("/mnt/user-data/outputs/roblox/BankUp.rbxmx", "w").write('<roblox version="4"><Item class="Folder" referent="FF"><Properties><string name="Name">Up</string></Properties>' + it + "</Item></roblox>")
print(len(out), "meshes,", sum(q["t"] for q in out), "triangles,", round(sum(len(b) for _, b in data) / 1e6, 1), "MB"); [print(g, sum(q["t"] for q in out if q["g"] == g), [q["k"] for q in out if q["g"] == g]) for g in G]
