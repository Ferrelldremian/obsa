-- Builds everyone out of ordinary parts and moves them: standing, running, aiming, winding up, rolling, getting hit, falling over.
local Models = require(script.Parent:WaitForChild("Models"))
local Hi = require(script.Parent:WaitForChild("Hi"))
local Art = game:GetService("ReplicatedStorage"):FindFirstChild("Art") -- the sculpted models. Without them everything is built from plain shapes
local KEY = {} -- a list of plain shapes -> the sculpted model that stands in for it
local function names(t, n) for k, v in pairs(t) do if type(v) == "table" then local a = if n then n .. "." .. tostring(k) else tostring(k) KEY[v] = a names(v, a) end end end
names(Models)
local M = {}
local S = 3 -- studs in a metre
M.S = S
local A, V = CFrame.Angles, Vector3.new
local hexes = {}
local function hex(c) local h = hexes[c] if not h then h = Color3.fromHex(c) hexes[c] = h end return h end
M.hex = hex
local WHITE = Color3.fromRGB(255, 246, 224)

local function part(class, size, c, parent)
	local p = Instance.new(class)
	p.Size = V(math.max(0.05, size.X), math.max(0.05, size.Y), math.max(0.05, size.Z))
	p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
	p.Material = Enum.Material.SmoothPlastic
	p.Color = hex(c)
	p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery = true, false, false, false
	p.CastShadow = math.max(size.X, size.Y, size.Z) > 0.35 * S
	p.Parent = parent
	return p
end
-- one shape -> one or more parts. put(part, where it sits)
local function shape(q, parent, put)
	local t, w, h, d, c = q[1], q[5] * S, q[6] * S, q[7] * S, q[8]
	local at = CFrame.new(q[2] * S, q[3] * S, q[4] * S) * A(q[9] or 0, q[10] or 0, q[11] or 0)
	if t == "b" then put(part("Part", V(w, h, d), c, parent), at)
	elseif t == "c" then
		local p = part("Part", V(h, w, d), c, parent)
		p.Shape = Enum.PartType.Cylinder
		put(p, at * A(0, 0, math.pi / 2))
	elseif t == "s" or t == "h" then
		local p = part("Part", V(w, h, d), c, parent)
		if w == h and h == d then p.Shape = Enum.PartType.Ball
		else local m = Instance.new("SpecialMesh") m.MeshType = Enum.MeshType.Sphere m.Parent = p end
		put(p, at)
	elseif t == "k" then
		for n = 0, 3 do
			local a, b = w / 2, d / 2
			if n % 2 == 1 then a, b = b, a end
			put(part("CornerWedgePart", V(a, h, b), c, parent), at * A(0, n * math.pi / 2, 0) * CFrame.new(-a / 2, 0, b / 2))
		end
	elseif t == "t" then
		local n, r, thick = 8, 0.4, (0.2 * w + 0.2 * d) / 2
		for s = 0, n - 1 do
			local g = s / n * 2 * math.pi
			local p = part("Part", V(2 * math.pi * r * (w + h) / 2 / n * 1.18, thick, thick), c, parent)
			p.Shape = Enum.PartType.Cylinder
			put(p, at * CFrame.new(math.cos(g) * r * w, math.sin(g) * r * h, 0) * A(0, 0, g + math.pi / 2))
		end
	end
end
M.shape = shape
-- a thing made of joints. Each joint holds parts; set r.j[name] to where the joint is, then M.move(r)
function M.new(parent)
	local m = Instance.new("Model")
	m.Name = "Thing"
	m.Parent = parent
	return { m = m, parts = {}, off = {}, joint = {}, cf = {}, j = {}, col = {}, up = {}, neon = {}, n = 0, shown = true }
end
function M.has(key) return Art ~= nil and Art:FindFirstChild((string.gsub(key, "%.", "_"))) ~= nil end
-- one sculpted mesh, in studs. Returns the part and where its middle sits
function M.mesh(key, parent, size)
	local q = Hi[key]
	local src = Art and Art:FindFirstChild((string.gsub(key, "%.", "_")))
	if not src or not q then return nil end
	local p = src:Clone()
	p.Name = key
	p.Size = if size then size else V(q[4], q[5], q[6]) * S
	p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery = true, false, false, false
	if q[7] then p.Material = Enum.Material.Neon p.Color = hex(q[7]) p.CastShadow = false end
	p.Parent = parent
	return p, CFrame.new(q[1] * S, q[2] * S, q[3] * S) * A(0, math.pi, 0) -- the importer turned them round
