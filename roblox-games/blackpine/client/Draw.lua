-- Everything the screen draws by itself: people, traffic and police cars, the forest, shots, smoke and the sky
local Players, RS, TS, Light, Sounds = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("TweenService"), game:GetService("Lighting"), game:GetService("SoundService")
local Shared = RS:WaitForChild("Shared")
local D, M, C = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make")), require(Shared:WaitForChild("Cars"))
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
function X.flash(at) fx({ Shape = Enum.PartType.Ball, Color = hex("ffd27a"), Size = V(1.1, 1.1, 1.1), Position = at }, 0.05) end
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
---------------------------------------------------------------- people. One still root; arms and legs are welded to it and turn
local function human(o)
	local m, root = Instance.new("Model"), nil
	root = M.part(m, CFrame.new(0, -500, 0), V(1, 1, 1), "000000", "s", nil, false) root.Transparency = 1 m.PrimaryPart = root
	local h = { m = m, root = root, k = o.big or 1 }
	local k = h.k
	local function add(x, y, z, w, hh, d, c, mat, kind) local p = M.part(m, root.CFrame, V(w, hh, d) * k, c, mat or "s", kind, false) p.Anchored, p.Massless = false, true local q = Instance.new("Weld") q.Part0, q.Part1, q.C0 = root, p, CFrame.new(x * k, y * k, z * k) if kind == "Post" then q.C0 *= CFrame.Angles(0, 0, math.pi / 2) end q.Parent = p return q, p end
	add(0, 3, 0, 1.9, 1.9, 1, o.c, "f") add(0, 1.98, 0, 1.8, 0.35, 1.02, "1b1a18", "f") add(0, 4.1, 0, 0.6, 0.4, 0.6, o.skin)
	add(0, 4.72, 0, 1.1, 1.15, 1.1, o.skin) add(0, 4.78, -0.56, 0.7, 0.16, 0.04, "1d1a18")
	if o.hat then add(0, 5.22, 0, 1.25, 0.42, 1.25, o.hat, "f") add(0, 5.05, -0.5, 1.3, 0.12, o.brim or 1.3, o.hat, "f") else add(0, 5.28, 0.05, 1.18, 0.4, 1.18, o.hair or "2a1d14", "f") add(0, 4.95, 0.45, 1.16, 0.6, 0.3, o.hair or "2a1d14", "f") end
	if o.long then add(0, 4.35, 0.5, 1.2, 1.5, 0.34, o.hair or "2a1d14", "f") end if o.skirt then add(0, 1.45, 0, 2, 1.1, 1.25, o.skirt, "f") end if o.pack then add(0, 3.1, 0.75, 1.3, 1.5, 0.6, o.pack, "f") end
	if o.vest then add(0, 3.15, 0, 2.02, 1.4, 1.2, o.vest, "f") add(-0.5, 2.7, -0.68, 0.6, 0.6, 0.2, o.vest, "f") add(0.4, 2.7, -0.68, 0.7, 0.6, 0.2, o.vest, "f") end
	h.l1, h.l2 = add(-0.48, 0.95, 0, 0.88, 1.9, 0.95, o.c2, "f"), add(0.48, 0.95, 0, 0.88, 1.9, 0.95, o.c2, "f")
	h.a1, h.a2 = add(-1.35, 3.05, 0, 0.78, 1.85, 0.82, o.arm or o.c, "f"), add(1.35, 3.05, 0, 0.78, 1.85, 0.82, o.arm or o.c, "f")
	if o.gun then h.g = add(0.5, 3.4, -1.9, 0.28, 0.45, o.gun, "17181a", "m") h.gl = o.gun end
	m.Parent = folder
	return h
end
X.human = human
local function pose(h, at, a, walk, aim, t)
	local k = h.k
	h.root.CFrame = CFrame.new(at) * CFrame.Angles(0, a, 0)
	local s = walk and math.sin(t * 10) * 0.75 or 0
	h.l1.C0 = CFrame.new(-0.48 * k, 1.9 * k, 0) * CFrame.Angles(s, 0, 0) * CFrame.new(0, -0.95 * k, 0)
	h.l2.C0 = CFrame.new(0.48 * k, 1.9 * k, 0) * CFrame.Angles(-s, 0, 0) * CFrame.new(0, -0.95 * k, 0)
	if aim then
		local kick = h.kick and math.max(0, h.kick - clock()) * 3 or 0
		h.a2.C0 = CFrame.new(1.2 * k, 3.75 * k, -0.1) * CFrame.Angles(1.5 + kick * 0.3, 0, -0.35) * CFrame.new(0, -0.85 * k, 0)
		h.a1.C0 = CFrame.new(-1.15 * k, 3.75 * k, -0.1) * CFrame.Angles(1.45 + kick * 0.3, 0, 0.75) * CFrame.new(0, -0.9 * k, 0)
		if h.g then h.g.C0 = CFrame.new(0.45 * k, 3.85 * k, (-1.5 - h.gl / 2 + kick * 0.6) * k) end
	else
		h.a1.C0 = CFrame.new(-1.35 * k, 3.85 * k, 0) * CFrame.Angles(-s * 0.8, 0, 0) * CFrame.new(0, -0.85 * k, 0)
		h.a2.C0 = CFrame.new(1.35 * k, 3.85 * k, 0) * CFrame.Angles(s * 0.8, 0, 0) * CFrame.new(0, -0.85 * k, 0)
	end
