"""Build TorchesOut.rbxlx (a Roblox place file) from src/. Usage: python3 roblox-games/torches-out/tools/build.py"""
import pathlib
from xml.sax.saxutils import escape
ROOT = pathlib.Path(__file__).resolve().parent.parent; ref = 0
def item(cls, name, props="", children=""):
    global ref; ref += 1
    return f'<Item class="{cls}" referent="RBX{ref:08X}"><Properties><string name="Name">{escape(name)}</string>{props}</Properties>{children}</Item>'
raw = lambda s: '<ProtectedString name="Source"><![CDATA[' + s.replace("]]>", "]]]]><![CDATA[>") + "]]></ProtectedString>"
src = lambda p: '<ProtectedString name="Source"><![CDATA[' + p.read_text().replace("]]>", "]]]]><![CDATA[>") + "]]></ProtectedString>"
num = lambda n, v: f'<float name="{n}">{v}</float>'
color = lambda n, h: f'<Color3 name="{n}">' + "".join(f"<{c}>{int(h[i:i+2],16)/255:.4f}</{c}>" for c, i in (("R", 0), ("G", 2), ("B", 4))) + "</Color3>"
def scripts(folder):
    out = []
    for p in sorted((ROOT / folder).glob("*.lua")):
        cls, n = ("Script", p.name[:-11]) if p.name.endswith(".server.lua") else ("LocalScript", p.name[:-11]) if p.name.endswith(".client.lua") else ("ModuleScript", p.name[:-4])
        out.append(item(cls, n, src(p)))
    return "".join(out)
# levels, quests, trails and pets: the same extras as in the other games
X = ROOT.parent / "extras"
XS = '{ loaded = "TOLoaded", hide = "THide", attrs = { TRounds = { up = "Rounds" }, TRunes = { up = "Runes" }, TSaves = { up = "Saves" }, TFree = { up = "Escapes" }, TCatch = { up = "Catches" } }, xp = { Rounds = 20, Runes = 15, Saves = 20, Escapes = 50, Catches = 12, Time = 5 }, quests = { { "Rounds", 3, "Play 3 rounds", 90 }, { "Runes", 4, "Wake 4 rune stones", 120 }, { "Escapes", 2, "Escape 2 times", 130 }, { "Saves", 3, "Save 3 friends", 120 }, { "Time", 15, "Play for 15 minutes", 100 }, { "Rounds", 6, "Play 6 rounds", 150 }, { "Runes", 8, "Wake 8 rune stones", 180 } } }'
XC = '{ hide = "THide", button = UDim2.fromOffset(12, 8) }'
extra = lambda f, c: (X / f).read_text().replace("--[[CONFIG]]", c)
if __name__ == "__main__":
  doc = "".join([
    item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>' + num("FallenPartsDestroyHeight", -500)),
    item("Lighting", "Lighting", '<token name="Technology">4</token><bool name="GlobalShadows">true</bool><string name="TimeOfDay">18:24:00</string>' + num("Brightness", 1) + num("EnvironmentDiffuseScale", 0) + num("EnvironmentSpecularScale", .2) + num("ExposureCompensation", .35) + color("Ambient", "5c4e6e") + color("OutdoorAmbient", "685878"),
         item("ColorCorrectionEffect", "Colour", num("Saturation", .12) + num("Contrast", .08)) + item("BloomEffect", "Bloom", num("Intensity", .7) + num("Size", 24) + num("Threshold", 1.1))),
    item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", scripts("src/shared"))),
    item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", scripts("src/server") + item("Script", "Extras", raw(extra("server.lua", XS))))),
    item("Players", "Players", num("RespawnTime", 2)),
    item("StarterPlayer", "StarterPlayer", num("CameraMaxZoomDistance", 40), item("StarterPlayerScripts", "StarterPlayerScripts", "", scripts("src/client") + item("LocalScript", "Extras", raw(extra("client.lua", XC))))),
  ])
  out = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + "</roblox>"
  (ROOT / "TorchesOut.rbxlx").write_text(out); print("wrote", len(out), "bytes")
