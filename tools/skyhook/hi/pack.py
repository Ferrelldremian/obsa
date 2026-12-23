"""Bakes soft shadows into every sculpted model and packs them.
  roblox-games/skyhook/art/models.glb   for Roblox (one mesh per joint, one small colour picture)
  roblox-games/skyhook/src/shared/Hi.lua   sizes and centres
  games/skyhook/models.bin + models.idx.json   for DREX"""
import sys, os, json, math, struct, numpy as np; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); import bpy, build
from mathutils.bvhtree import BVHTree; from mathutils import Vector
ROOT = HERE + "/../../.."; G = {k: g for k, g in build.G.items() if g.k}; rng = np.random.default_rng(3)
U = rng.normal(size=(40, 3)); U /= np.linalg.norm(U, axis=1)[:, None]
GLOW = lambda n: n.endswith(".glow") or n in ("JETGLOW", "WALKER.core", "W.lampglow"); WHITE = lambda n: n in ("W.container", "W.hedge")
def ao(V, N, F, size):
    t = BVHTree.FromPolygons([Vector(v) for v in V], F.tolist()); far = min(size * .3, .8); eps = size * .003 + .002; o = np.empty(len(V))
    for i, (v, n) in enumerate(zip(V, N)):
        d = U + n * 1.02; h = 0; p = Vector(v + n * eps)
        for q in d[::1]:
            r = t.ray_cast(p, Vector(q).normalized(), far)
            if r[0] is not None: h += 1 - r[3] / far * .7
        o[i] = 1 - h / len(d)
    return o
pal = []; D = {}; tot = [0, 0]
for n, g in G.items():
    V, N, C, F = g.join(); key = np.round(np.c_[V, N * 20], 4); names = {c: i for i, c in enumerate(dict.fromkeys(C))}; key = np.c_[key, [names[c] for c in C]]; _, ix, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); V, N, C, F = V[ix], N[ix], C[ix], inv.ravel()[F]
    F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; a = np.ones(len(V)) if GLOW(n) else ao(V, N, F, np.ptp(V, axis=0).max())
    for c in C:
        if c not in pal: pal.append(c)
    D[n] = (V, N, C, F, a); tot[0] += len(V); tot[1] += len(F)
print(len(D), "meshes", tot, "biggest", max((len(d[3]), n) for n, d in D.items()), len(pal), "colours")
# ---- the colour picture: one column a colour, dark at the top row, light at the bottom
from PIL import Image
W = 512; H = 64; nc = len(pal); assert nc <= 128; lin = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float) / 255; img = np.zeros((H, W, 3)); mr = np.zeros((H, W, 3)); METAL = {"#8a8fa6": (.85, .38), "#b9bfd2": (.95, .25), "#e0ab3a": (.9, .3), "#4c4d63": (.6, .45), "#24344e": (.3, .12), "#1b1a2c": (.1, .38), "#7cc3e0": (.2, .1), "#ffd97a": (.6, .1), "#ff6f4f": (.05, .34), "#ffd23f": (.05, .34)}
for i, c in enumerate(pal):
    q = lin(c); m, r = METAL.get(c, (0, .52))
    for y in range(H): t = (y / (H - 1)); k = .34 + .7 * t; s = q * k; s = s * (1 - (1 - t) * .25) + np.array([.10, .05, .2]) * (1 - t) * .3 * q.mean(); img[y, i * 4:i * 4 + 4] = np.clip(s, 0, 1); mr[y, i * 4:i * 4 + 4] = (0, r + (1 - t) * .2, m * t)
os.makedirs(ROOT + "/roblox-games/skyhook/art", exist_ok=True); png = "/tmp/pal.png"; Image.fromarray((img * 255).astype('uint8')).save(png); Image.fromarray((np.clip(mr, 0, 1) * 255).astype('uint8')).save("/tmp/mr.png")
# ---- glb
buf = bytearray(); views, acc, meshes, nodes = [], [], [], []
def put(a, target, ty, ct, mm=False):
    while len(buf) % 4: buf.append(0)
    views.append(dict(buffer=0, byteOffset=len(buf), byteLength=a.nbytes, target=target)); buf.extend(a.tobytes()); d = dict(bufferView=len(views) - 1, componentType=ct, count=len(a.reshape(-1)) if ty == "SCALAR" else len(a), type=ty)
    if mm: d.update(min=a.min(0).tolist(), max=a.max(0).tolist())
    acc.append(d); return len(acc) - 1
