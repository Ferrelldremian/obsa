"""Parse every Roblox source file and report names that are neither locals nor known globals."""
import subprocess, json, pathlib, sys, tempfile, os
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from check import to_lua
ROOT = pathlib.Path(__file__).resolve().parent.parent.parent / 'src'
KNOWN = set("""game workspace script Instance Vector3 Vector2 CFrame Color3 UDim2 UDim Enum task typeof math string table os pcall xpcall ipairs pairs print warn tostring tonumber type select next
unpack require error setmetatable getmetatable tick time wait spawn delay Random RaycastParams OverlapParams TweenInfo NumberRange NumberSequence NumberSequenceKeypoint ColorSequence ColorSequenceKeypoint Rect BrickColor Ray Region3 DateTime utf8 bit32 buffer _G shared assert rawget rawset rawequal
coroutine debug newproxy Font PhysicalProperties Faces Axes _ _VERSION""".split())
def globals_of(text):
    with tempfile.NamedTemporaryFile('w', suffix='.lua', delete=False, encoding='utf8') as f:
        f.write(to_lua(text).replace('goto continue_', 'do end')); name = f.name
    out = subprocess.run(['node', str(pathlib.Path(__file__).resolve().parent / 'globals.js'), name], capture_output=True, text=True).stdout
    os.unlink(name)
    return json.loads(out)
def main():
  bad = 0
  for p in sorted(ROOT.rglob('*.lua')):
        r = globals_of(p.read_text(encoding='utf8'))
        rel = str(p.relative_to(ROOT))
        if 'error' in r: print('PARSE FAIL', rel, r['error']); bad += 1; continue
        unknown = {k: v for k, v in r['globals'].items() if k not in KNOWN}
        old = {}
        try:
            prev = subprocess.run(['git', '-C', str(pathlib.Path(__file__).resolve().parent), 'show', 'HEAD:roblox/src/' + rel], capture_output=True, text=True)
            if prev.returncode == 0: old = globals_of(prev.stdout).get('globals', {})
        except Exception: pass
        new = {k: v[:6] for k, v in unknown.items() if k not in old}
        print(('ok  ' if not new else 'NEW ') + rel + f"  ({len(unknown)} game globals)" + (('  new: ' + json.dumps(new)) if new else ''))
        bad += 1 if new else 0
  sys.exit(1 if bad else 0)
if __name__ == '__main__':
    main()
