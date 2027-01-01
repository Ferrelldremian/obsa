-- Everything the screen draws by itself: people, traffic and police cars, the forest, shots, smoke and the sky
local Players, RS, TS, Light, Sounds = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("TweenService"), game:GetService("Lighting"), game:GetService("SoundService")
local Shared = RS:WaitForChild("Shared")
local D, M, C = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make")), require(Shared:WaitForChild("Cars"))
local Guns = require(Shared:WaitForChild("Guns"))
local V, W, clock, hex = Vector3.new, workspace, os.clock, M.hex
local X = { foes = {}, nums = {}, shake = 0 }
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
X.folder = folder
local solid = RaycastParams.new() solid.IgnoreWater = true solid.FilterType = Enum.RaycastFilterType.Include
X.solid = solid
local function camAt() return W.CurrentCamera.CFrame.Position end
---------------------------------------------------------------- sounds that every Roblox app already has
local SND = { ping = "electronicpingshort.wav", click = "clickfast.wav", button = "button.wav", whoosh = "swordslash.wav", launch = "swordlunge.wav", thud = "collide.wav", snap = "snap.mp3" }
local pool = {}
function X.snd(name, speed, vol, at)
	vol = vol or 0.4
	if at then vol *= math.clamp(1 - (at - camAt()).Magnitude / 420, 0, 1) if vol < 0.02 then return end end
	local l = pool[name] or { i = 0 } pool[name] = l
	l.i = l.i % 6 + 1
	local s = l[l.i]
	if not s then s = Instance.new("Sound") s.SoundId = "rbxasset://sounds/" .. SND[name] s.Parent = Sounds l[l.i] = s end
	s.PlaybackSpeed, s.Volume = speed or 1, vol s:Play()
end
function X.tune(n) for i, v in ipairs(n) do task.delay((i - 1) * 0.1, function() X.snd("ping", v, 0.3) end) end end
---------------------------------------------------------------- short-lived things
local function fx(props, life, goal, style)
	local p = Instance.new("Part") p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow, p.Material = true, false, false, false, false, Enum.Material.Neon
	for k, v in pairs(props) do p[k] = v end p.Parent = folder
	if goal then TS:Create(p, TweenInfo.new(life, style or Enum.EasingStyle.Quad, Enum.EasingDirection.Out), goal):Play() end
	task.delay(life, function() p:Destroy() end)
	return p
end
function X.tracer(a, b, w) local l = (b - a).Magnitude if l > 2 then fx({ Color = hex("ffdf9a"), Size = V(w or 0.09, w or 0.09, l), CFrame = CFrame.lookAt(a, b) * CFrame.new(0, 0, -l / 2), Transparency = 0.35 }, 0.09, { Transparency = 1 }) end end
function X.flash(at, dir, big)
	local k = big or 1
	local p = fx({ Shape = Enum.PartType.Ball, Color = hex("fff0c0"), Size = V(0.7, 0.7, 0.7) * k, Position = at }, 0.05)
	local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness, l.Shadows = hex("ffa040"), 20, 4.5, false l.Parent = p
	if dir then
		local cf = CFrame.lookAt(at, at + dir) * CFrame.Angles(0, 0, math.random() * 3)
		for i = 0, 2 do fx({ Color = hex(i == 0 and "ffd070" or "ff9230"), Size = V(0.3, 0.3, i == 0 and 2.4 or 1.1) * k, CFrame = cf * CFrame.new(0, 0, i == 0 and -1.1 * k or -0.3 * k) * CFrame.Angles(0, 0, i * 1.6) * CFrame.Angles(i == 0 and 0 or 0.9, 0, 0), Transparency = 0.15 }, 0.05) end
		fx({ Shape = Enum.PartType.Ball, Material = Enum.Material.SmoothPlastic, Color = hex("b8b4ae"), Size = V(0.4, 0.4, 0.4) * k, Position = at + dir * 0.8, Transparency = 0.55 }, 0.7, { Size = V(2.2, 2.2, 2.2) * k, Transparency = 1, Position = at + dir * 3 + V(0, 1.4, 0) })
	end
end
function X.smoke(at, dir, v) for i = 1, 2 do fx({ Shape = Enum.PartType.Ball, Material = Enum.Material.SmoothPlastic, Color = hex("c4c0b8"), Size = V(0.25, 0.25, 0.25), Position = at + dir * i * 0.5, Transparency = 0.72 }, 0.5, { Size = V(1.3, 1.3, 1.3), Transparency = 1, Position = at + dir * (2 + i) + v * 0.42 + V(0, 0.7, 0) }) end end
local shells = {}
function X.shell(cf, v, big) -- a hot piece of brass that really flies
	if #shells > 26 then return end
	local p = Instance.new("Part") p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.Material, p.Shape, p.Color, p.Reflectance = true, false, false, false, Enum.Material.Metal, Enum.PartType.Cylinder, hex("d8a23c"), 0.15
	p.Size, p.CFrame, p.Parent = V(0.3, 0.11, 0.11) * (big or 1), cf, folder
	table.insert(shells, { p = p, at = cf.Position, r = cf.Rotation, v = v, t = clock(), s = V(math.random() * 16 - 8, math.random() * 20, math.random() * 16 - 8) })
