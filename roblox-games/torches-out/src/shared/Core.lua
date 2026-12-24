--!strict-off
-- Made by tools/translate.py from games/torches/core.js. Don't edit this file: change the JavaScript and run it again.
local function _T(v) return v ~= nil and v ~= false and v ~= 0 and v ~= "" end
local function _S(v) if v == 0 then return "0" end return tostring(v) end
local function _trunc(v) return if v < 0 then math.ceil(v) else math.floor(v) end
local function _round(v) return math.floor(v + 0.5) end
local function _ceil1(v) return math.ceil(v) - 1 end
local function _hypot(a, b, c) if c then return math.sqrt(a * a + b * b + c * c) end return math.sqrt(a * a + b * b) end
local function _merge(a, b) local o = {} if a then for k, v in pairs(a) do o[k] = v end end for k, v in pairs(b) do o[k] = v end return o end
local function _push(a, v, w) a[a.n] = v a.n += 1 if w ~= nil then a[a.n] = w a.n += 1 end end
local function _join(...) local o = { n = 0 } for _, a in ipairs({ ... }) do for i = 0, a.n - 1 do _push(o, a[i]) end end return o end
local _concat = _join
local function _filter(a, f) local o = { n = 0 } for i = 0, a.n - 1 do if _T(f(a[i], i)) then _push(o, a[i]) end end return o end
local function _map(a, f) local o = { n = 0 } for i = 0, a.n - 1 do _push(o, f(a[i], i)) end return o end
local function _find(a, f) for i = 0, a.n - 1 do if _T(f(a[i], i)) then return a[i] end end return nil end
local function _findIndex(a, f) for i = 0, a.n - 1 do if _T(f(a[i], i)) then return i end end return -1 end
local function _some(a, f) for i = 0, a.n - 1 do if _T(f(a[i], i)) then return true end end return false end
local function _every(a, f) for i = 0, a.n - 1 do if not _T(f(a[i], i)) then return false end end return true end
local function _includes(a, v) for i = 0, a.n - 1 do if a[i] == v then return true end end return false end
local function _indexOf(a, v) for i = 0, a.n - 1 do if a[i] == v then return i end end return -1 end
local function _reduce(a, f, v) local i = 0 if v == nil then v = a[0] i = 1 end while i < a.n do v = f(v, a[i], i) i += 1 end return v end
local function _forEach(a, f) for i = 0, a.n - 1 do f(a[i], i) end end
local function _slice(a) return _join(a) end
local function _sort(a, f) for i = 1, a.n - 1 do local v, j = a[i], i - 1 while j >= 0 and f(a[j], v) > 0 do a[j + 1] = a[j] j -= 1 end a[j + 1] = v end return a end