end
function M.add(r, name, list, glow, base)
	r.j[name] = r.j[name] or CFrame.new()
	local key = KEY[list]
	if key then
		local p, off = M.mesh(key, r.m)
		if p then
			r.hi = true
			r.n += 1
			r.parts[r.n], r.off[r.n], r.joint[r.n], r.col[r.n], r.neon[r.n] = p, if base then base * off else off, name, p.Color, glow or false
			return
		end
	end
	for _, q in ipairs(list) do
		shape(q, r.m, function(p, off)
			r.n += 1
			if glow then p.Material = Enum.Material.Neon p.CastShadow = false end
			r.parts[r.n], r.off[r.n], r.joint[r.n], r.col[r.n], r.neon[r.n] = p, if base then base * off else off, name, p.Color, glow or false
		end)
	end
end
function M.move(r, at, scale)
	local w = {}
	for k, v in pairs(r.j) do local u = r.up[k] w[k] = if u then at * r.j[u] * v else at * v end
	for i = 1, r.n do r.cf[i] = w[r.joint[i]] * r.off[i] end
	workspace:BulkMoveTo(r.parts, r.cf, Enum.BulkMoveMode.FireCFrameChanged)
end
local AWAY = CFrame.new(0, -5000, 0)
function M.show(r, on)
	if r.shown == on then return end
	r.shown = on
	if not on then for i = 1, r.n do r.cf[i] = AWAY end workspace:BulkMoveTo(r.parts, r.cf, Enum.BulkMoveMode.FireCFrameChanged) end
end
function M.flash(r, on)
	if r.white == on then return end
	r.white = on
	if r.hi then
		if not r.light then if not on then return end local h = Instance.new("Highlight") h.FillColor, h.FillTransparency, h.OutlineTransparency, h.DepthMode = WHITE, 0.25, 1, Enum.HighlightDepthMode.Occluded h.Parent = r.m r.light = h end
		r.light.Enabled = on
		return
	end
	for i, p in ipairs(r.parts) do p.Color = if on then WHITE else r.col[i] end end
function M.kill(r) r.m:Destroy() end
-- a prop that never changes shape
function M.prop(list, parent, k, glow) local r = M.new(parent) M.add(r, "a", list, glow) if k then for i = 1, r.n do local p = r.parts[i] p.Size *= k r.off[i] = CFrame.new(r.off[i].Position * k) * r.off[i].Rotation end end return r end

local DEF = { tin = "TIN", shield = "TIN", brute = "BRUTE", foreman = "BRUTE", vale = "VALE", elite = "ELITE", sniper = "SNIPER", ace = "ACE", deuce = "DEUCE", twin = "TWIN" }
function M.figure(kind, parent)
	local r = M.new(parent)
	r.kind, r.ph, r.fl, r.rec, r.lean, r.op, r.a, r.die = kind, math.random() * 6, 0, 0, 0, 0, { 0, 0, 0, 0 }, 0
	if kind == "raptor" then local Bank = require(script.Parent:WaitForChild("Bank")) if Bank.has() then Bank.onto(M, r, "jet", "top", A(0, math.pi, 0)) return r end end
	if kind == "jet" or kind == "raptor" then M.add(r, "top", Models.JET) M.add(r, "glow", Models.JETGLOW, true) r.up.glow = "top" return r end
	if kind == "heli" then M.add(r, "top", Models.HELI) M.add(r, "rot", Models.ROTOR) r.up.rot = "top" return r end
	if kind == "biker" then M.add(r, "top", Models.BIKE_FOE) M.add(r, "top", Models.RIDER_FOE) return r end
	if kind == "van" then M.add(r, "top", Models.VAN) return r end
	if kind == "drone" then M.add(r, "top", Models.DRONE.body) M.add(r, "eye", Models.DRONE.glow, true) M.add(r, "b1", Models.DRONE.blade) M.add(r, "b2", Models.DRONE.blade) r.up.eye, r.up.b1, r.up.b2 = "top", "top", "top" return r end
	if kind == "walker" then
		local D = Models.WALKER
		M.add(r, "l1", D.leg) M.add(r, "l2", D.leg) M.add(r, "top", D.body) M.add(r, "eye", D.glow, true) M.add(r, "core", D.core, true) M.add(r, "d1", D.doors) M.add(r, "d2", D.doors)
		r.up.eye, r.up.core, r.up.d1, r.up.d2 = "top", "top", "top", "top"
		return r
	end
	local D = Models[DEF[kind]]
	r.D = D
	r.big = kind == "brute" or kind == "foreman"
	r.tin = kind == "tin" or kind == "shield"
	local head = D.sh - D.hip + (if r.big then 0 elseif r.tin then 0.12 else 0.2)
	r.head, r.arm, r.hand = head, D.sh - D.hip - 0.06, if r.tin then 0.38 else 0.58
	M.add(r, "l1", D.leg) M.add(r, "l2", D.leg) M.add(r, "top", D.body) M.add(r, "head", D.head) M.add(r, "a1", D.arm) M.add(r, "a2", D.arm)
	r.up.head, r.up.a1, r.up.a2 = "top", "top", "top"
	if #D.glow > 0 then M.add(r, "eye", D.glow, true) r.up.eye = "head" end
	if kind == "foreman" then M.add(r, "hat", Models.HAT) r.up.hat = "head" end
	if D.gun then M.add(r, "gun", D.gun, false, CFrame.new(0, r.hand * S, 0)) end
	if kind == "twin" then M.add(r, "pack", Models.PACK) r.up.pack = "top" end
	if kind == "shield" then M.add(r, "shield", Models.SHIELD) r.up.shield = "top" end
	return r