end
local function fly(dt)
	for i = #shells, 1, -1 do local s = shells[i]
		if clock() - s.t > 1.1 then s.p:Destroy() table.remove(shells, i) else s.v -= V(0, 62 * dt, 0) s.at += s.v * dt s.r *= CFrame.Angles(s.s.X * dt, s.s.Y * dt, s.s.Z * dt) s.p.CFrame = CFrame.new(s.at) * s.r end
	end
end
function X.puff(at, c, n, s) for _ = 1, n or 3 do fx({ Shape = Enum.PartType.Ball, Material = Enum.Material.SmoothPlastic, Color = hex(c), Size = V(0.5, 0.5, 0.5) * (s or 1), Position = at, Transparency = 0.35 }, 0.55, { Size = V(1.6, 1.6, 1.6) * (s or 1), Transparency = 1, Position = at + V(math.random() * 3 - 1.5, 1 + math.random() * 2, math.random() * 3 - 1.5) * (s or 1) }) end end
function X.flame(at) local s = 1.4 + math.random() * 1.6 fx({ Shape = Enum.PartType.Ball, Color = hex(({ "ffce5a", "ff8a2a", "e85a1a" })[math.random(3)]), Size = V(s, s, s), Position = at, Transparency = 0.15 }, 0.5, { Size = V(0.3, 0.3, 0.3), Transparency = 0.8, Position = at + V(0, 4 + math.random() * 2, 0) }) end
function X.boom(at, r)
	local d = (camAt() - at).Magnitude
	X.shake = math.max(X.shake, math.clamp(1.3 - d / 130, 0, 1))
	X.snd("thud", 0.32, 1, at) X.snd("thud", 0.5, 0.9, at) X.snd("launch", 0.35, 0.8, at)
	for i, c in ipairs({ "fff2c4", "ff9a3a", "d0501a" }) do fx({ Shape = Enum.PartType.Ball, Color = hex(c), Size = V(2, 2, 2), Position = at + V(0, i, 0), Transparency = 0.1 }, 0.25 + i * 0.13, { Size = V(1, 1, 1) * r * (0.7 + i * 0.3), Transparency = 1 }) end
	for i = 1, 12 do local a = i / 12 * 6.283 local s = r * (0.3 + math.random() * 0.35) fx({ Shape = Enum.PartType.Ball, Material = Enum.Material.SmoothPlastic, Color = hex(i % 3 == 0 and "4a4542" or "2a2827"), Size = V(2, 2, 2), Position = at + V(0, 2, 0), Transparency = 0.15 }, 1.6 + math.random(), { Size = V(s, s, s), Transparency = 1, Position = at + V(math.cos(a) * r * 0.6, r * (0.4 + math.random() * 0.9), math.sin(a) * r * 0.6) }) end
	for _ = 1, 10 do local a = math.random() * 6.283 fx({ Material = Enum.Material.Metal, Color = hex("2b2c2f"), Size = V(0.7, 0.3, 1), CFrame = CFrame.new(at) }, 0.9, { CFrame = CFrame.new(at + V(math.cos(a) * r * 1.3, 1 + math.random() * 7, math.sin(a) * r * 1.3)) * CFrame.Angles(a * 3, a * 5, a), Transparency = 1 }) end
	local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness = hex("ff9a4a"), 60, 5 l.Parent = fx({ Transparency = 1, Size = V(1, 1, 1), Position = at + V(0, 4, 0) }, 0.35)
end
---------------------------------------------------------------- people. One still root; upper arms, lower arms, thighs and shins are welded to it and bend at elbow and knee
local SHO, HIP, sin, cos = V(1.2, 3.8, 0), V(0.48, 1.92, 0), math.sin, math.cos
local function between(p, q) -- a piece that reaches from p down to q
	local up = (p - q).Unit
	local r = math.abs(up.X) > 0.97 and V(0, 0, 1) or V(1, 0, 0)
	r = (r - up * up:Dot(r)).Unit
	return CFrame.fromMatrix((p + q) / 2, r, up)
