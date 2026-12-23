"""Build CatsVsDogs.rbxlx (a Roblox place file) from src/. Usage: python3 roblox-games/cats-vs-dogs/tools/build.py"""
import pathlib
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
doc = "".join([
    item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>' + num("FallenPartsDestroyHeight", -1000)),
    item("Lighting", "Lighting", '<token name="Technology">3</token><bool name="GlobalShadows">true</bool><string name="TimeOfDay">14:30:00</string>' + num("Brightness", 2.6) + num("EnvironmentDiffuseScale", .7) + num("EnvironmentSpecularScale", .8) + num("ShadowSoftness", .25) + color("Ambient", "9a94ac") + color("OutdoorAmbient", "b4c4d8"),
         item("Atmosphere", "Atmosphere", num("Density", .24) + num("Offset", .2) + num("Haze", 1.1) + num("Glare", .2) + color("Color", "c8e6ff") + color("Decay", "7a8fd0"))
         + item("ColorCorrectionEffect", "Colour", num("Saturation", .16) + num("Contrast", .1)) + item("BloomEffect", "Bloom", num("Intensity", .55) + num("Size", 26) + num("Threshold", 1.35)) + item("SunRaysEffect", "Rays", num("Intensity", .09) + num("Spread", .8))),
    item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", scripts("src/shared"))),
    item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", scripts("src/server"))),
    item("Players", "Players", num("RespawnTime", 1)),
    item("StarterPlayer", "StarterPlayer", num("CameraMaxZoomDistance", 40), item("StarterPlayerScripts", "StarterPlayerScripts", "", scripts("src/client"))),
])
out = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + "</roblox>"
(ROOT / "CatsVsDogs.rbxlx").write_text(out); print("wrote", len(out), "bytes")
