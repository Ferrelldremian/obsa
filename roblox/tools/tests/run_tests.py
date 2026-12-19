"""Run the game's pure logic (Items, Status, Abilities) in a real Lua VM against a mock of Roblox."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from check import to_lua
from lupa.lua54 import LuaRuntime
SRC = pathlib.Path(__file__).resolve().parent.parent.parent / 'src'
L = LuaRuntime(unpack_returned_tuples=True)
L.execute(open(str(pathlib.Path(__file__).resolve().parent) + '/mock.lua').read())
def module(rel, name):
    lua = to_lua((SRC / rel).read_text(encoding='utf8'))
    assert 'goto continue_' not in lua, rel + ' uses continue (not runnable here)'
    L.globals()[name] = L.execute(lua)
module('shared/Items.lua', 'Items'); module('server/Status.lua', 'Status'); module('server/Abilities.lua', 'Abilities')
print(L.execute(open(str(pathlib.Path(__file__).resolve().parent) + '/tests.lua').read()))