end
local function human(o)
	local m, root = Instance.new("Model"), nil
	root = M.part(m, CFrame.new(0, -500, 0), V(1, 1, 1), "000000", "s", nil, false) root.Transparency = 1 m.PrimaryPart = root
	local h = { m = m, root = root, k = o.big or 1 }
	local k = h.k
	local function add(x, y, z, w, hh, d, c, mat, kind, base) local p = M.part(m, root.CFrame, V(w, hh, d) * k, c, mat or "s", kind, false) p.Anchored, p.Massless = false, true local q = Instance.new("Weld") q.Part0, q.Part1, q.C0 = base or root, p, CFrame.new(x * k, y * k, z * k) if kind == "Post" then q.C0 *= CFrame.Angles(0, 0, math.pi / 2) end q.Parent = p return q, p end
	add(0, 3.05, 0, 1.8, 1.8, 0.96, o.c, "f") add(0, 1.98, 0, 1.7, 0.4, 0.98, "1b1a18", "f") add(0, 4.05, 0, 0.56, 0.4, 0.56, o.skin)
	local head h.hd, head = add(0, 4.7, 0, 1.02, 1.1, 1.04, o.skin) -- everything on the head turns with it
	local function top(x, y, z, ...) local q = { ... } return add(x, y - 4.7, z, q[1], q[2], q[3], q[4], q[5], nil, head) end
	top(0, 4.76, -0.53, 0.66, 0.15, 0.04, "1d1a18")
	if o.mask then top(0, 4.62, -0.02, 1.08, 0.7, 1.1, o.mask, "f") end
	if o.helmet then top(0, 4.95, 0.03, 1.2, 0.86, 1.24, o.helmet, "s") top(0, 4.86, -0.56, 0.96, 0.34, 0.14, "1a2a3c", "g") top(0, 4.3, -0.42, 0.9, 0.3, 0.3, o.helmet, "s")
	elseif o.hat then top(0, 5.18, 0, 1.16, 0.42, 1.18, o.hat, "f") top(0, 5.02, -0.46, 1.2, 0.12, o.brim or 1.26, o.hat, "f") else top(0, 5.22, 0.05, 1.1, 0.4, 1.12, o.hair or "2a1d14", "f") top(0, 4.9, 0.42, 1.1, 0.64, 0.3, o.hair or "2a1d14", "f") end
	if o.long then top(0, 4.3, 0.47, 1.12, 1.4, 0.34, o.hair or "2a1d14", "f") end if o.skirt then add(0, 1.55, 0, 1.9, 1, 1.25, o.skirt, "f") end if o.pack then add(0, 3.1, 0.75, 1.3, 1.5, 0.6, o.pack, "f") end
	if o.vest then add(0, 3.15, 0, 1.92, 1.4, 1.16, o.vest, "f") add(-0.5, 2.7, -0.66, 0.6, 0.6, 0.2, o.vest, "f") add(0.4, 2.7, -0.66, 0.7, 0.6, 0.2, o.vest, "f") end
	local sleeve, glove = o.arm or o.c, o.gun and "1c1d20" or o.skin
	for i, s in ipairs({ "1", "2" }) do local part
		h["l" .. s] = add(0, 1.4, 0, 0.8, 1.12, 0.88, o.c2, "f") h["k" .. s], part = add(0, 0.55, 0, 0.7, 1.02, 0.76, o.skirt and o.skin or o.c2, "f") add(0, -0.46, -0.14, 0.74, 0.26, 1.12, "201c1a", "s", nil, part)
		h["a" .. s] = add(0, 3.3, 0, 0.7, 1.1, 0.74, o.c, "f") h["e" .. s], part = add(0, 2.5, 0, 0.58, 0.9, 0.62, sleeve, "f") add(0, -0.56, 0, 0.5, 0.4, 0.5, glove, "s", nil, part)
	end
	if o.gun then local base h.g, base = add(0.5, 3.4, -1.2, 0.2, 0.55, 0.28, "141517", "s") local g = D.GUNS[o.gun] h.gl, h.long = g.len, g.len > 1.9 Guns.dress(M, base, g.id, g.len, m, 0.82 * k) end
	X.limbs(h, 0, 0, 0, 0)
	m.Parent = folder
	return h
end
X.human = human
-- one arm from the shoulder: how far it swings up, sideways, and how much the elbow bends (by itself a little, more when it is lifted)
function X.arm(h, s, pitch, roll, bend)
	local k = h.k local e = bend or 0.22 + math.clamp(pitch, 0, 1.6) * 0.42
	local up = CFrame.new(SHO.X * k * s, SHO.Y * k, 0) * CFrame.Angles(pitch - e * 0.5, 0, (roll or 0) * s + 0.06 * s)
	h[s < 0 and "a1" or "a2"].C0 = up * CFrame.new(0, -0.44 * k, 0)
	h[s < 0 and "e1" or "e2"].C0 = up * CFrame.new(0, -0.9 * k, 0) * CFrame.Angles(e, 0, 0) * CFrame.new(0, -0.42 * k, 0)
end
function X.leg(h, s, pitch, knee, turn)
	local k = h.k
	local up = CFrame.Angles(0, turn or 0, 0) * CFrame.new(HIP.X * k * s, HIP.Y * k, 0) * CFrame.Angles(pitch, 0, 0)
	h[s < 0 and "l1" or "l2"].C0 = up * CFrame.new(0, -0.48 * k, 0)
	h[s < 0 and "k1" or "k2"].C0 = up * CFrame.new(0, -0.95 * k, 0) * CFrame.Angles(-(knee or 0.06), 0, 0) * CFrame.new(0, -0.42 * k, 0)
end
function X.limbs(h, a, b, c, d) X.arm(h, -1, a) X.arm(h, 1, b) X.leg(h, -1, c) X.leg(h, 1, d) end
-- the hand goes exactly there (in the space of the body); the elbow finds its own place
function X.reach(h, s, at, pole)
	local k, a, b = h.k, 0.95, 1
	local S = V(SHO.X * s, SHO.Y, 0) local d = at - S local l = math.clamp(d.Magnitude, 0.35, a + b - 0.02) local u = d.Unit
	local x = (a * a - b * b + l * l) / (2 * l) local y = math.sqrt(math.max(0, a * a - x * x))
	local p = pole - u * u:Dot(pole) p = p.Magnitude > 0.05 and p.Unit or V(0, -1, 0)
	local E, T = S + u * x + p * y, S + u * l
	local i = s < 0 and "1" or "2"
	h["a" .. i].C0, h["e" .. i].C0 = between(S * k, (E + (E - S).Unit * 0.06) * k), between(E * k, (T - (T - E).Unit * 0.12) * k)
