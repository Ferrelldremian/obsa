"""Builds each of the five games into <game>/<Name>.rbxlx. Usage: python3 roblox-games/five/tools/build.py [game]"""
import pathlib, sys
from xml.sax.saxutils import escape
R = pathlib.Path(__file__).resolve().parent.parent
G = {"cake": ("DontDropTheCake", 14.2, "cfe6ff", 2.7), "slice": ("LastSlice", 15.5, "ffd9b8", 2.6), "floor": ("OneMoreFloor", 14, "cfd6ff", 2.2), "boss": ("BossForADay", 17.6, "ff9e78", 2.4), "giant": ("SleepingGiant", 7.5, "ffe0c0", 2.8),
     "hole": ("MyPetBlackHole", 14, "cfe4ff", 2.3), "train": ("StormTrain", 17.6, "b9b0d8", 2.0), "busy": ("LookBusy", 13, "dfeaff", 1.7), "toilet": ("RocketToilet", 14, "cfe4ff", 2.1), "wall": ("WallPanic", 14, "cfe0ff", 2.0), "paint": ("ColourClash", 13.5, "e0ecff", 1.8), "kitchen": ("KitchenDefence", 14, "ffe9d0", 1.8), "hotel": ("MonsterHotel", 18.2, "8f8ac0", 1.8),
     "fish": ("SkyFishing", 14.5, "cfe8ff", 2.0), "cart": ("CartCrash", 14, "d8ecff", 2.0), "garden": ("GiantGarden", 13.5, "e0f0ff", 1.9),
     "spot": ("SpotTheHuman", 13, "dfe6ff", 1.8), "bomb": ("PassTheBomb", 14, "cfe4ff", 2.0), "sumo": ("HamsterSumo", 14.5, "ffe4f2", 1.9),
     "thief": ("DragonThieves", 17.2, "ffd9b8", 1.9), "pillow": ("PillowWar", 13, "e4ecff", 1.9), "climb": ("SlimeRising", 14, "ffe8f4", 2.0),
     "wind": ("Headwind", 16.5, "ecc49a", 2.7),
     "disco": ("DiscoDrop", 20, "6a4fb0", 1.6), "goo": ("GooTag", 14, "e4f4ff", 2.0)}
PARTY = {"spot", "bomb", "sumo", "thief", "pillow", "climb", "disco", "goo"}  # these also get common/Arena.lua
ref = 0
def item(cls, name, props="", kids=""):
    global ref; ref += 1
    return f'<Item class="{cls}" referent="RBX{ref:08X}"><Properties><string name="Name">{escape(name)}</string>{props}</Properties>{kids}</Item>'
src = lambda p: '<ProtectedString name="Source"><![CDATA[' + p.read_text().replace("]]>", "]]]]><![CDATA[>") + "]]></ProtectedString>"
num = lambda n, v: f'<float name="{n}">{v}</float>'
color = lambda n, h: f'<Color3 name="{n}">' + "".join(f"<{c}>{int(h[i:i+2],16)/255:.4f}</{c}>" for c, i in (("R", 0), ("G", 2), ("B", 4))) + "</Color3>"
def build(g):
    name, clock, sky, bright = G[g]; d, c = R / g, R / "common"
    tod = f"{int(clock):02d}:{int(clock % 1 * 60):02d}:00"
    doc = "".join([
        item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>' + num("FallenPartsDestroyHeight", -400)),
        item("Lighting", "Lighting", f'<token name="Technology">3</token><bool name="GlobalShadows">true</bool><string name="TimeOfDay">{tod}</string>' + num("Brightness", bright) + num("EnvironmentDiffuseScale", .7) + num("EnvironmentSpecularScale", .8) + num("ShadowSoftness", .25) + color("Ambient", "8d88a2") + color("OutdoorAmbient", "a8b4cc"),
             item("Atmosphere", "Atmosphere", num("Density", .26) + num("Offset", .2) + num("Haze", 1.2) + num("Glare", .2) + color("Color", sky) + color("Decay", "7a8fd0"))
             + item("ColorCorrectionEffect", "Colour", num("Saturation", .16) + num("Contrast", .1)) + item("BloomEffect", "Bloom", num("Intensity", .5) + num("Size", 26) + num("Threshold", 1.4)) + item("SunRaysEffect", "Rays", num("Intensity", .08) + num("Spread", .8))),
        item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", item("ModuleScript", "Kit", src(c / "Kit.lua")) + item("ModuleScript", "UI", src(c / "UI.lua")) + item("ModuleScript", "Pets", src(c / "Pets.lua")) + item("ModuleScript", "Games", src(c / "Games.lua")) + item("ModuleScript", "Data", src(d / "Data.lua")) + (item("ModuleScript", "Arena", src(c / "Arena.lua")) if g in PARTY else ""))),
        item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", item("ModuleScript", "Base", src(c / "Base.lua")) + item("Script", "Main", src(d / "Main.server.lua")))),
        item("Players", "Players", num("RespawnTime", 2)),
        item("StarterPlayer", "StarterPlayer", num("CameraMaxZoomDistance", 60), item("StarterPlayerScripts", "StarterPlayerScripts", "", item("LocalScript", "Client", src(d / "Client.client.lua")))),
    ])
    out = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + "</roblox>"
    (d / f"{name}.rbxlx").write_text(out); print(name, len(out), "bytes")
for g in sys.argv[1:] or [k for k in G if (R / k / "Main.server.lua").exists()]: build(g)