lua = ["-- Made by tools/skyhook/hi/pack.py. Don't edit by hand. name = { middle x, y, z, size x, y, z, colour when it glows }", "return {"]
f3 = lambda x: ("%.4f" % x).rstrip("0").rstrip(".") if abs(x) > 5e-5 else "0"
for n, (V, N, C, F, a) in D.items():
    lo, hi = V.min(0), V.max(0); mid = (lo + hi) / 2; ci = np.array([pal.index(c) for c in C]); uv = np.c_[(ci * 4 + 2) / W, np.clip((a * (H - 1) + .5) / H, .01, .99)].astype('f4'); name = n.replace(".", "_")
    m = 2 if GLOW(n) or WHITE(n) else 0; at = dict(POSITION=put((V - mid).astype('f4'), 34962, "VEC3", 5126, True), NORMAL=put((N / np.maximum(1e-9, np.linalg.norm(N, axis=1))[:, None]).astype('f4'), 34962, "VEC3", 5126), TEXCOORD_0=put(uv, 34962, "VEC2", 5126)); meshes.append(dict(name=name, primitives=[dict(attributes=at, indices=put(F.astype('u4').ravel(), 34963, "SCALAR", 5125), material=1 if m else 0)])); nodes.append(dict(name=name, mesh=len(meshes) - 1, translation=[(len(nodes) % 12) * 12., 0, (len(nodes) // 12) * 12.]))
    lua.append('\t["%s"] = { %s%s },' % (n, ", ".join(f3(x) for x in [*mid, *(hi - lo)]), ', "%s"' % C[0][1:] if GLOW(n) else ""))
lua.append("}"); open(ROOT + "/roblox-games/skyhook/src/shared/Hi.lua", "w").write("\n".join(lua) + "\n"); imgs = []
for p in (png, "/tmp/mr.png"):
    while len(buf) % 4: buf.append(0)
    b = open(p, "rb").read(); views.append(dict(buffer=0, byteOffset=len(buf), byteLength=len(b))); buf.extend(b); imgs.append(dict(bufferView=len(views) - 1, mimeType="image/png", name=["palette", "shine"][len(imgs)]))
while len(buf) % 4: buf.append(0)
PBR = "pbr" in sys.argv; mat = dict(name="Paint", pbrMetallicRoughness=dict(baseColorTexture=dict(index=0), metallicFactor=1 if PBR else 0, roughnessFactor=1 if PBR else .5, **(dict(metallicRoughnessTexture=dict(index=1)) if PBR else {})))
j = dict(asset=dict(version="2.0", generator="Skyhook"), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, materials=[mat, dict(name="Plain", pbrMetallicRoughness=dict(metallicFactor=0, roughnessFactor=.6))], textures=[dict(source=0, sampler=0), dict(source=1, sampler=0)], images=imgs, samplers=[dict(magFilter=9729, minFilter=9729, wrapS=33071, wrapT=33071)], buffers=[dict(byteLength=len(buf))], bufferViews=views, accessors=acc)
js = json.dumps(j, separators=(",", ":")).encode(); js += b" " * (-len(js) % 4); out = struct.pack("<III", 0x46546C67, 2, 28 + len(js) + len(buf)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(buf), 0x004E4942) + bytes(buf); open(ROOT + "/roblox-games/skyhook/art/models.glb", "wb").write(out); print("glb", len(out) // 1024, "KB")
# ---- DREX: positions as 16 bit, normals as 8 bit, colours with the shadows in them
B = bytearray(); idx = {}
for n, (V, N, C, F, a) in D.items():
    if n.startswith("W."): pass
    lo, hi = V.min(0), V.max(0); s = np.maximum(hi - lo, 1e-6); q = np.round((V - lo) / s * 65535).astype('<u2'); nn = np.round(N / np.maximum(1e-9, np.linalg.norm(N, axis=1))[:, None] * 127).astype('i1'); col = np.array([img[int(x * (H - 1)), pal.index(c) * 4] for x, c in zip(a, C)]); col = np.round((lin(C[0]) if GLOW(n) else col) * np.ones((len(V), 3)) * 255).astype('u1')
    while len(B) % 4: B.append(0)
    idx[n] = [len(B), len(V), F.size, *[round(float(x), 5) for x in [*lo, *s]]]; B += q.tobytes() + nn.tobytes() + col.tobytes()
    while len(B) % 4: B.append(0)
    B += F.astype('<u2').tobytes()
open(ROOT + "/games/skyhook/models.bin", "wb").write(bytes(B)); json.dump(idx, open(ROOT + "/games/skyhook/models.idx.json", "w"), separators=(",", ":")); import gzip; print("bin", len(B) // 1024, "KB,", len(gzip.compress(bytes(B))) // 1024, "KB zipped")
