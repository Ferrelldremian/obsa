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

def scripts(folder):
    """Every .lua file in a folder: *.server.lua -> Script, *.client.lua -> LocalScript, else ModuleScript."""
    parts = []
    for path in sorted((ROOT / folder).glob("*.lua")):
        name = path.name
        if name.endswith(".server.lua"):
            parts.append(item("Script", name[:-11], src(f"{folder}/{name}")))
        elif name.endswith(".client.lua"):
            parts.append(item("LocalScript", name[:-11], src(f"{folder}/{name}")))
        else:
            parts.append(item("ModuleScript", name[:-4], src(f"{folder}/{name}")))
    return "".join(parts)

doc = ''.join([
    item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>', spawn),
    item("Lighting", "Lighting", '<token name="Technology">4</token><bool name="GlobalShadows">true</bool>' + num("EnvironmentDiffuseScale", 0.6) + num("EnvironmentSpecularScale", 1) + num("ShadowSoftness", 0.25) + num("ClockTime", 0) + num("Brightness", 1) + num("FogEnd", 260)
         + color("Ambient", 0.27, 0.24, 0.24) + color("OutdoorAmbient", 0.2, 0.17, 0.18) + color("FogColor", 0.05, 0.04, 0.04)),
    item("ReplicatedFirst", "ReplicatedFirst", "", scripts("src/first")),
    item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", scripts("src/shared"))),
    item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", scripts("src/server"))),
    item("StarterPlayer", "StarterPlayer", '<token name="CameraMode">0</token><bool name="EnableMouseLockOption">false</bool>',
         item("StarterPlayerScripts", "StarterPlayerScripts", "", item("Folder", "Client", "", scripts("src/client")))
         + item("StarterCharacterScripts", "StarterCharacterScripts", "", item("Script", "Health", src("src/character/Health.server.lua")))),
])

out = ('<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" '
       'xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + '</roblox>')
(ROOT / "Vaultbreakers.rbxlx").write_text(out)
print("wrote", ROOT / "Vaultbreakers.rbxlx", len(out), "bytes")
