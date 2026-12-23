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
doc = "".join([
    item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>' + num("FallenPartsDestroyHeight", -1000)),
    item("Lighting", "Lighting", '<token name="Technology">4</token><bool name="GlobalShadows">true</bool><string name="TimeOfDay">17:20:00</string>' + num("Brightness", 2.6) + num("EnvironmentDiffuseScale", .75) + num("EnvironmentSpecularScale", .6) + num("ShadowSoftness", .15) + color("Ambient", "8a7aa8") + color("OutdoorAmbient", "a08ab8"),
         item("Atmosphere", "Atmosphere", num("Density", .3) + num("Offset", .1) + num("Haze", 2) + num("Glare", .3) + color("Color", "ff9d8a") + color("Decay", "6a3f98"))
         + item("ColorCorrectionEffect", "Colour", num("Saturation", .06) + num("Contrast", .05)) + item("BloomEffect", "Bloom", num("Intensity", .22) + num("Size", 18) + num("Threshold", 2)) + item("SunRaysEffect", "Rays", num("Intensity", .1) + num("Spread", .8))),
    item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", scripts("src/shared")) + item("Folder", "Art", "", meshes())),
    item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", scripts("src/server"))),
    item("StarterPlayer", "StarterPlayer", "", item("StarterPlayerScripts", "StarterPlayerScripts", "", scripts("src/client")
        # empty stand-ins: there is no walking character here, and Roblox's own controls would hold on to the mouse
        + item("LocalScript", "PlayerScriptsLoader", '<ProtectedString name="Source">-- not used</ProtectedString>') + item("ModuleScript", "PlayerModule", '<ProtectedString name="Source">return {}</ProtectedString>'))),
])
out = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + "</roblox>"
(ROOT / "Skyhook.rbxlx").write_text(out); print("wrote", len(out), "bytes")