end
-- one moment of walking or running. p goes round once every two steps; gives back how far the body sinks
function X.gait(h, p, big, run, turn, arms)
	for s = -1, 1, 2 do
		local q = p + (s < 0 and 0 or math.pi)
		local lift = math.max(0, cos(q + 0.35))
		X.leg(h, s, big * sin(q) + (run and 0.22 or 0.1), 0.14 + (run and 1.5 or 0.95) * lift ^ 1.3, turn)
		if arms ~= false then X.arm(h, s, -big * (run and 0.95 or 0.7) * sin(q) + (run and 0.35 or 0.05), 0, run and 1.45 or 0.34 + 0.18 * math.max(0, -sin(q))) end
	end
	return -1.85 * h.k * (1 - cos(big * sin(p) * 0.92)) - (run and 0.06 or 0.02)
end
function X.stride(big) return 2 * math.pi / (7.4 * sin(big)) end -- how fast p turns for every stud, so that feet don't slide
local BLADE = 0.8
local function pose(h, at, a, go, dt, t) -- somebody with a gun, always ready to shoot. They stand sideways behind it, like people who learned it
	local k = h.k
	local moved = h.last and V(at.X - h.last.X, 0, at.Z - h.last.Z) or V(0, 0, 0) h.last = at
	local v = dt > 0 and moved.Magnitude / dt or 0 h.v = (h.v or 0) + (math.min(v, 24) - (h.v or 0)) * math.min(1, dt * 8)
	local w = math.clamp(h.v / 5, 0, 1)
	local b = BLADE * (h.long and 1 or 0.55)
	local sink
	if w > 0.15 then
		if v > 1 then local d = math.atan2(-moved.X, -moved.Z) - (a - b) d = (d + math.pi) % (2 * math.pi) - math.pi h.back = math.abs(d) > 1.75 and -1 or 1 if h.back < 0 then d += d > 0 and -math.pi or math.pi end h.turn = (h.turn or 0) + (d - (h.turn or 0)) * math.min(1, dt * 9) end
		local run = h.v > 11 local big = (run and 0.82 or 0.5) * w
		h.p = (h.p or t) + h.v / k * X.stride(run and 0.82 or 0.5) * dt * (h.back or 1)
		sink = X.gait(h, h.p, big, run, h.turn or 0, false)
	else h.turn = 0 local breathe = sin(t * 1.5) * 0.02 X.leg(h, -1, 0.42, 0.42, 0.25) X.leg(h, 1, -0.2 + breathe, 0.34, -0.3) sink = -0.2 * k end
	h.root.CFrame = CFrame.new(at + V(0, sink, 0)) * CFrame.Angles(0, a - b, 0) * CFrame.Angles(-0.05 - 0.05 * w, 0, 0)
	h.hd.C0 = CFrame.new(0, 4.7 * k, 0) * CFrame.Angles(0, b, 0) * CFrame.Angles(-0.06, 0, h.long and -0.14 or 0)
	local kick = h.kick and math.max(0, h.kick - clock()) * 4 or 0
	local u = V(-sin(b), 0, -cos(b))
	local G = h.long and V(0.92, 3.42, -0.4) + u * (0.92 - kick * 0.18) or V(0.1, 3.55, 0) + u * (1.62 - kick * 0.1)
	G += V(0, sin(t * 1.7) * 0.02 + w * 0.05 * sin((h.p or 0) * 2), 0)
	h.g.C0 = CFrame.lookAt(G * k, (G + u) * k) * CFrame.Angles(kick * (h.long and 0.05 or 0.16), 0, 0)
	X.reach(h, 1, G + V(0, -0.02, 0), V(0.9, -0.7, 0.3))
	local S, f = V(-SHO.X, SHO.Y, 0), h.long and math.min(1.5, h.gl * 0.48) or 0.06
	while h.long and f > 0.4 and (G + u * f + V(0, 0.3, 0) - S).Magnitude > 1.94 do f -= 0.08 end
	X.reach(h, -1, G + u * f + (h.long and V(0, 0.28, 0) or V(-0.16, -0.08, 0)), V(-0.35, -1, 0))
