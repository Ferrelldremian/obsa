"""Bakes the light of the flying bank into its corners (Blender's Cycles) and packs it all for DREX: games/skyhook/bank.bin.gz and bank.json.   python3 bake.py [samples]"""
import bpy, sys, os, json, gzip, math, time, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import bank; G = bank.G; SPP = int(sys.argv[1]) if len(sys.argv) > 1 else 160; OUT = H + "/../../../games/skyhook/"
# name: picture layer, size of one picture in metres, colour, roughness, metal, bumps, glow.   Layers: see tex.py
MATS = dict(hull=(1, 4, "#e9e7e2", .34, .15, 1, 0), red=(1, 4, "#a8281c", .32, .15, 1, 0), grey=(2, 1.2, "#8b9097", .42, .75, .8, 0), seam=(0, 1, "#5d6168", .6, .3, .3, 0), steel=(2, .8, "#c9ccd1", .26, 1, .5, 0), dark=(0, 1, "#15161a", .5, .2, .4, 0), glass=(0, 2, "#0a1018", .06, .3, 0, 0), yellow=(0, 1, "#e0a01c", .42, .1, .5, 0), stripe=(13, .8, "#ffffff", .5, .1, .4, 0), grip=(12, .5, "#3a3d44", .8, .3, 1, 0),
  wall=(9, 1.2, "#e6ddcf", .5, 0, .5, 0), trim=(0, 1, "#f2ece1", .38, 0, .2, 0), liner=(9, 1.2, "#efe8dc", .4, 0, .4, 0), ceiling=(8, 1.1, "#ece6dc", .62, 0, .8, 0), wood=(7, 1.1, "#8a5a34", .3, 0, .4, 0), carpet=(3, 1.1, "#ffffff", .95, 0, 1, 0), runner=(4, 1.0, "#ffffff", .95, 0, 1, 0), plate=(12, .5, "#6a6f78", .5, .8, .9, 0), leather=(5, .5, "#1f2f4a", .46, 0, 1, 0), linen=(6, .25, "#f1ede4", .9, 0, .8, 0), redcloth=(6, .25, "#a5262a", .85, 0, .8, 0), shell=(0, 1, "#d8d2c6", .32, 0, .2, 0), galley=(15, .7, "#c9cdd2", .34, .6, .6, 0), vault=(10, 1.5, "#767d8a", .4, .85, 1, 0), gold=(14, .4, "#ffbe45", .24, 1, .7, 0),
  burnt=(11, .8, "#4a3d36", .8, .55, 1.4, 0), burntliner=(11, .8, "#8d7d6c", .9, .05, 1.2, 0), lightpanel=(0, 1, "#fff3dc", 1, 0, 0, 3.2), striplight=(0, 1, "#ffdcae", 1, 0, 0, 2.6), bulb=(0, 1, "#fff0d0", 1, 0, 0, 5), path=(0, 1, "#57ffb0", 1, 0, 0, 2.4), pane=(0, 1, "#ffffff", 1, 0, 0, 1), exit=(0, 1, "#12b36a", 1, 0, 0, 1.6), sign=(0, 1, "#ff9a3c", 1, 0, 0, 1.4), screen=(0, 1, "#3f86c8", 1, 0, 0, 1.1), vaultsign=(0, 1, "#ffb02a", 1, 0, 0, 1.4), keypad=(0, 1, "#62e0a0", 1, 0, 0, 1.2), lampred=(0, 1, "#ff3a22", 1, 0, 0, 6), lampredbox=(0, 1, "#ff3a22", 1, 0, 0, 4), lampgreen=(0, 1, "#35ff7a", 1, 0, 0, 6), lampamber=(0, 1, "#ffa52e", 1, 0, 0, 6), jetglow=(0, 1, "#ff9a46", 1, 0, 0, 6),
  peach=(1, 4, "#f1e2c6", .34, .1, .8, 0), teal=(1, 4, "#1e7a74", .36, .1, .8, 0), prop=(0, 1, "#9aa0a8", 1, 0, 0, 0), navy=(1, 3, "#3d4b5c", .36, .5, .9, 0), gunmetal=(2, .12, "#2a2c31", .36, .85, .35, 0), polymer=(0, .12, "#1b1c20", .62, .05, .8, 0), rubber=(0, .1, "#101114", .9, 0, .8, 0), lens=(0, 1, "#5a1210", .05, .2, 0, .25), lamptip=(0, 1, "#fff6e0", .1, 0, 0, 1.5), glove=(6, .05, "#1e1f24", .78, 0, 1, 0), jacket=(6, .07, "#8f1d1d", .86, 0, 1, 0))
