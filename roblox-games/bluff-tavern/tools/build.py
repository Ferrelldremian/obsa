"""Build BluffTavern.rbxlx (a Roblox place file) from src/, no Rojo needed.
Usage: python3 roblox-games/bluff-tavern/tools/build.py"""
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
def scripts(folder):
    parts = []
    for path in sorted((ROOT / folder).glob("*.lua")):
        n = path.name
        if n.endswith(".server.lua"): parts.append(item("Script", n[:-11], src(f"{folder}/{n}")))
        elif n.endswith(".client.lua"): parts.append(item("LocalScript", n[:-11], src(f"{folder}/{n}")))
        else: parts.append(item("ModuleScript", n[:-4], src(f"{folder}/{n}")))
    return "".join(parts)

doc = ''.join([
    item("Workspace", "Workspace", '<bool name="StreamingEnabled">false</bool>'),
    item("Lighting", "Lighting", '<token name="Technology">4</token><bool name="GlobalShadows">true</bool>' + num("ClockTime", 0) + num("Brightness", 0.6)
         + num("EnvironmentDiffuseScale", 0.4) + num("EnvironmentSpecularScale", 0.6)
         + color("Ambient", 0.22, 0.16, 0.12) + color("OutdoorAmbient", 0.15, 0.11, 0.09)),
    item("ReplicatedStorage", "ReplicatedStorage", "", item("Folder", "Shared", "", scripts("src/shared"))),
    item("ServerScriptService", "ServerScriptService", "", item("Folder", "Server", "", scripts("src/server"))),
    item("StarterPlayer", "StarterPlayer", '<token name="CameraMode">0</token>',
         item("StarterPlayerScripts", "StarterPlayerScripts", "", item("Folder", "Client", "", scripts("src/client")))),
])
out = ('<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" '
       'xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">' + doc + '</roblox>')
(ROOT / "BluffTavern.rbxlx").write_text(out)
print("wrote", ROOT / "BluffTavern.rbxlx", len(out), "bytes")
