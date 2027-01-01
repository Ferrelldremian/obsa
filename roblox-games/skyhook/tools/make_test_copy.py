import sys, subprocess, json, pathlib; REPO=str(pathlib.Path(__file__).resolve().parents[3])
s=open(REPO+'/roblox-games/skyhook/Skyhook.rbxlx').read()
js='const p=require("'+REPO+'/tools/skyhook/test.js");const o=[];for(let n=0;n<9;n++){const r=[];p(n,false,5,r);o.push(r.map(q=>q.map(x=>typeof x==="number"?+x.toFixed(4):x).join(",")).join(";"))}require("fs").writeFileSync("/tmp/demo.json",JSON.stringify(o))'
subprocess.run(['node','-e',js],check=True); D=json.load(open('/tmp/demo.json')); print([len(d) for d in D])
mods=''.join(f'<Item class="StringValue" referent="DEMO{i}"><Properties><string name="Name">D{i}</string><string name="Value">{d}</string></Properties></Item>' for i,d in enumerate(D))
R=[('local started = false\n','local started = false\nlocal NX = 8 -- N plays the same one again (first the flying bank), B the next one\nUIS.InputBegan:Connect(function(i) if i.KeyCode == Enum.KeyCode.N then NX = (NX + 9) % 9 Screen.close() go(NX) end if i.KeyCode == Enum.KeyCode.B then NX = (NX + 1) % 9 Screen.close() go(NX) end end)\n'),('local save = { open = 0,','local save = { open = 7,'),('if d[k] ~= nil then save[k] = d[k] end',''),
('seed = 5 + math.floor(os.clock() * 1000) % 9999','seed = 5'),
('local function tick(dt)\n\tinput(dt)\n','''local FF, LIST, AT = 1, {}, 0
UIS.InputBegan:Connect(function(i) if i.KeyCode == Enum.KeyCode.K then FF = if FF == 1 then 6 else 1 elseif i.KeyCode == Enum.KeyCode.L then FF = 0 elseif i.KeyCode == Enum.KeyCode.M then FF = 1 end end)
local seen
local function tick(dt)
	input(dt)
	if G ~= seen then seen = G AT = 0 local n = table.find({ "gala", "chase", "runway", "belly", "roof", "planes", "captain", "fall", "jack" }, G.W.id) LIST = string.split(ReplicatedStorage["D" .. n - 1].Value, ";") end
	AT += 1
	local v = LIST[AT]
	if v then v = string.split(v, ",") local b = tonumber(v[5]) I.assist = 0.1 I.mx, I.mz, I.yaw, I.pitch = tonumber(v[1]), tonumber(v[2]), tonumber(v[3]), tonumber(v[4]) view.yaw, view.pitch = I.yaw, I.pitch
		local function on(q) return bit32.band(b, q) > 0 end I.fire, I.jump, I.dash, I.hook, I.emp, I.focus, I.reload = on(1), on(2), on(4), on(8), on(16), on(32), on(64) I.swap = if v[6] == "0" or v[6] == "false" or v[6] == "" or v[6] == nil then false else v[6] end
'''),
('acc = min(acc + dt, 0.1)','acc = min(acc + dt * FF, 0.1 * math.max(1, FF))'),
('<string name="Name">ReplicatedStorage</string></Properties>','<string name="Name">ReplicatedStorage</string></Properties>'+mods)]
for a,b in R:
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
open('/mnt/user-data/outputs/SkyhookTest%s.rbxlx'%sys.argv[1],'w').write(s); print(len(s))
