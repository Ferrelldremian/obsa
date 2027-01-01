"""Builds Blackpine.rbxlx from the scripts in this folder. Usage: python3 roblox-games/blackpine/tools/build.py"""
import pathlib
from xml.sax.saxutils import escape
R = pathlib.Path(__file__).resolve().parent.parent
ref = 0
def item(cls, name, props="", kids=""):
    global ref; ref += 1
    return f'<Item class="{cls}" referent="RBX{ref:08X}"><Properties><string name="Name">{escape(name)}</string>{props}</Properties>{kids}</Item>'
src = lambda p: '<ProtectedString name="Source"><![CDATA[' + (R / p).read_text().replace("]]>", "]]]]><![CDATA[>") + "]]></ProtectedString>"
num = lambda n, v: f'<float name="{n}">{v}</float>'
color = lambda n, h: f'<Color3 name="{n}">' + "".join(f"<{c}>{int(h[i:i+2],16)/255:.4f}</{c}>" for c, i in (("R", 0), ("G", 2), ("B", 4))) + "</Color3>"
mod = lambda n, p: item("ModuleScript", n, src(p))
doc = "".join([
    item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>' + num("FallenPartsDestroyHeight", -400), item("Terrain", "Terrain", '<bool name="Decoration">true</bool><float name="GrassLength">0.75</float>')),
    item("Lighting", "Lighting", '<token name="Technology">4</token><bool name="GlobalShadows">true</bool><string name="TimeOfDay">15:30:00</string>' + num("Brightness", 2.7) + num("EnvironmentDiffuseScale", 1) + num("EnvironmentSpecularScale", 1) + num("ShadowSoftness", .18) + color("Ambient", "565b64") + color("OutdoorAmbient", "9aa2ad"),
         item("Atmosphere", "Atmosphere", num("Density", .31) + num("Offset", .1) + num("Haze", 1.5) + num("Glare", .25) + color("Color", "c8d4e0") + color("Decay", "8a9ab4"))
         + item("ColorCorrectionEffect", "Colour", num("Saturation", -.04) + num("Contrast", .12)) + item("BloomEffect", "Bloom", num("Intensity", .35) + num("Size", 22) + num("Threshold", 1.6)) + item("SunRaysEffect", "Rays", num("Intensity", .07) + num("Spread", .7))),
    item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", mod("Data", "shared/Data.lua") + mod("Make", "shared/Make.lua") + mod("Guns", "shared/Guns.lua") + mod("Cars", "shared/Cars.lua") + mod("Draw", "client/Draw.lua") + mod("Noise", "client/Noise.lua") + mod("Hud", "client/Hud.lua") + mod("More", "client/More.lua") + mod("Life", "client/Life.lua") + mod("Eyes", "client/Eyes.lua"))),
    item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", mod("World", "server/World.lua") + mod("Save", "server/Save.lua") + mod("Heists", "server/Heists.lua") + item("Script", "Main", src("server/Main.server.lua")))),
    item("Players", "Players", '<bool name="CharacterAutoLoads">false</bool>' + num("RespawnTime", 3)),
    item("StarterPlayer", "StarterPlayer", num("CameraMaxZoomDistance", 60), item("StarterPlayerScripts", "StarterPlayerScripts", "", item("LocalScript", "Client", src("client/Client.client.lua")))),
])
out = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + "</roblox>"
(R / "Blackpine.rbxlx").write_text(out); print("Blackpine.rbxlx", len(out), "bytes")