end
local sin, cos, abs, min, max, clamp = math.sin, math.cos, math.abs, math.min, math.max, math.clamp
local function to(r, i, v, k) r.a[i] += (v - r.a[i]) * k return r.a[i] end
-- f: the robot from Core, p: you, fx(kind, ...) makes sparks and smoke
function M.pose(r, f, p, dt, T, fx)
	local st, j = f.stun > 0, r.j
	local function k(a) return min(1, dt * a) end
	r.fl, r.rec = max(0, r.fl - dt * 5), max(0, r.rec - dt * 7)
	M.flash(r, f.flash > 0)
	local at = CFrame.new(f.x * S, f.y * S, f.z * S) * A(0, f.yaw + math.pi, 0)
	r.shown = true
	if f.kind == "jet" or f.kind == "raptor" then j.top = A(0, 0, sin(T * 1.4 + f.n) * 0.24) if math.random() < dt * 30 then fx("smoke", f.x, f.y, f.z, "ffffff", 2) end return M.move(r, at) end
	if f.kind == "heli" then
		r.ph += dt * (if st then 9 else 34)
		r.lean += ((if st then 0.3 elseif f.mode == "guns" then 0.22 else 0.08) - r.lean) * k(4)
		r.op += (clamp(-f.vx * 0.04, -0.4, 0.4) + (if st then sin(T * 14) * 0.1 else 0) - r.op) * k(4)
		j.top = A(r.lean, 0, r.op) j.rot = CFrame.new(0, 1.86 * S, 0.5 * S) * A(0, r.ph, 0)
		if f.phase > 0 and math.random() < dt * 14 * f.phase then fx("smoke", f.x, f.y + 1.6, f.z, "3a3550", 2) end
		if f.open > 0 and math.random() < dt * 20 then fx("spark", f.x, f.y + 1, f.z, "5ff0d0", 2) end
		return M.move(r, at)
	end
	if f.kind == "biker" or f.kind == "van" then j.top = CFrame.new(0, abs(sin(T * 17 + f.n)) * 0.03 * S, 0) * A(0, 0, if f.kind == "biker" then clamp(f.vx * 0.07, -0.5, 0.5) else sin(T * 9) * 0.012) if f.kind == "van" and f.hp < f.max * 0.5 and math.random() < dt * 14 then fx("smoke", f.x, 2, f.z + 2, "3a3550", 2) end return M.move(r, at) end
	if f.kind == "drone" then r.ph += dt * 40 j.top = A(if st then T * 7 else 0.12 + r.fl * 0.5, 0, sin(T * 2 + f.n) * 0.1 - f.vx * 0.03) j.b1 = CFrame.new(-0.8 * S, 0.66 * S, 0) * A(0, r.ph, 0) j.b2 = CFrame.new(0.8 * S, 0.66 * S, 0) * A(0, -r.ph, 0) return M.move(r, at) end
	r.ph += f.walk * dt * (if f.kind == "walker" then 0.75 else 1.55)
	local go, run, s = min(1, f.walk / 2.4), min(1, f.walk / 5), sin(r.ph * 1.9)
	local w, bob = s * go * (0.55 + run * 0.45), abs(cos(r.ph * 1.9))
	if f.kind == "walker" then
		local lift = if f.wind > 0 then min(1, (0.7 - f.wind) * 3) else 0
		j.l1 = CFrame.new(-1.5 * S, (3.15 + lift * 1.1 + max(0, s) * go * 0.4) * S, 0) * A(w * 0.5 - lift * 0.5, 0, 0)
		j.l2 = CFrame.new(1.5 * S, (3.15 + max(0, -s) * go * 0.4) * S, 0) * A(-w * 0.5, 0, 0)
		j.top = CFrame.new(0, (3.2 + bob * 0.14 * go - (if st then 0.7 else 0) + lift * 0.3) * S, 0) * A(if st then 0.3 elseif f.mode == "open" then -0.08 else 0, 0, if st then sin(T * 16) * 0.05 else s * 0.04 * go)
		r.op += ((if f.open > 0 or st then 1 else 0) - r.op) * k(7)
		j.d1, j.d2 = CFrame.new((-0.38 - r.op * 0.8) * S, 0.75 * S, 1.44 * S), CFrame.new((0.38 + r.op * 0.8) * S, 0.75 * S, 1.44 * S)
		if f.phase > 0 and math.random() < dt * 10 * f.phase then fx("smoke", f.x, f.y + 5.6, f.z, "3a3550", 2) end
		return M.move(r, at)
	end
	local D = r.D
	local roll = f.kind == "elite" and f.dash > 0
	local charge, wind = not roll and f.dash > 0, f.wind > 0
	r.lean += (run * 0.16 + (if charge then 0.55 else 0) - (if wind then 0.22 else 0) - r.fl * 0.4 + (if st then 0.5 else 0) + (if f.sleepy and not f.alert then 0.12 else 0) - r.lean) * k(12)
	local drop = (if st then 0.16 else 0) + (if roll then 0.35 else 0)
	local fly = (f.kind == "vale" and f.mode == "fly") or f.kind == "twin"
	local rx = if roll then (1 - f.dash / 0.42) * 6.283 elseif fly then min(0.3, math.sqrt(f.vx * f.vx + f.vz * f.vz) * 0.02) + (if f.dash > 0 then 0.9 else 0) else r.lean
	j.top = CFrame.new(0, (D.hip + bob * 0.06 * go - drop + (if f.walk < 0.2 then sin(T * 2.2 + f.n) * 0.012 else 0)) * S, 0) * A(rx, if st then 0 else s * 0.07 * go, if st then sin(T * 15) * 0.1 else s * 0.03 * go)
	local l1, l2 = w + (if charge then 0.3 else 0), -w
	if fly then l1, l2 = 0.35 + sin(T * 5) * 0.1, 0.6 + cos(T * 4) * 0.1 if math.random() < dt * 40 then fx("fire", f.x, f.y + 0.6, f.z, "ffb45c", 1) end elseif roll then l1, l2 = -1.2, -1.4 end
	j.l1, j.l2 = CFrame.new(-D.gap * S, (D.hip - drop) * S, 0) * A(l1, 0, 0), CFrame.new(D.gap * S, (D.hip - drop) * S, 0) * A(l2, 0, 0)
	r.hy = (r.hy or 0) + ((if f.alert or f.sus > 0.25 then 0 else sin(T * 0.8 + f.n) * 0.7) - (r.hy or 0)) * k(6)
	j.head = CFrame.new(0, r.head * S, 0) * A(if st then 0.5 elseif f.sleepy and not f.alert then 0.45 else -r.fl * 0.5, r.hy, 0)
	local dx, dz = p.x - f.x, p.z - f.z
	local py, aim = clamp((p.y + 1 - f.y - 1.3) / max(2, math.sqrt(dx * dx + dz * dz)), -0.8, 0.8), f.alert and not st
	local a, az, b, bz = -0.35 + w * 0.5, 0, -w, 0
	local q = k(14)
	if r.big then local v = if wind then (if f.mode == "charge" then 0.9 else -2.7) elseif charge then -1.1 else -0.25 a, b = v + s * 0.5 * go, v - s * 0.5 * go
	elseif f.kind == "deuce" then
		if wind then a, b = (if f.mode == "stomp" then -2.6 else 0.9), (if f.mode == "stomp" then -2.6 else -0.9) elseif charge then a, b = -1.6, 0.7 else a, b = -0.9 + s * 0.6 * go, -0.9 - s * 0.6 * go end
	elseif f.kind == "ace" then if st or f.mode == "tired" then a, b = -0.2, -0.2 else a, b, bz = (if r.rec > 0 then -2.2 + r.rec * 1.6 else -1.1), -0.5 - s * 0.5 * go, 0.3 end
	elseif st then a, az, b, bz = -0.3 + sin(T * 13) * 0.3, -0.5, -0.3 - sin(T * 13) * 0.3, 0.5
	elseif roll then a, b = -1.8, -1.8
	elseif aim then a, b, bz, q = -1.5 - py - rx + r.rec * 0.35, -1.2 - py - rx + r.rec * 0.2, -0.55, k(30) end
	j.a1 = CFrame.new(-D.reach * S, r.arm * S, 0) * A(to(r, 1, a, q), 0, to(r, 2, az, q))
	j.a2 = CFrame.new(D.reach * S, r.arm * S, 0) * A(to(r, 3, b, q), 0, to(r, 4, bz, q))
	if D.gun then r.ga = (r.ga or 0.35) + ((if aim and not roll then 1.5 else 0.35) - (r.ga or 0.35)) * k(12) j.gun = j.top * j.a1 * CFrame.new(0, -r.hand * S, 0) * A(r.ga, 0, 0) end
	if r.up.shield then j.shield = CFrame.new(-0.05 * S, (if f.shield then 0.35 else -400) * S, 0.62 * S) * A(r.fl * 0.3, 0, 0) end
	if st and math.random() < dt * 14 then fx("spark", f.x, f.y + f.h, f.z, "ffe45c", 1) end
	if f.boss and f.open > 0 and math.random() < dt * 14 then fx("spark", f.x, f.y + f.h * 0.6, f.z, "5ff0d0", 1) end
	M.move(r, at)
