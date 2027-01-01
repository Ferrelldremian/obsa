--!strict-off
-- Made by tools/translate.mjs from games/skyhook/. Don't edit this file: change the JavaScript and run it again.
local function _T(v) return v ~= nil and v ~= false and v ~= 0 and v ~= "" end
local function _S(v) if v == 0 then return "0" end return tostring(v) end
local function _trunc(v) return if v < 0 then math.ceil(v) else math.floor(v) end
local function _round(v) return math.floor(v + 0.5) end
local function _ceil1(v) return math.ceil(v) - 1 end
local function _hypot(a, b, c) if c then return math.sqrt(a * a + b * b + c * c) end return math.sqrt(a * a + b * b) end
local function _merge(a, b) local o = {} if a then for k, v in pairs(a) do o[k] = v end end for k, v in pairs(b) do o[k] = v end return o end
local function _push(a, v) a[a.n] = v a.n += 1 end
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
local C, hyp, clamp, PI, FOE, maker, CR, CT, hull, nose, tail, jumper, gala, chase, runway, belly, roof, planes, captain, fall
local jack, ev, hookOn, rand, wrap, wake, buckets, next, die, overlaps, hit, slide, move, rayBox, inv, ray, see, EYE, look, hookFire
local noise, spot, takedown, factor, hurt, dead, ouch, boom, zap, shoot, reload, shot, foeShot, ring, mark, ground, face, go, fallDown, pick
local think, jet, raptor, setMode, pair, boss, ace, deuce, heli, walker, foreman, twin, vale, rider, riding, flying, hazards, falling
maker = function()
local W = { boxes = { n = 0 }, decor = { n = 0 }, hooks = { n = 0 }, foes = { n = 0 }, tapes = { n = 0 }, items = { n = 0 }, steps = { n = 0 }, groups = { [""] = { x = 0, y = 0, z = 0 } }, killY = -14, sky = 0, lamps = { n = 0 }, lasers = { n = 0 }, cars = { n = 0 }, guns = { [0] = "pistol", n = 1 } }
W.B = function(x, y, z, w, h, d, c, k, o)
if k == nil then k = 0 end
if o == nil then o = {  } end
local b = { x0 = (x - (w / 2)), x1 = (x + (w / 2)), y0 = y, y1 = (y + h), z0 = (z - (d / 2)), z1 = (z + (d / 2)), c = c, k = k, g = (if _T(W.groups[(if _T(o.g) then o.g else "")]) then W.groups[(if _T(o.g) then o.g else "")] else (function() W.groups[o.g] = { x = 0, y = 0, z = 0, n = o.g } return W.groups[o.g] end)()), gn = (if _T(o.g) then o.g else ""), ghost = (not not _T(o.ghost)), id = o.id }
_push(W.boxes, b)
do return b end
end
W.D = function(x, y, z, w, h, d, c, k, rx, ry, rz, g)
if k == nil then k = 0 end
if rx == nil then rx = 0 end
if ry == nil then ry = 0 end
if rz == nil then rz = 0 end
if g == nil then g = "" end
W.groups[g] = (if _T(W.groups[g]) then W.groups[g] else { x = 0, y = 0, z = 0, n = g })
_push(W.decor, { x = x, y = y, z = z, w = w, h = h, d = d, c = c, k = k, rx = rx, ry = ry, rz = rz, gn = g })
end
W.H = function(x, y, z, to, o)
if o == nil then o = {  } end
local h = { x = x, y = y, z = z, to = to, g = (if _T(W.groups[(if _T(o.g) then o.g else "")]) then W.groups[(if _T(o.g) then o.g else "")] else (function() W.groups[o.g] = { x = 0, y = 0, z = 0, n = o.g } return W.groups[o.g] end)()), on = (not _T(o.off)), id = o.id, reach = (if _T(o.reach) then o.reach else 46) }
_push(W.hooks, h)
do return h end
end
W.F = function(kind, x, y, z, tag, o)
if o == nil then o = {  } end
return _push(W.foes, _merge(o, { kind = kind, x = x, y = y, z = z, tag = tag }))
end
W.T = function(x, y, z, id, g)
return _push(W.tapes, { x = x, y = y, z = z, id = id, g = (if _T(W.groups[(if _T(g) then g else "")]) then W.groups[(if _T(g) then g else "")] else (function() W.groups[g] = { x = 0, y = 0, z = 0, n = g } return W.groups[g] end)()) })
end
W.I = function(x, y, z, kind)
return _push(W.items, { x = x, y = y, z = z, kind = kind })
end
W.L = function(x0, y, z0, x1, z1, o)
if o == nil then o = {  } end
return _push(W.lasers, { x0 = x0, z0 = z0, x1 = x1, z1 = z1, y = y, h = (if _T(o.h) then o.h else 0), on = true, t = (if _T(o.t) then o.t else 0), up = (if _T(o.up) then o.up else 0), off = (if _T(o.off) then o.off else 0), move = (if _T(o.move) then o.move else 0), dz = 0 })
end
W.S = function(o)
_push(W.steps, o)
do return o end
end
do return W end
end
hull = function(W, x, y, z0, len, w, c, c2, g)
W.B(x, (y - 3), (z0 - (len / 2)), w, 3, len, c, 8, { g = g })
W.D(x, (y - 6), (z0 - (len / 2)), (w + 5), 5, (len - 2), c, 8, 0, 0, 0, g)
do local _a1, _i1 = { [0] = -1, 1, n = 2 }, -1
while true do _i1 += 1 if _i1 >= _a1.n then break end
local s = _a1[_i1]
W.D((x + (s * ((w / 2) + 0.85))), (y - 1.95), (z0 - (len / 2)), 3.6, 3.6, (len - 0.6), c, 8, 0, 0, (PI / 4), g)
end end
W.D(x, (y - 9), (z0 - (len / 2)), (w - 1), 3, (len - 6), c2, 8, 0, 0, 0, g)
do local _a2, _i2 = { [0] = -1, 1, n = 2 }, -1
while true do _i2 += 1 if _i2 >= _a2.n then break end
local s = _a2[_i2]
W.D((x + (s * ((w / 2) + 2.52))), (y - 5.2), (z0 - (len / 2)), 0.1, 0.7, (len - 12), c2, 0, 0, 0, 0, g)
end end
end
nose = function(W, x, y, z, w, c, c2, g)
W.D(x, (y - 4.2), (z - 3), (w + 2.6), 6.6, 8, c, 8, 0, 0, 0, g)
W.D(x, (y - 4.8), (z - 8), (w - 0.6), 5, 7, c, 8, 0, 0, 0, g)
W.D(x, (y - 5.4), (z - 12), (w - 4), 3.2, 4, c2, 8, 0, 0, 0, g)
W.D(x, (y - 2.5), (z - 5.4), (w - 1.4), 2.1, 5, "#1d3246", 9, -0.42, 0, 0, g)
end
tail = function(W, x, y, z, k, c, c2, g)
W.D(x, (y + (5 * k)), (z - (4 * k)), (0.8 * k), (11 * k), (8 * k), c, 8, -0.3, 0, 0, g)
W.D(x, (y + (9.6 * k)), (z - (1.8 * k)), (1 * k), (3 * k), (6.4 * k), c2, 0, -0.3, 0, 0, g)
W.D(x, (y + (1 * k)), (z - (3 * k)), (20 * k), (0.5 * k), (4.6 * k), c, 8, 0, 0, 0, g)
end
jumper = function(W, n, x, y, z, c, c2, o)
if o == nil then o = {  } end
local g = (_S("p") .. _S(n))
local L = (if _T(o.len) then o.len else 26)
local w = (if _T(o.w) then o.w else 6)
hull(W, x, y, (z + (L / 2)), L, w, c, c2, g)
nose(W, x, y, (z - (L / 2)), w, c, c2, g)
do local _a3, _i3 = { [0] = -1, 1, n = 2 }, -1
while true do _i3 += 1 if _i3 >= _a3.n then break end
local s = _a3[_i3]
W.D((x + (s * 4.6)), (y + 1.9), ((z + (L / 2)) - 1.6), 0.5, 5.4, 4, c, 8, -0.3, 0, (s * -0.2), g)
W.D((x + (s * 5.1)), (y + 4.5), ((z + (L / 2)) - 0.7), 0.6, 1.5, 3.4, c2, 0, -0.3, 0, (s * -0.2), g)
end end
W.D(x, (y - 0.9), ((z + (L / 2)) - 1.4), 13, 0.4, 3.4, c, 8, 0, 0, 0, g)
W.B(x, (y - 0.7), z, (w + 26), 0.7, 7, c, 8, { g = g })
do local _a4, _i4 = { [0] = -1, 1, n = 2 }, -1
while true do _i4 += 1 if _i4 >= _a4.n then break end
local s = _a4[_i4]
W.D((x + (s * 8.4)), (y - 2), (z - 1.4), 2.2, 2.2, 6, c2, 8, 0, 0, 0, g)
W.D((x + (s * 8.4)), (y - 2), (z - 4.6), 1.5, 1.5, 0.5, "#20222c", 0, 0, 0, 0, g)
W.B((x + (s * ((w / 2) + 12.2))), y, z, 1, 0.06, 6.6, c2, 0, { g = g, ghost = true })
end end
W.H(x, (y + 1.6), ((z + (L / 2)) - 1.2), { [0] = x, y, ((z + (L / 2)) - 4), n = 3 }, { g = g, id = g, reach = 60 })
W.D(x, (y + 0.7), ((z + (L / 2)) - 1.2), 0.22, 1.5, 0.22, "#ffd23f", 3, 0, 0, 0, g)
W.planes = (if _T(W.planes) then W.planes else { n = 0 })
_push(W.planes, { n = g, x = x, y = y, z = z, L = L, w = w, sink = (if o.sink ~= nil then o.sink else 15), t = -1, sway = (if _T(o.sway) then o.sway else 0) })
do return g end
end
gala = function()
local W = maker()
local B = W.B
local D = W.D
local H = W.H
local F = W.F
local T = W.T
local S = W.S
local I = W.I
W.id = "gala"
W.sky = 5
W.spawn = { [0] = 0, 0, -3, 0, n = 4 }
W.killY = -12
W.guns = { [0] = "pistol", n = 1 }
local stone = "#cfc4d8"
local dark = "#2b2a45"
local gold = "#ffd23f"
local wall = "#e8dccb"
local red = "#a8324a"
B(0, -8, -22, 46, 8, 48, "#5d6a7a", 1)
D(0, 0.03, -22, 6, 0.06, 44, "#e8dccb", 1)
do local _a5, _i5 = { [0] = -1, 1, n = 2 }, -1
while true do _i5 += 1 if _i5 >= _a5.n then break end
local q = _a5[_i5]
D((q * 13), 0.04, -22, 18, 0.08, 40, "#3f7f5a", 0)
B((q * 22.6), 0, -22, 0.8, 1.1, 48, stone, 1)
end end
B(0, 0, 1.6, 46, 1.1, 0.8, stone, 1)
B(0, 0, -22, 5.6, 0.7, 5.6, stone, 1)
B(0, 0.7, -22, 2, 1.5, 2, stone, 1)
D(0, 2.4, -22, 3, 0.3, 3, stone, 0)
D(0, 0.74, -22, 4.8, 0.06, 4.8, "#6fd0e0", 4)
local hedge = function(x, z, w, d)
B(x, 0, z, w, 1.5, d, "#2f6b4a", 0)
end
hedge(-7, -9, 6, 1.4)
hedge(7, -9, 6, 1.4)
hedge(-8, -16, 1.4, 6)
hedge(8, -16, 1.4, 6)
hedge(-13, -24, 7, 1.4)
hedge(13, -24, 7, 1.4)
hedge(-7, -31, 6, 1.4)
hedge(7, -31, 6, 1.4)
hedge(-16, -33, 1.4, 6)
hedge(16, -33, 1.4, 6)
do local _a6, _i6 = { [0] = -1, 1, n = 2 }, -1
while true do _i6 += 1 if _i6 >= _a6.n then break end
local q = _a6[_i6]
do local _a7, _i7 = { [0] = -5, -20, -36, n = 3 }, -1
while true do _i7 += 1 if _i7 >= _a7.n then break end
local z = _a7[_i7]
B((q * 4.4), 0, z, 0.4, 2.6, 0.4, dark, 0)
D((q * 4.4), 2.8, z, 0.7, 0.6, 0.7, "#ffdf9a", 4)
end end
end end
B(0, -8, -84, 46, 8, 80, "#5d6a7a", 1)
do local _a8, _i8 = { [0] = -1, 1, n = 2 }, -1
while true do _i8 += 1 if _i8 >= _a8.n then break end
local q = _a8[_i8]
B((q * 11.5), 0, -44, 17, 8, 0.8, wall, 1)
B((q * 19.6), 0, -57, 0.8, 8, 26, wall, 1)
for i = 0, _ceil1(3) do
D((q * (6.6 + (i * 4.6))), 4, -43.5, 2.4, 4.4, 0.12, "#ffcf87", 4)
D((q * (6.6 + (i * 4.6))), 4, -43.4, 0.2, 4.4, 0.14, dark, 0)
end
D((q * 3.4), 3.6, -42.8, 0.9, 7.2, 0.9, "#fff6ea", 0)
end end
B(0, 4.6, -44, 6, 3.4, 0.8, wall, 1)
D(0, 8.3, -43.4, 42, 0.7, 1.4, gold, 0)
B(0, 8, -57, 40, 0.5, 27, "#d8c6b4", 1)
D(0, 0.03, -57, 38, 0.04, 25, "#7a2438", 0)
D(0, 0.05, -56, 5, 0.04, 25, gold, 0)
D(0, 0.06, -56, 4.4, 0.05, 25, red, 0)
do local _a9, _i9 = { [0] = -1, 1, n = 2 }, -1
while true do _i9 += 1 if _i9 >= _a9.n then break end
local q = _a9[_i9]
do local _a10, _i10 = { [0] = -50, -64, n = 2 }, -1
while true do _i10 += 1 if _i10 >= _a10.n then break end
local z = _a10[_i10]
B((q * 8), 0, z, 1.3, 8, 1.3, "#fff6ea", 0)
D((q * 8), 0.4, z, 1.8, 0.8, 1.8, gold, 0)
D((q * 8), 7.6, z, 1.8, 0.8, 1.8, gold, 0)
end end
end end
do local _a11, _i11 = { [0] = { [0] = -13, -51, n = 2 }, { [0] = 13, -51, n = 2 }, { [0] = -13, -62, n = 2 }, { [0] = 13, -62, n = 2 }, { [0] = -4.4, -57, n = 2 }, { [0] = 4.4, -57, n = 2 }, n = 6 }, -1
while true do _i11 += 1 if _i11 >= _a11.n then break end
local x = _a11[_i11][0]
local z = _a11[_i11][1]
B(x, 0, z, 3.4, 1.05, 2, "#5a3424", 2)
D(x, 1.08, z, 3.1, 0.08, 1.7, "#1f7a58", 0)
D((x + 0.6), 1.2, z, 0.5, 0.2, 0.3, red, 0)
D((x - 0.7), 1.18, (z + 0.3), 0.3, 0.14, 0.3, gold, 0)
end end
do local _a12, _i12 = { [0] = -50, -57, -64, n = 3 }, -1
while true do _i12 += 1 if _i12 >= _a12.n then break end
local z = _a12[_i12]
D(0, 7, z, 2.2, 0.3, 2.2, gold, 0)
D(0, 6.6, z, 1.6, 0.5, 1.6, "#fff0c4", 4)
end end
do local _a13, _i13 = { [0] = -1, 1, n = 2 }, -1
while true do _i13 += 1 if _i13 >= _a13.n then break end
local q = _a13[_i13]
B((q * 11.4), 0, -70, 17.2, 8, 0.8, wall, 1)
end end
B(0, 4, -70, 5.8, 4, 0.8, wall, 1)
D(0, 4.1, -69.5, 5, 0.3, 0.2, gold, 0)
do local _a14, _i14 = { [0] = -1, 1, n = 2 }, -1
while true do _i14 += 1 if _i14 >= _a14.n then break end
local q = _a14[_i14]
B((q * 3.4), 0, -83, 0.8, 5, 26, "#4a4668", 1)
D((q * 2.95), 2.4, -83, 0.08, 0.3, 25, "#ff5a4a", 0)
end end
B(0, 4.6, -83, 7.6, 0.5, 26, "#4a4668", 1)
D(0, 0.03, -83, 6, 0.05, 26, "#3a3a58", 1)
for i = 0, _ceil1(4) do
D(0, 4.5, (-74 - (i * 6)), 1.6, 0.12, 0.5, "#bfe6ff", 4)
end
W.L(-3, 0.5, -74, 3, -74, { up = 1.6, off = 1.5 })
W.L(-3, 1.3, -74, 3, -74, { up = 1.6, off = 1.5 })
W.L(-3, 0.45, -78.4, 3, -78.4)
W.L(-3, 0.5, -82, 3, -82, { up = 1.1, off = 1.2, t = 0.6 })
W.L(-3, 1.3, -82, 3, -82, { up = 1.1, off = 1.2, t = 0.6 })
W.L(-3, 0.5, -86, 3, -86, { move = 2.6 })
W.L(-3, 0.45, -91, 3, -91)
W.L(-3, 1.3, -93, 3, -93, { up = 1, off = 1.1 })
W.L(-3, 0.5, -93, 3, -93, { up = 1, off = 1.1 })
do local _a15, _i15 = { [0] = -1, 1, n = 2 }, -1
while true do _i15 += 1 if _i15 >= _a15.n then break end
local q = _a15[_i15]
B((q * 9.6), 0, -96, 11.8, 9, 0.8, wall, 1)
B((q * 15.4), 0, -109, 0.8, 9, 27, wall, 1)
B((q * 10.6), 0, -122.4, 9.4, 9, 0.8, wall, 1)
do local _a16, _i16 = { [0] = -102, -116, n = 2 }, -1
while true do _i16 += 1 if _i16 >= _a16.n then break end
local z = _a16[_i16]
B((q * 9), 0, z, 1.5, 9, 1.5, "#fff6ea", 0)
D((q * 9), 0.5, z, 2.1, 1, 2.1, gold, 0)
end end
D((q * 14.9), 4.5, -109, 0.12, 4, 18, "#ffcf87", 4)
end end
B(0, 4.6, -96, 7.6, 4.4, 0.8, wall, 1)
B(0, 9, -109, 31.6, 0.5, 27.6, "#d8c6b4", 1)
D(0, 0.03, -109, 30, 0.05, 26, "#2f3358", 1)
D(0, 0.06, -109, 14, 0.05, 14, gold, 0, 0, 0.785)
D(0, 0.08, -109, 13, 0.05, 13, "#3d4270", 1, 0, 0.785)
B(0, 0, -109, 2, 1, 2, dark, 1)
D(0, 1.05, -109, 1.6, 0.1, 1.6, "#bfe6ff", 4)
B(0, 0, -122.4, 12, 9, 0.4, "#bfe6ff", 9, { g = "glass" })
for i = 0, _ceil1(5) do
D((-4.8 + (i * 2.4)), 4.5, -122.1, 0.16, 9, 0.2, dark, 0, 0, 0, 0, "glass")
end
I(0, 1.7, -109, "plan")
B(0, -1, -127, 13, 1, 9, stone, 1)
do local _a17, _i17 = { [0] = -1, 1, n = 2 }, -1
while true do _i17 += 1 if _i17 >= _a17.n then break end
local q = _a17[_i17]
B((q * 6.2), 0, -127, 0.5, 1, 9, stone, 1)
end end
H(0, 3.4, -146, { [0] = 0, -5, -176, n = 3 }, { id = "wire", off = true, reach = 60 })
D(0, 3.9, -146, 0.3, 1, 0.3, dark)
D(0, -1.2, -161, 0.1, 0.1, 33, dark, 0, -0.27)
B(0, -6, -180, 12, 1, 12, "#5d6a7a", 5)
D(0, -4.3, -183, 0.8, 1.3, 2.6, gold, 0)
D(0, -4.7, -181.6, 0.3, 1, 1, dark, 0)
D(0, -4.7, -184.4, 0.3, 1, 1, dark, 0)
D(0, -3.6, -183.7, 1.4, 0.1, 0.1, dark, 0)
F("tin", -8, 0, -13, "out", { patrol = { [0] = { [0] = -10, -12, n = 2 }, { [0] = -10, -20, n = 2 }, { [0] = -5, -20, n = 2 }, { [0] = -5, -12, n = 2 }, n = 4 } })
F("tin", 10, 0, -28, "out", { patrol = { [0] = { [0] = 11, -28, n = 2 }, { [0] = 3, -28, n = 2 }, { [0] = 3, -17, n = 2 }, { [0] = 11, -20, n = 2 }, n = 4 } })
F("tin", 0, 0, -39, "out", { patrol = { [0] = { [0] = -6, -39, n = 2 }, { [0] = 6, -39, n = 2 }, n = 2 } })
F("shield", -14, 0, -38, "out", { patrol = { [0] = { [0] = -19, -38, n = 2 }, { [0] = -12, -38, n = 2 }, { [0] = -12, -28, n = 2 }, { [0] = -19, -28, n = 2 }, n = 4 } })
F("tin", -10, 0, -56, "in", { patrol = { [0] = { [0] = -10, -48, n = 2 }, { [0] = -10, -66, n = 2 }, { [0] = -3, -66, n = 2 }, { [0] = -3, -48, n = 2 }, n = 4 } })
F("elite", 10, 0, -58, "in", { patrol = { [0] = { [0] = 10, -66, n = 2 }, { [0] = 10, -48, n = 2 }, { [0] = 2, -48, n = 2 }, { [0] = 2, -66, n = 2 }, n = 4 } })
F("shield", 0, 0, -67, "in")
F("tin", 16, 0, -56, "in", { patrol = { [0] = { [0] = 17, -48, n = 2 }, { [0] = 17, -66, n = 2 }, n = 2 } })
do local _a18, _i18 = { [0] = { [0] = -3, -47, n = 2 }, { [0] = 3, -47, n = 2 }, { [0] = 0, -49, n = 2 }, n = 3 }, -1
while true do _i18 += 1 if _i18 >= _a18.n then break end
local x = _a18[_i18][0]
local z = _a18[_i18][1]
F("elite", x, 0, z, "alarm")
end end
F("ace", -8, 0, -118, "duo")
F("deuce", 8, 0, -118, "duo")
T(-20, 0.9, -8, "t11")
T(17, 0.9, -67.6, "t12")
I(-18, 0.8, -20, "health")
I(-17, 0.8, -67, "health")
I(-13, 0.8, -98.4, "health")
I(13, 0.8, -98.4, "health")
I(13, 0.8, -119, "health")
I(-13, 0.8, -119, "health")
S({ goal = "Get into the villa unseen", at = { [0] = 0, 0, -47, n = 3 }, r = 3, stealth = true, cp = { [0] = 0, 0, -3, 0, n = 4 }, say = { [0] = "n0", "n1", "n2", "n3", n = 4 }, wake = { [0] = "out", n = 1 }, way = { [0] = { [0] = 0, -6, n = 2 }, { [0] = 3.2, -12, n = 2 }, { [0] = 3.4, -26, n = 2 }, { [0] = 2, -34, n = 2 }, { [0] = 0, -40, n = 2 }, { [0] = 0, -47, n = 2 }, n = 6 } })
S({ goal = "Cross the casino", at = { [0] = 0, 0, -72, n = 3 }, r = 2.2, stealth = true, cp = { [0] = 0, 0, -46.4, 0, n = 4 }, say = { [0] = "n4", n = 1 }, wake = { [0] = "in", n = 1 }, way = { [0] = { [0] = 0, -50, n = 2 }, { [0] = 1, -60, n = 2 }, { [0] = 0, -69, n = 2 }, { [0] = 0, -72, n = 2 }, n = 4 } })
S({ goal = "Get past the lasers", at = { [0] = 0, 0, -98, n = 3 }, r = 2.4, cp = { [0] = 0, 0, -71.6, 0, n = 4 }, say = { [0] = "n5", n = 1 }, lasers = true, way = { [0] = { [0] = "gate", 0, -72.6, 0, n = 4 }, { [0] = 0, -76.2, n = 2 }, { [0] = "jump", 0, -79.6, n = 3 }, { [0] = "gate", 0, -80.6, 3, n = 4 }, { [0] = 0, -83.6, n = 2 }, { [0] = "gate2", 0, -84, 5, n = 4 }, { [0] = 0, -89.8, n = 2 }, { [0] = "jump", 0, -92.05, n = 3 }, { [0] = "gate", 0, -92.05, 7, n = 4 }, { [0] = 0, -96, n = 2 }, { [0] = 0, -98, n = 2 }, n = 11 } })
S({ goal = "Take the flight plan", item = "plan", cp = { [0] = 0, 0, -98, 0, n = 4 }, way = { [0] = { [0] = 0, -106.4, n = 2 }, n = 1 } })
S({ goal = "Beat Ace and Deuce", kill = "duo", boss = "duo", name = { [0] = "Ace and Deuce", "Vale's bodyguards", n = 2 }, cp = { [0] = 0, 0, -100, 0, n = 4 }, say = { [0] = "n6", "n7", n = 2 }, enter = function(G)
return ev(G, "alarm")
end, way = { [0] = { [0] = -4, -101, n = 2 }, { [0] = 4, -101, n = 2 }, { [0] = 6, -109, n = 2 }, { [0] = -6, -109, n = 2 }, n = 4 }, loop = true })
S({ goal = "Jump out and hook the wire", at = { [0] = 0, -5, -176, n = 3 }, r = 6, cp = { [0] = 0, 0, -112, 0, n = 4 }, say = { [0] = "n8", "n9", n = 2 }, enter = function(G)
G.W.groups.glass.y = -60
ev(G, "smash", { x = 0, y = 4, z = -122 })
hookOn(G, "wire")
end, way = { [0] = { [0] = 4, -112, n = 2 }, { [0] = 4, -118, n = 2 }, { [0] = 0, -127, n = 2 }, { [0] = "hook", n = 1 }, n = 4 } })
S({ goal = "", wait = 2.6, say = { [0] = "n10", n = 1 } })
W.intro = { [0] = { [0] = { [0] = -30, 14, 16, n = 3 }, { [0] = 0, 4, -40, n = 3 }, n = 2 }, { [0] = { [0] = 18, 5, -48, n = 3 }, { [0] = 0, 1, -60, n = 3 }, n = 2 }, { [0] = { [0] = 0, 3, 3, n = 3 }, { [0] = 0, 1, -14, n = 3 }, n = 2 }, n = 3 }
W.lamps = { [0] = { [0] = 0, 6, -57, "#ffd9a0", 40, n = 5 }, { [0] = 0, 3.6, -83, "#9fc4ff", 14, n = 5 }, { [0] = 0, 7, -109, "#ffdcae", 44, n = 5 }, n = 3 }
do return W end
end
chase = function()
local W = maker()
local B = W.B
local D = W.D
local F = W.F
local S = W.S
local P = 240
W.id = "chase"
W.sky = 6
W.ride = true
W.P = P
W.spawn = { [0] = 0, 0, 0, 0, n = 4 }
W.killY = -30
W.guns = { [0] = "pistol", "rifle", n = 2 }
W.half = 7.2
W.gaps = { n = 0 }
for k = -1, _ceil1(12) do
local z = (-k * P)
local broken = (k == 5)
if _T(broken) then
_push(W.gaps, { [0] = (z - 96), (z - 118), n = 2 })
B(0, -1, (z - 48), 17, 1, 96, "#6a6880", 5)
B(0, -1, (z - 179), 17, 1, 122, "#6a6880", 5)
D(0, 0.5, (z - 90), 12, 0.3, 12, "#ffd23f", 3, 0.19)
W.ramp = { [0] = (z - 84), (z - 96), n = 2 }
do local _a19, _i19 = { [0] = -1, 1, n = 2 }, -1
while true do _i19 += 1 if _i19 >= _a19.n then break end
local q = _a19[_i19]
D((q * 4), -14, (z - 107), 2, 26, 2, "#8a8fa6", 1)
end end
else
B(0, -1, (z - (P / 2)), 17, 1, P, "#6a6880", 5)
end
for i = 0, _ceil1(24) do
if not ((_T(broken) and (i > 8)) and (i < 12)) then
D(0, 0.03, ((z - (i * 10)) - 3), 0.3, 0.04, 4, "#fff1dc", 0)
do local _a20, _i20 = { [0] = -1, 1, n = 2 }, -1
while true do _i20 += 1 if _i20 >= _a20.n then break end
local q = _a20[_i20]
D((q * 8.6), 0.55, ((z - (i * 10)) - 5), 0.3, 0.5, 9.4, (if _T((i % 6)) then "#c9c0d4" else "#ff6f4f"), 0)
end end
end
end
for i = 0, _ceil1(8) do
local h = (12 + ((i * 53) % 17))
local zz = ((z - (i * 30)) - 14)
D((24 + ((i % 3) * 3)), ((h / 2) - 3), zz, 26, h, 28, (if _T((i % 2)) then "#6b4a70" else "#7c5478"), 0, 0, (((i % 3) * 0.1) - 0.1))
D((33 + ((i % 2) * 6)), (h * 0.9), (zz - 8), 24, (h * 1.3), 24, "#5a3f68", 0, 0, 0.2)
D((12.4 + (i % 2)), 1.6, (zz + 6), 1, 4, 1, "#5a3424", 0)
D((12.4 + (i % 2)), 4.6, (zz + 6), 3.4, 3.4, 3.4, (if _T((i % 2)) then "#3f7f5a" else "#4f9266"), 0, 0.2, i, 0.2)
end
D(-9.4, 3.4, (z - 40), 0.3, 7, 0.3, "#2b2a45")
D(-8.2, 6.8, (z - 40), 2.6, 0.2, 0.3, "#2b2a45")
D(-7.4, 6.6, (z - 40), 0.9, 0.2, 0.5, "#ffdf9a", 4)
D(-9.4, 3.4, (z - 160), 0.3, 7, 0.3, "#2b2a45")
D(-8.2, 6.8, (z - 160), 2.6, 0.2, 0.3, "#2b2a45")
D(-7.4, 6.6, (z - 160), 0.9, 0.2, 0.5, "#ffdf9a", 4)
if ((k % 4) == 2) then
do local _a21, _i21 = { [0] = -1, 1, n = 2 }, -1
while true do _i21 += 1 if _i21 >= _a21.n then break end
local q = _a21[_i21]
D((q * 10), 4, (z - 200), 3, 8, 40, "#5a3f68", 0)
end end
D(0, 9, (z - 200), 23, 3, 40, "#5a3f68", 0)
D(0, 7.4, (z - 200), 3, 0.1, 36, "#ffdf9a", 4)
end
end
for i = 0, _ceil1(3) do
F("biker", 0, 0, 14, "k1", { n2 = i })
end
for i = 0, _ceil1(2) do
F("biker", 0, 0, 14, "k2", { n2 = i })
end
F("van", 0, 0, -80, "k2", { n2 = 0 })
for i = 0, _ceil1(3) do
F("biker", 0, 0, 14, "k3", { n2 = i })
end
F("van", 0, 0, -80, "k3", { n2 = 0 })
F("van", 0, 0, -110, "k3", { n2 = 1 })
F("heli", 30, 16, -40, "hx")
S({ goal = "Lose them", kill = "k1", cp = { [0] = 0, 0, 0, 0, n = 4 }, say = { [0] = "o0", "o1", "o2", n = 3 }, loopz = -480, cars = 1 })
S({ goal = "Stop the van", kill = "k2", cp = { [0] = 0, 0, -240, 0, n = 4 }, say = { [0] = "o3", n = 1 }, loopz = -480, cars = 1 })
S({ goal = "The bridge is out. Hit the ramp!", reach = -1330, cp = { [0] = 0, 0, -960, 0, n = 4 }, say = { [0] = "o4", "o5", n = 2 }, cars = 1 })
S({ goal = "Stop both vans", kill = "k3", cp = { [0] = 0, 0, -1440, 0, n = 4 }, say = { [0] = "o6", n = 1 }, loopz = -1920, cars = 1 })
S({ goal = "Bring down the helicopter", kill = "hx", boss = "hx", name = { [0] = "The Kestrel", "Hook it when it drops low", n = 2 }, cp = { [0] = 0, 0, -1680, 0, n = 4 }, say = { [0] = "o7", n = 1 }, loopz = -2160 })
S({ goal = "", wait = 3, say = { [0] = "o8", "o9", n = 2 } })
W.intro = { [0] = { [0] = { [0] = -20, 6, -40, n = 3 }, { [0] = 0, 1, -6, n = 3 }, n = 2 }, { [0] = { [0] = 6, 2, -22, n = 3 }, { [0] = 0, 1, 0, n = 3 }, n = 2 }, { [0] = { [0] = 0, 3, 7, n = 3 }, { [0] = 0, 1.4, -12, n = 3 }, n = 2 }, n = 3 }
do return W end
end
runway = function()
local W = maker()
local B = W.B
local D = W.D
local H = W.H
local F = W.F
local T = W.T
local S = W.S
local I = W.I
W.id = "runway"
W.guns = { [0] = "pistol", "rifle", n = 2 }
W.sky = 0
W.spawn = { [0] = 0, 0, -3, 0, n = 4 }
W.killY = -8
B(0, -1, -150, 190, 1, 420, "#5a5a70", 5)
D(0, 0.02, -240, 26, 0.04, 260, "#3e3e52", 5)
for i = 0, _ceil1(14) do
D(0, 0.05, (-130 - (i * 17)), 0.8, 0.04, 8, "#fff1dc", 0)
end
do local _a22, _i22 = { [0] = -1, 1, n = 2 }, -1
while true do _i22 += 1 if _i22 >= _a22.n then break end
local s = _a22[_i22]
for i = 0, _ceil1(11) do
D((s * 13.6), 0.25, (-120 - (i * 24)), 0.4, 0.5, 0.4, (if _T((i % 2)) then "#ffd23f" else "#ff6f4f"), 4)
end
end end
do local _a23, _i23 = { [0] = -1, 1, n = 2 }, -1
while true do _i23 += 1 if _i23 >= _a23.n then break end
local s = _a23[_i23]
B((s * 13), 0, -14, 20, 3.4, 0.5, "#7b7f97", 6)
B((s * 3.4), 0, -14, 1, 4.2, 1, "#ffd23f", 3)
end end
D(0, 4.5, -14, 8, 0.7, 0.8, "#2b2a45", 1)
D(0, 4.5, -13.55, 5.6, 0.34, 0.06, "#ffd23f", 4)
do local _a24, _i24 = { [0] = -1, 1, n = 2 }, -1
while true do _i24 += 1 if _i24 >= _a24.n then break end
local s = _a24[_i24]
B((s * 23), 0, 6, 0.5, 3.4, 41, "#7b7f97", 6)
end end
B(-10, 0, -4, 7, 3.6, 6, "#c7533b", 7)
D(-10, 3.8, -4, 7.6, 0.4, 6.6, "#2b2a45", 1)
B(8, 0, -6, 2, 1.6, 2, CR[0], 2)
B(9.8, 0, -7, 1.6, 1.2, 1.6, CR[1], 2)
F("tin", 2, 0, -27, "gate", { sleepy = true })
B(-3, 0, -23, 2.4, 1.2, 1.2, "#ffd23f", 3)
local cont = function(x, z, r, c, y)
if y == nil then y = 0 end
return B(x, y, z, (if _T(r) then 9 else 3), 3, (if _T(r) then 3 else 9), c, 7)
end
cont(-9, -40, 0, CT[0])
cont(-9, -40, 0, CT[2], 3)
cont(8, -39, 1, CT[1])
cont(14, -52, 0, CT[3])
cont(-2, -52, 1, CT[4])
cont(-15, -58, 1, CT[1])
cont(6, -64, 0, CT[2])
cont(6, -64, 0, CT[0], 3)
cont(-7, -70, 1, CT[3])
cont(17, -70, 1, CT[4])
cont(-20, -46, 0, CT[3])
do local _a25, _i25 = { [0] = { [0] = 1, -40, n = 2 }, { [0] = 2.4, -40.4, n = 2 }, { [0] = -12, -49, n = 2 }, { [0] = 11, -61, n = 2 }, { [0] = 0, -62, n = 2 }, { [0] = -1.4, -61.6, n = 2 }, { [0] = 13, -76, n = 2 }, { [0] = -13, -77, n = 2 }, { [0] = 1, -77, n = 2 }, n = 9 }, -1
while true do _i25 += 1 if _i25 >= _a25.n then break end
local x = _a25[_i25][0]
local z = _a25[_i25][1]
B(x, 0, z, 1.3, 1.3, 1.3, CR[(_trunc(((x * 7) + 99)) % 3)], 2)
end end
do local _a26, _i26 = { [0] = -1, 1, n = 2 }, -1
while true do _i26 += 1 if _i26 >= _a26.n then break end
local s = _a26[_i26]
B((s * 26), 0, -60, 0.5, 3.4, 92, "#7b7f97", 6)
end end
F("tin", 3, 0, -47, "yard", { patrol = { [0] = { [0] = 3, -47, n = 2 }, { [0] = 3, -34, n = 2 }, n = 2 } })
F("shield", -6, 0, -60, "yard")
F("tin", 11, 0, -68, "yard")
F("elite", -2, 0, -80, "yard")
F("tin", -12, 0, -74, "yard")
F("sniper", 6, 6, -64, "yard")
F("walker", 0, 0, -86, "gk")
I(-21, 0.8, -80, "health")
I(21, 0.8, -38, "health")
I(-22, 0.8, -36, "ammo")
I(20, 0.8, -78, "ammo")
T(19, 0.9, -47, "t1")
B(0, 0, -112, 38, 8, 40, "#d9cdbb", 1)
D(0, 3.2, -91.9, 22, 6.4, 0.3, "#2b2a45", 7)
D(0, 7.1, -91.9, 38, 0.5, 0.4, "#ff6f4f", 3)
D(-13.5, 5.2, -91.8, 7, 2.2, 0.1, "#ff6f4f", 0)
do local _a27, _i27 = { [0] = -1, 1, n = 2 }, -1
while true do _i27 += 1 if _i27 >= _a27.n then break end
local s = _a27[_i27]
B((s * 18.6), 8, -112, 0.8, 0.9, 40, "#a49a8c", 1)
end end
H(0, 9.6, -92.4, { [0] = 0, 8, -95.5, n = 3 })
D(0, 8.8, -92.4, 0.25, 1.8, 0.25, "#ffd23f", 3)
B(-8, 8, -106, 5, 1.6, 3.4, "#8a8fa6", 1)
B(7, 8, -112, 4, 1.7, 5, "#8a8fa6", 1)
B(-4, 8, -121, 6, 1.5, 2, "#8a8fa6", 1)
B(12, 8, -101, 2, 1.3, 2, CR[0], 2)
F("shield", -9, 8, -112, "roof")
F("tin", 8, 8, -119, "roof")
F("sniper", 0, 8, -128, "roof")
F("drone", 0, 12, -118, "roof")
F("drone", 8, 12, -112, "roof")
I(-14, 8.8, -100, "health")
I(12, 8.8, -106, "ammo")
T(-15, 8.9, -127, "t2")
B(9, 0, -156, 3.4, 11, 3.4, "#8a8fa6", 6)
B(9, 11, -156, 6, 0.5, 6, "#ffd23f", 3)
H(9, 13.6, -154, { [0] = 9, 11.5, -155.4, n = 3 }, { id = "tower" })
D(9, 12.6, -153.6, 0.3, 2.2, 0.3, "#2b2a45", 0)
do local _a28, _i28 = { [0] = -1, 1, n = 2 }, -1
while true do _i28 += 1 if _i28 >= _a28.n then break end
local s = _a28[_i28]
D((9 + (s * 2.2)), 14, -157, 1.6, 1, 0.5, "#fff1dc", 4)
end end
local g = "go"
hull(W, 0, 17, -196, 118, 11, "#d8d3e0", "#ff6f4f", g)
tail(W, 0, 17, -198, 1.7, "#d8d3e0", "#ff6f4f", g)
D(0, 11.8, -244, 128, 1, 17, "#c4bfd0", 8, 0, 0, 0, g)
do local _a29, _i29 = { [0] = -1, 1, n = 2 }, -1
while true do _i29 += 1 if _i29 >= _a29.n then break end
local s = _a29[_i29]
do local _a30, _i30 = { [0] = 22, 42, n = 2 }, -1
while true do _i30 += 1 if _i30 >= _a30.n then break end
local e = _a30[_i30]
D((s * e), 9.6, -249, 4.4, 4.4, 10, "#ff6f4f", 8, 0, 0, 0, g)
D((s * e), 9.6, -254.2, 3.4, 3.4, 0.6, "#1b1a2c", 0, 0, 0, 0, g)
end end
end end
B(0, 5.4, -186, 9, 0.5, 12, "#4c4d63", 6, { g = g })
D(0, 4.1, -179, 9, 0.4, 6, "#ffd23f", 3, 0.42, 0, 0, g)
D(0, 9.5, -193, 9.6, 7.6, 0.3, "#1b1a2c", 0, 0, 0, 0, g)
do local _a31, _i31 = { [0] = -1, 1, n = 2 }, -1
while true do _i31 += 1 if _i31 >= _a31.n then break end
local s = _a31[_i31]
D((s * 4.6), 8, -187, 0.3, 5.6, 12, "#a9a4b6", 1, 0, 0, 0, g)
end end
D(0, 11.6, -181.2, 7, 0.3, 0.3, "#ffd23f", 4, 0, 0, 0, g)
do local _a32, _i32 = { [0] = { [0] = -6, -215, n = 2 }, { [0] = 6, -215, n = 2 }, { [0] = 0, -300, n = 2 }, n = 3 }, -1
while true do _i32 += 1 if _i32 >= _a32.n then break end
local x = _a32[_i32][0]
local z = _a32[_i32][1]
D(x, 4.5, z, 2.4, 9, 6, "#20222c", 0, 0, 0, 0, g)
end end
H(0, 8.8, -181.4, { [0] = 0, 5.9, -185, n = 3 }, { g = g, off = true, id = "ramp", reach = 70 })
S({ goal = "Walk to the gate", at = { [0] = 0, 0, -14.5, n = 3 }, r = 3.4, cp = { [0] = 0, 0, -3, 0, n = 4 }, say = { [0] = "a0", "a1", "a2", "a3", n = 4 }, way = { [0] = { [0] = 0, -14.5, n = 2 }, n = 1 } })
S({ goal = "Take out the guard", kill = "gate", say = { [0] = "a4", n = 1 }, way = { [0] = { [0] = 0, -17, n = 2 }, n = 1 } })
S({ goal = "Clear the yard", kill = "yard", cp = { [0] = 0, 0, -20, 0, n = 4 }, say = { [0] = "a5", n = 1 }, wake = { [0] = "yard", n = 1 }, way = { [0] = { [0] = 0, -20, n = 2 }, { [0] = 2, -33, n = 2 }, { [0] = 2, -44, n = 2 }, { [0] = 5, -49, n = 2 }, { [0] = 5, -56, n = 2 }, { [0] = 1, -58, n = 2 }, { [0] = 1, -67, n = 2 }, { [0] = 1, -74, n = 2 }, n = 8 } })
S({ goal = "Bring down the Gatekeeper", kill = "gk", boss = "gk", name = { [0] = "The Gatekeeper", "It guards the only runway", n = 2 }, cp = { [0] = 0, 0, -36, 0, n = 4 }, say = { [0] = "a12", "a13", n = 2 }, way = { [0] = { [0] = 0, -36, n = 2 }, { [0] = -6, -34, n = 2 }, { [0] = 0, -46, n = 2 }, { [0] = 6, -44, n = 2 }, n = 4 }, loop = true })
S({ goal = "Hook up to the hangar roof", at = { [0] = 0, 8, -96, n = 3 }, r = 5, cp = { [0] = 0, 0, -78, 0, n = 4 }, say = { [0] = "a6", n = 1 }, way = { [0] = { [0] = 2, -72, n = 2 }, { [0] = 0, -82, n = 2 }, { [0] = "hook", n = 1 }, n = 3 } })
S({ goal = "Clear the roof", kill = "roof", cp = { [0] = 0, 8, -96, 0, n = 4 }, say = { [0] = "a7", n = 1 }, wake = { [0] = "roof", n = 1 }, way = { [0] = { [0] = 0, -99, n = 2 }, { [0] = 0, -112, n = 2 }, { [0] = 2, -122, n = 2 }, n = 3 } })
S({ goal = "Catch Goliath's tail ramp", ride = "go", cp = { [0] = 0, 8, -122, 0, n = 4 }, time = 60, say = { [0] = "a8", "a9", "a10", n = 3 }, enter = function(G)
_find(G.W.hooks, function(h)
return (h.id == "ramp")
end).on = true
G.roll = 0
ev(G, "engine")
end, way = { [0] = { [0] = 4, -129, n = 2 }, { [0] = "hook", n = 1 }, { [0] = "face", 0, -190, n = 3 }, { [0] = "hook", n = 1 }, n = 4 } })
S({ goal = "", wait = 3.4, say = { [0] = "a11", n = 1 } })
W.tick = function(G, dt)
local o = W.groups.go
if (G.step >= 6) then
G.roll += dt
o.z -= (math.min((if (G.step > 6) then 12 else 2.1), (G.roll * 0.4)) * dt)
end
end
W.reset = function(G)
if (G.step == 6) then
W.groups.go.z = 0
G.roll = 0
end
end
W.intro = { [0] = { [0] = { [0] = -34, 7, -150, n = 3 }, { [0] = 0, 9, -215, n = 3 }, n = 2 }, { [0] = { [0] = 30, 13, -168, n = 3 }, { [0] = 0, 10, -225, n = 3 }, n = 2 }, { [0] = { [0] = 4, 3.2, 2, n = 3 }, { [0] = 0, 3, -20, n = 3 }, n = 2 }, n = 3 }
do return W end
end
belly = function()
local W = maker()
local B = W.B
local D = W.D
local H = W.H
local F = W.F
local T = W.T
local S = W.S
local I = W.I
W.id = "belly"
W.guns = { [0] = "pistol", "rifle", n = 2 }
W.sky = 1
W.inside = true
W.spawn = { [0] = 0, 0, -3, 0, n = 4 }
W.killY = -10
local X = 8
local Y = 8.4
local wall = "#7a7f98"
local rib = "#5b5f78"
B(0, -1, -66, 18, 1, 146, "#6c7088", 1)
B(0, Y, -58, 18, 0.6, 124, "#62667e", 1, { id = "ceil" })
B(-6.5, Y, -130, 5, 0.6, 20, "#62667e", 1)
B(6.5, Y, -130, 5, 0.6, 20, "#62667e", 1)
B(0, Y, -135.5, 8, 0.6, 9, "#62667e", 1)
B(0, Y, -121.6, 8, 0.6, 3.2, "#62667e", 1)
do local _a33, _i33 = { [0] = -1, 1, n = 2 }, -1
while true do _i33 += 1 if _i33 >= _a33.n then break end
local s = _a33[_i33]
B((s * (X + 0.4)), 0, -66, 0.8, Y, 146, wall, 1)
for i = 0, _ceil1(25) do
D((s * (X - 0.1)), (Y / 2), (-i * 5.9), 0.3, Y, 0.5, rib, 0)
D((s * (X - 1.1)), (Y - 0.7), (-i * 5.9), 2.8, 0.34, 0.46, rib, 0, 0, 0, (s * -0.7))
end
D((s * (X - 0.06)), 1.1, -66, 0.1, 0.28, 144, "#ffd23f", 3)
end end
for i = 0, _ceil1(22) do
do local _a34, _i34 = { [0] = -1, 1, n = 2 }, -1
while true do _i34 += 1 if _i34 >= _a34.n then break end
local s = _a34[_i34]
D((s * 3), (Y - 0.12), (-3 - (i * 6.2)), 0.3, 0.16, 3, "#ffe8bd", 4)
end end
end
B(0, 0, 6.6, 17, Y, 0.8, "#4c4d63", 7)
local bulk = function(z, id)
do local _a35, _i35 = { [0] = -1, 1, n = 2 }, -1
while true do _i35 += 1 if _i35 >= _a35.n then break end
local s = _a35[_i35]
B((s * 5.2), 0, z, 6.6, Y, 0.8, "#8b90aa", 1)
end end
B(0, 4, z, 3.9, (Y - 4), 0.8, "#8b90aa", 1)
do local _a36, _i36 = { [0] = -1, 1, n = 2 }, -1
while true do _i36 += 1 if _i36 >= _a36.n then break end
local s = _a36[_i36]
D((s * 2.1), 2, z, 0.34, 4, 1, "#ffd23f", 3)
end end
D(0, 4.1, z, 4.6, 0.34, 1, "#ffd23f", 3)
if _T(id) then
B(0, 0, z, 3.8, 4, 0.5, "#c7533b", 7, { id = id, g = id })
end
end
bulk(-32, "d1")
bulk(-67, "d2")
bulk(-100, "d3")
local cr = function(x, z, s, y, k)
if s == nil then s = 1.6 end
if y == nil then y = 0 end
if k == nil then k = 0 end
return B(x, y, z, s, s, s, CR[k], 2)
end
cr(-3, -10)
cr(-3, -10, 1.2, 1.6, 1)
cr(4, -12, 2, 0, 2)
cr(1, -18, 1.4)
cr(-4.4, -21, 2, 0, 1)
cr(5, -23, 1.6)
cr(5, -23, 1.2, 1.6, 2)
B(3.6, 0, -4, 3, 1.1, 2, "#ffd23f", 3)
B(-6.6, 3.9, -18, 2.8, 0.3, 25, "#9aa0b8", 6)
D(-5.25, 4.9, -18, 0.08, 0.08, 25, "#ffd23f", 0)
for i = 0, _ceil1(7) do
D(-5.25, 4.5, (-6.5 - (i * 3.9)), 0.08, 0.9, 0.08, "#ffd23f", 0)
end
H(-5.4, 6.2, -7.2, { [0] = -6.6, 4.2, -9, n = 3 }, { id = "walk", off = true, reach = 40 })
W.key = { x = -6.6, y = 5.1, z = -28.6, got = false, on = false }
T(6.6, 0.9, -30, "t3")
F("tin", -1, 0, -17, "b1", { patrol = { [0] = { [0] = -1, -17, n = 2 }, { [0] = -1, -26, n = 2 }, n = 2 } })
F("shield", 4.6, 0, -19, "b1")
F("tin", -2, 0, -27, "b1")
F("elite", 3, 0, -28, "b1")
I(7, 0.8, -12, "health")
I(-6.8, 0.8, -46, "health")
I(6.8, 0.8, -108, "health")
I(-6.8, 0.8, -84, "health")
cr(-4, -40, 2)
cr(3, -43, 2, 0, 1)
cr(3, -43, 1.3, 2, 0)
cr(-1, -50, 1.7, 0, 2)
cr(5.4, -53, 2)
cr(-5.6, -56, 2.4, 0, 1)
cr(1.6, -60, 1.5)
I(0, 0.9, -36.5, "rifle")
T(-7, 0.9, -64, "t4")
cr(-5.4, -63, 1.5, 0, 2)
F("drone", -3, 4, -52, "b2")
F("drone", 4, 4.6, -56, "b2")
F("drone", 0, 5, -62, "b2")
F("tin", 4, 0, -62, "b2")
F("elite", -3, 0, -64, "b2")
F("drone", 5, 5, -46, "b2")
do local _a37, _i37 = { [0] = { [0] = -5, -76, n = 2 }, { [0] = 5, -76, n = 2 }, { [0] = -5, -90, n = 2 }, { [0] = 5, -90, n = 2 }, n = 4 }, -1
while true do _i37 += 1 if _i37 >= _a37.n then break end
local x = _a37[_i37][0]
local z = _a37[_i37][1]
B(x, 0, z, 2.2, Y, 2.2, "#8b90aa", 1)
end end
cr(0, -72, 1.3)
cr(-1.4, -96, 1.6, 0, 1)
cr(1.6, -95, 1.3, 0, 2)
I(-6.6, 0.8, -70, "ammo")
I(6.6, 0.8, -96, "ammo")
F("foreman", 0, 0, -92, "b3")
F("tin", -5, 0, -96, "b3b")
F("tin", 5.4, 0, -96, "b3b")
F("drone", 0, 5, -96, "b3b")
B(0, 0, -133, 7, 5, 4, "#4c4d63", 1)
D(0, 2.5, -130.9, 4, 4, 0.3, "#d8a63a", 1)
D(0, 2.5, -130.7, 1.5, 1.5, 0.3, "#fff1dc", 0, 0, 0, 0.78)
cr(-5, -108, 2)
cr(5, -110, 2, 0, 1)
cr(-5.5, -118, 1.6, 0, 2)
cr(5.6, -120, 1.5)
cr(-2, -112, 1.3, 0, 1)
cr(2.6, -116, 1.3)
I(-6.8, 0.8, -104, "ammo")
I(6.8, 0.8, -125, "ammo")
B(0, 0, -139.4, 17, Y, 0.8, "#8b90aa", 1)
do local _a38, _i38 = { [0] = { [0] = -5, -104, n = 2 }, { [0] = 5, -104, n = 2 }, { [0] = 0, -105, n = 2 }, n = 3 }, -1
while true do _i38 += 1 if _i38 >= _a38.n then break end
local x = _a38[_i38][0]
local z = _a38[_i38][1]
F((if _T(x) then "tin" else "shield"), x, 0, z, "b4")
end end
F("elite", 2, 0, -103, "b4")
F("drone", 0, 6, -108, "b4")
F("drone", -5, 5, -110, "b5")
F("drone", 5, 5, -110, "b5")
F("brute", 0, 0, -106, "b5")
F("elite", -4, 0, -104, "b5")
F("shield", 4, 0, -104, "b5")
H(0, 7.7, -127.2, { [0] = 0, 9, -125.4, n = 3 }, { id = "hatch", off = true, reach = 40 })
B(0, 8.4, -124.6, 8, 0.6, 2.8, "#d8d3e0", 8)
D(0, 9.4, -127.2, 0.12, 3, 0.12, "#ffd23f", 0)
local open = function(id)
return function(G)
local g = G.W.groups[id]
g.open = true
ev(G, "door", { x = 0, y = 2, z = g.id0 })
end
end
S({ goal = "Clear the first bay", kill = "b1", cp = { [0] = 0, 0, -3, 0, n = 4 }, say = { [0] = "b0", "b1", n = 2 }, wake = { [0] = "b1", n = 1 }, way = { [0] = { [0] = 0, -6, n = 2 }, { [0] = 1.4, -14.6, n = 2 }, { [0] = 2.6, -20, n = 2 }, { [0] = 1, -25, n = 2 }, n = 4 } })
S({ goal = "Hook up and find the key card", key = true, cp = { [0] = 0, 0, -6, 0, n = 4 }, say = { [0] = "b2", n = 1 }, enter = function(G)
G.W.key.on = true
hookOn(G, "walk")
end, way = { [0] = { [0] = 2, -16, n = 2 }, { [0] = 1, -6, n = 2 }, { [0] = "hook", n = 1 }, { [0] = -6.6, -28.6, n = 2 }, n = 4 } })
S({ goal = "Go into the next bay", at = { [0] = 0, 0, -36.5, n = 3 }, r = 2.6, say = { [0] = "b3", n = 1 }, cp = { [0] = 0, 0, -28, 0, n = 4 }, enter = open("d1"), way = { [0] = { [0] = -4.4, -28.8, n = 2 }, { [0] = 0, -28.8, n = 2 }, { [0] = 0, -36.5, n = 2 }, n = 3 } })
S({ goal = "Shoot down the drones", kill = "b2", cp = { [0] = 0, 0, -35, 0, n = 4 }, say = { [0] = "b4", "b5", n = 2 }, wake = { [0] = "b2", n = 1 }, enter = function(G)
G.dark = 1
ev(G, "dark")
end, way = { [0] = { [0] = 0, -40, n = 2 }, { [0] = 0.5, -46, n = 2 }, { [0] = 1.4, -51, n = 2 }, { [0] = 3, -56, n = 2 }, { [0] = 1.4, -51, n = 2 }, { [0] = 0.5, -46, n = 2 }, n = 6 }, loop = true })
S({ goal = "Keep going", at = { [0] = 0, 0, -70, n = 3 }, r = 2.6, cp = { [0] = 0, 0, -62, 0, n = 4 }, enter = function(G)
open("d2")(G)
G.dark = 0
end, way = { [0] = { [0] = 0.4, -38, n = 2 }, { [0] = 0.4, -46, n = 2 }, { [0] = 1.4, -51, n = 2 }, { [0] = 3.2, -56, n = 2 }, { [0] = 3.4, -58, n = 2 }, { [0] = -0.6, -61.2, n = 2 }, { [0] = 0, -64, n = 2 }, { [0] = 0, -70, n = 2 }, n = 8 } })
S({ goal = "Beat the Foreman", kill = "b3", boss = "b3", name = { [0] = "The Foreman", "Make him run into something hard", n = 2 }, cp = { [0] = 0, 0, -69.6, 0, n = 4 }, say = { [0] = "b6", n = 1 }, wake = { [0] = "b3", n = 1 }, way = { [0] = { [0] = -2, -72, n = 2 }, { [0] = -2, -80, n = 2 }, { [0] = 2, -84, n = 2 }, n = 3 } })
S({ goal = "Get to the vault", at = { [0] = 0, 0, -128, n = 3 }, r = 3, cp = { [0] = 0, 0, -92, 0, n = 4 }, enter = open("d3"), say = { [0] = "b7", n = 1 }, way = { [0] = { [0] = 0, -92, n = 2 }, { [0] = 0, -98, n = 2 }, { [0] = 0, -108, n = 2 }, { [0] = 0.4, -114, n = 2 }, { [0] = 0, -122, n = 2 }, { [0] = 0, -128, n = 2 }, n = 6 } })
S({ goal = "Hold them off", kill = "b4", hold = 9, cp = { [0] = 0, 0, -127, PI, n = 4 }, say = { [0] = "b8", n = 1 }, wake = { [0] = "b4", n = 1 }, enter = function(G)
return ev(G, "alarm")
end, way = { [0] = { [0] = 0, -124, n = 2 }, n = 1 } })
S({ goal = "Look inside box 19", at = { [0] = 0, 0, -130, n = 3 }, r = 2.6, cp = { [0] = 0, 0, -127, 0, n = 4 }, enter = function(G)
return ev(G, "vault")
end, way = { [0] = { [0] = 0, -129.4, n = 2 }, n = 1 } })
S({ goal = "More of them!", kill = "b5", cp = { [0] = 0, 0, -127, PI, n = 4 }, say = { [0] = "b9", "b10", "b11", n = 3 }, wake = { [0] = "b5", n = 1 }, way = { [0] = { [0] = 0, -124, n = 2 }, n = 1 } })
S({ goal = "Hook up through the roof hatch", at = { [0] = 0, 9, -125, n = 3 }, r = 4, cp = { [0] = 0, 0, -117, 0, n = 4 }, say = { [0] = "b12", n = 1 }, enter = function(G)
hookOn(G, "hatch")
ev(G, "vault")
end, way = { [0] = { [0] = 0, -121, n = 2 }, { [0] = 0, -118.4, n = 2 }, { [0] = "hook", n = 1 }, n = 3 } })
W.tick = function(G, dt)
do local _a39, _i39 = { [0] = "d1", "d2", "d3", n = 3 }, -1
while true do _i39 += 1 if _i39 >= _a39.n then break end
local id = _a39[_i39]
local g = W.groups[id]
if (_T(g.open) and (g.y < 3.7)) then
g.y += (dt * 3.2)
end
end end
end
W.intro = { [0] = { [0] = { [0] = 6, 6.5, 3, n = 3 }, { [0] = -2, 2, -16, n = 3 }, n = 2 }, { [0] = { [0] = -6, 2, -20, n = 3 }, { [0] = 0, 2, -32, n = 3 }, n = 2 }, { [0] = { [0] = 0, 1.6, 2, n = 3 }, { [0] = 0, 1.6, -12, n = 3 }, n = 2 }, n = 3 }
W.lamps = { [0] = { [0] = 0, 6.6, -14, "#ffd9a0", 26, n = 5 }, { [0] = 0, 6.6, -84, "#ff9d6a", 30, n = 5 }, { [0] = 0, 6.4, -118, "#bfe6ff", 30, n = 5 }, n = 3 }
do return W end
end
roof = function()
local W = maker()
local B = W.B
local D = W.D
local H = W.H
local F = W.F
local T = W.T
local S = W.S
local I = W.I
W.id = "roof"
W.guns = { [0] = "pistol", "rifle", n = 2 }
W.sky = 2
W.spawn = { [0] = 0, 0, -6, 0, n = 4 }
W.killY = -16
W.wind = true
W.arena = { [0] = 0, 0, -132, 4, n = 4 }
local c = "#d8d3e0"
local c2 = "#ff6f4f"
hull(W, 0, 0, 0, 66, 11, c, c2)
hull(W, 0, 0, -74, 92, 11, c, c2)
nose(W, 0, 0, -166, 11, c, c2)
D(0, 7, 8, 1.5, 20, 14, c, 8, -0.3)
D(0, 16, 12, 1.7, 5, 11, c2, 0, -0.3)
D(0, 1, 9, 40, 0.9, 8, c, 8)
do local _a40, _i40 = { [0] = -66, -74, n = 2 }, -1
while true do _i40 += 1 if _i40 >= _a40.n then break end
local z = _a40[_i40]
D(0, -0.1, z, 11, 0.3, 0.5, "#ffd23f", 3)
end end
D(0, -5, -70, 9, 4, 9, "#2b2a45", 1)
B(0, -0.8, -106, 104, 0.8, 17, c, 8)
do local _a41, _i41 = { [0] = -1, 1, n = 2 }, -1
while true do _i41 += 1 if _i41 >= _a41.n then break end
local s = _a41[_i41]
B((s * 51.4), -0.8, -106, 1.2, 3.4, 15, c2, 0)
do local _a42, _i42 = { [0] = 20, 38, n = 2 }, -1
while true do _i42 += 1 if _i42 >= _a42.n then break end
local e = _a42[_i42]
B((s * e), 0, -108, 4.4, 1.7, 9, c2, 8)
D((s * e), 0.8, -112.7, 3.2, 1.6, 0.5, "#1b1a2c", 0)
end end
end end
local box = function(x, z, w, h, d, k)
if k == nil then k = "#a9a4b6" end
return B(x, 0, z, w, h, d, k, 1)
end
box(-2.6, -18, 3, 1.5, 1.6)
box(2.8, -26, 3, 1.6, 1.6)
box(-2.4, -36, 3.4, 1.6, 1.8)
box(3, -44, 2.6, 1.5, 2)
box(-2.8, -53, 3, 1.5, 1.6)
box(2.4, -80, 3.4, 1.6, 1.8)
box(-3, -90, 2.6, 1.5, 2)
box(2.6, -96, 2.6, 1.5, 1.6)
box(-2.6, -122, 3, 1.6, 1.8)
box(2.8, -131, 3, 1.5, 1.6)
box(-2.4, -140, 3.2, 1.6, 1.8)
box(2.6, -149, 2.8, 1.5, 1.6)
do local _a43, _i43 = { [0] = -12, -40, -86, -127, n = 4 }, -1
while true do _i43 += 1 if _i43 >= _a43.n then break end
local z = _a43[_i43]
D(-4.9, 1.4, z, 0.16, 2.8, 0.16, "#2b2a45")
D(-4.9, 2.9, z, 0.4, 0.4, 0.4, "#ff6f4f", 4)
end end
H(0, 1.8, -75, { [0] = 0, 0, -77.4, n = 3 }, { reach = 40 })
D(0, 0.9, -75, 0.25, 1.7, 0.25, "#ffd23f", 3)
F("tin", 2, 0, -32, "r1")
F("shield", -2, 0, -46, "r1")
F("elite", 1, 0, -58, "r1")
F("drone", 0, 6, -50, "r1")
I(4, 0.8, -30, "health")
I(-3.8, 0.8, -98, "health")
I(-3.8, 0.8, -132, "health")
T(3.8, 0.9, -47.4, "t5")
F("sniper", 0, 0, -114, "r2")
F("shield", 0, 0, -88, "r2")
F("drone", 3, 5, -96, "r2")
F("tin", -14, 0, -103, "r2")
I(-29, 0.9, -106, "rocket")
T(47, 0.9, -106, "t6")
I(3, 0.8, -84, "ammo")
I(-30, 0.8, -102, "ammo")
I(0, 0.8, -118, "ammo")
for i = 0, _ceil1(3) do
F("jet", 0, 14, -106, "jets", { n = i })
end
F("elite", -1, 0, -128, "r3")
F("shield", 2, 0, -140, "r3")
F("tin", 0, 0, -150, "r3")
F("heli", 30, 9, -140, "hn")
H(-13, -1.4, -182, { [0] = -13, -4, -190, n = 3 }, { g = "sp", id = "sparrow", off = true, reach = 70 })
hull(W, -13, -4, -176, 30, 6, "#ffd9a0", "#2f8f86", "sp")
nose(W, -13, -4, -206, 6, "#ffd9a0", "#2f8f86", "sp")
D(-13, -4.4, -190, 34, 0.7, 7, "#ffd9a0", 8, 0, 0, 0, "sp")
do local _a44, _i44 = { [0] = -1, 1, n = 2 }, -1
while true do _i44 += 1 if _i44 >= _a44.n then break end
local s = _a44[_i44]
D((-13 + (s * 3.2)), -1.6, -177.6, 0.5, 5.4, 4, "#2f8f86", 0, -0.3, 0, (s * -0.2), "sp")
end end
S({ goal = "Walk to the front of the plane", at = { [0] = 0, 0, -24, n = 3 }, r = 4, cp = { [0] = 0, 0, -6, 0, n = 4 }, say = { [0] = "c0", "c1", n = 2 }, way = { [0] = { [0] = 0, -24, n = 2 }, n = 1 } })
S({ goal = "Clear the tail", kill = "r1", cp = { [0] = 0, 0, -22, 0, n = 4 }, say = { [0] = "c2", "c3", n = 2 }, wake = { [0] = "r1", n = 1 }, way = { [0] = { [0] = 0, -24, n = 2 }, { [0] = 0, -40, n = 2 }, { [0] = 0.2, -50, n = 2 }, { [0] = 0, -56, n = 2 }, n = 4 } })
S({ goal = "Hook across the gap", at = { [0] = 0, 0, -78, n = 3 }, r = 5, cp = { [0] = 0, 0, -58, 0, n = 4 }, way = { [0] = { [0] = 0, -62, n = 2 }, { [0] = "hook", n = 1 }, n = 2 } })
S({ goal = "Clear the way to the wings", kill = "r2", cp = { [0] = 0, 0, -78, 0, n = 4 }, wake = { [0] = "r2", n = 1 }, way = { [0] = { [0] = -0.4, -80, n = 2 }, { [0] = 0, -92, n = 2 }, n = 2 } })
S({ goal = "Get the rocket launcher on the left wing", item = "rocket", cp = { [0] = 0, 0, -100, 0, n = 4 }, say = { [0] = "c4", n = 1 }, wake = { [0] = "jets", n = 1 }, way = { [0] = { [0] = 0, -92, n = 2 }, { [0] = -0.2, -101.4, n = 2 }, { [0] = -14, -101.4, n = 2 }, { [0] = -29, -101.6, n = 2 }, { [0] = -29, -106, n = 2 }, n = 5 } })
S({ goal = "Shoot down the 3 jets", kill = "jets", cp = { [0] = -29, 0, -106, 0, n = 4 }, say = { [0] = "c5", n = 1 }, way = { [0] = { [0] = -27, -106, n = 2 }, n = 1 } })
S({ goal = "Keep going to the front", kill = "r3", cp = { [0] = 0, 0, -112, 0, n = 4 }, say = { [0] = "c7", "c8", n = 2 }, wake = { [0] = "r3", n = 1 }, way = { [0] = { [0] = -29, -101.6, n = 2 }, { [0] = 0, -101.6, n = 2 }, { [0] = 0, -118, n = 2 }, { [0] = 0, -130, n = 2 }, { [0] = 0, -142, n = 2 }, n = 5 } })
S({ goal = "Bring down the Hornet", kill = "hn", boss = "hn", name = { [0] = "The Hornet", "Hook it when it drops low", n = 2 }, cp = { [0] = 0, 0, -120, 0, n = 4 }, say = { [0] = "c11", n = 1 }, way = { [0] = { [0] = 0, -122, n = 2 }, { [0] = 0, -128, n = 2 }, { [0] = -0.5, -134, n = 2 }, { [0] = 0, -128, n = 2 }, n = 4 }, loop = true })
S({ goal = "Get to the front hatch", at = { [0] = 0, 0, -162, n = 3 }, r = 3.4, cp = { [0] = 0, 0, -146, 0, n = 4 }, way = { [0] = { [0] = 0, -146, n = 2 }, { [0] = 0, -162, n = 2 }, n = 2 } })
S({ goal = "Hook on to the little plane", at = { [0] = -13, -4, -190, n = 3 }, r = 5, cp = { [0] = 0, 0, -160, 0.4, n = 4 }, say = { [0] = "c9", "c10", n = 2 }, enter = function(G)
return hookOn(G, "sparrow")
end, way = { [0] = { [0] = "face", -13, -182, n = 3 }, { [0] = "hook", n = 1 }, n = 2 } })
W.tick = function(G, dt)
local s = W.groups.sp
s.x = (math.sin((G.t * 0.5)) * 1.6)
s.y = (math.sin((G.t * 0.8)) * 0.5)
end
W.intro = { [0] = { [0] = { [0] = 40, 14, -60, n = 3 }, { [0] = 0, 0, -90, n = 3 }, n = 2 }, { [0] = { [0] = -46, 6, -150, n = 3 }, { [0] = 0, 0, -120, n = 3 }, n = 2 }, { [0] = { [0] = 2.6, 2.8, 2, n = 3 }, { [0] = 0, 1.5, -20, n = 3 }, n = 2 }, n = 3 }
do return W end
end
planes = function()
local W = maker()
local B = W.B
local D = W.D
local H = W.H
local F = W.F
local T = W.T
local S = W.S
local I = W.I
W.id = "planes"
W.guns = { [0] = "pistol", "rifle", n = 2 }
W.sky = 3
W.spawn = { [0] = 0, 0, 6, 0, n = 4 }
W.killY = -60
local P = { [0] = { [0] = 0, 0, 0, "#ffd9a0", "#2f8f86", { sink = 0 }, n = 6 }, { [0] = -13, 2, -56, "#e8c9d6", "#8d4a78", {  }, n = 6 }, { [0] = 10, 5, -112, "#cfe0e6", "#4a63b0", {  }, n = 6 }, { [0] = -6, 4, -168, "#ffe3b0", "#d8553a", { sway = 3 }, n = 6 }, { [0] = 0, 9, -236, "#d5d0dc", "#e0a52e", { sink = 0, len = 50, w = 11 }, n = 6 }, { [0] = 16, 12, -306, "#cfe6d8", "#2f8f86", { sink = 13 }, n = 6 }, { [0] = -8, 15, -360, "#f0cdbb", "#d8553a", { sink = 13, sway = 4 }, n = 6 }, { [0] = 4, 19, -414, "#e8c9d6", "#4a63b0", { sink = 13 }, n = 6 }, n = 8 }
_forEach(P, function(_p45, i)
local x = _p45[0]
local y = _p45[1]
local z = _p45[2]
local c = _p45[3]
local c2 = _p45[4]
local o = _p45[5]
local g = jumper(W, i, x, y, z, c, c2, o)
if (_T(i) and (i ~= 4)) then
B((x - 1.5), y, (z + 1), 2, 1.4, 1.6, "#a9a4b6", 1, { g = g })
if _T((i % 2)) then
B((x + 9), y, (z + 1.6), 1.6, 1.4, 1.6, CR[0], 2, { g = g })
end
end
end)
F("tin", -13, 2, -60, "p1")
F("drone", 8, 10, -114, "p2")
F("tin", 13, 5, -117, "p2")
F("tin", -4, 4, -174, "p3")
F("drone", -9, 9, -172, "p3")
local g4 = "p4"
do local _a46, _i46 = { [0] = { [0] = -3, -226, n = 2 }, { [0] = 3.4, -234, n = 2 }, { [0] = -3.2, -242, n = 2 }, { [0] = 2.6, -250, n = 2 }, n = 4 }, -1
while true do _i46 += 1 if _i46 >= _a46.n then break end
local x = _a46[_i46][0]
local z = _a46[_i46][1]
B(x, 9, z, 2.6, 1.6, 2, "#a9a4b6", 1, { g = g4 })
end end
F("elite", 0, 9, -250, "p4")
F("shield", -3, 9, -232, "p4")
F("tin", 11, 9, -237, "p4")
F("twin", -9, 16, -262, "tw", { n2 = 0 })
F("twin", 9, 16, -262, "tw", { n2 = 1 })
I(-11, 9.8, -237, "health")
I(11, 9.8, -234, "health")
I(4, 9.8, -222, "ammo")
I(-4, 9.8, -256, "ammo")
F("elite", 17, 12, -311, "p5")
F("drone", 12, 17, -308, "p5")
F("drone", -8, 20, -362, "p6")
F("tin", -6, 15, -366, "p6")
F("drone", 4, 25, -416, "p7")
F("drone", 9, 24, -420, "p7")
T((-13 + 14), 2.9, -56, "t7", "p1")
T(-15, 9.9, -236, "t8", "p4")
hull(W, 0, 24, -470, 90, 11, "#d8d3e0", "#ff6f4f", "go")
D(0, 19, -469.6, 15, 9, 1, "#d8d3e0", 8, 0, 0, 0, "go")
D(0, 21.4, -469, 10.4, 3.8, 0.3, "#ffe8bd", 4, 0, 0, 0, "go")
do local _a47, _i47 = { [0] = -2.6, 0, 2.6, n = 3 }, -1
while true do _i47 += 1 if _i47 >= _a47.n then break end
local x = _a47[_i47]
D(x, 21.4, -468.8, 0.3, 3.8, 0.3, "#2b2a45", 0, 0, 0, 0, "go")
end end
D(0, 16, -520, 130, 1, 17, "#c4bfd0", 8, 0, 0, 0, "go")
do local _a48, _i48 = { [0] = -1, 1, n = 2 }, -1
while true do _i48 += 1 if _i48 >= _a48.n then break end
local s = _a48[_i48]
do local _a49, _i49 = { [0] = 22, 42, n = 2 }, -1
while true do _i49 += 1 if _i49 >= _a49.n then break end
local e = _a49[_i49]
D((s * e), 13.8, -516, 4.4, 4.4, 10, "#ff6f4f", 8, 0, 0, 0, "go")
end end
end end
B(0, 19, -467, 9, 0.5, 3.4, "#ffd23f", 3, { g = "go" })
H(0, 22.8, -466, { [0] = 0, 19.5, -467, n = 3 }, { g = "go", id = "win", reach = 66 })
local land = function(i, o)
return S(_merge(o, { on = (_S("p") .. _S(i)) }))
end
S({ goal = "Hook on to the next plane", on = "p1", cp = { [0] = 0, 0, 6, 0, n = 4 }, time = 0, say = { [0] = "d0", "d1", n = 2 }, wake = { [0] = "p1", n = 1 }, way = { [0] = { [0] = 0, -9, n = 2 }, { [0] = "hook", "p1", n = 2 }, n = 2 } })
land(2, { goal = "Keep moving, it's sinking!", cp = { [0] = 0, 0, 6, 0, n = 4 }, back = 1, say = { [0] = "d2", "d3", n = 2 }, wake = { [0] = "p2", n = 1 }, way = { [0] = { [0] = -10.6, -58, n = 2 }, { [0] = -12, -66, n = 2 }, { [0] = "hook", "p2", n = 2 }, n = 3 } })
land(3, { goal = "Next plane", wake = { [0] = "p3", n = 1 }, back = 2, way = { [0] = { [0] = 12, -113, n = 2 }, { [0] = 9, -122, n = 2 }, { [0] = "hook", "p3", n = 2 }, n = 3 } })
land(4, { goal = "Get to the tanker", wake = { [0] = "p4", n = 1 }, back = 3, say = { [0] = "d4", "d5", "d6", n = 3 }, way = { [0] = { [0] = -4, -170, n = 2 }, { [0] = -5, -178, n = 2 }, { [0] = "hook", "p4", n = 2 }, n = 3 } })
S({ goal = "Clear the tanker", kill = "p4", cp = { [0] = 0, 9, -216, 0, n = 4 }, say = { [0] = "d7", n = 1 }, way = { [0] = { [0] = 0, -220, n = 2 }, { [0] = 0, -230, n = 2 }, { [0] = 0, -238, n = 2 }, n = 3 } })
S({ goal = "Beat the Swifts", kill = "tw", boss = "tw", name = { [0] = "The Swifts", "Two jetpacks. One brain.", n = 2 }, cp = { [0] = 0, 9, -222, 0, n = 4 }, say = { [0] = "d9", n = 1 }, way = { [0] = { [0] = 0, -224, n = 2 }, { [0] = 0, -236, n = 2 }, { [0] = -1, -230, n = 2 }, { [0] = 1, -240, n = 2 }, n = 4 }, loop = true })
land(5, { goal = "Hook on to the next plane", cp = { [0] = 0, 9, -240, 0, n = 4 }, wake = { [0] = "p5", n = 1 }, way = { [0] = { [0] = 0, -246, n = 2 }, { [0] = 0, -258, n = 2 }, { [0] = "hook", "p5", n = 2 }, n = 3 } })
land(6, { goal = "Don't stop!", wake = { [0] = "p6", n = 1 }, back = 5, way = { [0] = { [0] = 18, -307, n = 2 }, { [0] = 15, -316, n = 2 }, { [0] = "hook", "p6", n = 2 }, n = 3 } })
land(7, { goal = "Nearly there", wake = { [0] = "p7", n = 1 }, back = 6, way = { [0] = { [0] = -6, -361, n = 2 }, { [0] = -7, -370, n = 2 }, { [0] = "hook", "p7", n = 2 }, n = 3 } })
S({ goal = "Go in through the captain's window", on = "go", back = 7, say = { [0] = "d8", n = 1 }, way = { [0] = { [0] = 6, -415, n = 2 }, { [0] = 3, -424, n = 2 }, { [0] = "hook", "win", n = 2 }, n = 3 } })
W.tick = function(G, dt)
do local _a50, _i50 = W.planes, -1
while true do _i50 += 1 if _i50 >= _a50.n then break end
local p = _a50[_i50]
local g = W.groups[p.n]
if (_T(p.sway) and (p.t < 0)) then
g.x = (math.sin(((G.t * 0.45) + p.z)) * p.sway)
end
local here = (G.p.on == g)
if ((_T(here) and _T(p.sink)) and (p.t < 0)) then
p.t = p.sink
end
if (p.t >= 0) then
p.t -= dt
if ((p.t < (p.sink - 1.5)) and (p.t > 0)) then
g.y = ((-(1 - (p.t / p.sink)) * 1.6) + ((math.sin((G.t * 21)) * 0.03) * (1 - (p.t / p.sink))))
end
if (p.t <= 0) then
p.t = 0
p.v = math.min(24, ((if _T(p.v) then p.v else 0) + (dt * 5)))
g.y -= (p.v * dt)
g.z += ((p.v * 0.6) * dt)
p.gone = (g.y < -90)
do local _a51, _i51 = W.hooks, -1
while true do _i51 += 1 if _i51 >= _a51.n then break end
local h = _a51[_i51]
if (h.id == p.n) then
h.on = false
end
end end
end
end
end end
end
W.reset = function(G)
do local _a52, _i52 = W.planes, -1
while true do _i52 += 1 if _i52 >= _a52.n then break end
local p = _a52[_i52]
p.t = -1
p.v = 0
p.gone = false
local g = W.groups[p.n]
g.x = 0
g.y = 0
g.z = 0
do local _a53, _i53 = W.hooks, -1
while true do _i53 += 1 if _i53 >= _a53.n then break end
local h = _a53[_i53]
if (h.id == p.n) then
h.on = true
end
end end
end end
end
W.intro = { [0] = { [0] = { [0] = 44, 24, -30, n = 3 }, { [0] = 0, 4, -120, n = 3 }, n = 2 }, { [0] = { [0] = -30, 30, -210, n = 3 }, { [0] = 2, 12, -330, n = 3 }, n = 2 }, { [0] = { [0] = 5, 4, 17, n = 3 }, { [0] = 0, 1, -8, n = 3 }, n = 2 }, n = 3 }
do return W end
end
captain = function()
local W = maker()
local B = W.B
local D = W.D
local H = W.H
local F = W.F
local T = W.T
local S = W.S
local I = W.I
W.id = "captain"
W.guns = { [0] = "pistol", "rifle", n = 2 }
W.sky = 1
W.inside = true
W.spawn = { [0] = 0, 0, -2, 0, n = 4 }
W.killY = -10
B(0, -1, -28, 14, 1, 62, "#6d4b58", 1)
B(0, 5, -28, 14, 0.5, 62, "#4f3b52", 1)
do local _a54, _i54 = { [0] = -1, 1, n = 2 }, -1
while true do _i54 += 1 if _i54 >= _a54.n then break end
local s = _a54[_i54]
B((s * 6.4), 0, -28, 0.8, 5, 62, "#b0697a", 1)
D((s * 5.95), 1, -28, 0.1, 0.24, 60, "#ffd23f", 0)
end end
B(0, 0, 3, 13, 5, 0.8, "#d8d3e0", 1)
D(0, 2.8, 2.5, 8, 2.6, 0.1, "#ffb27a", 4)
for i = 0, _ceil1(5) do
D(0, 4.9, (-5 - (i * 11)), 2.4, 0.14, 0.5, "#ffe8bd", 4)
do local _a55, _i55 = { [0] = -1, 1, n = 2 }, -1
while true do _i55 += 1 if _i55 >= _a55.n then break end
local s = _a55[_i55]
D((s * 5.9), 2.5, ((-i * 11.5) - 4), 0.2, 5, 0.5, "#4f3b52")
end end
end
local bulk = function(z, id)
do local _a56, _i56 = { [0] = -1, 1, n = 2 }, -1
while true do _i56 += 1 if _i56 >= _a56.n then break end
local s = _a56[_i56]
B((s * 3.9), 0, z, 4.4, 5, 0.8, "#b0697a", 1)
end end
B(0, 3.6, z, 3.5, 1.4, 0.8, "#b0697a", 1)
if _T(id) then
B(0, 0, z, 3.4, 3.6, 0.5, "#2b2a45", 7, { id = id, g = id })
end
end
bulk(-29)
bulk(-58.6, "d9")
B(-3.4, 0, -11, 3, 1.1, 1.4, "#7a4f2c", 2)
B(3.4, 0, -16, 3, 1.1, 1.4, "#7a4f2c", 2)
B(-3, 0, -22, 2.6, 1.6, 1.2, "#4f3b52", 1)
B(3.6, 0, -36, 2.4, 1.6, 1.2, "#4f3b52", 1)
B(-3.4, 0, -41, 3, 1.1, 1.4, "#7a4f2c", 2)
B(2.8, 0, -48, 2.8, 1.3, 1.2, "#4f3b52", 1)
T(5.2, 0.9, -26.6, "t9")
T(-5.2, 0.9, -56, "t10")
I(4.8, 0.8, -4, "rifle")
I(-4.8, 0.8, -33, "ammo")
I(4.8, 0.8, -54, "ammo")
F("shield", 1, 0, -20, "c1")
F("elite", -2.6, 0, -26, "c1")
F("tin", 3.4, 0, -25, "c1")
F("brute", 0, 0, -46, "c2")
F("elite", -4, 0, -52, "c2")
W.L(-6, 0.5, -32, 6, -32, { up = 1.5, off = 1.3 })
W.L(-6, 1.3, -34, 6, -34, { up = 1.5, off = 1.3, t = 1.4 })
I(-4.8, 0.8, -20, "health")
I(-4.8, 0.8, -48, "health")
I(0, 0.8, -62.4, "health")
I(-19, 0.8, -80, "health")
I(19, 0.8, -80, "health")
F("drone", 2, 3.4, -50, "c2")
local cz = -80
local R = 21
B(0, -1, cz, 46, 1, 46, "#4a3a5c", 1)
B(0, 12, cz, 46, 0.6, 46, "#3a2c4a", 1)
D(0, 0.03, cz, 20, 0.05, 20, "#ff6f4f", 0, 0, 0.785)
D(0, 0.05, cz, 18.6, 0.05, 18.6, "#5b466e", 1, 0, 0.785)
D(0, 0.07, cz, 6, 0.05, 6, "#ffd23f", 0, 0, 0.785)
do local _a57, _i57 = { [0] = -1, 1, n = 2 }, -1
while true do _i57 += 1 if _i57 >= _a57.n then break end
local s = _a57[_i57]
B((s * 22.4), 0, cz, 0.8, 12, 46, "#6a5480", 1)
D((s * 21.9), 6, cz, 0.1, 6.4, 36, "#ff9d6a", 4)
for i = 0, _ceil1(7) do
D((s * 21.7), 6, ((cz - 18) + (i * 6)), 0.4, 7, 0.5, "#2b2a45")
end
B((s * 12.6), 0, -58.6, 14, 12, 0.8, "#6a5480", 1)
end end
B(0, 5, -58.6, 14, 7, 0.8, "#6a5480", 1)
B(0, 0, -102.6, 46, 12, 0.8, "#6a5480", 1)
D(0, 6, -102.1, 36, 6.4, 0.1, "#ffc27a", 4)
for i = 0, _ceil1(7) do
D((-18 + (i * 6)), 6, -101.9, 0.5, 7, 0.4, "#2b2a45")
end
do local _a58, _i58 = { [0] = { [0] = -9, -71, n = 2 }, { [0] = 9, -71, n = 2 }, { [0] = -9, -89, n = 2 }, { [0] = 9, -89, n = 2 }, n = 4 }, -1
while true do _i58 += 1 if _i58 >= _a58.n then break end
local x = _a58[_i58][0]
local z = _a58[_i58][1]
B(x, 0, z, 2.6, 12, 2.6, "#8a6fa0", 1)
D(x, 2.6, z, 2.9, 0.4, 2.9, "#ffd23f", 3)
end end
B(0, 0, -96, 9, 1.5, 2.4, "#2b2a45", 1)
D(0, 1.7, -95.4, 8, 0.5, 1.2, "#6fe0d0", 4, 0.4)
B(-15.5, 0, -80, 2, 1.4, 5, "#2b2a45", 1)
B(15.5, 0, -80, 2, 1.4, 5, "#2b2a45", 1)
do local _a59, _i59 = { [0] = { [0] = -16, -66, n = 2 }, { [0] = 16, -66, n = 2 }, { [0] = -16, -94, n = 2 }, { [0] = 16, -94, n = 2 }, n = 4 }, -1
while true do _i59 += 1 if _i59 >= _a59.n then break end
local x = _a59[_i59][0]
local z = _a59[_i59][1]
I(x, 0.8, z, "ammo")
end end
I(12, 0.9, -62, "rocket")
F("vale", 0, 0, -90, "vale")
do local _a60, _i60 = { [0] = { [0] = -16, -92, n = 2 }, { [0] = 16, -92, n = 2 }, n = 2 }, -1
while true do _i60 += 1 if _i60 >= _a60.n then break end
local x = _a60[_i60][0]
local z = _a60[_i60][1]
F("elite", x, 0, z, "v1")
end end
F("drone", -12, 7, -92, "v2")
F("drone", 12, 7, -92, "v2")
F("shield", 0, 0, -99, "v2")
S({ goal = "Fight to the captain's deck", kill = "c1", cp = { [0] = 0, 0, -2, 0, n = 4 }, say = { [0] = "e0", "e1", n = 2 }, wake = { [0] = "c1", n = 1 }, way = { [0] = { [0] = 0, -6, n = 2 }, { [0] = 0, -14, n = 2 }, { [0] = 0, -20, n = 2 }, n = 3 } })
S({ goal = "Keep going", kill = "c2", cp = { [0] = 0, 0, -24, 0, n = 4 }, wake = { [0] = "c2", n = 1 }, say = { [0] = "e2", "e3", "e4", n = 3 }, way = { [0] = { [0] = 0, -26, n = 2 }, { [0] = 0, -32, n = 2 }, { [0] = 0.4, -40, n = 2 }, n = 3 } })
S({ goal = "Go in", at = { [0] = 0, 0, -64, n = 3 }, r = 4, cp = { [0] = 0, 0, -50, 0, n = 4 }, enter = function(G)
G.W.groups.d9.open = true
ev(G, "door", { x = 0, y = 2, z = -58.6 })
end, way = { [0] = { [0] = 0, -44, n = 2 }, { [0] = -0.4, -50, n = 2 }, { [0] = 0, -56, n = 2 }, { [0] = 0, -64, n = 2 }, n = 4 } })
S({ goal = "Beat Captain Vale", kill = "vale", boss = "vale", name = { [0] = "Captain Vale", "The man who stole the sky", n = 2 }, cp = { [0] = 0, 0, -64, 0, n = 4 }, say = { [0] = "e5", "e6", n = 2 }, wake = { [0] = "vale", n = 1 }, way = { [0] = { [0] = -4, -66, n = 2 }, { [0] = -5, -76, n = 2 }, { [0] = 4, -70, n = 2 }, { [0] = 5, -80, n = 2 }, { [0] = 0, -66, n = 2 }, n = 5 }, loop = true, enter = function(G)
G.W.groups.d9.open = false
end })
S({ goal = "", choice = true, cp = { [0] = 0, 0, -72, 0, n = 4 }, say = { [0] = "e9", "e10", n = 2 } })
W.tick = function(G, dt)
local g = W.groups.d9
g.y = clamp((g.y + ((if _T(g.open) then 3.4 else -6) * dt)), 0, 3.4)
end
W.intro = { [0] = { [0] = { [0] = 0, 3.4, 1.4, n = 3 }, { [0] = 0, 1.6, -14, n = 3 }, n = 2 }, { [0] = { [0] = 14, 8, -64, n = 3 }, { [0] = 0, 2, -90, n = 3 }, n = 2 }, { [0] = { [0] = 0, 1.6, 0, n = 3 }, { [0] = 0, 1.6, -12, n = 3 }, n = 2 }, n = 3 }
W.lamps = { [0] = { [0] = 0, 4, -12, "#ffd9a0", 22, n = 5 }, { [0] = 0, 4, -44, "#ff8f7a", 22, n = 5 }, { [0] = 0, 9, -80, "#ffb27a", 60, n = 5 }, n = 3 }
do return W end
end
fall = function(seed)
if seed == nil then seed = 5 end
local W = { id = "fall", lasers = { n = 0 }, cars = { n = 0 }, guns = { [0] = "pistol", n = 1 }, fall = true, sky = 4, steps = { [0] = { goal = "Catch your parachute" }, n = 1 }, boxes = { n = 0 }, decor = { n = 0 }, hooks = { n = 0 }, foes = { n = 0 }, tapes = { n = 0 }, items = { n = 0 }, groups = { [""] = { x = 0, y = 0, z = 0 } }, lamps = { n = 0 }, things = { n = 0 }, R = 13, len = 3300, spawn = { [0] = 0, 0, 0, 0, n = 4 } }
local s = seed
local r = function()
return ((function() s = ((s * 16807) % 2147483647) return s end)() / 2147483647)
end
local px = 0
local pz = 0
do
local d = 260
local _f61 = false
while true do
if _f61 then d += 150 end _f61 = true
if not (d < 3150) then break end
local a = (r() * 6.283)
local k = (3 + (r() * 5))
px = clamp((px + (math.cos(a) * k)), -9, 9)
pz = clamp((pz + (math.sin(a) * k)), -9, 9)
_push(W.things, { k = "ring", d = d, x = px, z = pz, r = 3.1 })
end
end
do
local d = 420
local _f62 = false
while true do
if _f62 then d += (150 - (d * 0.024)) end _f62 = true
if not (d < 3120) then break end
local n = (2 + _trunc((d / 900)))
local rg = _reduce(_filter(W.things, function(t)
return (t.k == "ring")
end), function(a, b)
return (if (math.abs((b.d - d)) < math.abs((a.d - d))) then b else a)
end)
for i = 0, _ceil1(n) do
local x
local z
local m = 0
repeat
local a = (r() * 6.283)
local q = (math.sqrt(r()) * 12)
x = (math.cos(a) * q)
z = (math.sin(a) * q)
until not ((hyp((x - rg.x), (z - rg.z)) < 5.4) and ((function() local v = m; m = v + 1; return v end)() < 30))
_push(W.things, { k = ({ [0] = "crate", "wing", "engine", "panel", n = 4 })[_trunc((r() * 4))], d = (d + (r() * 26)), x = x, z = z, r = 2.1, a = (r() * 6), v = ((r() - 0.5) * 2) })
end
end
end
_push(W.things, { k = "chute", d = 3240, x = 0, z = 0, r = 3 })
do return W end
end
jack = function()
local W = maker()
local B = W.B
local D = W.D
local H = W.H
local F = W.F
local T = W.T
local S = W.S
local I = W.I
W.id = "jack"
W.guns = { [0] = "pistol", "rifle", n = 2 }
W.sky = 7
W.spawn = { [0] = 13, 8, 42, 0.5, n = 4 }
W.killY = -19
W.alt = 2947
W.kmh = 817
W.vents = { n = 0 }
local f = -4.9
local c = "#efe7da"
local c2 = "#c8452f"
local gold = "#e8b13a"
local grey = "#8f95a3"
local HZ = -20
local DZ = -60
local T0 = -46
local T1 = -34
local P = { [0] = { [0] = 4.8, 0, n = 2 }, { [0] = 5.6, -0.9, n = 2 }, { [0] = 6.05, -2.5, n = 2 }, { [0] = 5.95, -4.3, n = 2 }, { [0] = 5.1, -6, n = 2 }, { [0] = 3.3, -7.2, n = 2 }, { [0] = 0, -7.7, n = 2 }, n = 7 }
local plates = function(z0, z1, k, dy, sides, g, from)
if g == nil then g = "" end
if from == nil then from = 0 end
do local _a63, _i63 = sides, -1
while true do _i63 += 1 if _i63 >= _a63.n then break end
local s = _a63[_i63]
for i = from, _ceil1(6) do
local a = P[i]
local b = P[(i + 1)]
local x0 = (a[0] * k)
local x1 = (b[0] * k)
local y0 = ((a[1] * k) + dy)
local y1 = ((b[1] * k) + dy)
local L = hyp((x1 - x0), (y1 - y0))
D(((s * (x0 + x1)) / 2), ((y0 + y1) / 2), ((z0 + z1) / 2), 0.16, (L + 0.07), (z1 - z0), (if (i == 3) then c2 else (if (i > 3) then grey else c)), 8, 0, 0, (s * math.atan2((x1 - x0), (y0 - y1))), g)
end
end end
end
plates(T1, 26, 1, 0, { [0] = 1, -1, n = 2 })
plates(T0, T1, 1, 0, { [0] = 1, n = 1 })
plates(T0, T1, 1, 0, { [0] = -1, n = 1 }, "side")
plates(-84, T0, 1, 0, { [0] = 1, -1, n = 2 })
for i = 0, _ceil1(12) do
local z = (22 - (i * 9))
if ((z < (T1 + 1)) and (z > (T0 - 1))) then
continue
end
do local _a64, _i64 = { [0] = -1, 1, n = 2 }, -1
while true do _i64 += 1 if _i64 >= _a64.n then break end
local s = _a64[_i64]
D((s * 5.28), -0.44, z, 0.1, 1.25, 0.1, grey, 1, 0, 0, (s * 0.73))
D((s * 5.92), -1.7, z, 0.1, 1.66, 0.1, grey, 1, 0, 0, (s * 0.27))
D((s * 6.1), -3.4, z, 0.1, 1.8, 0.1, grey, 1, 0, 0, (s * -0.06))
end end
end
for i = 0, _ceil1(44) do
local z = (22 - (i * 2.4))
do local _a65, _i65 = { [0] = -1, 1, n = 2 }, -1
while true do _i65 += 1 if _i65 >= _a65.n then break end
local s = _a65[_i65]
local g = (if (((s < 0) and (z < T1)) and (z > T0)) then "side" else "")
D((s * 6.02), -2.75, z, 0.12, 0.74, 0.56, "#1d3246", 9, 0, 0, 0, g)
if ((z < 15) and (z > (DZ + 1))) then
D((s * 4.36), -2.75, z, 0.08, 0.8, 0.6, "#cfe6ff", 4, 0, 0, 0, g)
end
end end
end
do local _a66, _i66 = { [0] = { [0] = -87, -84, 0.97, -0.1, n = 4 }, { [0] = -90, -87, 0.88, -0.5, n = 4 }, { [0] = -92.4, -90, 0.74, -1.1, n = 4 }, { [0] = -94.2, -92.4, 0.55, -1.9, n = 4 }, { [0] = -95.4, -94.2, 0.32, -2.8, n = 4 }, n = 5 }, -1
while true do _i66 += 1 if _i66 >= _a66.n then break end
local z0 = _a66[_i66][0]
local z1 = _a66[_i66][1]
local k = _a66[_i66][2]
local dy = _a66[_i66][3]
plates(z0, z1, k, dy, { [0] = 1, -1, n = 2 })
D(0, (dy - 0.08), ((z0 + z1) / 2), (9.8 * k), 0.2, (z1 - z0), c, 8)
end end
D(0, -3.9, -95.5, 2.6, 2.4, 0.3, c, 8)
D(0, -1.1, -90.6, 6.4, 0.2, 3.4, "#1d3246", 9, -0.34)
do local _a67, _i67 = { [0] = { [0] = 26, 30, 0.96, 0.1, n = 4 }, { [0] = 30, 34, 0.84, 0.6, n = 4 }, { [0] = 34, 38, 0.68, 1.3, n = 4 }, { [0] = 38, 42, 0.5, 2, n = 4 }, { [0] = 42, 45, 0.3, 2.7, n = 4 }, n = 5 }, -1
while true do _i67 += 1 if _i67 >= _a67.n then break end
local z0 = _a67[_i67][0]
local z1 = _a67[_i67][1]
local k = _a67[_i67][2]
local dy = _a67[_i67][3]
plates(z0, z1, k, dy, { [0] = 1, -1, n = 2 })
D(0, (dy - 0.08), ((z0 + z1) / 2), (9.8 * k), 0.2, (z1 - z0), c, 8)
end end
D(0, 8, 37, 0.7, 12, 8, c, 8, -0.42)
D(0, 12.4, 39.6, 0.8, 3.2, 7.2, c2, 0, -0.42)
D(0, 1.6, 39, 22, 0.4, 5, c, 8)
do local _a68, _i68 = { [0] = -1, 1, n = 2 }, -1
while true do _i68 += 1 if _i68 >= _a68.n then break end
local s = _a68[_i68]
D((s * 10.6), 2.4, 39.6, 0.4, 2, 4, c2, 0, 0, 0, (s * 0.2))
end end
do local _a69, _i69 = { [0] = -1, 1, n = 2 }, -1
while true do _i69 += 1 if _i69 >= _a69.n then break end
local s = _a69[_i69]
for i = 0, _ceil1(7) do
local x = (8 + (i * 5.2))
local w = (12 - (i * 1.25))
D((s * x), (-5.6 + (i * 0.28)), (-24 + (i * 2.6)), 5.6, (0.9 - (i * 0.09)), w, (if _T((i % 2)) then c else "#e2d9ca"), 8, 0, (s * -0.42), (s * 0.055))
end
D((s * 41), -2.6, -6.4, 0.4, 2.8, 3.6, c2, 0, 0, 0, (s * -0.25))
do local _a70, _i70 = { [0] = { [0] = 13.5, -30, n = 2 }, { [0] = 25, -23, n = 2 }, n = 2 }, -1
while true do _i70 += 1 if _i70 >= _a70.n then break end
local x = _a70[_i70][0]
local z = _a70[_i70][1]
D((s * x), -7.5, z, 2.7, 2.7, 6.4, c, 8)
D((s * x), -7.5, z, 2.7, 2.7, 6.3, c, 8, 0, 0, 0.785)
D((s * x), -7.5, (z - 3.2), 2.1, 2.1, 0.3, "#20222c", 0, 0, 0, 0.785)
D((s * x), -7.5, (z + 3.3), 1.5, 1.5, 0.4, "#ffb45c", 4)
D((s * x), -6.2, (z + 1), 0.4, 1.6, 3, grey, 1)
end end
end end
B(0, -0.7, 4, 9.6, 0.7, 44, c, 8)
B(0, -0.7, -53, 9.6, 0.7, 62, c, 8)
do local _a71, _i71 = { [0] = -1, 1, n = 2 }, -1
while true do _i71 += 1 if _i71 >= _a71.n then break end
local s = _a71[_i71]
B((s * 3.4), -0.7, HZ, 2.8, 0.7, 4, c, 8)
D((s * 4.3), 0.04, -29, 0.12, 0.06, 108, c2, 0)
end end
for i = 0, _ceil1(26) do
local z = (23 - (i * 4.1))
if (math.abs((z - HZ)) > 3) then
D(0, 0.03, z, 1.9, 0.05, 2.6, "#4c4d63", 6)
end
end
B(0, -0.72, HZ, 4, 0.7, 4, "#a9a4b6", 1, { g = "lid" })
do local _a72, _i72 = { [0] = -1, 1, n = 2 }, -1
while true do _i72 += 1 if _i72 >= _a72.n then break end
local s = _a72[_i72]
D((s * 1.85), 0.03, HZ, 0.3, 0.1, 4, "#ffd23f", 3, 0, 0, 0, "lid")
D(0, 0.03, (HZ + (s * 1.85)), 3.4, 0.1, 0.3, "#ffd23f", 3, 0, 0, 0, "lid")
end end
local roofBox = function(x, z, w, h, d)
return B(x, 0, z, w, h, d, "#a9a4b6", 1)
end
roofBox(-2.6, 2, 2.6, 1.5, 1.6)
roofBox(2.7, -5, 2.6, 1.5, 1.8)
roofBox(-2.4, -12, 2.4, 1.4, 1.6)
roofBox(2.8, -28, 2.6, 1.6, 2)
do local _a73, _i73 = { [0] = 8, -32, -52, -70, n = 4 }, -1
while true do _i73 += 1 if _i73 >= _a73.n then break end
local z = _a73[_i73]
D(-3.9, 1.1, z, 0.14, 2.2, 0.14, "#2b2a45")
D(-3.9, 2.3, z, 0.36, 0.36, 0.36, "#ff5a3c", 4)
end end
H(0, 1.8, 21, { [0] = 0, 0, 16, n = 3 }, { id = "tail", reach = 70 })
D(0, 0.9, 21, 0.22, 1.8, 0.22, "#ffd23f", 3)
do local _a74, _i74 = { [0] = -1, 1, n = 2 }, -1
while true do _i74 += 1 if _i74 >= _a74.n then break end
local s = _a74[_i74]
D((s * 2.05), -0.3, HZ, 0.5, 0.5, 4.4, "#2a2326", 0, 0, 0, (s * 0.3), "hole")
D(0, -0.3, (HZ + (s * 2.05)), 4.2, 0.5, 0.5, "#2a2326", 0, (s * 0.3), 0, 0, "hole")
for i = 0, _ceil1(3) do
D((s * 1.9), 0.12, ((HZ - 1.4) + (i * 1.4)), 0.9, 0.08, 1, "#5b4038", 1, 0, (i * 0.3), (s * (0.5 + (i * 0.16))), "hole")
D((s * 1.75), -1, ((HZ - 1.5) + (i * 1.5)), 0.1, (0.9 + (i * 0.3)), 0.1, "#ff8a3c", 4, (0.2 * i), 0, (s * 0.2), "hole")
end
end end
for i = 0, _ceil1(7) do
local z = ((T0 + 1) + (i * 1.7))
D(-5.1, (-0.9 - ((i % 2) * 0.3)), z, 1.7, 0.08, 1.5, "#5b4038", 1, (0.2 * ((i % 3) - 1)), 0.2, (0.7 + ((i % 3) * 0.25)), "torn")
D(-5, (f - 0.1), z, 1.5, 0.1, 1.4, "#4a3a3a", 1, 0, 0.3, (-0.3 - ((i % 3) * 0.2)), "torn")
end
do local _a75, _i75 = { [0] = T0, T1, n = 2 }, -1
while true do _i75 += 1 if _i75 >= _a75.n then break end
local z = _a75[_i75]
for i = 0, _ceil1(4) do
D(-5.2, (-1.2 - (i * 1.1)), z, 0.9, 1, 0.5, "#2a2326", 0, (0.3 * i), 0.4, (0.5 * i), "torn")
end
end end
for i = 0, _ceil1(5) do
D(-4.5, (-1 - ((i % 3) * 0.5)), ((T0 + 1.5) + (i * 2.2)), 0.07, (1.2 + ((i % 2) * 0.7)), 0.07, "#ff8a3c", 4, (0.1 * i), 0, 0.3, "torn")
end
B(0, (f - 0.5), -30.5, 9.4, 0.5, 97, "#4a3b4c", 1)
D(0, (f + 0.02), -21, 1.6, 0.04, 76, "#8e3038", 0)
do local _a76, _i76 = { [0] = -1, 1, n = 2 }, -1
while true do _i76 += 1 if _i76 >= _a76.n then break end
local s = _a76[_i76]
D((s * 0.86), (f + 0.03), -21, 0.07, 0.05, 76, gold, 4)
end end
local wall = function(s, z0, z1, g)
if g == nil then g = "" end
B((s * 4.55), f, ((z0 + z1) / 2), 0.3, 4.2, (z1 - z0), "#e9dcc6", 1, { g = g })
if (z0 >= DZ) then
D((s * 3.75), -1.36, ((z0 + z1) / 2), 1.3, 0.7, ((z1 - z0) - 0.1), "#f4ead8", 0, 0, 0, (s * 0.16), g)
D((s * 3.06), -1.72, ((z0 + z1) / 2), 0.1, 0.07, ((z1 - z0) - 0.1), "#ffe2b0", 4, 0, 0, 0, g)
D((s * 4.34), (f + 0.5), ((z0 + z1) / 2), 0.1, 1, (z1 - z0), "#7a5f4c", 2, 0, 0, 0, g)
end
end
wall(1, -78, DZ)
wall(-1, -78, DZ)
wall(1, DZ, 16)
wall(-1, DZ, T0)
wall(-1, T0, T1, "side")
wall(-1, T1, 16)
B(0, f, 16.4, 9.4, 4.2, 0.8, "#d9ccb6", 1)
B(0, f, -78.4, 9.4, 4.2, 0.8, "#4c4d63", 1)
for i = 0, _ceil1(17) do
local z = (13 - (i * 4.4))
if (math.abs((z - HZ)) > 2.6) then
D(0, -0.76, z, 1.7, 0.1, 2.2, "#fff0d2", 4)
end
end
for i = 0, _ceil1(21) do
local z = (12 - (i * 3.3))
if ((math.abs((z - HZ)) < 3) or (z < (DZ + 5))) then
continue
end
do local _a77, _i77 = { [0] = -1, 1, n = 2 }, -1
while true do _i77 += 1 if _i77 >= _a77.n then break end
local s = _a77[_i77]
local b = (if (((s < 0) and (z < (T1 + 0.6))) and (z > (T0 - 0.6))) then "side" else "")
B((s * 2.95), f, z, 2.6, 0.55, 0.9, "#27405c", 0, { g = b })
B((s * 2.95), f, (z + 0.5), 2.6, 1.28, 0.22, "#2f4d6e", 0, { g = b })
do local _a78, _i78 = { [0] = 2.3, 3.6, n = 2 }, -1
while true do _i78 += 1 if _i78 >= _a78.n then break end
local e = _a78[_i78]
D((s * e), (f + 1.36), (z + 0.48), 0.74, 0.42, 0.2, "#f4ead8", 0, 0, 0, 0, b)
D((s * e), (f + 0.9), (z + 0.37), 1.08, 0.8, 0.06, "#3a5d84", 0, 0, 0, 0, b)
end end
end end
end
do local _a79, _i79 = { [0] = -1, 1, n = 2 }, -1
while true do _i79 += 1 if _i79 >= _a79.n then break end
local s = _a79[_i79]
B((s * 3), f, DZ, 3.3, 4.2, 0.6, "#5d6274", 1)
end end
B(0, (f + 3), DZ, 2.8, 1.2, 0.6, "#5d6274", 1)
do local _a80, _i80 = { [0] = -1, 1, n = 2 }, -1
while true do _i80 += 1 if _i80 >= _a80.n then break end
local s = _a80[_i80]
D((s * 1.42), (f + 1.5), DZ, 0.2, 3.1, 0.8, gold, 3)
end end
D(0, (f + 3.08), DZ, 3, 0.2, 0.8, gold, 3)
B(0, f, DZ, 2.7, 3, 0.5, "#3d4150", 1, { g = "vd" })
D(0, (f + 1.55), (DZ + 0.32), 1.5, 1.5, 0.16, gold, 1, 0, 0, 0.785, "vd")
D(0, (f + 1.55), (DZ + 0.32), 1.5, 1.5, 0.15, gold, 1, 0, 0, 0, "vd")
D(0, (f + 1.55), (DZ + 0.44), 0.5, 0.5, 0.2, "#2b2a45", 1, 0, 0, 0.4, "vd")
do local _a81, _i81 = { [0] = 0, 1.05, 2.1, n = 3 }, -1
while true do _i81 += 1 if _i81 >= _a81.n then break end
local a = _a81[_i81]
D(0, (f + 1.55), (DZ + 0.5), 1.3, 0.12, 0.1, "#2b2a45", 1, 0, 0, a, "vd")
end end
do local _a82, _i82 = { [0] = -1, 1, n = 2 }, -1
while true do _i82 += 1 if _i82 >= _a82.n then break end
local s = _a82[_i82]
for i = 0, _ceil1(5) do
local z = (-63.4 - (i * 3.1))
local n = (3 + (((i * 2) + (if (s > 0) then 1 else 0)) % 3))
B((s * 3.55), f, z, 1.6, 0.24, 2.3, "#5a4030", 2)
for y = 0, _ceil1(n) do
for k = 0, _ceil1(3) do
D((s * (3.06 + (k * 0.5))), ((f + 0.36) + (y * 0.25)), (z + (if _T((y % 2)) then 0.05 else -0.05)), 0.44, 0.22, (2 - (y * 0.16)), (if _T((k % 2)) then "#ffc64a" else gold), 1, 0, (0.02 * (k - 1)), 0)
end
end
D((s * 2.62), -2.9, (z + 1.5), 0.08, 4, 0.08, grey, 1)
D((s * 3.4), (((f + 0.36) + (n * 0.25)) + 0.02), z, 0.1, 0.1, 1.6, "#fff2b8", 4)
end
end end
do local _a83, _i83 = { [0] = { [0] = -1.3, -64.5, n = 2 }, { [0] = 1.3, -69.5, n = 2 }, { [0] = -0.2, -74.5, n = 2 }, n = 3 }, -1
while true do _i83 += 1 if _i83 >= _a83.n then break end
local x = _a83[_i83][0]
local z = _a83[_i83][1]
I(x, (f + 0.7), z, "gold")
end end
I(0.9, (f + 0.8), -61.9, "health")
I(-2, 0.8, -1, "ammo")
I(-1, (f + 0.8), -25, "health")
I(1, (f + 0.8), -53, "ammo")
I(1.1, (f + 0.8), -33, "health")
I(-3.8, 0.8, -15.4, "health")
F("tin", 0.6, 0, 0, "r")
F("shield", -1.2, 0, -8, "r")
F("drone", 0, 4, -14, "r")
F("elite", 1, 0, -14, "r")
F("tin", -0.4, f, -31, "c")
F("tin", 0.7, f, -37, "c")
F("shield", 0, f, -43, "c")
F("elite", -0.5, f, -50, "c")
F("brute", 0, f, -56, "c2")
F("tin", 0.5, f, 4, "c2")
F("elite", -0.6, f, 8, "c2")
F("raptor", -17, -4, -42, "j", { n2 = 0 })
F("raptor", -23, -2.4, -36, "j", { n2 = 1 })
hull(W, 15, 8, 62, 26, 6, "#ffd9a0", "#2f8f86", "sp")
nose(W, 15, 8, 36, 6, "#ffd9a0", "#2f8f86", "sp")
D(15, 7.5, 48, 16, 0.5, 5, "#ffd9a0", 8, 0, 0, 0, "sp")
do local _a84, _i84 = { [0] = -1, 1, n = 2 }, -1
while true do _i84 += 1 if _i84 >= _a84.n then break end
local s = _a84[_i84]
D((15 + (s * 7.6)), 7.8, 48, 1, 0.6, 5, "#2f8f86", 0, 0, 0, 0, "sp")
D((15 + (s * 3.2)), 10.4, 60.4, 0.5, 5.4, 4, "#2f8f86", 0, -0.3, 0, (s * -0.2), "sp")
end end
H(15, 9.5, 42, { [0] = 15, 8, 48, n = 3 }, { g = "sp", id = "sp", off = true, reach = 64 })
D(15, 8.7, 42, 0.22, 1.5, 0.22, "#ffd23f", 3, 0, 0, 0, "sp")
local bang = function(G, x, y, z)
boom(G, x, y, z, 3.3, 30, false)
_push(W.vents, { [0] = x, y, z, n = 3 })
ev(G, "blown", { x = x, y = y, z = z })
G.fuse = nil
end
local set = function(x, y, z)
return function(G)
G.fuse = { x = x, y = y, z = z, t = 2.5 }
ev(G, "fuse")
end
end
S({ goal = "Hook on to the flying bank", at = { [0] = 0, 0, 15, n = 3 }, r = 6, cp = { [0] = 13, 8, 42, 0.5, n = 4 }, say = { [0] = "q0", "q1", "q2", n = 3 }, way = { [0] = { [0] = "hook", n = 1 }, { [0] = 0, 12, n = 2 }, n = 2 } })
S({ goal = "Clear the roof", kill = "r", cp = { [0] = 0, 0, 15, 0, n = 4 }, wake = { [0] = "r", n = 1 }, way = { [0] = { [0] = 0, 12, n = 2 }, { [0] = 0.4, 4, n = 2 }, { [0] = -0.4, -4, n = 2 }, n = 3 } })
S({ goal = "Put a charge on the loose plate", at = { [0] = 0, 0, HZ, n = 3 }, r = 1.9, cp = { [0] = 0, 0, -6, 0, n = 4 }, say = { [0] = "q3", n = 1 }, way = { [0] = { [0] = 0.2, -8, n = 2 }, { [0] = 0, -15, n = 2 }, { [0] = 0, HZ, n = 2 }, n = 3 } })
S({ goal = "Get back!", wait = 2.5, cp = { [0] = 0, 0, -13, 0, n = 4 }, say = { [0] = "q4", n = 1 }, enter = set(0, 0.1, HZ), done = function(G)
W.groups.lid.y = -400
W.groups.hole.y = 0
bang(G, 0, 0.2, HZ)
end, way = { [0] = { [0] = 0, -13, n = 2 }, n = 1 } })
S({ goal = "Drop into the cabin", at = { [0] = 0, f, HZ, n = 3 }, r = 4, cp = { [0] = 0, 0, -12, 0, n = 4 }, way = { [0] = { [0] = 0, -14, n = 2 }, { [0] = 0, HZ, n = 2 }, n = 2 } })
S({ goal = "Fight to the vault", kill = "c", cp = { [0] = 0, f, -19, 0, n = 4 }, say = { [0] = "q5", "q6", n = 2 }, wake = { [0] = "c", n = 1 }, way = { [0] = { [0] = 0, -22, n = 2 }, { [0] = 0, -28, n = 2 }, { [0] = 0, -34, n = 2 }, { [0] = 0, -40, n = 2 }, n = 4 } })
S({ goal = "The steward isn't happy", kill = "c2", cp = { [0] = 0, f, -38, 0, n = 4 }, say = { [0] = "q7", n = 1 }, wake = { [0] = "c2", n = 1 }, way = { [0] = { [0] = 0, -40, n = 2 }, { [0] = 0, -28, n = 2 }, { [0] = 0, -14, n = 2 }, { [0] = 0, -4, n = 2 }, { [0] = 0, -14, n = 2 }, { [0] = 0, -28, n = 2 }, n = 6 }, loop = true })
S({ goal = "Put the last charge on the vault", at = { [0] = 0, f, (DZ + 1.6), n = 3 }, r = 1.9, cp = { [0] = 0, f, -48, 0, n = 4 }, say = { [0] = "q8", n = 1 }, way = { [0] = { [0] = 0, -46, n = 2 }, { [0] = 0, -54, n = 2 }, { [0] = 0, (DZ + 1.7), n = 2 }, n = 3 } })
S({ goal = "Get back!", wait = 2.5, cp = { [0] = 0, f, -50, 0, n = 4 }, enter = set(0, (f + 1.5), (DZ + 0.5)), done = function(G)
W.groups.vd.y = -400
bang(G, 0, (f + 1.6), DZ)
end, way = { [0] = { [0] = 0, -52, n = 2 }, n = 1 } })
S({ goal = "Fill the bag", gold = 3, cp = { [0] = 0, f, -56, 0, n = 4 }, say = { [0] = "q9", "q10", n = 2 }, way = { [0] = { [0] = 0, -58, n = 2 }, { [0] = 0, -61.6, n = 2 }, { [0] = -1.3, -64.5, n = 2 }, { [0] = 1.3, -69.5, n = 2 }, { [0] = -0.2, -74.5, n = 2 }, n = 5 } })
S({ goal = "Jets! Back to the cabin", at = { [0] = 0.5, f, -54, n = 3 }, r = 3, cp = { [0] = 0, f, -66, PI, n = 4 }, say = { [0] = "q11", n = 1 }, enter = function(G)
return ev(G, "alarm")
end, done = function(G)
W.groups.side.y = -400
W.groups.torn.y = 0
for i = 0, _ceil1(4) do
ev(G, "boom", { x = -4.8, y = (-2.8 + (i % 2)), z = ((T0 + 1.5) + (i * 3)), R = 3 })
end
_push(W.vents, { [0] = -4.8, -2.6, -40, n = 3 })
W.torn = true
end, way = { [0] = { [0] = 0, -66, n = 2 }, { [0] = 0, -62, n = 2 }, { [0] = 0, -58, n = 2 }, { [0] = 0.5, -54, n = 2 }, n = 4 } })
S({ goal = "Shoot down the jets", kill = "j", boss = "j", name = { [0] = "The Vultures", "Shoot them through the hole", n = 2 }, cp = { [0] = 1, f, -48, 0.9, n = 4 }, say = { [0] = "q12", n = 1 }, wake = { [0] = "j", n = 1 }, way = { [0] = { [0] = 0.9, -47, n = 2 }, { [0] = 0.9, -42, n = 2 }, { [0] = 0.9, -37, n = 2 }, { [0] = 0.9, -42, n = 2 }, n = 4 }, loop = true })
S({ goal = "Hook on to Dot's plane", on = "sp", cp = { [0] = 0.9, f, -44, 1.3, n = 4 }, time = 45, say = { [0] = "q13", n = 1 }, enter = function(G)
hookOn(G, "sp")
local o = W.groups.sp
o.x = -70
o.y = -1
o.z = -94
end, way = { [0] = { [0] = 0.9, -42, n = 2 }, { [0] = -1.2, -41, n = 2 }, { [0] = "face", -14, -47, n = 3 }, { [0] = "hook", "sp", n = 2 }, n = 4 } })
S({ goal = "", wait = 5.2, say = { [0] = "q14", "q15", "q16", n = 3 }, enter = function(G)
G.p.safe = 9
ev(G, "goodbye")
end })
W.tick = function(G, dt)
local o = W.groups.sp
local n = G.step
local k = math.min(1, (dt * 1.3))
local sway = (math.sin((G.t * 0.7)) * 0.4)
if _T(G.fuse) then
G.fuse.t -= dt
end
if _T(W.torn) then
G.alt = math.max(430, (G.alt - (dt * (if (n > 11) then 42 else 17))))
G.kmh += (((742 - G.kmh) * dt) * 0.2)
end
if (n == 0) then
o.x = sway
o.y = (math.sin((G.t * 0.9)) * 0.25)
else
if (n < 12) then
o.x += (dt * 16)
o.y += (dt * 9)
if (o.x > 160) then
o.y = -400
end
else
if (n == 12) then
o.x += (((-29.4 + sway) - o.x) * k)
o.y += ((-13.4 - o.y) * k)
o.z += ((-89 - o.z) * k)
else
local q = math.min(14, (G.stepT * 5))
o.x -= ((dt * q) * 0.8)
o.y += ((dt * q) * 0.55)
o.z -= ((dt * q) * 0.5)
end
end
end
if (n >= 11) then
G.roll -= dt
if (G.roll <= 0) then
local a = (n > 12)
local q = ((G.t * 7.3) % 1)
local e = ((G.t * 3.1) % 1)
G.roll = (if _T(a) then 0.2 else (1.1 + q))
ev(G, "boom", { x = (if _T(a) then ((q - 0.5) * 12) else (if (q < 0.5) then -9 else 8)), y = (if _T(a) then (-7 + (e * 8)) else -9.5), z = (if _T(a) then (-84 + (e * 104)) else ((G.p.z - 12) + (e * 24))), R = (if _T(a) then 5 else 1.6) })
end
end
end
W.groups.hole.y = -400
W.groups.torn.y = -400
W.signs = { [0] = { x = 6.25, y = -1.55, z = -2, w = 17, h = 1.5, side = 1, t = "VALE AIR BANK" }, { x = -6.25, y = -1.55, z = -2, w = 17, h = 1.5, side = -1, t = "VALE AIR BANK" }, n = 2 }
W.intro = { [0] = { [0] = { [0] = 40, 9, -58, n = 3 }, { [0] = 0, -3, -30, n = 3 }, n = 2 }, { [0] = { [0] = -34, 7, 10, n = 3 }, { [0] = 0, -2, -22, n = 3 }, n = 2 }, { [0] = { [0] = 7, 15, 66, n = 3 }, { [0] = 3, 1, 6, n = 3 }, n = 2 }, n = 3 }
W.lamps = { [0] = { [0] = 0, -1.6, -44, "#ffd9a0", 26, n = 5 }, { [0] = 0, -1.6, -8, "#ffd9a0", 24, n = 5 }, { [0] = 0, -1.4, -69, "#ffcf7a", 26, n = 5 }, n = 3 }
do return W end
end
ev = function(G, t, o)
local e = _merge((if _T(o) then o else {  }), {  })
e.t = t
_push(G.ev, e)
end
hookOn = function(G, id)
do local _a85, _i85 = G.W.hooks, -1
while true do _i85 += 1 if _i85 >= _a85.n then break end
local h = _a85[_i85]
if (h.id == id) then
h.on = true
end
end end
end
rand = function(G)
G.rnd = ((G.rnd * 16807) % 2147483647)
do return (G.rnd / 2147483647) end
end
wrap = function(a)
do return math.atan2(math.sin(a), math.cos(a)) end
end
wake = function(G, tag)
do local _a86, _i86 = G.foes, -1
while true do _i86 += 1 if _i86 >= _a86.n then break end
local f = _a86[_i86]
if ((f.tag == tag) and (f.st == "off")) then
f.st = "idle"
if _T(f.boss) then
f.alert = true
f.sus = 1
f.modeT = 1.2
end
ev(G, "wake", { n = f.n })
end
end end
end
buckets = function(W)
W.near = {  }
W.loose = { n = 0 }
do local _a87, _i87 = W.boxes, -1
while true do _i87 += 1 if _i87 >= _a87.n then break end
local b = _a87[_i87]
if _T(b.ghost) then
continue
end
if (b.gn ~= "") then
_push(W.loose, b)
continue
end
local a = math.floor((b.z0 / 10))
local c = math.floor((b.z1 / 10))
for i = a, c do
local k = (_S("z") .. _S(i))
if not _T(W.near[k]) then
W.near[k] = { n = 0 }
end
_push(W.near[k], b)
end
end end
W.none = { n = 0 }
end
next = function(G)
local old = G.W.steps[G.step]
if (_T(old) and _T(old.done)) then
old.done(G)
end
G.step += 1
local s = G.W.steps[G.step]
if not _T(s) then
G.st = "won"
ev(G, "won")
do return  end
end
G.stepT = 0
if _T(s.time) then
G.left = s.time
end
if _T(s.cp) then
G.cp = s.cp
end
if _T(s.enter) then
s.enter(G)
end
if _T(s.wake) then
do local _a88, _i88 = s.wake, -1
while true do _i88 += 1 if _i88 >= _a88.n then break end
local w = _a88[_i88]
wake(G, w)
end end
end
if _T(s.kill) then
wake(G, s.kill)
end
if _T(s.say) then
ev(G, "say", { ids = s.say })
end
ev(G, "step", { goal = s.goal })
if _T(s.boss) then
G.p.safe = math.max(G.p.safe, 1)
ev(G, "boss", { name = s.name[0], sub = s.name[1], tag = s.boss })
end
if _T(s.choice) then
G.st = "choice"
ev(G, "choice")
end
end
die = function(G, why)
local p = G.p
local s = G.W.steps[G.step]
G.deaths += 1
ev(G, "die", { why = why })
if _T(G.W.reset) then
G.W.reset(G)
end
if ((s.back ~= nil) and _T(G.W.planes)) then
local q = G.W.planes[s.back]
G.cp = { [0] = q.x, q.y, ((q.z + (q.L / 2)) - 5), 0, n = 4 }
end
local c = G.cp
p.x = c[0]
p.y = (c[1] + 0.05)
p.z = c[2]
p.vx = 0
p.vy = 0
p.vz = 0
p.hp = 100
p.hurt = 9
p.zip = nil
p.on = nil
p.yaw = c[3]
p.pitch = 0
p.rel = 0
p.safe = 2.4
p.dash = 0
p.down = 0
p.focus = math.max(p.focus, 50)
p.focusOn = false
p.emp = math.max(p.emp, 1)
p.mag.rifle = 30
p.ammo.rifle = math.max(p.ammo.rifle, 90)
if _T(s.time) then
G.left = s.time
end
G.shots = { n = 0 }
G.rings = { n = 0 }
G.beams = { n = 0 }
G.marks = { n = 0 }
G.mines = { n = 0 }
G.alarm = false
if _T(G.ride) then
G.ride.v = 20
G.ride.y = 0
G.ride.vy = 0
G.ride.cars = { n = 0 }
end
do local _a89, _i89 = G.W.items, -1
while true do _i89 += 1 if _i89 >= _a89.n then break end
local i = _a89[_i89]
if (i.kind == "health") then
i.got = false
end
end end
do local _a90, _i90 = G.foes, -1
while true do _i90 += 1 if _i90 >= _a90.n then break end
local f = _a90[_i90]
if ((f.st == "idle") and (f.kind ~= "jet")) then
f.x = f.sx
f.y = f.hy
f.z = f.sz
f.hx = f.sx
f.hz = f.sz
f.vx = 0
f.vy = 0
f.vz = 0
f.pi = 0
f.alert = f.boss
f.sus = 0
f.cool = 2
f.stun = 0
f.wind = 0
f.dash = 0
f.open = 0
f.mode = ""
f.modeT = 1.5
f.burst = 0
if _T(f.boss) then
f.hp = math.min(f.max, (f.hp + (f.max * 0.2)))
else
f.hp = f.max
f.shield = (f.kind == "shield")
end
if _T(G.ride) then
f.z = (p.z + (if (f.kind == "biker") then 16 else -70))
f.mode = ""
end
end
end end
end
overlaps = function(b, x, y, z, r, h)
local g = b.g
do return (((((((x + r) > (b.x0 + g.x)) and ((x - r) < (b.x1 + g.x))) and ((z + r) > (b.z0 + g.z))) and ((z - r) < (b.z1 + g.z))) and ((y + h) > (b.y0 + g.y))) and (y < (b.y1 + g.y))) end
end
hit = function(G, x, y, z, r, h)
local W = G.W
local a = math.floor(((z - r) / 10))
local c = math.floor(((z + r) / 10))
for i = a, c do
local l = W.near[(_S("z") .. _S(i))]
if _T(l) then
do local _a91, _i91 = l, -1
while true do _i91 += 1 if _i91 >= _a91.n then break end
local b = _a91[_i91]
if overlaps(b, x, y, z, r, h) then
do return b end
end
end end
end
end
do local _a92, _i92 = W.loose, -1
while true do _i92 += 1 if _i92 >= _a92.n then break end
local b = _a92[_i92]
if overlaps(b, x, y, z, r, h) then
do return b end
end
end end
do return nil end
end
slide = function(G, e, ax, d, up)
if (d == 0) then
do return  end
end
e[ax] += d
local b = hit(G, e.x, (e.y + 0.02), e.z, e.r, (e.h - 0.04))
if not _T(b) then
do return  end
end
local top = ((b.y1 + b.g.y) - e.y)
if (((_T(e.ground) and (top <= up)) and (top > 0)) and not _T(hit(G, e.x, ((e.y + top) + 0.02), e.z, e.r, (e.h - 0.04)))) then
e.y += (top + 0.001)
do return  end
end
e[ax] -= d
if (ax == "x") then
e.vx = 0
else
e.vz = 0
end
e.bump = true
end
move = function(G, e, dt)
local up = (if _T(e.kind) then 0.4 else 0.55)
slide(G, e, "x", (e.vx * dt), up)
slide(G, e, "z", (e.vz * dt), up)
local dy = (e.vy * dt)
e.y += dy
e.ground = false
local b = hit(G, e.x, e.y, e.z, (e.r * 0.96), e.h)
if _T(b) then
if (dy <= 0) then
local top = (b.y1 + b.g.y)
if ((top - e.y) < 0.9) then
e.fell = e.vy
e.y = top
e.ground = true
e.on = b.g
else
e.y -= dy
end
else
e.y = (((b.y0 + b.g.y) - e.h) - 0.001)
end
e.vy = 0
end
end
rayBox = function(b, x, y, z, ix, iy, iz, best)
local g = b.g
local a = 0
local c = best
local t1 = (((b.x0 + g.x) - x) * ix)
local t2 = (((b.x1 + g.x) - x) * ix)
if (t1 > t2) then
local q = t1
t1 = t2
t2 = q
end
if (t1 > a) then
a = t1
end
if (t2 < c) then
c = t2
end
if (a > c) then
do return best end
end
t1 = (((b.y0 + g.y) - y) * iy)
t2 = (((b.y1 + g.y) - y) * iy)
if (t1 > t2) then
local q = t1
t1 = t2
t2 = q
end
if (t1 > a) then
a = t1
end
if (t2 < c) then
c = t2
end
if (a > c) then
do return best end
end
t1 = (((b.z0 + g.z) - z) * iz)
t2 = (((b.z1 + g.z) - z) * iz)
if (t1 > t2) then
local q = t1
t1 = t2
t2 = q
end
if (t1 > a) then
a = t1
end
if (t2 < c) then
c = t2
end
if (a > c) then
do return best end
end
do return a end
end
inv = function(v)
do return (if (math.abs(v) < 1e-7) then (if (v < 0) then -10000000 else 10000000) else (1 / v)) end
end
ray = function(G, x, y, z, dx, dy, dz, max)
local best = max
local W = G.W
local ix = inv(dx)
local iy = inv(dy)
local iz = inv(dz)
do local _a93, _i93 = W.loose, -1
while true do _i93 += 1 if _i93 >= _a93.n then break end
local b = _a93[_i93]
best = rayBox(b, x, y, z, ix, iy, iz, best)
end end
local i = math.floor((z / 10))
local end_ = math.floor(((z + (dz * max)) / 10))
local st = (if (end_ >= i) then 1 else -1)
local k = 0
while (k < 40) do
local l = W.near[(_S("z") .. _S(i))]
if _T(l) then
do local _a94, _i94 = l, -1
while true do _i94 += 1 if _i94 >= _a94.n then break end
local b = _a94[_i94]
best = rayBox(b, x, y, z, ix, iy, iz, best)
end end
end
if (i == end_) then
break
end
i += st
local edge = (if (st > 0) then (i * 10) else ((i + 1) * 10))
if (((edge - z) * iz) > best) then
break
end
k += 1
end
do return best end
end
see = function(G, x, y, z, X, Y, Z, slack)
local dx = (X - x)
local dy = (Y - y)
local dz = (Z - z)
local d = (if _T(hyp(dx, dy, dz)) then hyp(dx, dy, dz) else 0.000001)
do return (ray(G, x, y, z, (dx / d), (dy / d), (dz / d), d) >= (d - (if _T(slack) then slack else 0.1))) end
end
look = function(p)
local c = math.cos(p.pitch)
do return { [0] = (-math.sin(p.yaw) * c), math.sin(p.pitch), (-math.cos(p.yaw) * c), n = 3 } end
end
hookFire = function(G)
local p = G.p
if (_T(p.zip) or (p.hc > 0)) then
do return  end
end
local t = C.target(G)
p.hc = 0.45
if not _T(t) then
ev(G, "hookmiss")
do return  end
end
if _T(t.h) then
p.zip = { h = t.h, t = 0, T = clamp((t.d / 34), 0.38, 1.9), x = p.x, y = p.y, z = p.z, up = math.min(3.4, (t.d * 0.07)) }
p.on = nil
ev(G, "zip", { x = t.x, y = t.y, z = t.z })
do return  end
end
local f = t.f
local d = (if _T(hyp((p.x - f.x), (p.z - f.z))) then hyp((p.x - f.x), (p.z - f.z)) else 1)
ev(G, "yank", { n = f.n })
G.yanks += 1
if _T(f.boss) then
f.stun = 4.4
f.open = 0
f.mode = "down"
f.modeT = 4.4
f.vy = -9
f.wind = 0
f.dash = 0
ev(G, "stun", { n = f.n })
do return  end
end
if _T(f.shield) then
f.shield = false
f.stun = 1
ev(G, "shieldoff", { n = f.n, x = f.x, y = (f.y + 1), z = f.z })
noise(G, f.x, f.z, 12)
do return  end
end
f.stun = 2
f.vx = (((p.x - f.x) / d) * 12)
f.vz = (((p.z - f.z) / d) * 12)
f.vy = 5.4
f.alert = true
f.sus = 1
if (f.kind == "drone") then
hurt(G, f, 40, false, 0, 0)
end
end
noise = function(G, x, z, R)
do local _a95, _i95 = G.foes, -1
while true do _i95 += 1 if _i95 >= _a95.n then break end
local f = _a95[_i95]
if ((((f.st == "idle") and not _T(f.boss)) and not _T(f.alert)) and (hyp((f.x - x), (f.z - z)) < R)) then
spot(G, f)
end
end end
end
spot = function(G, f)
if _T(f.alert) then
do return  end
end
f.alert = true
f.sus = 1
f.cool = ((0.55 + ((f.n % 3) * 0.3)) * G.D.cool)
ev(G, "spot", { n = f.n })
local s = G.W.steps[G.step]
if ((_T(s) and _T(s.stealth)) and not _T(G.alarm)) then
G.alarm = true
G.ghost = false
ev(G, "alarm")
wake(G, "alarm")
do local _a96, _i96 = G.foes, -1
while true do _i96 += 1 if _i96 >= _a96.n then break end
local o = _a96[_i96]
if ((o.tag == "alarm") and (o.st == "idle")) then
o.alert = true
o.sus = 1
end
end end
end
end
takedown = function(G, f)
local p = G.p
f.st = "dead"
f.deadT = 0
G.kills += 1
G.sneaks += 1
p.down = 0.75
p.safe = math.max(p.safe, 0.9)
p.focus = math.min(100, (p.focus + 30))
p.yaw = math.atan2((p.x - f.x), (p.z - f.z))
ev(G, "takedown", { n = f.n, x = f.x, y = f.y, z = f.z })
do local _a97, _i97 = G.foes, -1
while true do _i97 += 1 if _i97 >= _a97.n then break end
local o = _a97[_i97]
if (((((o.st == "idle") and not _T(o.boss)) and not _T(o.alert)) and (hyp((o.x - f.x), (o.z - f.z)) < 9)) and see(G, o.x, (o.y + 1.5), o.z, f.x, (f.y + 1), f.z, 0.5)) then
spot(G, o)
end
end end
end
factor = function(f)
if not _T(f.boss) then
do return 1 end
end
if (f.stun > 0) then
do return 1.8 end
end
if ((f.kind == "ace") or (f.kind == "deuce")) then
do return (if (f.open > 0) then 1.6 else 1) end
end
if (f.kind == "vale") then
do return (if (f.mode == "fly") then 0.3 else 1) end
end
if (f.kind == "raptor") then
do return 1 end
end
do return (if (f.open > 0) then 1.1 else (if (f.kind == "walker") then 0.3 else 0.45)) end
end
hurt = function(G, f, d, head, fx, fz)
if (f.st ~= "idle") then
do return  end
end
if (_T(f.shield) and ((fx ~= 0) or (fz ~= 0))) then
local a = math.abs(wrap((math.atan2(-fx, -fz) - f.yaw)))
if (a < 1.05) then
ev(G, "clang", { n = f.n, x = f.x, y = (f.y + 1.1), z = f.z })
f.alert = true
f.sus = 1
do return  end
end
end
if (not _T(f.alert) and not _T(f.boss)) then
d *= 3
end
d *= factor(f)
f.hp -= d
f.flash = 0.05
local was = f.alert
if ((f.hp > 0) and not _T(was)) then
spot(G, f)
end
ev(G, "hit", { n = f.n, d = _round(d), head = (not not _T(head)), weak = (factor(f) < 0.5) })
G.p.focus = math.min(100, (G.p.focus + math.min(4, (d * 0.05))))
if _T(f.boss) then
local ph = (if (f.hp < (f.max * 0.33)) then 2 else (if (f.hp < (f.max * 0.66)) then 1 else 0))
if (ph > f.phase) then
f.phase = ph
ev(G, "phase", { n = f.n, phase = ph })
if (f.kind == "vale") then
wake(G, (_S("v") .. _S(ph)))
f.mode = "fly"
f.modeT = 10
f.stun = 0
ev(G, "say", { ids = { [0] = (if (ph == 2) then "e8" else "e7"), n = 1 } })
end
if ((f.kind == "foreman") and (ph == 1)) then
wake(G, "b3b")
end
end
end
if (f.hp <= 0) then
dead(G, f)
end
end
dead = function(G, f)
f.st = "dead"
f.deadT = 0
f.hp = 0
G.kills += 1
local p = G.p
ev(G, "kill", { n = f.n, kind = f.kind, x = f.x, y = f.y, z = f.z, boss = f.boss })
p.focus = math.min(100, (p.focus + 9))
if (f.kind == "jet") then
if (_filter(G.foes, function(o)
return ((o.kind == "jet") and (o.st == "idle"))
end).n == 2) then
ev(G, "say", { ids = { [0] = "c6", n = 1 } })
end
end
if (_T(f.boss) and not _some(G.foes, function(o)
return (if (_T(o.boss) and (o.st == "idle")) then (o.tag == f.tag) else (if _T(o.boss) then (o.st == "idle") else o.boss))
end)) then
ev(G, "bossdown", { n = f.n })
p.focusOn = false
G.shots = { n = 0 }
G.marks = { n = 0 }
G.beams = { n = 0 }
G.rings = { n = 0 }
if ((f.kind == "vale") or (f.kind == "foreman")) then
do local _a98, _i98 = G.foes, -1
while true do _i98 += 1 if _i98 >= _a98.n then break end
local o = _a98[_i98]
if (o.st == "idle") then
o.st = "dead"
o.deadT = 0
ev(G, "kill", { n = o.n, kind = o.kind, x = o.x, y = o.y, z = o.z, boss = false })
end
end end
end
end
if (not _T(f.boss) and ((f.n % 2) == 0)) then
p.ammo.rifle = math.min(240, (p.ammo.rifle + 15))
end
end
ouch = function(G, d, x, z, why)
local p = G.p
if (((p.safe > 0) or (p.dash > 0)) or (G.st ~= "play")) then
do return  end
end
d *= ((G.D.dmg * (if _T(p.zip) then 0.4 else 1)) * (if _T(G.gear.vest) then 0.85 else 1))
G.took += d
p.hp -= d
p.hurt = 0
ev(G, "ouch", { d = d, x = x, z = z })
if (p.hp <= 0) then
die(G, (if _T(why) then why else "shot"))
end
end
boom = function(G, x, y, z, R, d, mine)
ev(G, "boom", { x = x, y = y, z = z, R = R })
if _T(mine) then
noise(G, x, z, 45)
do local _a99, _i99 = G.foes, -1
while true do _i99 += 1 if _i99 >= _a99.n then break end
local f = _a99[_i99]
if (f.st ~= "idle") then
continue
end
local q = (hyp((f.x - x), ((f.y + (f.h / 2)) - y), (f.z - z)) - f.r)
if (q < R) then
if _T(f.shield) then
f.shield = false
end
hurt(G, f, (d * (1 - ((0.5 * math.max(0, q)) / R))), false, 0, 0)
end
end end
do return  end
end
local p = G.p
local q = hyp((p.x - x), ((p.y + 0.9) - y), (p.z - z))
if (q < R) then
ouch(G, (d * (1 - ((0.5 * q) / R))), x, z, "shot")
if (not _T(G.ride) and (p.dash <= 0)) then
p.vx += (((p.x - x) / (q + 0.3)) * 4)
p.vz += (((p.z - z) / (q + 0.3)) * 4)
end
end
end
zap = function(G, x, y, z)
ev(G, "zap", { x = x, y = y, z = z })
do local _a100, _i100 = G.foes, -1
while true do _i100 += 1 if _i100 >= _a100.n then break end
local f = _a100[_i100]
if ((f.st == "idle") and (hyp((f.x - x), ((f.y + (f.h / 2)) - y), (f.z - z)) < (7 + f.r))) then
if _T(f.boss) then
if (f.open > 0) then
f.open += 1.5
end
hurt(G, f, 60, false, 0, 0)
else
G.emps += 1
f.stun = 3.6
f.shield = false
f.wind = 0
f.burst = 0
f.alert = true
f.sus = 1
if (f.kind == "drone") then
hurt(G, f, 60, false, 0, 0)
end
end
end
end end
G.laserT = math.max(G.laserT, (if (hyp((G.p.x - x), (G.p.z - z)) < 40) then 5 else 0))
end
shoot = function(G, I)
local p = G.p
local g = C.GUNS[p.gun]
if ((((p.cool > 0) or (p.rel > 0)) or _T(p.zip)) or (p.down > 0)) then
do return  end
end
local quiet = C.sneak(G)
if _T(quiet) then
takedown(G, quiet)
p.cool = 0.5
do return  end
end
if (p.mag[p.gun] <= 0) then
reload(G)
do return  end
end
p.cool = g.rate
p.mag[p.gun] -= 1
local d3 = look(p)
local dx = d3[0]
local dy = d3[1]
local dz = d3[2]
local ex = p.x
local ey = (p.y + EYE)
local ez = p.z
if (p.gun == "rocket") then
local f = (if (p.lockT >= 0.55) then p.lock else nil)
_push(G.shots, { mine = true, rocket = true, boom = 0, emp = false, x = (ex + (dx * 0.6)), y = ((ey - 0.15) + (dy * 0.6)), z = (ez + (dz * 0.6)), vx = (dx * 40), vy = (dy * 40), vz = (dz * 40), l = 4, f = f, dmg = 0, home = 0, g = 0 })
ev(G, "fire", { gun = "rocket", who = -1, x = (ex + (dx * 20)), y = (ey + (dy * 20)), z = (ez + (dz * 20)) })
if (p.mag.rocket <= 0) then
reload(G)
end
do return  end
end
local near = (if _T(G.ride) then nil else _find(G.foes, function(f)
return ((((((f.st == "idle") and (f.kind ~= "jet")) and ((f.y - p.y) < 2)) and ((p.y - f.y) < 2)) and (hyp((f.x - p.x), (f.z - p.z)) < (f.r + 1.5))) and ((((f.x - p.x) * dx) + ((f.z - p.z) * dz)) > 0))
end))
if _T(near) then
p.mag[p.gun] += 1
p.cool = 0.5
ev(G, "kick", { n = near.n })
G.kicks += 1
if _T(near.shield) then
near.shield = false
ev(G, "shieldoff", { n = near.n, x = near.x, y = (near.y + 1), z = near.z })
end
if not _T(near.boss) then
near.stun = math.max(near.stun, (if (near.kind == "brute") then 0.2 else 0.8))
near.vx = (dx * 6)
near.vz = (dz * 6)
end
hurt(G, near, 60, false, 0, 0)
do return  end
end
local a = C.aimed(G, (if _T(I.assist) then I.assist else 0.02))
if _T(a) then
local Y = (a.y + (a.h * 0.62))
local d = hyp((a.x - ex), (Y - ey), (a.z - ez))
dx = ((a.x - ex) / d)
dy = ((Y - ey) / d)
dz = ((a.z - ez) / d)
end
local sp = (g.spread * (if (hyp(p.vx, p.vz) > 3) then 1.5 else 1))
dx += ((rand(G) - 0.5) * sp)
dy += ((rand(G) - 0.5) * sp)
dz += ((rand(G) - 0.5) * sp)
local L = ray(G, ex, ey, ez, dx, dy, dz, 95)
local who = nil
local head = false
do local _a101, _i101 = G.foes, -1
while true do _i101 += 1 if _i101 >= _a101.n then break end
local f = _a101[_i101]
if (f.st ~= "idle") then
continue
end
local top = (f.y + f.h)
local X = (f.x - ex)
local Z = (f.z - ez)
local t = (((X * dx) + (Z * dz)) / ((dx * dx) + (dz * dz)))
if ((t < 0) or (t > (L + f.r))) then
continue
end
local qx = ((dx * t) - X)
local qz = ((dz * t) - Z)
local y = (ey + (dy * t))
if (((((qx * qx) + (qz * qz)) > (f.r * f.r)) or (y < (f.y - 0.05))) or (y > (top + 0.1))) then
continue
end
L = t
who = f
head = ((not _includes({ [0] = "drone", "jet", "raptor", "heli", "van", "walker", "biker", n = 7 }, f.kind)) and (y > (f.y + (f.h * 0.78))))
end end
ev(G, "fire", { gun = p.gun, x = (ex + (dx * L)), y = (ey + (dy * L)), z = (ez + (dz * L)), who = (if _T(who) then who.n else -1) })
if _T(who) then
if _T(head) then
G.heads += 1
end
hurt(G, who, (g.dmg * (if _T(head) then (if _T(G.gear.sights) then 2.4 else 1.8) else 1)), head, dx, dz)
end
if (p.gun ~= "pistol") then
noise(G, p.x, p.z, 42)
else
if not _T(G.gear.soles) then
noise(G, p.x, p.z, 6)
end
end
if (p.mag[p.gun] <= 0) then
reload(G)
end
end
reload = function(G)
local p = G.p
local g = C.GUNS[p.gun]
if ((p.rel > 0) or (p.mag[p.gun] >= g.mag)) then
do return  end
end
if (p.ammo[p.gun] <= 0) then
p.gun = "pistol"
ev(G, "swap")
do return  end
end
p.rel = (g.rel * (if _T(G.gear.hands) then 0.67 else 1))
ev(G, "reload")
end
shot = function(G, x, y, z, dx, dy, dz, sp, dmg, o)
local s = { mine = false, rocket = false, emp = false, x = x, y = y, z = z, vx = (dx * sp), vy = (dy * sp), vz = (dz * sp), l = 3.4, dmg = dmg, boom = 0, home = 0, g = 0, f = nil, jet = false }
if _T(o) then
if _T(o.boom) then
s.boom = o.boom
end
if _T(o.home) then
s.home = o.home
end
if _T(o.g) then
s.g = o.g
end
if _T(o.l) then
s.l = o.l
end
end
if _T(G.ride) then
s.vz += -G.ride.v
end
_push(G.shots, s)
end
foeShot = function(G, f, sp, dmg, spread, turn, o)
local p = G.p
local y0 = (f.y + (f.h * (if (f.kind == "drone") then 0.4 else (if (f.kind == "heli") then 0.2 else 0.68))))
local X = (p.x - f.x)
local Y = ((p.y + 1.1) - y0)
local Z = (p.z - f.z)
local d = (if _T(hyp(X, Y, Z)) then hyp(X, Y, Z) else 1)
if (_T(o) and _T(o.lead)) then
X += (((p.vx * d) / sp) * 0.5)
if not _T(G.ride) then
Z += (((p.vz * d) / sp) * 0.5)
end
end
X = ((X / d) + ((rand(G) - 0.5) * spread))
Y = ((Y / d) + (((rand(G) - 0.5) * spread) * 0.6))
Z = ((Z / d) + ((rand(G) - 0.5) * spread))
local a = (if _T(turn) then turn else 0)
local c = math.cos(a)
local s = math.sin(a)
local k = (f.r + 0.3)
shot(G, (f.x + (X * k)), y0, (f.z + (Z * k)), ((X * c) - (Z * s)), Y, ((X * s) + (Z * c)), sp, dmg, o)
end
ground = function(G, x, y, z)
do return (ray(G, x, (y + 0.6), z, 0, -1, 0, 2.2) < 1.6) end
end
face = function(f, x, z, k)
f.yaw += clamp(wrap((math.atan2((f.x - x), (f.z - z)) - f.yaw)), -k, k)
end
go = function(G, f, X, Z, sp, dt)
local tx = (X - f.x)
local tz = (Z - f.z)
local d = hyp(tx, tz)
if ((sp > 0) and (d > 0.4)) then
local ax = (tx / d)
local az = (tz / d)
if (_T(f.ground) and not ground(G, (f.x + (ax * 0.9)), f.y, (f.z + (az * 0.9)))) then
f.vx = 0
f.vz = 0
f.mt = math.min(f.mt, 0.1)
f.tx = f.hx
f.tz = f.hz
else
f.vx = (ax * sp)
f.vz = (az * sp)
if (f.side > 0) then
local s = (if _T((f.n % 2)) then 1 else -1)
f.vx = ((-az * sp) * s)
f.vz = ((ax * sp) * s)
end
end
else
f.vx = 0
f.vz = 0
end
if (f.side > 0) then
f.side -= dt
end
fallDown(G, f, dt)
if _T(f.bump) then
if (f.side <= 0) then
f.side = 0.5
end
f.bump = false
end
f.walk = hyp(f.vx, f.vz)
end
fallDown = function(G, f, dt)
f.vy -= (20 * dt)
if (_T(f.on) and _T(f.on.n)) then
local dx = (if _T(f.on.dx) then f.on.dx else 0)
local dz = (if _T(f.on.dz) then f.on.dz else 0)
f.x += dx
f.z += dz
f.y += math.min(0, (if _T(f.on.dy) then f.on.dy else 0))
f.hx += dx
f.hz += dz
end
move(G, f, dt)
end
pick = function(G, f, X, Z, a, b)
for i = 0, _ceil1(6) do
local t = (rand(G) * 6.283)
local q = (a + (rand(G) * (b - a)))
local nx = (X + (math.cos(t) * q))
local nz = (Z + (math.sin(t) * q))
if ((ground(G, nx, f.y, nz) and not _T(hit(G, nx, (f.y + 0.3), nz, 0.5, 1.3))) and see(G, f.x, (f.y + 0.8), f.z, nx, (f.y + 0.8), nz, 0.1)) then
f.tx = nx
f.tz = nz
do return  end
end
end
end
think = function(G, f, dt)
local p = G.p
local K = FOE[f.kind]
if (f.flash > 0) then
f.flash -= dt
end
if (f.st == "dead") then
f.deadT += dt
do return  end
end
if (f.st ~= "idle") then
do return  end
end
local dx = (p.x - f.x)
local dz = (p.z - f.z)
local d = (if _T(hyp(dx, dz)) then hyp(dx, dz) else 0.01)
f.cool -= dt
f.mt -= dt
if (f.open > 0) then
f.open -= dt
end
if (f.kind == "jet") then
do return jet(G, f, dt) end
end
if (f.kind == "raptor") then
do return raptor(G, f, dt) end
end
if _T(K.ride) then
do return rider(G, f, dt, dx, dz) end
end
if _T(f.boss) then
do return boss(G, f, dt, d, dx, dz) end
end
if ((math.floor(((G.t * 60) + (f.n * 7))) % 8) < 1) then
f.los = ((d < 50) and see(G, f.x, (f.y + (f.h * 0.8)), f.z, p.x, (p.y + 1.2), p.z, 0.1))
end
if (f.stun > 0) then
f.stun -= dt
if not _T(K.fly) then
f.vy -= (20 * dt)
else
f.vy -= (6 * dt)
end
local k = (1 - ((if _T(f.ground) then 5 else 0.5) * dt))
f.vx *= k
f.vz *= k
f.walk = 0
move(G, f, dt)
if (f.y < G.W.killY) then
f.hp = 0
f.st = "dead"
f.deadT = 0
G.kills += 1
ev(G, "kill", { n = f.n, kind = f.kind, x = f.x, y = f.y, z = f.z, fell = true, boss = false })
end
do return  end
end
if not _T(f.alert) then
local a = math.abs(wrap((math.atan2(-dx, -dz) - f.yaw)))
local sees = (if (_T(f.los) and (d < (if _T(f.sleepy) then 7 else (if (f.kind == "sniper") then 45 else 26)))) then (((a < 1) or (d < 2.2)) or (f.kind == "drone")) else (if _T(f.los) then (d < (if _T(f.sleepy) then 7 else (if (f.kind == "sniper") then 45 else 26))) else f.los))
if _T(sees) then
f.sus += (((dt * (if (d < 6) then 3.2 else (if (d < 13) then 1.5 else 0.8))) * (if _T(p.focusOn) then 0.6 else 1)) * (if _T(G.gear.soles) then 0.65 else 1))
else
f.sus = math.max(0, (f.sus - (dt * 0.35)))
end
if (f.sus >= 1) then
spot(G, f)
end
if (_T(sees) and (f.sus > 0.25)) then
face(f, p.x, p.z, (4 * dt))
f.walk = 0
do return  end
end
if _T(K.fly) then
f.y = (f.hy + (math.sin(((G.t * 1.6) + f.n)) * 0.3))
f.yaw += (dt * 0.5)
do return  end
end
if _T(f.patrol) then
local q = f.patrol[f.pi]
if (f.wait > 0) then
f.wait -= dt
f.walk = 0
f.yaw += ((math.sin((f.wait * 3)) * dt) * 1.2)
else
if (hyp((q[0] - f.x), (q[1] - f.z)) < 0.6) then
f.pi = ((f.pi + 1) % f.patrol.n)
f.wait = 1.4
else
face(f, q[0], q[1], (5 * dt))
go(G, f, q[0], q[1], 1.7, dt)
end
end
else
f.walk = 0
if (_T(f.on) and _T(f.on.n)) then
fallDown(G, f, dt)
end
end
do return  end
end
face(f, p.x, p.z, ((if (f.kind == "shield") then 2.6 else 7) * dt))
f.blind = (if _T(f.los) then 0 else (f.blind + dt))
if _T(K.fly) then
if (f.mt <= 0) then
f.mt = (1.4 + ((f.n % 3) * 0.5))
f.ang = (rand(G) * 6.28)
end
local X = (p.x + (math.cos(f.ang) * 8))
local Z = ((p.z - 7) + (math.sin(f.ang) * 5))
local Y = ((p.y + 3) + (math.sin(((G.t * 1.7) + f.n)) * 0.8))
f.vx += ((clamp((X - f.x), -K.sp, K.sp) * 3.2) * dt)
f.vz += ((clamp((Z - f.z), -K.sp, K.sp) * 3.2) * dt)
f.vy = clamp((Y - f.y), -3, 3)
local v = hyp(f.vx, f.vz)
if (v > K.sp) then
f.vx *= (K.sp / v)
f.vz *= (K.sp / v)
end
move(G, f, dt)
if ((_T(f.los) and (f.cool <= 0)) and (d < 34)) then
f.cool = ((1.4 + (rand(G) * 0.7)) * G.D.cool)
foeShot(G, f, 19, 8, G.D.acc, 0)
ev(G, "pew", { n = f.n, k = 1 })
end
do return  end
end
if (f.kind == "sniper") then
f.walk = 0
fallDown(G, f, dt)
f.vx = 0
f.vz = 0
if (_T(f.los) and (d < 70)) then
if ((f.aimT <= 0) and (f.cool <= 0)) then
f.aimT = (1.5 * (if (G.D.cool > 1) then 1.2 else 1))
ev(G, "snipe", { n = f.n })
end
else
if (f.aimT > 0.3) then
f.aimT = 0
end
end
if (f.aimT > 0) then
f.aimT -= dt
if (f.aimT <= 0) then
f.cool = (2.2 * G.D.cool)
foeShot(G, f, 75, 34, 0.006, 0)
ev(G, "pew", { n = f.n, k = 2 })
end
end
do return  end
end
if (f.kind == "brute") then
if (f.wind > 0) then
f.wind -= dt
f.vx = 0
f.vz = 0
if (f.wind <= 0) then
ring(G, f.x, f.y, f.z, 11, 24)
f.cool = 1.6
end
fallDown(G, f, dt)
f.walk = 0
do return  end
end
if (((d < 5) and (f.cool <= 0)) and (math.abs((p.y - f.y)) < 2)) then
f.wind = 0.75
ev(G, "windup", { n = f.n })
else
if (((f.cool <= 0) and (d > 11)) and _T(f.los)) then
f.cool = (2.2 * G.D.cool)
do local _a102, _i102 = { [0] = -0.2, -0.1, 0, 0.1, 0.2, n = 5 }, -1
while true do _i102 += 1 if _i102 >= _a102.n then break end
local a = _a102[_i102]
foeShot(G, f, 16, 10, 0.03, a)
end end
ev(G, "pew", { n = f.n, k = 2 })
end
end
local X = p.x
local Z = p.z
if (hyp((f.x - f.hx), (f.z - f.hz)) > 26) then
X = f.hx
Z = f.hz
end
go(G, f, X, Z, (if ((f.cool > 1) or (d < 2.4)) then 0 else K.sp), dt)
do return  end
end
if (f.dash > 0) then
f.dash -= dt
f.vx = (f.ddx * 9.5)
f.vz = (f.ddz * 9.5)
if not ground(G, (f.x + (f.ddx * 0.8)), f.y, (f.z + (f.ddz * 0.8))) then
f.vx = 0
f.vz = 0
end
fallDown(G, f, dt)
f.walk = 0
do return  end
end
if ((((f.kind == "elite") and (f.mt <= 0.1)) and (rand(G) < 0.6)) and _T(f.los)) then
local s = (if (rand(G) < 0.5) then 1 else -1)
f.ddx = ((-dz / d) * s)
f.ddz = ((dx / d) * s)
if ground(G, (f.x + (f.ddx * 3)), f.y, (f.z + (f.ddz * 3))) then
f.dash = 0.42
f.mt = (0.9 + rand(G))
ev(G, "roll", { n = f.n })
do return  end
end
end
if (f.mt <= 0) then
f.mt = (1.1 + (rand(G) * 1.6))
if (f.blind > 4) then
if ((f.blind > 9) and not (_T(f.on) and _T(f.on.n))) then
f.x = f.sx
f.hx = f.sx
f.z = f.sz
f.hz = f.sz
f.blind = 0
end
f.hx += clamp((p.x - f.hx), -4, 4)
f.hz += clamp((p.z - f.hz), -4, 4)
if (_T(hit(G, f.hx, (f.y + 0.3), f.hz, 0.5, 1.3)) or not ground(G, f.hx, f.y, f.hz)) then
f.hx = f.x
f.hz = f.z
end
end
if (f.kind == "shield") then
f.tx = p.x
f.tz = p.z
else
pick(G, f, f.hx, f.hz, 1.5, (if (f.kind == "elite") then 7 else 5.5))
end
end
local sp = (if ((f.kind == "shield") and (d < 5)) then 0 else K.sp)
local busy = _filter(G.foes, function(o)
return ((o.burst > 0) and (o ~= f))
end).n
if (f.burst > 0) then
if (f.kind ~= "elite") then
sp = 0
end
f.bt -= dt
if (f.bt <= 0) then
f.bt = (if (f.kind == "elite") then 0.1 else 0.15)
f.burst -= 1
foeShot(G, f, 24, 8, (G.D.acc * (if (d > 22) then 1.3 else 1)), 0)
ev(G, "pew", { n = f.n, k = 0 })
end
else
if ((_T(f.los) and (f.cool <= 0)) and (busy < G.D.busy)) then
f.burst = (if (f.kind == "elite") then 5 else (if (f.kind == "shield") then 2 else 3))
f.bt = 0.3
f.cool = ((1.4 + (rand(G) * 1.1)) * G.D.cool)
ev(G, "aim", { n = f.n })
end
end
go(G, f, f.tx, f.tz, sp, dt)
if (f.y < (G.W.killY - 6)) then
f.st = "dead"
f.deadT = 9
end
end
jet = function(G, f, dt)
local p = G.p
local T = 13
if (f.jt < -50) then
f.jt = ((-(f.n % 3) * 4.3) + 2)
end
f.jt += dt
if (f.jt < 0) then
f.x = 0
f.y = -80
f.z = 200
do return  end
end
local u = ((f.jt % T) / 6.4)
local side = (if _T((f.n % 2)) then 1 else -1)
if (u > 1) then
f.y = -80
f.told = false
do return  end
end
if not _T(f.told) then
f.told = true
f.ax = p.x
f.az = p.z
ev(G, "jet", { side = side })
end
local a = ((u - 0.5) * 2)
local ox = f.x
local oy = f.y
local oz = f.z
f.x = ((f.ax * 0.6) + ((side * a) * 125))
f.z = ((f.az - 34) + ((a * a) * 26))
f.y = (13 + ((a * a) * 20))
if (oy > -70) then
f.vx = ((f.x - ox) / dt)
f.vy = ((f.y - oy) / dt)
f.vz = ((f.z - oz) / dt)
f.yaw = math.atan2(-f.vx, -f.vz)
end
if ((math.abs(a) < 0.42) and (f.cool <= 0)) then
f.cool = 0.12
local X = (p.x - f.x)
local Y = ((p.y + 0.8) - f.y)
local Z = (p.z - f.z)
local d = hyp(X, Y, Z)
shot(G, f.x, f.y, f.z, ((X / d) + ((rand(G) - 0.5) * 0.09)), ((Y / d) + ((rand(G) - 0.5) * 0.05)), ((Z / d) + ((rand(G) - 0.5) * 0.09)), 62, 7, nil)
if (rand(G) < 0.4) then
ev(G, "pew", { n = f.n, k = 3 })
end
end
end
raptor = function(G, f, dt)
local p = G.p
local i = f.n2
local c = ((G.t + (i * 4.1)) % 8.2)
local near = ((c > 0.8) and (c < 6.6))
local k = math.min(1, (dt * 1.9))
local X = (if _T(near) then (-14 - (i * 5.5)) else -30)
local Y = (if _T(near) then (((p.y - 0.2) + (i * 2.1)) + (math.sin(((G.t * 1.3) + (i * 2))) * 0.8)) else (p.y + 8))
local Z = (if _T(near) then (-40 + (math.sin(((G.t * 0.7) + (i * 2.6))) * 4)) else -16)
f.alert = true
f.los = true
f.vx = ((X - f.x) * 1.9)
f.vy = ((Y - f.y) * 1.9)
f.vz = ((Z - f.z) * 1.9)
f.x += ((X - f.x) * k)
f.y += ((Y - f.y) * k)
f.z += ((Z - f.z) * k)
if (_T(near) and (c > 1.7)) then
face(f, p.x, p.z, (2.6 * dt))
else
f.yaw += clamp(-wrap(f.yaw), (-2 * dt), (2 * dt))
end
if (((_T(near) and (c > 2.3)) and (c < 6)) and (f.cool <= 0)) then
f.cool = 0.14
f.fan += 1
if ((f.fan % 11) < 6) then
foeShot(G, f, 30, 6, 0.07, 0, nil)
ev(G, "pew", { n = f.n, k = 3 })
end
end
end
setMode = function(G, f, m, t)
f.mode = m
f.modeT = t
f.told = false
f.fan = 0
ev(G, "mode", { n = f.n, mode = m })
end
pair = function(G, f)
do return _find(G.foes, function(o)
return (if (((o ~= f) and (o.tag == f.tag)) and _T(o.boss)) then (o.st == "idle") else (((o ~= f) and (o.tag == f.tag)) and o.boss))
end) end
end
boss = function(G, f, dt, d, dx, dz)
local p = G.p
f.modeT -= dt
f.los = true
f.alert = true
if (f.stun > 0) then
f.stun -= dt
f.vx = 0
f.vz = 0
f.walk = 0
if _T(G.ride) then
f.y = math.max(2.2, (f.y - (8 * dt)))
f.z += (((p.z - 16) - f.z) * math.min(1, (dt * 4)))
f.x += ((0 - f.x) * dt)
else
if (f.kind == "heli") then
f.y = math.max((p.y + 0.6), (f.y - (8 * dt)))
else
if (f.kind ~= "walker") then
f.vy -= (24 * dt)
move(G, f, dt)
end
end
end
if (f.stun <= 0) then
f.modeT = 0
f.cool = 0.8
ev(G, "bossup", { n = f.n })
end
do return  end
end
if (f.kind == "ace") then
do return ace(G, f, dt, d, dx, dz) end
end
if (f.kind == "deuce") then
do return deuce(G, f, dt, d, dx, dz) end
end
if (f.kind == "heli") then
do return heli(G, f, dt, d, dx, dz) end
end
if (f.kind == "walker") then
do return walker(G, f, dt, d, dx, dz) end
end
if (f.kind == "foreman") then
do return foreman(G, f, dt, d, dx, dz) end
end
if (f.kind == "twin") then
do return twin(G, f, dt, d, dx, dz) end
end
do return vale(G, f, dt, d, dx, dz) end
end
ace = function(G, f, dt, d, dx, dz)
local p = G.p
local mad = (if _T(pair(G, f)) then 1 else 0.6)
if (f.mode == "") then
setMode(G, f, "cards", 6)
end
face(f, p.x, p.z, (8 * dt))
if (f.mt <= 0) then
f.mt = (1.3 + rand(G))
pick(G, f, p.x, p.z, 9, 14)
end
if (f.modeT <= 0) then
if (f.mode == "cards") then
setMode(G, f, "chips", 2.4)
else
if (f.mode == "chips") then
setMode(G, f, "tired", (2.2 * mad))
f.open = (2.2 * mad)
else
setMode(G, f, "cards", 6)
end
end
end
if ((f.mode == "cards") and (f.cool <= 0)) then
f.fan += 1
f.cool = (((if ((f.fan % 3) == 0) then 1 else 0.55) * mad) * G.D.cool)
if ((f.fan % 3) == 0) then
for i = -3, 3 do
foeShot(G, f, 17, 9, 0.01, (i * 0.13))
end
ev(G, "pew", { n = f.n, k = 5 })
else
foeShot(G, f, 25, 9, G.D.acc, 0)
ev(G, "pew", { n = f.n, k = 5 })
end
end
if ((f.mode == "chips") and (f.cool <= 0)) then
f.cool = (0.34 * mad)
mark(G, ((p.x + (p.vx * 0.5)) + ((rand(G) - 0.5) * 5)), ((p.z + (p.vz * 0.5)) + ((rand(G) - 0.5) * 5)), 2.3, 0.95, 24)
ev(G, "toss", { n = f.n })
end
go(G, f, f.tx, f.tz, (if (f.mode == "tired") then 0 else (4.4 / mad)), dt)
end
deuce = function(G, f, dt, d, dx, dz)
local p = G.p
local mad = (if _T(pair(G, f)) then 1 else 0.62)
if (f.dash > 0) then
f.dash -= dt
f.vx = (f.ddx * 17)
f.vz = (f.ddz * 17)
fallDown(G, f, dt)
f.walk = 9
if ((d < 1.7) and (math.abs((p.y - f.y)) < 1.4)) then
ouch(G, 26, f.x, f.z, "shot")
f.dash = 0
f.cool = (0.9 * mad)
if (p.dash <= 0) then
p.vx += (f.ddx * 9)
p.vz += (f.ddz * 9)
end
else
if ((f.dash <= 0) or _T(f.bump)) then
f.dash = 0
f.bump = false
f.fan += 1
if ((f.fan % (if (mad < 1) then 3 else 2)) == 0) then
f.stun = 1.5
ev(G, "stun", { n = f.n })
end
f.cool = (0.5 * mad)
end
end
do return  end
end
face(f, p.x, p.z, (9 * dt))
if (f.wind > 0) then
f.wind -= dt
f.vx = 0
f.vz = 0
f.walk = 0
fallDown(G, f, dt)
if (f.wind <= 0) then
if (f.mode == "stomp") then
ring(G, f.x, f.y, f.z, 13, 20)
f.cool = (1.1 * mad)
f.mode = ""
else
f.ddx = (dx / d)
f.ddz = (dz / d)
f.dash = math.min(0.75, ((d / 17) + 0.16))
ev(G, "dash", { n = f.n })
end
end
do return  end
end
if ((f.cool <= 0) and (d < 14)) then
f.wind = 0.55
f.mode = (if ((d < 4) and (rand(G) < 0.5)) then "stomp" else "dash")
ev(G, "windup", { n = f.n })
end
go(G, f, p.x, p.z, (if (d < 2.4) then 0 else (4.6 / mad)), dt)
end
heli = function(G, f, dt, d, dx, dz)
local p = G.p
local R = G.ride
local fast = (f.phase * 0.18)
local order = { [0] = "guns", "rockets", "bombs", "low", n = 4 }
if (f.mode == "") then
setMode(G, f, "guns", 4)
f.pi = 0
end
if (f.modeT <= 0) then
f.pi = ((f.pi + 1) % 4)
local m = order[f.pi]
setMode(G, f, m, (if (m == "low") then 4.2 else (if (m == "guns") then 3.8 else 3)))
if (m == "low") then
f.open = 4.2
end
end
local low = (f.mode == "low")
local s = math.sin((G.t * (if (f.mode == "guns") then 1.1 else 0.6)))
local X
local Y
local Z
if _T(R) then
X = (s * 6)
Y = (if _T(low) then 3 else 7.5)
Z = (p.z - (if _T(low) then 18 else 27))
f.z -= (R.v * dt)
else
local a = G.W.arena
local sd = (if _T((f.pi % 2)) then 1 else -1)
X = (a[0] + (sd * (if _T(low) then 10 else 18)))
Y = (a[1] + (if _T(low) then 1.2 else 7))
Z = ((p.z - 9) + (s * 9))
end
local k = math.min(1, (dt * (if _T(R) then 2.4 else 1.5)))
f.vx = ((X - f.x) * 1.5)
f.x += ((X - f.x) * k)
f.y += ((Y - f.y) * k)
f.z += ((Z - f.z) * k)
face(f, p.x, p.z, (4 * dt))
if (((f.mode == "guns") and (f.cool <= 0)) and (f.modeT < 3.2)) then
f.cool = 0.1
foeShot(G, f, 34, 6, 0.1, 0)
if (rand(G) < 0.5) then
ev(G, "pew", { n = f.n, k = 3 })
end
end
if (((f.mode == "rockets") and (f.cool <= 0)) and (f.modeT < 2.6)) then
f.cool = (0.5 - fast)
local q = (if _T(((function() local v = f.fan; f.fan = v + 1; return v end)() % 2)) then 0.5 else -0.5)
foeShot(G, f, (if _T(R) then 15 else 14), 20, 0.02, q, { boom = 2.4, home = 1.5, l = 4 })
ev(G, "pew", { n = f.n, k = 4 })
end
if (((f.mode == "bombs") and (f.cool <= 0)) and (f.modeT < 2.7)) then
f.cool = (0.42 - (fast * 0.5))
if _T(R) then
mark(G, clamp((p.x + ((rand(G) - 0.5) * 7)), -6, 6), ((p.z - (R.v * 1.15)) + ((rand(G) - 0.5) * 2)), 2.4, 1.15, 26)
else
mark(G, ((p.x + (p.vx * 0.6)) + ((rand(G) - 0.5) * 5)), ((p.z + (p.vz * 0.6)) + ((rand(G) - 0.5) * 6)), 2.5, 1.05, 26)
end
ev(G, "toss", { n = f.n })
end
end
walker = function(G, f, dt, d, dx, dz)
local p = G.p
local order = (if (f.phase == 0) then { [0] = "stomp", "gun", "open", n = 3 } else (if (f.phase == 1) then { [0] = "stomp", "beam", "gun", "open", n = 4 } else { [0] = "beam", "stomp", "gun", "beam", "open", n = 5 }))
if (f.mode == "") then
f.pi = -1
f.modeT = 0
end
if (f.modeT <= 0) then
f.pi = ((f.pi + 1) % order.n)
local m = order[f.pi]
setMode(G, f, m, (if (m == "stomp") then 3.4 else (if (m == "gun") then 3 else (if (m == "beam") then 3.6 else 4))))
if (m == "open") then
f.open = 4
end
end
f.walk = 0
f.y = 0
local still = ((f.mode == "open") or (f.mode == "beam"))
if not _T(still) then
face(f, p.x, p.z, (1.6 * dt))
if (d > 8) then
local k = ((2.8 * dt) / d)
f.x = clamp((f.x + (dx * k)), -17, 17)
f.z = clamp((f.z + (dz * k)), -88, -34)
f.walk = 2.8
end
end
if (f.mode == "stomp") then
if (f.wind > 0) then
f.wind -= dt
f.walk = 0
if (f.wind <= 0) then
ring(G, f.x, 0, f.z, (14 + (f.phase * 2)), 24)
f.cool = (0.75 - (f.phase * 0.15))
end
else
if ((f.cool <= 0) and (f.modeT > 0.7)) then
f.wind = 0.7
ev(G, "windup", { n = f.n })
end
end
end
if (((f.mode == "gun") and (f.modeT < 2.5)) and (f.cool <= 0)) then
f.cool = 0.085
foeShot(G, f, 26, 6, 0.13, 0)
if (rand(G) < 0.5) then
ev(G, "pew", { n = f.n, k = 0 })
end
end
if ((f.mode == "beam") and not _T(f.told)) then
f.told = true
local a = math.atan2((f.x - p.x), (f.z - p.z))
local s = (if (rand(G) < 0.5) then 1 else -1)
_push(G.beams, { n = f.n, x = f.x, y = 0.75, z = f.z, a = (a - (s * 1.9)), w = (s * 1.75), len = 46, wait = 0.9, t = 2.6, dmg = 26, hit = 0 })
ev(G, "beam", { n = f.n })
end
f.ang = (if (f.mode == "beam") then 1 else 0)
end
foreman = function(G, f, dt, d, dx, dz)
local p = G.p
local k = (1 - (f.phase * 0.15))
if (f.dash > 0) then
f.dash -= dt
f.vx = (f.ddx * 15)
f.vz = (f.ddz * 15)
f.bump = false
local x = f.x
local z = f.z
fallDown(G, f, dt)
f.walk = 9
if ((d < 2.1) and (math.abs((p.y - f.y)) < 1.6)) then
ouch(G, 36, f.x, f.z, "shot")
f.dash = 0
f.cool = (1.2 * k)
if (p.dash <= 0) then
p.vx += (f.ddx * 12)
p.vz += (f.ddz * 12)
p.vy = 4
end
else
if (_T(f.bump) or (hyp((f.x - x), (f.z - z)) < (4 * dt))) then
f.dash = 0
f.bump = false
f.stun = (3.4 * k)
ev(G, "crash", { n = f.n, x = f.x, y = (f.y + 1), z = f.z })
ev(G, "stun", { n = f.n })
end
end
do return  end
end
face(f, p.x, p.z, (5 * dt))
if (f.wind > 0) then
f.wind -= dt
f.vx = 0
f.vz = 0
f.walk = 0
fallDown(G, f, dt)
if (f.wind <= 0) then
if (f.mode == "slam") then
ring(G, f.x, f.y, f.z, 13, 26)
f.cool = (1.1 * k)
if ((f.phase > 1) and (((function() local v = f.fan; f.fan = v + 1; return v end)() % 2) == 0)) then
f.wind = 0.5
end
else
if (f.mode == "throw") then
do local _a103, _i103 = (if _T(f.phase) then { [0] = -0.24, 0, 0.24, n = 3 } else { [0] = 0, n = 1 }), -1
while true do _i103 += 1 if _i103 >= _a103.n then break end
local a = _a103[_i103]
foeShot(G, f, 17, 26, 0.02, a, { boom = 2.6, lead = true })
end end
ev(G, "pew", { n = f.n, k = 4 })
f.cool = (1.2 * k)
else
f.ddx = (dx / d)
f.ddz = (dz / d)
f.dash = 2
ev(G, "dash", { n = f.n })
end
end
end
do return  end
end
if (f.cool <= 0) then
f.pi += 1
f.mode = (if (d < 5) then "slam" else (if _T((f.pi % 2)) then "charge" else "throw"))
f.wind = (if (f.mode == "charge") then 0.85 else 0.7)
ev(G, "windup", { n = f.n })
ev(G, "mode", { n = f.n, mode = f.mode })
end
go(G, f, p.x, p.z, (if (d < 3) then 0 else 3.6), dt)
end
twin = function(G, f, dt, d, dx, dz)
local p = G.p
local other = pair(G, f)
local k = (if _T(other) then 1 else 0.6)
local a = G.W.planes[4]
local me = (if _T(f.n2) then 1 else -1)
if (f.mode == "") then
setMode(G, f, "cross", (if _T(f.n2) then 4 else 6.5))
end
if (f.mode == "dive") then
if (f.wind > 0) then
f.wind -= dt
face(f, p.x, p.z, (9 * dt))
f.y += (2.4 * dt)
if (f.wind <= 0) then
local Y = ((p.y + 0.6) - f.y)
local q = (if _T(hyp(dx, Y, dz)) then hyp(dx, Y, dz) else 1)
f.vx = ((dx / q) * 24)
f.vy = ((Y / q) * 24)
f.vz = ((dz / q) * 24)
f.dash = ((q / 24) + 0.2)
ev(G, "dash", { n = f.n })
end
do return  end
end
if (f.dash > 0) then
f.dash -= dt
f.x += (f.vx * dt)
f.y = math.max((p.y + 0.2), (f.y + (f.vy * dt)))
f.z += (f.vz * dt)
if (hyp((p.x - f.x), ((p.y + 0.5) - f.y), (p.z - f.z)) < 1.8) then
ouch(G, 28, f.x, f.z, "shot")
f.dash = 0
end
if (f.dash <= 0) then
boom(G, f.x, f.y, f.z, 2.6, 14, false)
setMode(G, f, "hang", (2.8 * k))
f.open = (2.8 * k)
end
do return  end
end
end
if (f.modeT <= 0) then
if (f.mode == "hang") then
setMode(G, f, "cross", (5 * k))
else
setMode(G, f, "dive", 9)
f.wind = 0.8
ev(G, "windup", { n = f.n })
do return  end
end
end
face(f, p.x, p.z, (9 * dt))
local X = (a.x + (me * (7 + (math.sin((G.t * 0.8)) * 3))))
local Z = ((p.z - 9) + (math.cos(((G.t * 0.7) + me)) * 7))
local Y = ((a.y + (if (f.mode == "hang") then 1.6 else 4.6)) + (math.sin(((G.t * 2) + me)) * 0.5))
local q = math.min(1, (dt * (if (f.mode == "hang") then 0.6 else 2)))
f.vx = ((X - f.x) * 2)
f.x += ((X - f.x) * q)
f.z += ((Z - f.z) * q)
f.y += ((Y - f.y) * math.min(1, (dt * 2.4)))
if ((f.mode == "cross") and (f.cool <= 0)) then
f.fan += 1
if ((f.fan % 4) == 0) then
f.cool = (1.1 * k)
do local _a104, _i104 = { [0] = -0.24, -0.12, 0, 0.12, 0.24, n = 5 }, -1
while true do _i104 += 1 if _i104 >= _a104.n then break end
local t = _a104[_i104]
foeShot(G, f, 17, 8, 0.02, t)
end end
ev(G, "pew", { n = f.n, k = 2 })
else
f.cool = (0.42 * k)
foeShot(G, f, 25, 8, G.D.acc, 0)
ev(G, "pew", { n = f.n, k = 0 })
end
end
end
vale = function(G, f, dt, d, dx, dz)
local p = G.p
local cz = -80
local k = (1 - (f.phase * 0.15))
if (f.dash > 0) then
f.dash -= dt
f.vx = (f.ddx * 19)
f.vz = (f.ddz * 19)
fallDown(G, f, dt)
if ((d < 1.7) and (math.abs((p.y - f.y)) < 1.4)) then
ouch(G, 30, f.x, f.z, "shot")
f.dash = 0
f.cool = 0.8
end
do return  end
end
face(f, p.x, p.z, (8 * dt))
if (f.wind > 0) then
f.wind -= dt
f.vx = 0
f.vz = 0
f.walk = 0
fallDown(G, f, dt)
if (f.wind <= 0) then
f.ddx = (dx / d)
f.ddz = (dz / d)
f.dash = math.min(0.6, ((d / 19) + 0.12))
f.cool = 0.5
ev(G, "dash", { n = f.n })
end
do return  end
end
if (((f.mode == "") or (f.mode == "down")) or (f.modeT <= 0)) then
local fly = (f.mode == "walk")
if (f.mode == "fly") then
ring(G, f.x, 0, f.z, 14, 20)
f.vy = -14
end
setMode(G, f, (if _T(fly) then "fly" else "walk"), (if _T(fly) then 9 else 8))
f.mt = 0
if _T(fly) then
f.open = 9
else
f.open = 0
end
if ((f.phase > 1) and not _T(fly)) then
local a = math.atan2((f.x - p.x), (f.z - p.z))
local s = (if (rand(G) < 0.5) then 1 else -1)
_push(G.beams, { n = f.n, x = 0, y = 0.75, z = cz, a = (a - (s * 2)), w = (s * 1.35), len = 30, wait = 1, t = 4.5, dmg = 26, hit = 0 })
ev(G, "beam", { n = f.n })
end
end
if (f.mt <= 0) then
f.mt = (1.4 + rand(G))
for i = 0, _ceil1(8) do
local a = (rand(G) * 6.283)
local q = (7 + (rand(G) * 8))
local x = clamp((p.x + (math.cos(a) * q)), -19, 19)
local z = clamp((p.z + (math.sin(a) * q)), (cz - 19), (cz + 18))
if not _T(hit(G, x, (if (f.mode == "fly") then 5 else 0.2), z, 0.8, 1.6)) then
f.tx = x
f.tz = z
break
end
end
end
local X = (f.tx - f.x)
local Z = (f.tz - f.z)
local q = hyp(X, Z)
local s = (if (f.mode == "fly") then 6.8 else 5)
if (q > 0.6) then
f.vx = ((X / q) * s)
f.vz = ((Z / q) * s)
else
f.vx = 0
f.vz = 0
end
if (f.mode == "fly") then
f.vy = clamp(((5.6 + (math.sin((G.t * 2)) * 0.4)) - f.y), -5, 5)
else
f.vy -= (24 * dt)
end
move(G, f, dt)
f.walk = (if (f.mode == "fly") then 0 else hyp(f.vx, f.vz))
if ((f.cool > 0) or not see(G, f.x, (f.y + 1.5), f.z, p.x, (p.y + 1.2), p.z, 0.1)) then
do return  end
end
f.fan += 1
if (f.mode == "fly") then
f.cool = ((1.15 * k) * G.D.cool)
foeShot(G, f, 15, 20, 0.04, 0, { boom = 2.6, lead = true })
ev(G, "pew", { n = f.n, k = 4 })
if (f.phase > 0) then
mark(G, (p.x + (p.vx * 0.6)), (p.z + (p.vz * 0.6)), 2.4, 1, 24)
end
do return  end
end
if ((f.phase > 0) and ((f.fan % 5) == 0)) then
f.wind = 0.5
ev(G, "windup", { n = f.n })
else
if ((f.fan % 3) == 0) then
f.cool = ((1.1 * k) * G.D.cool)
do local _a105, _i105 = { [0] = -0.26, -0.13, 0, 0.13, 0.26, n = 5 }, -1
while true do _i105 += 1 if _i105 >= _a105.n then break end
local a = _a105[_i105]
foeShot(G, f, 17, 9, 0.02, a)
end end
ev(G, "pew", { n = f.n, k = 2 })
else
f.cool = ((0.42 * k) * G.D.cool)
foeShot(G, f, 25, 8, G.D.acc, 0)
ev(G, "pew", { n = f.n, k = 0 })
end
end
end
rider = function(G, f, dt, dx, dz)
local p = G.p
local R = G.ride
local van = (f.kind == "van")
local s = (if _T((f.n2 % 2)) then 1 else -1)
if (f.stun > 0) then
f.stun -= dt
end
f.y = 0
f.walk = R.v
if (f.mode == "") then
f.mode = "in"
f.x = (s * 4)
f.z = (p.z + (if _T(van) then (-75 - (f.n2 * 26)) else (16 + (f.n2 * 5))))
f.jt = (f.n * 1.7)
end
if (f.mt <= 0) then
f.mt = (1.6 + (rand(G) * 1.4))
f.tx = (if _T(van) then ((s * 3) + ((rand(G) - 0.5) * 4)) else ((rand(G) - 0.5) * 11))
f.tz = (if _T(van) then (-24 - (f.n2 * 9)) else ((-9 - (rand(G) * 13)) - (f.n2 * 2)))
end
f.x += clamp((f.tx - f.x), (-5 * dt), (5 * dt))
f.z += ((-R.v * dt) + clamp(((p.z + f.tz) - f.z), (-13 * dt), (13 * dt)))
f.vx = (f.tx - f.x)
f.yaw = clamp((-f.vx * 0.05), -0.25, 0.25)
if (math.abs((f.z - p.z)) > 45) then
do return  end
end
if (f.cool <= 0) then
if _T(van) then
f.fan += 1
f.cool = ((if ((f.fan % 3) == 0) then 1.5 else 0.8) * G.D.cool)
if ((f.fan % 3) == 0) then
_push(G.mines, { x = f.x, z = (f.z + 4), t = 9 })
ev(G, "toss", { n = f.n })
else
do local _a106, _i106 = { [0] = -0.1, 0, 0.1, n = 3 }, -1
while true do _i106 += 1 if _i106 >= _a106.n then break end
local a = _a106[_i106]
foeShot(G, f, 22, 7, 0.04, a)
end end
ev(G, "pew", { n = f.n, k = 2 })
end
else
if (f.burst <= 0) then
f.burst = 3
end
f.burst -= 1
f.cool = (if (f.burst > 0) then 0.13 else ((1.6 + rand(G)) * G.D.cool))
foeShot(G, f, 24, 6, 0.07, 0)
ev(G, "pew", { n = f.n, k = 0 })
end
end
end
riding = function(G, I, dt, w)
local p = G.p
local R = G.ride
local W = G.W
local s = W.steps[G.step]
local mx = clamp((if _T(I.mx) then I.mx else 0), -1, 1)
local want = (33 + ((if _T(I.mz) then I.mz else 0) * 7))
R.v += ((want - R.v) * math.min(1, (w * 1.6)))
if ((_T(I.dash) and (p.dc <= 0)) and (mx ~= 0)) then
p.dash = 0.26
p.dc = 0.9
p.dx = (if (mx > 0) then 1 else -1)
ev(G, "dodge")
end
local vx = (if (p.dash > 0) then (p.dx * 20) else (mx * 10.5))
p.vx += ((vx - p.vx) * math.min(1, (w * (if (p.dash > 0) then 30 else 9))))
p.x += (p.vx * w)
if (math.abs(p.x) > W.half) then
p.x = clamp(p.x, -W.half, W.half)
p.vx = 0
end
R.lean += (((-p.vx * 0.045) - R.lean) * math.min(1, (w * 9)))
p.z -= (R.v * w)
p.vz = -R.v
if (_T(I.jump) and (R.y <= 0)) then
R.vy = 6.6
ev(G, "jump")
end
if ((((_T(W.ramp) and (p.z < W.ramp[0])) and (p.z > W.ramp[1])) and (R.y <= 0.1)) and (math.abs(p.x) < 6.4)) then
R.vy = 11.5
R.v = math.max(R.v, 36)
ev(G, "ramp")
end
local over = false
do local _a107, _i107 = W.gaps, -1
while true do _i107 += 1 if _i107 >= _a107.n then break end
local g = _a107[_i107]
if ((p.z < g[0]) and (p.z > g[1])) then
over = true
end
end end
local air = ((R.y > 0) or (R.vy > 0))
R.vy -= (19 * w)
R.y += (R.vy * w)
if (R.y <= 0) then
if _T(over) then
if (R.y < -7) then
p.y = R.y
die(G, "fell")
do return  end
end
else
if ((R.y > -2) or not _T(over)) then
if (_T(air) and (R.vy < -4)) then
ev(G, "land", { hard = false })
end
R.y = 0
R.vy = 0
end
end
end
p.y = R.y
p.ground = (R.y <= 0)
R.ct -= w
if ((_T(s) and _T(s.cars)) and (R.ct <= 0)) then
R.ct = (0.9 + (rand(G) * 1.1))
local lane = ({ [0] = -5, -1.8, 1.8, 5, n = 4 })[math.floor((rand(G) * 4))]
local on = (lane < 0)
local ok = true
do local _a108, _i108 = W.gaps, -1
while true do _i108 += 1 if _i108 >= _a108.n then break end
local g = _a108[_i108]
if (((p.z - 170) < (g[0] + 60)) and ((p.z - 170) > (g[1] - 60))) then
ok = false
end
end end
if _T(ok) then
_push(R.cars, { x = lane, z = (p.z - 170), v = (if _T(on) then 14 else -16), k = math.floor((rand(G) * 4)), hit = false })
end
end
local keep = { n = 0 }
do local _a109, _i109 = R.cars, -1
while true do _i109 += 1 if _i109 >= _a109.n then break end
local c = _a109[_i109]
c.z += (c.v * w)
if (c.z < (p.z + 14)) then
_push(keep, c)
end
if (((not _T(c.hit) and (math.abs((c.x - p.x)) < 1.55)) and (math.abs((c.z - p.z)) < 2.9)) and (R.y < 1.3)) then
c.hit = true
R.v = 16
p.vx = ((if (p.x > c.x) then 1 else -1) * 9)
ouch(G, 26, c.x, c.z, "crash")
ev(G, "crash", { x = c.x, y = 1, z = c.z, n = -1 })
if (G.stepT == 0) then
do return  end
end
end
end end
R.cars = keep
local m2 = { n = 0 }
do local _a110, _i110 = G.mines, -1
while true do _i110 += 1 if _i110 >= _a110.n then break end
local m = _a110[_i110]
m.t -= w
if ((hyp((m.x - p.x), (m.z - p.z)) < 1.7) and (R.y < 1)) then
boom(G, m.x, 0.4, m.z, 2.6, 24, false)
else
if ((m.t > 0) and (m.z < (p.z + 10))) then
_push(m2, m)
end
end
end end
G.mines = m2
if ((_T(s) and _T(s.loopz)) and (p.z < s.loopz)) then
local L = W.P
p.z += L
do local _a111, _i111 = G.foes, -1
while true do _i111 += 1 if _i111 >= _a111.n then break end
local f = _a111[_i111]
if (f.st == "idle") then
f.z += L
end
end end
do local _a112, _i112 = { [0] = G.shots, G.marks, G.mines, R.cars, G.rings, n = 5 }, -1
while true do _i112 += 1 if _i112 >= _a112.n then break end
local l = _a112[_i112]
do local _a113, _i113 = l, -1
while true do _i113 += 1 if _i113 >= _a113.n then break end
local q = _a113[_i113]
q.z += L
end end
end end
ev(G, "loop", { L = L })
end
end
flying = function(G, w)
local p = G.p
local keep = { n = 0 }
local lives = G.deaths
local list = G.shots
do local _a114, _i114 = list, -1
while true do _i114 += 1 if _i114 >= _a114.n then break end
local b = _a114[_i114]
b.l -= w
if _T(b.g) then
b.vy -= (b.g * w)
end
if (_T(b.f) and (b.f.st == "idle")) then
local f = b.f
local X = ((f.x + (f.vx * 0.12)) - b.x)
local Y = ((f.y + (f.h / 2)) - b.y)
local Z = ((f.z + (f.vz * 0.12)) - b.z)
local d = hyp(X, Y, Z)
local v = 88
local k = math.min(1, (w * 9))
b.vx += ((((X / d) * v) - b.vx) * k)
b.vy += ((((Y / d) * v) - b.vy) * k)
b.vz += ((((Z / d) * v) - b.vz) * k)
if (d < (f.r + 1.8)) then
hurt(G, f, (if _T(f.boss) then 200 else 400), false, 0, 0)
boom(G, b.x, b.y, b.z, 5, 0, true)
continue
end
end
if ((b.home > 0) and (p.dash <= 0)) then
local o = (if _T(G.ride) then G.ride.v else 0)
local X = (p.x - b.x)
local Y = ((p.y + 1) - b.y)
local Z = (p.z - b.z)
local d = (if _T(hyp(X, Y, Z)) then hyp(X, Y, Z) else 1)
local v = hyp(b.vx, b.vy, (b.vz + o))
local k = math.min(1, (b.home * w))
if (d > 5) then
b.vx += ((((X / d) * v) - b.vx) * k)
b.vy += ((((Y / d) * v) - b.vy) * k)
b.vz += (((((Z / d) * v) - o) - b.vz) * k)
end
end
local v = (if _T(hyp(b.vx, b.vy, b.vz)) then hyp(b.vx, b.vy, b.vz) else 1)
local L = (v * w)
local r = ray(G, b.x, b.y, b.z, (b.vx / v), (b.vy / v), (b.vz / v), L)
local px = b.x
local py = b.y
local pz = b.z
b.x += (b.vx * w)
b.y += (b.vy * w)
b.z += (b.vz * w)
local gone = (b.l <= 0)
if _T(b.emp) then
local f = _find(G.foes, function(o)
return ((o.st == "idle") and (hyp((o.x - b.x), ((o.y + (o.h / 2)) - b.y), (o.z - b.z)) < (o.r + 0.9)))
end)
if ((((r < L) or _T(f)) or _T(gone)) or (_T(G.ride) and (b.y < 0.1))) then
zap(G, (if (r < L) then px else b.x), (if (r < L) then py else b.y), (if (r < L) then pz else b.z))
gone = true
end
else
if _T(b.rocket) then
local f = _find(G.foes, function(o)
return ((o.st == "idle") and (hyp((o.x - b.x), ((o.y + (o.h / 2)) - b.y), (o.z - b.z)) < (o.r + 1.1)))
end)
if ((r < L) or _T(f)) then
boom(G, b.x, b.y, b.z, 5, 170, true)
gone = true
end
else
local o = (if _T(G.ride) then (G.ride.v * w) else 0)
local ux = (b.x - px)
local uz = ((b.z - pz) + o)
local q = clamp(((((p.x - px) * ux) + (((p.z + o) - pz) * uz)) / (((ux * ux) + (uz * uz)) + 1e-9)), 0, 1)
local X = ((px + (ux * q)) - p.x)
local Z = (((pz + (uz * q)) - p.z) - o)
local Y = ((py + ((b.y - py) * q)) - p.y)
if (((Y > -0.15) and (Y < (p.h + 0.1))) and (((X * X) + (Z * Z)) < (0.3 + (if _T(b.boom) then 0.6 else 0)))) then
if (p.dash > 0) then
if not _T(b.near) then
b.near = true
G.dodges += 1
ev(G, "nearmiss")
p.focus = math.min(100, (p.focus + 6))
end
else
if _T(b.boom) then
boom(G, b.x, b.y, b.z, b.boom, b.dmg, false)
else
ouch(G, b.dmg, (b.x - b.vx), (b.z - b.vz), "shot")
end
gone = true
end
else
if ((r < L) or (_T(G.ride) and (b.y < 0.05))) then
if _T(b.boom) then
boom(G, px, py, pz, b.boom, b.dmg, false)
else
ev(G, "spark", { x = b.x, y = b.y, z = b.z })
end
gone = true
end
end
end
end
if ((G.deaths ~= lives) or (G.st ~= "play")) then
do return  end
end
if not _T(gone) then
_push(keep, b)
end
end end
if (G.shots == list) then
G.shots = keep
end
end
hazards = function(G, w)
local p = G.p
local lives = G.deaths
local r2 = { n = 0 }
do local _a115, _i115 = G.rings, -1
while true do _i115 += 1 if _i115 >= _a115.n then break end
local r = _a115[_i115]
r.r += (r.v * w)
if not _T(r.done) then
local d = hyp((p.x - r.x), (p.z - r.z))
if (((math.abs((d - r.r)) < 0.75) and (p.y < (r.y + 0.55))) and (p.y > (r.y - 1.5))) then
r.done = true
ouch(G, r.dmg, r.x, r.z, "shot")
if (G.deaths ~= lives) then
do return  end
end
if (p.dash <= 0) then
p.vy = 4
end
end
end
if (r.r < 24) then
_push(r2, r)
end
end end
G.rings = r2
local m2 = { n = 0 }
do local _a116, _i116 = G.marks, -1
while true do _i116 += 1 if _i116 >= _a116.n then break end
local m = _a116[_i116]
m.t -= w
if (m.t <= 0) then
ev(G, "boom", { x = m.x, y = (m.y + 0.3), z = m.z, R = m.r })
if ((hyp((p.x - m.x), (p.z - m.z)) < m.r) and (p.y < (m.y + 1.6))) then
ouch(G, m.dmg, m.x, m.z, "shot")
if (G.deaths ~= lives) then
do return  end
end
end
else
_push(m2, m)
end
end end
G.marks = m2
local b2 = { n = 0 }
do local _a117, _i117 = G.beams, -1
while true do _i117 += 1 if _i117 >= _a117.n then break end
local b = _a117[_i117]
if (b.wait > 0) then
b.wait -= w
else
b.t -= w
b.a += (b.w * w)
if (b.hit > 0) then
b.hit -= w
end
local dx = -math.sin(b.a)
local dz = -math.cos(b.a)
local X = (p.x - b.x)
local Z = (p.z - b.z)
local t = ((X * dx) + (Z * dz))
local off = math.abs(((X * dz) - (Z * dx)))
local L = ray(G, b.x, b.y, b.z, dx, 0, dz, b.len)
if (((((b.hit <= 0) and (t > 1)) and (t < L)) and (off < 0.4)) and (p.y < b.y)) then
b.hit = 0.7
ouch(G, b.dmg, b.x, b.z, "shot")
if (G.deaths ~= lives) then
do return  end
end
end
end
if ((b.t > 0) and (G.foes[b.n].st == "idle")) then
_push(b2, b)
end
end end
G.beams = b2
if (G.laserT > 0) then
G.laserT -= w
end
do local _a118, _i118 = G.W.lasers, -1
while true do _i118 += 1 if _i118 >= _a118.n then break end
local l = _a118[_i118]
local T = (l.up + l.off)
l.on = ((G.laserT <= 0) and ((T == 0) or (((G.t + l.t) % T) < l.up)))
l.dz = (if _T(l.move) then (math.sin(((G.t * 1.5) + l.t)) * l.move) else 0)
if (not _T(l.on) or _T(p.zip)) then
continue
end
local z = (l.z0 + l.dz)
if (((((((p.x > l.x0) and (p.x < l.x1)) and (math.abs((p.z - z)) < 0.3)) and (l.y > (p.y + 0.05))) and (l.y < (p.y + 1.6))) and (p.safe <= 0)) and (p.dash <= 0)) then
ouch(G, 34, p.x, (z - 1), "laser")
ev(G, "laser")
if (G.deaths ~= lives) then
do return  end
end
p.safe = 1
p.vz = (if (p.z > z) then 7 else -7)
noise(G, p.x, p.z, 30)
end
end end
end
falling = function(G, I, dt)
local f = G.fall
local W = G.W
local say = function(k, a)
if not _T(f.said[k]) then
f.said[k] = 1
if _T(a) then
ev(G, "say", { ids = { [0] = a, n = 1 } })
end
end
end
f.v = math.min(74, (f.v + (dt * 0.75)))
if (_T(I.dash) and (G.p.dc <= 0)) then
local q = hyp((if _T(I.mx) then I.mx else 0), (if _T(I.mz) then I.mz else 0))
if (q > 0.2) then
G.p.dc = 0.9
f.vx = ((I.mx / q) * 34)
f.vz = ((-I.mz / q) * 34)
f.safe = math.max(f.safe, 0.35)
ev(G, "dodge")
end
end
G.p.dc -= dt
f.d += (f.v * dt)
local l = (if _T(hyp((if _T(I.mx) then I.mx else 0), (if _T(I.mz) then I.mz else 0))) then hyp((if _T(I.mx) then I.mx else 0), (if _T(I.mz) then I.mz else 0)) else 1)
local k = (if (l > 1) then (1 / l) else 1)
f.vx += (((((if _T(I.mx) then I.mx else 0) * k) * 15) - f.vx) * math.min(1, (dt * 4.5)))
f.vz += ((((-(if _T(I.mz) then I.mz else 0) * k) * 15) - f.vz) * math.min(1, (dt * 4.5)))
f.x += (f.vx * dt)
f.z += (f.vz * dt)
local q = hyp(f.x, f.z)
if (q > W.R) then
f.x *= (W.R / q)
f.z *= (W.R / q)
end
if (f.safe > 0) then
f.safe -= dt
end
if (f.d > 200) then
say("a", (if _T(f.silent) then "j1" else "i1"))
end
if (f.d > 620) then
say("b", (if _T(f.silent) then "" else "i2"))
end
if (((f.d > 1150) and not _T(f.bon)) and not _T(f.over)) then
f.bon = true
f.bt = 0
ev(G, "boss", { name = "Captain Vale", sub = "He wants it back. Get above him to shoot", tag = "sky" })
say("v", "i5")
end
if _T(f.bon) then
f.bt += dt
local m = (if (f.bhp < 50) then 1.45 else 1)
f.bx = (math.sin(((f.bt * 1.1) * m)) * 6)
f.bz = (math.cos(((f.bt * 0.83) * m)) * 7)
f.aim = (hyp((f.x - f.bx), (f.z - f.bz)) < 2.5)
f.tick -= dt
if (_T(f.aim) and (f.tick <= 0)) then
f.tick = 0.11
f.bhp -= 1.6
ev(G, "skyhit")
if (f.bhp <= 0) then
f.bon = false
f.over = true
f.aim = false
ev(G, "skydown")
say("w", (if _T(f.silent) then "" else "i6"))
end
end
f.bcool -= dt
if ((f.bcool <= 0) and _T(f.bon)) then
f.bcool = ((if (f.bhp < 50) then 0.6 else 0.95) * G.D.cool)
_push(W.things, { k = "flare", d = (f.d + 105), x = clamp(((f.x + (f.vx * 0.5)) + ((rand(G) - 0.5) * 3)), -11, 11), z = clamp(((f.z + (f.vz * 0.5)) + ((rand(G) - 0.5) * 3)), -11, 11), r = 1.5, a = 0, v = 0, got = false, done = false })
ev(G, "skyshot")
end
if (f.d > 2500) then
local L = 1200
f.d -= L
local keep = { n = 0 }
do local _a119, _i119 = W.things, -1
while true do _i119 += 1 if _i119 >= _a119.n then break end
local t = _a119[_i119]
if (t.k == "flare") then
t.d -= L
if not _T(t.done) then
_push(keep, t)
end
else
if (t.d > f.d) then
t.done = false
t.got = false
end
_push(keep, t)
end
end end
W.things = keep
ev(G, "skyloop")
end
end
if (f.d > 2750) then
say("c", (if _T(f.silent) then "j3" else "i3"))
end
do local _a120, _i120 = W.things, -1
while true do _i120 += 1 if _i120 >= _a120.n then break end
local t = _a120[_i120]
if (_T(t.done) or (t.d > f.d)) then
continue
end
t.done = true
if (t.k == "chute") then
G.st = "won"
ev(G, "say", { ids = { [0] = (if _T(f.silent) then "j4" else "i4"), n = 1 } })
ev(G, "won")
do return  end
end
local d = hyp((f.x - t.x), (f.z - t.z))
if (t.k == "ring") then
if (d < t.r) then
f.rings += 1
f.chain += 1
t.got = true
if (((f.chain % 4) == 0) and (f.hp < f.max)) then
f.hp += 1
end
ev(G, "ring", { chain = f.chain })
else
f.chain = 0
end
else
if ((d < (t.r + 0.7)) and (f.safe <= 0)) then
f.hp -= (if (G.D == C.DIFF.hard) then 2 else 1)
f.safe = 1.3
f.chain = 0
G.bumps += 1
ev(G, "ouch", { d = 30, x = t.x, z = t.z })
if (f.hp <= 0) then
G.deaths += 1
local back = math.max(0, (f.d - 700))
ev(G, "die", { why = "fall" })
f.d = back
f.hp = f.max
f.safe = 2.4
f.v = math.max(40, (f.v - 9))
if _T(f.bon) then
f.bhp = math.min(100, (f.bhp + 25))
end
do local _a121, _i121 = W.things, -1
while true do _i121 += 1 if _i121 >= _a121.n then break end
local o = _a121[_i121]
if (o.d > back) then
o.done = false
o.got = false
end
end end
do return  end
end
end
end
end end
end
C = {  }
hyp = _hypot
clamp = function(x, a, b)
return math.max(a, math.min(b, x))
end
PI = math.pi
C.DIFF = { easy = { n = "Easy", dmg = 0.6, hp = 0.8, acc = 0.15, busy = 2, cool = 1.25, regen = 30 }, normal = { n = "Agent", dmg = 1.25, hp = 1.1, acc = 0.085, busy = 3, cool = 1, regen = 22 }, hard = { n = "Legend", dmg = 2.1, hp = 1.35, acc = 0.05, busy = 4, cool = 0.75, regen = 12 } }
C.GUNS = { pistol = { n = "Pistol", dmg = 26, rate = 0.26, mag = 12, rel = 0.9, spread = 0.006 }, rifle = { n = "Rifle", dmg = 17, rate = 0.095, mag = 30, rel = 1.3, spread = 0.02, auto = true }, rocket = { n = "Launcher", dmg = 170, rate = 0.5, mag = 1, rel = 1.7, spread = 0 } }
FOE = { tin = { hp = 66, r = 0.5, h = 1.8, sp = 3.1 }, shield = { hp = 90, r = 0.55, h = 1.8, sp = 2 }, sniper = { hp = 50, r = 0.5, h = 1.8, sp = 0 }, elite = { hp = 120, r = 0.5, h = 1.8, sp = 4.6 }, drone = { hp = 38, r = 0.55, h = 0.7, sp = 5.4, fly = true }, brute = { hp = 380, r = 0.95, h = 2.7, sp = 3.4 }, biker = { hp = 70, r = 0.8, h = 1.7, sp = 0, ride = true }, van = { hp = 420, r = 1.7, h = 2.6, sp = 0, ride = true }, jet = { hp = 150, r = 3.2, h = 2, sp = 46, fly = true }, ace = { hp = 900, r = 0.55, h = 1.95, sp = 4.4, boss = true }, deuce = { hp = 1100, r = 0.7, h = 2.1, sp = 4, boss = true }, heli = { hp = 1500, r = 2.6, h = 2.4, sp = 9, fly = true, boss = true }, walker = { hp = 2400, r = 1.9, h = 5, sp = 2.6, boss = true }, foreman = { hp = 1900, r = 1.05, h = 3, sp = 3.6, boss = true }, twin = { hp = 850, r = 0.6, h = 1.9, sp = 7, fly = true, boss = true }, vale = { hp = 2600, r = 0.55, h = 1.95, sp = 4.4, boss = true }, raptor = { hp = 620, r = 2.7, h = 2, sp = 14, fly = true, boss = true } }
C.FOE = FOE
C.JOBS = { [0] = { [0] = { [0] = "sneak", 4, "Take down 4 guards from behind", n = 3 }, { [0] = "heads", 5, "Land 5 headshots", n = 3 }, { [0] = "time", 180, "Finish in under 3:00", n = 3 }, n = 3 }, { [0] = { [0] = "deaths", 0, "Never go down", n = 3 }, { [0] = "took", 120, "Take less than 120 damage", n = 3 }, { [0] = "dodges", 4, "Dodge 4 shots at the last moment", n = 3 }, n = 3 }, { [0] = { [0] = "heads", 6, "Land 6 headshots", n = 3 }, { [0] = "kicks", 3, "Kick 3 robots", n = 3 }, { [0] = "deaths", 0, "Never go down", n = 3 }, n = 3 }, { [0] = { [0] = "emps", 4, "Zap 4 robots with sparks", n = 3 }, { [0] = "heads", 8, "Land 8 headshots", n = 3 }, { [0] = "deaths", 0, "Never go down", n = 3 }, n = 3 }, { [0] = { [0] = "yanks", 4, "Hook 4 robots off their feet", n = 3 }, { [0] = "took", 150, "Take less than 150 damage", n = 3 }, { [0] = "time", 150, "Finish in under 2:30", n = 3 }, n = 3 }, { [0] = { [0] = "deaths", 0, "Never go down", n = 3 }, { [0] = "dodges", 5, "Dodge 5 shots at the last moment", n = 3 }, { [0] = "time", 150, "Finish in under 2:30", n = 3 }, n = 3 }, { [0] = { [0] = "yanks", 3, "Hook Vale out of the air 3 times", n = 3 }, { [0] = "took", 150, "Take less than 150 damage", n = 3 }, { [0] = "deaths", 0, "Never go down", n = 3 }, n = 3 }, { [0] = { [0] = "rings", 18, "Fly through 18 rings", n = 3 }, { [0] = "deaths", 0, "Never go down", n = 3 }, { [0] = "bumps", 0, "Never get hit", n = 3 }, n = 3 }, { [0] = { [0] = "heads", 6, "Land 6 headshots", n = 3 }, { [0] = "took", 150, "Take less than 150 damage", n = 3 }, { [0] = "time", 150, "Finish in under 2:30", n = 3 }, n = 3 }, n = 9 }
C.GEAR = { [0] = { [0] = "vest", "Padded coat", "Hits hurt 15% less", 2, n = 4 }, { [0] = "hands", "Quick hands", "Reload a third faster", 2, n = 4 }, { [0] = "soles", "Soft shoes", "Pistol shots are silent and guards notice you slower", 2, n = 4 }, { [0] = "pouch", "Spark pouch", "Carry 4 sparks, and they come back faster", 3, n = 4 }, { [0] = "boots", "Spring boots", "Dodge again sooner", 3, n = 4 }, { [0] = "sights", "Sharp sights", "Headshots hit much harder", 3, n = 4 }, { [0] = "line", "Long line", "Your hook reaches further", 4, n = 4 }, { [0] = "clock", "Dot's pocket watch", "Slow motion lasts longer", 4, n = 4 }, n = 8 }
C.job = function(G, j)
local k = j[0]
local n = j[1]
if (k == "time") then
do return (G.t < n) end
end
if (k == "deaths") then
do return (G.deaths <= n) end
end
if (k == "took") then
do return (G.took < n) end
end
if (k == "rings") then
do return ((not not _T(G.fall)) and (G.fall.rings >= n)) end
end
if (k == "bumps") then
do return (G.bumps <= n) end
end
if (k == "sneak") then
do return (G.sneaks >= n) end
end
if (k == "heads") then
do return (G.heads >= n) end
end
if (k == "kicks") then
do return (G.kicks >= n) end
end
if (k == "yanks") then
do return (G.yanks >= n) end
end
if (k == "emps") then
do return (G.emps >= n) end
end
if (k == "dodges") then
do return (G.dodges >= n) end
end
do return false end
end
CR = { [0] = "#c98a4b", "#b97a3e", "#d59a5a", n = 3 }
CT = { [0] = "#d8553a", "#2f8f86", "#e0a52e", "#4a63b0", "#8d4a78", n = 5 }
C.CHAPTERS = { [0] = gala, chase, runway, belly, roof, planes, captain, fall, jack, n = 9 }
C.STORY = 8
C.start = function(n, o)
if not _T(o) then
o = {  }
end
local W = C.CHAPTERS[n](o.seed)
local D = (if _T(C.DIFF[o.diff]) then C.DIFF[o.diff] else C.DIFF.normal)
local G = { n = n, W = W, D = D, t = 0, step = -1, st = "play", ev = { n = 0 }, tapes = { n = 0 }, deaths = 0, dark = 0, gust = 0, gustT = 8, gx = 1, warned = false, cover = false, shots = { n = 0 }, rings = { n = 0 }, beams = { n = 0 }, marks = { n = 0 }, mines = { n = 0 }, choice = "", kills = 0, rnd = (if _T(o.seed) then o.seed else 7), alarm = false, ghost = (not not _T(_find(W.steps, function(s)
return s.stealth
end))), slow = 1, stepT = 0, left = 0, roll = 0, laserT = 0, ride = nil, fall = nil, sneaks = 0, heads = 0, kicks = 0, yanks = 0, emps = 0, dodges = 0, took = 0, bumps = 0, gold = 0, fuse = nil, alt = (if _T(W.alt) then W.alt else 0), kmh = (if _T(W.kmh) then W.kmh else 0), gear = (if _T(o.gear) then o.gear else {  }), p = { x = W.spawn[0], y = W.spawn[1], z = W.spawn[2], vx = 0, vy = 0, vz = 0, r = 0.4, h = 1.7, yaw = W.spawn[3], pitch = 0, hp = 100, hurt = 9, ground = true, on = nil, zip = nil, gun = "pistol", guns = _slice(W.guns), mag = { pistol = 12, rifle = 30, rocket = 1 }, ammo = { pistol = 1000000000, rifle = 120, rocket = 1000000000 }, cool = 0, rel = 0, lock = nil, lockT = 0, hc = 0, safe = 0, coy = 0, dash = 0, dc = 0, dx = 0, dz = 0, focus = 60, focusOn = false, emp = 2, empT = 0, down = 0, bump = false, fell = 0 } }
if _T(G.gear.pouch) then
G.p.emp = 4
end
if (W.guns.n > 1) then
G.p.gun = "rifle"
end
buckets(W)
G.foes = _map(W.foes, function(f, i)
local K = FOE[f.kind]
local hp = _round((K.hp * (if (f.kind == "jet") then 1 else D.hp)))
do return { tag = f.tag, kind = f.kind, patrol = (if _T(f.patrol) then f.patrol else nil), sleepy = (not not _T(f.sleepy)), n2 = (if _T(f.n2) then f.n2 else 0), n = i, x = f.x, y = f.y, z = f.z, hp = hp, max = hp, r = K.r, h = K.h, boss = (not not _T(K.boss)), vx = 0, vy = 0, vz = 0, yaw = (if _T(f.yaw) then f.yaw else 0), hx = f.x, hy = f.y, hz = f.z, sx = f.x, sz = f.z, st = "off", alert = false, sus = 0, los = false, blind = 0, cool = (1 + ((i * 0.37) % 1.2)), burst = 0, bt = 0, mt = 0, tx = f.x, tz = f.z, stun = 0, wind = 0, ground = true, on = nil, flash = 0, side = 0, bump = false, walk = 0, deadT = 0, mode = "", modeT = 0, phase = 0, open = 0, fan = 0, shield = (f.kind == "shield"), ang = 0, jt = -99, told = false, ax = 0, az = 0, calls = 0, pi = 0, wait = 0, dash = 0, ddx = 0, ddz = 0, anim = "", aimT = 0, fell = 0 } end
end)
if _T(W.fall) then
G.fall = { d = 0, v = 40, x = 0, z = 0, vx = 0, vz = 0, hp = 5, max = 5, safe = 0, rings = 0, chain = 0, silent = (not not _T(o.silent)), said = {  }, bx = 0, bz = 0, bhp = 100, bon = false, bt = 0, bcool = 2, aim = false, tick = 0, over = false }
ev(G, "say", { ids = (if _T(o.silent) then { [0] = "j0", n = 1 } else { [0] = "i0", n = 1 }) })
else
if _T(W.ride) then
G.ride = { v = 0, lean = 0, y = 0, vy = 0, cars = { n = 0 }, ct = 1 }
end
next(G)
end
do return G end
end
C.choose = function(G, c)
if (G.st ~= "choice") then
do return  end
end
G.choice = c
G.st = "won"
ev(G, "say", { ids = (if (c == "dot") then { [0] = "f1", "f2", n = 2 } else (if (c == "pull") then { [0] = "g1", "g2", "g3", n = 3 } else { [0] = "h1", "h2", "h3", "h4", n = 4 })) })
ev(G, "won")
end
C.die = die
C.ray = ray
C.see = see
C.hit = hit
EYE = 1.52
C.EYE = EYE
C.look = look
C.target = function(G)
local p = G.p
local d3 = look(p)
local dx = d3[0]
local dy = d3[1]
local dz = d3[2]
local ex = p.x
local ey = (p.y + EYE)
local ez = p.z
local best = nil
local bs = 0
do local _a122, _i122 = G.W.hooks, -1
while true do _i122 += 1 if _i122 >= _a122.n then break end
local h = _a122[_i122]
if not _T(h.on) then
continue
end
local x = (h.x + h.g.x)
local y = (h.y + h.g.y)
local z = (h.z + h.g.z)
local d = hyp((x - ex), (y - ey), (z - ez))
if ((d > (h.reach * (if _T(G.gear.line) then 1.2 else 1))) or (d < 2.5)) then
continue
end
local k = (((((x - ex) * dx) + ((y - ey) * dy)) + ((z - ez) * dz)) / d)
if ((k < 0.93) or (k <= bs)) then
continue
end
if not see(G, ex, ey, ez, x, y, z, 1.2) then
continue
end
bs = k
best = { h = h, f = nil, x = x, y = y, z = z, d = d }
end end
do local _a123, _i123 = G.foes, -1
while true do _i123 += 1 if _i123 >= _a123.n then break end
local f = _a123[_i123]
if ((f.st ~= "idle") or (f.stun > 0.5)) then
continue
end
if _T(f.boss) then
if (f.open <= 0) then
continue
end
else
if not _includes({ [0] = "tin", "shield", "elite", "sniper", "drone", n = 5 }, f.kind) then
continue
end
end
local y = (f.y + (f.h * 0.55))
local d = hyp((f.x - ex), (y - ey), (f.z - ez))
if ((d > (if _T(f.boss) then 50 else (if _T(G.gear.line) then 32 else 24))) or (d < 2.5)) then
continue
end
local k = (((((f.x - ex) * dx) + ((y - ey) * dy)) + ((f.z - ez) * dz)) / d)
if ((k < (if _T(f.boss) then 0.94 else 0.982)) or (k <= bs)) then
continue
end
if (not _T(f.boss) and not see(G, ex, ey, ez, f.x, y, f.z, 0.1)) then
continue
end
bs = k
best = { h = nil, f = f, x = f.x, y = y, z = f.z, d = d }
end end
do return best end
end
C.sneak = function(G)
local p = G.p
if ((_T(p.zip) or _T(G.ride)) or (p.down > 0)) then
do return nil end
end
local d3 = look(p)
do local _a124, _i124 = G.foes, -1
while true do _i124 += 1 if _i124 >= _a124.n then break end
local f = _a124[_i124]
if (((((f.st ~= "idle") or _T(f.boss)) or _T(f.alert)) or (f.kind == "drone")) or (f.kind == "brute")) then
continue
end
local d = hyp((f.x - p.x), (f.z - p.z))
if (((d < 2.3) and (math.abs((f.y - p.y)) < 1.2)) and (((((f.x - p.x) * d3[0]) + ((f.z - p.z) * d3[2])) / (if _T(d) then d else 1)) > 0.4)) then
do return f end
end
end end
do return nil end
end
C.aimed = function(G, cone)
local p = G.p
local d3 = look(p)
local ex = p.x
local ey = (p.y + EYE)
local ez = p.z
local best = nil
local bs = math.cos(cone)
do local _a125, _i125 = G.foes, -1
while true do _i125 += 1 if _i125 >= _a125.n then break end
local f = _a125[_i125]
if ((f.st ~= "idle") or (f.kind == "jet")) then
continue
end
local y = (f.y + (f.h * 0.6))
local X = (f.x - ex)
local Y = (y - ey)
local Z = (f.z - ez)
local d = hyp(X, Y, Z)
if ((d > 75) or (d < 0.1)) then
continue
end
local k = ((((X * d3[0]) + (Y * d3[1])) + (Z * d3[2])) / d)
local lim = (if _T(best) then bs else math.min(bs, math.cos((math.atan2(f.r, d) + 0.001))))
if (k < lim) then
continue
end
if not see(G, ex, ey, ez, f.x, y, f.z, (0.1 + f.r)) then
continue
end
bs = math.max(bs, k)
best = f
end end
do return best end
end
ring = function(G, x, y, z, v, dmg)
_push(G.rings, { x = x, y = y, z = z, r = 1, v = v, dmg = dmg, done = false })
ev(G, "slam", { x = x, y = y, z = z })
end
mark = function(G, x, z, r, t, dmg)
_push(G.marks, { x = x, y = (if _T(G.ride) then 0 else (if (_T(G.p.on) and _T(G.p.on.n)) then G.p.y else G.cp[1])), z = z, r = r, t = t, T = t, dmg = dmg })
end
C.step = function(G, I, dt)
if (G.st ~= "play") then
do return  end
end
local p = G.p
local W = G.W
if _T(G.fall) then
G.t += dt
falling(G, I, dt)
do return  end
end
if ((_T(I.focus) and (p.focus > 12)) and not _T(p.focusOn)) then
p.focusOn = true
ev(G, "focus", { on = true })
else
if (_T(I.focus) and _T(p.focusOn)) then
p.focusOn = false
ev(G, "focus", { on = false })
end
end
if _T(p.focusOn) then
p.focus -= ((if _T(G.gear.clock) then 13 else 19) * dt)
if (p.focus <= 0) then
p.focus = 0
p.focusOn = false
ev(G, "focus", { on = false })
end
else
p.focus = math.min(100, (p.focus + (2.2 * dt)))
end
G.slow += (((if _T(p.focusOn) then 0.32 else 1) - G.slow) * math.min(1, (dt * 12)))
local w = (dt * G.slow)
local mine = (dt * (0.55 + (0.45 * G.slow)))
G.t += w
local s = W.steps[G.step]
G.stepT += w
for k in pairs(W.groups) do
local g = W.groups[k]
g.ox = g.x
g.oy = g.y
g.oz = g.z
end
if _T(W.tick) then
W.tick(G, w)
end
for k in pairs(W.groups) do
local g = W.groups[k]
g.dx = (g.x - g.ox)
g.dy = (g.y - g.oy)
g.dz = (g.z - g.oz)
end
if (p.down <= 0) then
p.yaw = I.yaw
p.pitch = clamp(I.pitch, -1.45, 1.45)
end
p.cool -= mine
p.hc -= dt
p.dc -= dt
p.hurt += dt
if (p.dash > 0) then
p.dash -= dt
end
if (p.down > 0) then
p.down -= dt
end
if (p.safe > 0) then
p.safe -= dt
end
local most = (if _T(G.gear.pouch) then 4 else 3)
if (p.emp < most) then
p.empT += dt
if (p.empT > (if _T(G.gear.pouch) then 16 else 22)) then
p.empT = 0
p.emp += 1
ev(G, "empup")
end
end
if (p.rel > 0) then
p.rel -= mine
if (p.rel <= 0) then
local g = C.GUNS[p.gun]
local n = math.min((g.mag - p.mag[p.gun]), p.ammo[p.gun])
p.mag[p.gun] += n
p.ammo[p.gun] -= n
p.rel = 0
ev(G, "ready")
end
end
if ((p.hurt > 4.5) and (p.hp < 60)) then
p.hp = math.min(60, (p.hp + (G.D.regen * dt)))
end
if _T(I.swap) then
local o = p.gun
if ((type(I.swap) == "string") and _includes(p.guns, I.swap)) then
p.gun = I.swap
else
p.gun = p.guns[((_indexOf(p.guns, o) + 1) % p.guns.n)]
end
p.rel = 0
p.cool = 0.25
if (p.mag[p.gun] <= 0) then
reload(G)
end
ev(G, "swap")
end
if _T(I.reload) then
reload(G)
end
if _T(I.hook) then
hookFire(G)
end
if ((_T(I.emp) and (p.emp > 0)) and not _T(p.zip)) then
p.emp -= 1
local d3 = look(p)
local v = 19
_push(G.shots, { mine = true, rocket = false, emp = true, boom = 0, x = (p.x + (d3[0] * 0.5)), y = (p.y + 1.4), z = (p.z + (d3[2] * 0.5)), vx = (d3[0] * v), vy = ((d3[1] * v) + 3.4), vz = ((d3[2] * v) - (if _T(G.ride) then G.ride.v else 0)), l = 1.5, f = nil, dmg = 0, home = 0, g = 15 })
ev(G, "throw")
end
if ((_T(W.wind) and (G.step > 0)) and not (_T(s) and _T(s.boss))) then
G.gustT -= w
if ((G.gustT <= 1.4) and not _T(G.warned)) then
G.warned = true
G.gx = (if (((G.t * 7) % 2) < 1) then 1 else -1)
ev(G, "gust", { side = G.gx })
end
if (G.gustT <= 0) then
G.gust = 1
if (G.gustT < -2) then
G.gustT = (8 + ((G.t * 3) % 4))
G.gust = 0
G.warned = false
end
end
G.cover = ((G.gust > 0) and (((ray(G, p.x, (p.y + 0.5), p.z, -G.gx, 0, 0, 2.6) < 2.5) or (ray(G, p.x, (p.y + 0.9), p.z, -G.gx, 0, 0, 2.6) < 2.5)) or (ray(G, p.x, (p.y + 0.5), p.z, 0, 0, -1, 2.2) < 2.1)))
else
G.gust = 0
G.cover = false
end
if _T(G.ride) then
local was = G.deaths
riding(G, I, dt, w)
if ((G.deaths ~= was) or (G.st ~= "play")) then
do return  end
end
else
if _T(p.zip) then
local z = p.zip
local h = z.h
local g = h.g
z.t += mine
local u = math.min(1, (z.t / z.T))
local e = ((((u * u) * (3 - (2 * u))) * 0.55) + (u * 0.45))
local X = (h.to[0] + g.x)
local Y = (h.to[1] + g.y)
local Z = (h.to[2] + g.z)
local ox = p.x
local oz = p.z
p.x = (z.x + ((X - z.x) * e))
p.z = (z.z + ((Z - z.z) * e))
p.y = (((z.y + ((Y - z.y) * e)) + (math.sin((e * PI)) * z.up)) + 0.02)
p.vx = ((p.x - ox) / dt)
p.vz = ((p.z - oz) / dt)
p.vy = 0
if (u >= 1) then
p.zip = nil
p.y = (Y + 0.02)
p.vx = clamp(p.vx, -2, 2)
p.vz = clamp(p.vz, -2, 2)
p.on = g
p.ground = true
ev(G, "land", { hard = true })
end
else
local mx = (if _T(I.mx) then I.mx else 0)
local mz = (if _T(I.mz) then I.mz else 0)
local l = hyp(mx, mz)
if (l > 1) then
mx /= l
mz /= l
end
if (p.down > 0) then
mx = 0
mz = 0
end
local c = math.cos(p.yaw)
local n = math.sin(p.yaw)
local sp = 6.6
local wx = ((mx * c) - (mz * n))
local wz = ((-mx * n) - (mz * c))
if ((_T(I.dash) and (p.dc <= 0)) and (p.down <= 0)) then
local q = hyp(wx, wz)
if (q > 0.2) then
p.dx = (wx / q)
p.dz = (wz / q)
else
p.dx = n
p.dz = c
end
p.dash = 0.26
p.dc = (if _T(G.gear.boots) then 0.55 else 0.85)
ev(G, "dodge")
end
if (p.dash > 0) then
p.vx = (p.dx * 17)
p.vz = (p.dz * 17)
else
local k = math.min(1, (mine * (if _T(p.ground) then 12 else 3.2)))
p.vx += (((wx * sp) - p.vx) * k)
p.vz += (((wz * sp) - p.vz) * k)
end
if ((G.gust > 0) and not _T(G.cover)) then
p.vx += ((G.gx * (if _T(p.ground) then 38 else 16)) * w)
end
p.coy = (if _T(p.ground) then 0.12 else (p.coy - dt))
if (_T(I.jump) and (p.coy > 0)) then
p.vy = 8.4
p.coy = 0
ev(G, "jump")
end
if ((_T(p.on) and _T(p.on.n)) and _T(p.ground)) then
p.x += p.on.dx
p.z += p.on.dz
p.y += p.on.dy
end
p.vy -= (21 * mine)
local was = p.ground
local vy = p.vy
move(G, p, mine)
if ((_T(p.ground) and not _T(was)) and (vy < -6)) then
ev(G, "land", { hard = false })
end
if ((not _T(p.ground) and _T(p.on)) and (p.vy < -9)) then
p.on = nil
end
end
end
if _T(I.fire) then
shoot(G, I)
end
if (p.gun == "rocket") then
local d3 = look(p)
local b = nil
local bs = 0.94
do local _a126, _i126 = G.foes, -1
while true do _i126 += 1 if _i126 >= _a126.n then break end
local f = _a126[_i126]
if ((f.st == "idle") and _T((if (f.kind == "jet") then (f.y > -50) else (((f.kind == "drone") or (f.kind == "heli")) or (f.kind == "twin"))))) then
local X = (f.x - p.x)
local Y = ((f.y - p.y) - EYE)
local Z = (f.z - p.z)
local k = ((((X * d3[0]) + (Y * d3[1])) + (Z * d3[2])) / hyp(X, Y, Z))
if (k > bs) then
bs = k
b = f
end
end
end end
if (b ~= p.lock) then
p.lock = b
p.lockT = 0
else
if _T(b) then
local o = p.lockT
p.lockT += mine
if ((o < 0.55) and (p.lockT >= 0.55)) then
ev(G, "locked")
end
end
end
else
p.lock = nil
end
local lives = G.deaths
do local _a127, _i127 = G.foes, -1
while true do _i127 += 1 if _i127 >= _a127.n then break end
local f = _a127[_i127]
think(G, f, w)
if ((G.deaths ~= lives) or (G.st ~= "play")) then
do return  end
end
end end
flying(G, w)
if ((G.deaths ~= lives) or (G.st ~= "play")) then
do return  end
end
hazards(G, w)
if ((G.deaths ~= lives) or (G.st ~= "play")) then
do return  end
end
do local _a128, _i128 = W.tapes, -1
while true do _i128 += 1 if _i128 >= _a128.n then break end
local t = _a128[_i128]
if ((not _T(t.got) and (hyp(((p.x - t.x) - t.g.x), ((p.z - t.z) - t.g.z)) < 1.5)) and (math.abs((((p.y + 0.9) - t.y) - t.g.y)) < 1.6)) then
t.got = true
_push(G.tapes, t.id)
ev(G, "tape", { id = t.id })
end
end end
do local _a129, _i129 = W.items, -1
while true do _i129 += 1 if _i129 >= _a129.n then break end
local t = _a129[_i129]
if ((not _T(t.got) and (hyp((p.x - t.x), (p.z - t.z)) < (if (t.kind == "plan") then 3.2 else 1.5))) and (math.abs(((p.y + 0.8) - t.y)) < 1.9)) then
if (t.kind == "ammo") then
if ((p.ammo.rifle > 230) or not _includes(p.guns, "rifle")) then
continue
end
p.ammo.rifle = math.min(240, (p.ammo.rifle + 60))
if (p.emp < most) then
p.emp += 1
end
else
if (t.kind == "health") then
if (p.hp > 95) then
continue
end
p.hp = 100
else
if (t.kind == "gold") then
G.gold += 1
else
if (t.kind ~= "plan") then
if not _includes(p.guns, t.kind) then
_push(p.guns, t.kind)
else
if (t.kind == "rifle") then
p.ammo.rifle = math.min(240, (p.ammo.rifle + 60))
end
end
p.gun = t.kind
p.rel = 0
end
end
end
end
t.got = true
ev(G, "item", { kind = t.kind })
end
end end
if ((((_T(W.key) and _T(W.key.on)) and not _T(W.key.got)) and (hyp((p.x - W.key.x), (p.z - W.key.z)) < 1.6)) and (math.abs(((p.y + 1) - W.key.y)) < 1.8)) then
W.key.got = true
ev(G, "item", { kind = "key" })
end
if not _T(G.ride) then
if ((p.y < (W.killY - 30)) or (((p.y < W.killY) and not _T(p.zip)) and not (_T(p.on) and _T(p.on.n)))) then
die(G, "fell")
do return  end
end
if (_T(W.planes) and not _T(p.zip)) then
local q = W.planes[0]
do local _a130, _i130 = W.planes, -1
while true do _i130 += 1 if _i130 >= _a130.n then break end
local a = _a130[_i130]
if (math.abs((a.z - p.z)) < math.abs((q.z - p.z))) then
q = a
end
end end
if (p.y < (q.y - 26)) then
die(G, "fell")
do return  end
end
end
end
if _T(s.time) then
G.left -= w
if (G.left <= 0) then
die(G, "late")
do return  end
end
end
local ok = false
if _T(s.at) then
ok = (((hyp((p.x - s.at[0]), (p.z - s.at[2])) < s.r) and (math.abs((p.y - s.at[1])) < 3)) and (not _T(p.zip)))
else
if _T(s.kill) then
ok = (_every(G.foes, function(f)
return ((f.tag ~= s.kill) or (f.st == "dead"))
end) and (G.stepT > (if _T(s.hold) then s.hold else 0)))
else
if _T(s.key) then
ok = W.key.got
else
if _T(s.item) then
ok = (_includes(p.guns, s.item) or _some(W.items, function(t)
return ((t.kind == s.item) and t.got)
end))
else
if _T(s.on) then
ok = ((p.on == W.groups[s.on]) and p.ground)
else
if _T(s.ride) then
ok = ((p.on == W.groups[s.ride]) and p.ground)
else
if _T(s.reach) then
ok = (p.z < s.reach)
else
if _T(s.gold) then
ok = (G.gold >= s.gold)
else
if _T(s.wait) then
ok = (G.stepT > s.wait)
end
end
end
end
end
end
end
end
end
if _T(ok) then
next(G)
end
end
C.stars = function(G)
return ((1 + (if _T(G.W.fall) then (if (G.fall.rings >= 12) then 1 else 0) else (if (G.tapes.n >= G.W.tapes.n) then 1 else 0))) + (if (G.deaths <= (if (_T(G.W.planes) or _T(G.W.ride)) then 2 else 1)) then 1 else 0))
end
return C
