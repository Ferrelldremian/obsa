"""Build the hall and run its people for a simulated ten minutes in a real Lua VM against a strict mock of Roblox
(lobby_mock.lua only accepts properties that exist on the real classes, so a typo fails here, not in the game)."""
import sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from check import to_lua
from lupa.lua54 import LuaRuntime
SRC = HERE.parent.parent / 'src'
L = LuaRuntime(unpack_returned_tuples=True)
L.execute((HERE / 'lobby_mock.lua').read_text())
def module(rel, name, reg=None):
    # `continue` only appears in dungeon code that this test never runs
    lua = to_lua((SRC / rel).read_text(encoding='utf8')).replace('goto continue_', 'do return end')
    L.globals()[name] = L.eval('function(src, n) return assert(load(src, n))() end')(lua, '=' + rel)
    if reg: L.execute(f'MODULES["{reg}"] = {name}')
module('shared/Items.lua', 'Items')
module('server/Talk.lua', 'Talk', 'Talk')
module('server/World.lua', 'World')
module('server/Bots.lua', 'Bots')
L.execute('''
local Visuals = { ClassWeapon = setmetatable({}, { __index = function() return "sword" end }), weapon = function() return Instance.new("Part") end, attach = function() end, outfit = function() end }
local Mobs = { buildBody = function(def, name, pos)
	local m = Instance.new("Model") m.Name = name
	local r = Instance.new("Part") r.Name = "HumanoidRootPart" r.Size = Vector3.new(2, 5, 1.5) r.Position = Vector3.new(0, 2.5, 0) r.Parent = m
	local h = Instance.new("Part") h.Name = "Head" h.Size = Vector3.new(1.6, 1.6, 1.6) h.Position = Vector3.new(0, 5.8, 0) h.Parent = m
	Instance.new("Humanoid").Parent = m
	return m end }
Bots.init({ Items = Items, Visuals = Visuals, World = World, Mobs = Mobs })
''')
print(L.execute((HERE / 'lobby_tests.lua').read_text()))
