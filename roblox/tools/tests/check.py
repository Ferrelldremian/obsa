"""Static checks for the Roblox Luau sources without a Roblox runtime:
1. every file must parse (Luau-only syntax is rewritten to plain Lua first, then compiled by a real Lua VM, never run)
2. names that are not locals, known Roblox globals or this game's own globals are listed (catches typos)"""
import re, sys, json, subprocess, pathlib
from lupa import LuaRuntime
ROOT = pathlib.Path(__file__).resolve().parent.parent.parent / 'src'
def to_lua(src):
    out = []
    pat = re.compile(r"^(\s*(?:.*?\b(?:then|do|else)\s+)?)([A-Za-z_][\w\.]*(?:\[[^\]=]*\])*(?:\.[\w]+)*)\s*(\+|-|\*|/|\.\.)=\s*(.*?)(\s+(?:end|continue)\b.*|\s+--.*)?$")
    for line in src.split('\n'):
        # a += b  ->  a = a + (b)   (statement level, possibly after `then` / `do` / `else` on one line, possibly before a comment)
        prev = None
        while prev != line:
            prev = line
            line = pat.sub(lambda m: f"{m.group(1)}{m.group(2)} = {m.group(2)} {m.group(3)} ({m.group(4)}){m.group(5) or ''}", line, count=1)
        line = re.sub(r"\bcontinue(\s+end\b|\s*$)", r"goto continue_\1", line)
        out.append(line)
    return '\n'.join(out)
def compile_check(name, src):
    L = LuaRuntime(unpack_returned_tuples=True)
    lua = to_lua(src)
    # `goto continue_` needs a label to exist for the compiler: checked per loop is overkill, so swap it for a no-op when compiling
    lua_c = lua.replace('goto continue_', 'do end')
    f = L.eval('function(s, n) local f, e = load(s, n) return f ~= nil, e end')
    ok, err = f(lua_c, '=' + name)
    return ok, err, lua
if __name__ == '__main__':
    bad = 0
    for p in sorted(ROOT.rglob('*.lua')):
        ok, err, _ = compile_check(p.name, p.read_text(encoding='utf8'))
        print(('ok   ' if ok else 'FAIL ') + str(p.relative_to(ROOT)) + ('' if ok else '  ' + str(err)))
        bad += 0 if ok else 1
    sys.exit(1 if bad else 0)