end
X.pose = pose
local GUNOF = { thug = 1, gunner = 2, heavy = 10, spotter = 5, cop = 1, swat = 4, boss = 6, ray = 4, guard = 2, biker = 3, marlow = 3, voss = 8, mark = 2 }
local MASK = { gunner = "23262d", heavy = "3a2a22", thug = false }
local function drop(f) if f.h then f.h.m:Destroy() end if f.m then f.m:Destroy() end if f.bar then f.bar:Destroy() end end
function X.people(buf)
	local seen = {}
	for o = 0, buffer.len(buf) - 13, 13 do
		local id, k = buffer.readu16(buf, o), D.KIND[buffer.readu8(buf, o + 2)]
		local at = V(buffer.readi16(buf, o + 3) / 10, buffer.readi16(buf, o + 5) / 10, buffer.readi16(buf, o + 7) / 10)
		local f = X.foes[id]
		seen[id] = true
		if not f or f.k ~= k then
			if f then drop(f) end
			local t = D.FOES[k]
			f = { id = id, k = k, t = t, at = at, a = 0, hp = 100, ph = id * 0.7 }
			if k == "tank" then f.m = Instance.new("Model") for i, q in ipairs({ { 0, 3, 0, 9, 6, 6, "a82a1c", "m", "Cyl" }, { 0, 3, 0, 1.2, 6.2, 6.2, "e4ddcc", "s", "Cyl" }, { -3, 0.8, 0, 1, 2, 5, "3a3d41", "m" }, { 3, 0.8, 0, 1, 2, 5, "3a3d41", "m" }, { 0, 6.4, 0, 1.4, 1, 1.4, "3a3d41", "m" } }) do M.part(f.m, CFrame.new(at + V(q[1], q[2], q[3])), V(q[4], q[5], q[6]), q[7], q[8], q[9], i == 1) end f.m.Parent = folder
			else f.h = human({ c = t.c, c2 = t.c2, skin = t.skin, hat = t.hat, vest = t.vest, big = t.big, gun = GUNOF[k] or 1, mask = MASK[k] or nil, helmet = (k == "swat" or k == "guard") and "1e2a42" or nil, brim = (k == "cop" or k == "boss") and 1.9 or nil }) end
			X.foes[id] = f
		end
		f.to, f.ta, f.go = at, buffer.readi16(buf, o + 9) / 1000, buffer.readu8(buf, o + 12) == 1
		local hp = buffer.readu8(buf, o + 11)
		if hp < f.hp then f.hp = hp f.hurt = clock() + 3
			if not f.bar and f.h then f.bar = Instance.new("BillboardGui") f.bar.Size, f.bar.StudsOffsetWorldSpace, f.bar.MaxDistance, f.bar.Adornee = UDim2.fromScale(3.4, 0.28), V(0, 6.4 * (f.t.big or 1), 0), 220, f.h.root local a = Instance.new("Frame") a.Size, a.BackgroundColor3, a.BackgroundTransparency, a.BorderSizePixel, a.Parent = UDim2.fromScale(1, 1), Color3.new(), 0.45, 0, f.bar f.fill = Instance.new("Frame") f.fill.BorderSizePixel, f.fill.BackgroundColor3, f.fill.Parent = 0, hex(f.t.cop and "6aa0ff" or "e8483a"), a f.bar.Parent = folder end
			if f.fill then f.fill.Size = UDim2.fromScale(hp / 100, 1) end
		end
	end
	for id, f in pairs(X.foes) do if not seen[id] then drop(f) X.foes[id] = nil end end