local function _fill(n, v) local o = { n = n } for i = 0, n - 1 do o[i] = v end return o end
local rng = function(s) local r = Random.new(s % 2147483647) return function() return r:NextNumber() end end
local C, T, RW, RH, W, H, WALL, HOLE, GATE, SOLID, EXIT, SP, NEED, PICKS, CAGE, R, HUNTERS, ITEMS, KINDS, THEMES
local id, mid, tile, hyp, dungeon, round, say, solid, clear, slide, smoky, spots, speed, hunterOf, dist, near, ask, leave, act, work
local capture, move, step, D4, field, free, follow, flee, hunt
dungeon = function(seed)
local r = rng(seed)
local g = _fill((W * H), WALL)
local pick = function(a)
return a[_trunc((r() * a.n))]
end
local shuffle = function(a)
do
local i = (a.n - 1)
local _f1 = false
while true do
if _f1 then i -= 1 end _f1 = true
if not (i > 0) then break end
local j = _trunc((r() * (i + 1)))
local v = a[i]
a[i] = a[j]
a[j] = v
end
end
do return a end
end
local rooms = { n = 0 }
local room = function(i, j)
return rooms[((j * RW) + i)]
end
for j = 0, _ceil1(RH) do
for i = 0, _ceil1(RW) do
_push(rooms, { i = i, j = j, x = ((i * 6) + 3), z = ((j * 6) + 3), kind = "hall" })
end
end
local kinds = shuffle(_join(_fill(6, "cross"), _fill(5, "pillars"), _fill(4, "nook"), _fill(5, "hall")))
_forEach(rooms, function(q, n)
q.kind = kinds[n]
end)
do local _a2, _i2 = rooms, -1
while true do _i2 += 1 if _i2 >= _a2.n then break end
local q = _a2[_i2]
for b = -2, 2 do
for a = -2, 2 do
local w = 0
if (q.kind == "cross") then
w = (((math.abs(a) > 0) and (math.abs(b) > 0)) and (not (((math.abs(a) == 1) and (math.abs(b) == 1)) and _T(((q.i + q.j) % 2)))))
else
if (q.kind == "pillars") then
w = ((math.abs(a) == 1) and (math.abs(b) == 1))
else
if (q.kind == "nook") then
w = ((math.abs(a) == 2) and (math.abs(b) == 2))
end
end
end
if not _T(w) then
g[id((q.x + a), (q.z + b))] = 0
end
end
end
end end
local edges = { n = 0 }
do local _a3, _i3 = rooms, -1
while true do _i3 += 1 if _i3 >= _a3.n then break end
local q = _a3[_i3]
if (q.i < (RW - 1)) then
_push(edges, { [0] = q, room((q.i + 1), q.j), 1, 0, n = 4 })
end
if (q.j < (RH - 1)) then
_push(edges, { [0] = q, room(q.i, (q.j + 1)), 0, 1, n = 4 })
end
end end
do local _a4, _i4 = rooms, -1
while true do _i4 += 1 if _i4 >= _a4.n then break end
local q = _a4[_i4]
q.up = q
end end
local top = function(q)
while (q.up ~= q) do
q = q.up
end
do return q end
end
local gates = { n = 0 }
local holes = { n = 0 }
shuffle(edges)
local spare = { n = 0 }
local open = function(_p5, kind)
local a = _p5[0]
local dx = _p5[2]
local dz = _p5[3]
local x = (a.x + (dx * 3))
local z = (a.z + (dz * 3))
g[id(x, z)] = kind
if (kind == HOLE) then
_push(holes, { x = x, z = z, dx = dx, dz = dz })
else
if (kind == GATE) then
_push(gates, { x = x, z = z, dx = dx, dz = dz })
end
end
do return { [0] = x, z, n = 2 } end
end
local wide = function(e)
local a = e[0]
local b = e[1]
local dx = e[2]
local dz = e[3]
if ((a.kind == "cross") or (b.kind == "cross")) then
do return  end
end
local x = (a.x + (dx * 3))
local z = (a.z + (dz * 3))
g[id((x + dz), (z + dx))] = 0
g[id((x - dz), (z - dx))] = 0
end
local doors = { n = 0 }
do local _a6, _i6 = edges, -1
while true do _i6 += 1 if _i6 >= _a6.n then break end
local e = _a6[_i6]
local a = top(e[0])
local b = top(e[1])
if (a ~= b) then
a.up = b
_push(doors, e)
else
_push(spare, e)
end
end end
local nh = 0
do local _a7, _i7 = spare, -1
while true do _i7 += 1 if _i7 >= _a7.n then break end
local e = _a7[_i7]
local k = r()
if (k < 0.5) then
_push(doors, e)
else
if ((k < 0.85) or (nh < 2)) then
open(e, HOLE)
nh += 1
end
end
end end
_forEach(shuffle(doors), function(e, n)
open(e, (if (n < 8) then GATE else 0))
if ((n >= 8) and (r() < 0.5)) then
wide(e)
end
end)
local free = shuffle(_filter(rooms, function(q)
return (q.kind ~= "cross")
end))
local far = function(q, l, d)
return _every(l, function(o)
return ((math.abs((o.i - q.i)) + math.abs((o.j - q.j))) >= d)
end)
end
local runes = { n = 0 }
local cages = { n = 0 }
do local _a8, _i8 = { [0] = 2, 1, n = 2 }, -1
while true do _i8 += 1 if _i8 >= _a8.n then break end
local d = _a8[_i8]
do local _a9, _i9 = free, -1
while true do _i9 += 1 if _i9 >= _a9.n then break end
local q = _a9[_i9]
if (((runes.n < 7) and not _T(q.use)) and _T(far(q, runes, d))) then
q.use = "rune"
_push(runes, q)
end
end end
end end
do local _a10, _i10 = { [0] = 3, 2, 1, n = 3 }, -1
while true do _i10 += 1 if _i10 >= _a10.n then break end
local d = _a10[_i10]
do local _a11, _i11 = free, -1
while true do _i11 += 1 if _i11 >= _a11.n then break end
local q = _a11[_i11]
if (((cages.n < 4) and not _T(q.use)) and _T(far(q, cages, d))) then
q.use = "cage"
_push(cages, q)
end
end end
end end
do local _a12, _i12 = _join(runes, cages), -1
while true do _i12 += 1 if _i12 >= _a12.n then break end
local q = _a12[_i12]
g[id(q.x, q.z)] = SOLID
end end
local props = { n = 0 }
do local _a13, _i13 = rooms, -1
while true do _i13 += 1 if _i13 >= _a13.n then break end
local q = _a13[_i13]
if (q.kind == "hall") then
do local _a14, _i14 = { [0] = { [0] = -2, -2, n = 2 }, { [0] = 2, -2, n = 2 }, { [0] = -2, 2, n = 2 }, { [0] = 2, 2, n = 2 }, n = 4 }, -1
while true do _i14 += 1 if _i14 >= _a14.n then break end
local a = _a14[_i14][0]
local b = _a14[_i14][1]
if (r() < 0.7) then
g[id((q.x + a), (q.z + b))] = SOLID
_push(props, { x = (q.x + a), z = (q.z + b), k = _trunc((r() * 5)), a = (r() * 6) })
end
end end
end
end end
local rim = shuffle(_filter(rooms, function(q)
return ((((q.i == 0) or (q.i == (RW - 1))) or (q.j == 0)) or (q.j == (RH - 1)))
end))
local exits = { n = 0 }
do local _a15, _i15 = { [0] = 5, 4, 3, n = 3 }, -1
while true do _i15 += 1 if _i15 >= _a15.n then break end
local d = _a15[_i15]
do local _a16, _i16 = rim, -1
while true do _i16 += 1 if _i16 >= _a16.n then break end
local q = _a16[_i16]
if ((exits.n < 2) and _T(far(q, _map(exits, function(e)
return e.q
end), d))) then
local dx = (if (q.i == 0) then -1 else (if (q.i == (RW - 1)) then 1 else 0))
local dz = (if _T(dx) then 0 else (if (q.j == 0) then -1 else 1))
g[id((q.x + (dx * 3)), (q.z + (dz * 3)))] = EXIT
_push(exits, { q = q, x = (q.x + (dx * 3)), z = (q.z + (dz * 3)), dx = dx, dz = dz })
end
end end
end end
local beg = _sort(shuffle(_filter(rooms, function(q)
return (q.use ~= "rune")
end)), function(a, b)
return ((if _T(a.use) then 1 else 0) - (if _T(b.use) then 1 else 0))
end)[0]
local den = _sort(_slice(rooms), function(a, b)
return (hyp((b.i - beg.i), (b.j - beg.j)) - hyp((a.i - beg.i), (a.j - beg.j)))
end)[0]
local near = function(q)
local l = { n = 0 }
for b = -2, 2 do
for a = -2, 2 do
if (g[id((q.x + a), (q.z + b))] == 0) then
_push(l, { [0] = mid((q.x + a)), mid((q.z + b)), n = 2 })
end
end
end
do return shuffle(l) end
end
local drops = { n = 0 }
do local _a17, _i17 = shuffle(_filter(rooms, function(q)
return (q ~= beg)
end)), -1
while true do _i17 += 1 if _i17 >= _a17.n then break end
local q = _a17[_i17]
local l = near(q)
if ((drops.n < 6) and _T(l.n)) then
_push(drops, { x = l[0][0], z = l[0][1], k = KINDS[(drops.n % 3)] })
end
end end
local lamps = { n = 0 }
do local _a18, _i18 = rooms, -1
while true do _i18 += 1 if _i18 >= _a18.n then break end
local q = _a18[_i18]
if (r() < 0.4) then
_push(lamps, { x = mid(q.x), z = mid(q.z), q = q })
end
end end
do return { seed = seed, theme = (seed % THEMES), drops = drops, g = g, rooms = rooms, gates = gates, holes = holes, props = props, lamps = lamps, runes = _map(runes, function(q)
return { x = mid(q.x), z = mid(q.z) }
end), cages = _map(cages, function(q)
return { x = mid(q.x), z = mid(q.z) }
end), exits = _map(exits, function(e)
return { x = mid(e.x), z = mid(e.z), tx = e.x, tz = e.z, dx = e.dx, dz = e.dz }
end), starts = _sort(near(beg), function(a, b)
return (hyp((a[0] - mid(beg.x)), (a[1] - mid(beg.z))) - hyp((b[0] - mid(beg.x)), (b[1] - mid(beg.z))))
end), den = near(den) } end
end
round = function(seed, hunter, who, level)
if level == nil then level = 1 end
local M = dungeon(seed)
local G = { M = M, seed = seed, t = 0, hunter = hunter, level = level, runes = _map(M.runes, function()
return 0
end), gates = _map(M.gates, function()
return { shut = 0, cd = 0 }
end), exits = _map(M.exits, function()
return 0
end), power = false, items = _map(M.drops, function()
return 1
end), fx = { n = 0 }, reveal = 0, ev = { n = 0 }, over = nil, r = rng((seed + 77)), p = { n = 0 } }
local s = 0
local d = 0
_forEach(who, function(w, n)
local _d19 = (if (w.role == "hunt") then M.den[((function() local v = d; d = v + 1; return v end)() % M.den.n)] else M.starts[((function() local v = s; s = v + 1; return v end)() % M.starts.n)])
local x = _d19[0]
local z = _d19[1]
_push(G.p, _merge(w, { n = n, x = x, z = z, a = 0, mv = 0, st = "run", torch = (w.role ~= "hunt"), dark = 0, cage = -1, cageT = 0, safe = 0, fast = 0, slow = (if (w.role == "hunt") then 6 else 0), rune = -1, q = nil, lock = 0, use = false, hold = 0, cd = 6, grab = 0, dash = 0, hide = 0, item = "", tp = 0, did = { runes = 0, saves = 0, caught = 0 }, ai = { t = 0 } }))
end)
do return G end
end
solid = function(G, x, z, hunt)
if ((((x < 0) or (z < 0)) or (x >= W)) or (z >= H)) then
do return true end
end
local k = G.M.g[id(x, z)]
if not _T(k) then
do return false end
end
if (k == HOLE) then
do return hunt end
end
if (k == GATE) then
do return _some(G.gates, function(q, i)
return (((q.shut > 0) and (G.M.gates[i].x == x)) and (G.M.gates[i].z == z))
end) end
end
if (k == EXIT) then
do return (if _T(hunt) then hunt else (not _some(G.M.exits, function(e, i)
return (((e.tx == x) and (e.tz == z)) and (G.exits[i] >= 1))
end))) end
end
do return true end
end
clear = function(G, ax, az, bx, bz)
local d = hyp((bx - ax), (bz - az))
local n = math.ceil((d / 0.5))
for i = 1, _ceil1(n) do
local k = G.M.g[id(tile((ax + (((bx - ax) * i) / n))), tile((az + (((bz - az) * i) / n))))]
if (((k == WALL) or (k == HOLE)) or (k == EXIT)) then
do return false end
end
end
do return true end
end
slide = function(G, p, dx, dz, hunt, r)
if r == nil then r = R end
local step = function(x, z)
for k = 0, _ceil1(2) do
for tz = tile((z - r)), tile((z + r)) do
for tx = tile((x - r)), tile((x + r)) do
if _T(solid(G, tx, tz, hunt)) then
local nx = math.max((tx * T), math.min(x, ((tx * T) + T)))
local nz = math.max((tz * T), math.min(z, ((tz * T) + T)))
local ex = (x - nx)
local ez = (z - nz)
local d = hyp(ex, ez)
if (d < r) then
if (d > 0.0001) then
x = (nx + ((ex / d) * r))
z = (nz + ((ez / d) * r))
else
x = p.x
z = p.z
end
end
end
end
end
end
do return { [0] = x, z, n = 2 } end
end
local n = math.max(1, math.ceil((hyp(dx, dz) / 0.3)))
for i = 0, _ceil1(n) do
local q = step((p.x + (dx / n)), (p.z + (dz / n)))
p.x = q[0]
p.z = q[1]
end
end
near = function(G, p)
if ((p.st ~= "run") or (p.role == "hunt")) then
do return nil end
end
local b = nil
_forEach(G.p, function(o)
if ((o.st == "caged") and (dist(p, o) < 2.6)) then
b = { k = "cage", i = o.n }
end
end)
if _T(b) then
do return b end
end
_forEach(G.M.runes, function(q, i)
if (((G.runes[i] < 1) and not _T(G.power)) and (dist(p, q) < 2.5)) then
b = { k = "rune", i = i }
end
end)
if _T(b) then
do return b end
end
if _T(G.power) then
_forEach(G.M.exits, function(q, i)
if ((G.exits[i] < 1) and (dist(p, q) < 2.9)) then
b = { k = "exit", i = i }
end
end)
end
if _T(b) then
do return b end
end
_forEach(G.M.gates, function(q, i)
local g = G.gates[i]
if (((g.cd <= 0) and (hyp((mid(q.x) - p.x), (mid(q.z) - p.z)) < 3.1)) and ((tile(p.x) ~= q.x) or (tile(p.z) ~= q.z))) then
b = { k = "gate", i = i }
end
end)
do return b end
end
act = function(G, n, k, v)
local p = G.p[n]
if (not _T(p) or _T(G.over)) then
do return  end
end
if (p.st ~= "run") then
do return  end
end
if (p.role == "hunt") then
if (((k == "grab") and (p.grab <= 0)) and (p.slow <= 0)) then
p.leap = (p.hide > 0)
p.hide = 0
p.grab = 1.15
say(G, (if _T(p.leap) then "leap" else "swing"), { n = n })
end
if (((k == "power") and (p.cd <= 0)) and (p.slow <= 0)) then
p.cd = HUNTERS[G.hunter].cd
say(G, "power", { n = n, x = p.x, z = p.z })
if (G.hunter == "warden") then
G.reveal = 5
else
if (G.hunter == "hound") then
p.dash = 0.62
else
if (G.hunter == "mimic") then
p.hide = 9
else
do local _a20, _i20 = G.p, -1
while true do _i20 += 1 if _i20 >= _a20.n then break end
local o = _a20[_i20]
if (((o.role == "run") and (o.st == "run")) and (dist(o, p) < 14)) then
if _T(o.torch) then
o.torch = false
o.ai.seen = 1
end
o.dark = 4
leave(o)
end
end end
end
end
end
end
do return  end
end
if (k == "torch") then
if _T(p.torch) then
p.torch = false
leave(p)
say(G, "snuff", { n = n })
else
if (p.dark <= 0) then
p.torch = true
say(G, "light", { n = n })
end
end
else
if (k == "use") then
p.use = (not not _T(v))
local b = near(G, p)
if (not _T(v) or not _T(b)) then
do return  end
end
if (b.k == "gate") then
local q = G.M.gates[b.i]
local g = G.gates[b.i]
if _some(G.p, function(o)
return (((o.st == "run") and (math.abs((o.x - mid(q.x))) < ((T * 0.62) + R))) and (math.abs((o.z - mid(q.z))) < ((T * 0.62) + R)))
end) then
do return  end
end
g.shut = 5
g.cd = 32
say(G, "gate", { i = b.i, x = mid(q.x), z = mid(q.z) })
G.noise = { x = mid(q.x), z = mid(q.z), t = G.t }
p.use = false
else
if ((b.k == "rune") and (p.rune < 0)) then
if not _T(p.torch) then
if (p.dark > 0) then
do return  end
end
p.torch = true
say(G, "light", { n = n })
end
p.rune = b.i
p.q = ask(G)
p.lock = 0.3
end
end
else
if ((((k == "pick") and (p.rune >= 0)) and _T(p.q)) and (p.lock <= 0)) then
if (v == p.q.g) then
work(G, p, (1 / PICKS))
p.lock = 0.3
say(G, "right", { n = n })
if (p.rune >= 0) then
p.q = ask(G)
end
else
p.lock = 1.5
G.runes[p.rune] = math.max(0, (G.runes[p.rune] - 0.05))
say(G, "wrong", { n = n, x = p.x, z = p.z })
G.noise = { x = p.x, z = p.z, t = G.t }
p.q = ask(G)
end
else
if (k == "stop") then
leave(p)
else
if ((k == "item") and _T(p.item)) then
local i = p.item
p.item = ""
if (i == "dash") then
p.fast = math.max(p.fast, 3)
else
_push(G.fx, { k = i, x = p.x, z = p.z, t = (if (i == "smoke") then 6 else 14), f = (if _T(p.f) then p.f else 0) })
end
say(G, "item", { n = n, i = i, x = p.x, z = p.z })
end
end
end
end
end
end
work = function(G, p, k)
local i = p.rune
if (G.runes[i] >= 1) then
do return leave(p) end
end
G.runes[i] = math.min(1, (G.runes[i] + k))
if (G.runes[i] >= 0.9999) then
G.runes[i] = 1
p.did.runes += 1
say(G, "rune", { n = p.n, i = i })
do local _a21, _i21 = G.p, -1
while true do _i21 += 1 if _i21 >= _a21.n then break end
local o = _a21[_i21]
if (o.rune == i) then
leave(o)
end
end end
if ((_filter(G.runes, function(q)
return (q >= 1)
end).n >= NEED) and not _T(G.power)) then
G.power = true
say(G, "open", {  })
do local _a22, _i22 = G.p, -1
while true do _i22 += 1 if _i22 >= _a22.n then break end
local o = _a22[_i22]
leave(o)
end end
end
end
end
capture = function(G, h, p)
local used = _map(_filter(G.p, function(o)
return (o.st == "caged")
end), function(o)
return o.cage
end)
local best = -1
local bd = 1000000000
_forEach(G.M.cages, function(c, i)
local d = dist(c, h)
if (not _includes(used, i) and (d < bd)) then
bd = d
best = i
end
end)
if (best < 0) then
best = 0
end
leave(p)
p.st = "caged"
p.cage = best
p.x = G.M.cages[best].x
p.z = G.M.cages[best].z
p.torch = false
p.use = false
p.hold = 0
p.tp += 1
h.slow = 2.2
h.dash = 0
h.did.caught += 1
say(G, "caught", { n = p.n, x = h.x, z = h.z })
end
move = function(G, p, dx, dz, dt)
if (p.st ~= "run") then
p.mv = 0
do return  end
end
local l = hyp(dx, dz)
p.mv = math.min(1, l)
if ((p.dash > 0) and (p.role == "hunt")) then
dx = math.sin(p.a)
dz = math.cos(p.a)
else
if (l < 0.05) then
do return  end
else
if (l > 1) then
dx /= l
dz /= l
end
p.a = math.atan2(dx, dz)
end
end
if ((p.rune >= 0) and (l > 0.35)) then
leave(p)
end
local s = (speed(G, p) * dt)
slide(G, p, (dx * s), (dz * s), (p.role == "hunt"), (if (p.role == "hunt") then 0.55 else R))
end
step = function(G, dt)
if _T(G.over) then
do return  end
end
G.t += dt
G.reveal = math.max(0, (G.reveal - dt))
do local _a23, _i23 = G.gates, -1
while true do _i23 += 1 if _i23 >= _a23.n then break end
local g = _a23[_i23]
g.shut = math.max(0, (g.shut - dt))
g.cd = math.max(0, (g.cd - dt))
end end
if _T(G.fx.n) then
do local _a24, _i24 = G.fx, -1
while true do _i24 += 1 if _i24 >= _a24.n then break end
local f = _a24[_i24]
f.t -= dt
end end
G.fx = _filter(G.fx, function(f)
return (f.t > 0)
end)
end
do local _a25, _i25 = G.p, -1
while true do _i25 += 1 if _i25 >= _a25.n then break end
local p = _a25[_i25]
if (_T(p.bot) and (p.st == "run")) then
if (p.role == "hunt") then
hunt(G, p, dt)
else
flee(G, p, dt)
end
end
end end
do local _a26, _i26 = G.p, -1
while true do _i26 += 1 if _i26 >= _a26.n then break end
local p = _a26[_i26]
do local _a27, _i27 = { [0] = "dark", "safe", "fast", "slow", "lock", "cd", "dash", "hide", n = 8 }, -1
while true do _i27 += 1 if _i27 >= _a27.n then break end
local k = _a27[_i27]
p[k] = math.max(0, (p[k] - dt))
end end
if (p.st == "caged") then
local h = hunterOf(G)
p.cageT += (dt * (if (_T(h) and (dist(h, p) < 8)) then 0.45 else 1))
if (p.cageT >= CAGE) then
p.st = "out"
p.cage = -1
say(G, "out", { n = p.n })
end
continue
end
if (p.st ~= "run") then
continue
end
if (p.role == "hunt") then
local was = p.grab
p.grab = math.max(0, (p.grab - dt))
local live = ((was > 0.7) or (p.dash > 0))
if (_T(live) and (p.slow <= 0)) then
do local _a28, _i28 = G.p, -1
while true do _i28 += 1 if _i28 >= _a28.n then break end
local o = _a28[_i28]
if (((((o.role == "run") and (o.st == "run")) and (o.safe <= 0)) and (dist(o, p) < (if (p.dash > 0) then 1.45 else (if _T(p.leap) then 3 else 1.85)))) and ((G.M.g[id(tile(o.x), tile(o.z))] == HOLE) or _T(clear(G, p.x, p.z, o.x, o.z)))) then
local f = ((math.sin(p.a) * (o.x - p.x)) + (math.cos(p.a) * (o.z - p.z)))
if (f > -0.3) then
capture(G, p, o)
break
end
end
end end
end
continue
end
if not _T(p.item) then
_forEach(G.M.drops, function(q, i)
if ((_T(G.items[i]) and not _T(p.item)) and (hyp((q.x - p.x), (q.z - p.z)) < 1)) then
G.items[i] = 0
p.item = q.k
say(G, "found", { n = p.n, i = q.k })
end
end)
end
if (p.rune >= 0) then
if (not _T(p.torch) or (dist(p, G.M.runes[p.rune]) > 2.9)) then
leave(p)
else
if _T(p.bot) then
work(G, p, (dt / 34))
end
end
end
local b = (if _T(p.use) then near(G, p) else nil)
if (_T(b) and (b.k == "cage")) then
p.hold += (dt / 2.2)
if (p.hold >= 1) then
local o = G.p[b.i]
p.hold = 0
p.use = false
o.st = "run"
o.cage = -1
o.safe = 3
o.fast = 3
o.tp += 1
local l = _filter(_map({ [0] = { [0] = 1, 0, n = 2 }, { [0] = -1, 0, n = 2 }, { [0] = 0, 1, n = 2 }, { [0] = 0, -1, n = 2 }, n = 4 }, function(q)
return { [0] = (tile(o.x) + q[0]), (tile(o.z) + q[1]), n = 2 }
end), function(q)
return (not _T(solid(G, q[0], q[1], false)))
end)
local q = _sort(l, function(a, c)
return (hyp((mid(a[0]) - p.x), (mid(a[1]) - p.z)) - hyp((mid(c[0]) - p.x), (mid(c[1]) - p.z)))
end)[0]
if _T(q) then
o.x = mid(q[0])
o.z = mid(q[1])
end
p.did.saves += 1
say(G, "saved", { n = o.n, by = p.n })
end
else
if (_T(b) and (b.k == "exit")) then
G.exits[b.i] = math.min(1, (G.exits[b.i] + (dt / 6)))
p.hold = G.exits[b.i]
if (G.exits[b.i] >= 1) then
p.use = false
say(G, "exit", { i = b.i })
end
else
p.hold = 0
end
end
do local _a29, _i29 = G.M.exits, -1
while true do _i29 += 1 if _i29 >= _a29.n then break end
local e = _a29[_i29]
if ((tile(p.x) == e.tx) and (tile(p.z) == e.tz)) then
p.st = "free"
p.torch = false
say(G, "free", { n = p.n })
end
end end
end end
local run = _filter(G.p, function(p)
return (p.role == "run")
end)
if _every(run, function(p)
return (p.st ~= "run")
end) then
do local _a30, _i30 = run, -1
while true do _i30 += 1 if _i30 >= _a30.n then break end
local p = _a30[_i30]
if (p.st == "caged") then
p.st = "out"
end
end end
G.over = { free = _filter(run, function(p)
return (p.st == "free")
end).n, of = run.n }
say(G, "over", {  })
end
if ((not _T(G.over) and _T(G.p.n)) and not _T(hunterOf(G))) then
G.over = { free = run.n, of = run.n }
say(G, "over", {  })
end
end
field = function(G, tx, tz, hunt, touch)
local f = _fill((W * H), -1)
local q = { n = 0 }
if _T(touch) then
do local _a31, _i31 = D4, -1
while true do _i31 += 1 if _i31 >= _a31.n then break end
local a = _a31[_i31][0]
local b = _a31[_i31][1]
if not _T(solid(G, (tx + a), (tz + b), hunt)) then
f[id((tx + a), (tz + b))] = 0
_push(q, (tx + a), (tz + b))
end
end end
else
f[id(tx, tz)] = 0
_push(q, tx, tz)
end
do
local i = 0
local _f32 = false
while true do
if _f32 then i += 2 end _f32 = true
if not (i < q.n) then break end
local x = q[i]
local z = q[(i + 1)]
local d = f[id(x, z)]
do local _a33, _i33 = D4, -1
while true do _i33 += 1 if _i33 >= _a33.n then break end
local a = _a33[_i33][0]
local b = _a33[_i33][1]
local X = (x + a)
local Z = (z + b)
if ((((((X >= 0) and (Z >= 0)) and (X < W)) and (Z < H)) and (f[id(X, Z)] < 0)) and not _T(solid(G, X, Z, hunt))) then
f[id(X, Z)] = (d + 1)
_push(q, X, Z)
end
end end
end
end
do return f end
end
follow = function(G, p, f, dt)
local hu = (p.role == "hunt")
local x = tile(p.x)
local z = tile(p.z)
local d = f[id(x, z)]
if (d < 0) then
move(G, p, (mid(x) - p.x), (mid(z) - p.z), dt)
do return false end
end
if (d == 0) then
local ex = (mid(x) - p.x)
local ez = (mid(z) - p.z)
if (hyp(ex, ez) < 0.25) then
p.mv = 0
do return true end
end
move(G, p, (ex * 4), (ez * 4), dt)
do return false end
end
local gx = mid(x)
local gz = mid(z)
do
local i = 0
local _f34 = false
while true do
if _f34 then i += 1 end _f34 = true
if not ((i < 7) and (d > 0)) then break end
local ok = 0
do local _a35, _i35 = D4, -1
while true do _i35 += 1 if _i35 >= _a35.n then break end
local a = _a35[_i35][0]
local b = _a35[_i35][1]
if (f[id((x + a), (z + b))] == (d - 1)) then
x += a
z += b
d -= 1
ok = 1
break
end
end end
if not _T(ok) then
break
end
if ((i == 0) or _T(free(G, p.x, p.z, mid(x), mid(z), hu))) then
gx = mid(x)
gz = mid(z)
else
break
end
end
end
if not _T(free(G, p.x, p.z, gx, gz, hu)) then
local cx = mid(tile(p.x))
local cz = mid(tile(p.z))
if ((hyp((cx - p.x), (cz - p.z)) > 0.15) and not _T(p.ai.cut)) then
p.ai.cut = 1
end
if _T(p.ai.cut) then
if (hyp((cx - p.x), (cz - p.z)) < 0.15) then
p.ai.cut = 0
else
gx = cx
gz = cz
end
end
else
p.ai.cut = 0
end
local ex = (gx - p.x)
local ez = (gz - p.z)
local l = (if _T(hyp(ex, ez)) then hyp(ex, ez) else 1)
move(G, p, (ex / l), (ez / l), dt)
do return false end
end
flee = function(G, p, dt)
local a = p.ai
local h = hunterOf(G)
local d = dist(p, h)
local sees = clear(G, p.x, p.z, h.x, h.z)
local danger = (((h.slow <= 0) and ((h.hide <= 0) or (d < 2))) and ((d < 5) or (if _T(sees) then (d < 12) else sees)))
a.t -= dt
p.use = false
if _T(danger) then
a.run = 1.6
end
a.run = math.max(0, ((if _T(a.run) then a.run else 0) - dt))
if (a.run > 0) then
if (((_T(danger) and _T(p.item)) and (G.r() < (dt * 1.5))) and _T((if (p.item == "decoy") then ((not _T(sees)) or (d > 7)) else (d < 6)))) then
act(G, p.n, "item")
end
leave(p)
if (_T(p.torch) and (not _T(sees) or (d > 6))) then
act(G, p.n, "torch")
end
if ((d < 7) and not _T(a.drop)) then
local b = near(G, p)
if (_T(b) and (b.k == "gate")) then
local q = G.M.gates[b.i]
local x = mid(q.x)
local z = mid(q.z)
if (((hyp((h.x - x), (h.z - z)) > 1.8) and ((((h.x - x) * (p.x - x)) + ((h.z - z) * (p.z - z))) < 0)) and (G.r() < 0.06)) then
act(G, p.n, "use", true)
p.use = false
end
end
end
if ((a.t <= 0) or not _T(a.f)) then
a.t = 0.45
local hf = field(G, tile(h.x), tile(h.z), true)
local mf = field(G, tile(p.x), tile(p.z), false)
local best = -1000000000
local bx = 0
local bz = 0
for z = 0, _ceil1(H) do
for x = 0, _ceil1(W) do
local m = mf[id(x, z)]
local q = (if (hf[id(x, z)] < 0) then 40 else hf[id(x, z)])
if (((m < 1) or (m > 16)) or ((q - m) < 1)) then
continue
end
local s = ((q - (m * 0.55)) + (G.r() * 2))
if (G.M.g[id(x, z)] == HOLE) then
continue
end
if (s > best) then
best = s
bx = x
bz = z
end
end
end
a.f = (if (best > -100000000) then field(G, bx, bz, false) else nil)
end
if (_T(a.f) and _T(follow(G, p, a.f, dt))) then
a.t = 0
else
if not _T(a.f) then
local l = (if _T(d) then d else 1)
move(G, p, ((p.x - h.x) / l), ((p.z - h.z) / l), dt)
end
end
a.job = nil
do return  end
end
if ((not _T(p.torch) and (p.dark <= 0)) and (d > 9)) then
act(G, p.n, "torch")
end
if ((_T(a.job) and (a.job.k == "rune")) and ((G.runes[a.job.i] >= 1) or _T(G.power))) then
a.job = nil
end
if ((_T(a.job) and (a.job.k == "cage")) and (G.p[a.job.i].st ~= "caged")) then
a.job = nil
end
if (not _T(a.job) or (a.t <= 0)) then
a.t = (1.5 + G.r())
local mates = _filter(G.p, function(o)
return (((o.role == "run") and (o.st == "run")) and (o ~= p))
end)
local stuck = _filter(G.p, function(o)
return (((o.st == "caged") and (dist(h, o) > 9)) and (not _some(mates, function(m)
return (if ((_T(m.ai.job) and (m.ai.job.k == "cage")) and (m.ai.job.i == o.n)) then (dist(m, o) < dist(p, o)) else (if (_T(m.ai.job) and (m.ai.job.k == "cage")) then (m.ai.job.i == o.n) else (if _T(m.ai.job) then (m.ai.job.k == "cage") else m.ai.job)))
end)))
end)
local job = nil
if _T(stuck.n) then
local o = _sort(stuck, function(x, y)
return (dist(p, x) - dist(p, y))
end)[0]
if (((dist(p, o) / 5) + o.cageT) < (CAGE + 4)) then
job = { k = "cage", i = o.n, x = o.x, z = o.z }
end
end
if (not _T(job) and _T(G.power)) then
local e = _sort(_map(G.M.exits, function(q, i)
return { k = "exit", i = i, x = q.x, z = q.z, q = q }
end), function(x, y)
return (((dist(p, x) - (dist(h, x) * 0.5)) - (G.exits[x.i] * 9)) - ((dist(p, y) - (dist(h, y) * 0.5)) - (G.exits[y.i] * 9)))
end)[0]
job = e
end
if not _T(job) then
if (_T(a.job) and (a.job.k == "rune")) then
job = a.job
else
local l = _filter(_map(G.M.runes, function(q, i)
return { k = "rune", i = i, x = q.x, z = q.z, s = ((((dist(p, q) + (_filter(mates, function(m)
return (if (_T(m.ai.job) and (m.ai.job.k == "rune")) then (m.ai.job.i == i) else (if _T(m.ai.job) then (m.ai.job.k == "rune") else m.ai.job))
end).n * 16)) - (dist(h, q) * 0.45)) - (G.runes[i] * 14)) + (G.r() * 6)) }
end), function(q)
return (G.runes[q.i] < 1)
end)
job = _sort(l, function(x, y)
return (x.s - y.s)
end)[0]
end
end
if (_T(job) and (((not _T(a.job) or (job.k ~= a.job.k)) or (job.i ~= a.job.i)) or not _T(a.f))) then
a.job = job
a.f = nil
end
end
local j = a.job
if not _T(j) then
do return  end
end
if (not _T(a.f) or (a.gt < G.t)) then
a.gt = (G.t + 1.2)
local open = ((j.k == "exit") and (G.exits[j.i] >= 1))
a.f = field(G, tile(j.x), tile(j.z), false, (not _T(open)))
end
if (p.rune >= 0) then
do return  end
end
if _T(follow(G, p, a.f, dt)) then
p.a = math.atan2((j.x - p.x), (j.z - p.z))
if (j.k == "rune") then
act(G, p.n, "use", true)
end
p.use = true
end
end
hunt = function(G, p, dt)
local a = p.ai
local I = HUNTERS[G.hunter]
a.t -= dt
if (p.slow > 0) then
do return  end
end
local best = nil
local bd = 1000000000
do local _a36, _i36 = G.p, -1
while true do _i36 += 1 if _i36 >= _a36.n then break end
local o = _a36[_i36]
if ((((o.role == "run") and (o.st == "run")) and (o.safe <= 0)) and not ((a.skip == o.n) and (G.t < a.skipT))) then
local d = dist(o, p)
local see = (if _T(o.torch) then (I.see * (0.72 + (math.min(6, G.level) * 0.06))) else (5 + (math.min(6, G.level) * 0.3)))
if (((d < see) and ((d < 2.2) or _T(spots(G, p, o.x, o.z)))) or (((G.reveal > 0) and _T(o.torch)) and (d < 30))) then
local w = (d + (if (a.who == o.n) then -4 else 0))
if (w < bd) then
bd = w
best = o
end
end
end
end end
do local _a37, _i37 = G.fx, -1
while true do _i37 += 1 if _i37 >= _a37.n then break end
local f = _a37[_i37]
if (f.k == "decoy") then
local d = hyp((f.x - p.x), (f.z - p.z))
if (d < 1.7) then
f.t = 0
say(G, "fooled", { x = f.x, z = f.z })
a.seen = nil
else
if ((((d < I.see) and (d < bd)) and ((not _T(best) or _T(best.torch)) or (bd > 5))) and _T(spots(G, p, f.x, f.z))) then
if (not _T(a.fake) or (a.ft < G.t)) then
a.ft = (G.t + 0.5)
a.fake = field(G, tile(f.x), tile(f.z), true)
end
follow(G, p, a.fake, dt)
a.goal = nil
do return  end
end
end
end
end end
if ((G.hunter == "mimic") and (p.hide > 0)) then
if ((_T(best) and (dist(best, p) < 2.8)) and (p.grab <= 0)) then
p.a = math.atan2((best.x - p.x), (best.z - p.z))
act(G, p.n, "grab")
end
p.mv = 0
do return  end
end
if _T(best) then
a.who = best.n
a.seen = { x = best.x, z = best.z }
a.lost = 0
local d = dist(best, p)
local here = field(G, tile(best.x), tile(best.z), true)[id(tile(p.x), tile(p.z))]
a.stall = (if ((d < 6) and ((here < 0) or ((here * T) > ((d * 2.5) + 4)))) then ((if _T(a.stall) then a.stall else 0) + dt) else 0)
if (a.stall > 1.6) then
a.stall = 0
a.skip = best.n
a.skipT = (G.t + 7)
a.seen = nil
a.go = nil
a.who = nil
a.goal = nil
a.f = nil
do return  end
end
if ((d < 1.75) and (p.grab <= 0)) then
p.a = math.atan2((best.x - p.x), (best.z - p.z))
act(G, p.n, "grab")
end
if ((p.cd <= 0) and _T((if (G.hunter == "hound") then (((d < 6.5) and (d > 2.5)) and free(G, p.x, p.z, best.x, best.z, true)) else (if (G.hunter == "moth") then (if ((d < 9) and _T(best.torch)) then (G.r() < dt) else ((d < 9) and best.torch)) else false)))) then
p.a = math.atan2((best.x - p.x), (best.z - p.z))
act(G, p.n, "power")
end
if ((d < 5) and _T(free(G, p.x, p.z, best.x, best.z, true))) then
move(G, p, (best.x - p.x), (best.z - p.z), dt)
a.f = nil
do return  end
end
if ((a.t <= 0) or not _T(a.f)) then
a.t = 0.3
local f = field(G, tile(best.x), tile(best.z), true)
a.f = (if (f[id(tile(p.x), tile(p.z))] < 0) then a.f else f)
end
if _T(a.f) then
follow(G, p, a.f, dt)
end
a.goal = nil
do return  end
end
if _T(a.seen) then
a.lost += dt
if (a.lost < 5) then
if not _T(a.go) then
a.go = field(G, tile(a.seen.x), tile(a.seen.z), true)
end
if not _T(follow(G, p, a.go, dt)) then
do return  end
end
end
a.seen = nil
a.go = nil
a.who = nil
a.goal = nil
end
if ((G.hunter == "warden") and (p.cd <= 0)) then
act(G, p.n, "power")
end
if (_T(G.noise) and ((G.t - G.noise.t) < 2)) then
a.goal = field(G, tile(G.noise.x), tile(G.noise.z), true)
G.noise = nil
a["until"] = (G.t + 12)
end
if (not _T(a.goal) or (G.t > a["until"])) then
local l = _join(_filter(G.M.runes, function(q, i)
return ((G.runes[i] < 1) and (not _T(G.power)))
end), (if _T(G.power) then G.M.exits else { n = 0 }), (if (G.r() < 0.3) then G.M.cages else { n = 0 }))
local o = l[_trunc((G.r() * l.n))]
a.goal = field(G, tile(o.x), tile(o.z), true, true)
a["until"] = (G.t + 14)
end
if _T(follow(G, p, a.goal, dt)) then
if ((G.hunter == "mimic") and (p.cd <= 0)) then
if (G.r() < 0.35) then
act(G, p.n, "power")
p.hide = 5.5
a.goal = nil
do return  end
end
p.cd = 6
end
a.wait = ((if _T(a.wait) then a.wait else 0) + dt)
p.a += (dt * 2.2)
if (a.wait > 1.1) then
a.wait = 0
a.goal = nil
end
end
end
C = {  }
T = 2.2
RW = 5
RH = 4
W = ((RW * 6) + 1)
H = ((RH * 6) + 1)
WALL = 1
HOLE = 2
GATE = 3
SOLID = 4
EXIT = 5
SP = { run = 5, boost = 6.6 }
NEED = 5
PICKS = 12
CAGE = 45
R = 0.42
HUNTERS = { warden = { n = "The Warden", sp = 5.5, see = 22, p = "BELL", cd = 24, d = "Rings a bell that shows every lit torch through the walls" }, hound = { n = "The Hound", sp = 5.6, see = 17, p = "POUNCE", cd = 11, d = "The fastest one. Leaps forward and grabs whoever it hits" }, moth = { n = "The Moth", sp = 5.35, see = 27, p = "GUST", cd = 20, d = "Sees light from far away, and blows out every torch near it" }, mimic = { n = "The Mimic", sp = 5.6, see = 23, p = "HIDE", cd = 15, d = "Turns into a treasure chest and waits. Grabs from further away when it jumps out" } }
ITEMS = { smoke = "A cloud the hunter can't see through, and it slows it down", decoy = "Drops a torch that keeps burning, to fool the hunter", dash = "Run much faster for 3 seconds" }
KINDS = { [0] = "smoke", "decoy", "dash", n = 3 }
THEMES = 4
id = function(x, z)
return ((z * W) + x)
end
mid = function(q)
return ((q + 0.5) * T)
end
tile = function(v)
return math.floor((v / T))
end
hyp = _hypot
say = function(G, k, o)
return _push(G.ev, _merge(o, { k = k }))
end
smoky = function(G, x, z)
return _some(G.fx, function(f)
return ((f.k == "smoke") and (hyp((f.x - x), (f.z - z)) < 3.4))
end)
end
spots = function(G, h, x, z)
return (if _T(clear(G, h.x, h.z, x, z)) then (not _some(G.fx, function(f)
if (f.k ~= "smoke") then
do return false end
end
local dx = (x - h.x)
local dz = (z - h.z)
local l = (if _T(((dx * dx) + (dz * dz))) then ((dx * dx) + (dz * dz)) else 1)
local t = math.max(0, math.min(1, ((((f.x - h.x) * dx) + ((f.z - h.z) * dz)) / l)))
do return (hyp(((h.x + (dx * t)) - f.x), ((h.z + (dz * t)) - f.z)) < 2.7) end
end)) else clear(G, h.x, h.z, x, z))
end
speed = function(G, p)
if (p.role == "hunt") then
local h = HUNTERS[G.hunter]
if (p.hide > 0) then
do return 1.6 end
end
local fog = (if _T(smoky(G, p.x, p.z)) then 0.5 else 1)
do return (fog * (if (p.dash > 0) then 12.5 else (if (p.slow > 0) then (if (G.t < 6) then 0 else 2.2) else ((h.sp * (if _T(p.bot) then (0.93 + (math.min(6, G.level) * 0.015)) else 1)) * (if (G.t > 240) then 1.08 else 1))))) end
end
do return (if (p.fast > 0) then SP.boost else SP.run) end
end
hunterOf = function(G)
return _find(G.p, function(p)
return (p.role == "hunt")
end)
end
dist = function(a, b)
return hyp((a.x - b.x), (a.z - b.z))
end
ask = function(G)
local o = { n = 0 }
while (o.n < 4) do
local k = _trunc((G.r() * 12))
if not _includes(o, k) then
_push(o, k)
end
end
do return { g = o[_trunc((G.r() * 4))], o = o } end
end
leave = function(p)
p.rune = -1
p.q = nil
end
D4 = { [0] = { [0] = 1, 0, n = 2 }, { [0] = -1, 0, n = 2 }, { [0] = 0, 1, n = 2 }, { [0] = 0, -1, n = 2 }, n = 4 }
free = function(G, ax, az, bx, bz, hunt)
local d = hyp((bx - ax), (bz - az))
local n = math.ceil((d / 0.4))
local r = (if _T(hunt) then 0.6 else 0.48)
for i = 0, n do
local x = (ax + (((bx - ax) * i) / n))
local z = (az + (((bz - az) * i) / n))
do local _a38, _i38 = { [0] = { [0] = r, r, n = 2 }, { [0] = -r, r, n = 2 }, { [0] = r, -r, n = 2 }, { [0] = -r, -r, n = 2 }, n = 4 }, -1
while true do _i38 += 1 if _i38 >= _a38.n then break end
local a = _a38[_i38][0]
local b = _a38[_i38][1]
if _T(solid(G, tile((x + a)), tile((z + b)), hunt)) then
do return false end
end
end end
end
do return true end
end
C.ITEMS = ITEMS
C.THEMES = THEMES
C.smoky = smoky
C.spots = spots
C.T = T
C.W = W
C.H = H
C.R = R
C.NEED = NEED
C.PICKS = PICKS
C.CAGE = CAGE
C.HUNTERS = HUNTERS
C.SP = SP
C.WALL = WALL
C.HOLE = HOLE
C.GATE = GATE
C.SOLID = SOLID
C.EXIT = EXIT
C.id = id
C.mid = mid
C.tile = tile
C.dungeon = dungeon
C.round = round
C.act = act
C.step = step
C.move = move
C.near = near
C.clear = clear
C.solid = solid
C.slide = slide
C.speed = speed
C.field = field
C.hunterOf = hunterOf
C.dist = dist
C.leave = leave
return C