end
-- falling over, then coming apart. Returns true once it's in pieces
function M.topple(r, f, dt, T, fx)
	r.die -= dt
	local all = if r.boss then 1.5 elseif r.bigdie then 0.5 else 0.62
	local u, j = clamp(1 - r.die / all, 0, 1), r.j
	local at = CFrame.new(f.x * S, f.y * S, f.z * S) * A(0, f.yaw + math.pi, 0)
	if r.boss then
		if j.top then j.top *= A(dt * 0.2, 0, sin(T * 30) * 0.02) end
		if math.random() < dt * 16 then fx("boom", f.x + (math.random() - 0.5) * f.r * 2.4, f.y + math.random() * f.h, f.z + (math.random() - 0.5) * f.r * 2.4, "ffb45c", 1.6) end
	elseif not r.bigdie then local a = if u < 0.75 then (u / 0.75) ^ 2 * 1.5 else 1.5 - sin((u - 0.75) * 12.6) * 0.12 at *= A(if r.back then a else -a, 0, 0) end
	M.flash(r, false)
	M.move(r, at)
	if r.die > 0 then return false end
	fx("boom", f.x, f.y + f.h * 0.4, f.z, "ff9d5c", if r.boss then 4 else 1.2)
	for i, p in ipairs(r.parts) do
		if r.hi or i % (if r.boss then 1 else 2) == 0 then
			p.Anchored, p.CanCollide = false, true
			p.CollisionGroup = "Bits"
			p.AssemblyLinearVelocity = V((math.random() - 0.5) * 34, 16 + math.random() * 26, (math.random() - 0.5) * 34) * (if r.boss then 1.8 else 1)
			p.AssemblyAngularVelocity = V(math.random() * 20 - 10, math.random() * 20 - 10, math.random() * 20 - 10)
		else p.Transparency = 1 end
	end
	local m = r.m
	task.delay(if r.boss then 5 else 2.6, function() m:Destroy() end)
	return true
end
return M