NAMES = list(MATS); hexc = lambda h: [((int(h[i:i + 2], 16) / 255) / 12.92 if int(h[i:i + 2], 16) < 11 else ((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4) for i in (1, 3, 5)]
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = SPP; sc.cycles.max_bounces = 5; sc.cycles.diffuse_bounces = 5; sc.cycles.use_denoising = False; sc.cycles.sample_clamp_indirect = 6
bm = {}
for n, q in MATS.items():
    m = bpy.data.materials.new(n); m.use_nodes = True; N = m.node_tree; N.nodes.clear(); o = N.nodes.new("ShaderNodeOutputMaterial"); c = hexc(q[2]); c = [min(.85, x) for x in c]
    if n == "stripe": c = [.35, .26, .05]
    if n == "carpet": c = [.035, .045, .08]
    if n == "runner": c = [.2, .03, .035]
    if q[6] > 0 and n not in ("lens",):
        e = N.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*(c if n != "pane" else (.72, .85, 1)), 1); e.inputs[1].default_value = dict(lightpanel=34, striplight=17, pane=10, path=3, bulb=40).get(n, 1.5)
    else: e = N.nodes.new("ShaderNodeBsdfDiffuse"); e.inputs[0].default_value = (*c, 1)
    N.links.new(e.outputs[0], o.inputs[0]); bm[n] = m
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; N = w.node_tree; bg = N.nodes["Background"]; tc = N.nodes.new("ShaderNodeTexCoord"); sp = N.nodes.new("ShaderNodeSeparateXYZ"); cr = N.nodes.new("ShaderNodeValToRGB"); mp = N.nodes.new("ShaderNodeMapRange"); mp.inputs[1].default_value = -1; N.links.new(tc.outputs["Generated"], sp.inputs[0]); N.links.new(sp.outputs[2], mp.inputs[0]); N.links.new(mp.outputs[0], cr.inputs[0]); N.links.new(cr.outputs[0], bg.inputs[0])
r = cr.color_ramp; r.elements[0].color = (.62, .55, .55, 1); r.elements[1].color = (.28, .5, .95, 1); [setattr(r.elements.new(p), "color", c) for p, c in ((.47, (.78, .66, .6, 1)), (.53, (1, .84, .66, 1)), (.68, (.6, .74, 1, 1)))]; bg.inputs[1].default_value = 1
OB = {}
def obj(n, z=0, name=None):
    v, nn, c, f = G[n].join(); me = bpy.data.meshes.new(name or n); me.from_pydata([(a, -b_, h) for a, h, b_ in v], [], f.tolist()); ids = {m: i for i, m in enumerate(NAMES)}; [me.materials.append(bm[m]) for m in NAMES]; me.polygons.foreach_set("material_index", np.array([ids[c[a]] for a in f[:, 0]], np.int32)); me.polygons.foreach_set("use_smooth", np.ones(len(f), bool)); nb = np.c_[nn[:, 0], -nn[:, 2], nn[:, 1]]; nb = nb / np.maximum(1e-9, np.linalg.norm(nb, axis=1))[:, None]; me.normals_split_custom_set_from_vertices(nb.tolist()); me.update()
    o = bpy.data.objects.new(name or n, me); o.location = (0, -z, 0); sc.collection.objects.link(o); OB[name or n] = o; return o
def bake(names):
    res = {}
    for n in names:
        o = OB[n]; me = o.data; a = me.color_attributes.new("L", "FLOAT_COLOR", "POINT"); me.color_attributes.active_color = a; bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o; t = time.time()
        bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, target="VERTEX_COLORS"); q = np.zeros(len(me.vertices) * 4, np.float32); a.data.foreach_get("color", q); me.color_attributes.remove(a); q = q.reshape(-1, 4)[:, :3]; res[n] = clean(n, q); print("baked", n, len(q), round(time.time() - t), "s, middle", np.round(np.median(res[n], 0), 2), flush=True)
    return res
