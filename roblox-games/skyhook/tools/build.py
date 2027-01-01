"""Build Skyhook.rbxlx (a Roblox place file) from src/. Usage: python3 roblox-games/skyhook/tools/build.py"""
import json, pathlib
from xml.sax.saxutils import escape
ROOT = pathlib.Path(__file__).resolve().parent.parent; ref = 0
def item(cls, name, props="", children=""):
    global ref; ref += 1
    return f'<Item class="{cls}" referent="RBX{ref:08X}"><Properties><string name="Name">{escape(name)}</string>{props}</Properties>{children}</Item>'
src = lambda p: '<ProtectedString name="Source"><![CDATA[' + p.read_text().replace("]]>", "]]]]><![CDATA[>") + "]]></ProtectedString>"
num = lambda n, v: f'<float name="{n}">{v}</float>'
color = lambda n, h: f'<Color3 name="{n}">' + "".join(f"<{c}>{int(h[i:i+2],16)/255:.4f}</{c}>" for c, i in (("R", 0), ("G", 2), ("B", 4))) + "</Color3>"
def scripts(folder):
    out = []
    for p in sorted((ROOT / folder).glob("*.lua")):
        cls, n = ("Script", p.name[:-11]) if p.name.endswith(".server.lua") else ("LocalScript", p.name[:-11]) if p.name.endswith(".client.lua") else ("ModuleScript", p.name[:-4])
        out.append(item(cls, n, src(p)))
    return "".join(out)
# the sculpted models: ids on the owner's Roblox account, from art/models.glb (made by tools/skyhook/hi/pack.py, brought in with Studio's importer)
ART = json.loads((ROOT / "art/ids.json").read_text()); link = lambda n, i: f'<Content name="{n}"><uri>rbxassetid://{i}</uri></Content>'
def meshes():
    out = []
    for n, (i, x, y, z, paint) in ART["meshes"].items():
        v = lambda k: f'<Vector3 name="{k}"><X>{x}</X><Y>{y}</Y><Z>{z}</Z></Vector3>'
        out.append(item("MeshPart", n, v("InitialSize") + v("size") + link("MeshContent", i) + '<bool name="Anchored">true</bool><bool name="CanCollide">false</bool><token name="Material">272</token><token name="RenderFidelity">0</token><Color3uint8 name="Color3uint8">4294967295</Color3uint8>', item("SurfaceAppearance", "Paint", "".join(link(k, q) for k, q in ART["paint"].items())) if paint else ""))
    return "".join(out)
# the flying bank: meshes, surfaces and clouds (ids put in by tools/skyhook/bank/roblox.py)
BK = json.loads((ROOT / "art/bank.json").read_text()) if (ROOT / "art/bank.json").exists() else {"meshes": [], "textures": [], "rows": []}; tid = {q["n"]: q["id"] for q in BK["textures"]}
def attrs(d):
    import base64, struct
    b = struct.pack("<I", len(d))
    for k, v in d.items(): b += struct.pack("<I", len(k)) + k.encode() + b"\x02" + struct.pack("<I", len(v.encode())) + v.encode()
    return f'<BinaryString name="AttributesSerialize">{base64.b64encode(b).decode()}</BinaryString>'
def bank():
    if not BK["meshes"] or not all(q["id"] for q in BK["meshes"]): return ""
    out = []
    for q in BK["meshes"]:
        v = lambda k: f'<Vector3 name="{k}"><X>{q["s"][0]}</X><Y>{q["s"][1]}</Y><Z>{q["s"][2]}</Z></Vector3>'
        cf = f'<CoordinateFrame name="CFrame"><X>{q["p"][0]}</X><Y>{q["p"][1]}</Y><Z>{q["p"][2]}</Z><R00>1</R00><R01>0</R01><R02>0</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22></CoordinateFrame>'
        out.append(item("MeshPart", q["n"], v("InitialSize") + v("size") + cf + link("MeshContent", q["id"]) + attrs(dict(g=q["g"], k=q["k"])) + '<bool name="Anchored">true</bool><bool name="CanCollide">false</bool><token name="Material">272</token><token name="RenderFidelity">1</token><token name="CollisionFidelity">2</token><bool name="DoubleSided">true</bool><Color3uint8 name="Color3uint8">4294967295</Color3uint8>'))
    return item("Folder", "Bank", attrs(dict(rows=",".join(str(round(z, 3)) for z in BK["rows"]), cloud=",".join(tid[f"cloud{i}_a"] for i in range(3)))), "".join(out))
SHINE = dict(Hull=(102, 64), Steel=(64, 255), Vault=(102, 102), Gold=(64, 150), Carpet=(255, 0), Runner=(255, 0), Leather=(102, 0), Wood=(64, 0), Grip=(150, 64), Stripe=(102, 0), Burnt=(255, 0))   # how rough, how much like metal
def surfaces():
    if not tid or not all(tid.values()): return ""
    st = {q["k"]: q["st"] for q in BK["textures"] if q["n"].endswith("_c")}; return "".join(item("MaterialVariant", "Bank" + k, f'<token name="BaseMaterial">1088</token><token name="MaterialPattern">0</token><float name="StudsPerTile">{st[k]}</float>' + "".join(link(m, i) for m, i in (("ColorMapContent", tid[k + "_c"]), ("NormalMapContent", tid[k + "_n"]), ("RoughnessMapContent", tid[f"flat{r}_a"])) + ((("MetalnessMapContent", tid[f"flat{m}_a"]),) if m else ()))) for k, (r, m) in SHINE.items())
doc = "".join([
    item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>' + num("FallenPartsDestroyHeight", -1000)),
    item("Lighting", "Lighting", '<token name="Technology">4</token><bool name="GlobalShadows">true</bool><string name="TimeOfDay">17:20:00</string>' + num("Brightness", 2.6) + num("EnvironmentDiffuseScale", .75) + num("EnvironmentSpecularScale", .6) + num("ShadowSoftness", .15) + color("Ambient", "8a7aa8") + color("OutdoorAmbient", "a08ab8"),
         item("Atmosphere", "Atmosphere", num("Density", .3) + num("Offset", .1) + num("Haze", 2) + num("Glare", .3) + color("Color", "ff9d8a") + color("Decay", "6a3f98"))
         + item("ColorCorrectionEffect", "Colour", num("Saturation", .06) + num("Contrast", .05)) + item("BloomEffect", "Bloom", num("Intensity", .22) + num("Size", 18) + num("Threshold", 2)) + item("SunRaysEffect", "Rays", num("Intensity", .1) + num("Spread", .8))),
    item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", scripts("src/shared")) + item("Folder", "Art", "", meshes()) + bank()), item("MaterialService", "MaterialService", "", surfaces()),
    item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", scripts("src/server"))),
    item("StarterPlayer", "StarterPlayer", "", item("StarterPlayerScripts", "StarterPlayerScripts", "", scripts("src/client")
        # empty stand-ins: there is no walking character here, and Roblox's own controls would hold on to the mouse
        + item("LocalScript", "PlayerScriptsLoader", '<ProtectedString name="Source">-- not used</ProtectedString>') + item("ModuleScript", "PlayerModule", '<ProtectedString name="Source">return {}</ProtectedString>'))),
])
out = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + "</roblox>"
(ROOT / "Skyhook.rbxlx").write_text(out); print("wrote", len(out), "bytes")
