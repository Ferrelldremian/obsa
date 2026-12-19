"""Pull the rewritten combat functions out of Main.server.lua and run them in a Lua VM against mocks."""
import sys, pathlib, re
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from check import to_lua
from lupa.lua54 import LuaRuntime
SRC = pathlib.Path(__file__).resolve().parent.parent.parent / 'src'
main = (SRC / 'server/Main.server.lua').read_text(encoding='utf8')
def cut(start, end):
    a = main.index(start); b = main.index(end, a); return main[a:b]
parts = [
    cut('local NO_PX = {}', 'local function stats(plr)'),                       # hexOf, passives
    cut('-- damage that skips dodging', 'local function credit(src, xp)'),      # rawDamage, inflict
    cut('local function loadoutOf(p)', '---------------------------------------------------------------- state to client'),
    cut('local function strike(plr, dir, mult, o)', 'AttackEvent.OnServerEvent'),
]
code = '\n'.join(parts).replace('local function ', 'function ').replace('local NO_PX', 'NO_PX')
L = LuaRuntime(unpack_returned_tuples=True)
L.execute(open(str(pathlib.Path(__file__).resolve().parent) + '/mock.lua').read())
for rel, name in (('shared/Items.lua', 'Items'), ('server/Status.lua', 'Status')):
    L.globals()[name] = L.execute(to_lua((SRC / rel).read_text(encoding='utf8')))
L.execute(open(str(pathlib.Path(__file__).resolve().parent) + '/main_env.lua').read())
L.execute(to_lua(code))
print(L.execute(open(str(pathlib.Path(__file__).resolve().parent) + '/main_tests.lua').read()))