def clean(n, q):   # corners that sit inside something else come out black: take the light of their neighbours, and smooth the grain a little
    v, nn, c, f = G[n.split("@")[0]].join(); E = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); E = np.concatenate([E, E[:, ::-1]]); q = np.nan_to_num(q)
    for it in range(4):
        s = np.zeros_like(q); k = np.zeros(len(q)); np.add.at(s, E[:, 0], q[E[:, 1]]); np.add.at(k, E[:, 0], 1); m = s / np.maximum(1, k)[:, None]; L = q.sum(1); M = m.sum(1)
        if it < 3: bad = L < M * .35; q[bad] = m[bad]
        else: q = q * .6 + m * .4
    return q
t0 = time.time(); hide = lambda on, *l: [setattr(OB[n], "hide_render", on) for n in l]
for n in ("main", "side", "lid", "vd", "hole", "torn"): obj(n)
REF = min(bank.SL, key=lambda z: abs(z + 27.5))
for i, z in enumerate(bank.SL):
    for n in ("rowL", "rowR"):
        if z == REF: obj(n, z)
        else: o = bpy.data.objects.new(f"{n}{i}", bpy.data.meshes[n] if n in bpy.data.meshes else None); OB[f"{n}{i}"] = o; o["todo"] = z
for k, o in list(OB.items()):   # the other rows share the same mesh
    if "todo" in o: o2 = bpy.data.objects.new(k, OB[k[:4]].data); o2.location = (0, -o["todo"], 0); sc.collection.objects.link(o2); OB[k] = o2
hide(True, "hole", "torn"); A = bake(["main", "side", "lid", "vd", "rowL", "rowR"])
hide(True, "lid", "side", "vd"); hide(False, "hole", "torn"); [setattr(OB[f"rowL{i}"], "hide_render", True) for i, z in enumerate(bank.SL) if T and f"rowL{i}" in OB and bank.T0 - .6 < z < bank.T1 + .6] if (T := 1) else 0
# the open bank lets sunlight in: a warm sun, only for this second picture
su = bpy.data.lights.new("sun", "SUN"); su.energy = 1.2; su.color = (1, .86, .68); so = bpy.data.objects.new("sun", su); so.rotation_euler = (math.radians(38), math.radians(-34), 0); sc.collection.objects.link(so)
B2 = bake(["main", "hole", "torn"]); so.hide_render = True
for o in OB.values(): o.hide_render = True
for n in ("sp", "jet", "gun", "grap", "claw"): obj(n); A.update(bake([n])); OB[n].hide_render = True
A["hole"], A["torn"] = B2["hole"], B2["torn"]
enc = lambda q: (np.clip(np.sqrt(np.maximum(0, q) / 4), 0, 1) * 255 + .5).astype(np.uint8)
idx, blob = dict(mats=[[n, *q] for n, q in MATS.items()], rows=bank.SL, groups={}), bytearray()
def put(a):
    while len(blob) % 4: blob.append(0)
    o = len(blob); blob.extend(a.tobytes()); return o
for n in G:
    v, nn, c, f = G[n].join(); lo, hi = v.min(0), v.max(0); q = np.round((v - lo) / np.maximum(1e-9, hi - lo) * 65535).astype(np.uint16); ids = np.array([NAMES.index(x) for x in c], np.uint8); f = np.array(f, np.uint32)
    f = f[np.argsort(f.min(1), kind="stable")]; e = dict(nv=len(v), ni=f.size, lo=[round(float(x), 5) for x in lo], s=[round(float(x), 5) for x in hi - lo], p=put(q), n=put(np.c_[np.round(nn * 127), ids].astype(np.int8)), a=put(enc(A[n])), i=put(f))
    if n == "main": e["b"] = put(enc(B2[n]))
    idx["groups"][n] = e
g = gzip.compress(bytes(blob), 9); open(OUT + "bank.bin.gz", "wb").write(g); json.dump(idx, open(OUT + "bank.json", "w"), separators=(",", ":")); np.savez_compressed("/tmp/bank_bake.npz", **{k: v for k, v in A.items()}, main2=B2["main"]); print("packed", len(blob) // 1024, "KB,", len(g) // 1024, "KB zipped,", round(time.time() - t0), "s")