end
function X.fall(id, at) -- somebody goes down
	local f = X.foes[id]
	if not f then return end
	X.foes[id] = nil if f.bar then f.bar:Destroy() end
	if not f.h then drop(f) return end
	local r = f.h.root local a = r.CFrame
	TS:Create(r, TweenInfo.new(0.45, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { CFrame = CFrame.new(f.at + V(0, 0.5, 0)) * a.Rotation * CFrame.Angles(math.pi / 2, 0, 0) }):Play()
	X.puff(f.at + V(0, 1, 0), "8a7a64", 3)
	task.delay(3.5, function() f.h.m:Destroy() end)
end
---------------------------------------------------------------- cars that live as numbers
local KEYS
function X.spins(m) local o = {} for _, p in ipairs(m:GetChildren()) do if p.Name == "Rotor" or p.Name == "Tail" then local w = p:FindFirstChildOfClass("Weld") if w then table.insert(o, { w, w.C0, p.Name == "Tail" }) end end end return #o > 0 and o or nil end
function X.whirl(l, a) for _, q in ipairs(l) do q[1].C0 = q[2] * (q[3] and CFrame.Angles(a * 1.3, 0, 0) or CFrame.Angles(0, a, 0)) end end
-- somebody behind the wheel. Shoulders and head show through the glass, on a motorbike all of him
local SKIN, SHIRT, HAIR = { "c99a78", "8a5a3c", "e0b898", "a87858", "6b4630" }, { "7a3b34", "3f5a78", "8a8468", "4a6a4a", "c0b49a", "5a4a6a", "a8763a", "e0dcd0", "b85a6a" }, { "2a1d14", "6a4a2a", "17130f", "b88a4a", "8a8a88" }
local function sitter(n, i, kind)
	local at = C.seat(n.key, i) if not at then return end
	local look = C.LOOK[C.LIST[n.key].look] local bike = look.lean or look.own == "quad"
	local hold = n.m:FindFirstChild("Lean") or n.root
	local r = n.id * 7 + i * 3 local cop = kind == 2 or kind == 6 or kind == 4 and C.LIST[n.key].police
	local skin, c, hair = SKIN[r % 5 + 1], cop and "c2ac84" or SHIRT[r % 9 + 1], HAIR[r % 5 + 1]
	local function add(x, y, z, w, h, d, col, rx) local p = M.part(n.m, hold.CFrame, V(w, h, d), col, "f", nil, false) p.Anchored, p.Massless, p.CastShadow, p.Name = false, true, false, "Driver" local q = Instance.new("Weld") q.Part0, q.Part1, q.C0 = hold, p, CFrame.new(at + V(x, y, z)) * CFrame.Angles(rx or 0, 0, 0) p.CFrame = hold.CFrame * q.C0 q.Parent = p table.insert(n.men, p) end
	add(0, 1.15, 0.15, 1.5, 1.6, 0.85, c) add(0, 2.4, 0.05, 0.92, 0.95, 0.92, skin)
	if bike then add(0, 2.55, 0.1, 1.2, 1.1, 1.25, SHIRT[r % 7 + 1]) add(0, 2.5, -0.5, 0.95, 0.4, 0.2, "17181b") for s = -1, 1, 2 do add(s * 0.6, 0.15, -0.7, 0.6, 0.7, 1.9, "2f3a4c", 0.35) add(s * 0.62, -0.9, -1.2, 0.5, 1.5, 0.6, "23262d") end
	else if cop or r % 6 == 0 then add(0, 2.92, 0, 1.05, 0.3, 1.3, cop and "6b5638" or "8a6a42") else add(0, 2.85, 0.1, 1, 0.35, 1, hair) if r % 2 == 0 then add(0, 2.2, 0.5, 1, 1.1, 0.25, hair) end end end
	for s = -1, 1, 2 do add(s * 0.75, 1.3, -0.65, 0.42, 0.42, 1.7, r % 3 == 0 and skin or c, i == 1 and 0.12 or -0.5) end
end
function X.numbers(buf)
	if not KEYS then local s = RS:GetAttribute("Keys") if not s then return end KEYS = string.split(s, " ") end
	local seen = {}
	for o = 0, buffer.len(buf) - 17, 17 do
		local id, key = buffer.readu16(buf, o), KEYS[buffer.readu8(buf, o + 2)]
		local at = V(buffer.readi16(buf, o + 4) / 10, buffer.readi16(buf, o + 6) / 10, buffer.readi16(buf, o + 8) / 10)
		local n = X.nums[id]
		seen[id] = true
		if not n or n.key ~= key then
			if n then n.m:Destroy() end
			n = { id = id, key = key, at = at, a = buffer.readi16(buf, o + 10) / 1000, spin = 0, up = V(0, 1, 0) }
			n.m, n.root = C.build(key, C.PAINT[buffer.readu8(buf, o + 3)], CFrame.new(at), folder, false)
			n.o = C.shown(key) n.fly = C.LIST[key].fly n.spins = X.spins(n.m) n.lean = n.m:FindFirstChild("Lean") and n.m.Lean:FindFirstChildOfClass("Weld") n.w = {} for i = 1, 4 do local p = n.m:FindFirstChild("Wheel" .. i) n.w[i] = p and p:FindFirstChildOfClass("Weld") end
			n.men, n.beams, n.tails = {}, {}, {} for _, p in ipairs(n.m:GetChildren()) do if p.Name == "head" then local b = p:FindFirstChild("Beam") if b then table.insert(n.beams, b) end elseif p.Name == "tail" then table.insert(n.tails, p) end end
			local kind = buffer.readu8(buf, o + 14) if kind ~= 7 and not (kind == 3 and false) then sitter(n, 1, kind) if kind == 2 or id % 3 == 0 then sitter(n, 2, kind) end end
			n.red, n.blue = n.m:FindFirstChild("red"), n.m:FindFirstChild("blue")
			X.nums[id] = n
		end
		n.to, n.ta, n.v, n.kind, n.hp, n.parked = at, buffer.readi16(buf, o + 10) / 1000, buffer.readi16(buf, o + 12) / 10, buffer.readu8(buf, o + 14), buffer.readu8(buf, o + 15), buffer.readu8(buf, o + 16) == 1
		local gone = n.parked or n.hp == 0 if gone ~= n.gone then n.gone = gone for _, p in ipairs(n.men) do p.Transparency = gone and 1 or 0 end end -- its men are out
	end
	for id, n in pairs(X.nums) do if not seen[id] then n.m:Destroy() X.nums[id] = nil end end
end
local function turnTo(a, b, k) return a + ((b - a + math.pi) % (2 * math.pi) - math.pi) * k end
local smokeAt = 0
function X.move(dt, now)
	fly(dt)
	local cam = camAt()
	local k = math.min(1, dt * 11)
	for _, f in pairs(X.foes) do
		if f.h then
			f.at = (f.to - f.at).Magnitude > 30 and f.to or f.at:Lerp(f.to, k)
			f.a = turnTo(f.a, f.ta, k)
			if (f.at - cam).Magnitude < 700 then pose(f.h, f.at, f.a, f.go, dt, now + f.ph) end
			if f.bar then f.bar.Enabled = now < f.hurt end
		else f.at = f.to end
	end
	local puff = now > smokeAt if puff then smokeAt = now + 0.16 end
	for _, n in pairs(X.nums) do
		local far = (n.to - n.at).Magnitude
		n.at = far > 60 and n.to or n.at:Lerp(n.to, math.min(1, dt * 9))
		n.a = turnTo(n.a, n.ta, math.min(1, dt * 9))
		local show = (n.at - cam).Magnitude < 760
		if show ~= n.show then n.show = show n.m.Parent = show and folder or nil end
		if show then
			local look = CFrame.Angles(0, n.a, 0)
			local lit = X.dusk and n.kind ~= 7 and n.hp > 0 and (n.at - cam).Magnitude < (X.few and 110 or 190) if lit ~= n.lit then n.lit = lit for _, b in ipairs(n.beams) do b.Enabled = lit end end
			local slow = n.v < (n.v0 or 0) - 0.4 or n.v < 1 and n.kind == 1 n.v0 = (n.v0 or n.v) + (n.v - (n.v0 or n.v)) * math.min(1, dt * 6) if slow ~= n.slow then n.slow = slow for _, p in ipairs(n.tails) do p.Color = slow and hex("ff4a3a") or hex("8a1414") end end
			if n.fly then
				n.turn = (n.turn or 0) + dt * (n.hp > 0 and 26 or 7) if n.spins then X.whirl(n.spins, n.turn) end
				n.tilt = (n.tilt or 0) + (-math.min(0.22, n.v * 0.0022) - (n.tilt or 0)) * math.min(1, dt * 3)
				n.root.CFrame = CFrame.new(n.at) * look * CFrame.Angles(n.tilt, n.hp == 0 and n.turn * 0.3 or 0, n.hp == 0 and 0.3 or 0)
			else
			local h = W:Raycast(n.at + look * V(0, 4, -5), V(0, -14, 0), solid) local j = W:Raycast(n.at + look * V(0, 4, 5), V(0, -14, 0), solid)
			local tilt = h and j and math.atan2(h.Position.Y - j.Position.Y, 10) or 0
			n.tilt = (n.tilt or 0) + (math.clamp(tilt, -0.5, 0.5) - (n.tilt or 0)) * math.min(1, dt * 8)
			n.root.CFrame = CFrame.new(n.at) * look * CFrame.Angles(n.tilt, 0, 0)
			n.spin -= n.v * dt / C.rad(n.key)
			if n.lean then local tn = (n.ta - n.a + math.pi) % (2 * math.pi) - math.pi n.lean.C0 = CFrame.Angles(0, 0, math.clamp(tn * 3, -0.5, 0.5)) end
			if n.v > 0.5 then for i, w in ipairs(n.w) do w.C0 = CFrame.new(n.o[i]) * CFrame.Angles(n.spin, 0, 0) end end
			end
			if n.red then local on = (n.kind == 2 or n.kind == 6) and n.hp > 0 or n.kind == 4 local b = on and math.floor(now * 6) % 2 == 0 n.red.Material, n.blue.Material = (on and b) and Enum.Material.Neon or Enum.Material.SmoothPlastic, (on and not b) and Enum.Material.Neon or Enum.Material.SmoothPlastic end
			if puff and n.hp < 45 then local e = n.root.CFrame * V(0, 1.4, -6) X.puff(e, n.hp == 0 and "1d1c1c" or "5a5856", 1, n.hp == 0 and 3 or 2) if n.hp == 0 then X.puff(e, "ff8a2a", 1, 1.4) end end
		end
	end
end
---------------------------------------------------------------- the forest. Near trees have three tiers, far ones a single one
local cells, live, spare = {}, {}, {}
local GREEN = { "1f3a2c", "27442f", "1b3229", "2d4b33" }
local function needle() local p = table.remove(spare) if p then return p end p = Instance.new("CornerWedgePart") p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.Material = true, false, false, false, Enum.Material.LeafyGrass return p end
local TIERS = { { { 11, 8.6, 25 } }, { { 7.5, 10, 14 }, { 17, 6.2, 15 } }, { { 4.4, 10.8, 7.5 }, { 8.6, 9.2, 7.8 }, { 12.8, 7.4, 7.6 }, { 16.8, 5.6, 7.4 }, { 20.8, 3.5, 7.6 } } } -- height of the middle, width, height
function X.forest()
	local f = W:WaitForChild("Trees", 60)
	if not f then return end
	for _, t in ipairs(f:GetChildren()) do
		local k = t.Size.X / 15 local p = t.Position
		local key = math.floor(p.X / 110) .. "," .. math.floor(p.Z / 110)
		local c = cells[key] if not c then c = { x = (math.floor(p.X / 110) + 0.5) * 110, z = (math.floor(p.Z / 110) + 0.5) * 110, t = {} } cells[key] = c end
		table.insert(c.t, { p - V(0, 6 * k, 0), k, (p.X * 7 + p.Z * 3) % 6.28, math.floor(p.X * 3) % 4 + 1 })
	end
	local near, mid, far = 210, 430, game:GetService("UserInputService").TouchEnabled and 640 or 1300
	pcall(function() if UserSettings():GetService("UserGameSettings").SavedQualityLevel.Value > 0 and UserSettings():GetService("UserGameSettings").SavedQualityLevel.Value < 4 then near, mid, far = 110, 200, 420 end end)
	while true do
		local at, work = camAt(), {}
		for key, c in pairs(cells) do
			local d = math.sqrt((c.x - at.X) ^ 2 + (c.z - at.Z) ^ 2)
			local want = d < near and 3 or d < mid and 2 or d < far and 1 or 0
			if live[key] and live[key].n == want + 1 and d < (want == 2 and near or mid) + 50 and want > 0 then want += 1 end
			if (live[key] and live[key].n or 0) ~= want then table.insert(work, { d, key, c, want }) end
		end
		table.sort(work, function(a, b) return a[1] < b[1] end)
		local n = 0
		for _, w in ipairs(work) do
			local key, c, want = w[2], w[3], w[4]
			local old = live[key]
			if old then for _, p in ipairs(old) do p.Parent = nil table.insert(spare, p) end live[key] = nil end
			if want > 0 then
				local l = { n = want } live[key] = l
				for _, t in ipairs(c.t) do
					local tiers = TIERS[want]
					for i, q in ipairs(tiers) do for s = 0, 3 do
						local p = needle()
						p.Size, p.Color, p.CastShadow = V(q[2] / 2, q[3], q[2] / 2) * t[2], hex(GREEN[(t[4] + i) % 4 + 1]), want == 3
						p.CFrame = CFrame.new(t[1] + V(0, (q[1] + 1.6) * t[2], 0)) * CFrame.Angles(0, t[3] + i * 0.4 + s * math.pi / 2, 0) * CFrame.new(-q[2] / 4 * t[2], 0, q[2] / 4 * t[2])
						p.Parent = folder table.insert(l, p) n += 1
					end end
				end
			end
			if n > 260 then n = 0 task.wait() end
		end
		task.wait(0.5)
	end
end
---------------------------------------------------------------- the sky: a day lasts 20 minutes, with fog in the morning
local air = Light:FindFirstChildOfClass("Atmosphere") or Instance.new("Atmosphere", Light)
local tint = Light:FindFirstChildOfClass("ColorCorrectionEffect") or Instance.new("ColorCorrectionEffect", Light)
local KEYF = { -- hour, density, haze, sky, far, brightness, outside light, clouds
	{ 0, 0.4, 2, "2a3a58", "18233c", 1.9, "64749c", "3a4458" }, { 4.8, 0.42, 2.2, "39486a", "2c3650", 1.8, "6a7aa0", "4a5468" }, { 5.8, 0.46, 2.6, "a8788a", "5c4a68", 1.7, "7e7c96", "a88a98" }, { 6.8, 0.44, 2.8, "e8ae88", "b8766a", 1.8, "98908f", "d8b8a8" }, { 8, 0.42, 2.5, "c8cdd4", "8f9aac", 2, "949ca8", "d0d4dc" },
	{ 10, 0.4, 2.2, "b0bfd0", "7488a4", 2.1, "8f9aaa", "c8d0da" }, { 14, 0.38, 2, "a8bace", "6c83a4", 2.3, "949eae", "ccd4de" }, { 16.6, 0.41, 2.3, "a4b2c8", "70809c", 2, "8c94a6", "bcc2d0" }, { 17.6, 0.43, 2.6, "aab2c2", "6a7490", 1.9, "8a92a4", "c4b4b0" }, { 18.4, 0.44, 2.7, "8790a8", "525c7c", 1.8, "7a849c", "a08c98" },
	{ 19.2, 0.44, 2.5, "5c6a8c", "3a4462", 1.7, "6c7898", "626c84" }, { 20.5, 0.42, 2.2, "34466a", "1f2b48", 1.9, "66769e", "424e66" }, { 24, 0.4, 2, "2a3a58", "18233c", 1.9, "64749c", "3a4458" },
}
local clouds
local rays, bloom = Light:FindFirstChildOfClass("SunRaysEffect"), Light:FindFirstChildOfClass("BloomEffect")
function X.sky()
	local h = D.hour(W:GetServerTimeNow())
	local a, b = KEYF[1], KEYF[2]
	for i = 1, #KEYF - 1 do if h >= KEYF[i][1] and h <= KEYF[i + 1][1] then a, b = KEYF[i], KEYF[i + 1] break end end
	local k = (h - a[1]) / (b[1] - a[1])
	local function mix(i) return a[i] + (b[i] - a[i]) * k end
	Light.ClockTime, Light.Brightness = h, mix(6)
	air.Density, air.Haze, air.Color, air.Decay = mix(2), mix(3), hex(a[4]):Lerp(hex(b[4]), k), hex(a[5]):Lerp(hex(b[5]), k)
	Light.OutdoorAmbient = hex(a[7]):Lerp(hex(b[7]), k) Light.Ambient = Light.OutdoorAmbient:Lerp(Color3.new(), 0.3)
	clouds = clouds or W.Terrain:FindFirstChildOfClass("Clouds") if clouds then clouds.Color = hex(a[8]):Lerp(hex(b[8]), k) end
	local dark = h < 6.6 or h > 18.2
	X.dusk = h < 7.2 or h > 17.8 -- headlights on
	Light.ExposureCompensation = 0.12 + 0.7 * math.clamp(math.max((7 - h) / 1.6, (h - 17.8) / 1.6), 0, 1)
	local sun = math.max(0, 1 - math.abs(h - 6.9) / 1.5, 1 - math.abs(h - 17.6) / 1.4) -- low sun, morning and evening
	if rays then rays.Intensity = 0.05 + sun * 0.2 end if bloom then bloom.Intensity = dark and 0.45 or 0.35 + sun * 0.25 bloom.Threshold = dark and 2.1 or 1.8 end
	tint.Saturation, tint.Contrast, tint.TintColor = -0.08 + sun * 0.1 + (dark and 0.06 or 0), 0.2, hex("f2f6ff"):Lerp(hex("ffe9d6"), sun * 0.6)
	X.dark = dark
end
return X