end
local GUNLEN = { thug = 1.3, gunner = 2.1, heavy = 3.2, spotter = 4.4, cop = 1.3, swat = 2.9, boss = 3, ray = 3.2, guard = 2.1, biker = 3.2, marlow = 3.2, voss = 3.8, mark = 2.1 }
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
			else f.h = human({ c = t.c, c2 = t.c2, skin = t.skin, hat = t.hat, vest = t.vest, big = t.big, gun = GUNLEN[k], brim = (k == "cop" or k == "boss") and 1.9 or nil }) end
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
	local cam = camAt()
	local k = math.min(1, dt * 11)
	for _, f in pairs(X.foes) do
		if f.h then
			f.at = (f.to - f.at).Magnitude > 30 and f.to or f.at:Lerp(f.to, k)
			f.a = turnTo(f.a, f.ta, k)
			if (f.at - cam).Magnitude < 700 then pose(f.h, f.at, f.a, f.go, true, now + f.ph) end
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
local GREEN = { "2c4a2c", "35542f", "27432b", "3b5a36" }
local function needle() local p = table.remove(spare) if p then return p end p = Instance.new("CornerWedgePart") p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.Material = true, false, false, false, Enum.Material.LeafyGrass return p end
function X.forest()
	local f = W:WaitForChild("Trees", 60)
	if not f then return end
	for _, t in ipairs(f:GetChildren()) do
		local k = t.Size.X / 15 local p = t.Position
		local key = math.floor(p.X / 110) .. "," .. math.floor(p.Z / 110)
		local c = cells[key] if not c then c = { x = (math.floor(p.X / 110) + 0.5) * 110, z = (math.floor(p.Z / 110) + 0.5) * 110, t = {} } cells[key] = c end
		table.insert(c.t, { p - V(0, 6 * k, 0), k, (p.X * 7 + p.Z * 3) % 6.28, math.floor(p.X * 3) % 4 + 1 })
	end
	local near, far = 230, game:GetService("UserInputService").TouchEnabled and 640 or 1300
	pcall(function() if UserSettings():GetService("UserGameSettings").SavedQualityLevel.Value > 0 and UserSettings():GetService("UserGameSettings").SavedQualityLevel.Value < 4 then near, far = 130, 420 end end)
	while true do
		local at, work = camAt(), {}
		for key, c in pairs(cells) do
			local d = math.sqrt((c.x - at.X) ^ 2 + (c.z - at.Z) ^ 2)
			local want = d < near and 2 or d < far and 1 or 0
			if want == 1 and live[key] and live[key].n == 2 and d < near + 60 then want = 2 end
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
					local tiers = want == 2 and { { 5.5, 9.5, 11 }, { 11, 7.6, 10 }, { 16.5, 5.2, 9.5 } } or { { 10.5, 8.4, 22 } }
					for i, q in ipairs(tiers) do for s = 0, 3 do
						local p = needle()
						p.Size, p.Color, p.CastShadow = V(q[2] / 2, q[3], q[2] / 2) * t[2], hex(GREEN[(t[4] + i) % 4 + 1]), want == 2
						p.CFrame = CFrame.new(t[1] + V(0, q[1] * t[2] + (want == 2 and 0 or 4) * t[2], 0)) * CFrame.Angles(0, t[3] + i * 0.4 + s * math.pi / 2, 0) * CFrame.new(-q[2] / 4 * t[2], 0, q[2] / 4 * t[2])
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
local KEYF = { -- hour, density, haze, sky, far, brightness, outside light
	{ 0, 0.36, 1.6, "2c3a56", "18223a", 2.1, "6c7a9e" }, { 4.8, 0.38, 1.9, "3a4664", "2e3650", 2.0, "707da0" }, { 5.8, 0.44, 2.4, "b0707a", "6a4a64", 1.8, "857e94" }, { 6.6, 0.42, 2.8, "ffb07a", "d8785a", 1.9, "a08c8c" }, { 7.8, 0.38, 2.2, "ffdcae", "c8a078", 2.5, "a89e98" }, { 9.4, 0.34, 1.7, "c4d2de", "8ba0b8", 2.6, "9aa4b0" }, { 13, 0.29, 1.2, "c2d6ea", "7f9ac0", 2.9, "a4aebb" }, { 16.6, 0.31, 1.5, "ecd4a8", "b88e68", 2.7, "a49c94" }, { 18, 0.36, 2.3, "ff9a5a", "b85a4a", 1.9, "8a7274" }, { 18.9, 0.37, 2.1, "a8607a", "54345a", 1.9, "7c7494" }, { 19.8, 0.36, 1.8, "4a4a66", "2a2a44", 2, "707a9e" }, { 24, 0.36, 1.6, "2c3a56", "18223a", 2.1, "6c7a9e" },
}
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
	local dark = h < 6.6 or h > 18.2
	X.dusk = h < 7.2 or h > 17.8 -- headlights on
	Light.ExposureCompensation = 0.05 + 0.75 * math.clamp(math.max((7 - h) / 1.6, (h - 17.8) / 1.6), 0, 1)
	local sun = math.max(0, 1 - math.abs(h - 6.9) / 1.5, 1 - math.abs(h - 17.6) / 1.4) -- low sun, morning and evening
	if rays then rays.Intensity = 0.05 + sun * 0.2 end if bloom then bloom.Intensity = dark and 0.75 or 0.35 + sun * 0.25 bloom.Threshold = dark and 1.1 or 1.6 end
	tint.Saturation, tint.Contrast, tint.TintColor = -0.04 + sun * 0.14 + (dark and 0.08 or 0), 0.12, Color3.new(1, 1, 1):Lerp(hex("ffe6cc"), sun * 0.7)
	X.dark = dark
end
return X
