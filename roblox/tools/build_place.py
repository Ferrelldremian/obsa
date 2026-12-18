"""Build Vaultbreakers.rbxlx (a Roblox place file) from the Luau sources, no Rojo needed.
Usage: python3 roblox/tools/build_place.py  ->  writes roblox/Vaultbreakers.rbxlx"""
import pathlib
from xml.sax.saxutils import escape

ROOT = pathlib.Path(__file__).resolve().parent.parent
ref = 0

def nref():
    global ref
    ref += 1
    return f"RBX{ref:08X}"

def src(path):
    code = (ROOT / path).read_text()
    return '<ProtectedString name="Source"><![CDATA[' + code.replace("]]>", "]]]]><![CDATA[>") + ']]></ProtectedString>'

def item(cls, name, props="", children=""):
    return (f'<Item class="{cls}" referent="{nref()}"><Properties><string name="Name">{escape(name)}</string>'
            f'{props}</Properties>{children}</Item>')

def color(name, r, g, b):
    return f'<Color3 name="{name}"><R>{r}</R><G>{g}</G><B>{b}</B></Color3>'

def num(name, v):
    return f'<float name="{name}">{v}</float>'

spawn = item("SpawnLocation", "Spawn",
    '<bool name="Anchored">true</bool>'
    '<Vector3 name="size"><X>12</X><Y>1</Y><Z>12</Z></Vector3>'
    '<CoordinateFrame name="CFrame"><X>0</X><Y>0.5</Y><Z>20</Z><R00>1</R00><R01>0</R01><R02>0</R02>'
    '<R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22></CoordinateFrame>')

doc = ''.join([
    item("Workspace", "Workspace", "", spawn),
    item("Lighting", "Lighting", num("ClockTime", 0) + num("Brightness", 1) + num("FogEnd", 140)
         + color("Ambient", 0.16, 0.14, 0.2) + color("OutdoorAmbient", 0.1, 0.1, 0.13) + color("FogColor", 0.02, 0.02, 0.04)),
    item("ReplicatedStorage", "ReplicatedStorage", "",
         item("Folder", "Shared", "", item("ModuleScript", "Items", src("src/shared/Items.lua")))),
    item("ServerScriptService", "ServerScriptService", "",
         item("Script", "Main", src("src/server/Main.server.lua"))),
    item("StarterPlayer", "StarterPlayer", '<token name="CameraMode">1</token>',
         item("StarterPlayerScripts", "StarterPlayerScripts", "", item("LocalScript", "Client", src("src/client/Client.client.lua")))
         + item("StarterCharacterScripts", "StarterCharacterScripts", "", item("Script", "Health", src("src/character/Health.server.lua")))),
])

out = ('<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" '
       'xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + '</roblox>')
(ROOT / "Vaultbreakers.rbxlx").write_text(out)
print("wrote", ROOT / "Vaultbreakers.rbxlx", len(out), "bytes")
