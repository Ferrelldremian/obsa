-- Seeing with your own eyes: inside the car with your hands on the wheel, out of the window behind a red dot, and how everybody holds a gun
local RS, W, Players = game:GetService("ReplicatedStorage"), workspace, game:GetService("Players")
local Shared = RS:WaitForChild("Shared")
local D, M, C, X, Guns = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make")), require(Shared:WaitForChild("Cars")), require(Shared:WaitForChild("Draw")), require(Shared:WaitForChild("Guns"))
local V, clock, hex, sin = Vector3.new, os.clock, M.hex, math.sin
local A = CFrame.Angles
local E = { lean = 0, rec = 0, lag = { 0, 0 }, on = false }
local box = Instance.new("Folder") box.Name = "Eyes" box.Parent = X.folder
local function piece(size, c, mat, kind) local p = M.part(box, CFrame.new(0, -600, 0), size, c, mat or "s", kind, false) p.CastShadow = false return p end
local AWAY = CFrame.new(0, -600, 0)
---------------------------------------------------------------- arms: sleeve, sleeve, glove
local function limb(w) return { piece(V(w, 1, w), "4a5546", "f"), piece(V(w * 0.86, 1, w * 0.86), "4a5546", "f"), piece(V(w * 0.82, 0.34, w * 0.9), "54402f", "f"), w = w } end
local function bar(p, a, b, w) -- a block from a to b
	local d = b - a local l = d.Magnitude if l < 0.02 then return end
	p.Size = V(w, l, w) p.CFrame = CFrame.lookAt((a + b) / 2, b) * A(math.pi / 2, 0, 0)
end
local function armTo(q, s, t, pole, len) -- shoulder, hand, which way the elbow goes
	local d = t - s local l = math.clamp(d.Magnitude, 0.3, len * 2 - 0.02) local u = d.Unit
	local y = math.sqrt(math.max(0, len * len - l * l / 4))
	local p = pole - u * u:Dot(pole) p = p.Magnitude > 0.02 and p.Unit or V(0, -1, 0)
	local e = s + u * (l / 2) + p * y local h = s + u * l
	bar(q[1], s, e, q.w) bar(q[2], e, h, q.w * 0.86)
	q[3].CFrame = CFrame.lookAt(h, h + (h - e).Unit) * A(math.pi / 2, 0, 0)
end
local function hide(q) if q.gone then return end q.gone = true for i = 1, 3 do q[i].CFrame = AWAY end end
local R, L = limb(0.34), limb(0.34)
---------------------------------------------------------------- the gun in your hands, with a red dot on top
local SIGHT = { pistol = 1.16, wasp = 1.2, revolver = 1.2, gold = 1.24, rocket = 1.85, thumper = 1.6, lmg = 1.5, sniper = 1.6, dmr = 1.5 }
local K = 0.6
local gun -- { base, id, len, y }
local dotP = piece(V(0.03, 0.03, 0.03), "ff2a1e", "n", "Ball") dotP.CFrame = AWAY
local function take(i)
	if gun and gun.i == i then return gun end
	if gun then gun.m:Destroy() gun = nil end
	local g = D.GUNS[i] if not g then return end
	local m = Instance.new("Model") m.Parent = box
	local base = M.part(m, AWAY, V(0.3, 0.9, 0.4) * K, "17181a", "s", nil, false)
	Guns.dress(M, base, g.id, g.len, m, K)
	local y = SIGHT[g.id] or 1.42
	if not g.melee and not g.scope then
		local z = g.len > 1.9 and -g.len * 0.14 or -g.len * 0.25
		for _, q in ipairs({ { 0, y - 0.29, z, 0.2, 0.12, 0.4 }, { -0.25, y, z, 0.035, 0.5, 0.2 }, { 0.25, y, z, 0.035, 0.5, 0.2 }, { 0, y + 0.25, z, 0.53, 0.035, 0.2 }, { 0, y - 0.24, z, 0.53, 0.035, 0.2 }, { 0, y, z + 0.02, 0.47, 0.48, 0.02, "9fd0e8", "g" } }) do
			local p = M.part(m, AWAY, V(q[4], q[5], q[6]) * K, q[7] or "101113", q[8] or "s", nil, false) p.Anchored, p.Massless = false, true if q[8] then p.Transparency = 0.86 p.Reflectance = 0 end
			local w = Instance.new("Weld") w.Part0, w.Part1, w.C0 = base, p, CFrame.new(q[1] * K, q[2] * K, q[3] * K) w.Parent = p
		end
	end
	for _, p in ipairs(m:GetChildren()) do p.CastShadow = false end
	gun = { m = m, base = base, i = i, len = g.len, y = y * K, g = g, long = g.len > 1.9 and not g.melee }
	return gun
end
-- the fire at the end of the barrel moves with the gun, so it is drawn here and not in the world
local fire = { piece(V(0.34, 0.34, 0.34), "fff3cc", "n", "Ball"), piece(V(0.13, 0.13, 1.5), "ffd070", "n"), piece(V(0.11, 0.8, 0.16), "ff9a34", "n"), piece(V(0.8, 0.11, 0.16), "ff8a2a", "n") }
local fireL = Instance.new("PointLight") fireL.Color, fireL.Range, fireL.Brightness, fireL.Enabled = hex("ff9c3c"), 22, 5, false fireL.Parent = fire[1]
for _, p in ipairs(fire) do p.CFrame = AWAY end
function E.shot() E.rec = 1 if E.on then E.fire = clock() + 0.045 end end
local function burn(cf) fireL.Enabled = cf ~= nil for i, p in ipairs(fire) do p.CFrame = cf and cf * CFrame.new(0, 0, i == 2 and -0.7 or -0.1) * A(0, 0, i > 2 and E.turn or 0) or AWAY end end
function E.muzzle() return E.on and gun and E.gunAt and (E.gunAt * CFrame.new(0, 0.62 * K, -gun.len * K)).Position or nil end
function E.brass(vel, big) -- the empty shell jumps out to the right
	if not (E.on and E.gunAt) then return end
	local a = E.gunAt
	X.shell(a * CFrame.new(0.12, 0.6 * K, -0.1), a.RightVector * (7 + math.random() * 4) + a.UpVector * (7 + math.random() * 4) - a.LookVector * 2 + (vel or V(0, 0, 0)), big)
end
local function hands(view, now, dt, aim, v, S)
	local q = take(S.gun)
	if not q then hide(R) hide(L) dotP.CFrame = AWAY E.gunAt = nil return end
	R.gone, L.gone = nil, nil
	E.ads = (E.ads or 0) + ((aim and not q.g.melee and 1 or 0) - (E.ads or 0)) * math.min(1, dt * 13)
	local k = E.ads
	local step = math.min(1, v / 14) * (1 - k * 0.8)
	local b = now * (v > 17 and 11 or 8.5)
	local load = S.loading > 0 and math.clamp(1 - math.abs((S.loading - now) / q.g.reload - 0.5) * 2, 0, 1) ^ 0.5 or 0
	local hip, up = CFrame.new(0.58, q.long and -0.98 or -0.92, q.long and -1.15 or -1.5) * A(0.02, 0.05, 0), CFrame.new(0, -q.y, q.long and -1.12 or -1.55)
	local cf = hip:Lerp(up, k)
	cf = CFrame.new(E.lag[1] * (1 - k * 0.7) + sin(b) * 0.035 * step, E.lag[2] * (1 - k * 0.7) - math.abs(math.cos(b)) * 0.045 * step + sin(now * 1.6) * 0.008 - load * 0.22, E.rec * (q.long and 0.13 or 0.1)) * cf
		* A(E.rec * (q.long and 0.03 or 0.12) * (1 - k * 0.5) + load * 0.5, E.lag[1] * 0.25 + load * 0.35, load * 0.5)
	if q.g.melee then local s = S.swing and math.clamp((now - S.swing) / 0.32, 0, 1) or 1 cf = CFrame.new(0.7, -0.9, -1.3) * A(1.1 - sin(s * math.pi) * 1.9, 0.3 + sin(s * math.pi) * 0.9, 0) end
	local at = view * cf
	q.base.CFrame, E.gunAt = at, at
	if E.fire and now < E.fire then E.turn = E.turn or math.random() * 3 burn(at * CFrame.new(0, 0.62 * K, -q.len * K)) elseif E.fire then E.fire, E.turn = nil, nil burn(nil) end
	local grip = at * V(0, -0.06, 0.04)
	armTo(R, view * V(1, -1.75, 0.45), grip, view:VectorToWorldSpace(V(0.8, -1, 0)), 1.2)
	local f = q.long and at * V(0, 0.2, -math.min(q.len * 0.5, 1.9) * K) or at * V(-0.1, -0.1, 0.02)
	if load > 0 then f = f:Lerp(at * V(-0.05, -0.55 - load * 0.3, -0.5), load) end
	armTo(L, view * V(-0.95, -1.75, 0.15), f, view:VectorToWorldSpace(V(-0.7, -1, 0)), 1.25)
	dotP.CFrame = k > 0.75 and not q.g.melee and not q.g.scope and view * CFrame.new(0, 0, -5) or AWAY
end
---------------------------------------------------------------- the inside of a car
local cab -- { model, parts = { part, place }, glass, wheel }
local function strip() if not cab then return end for _, q in ipairs(cab.parts) do q[1]:Destroy() end for _, p in ipairs(cab.ring or {}) do p[1]:Destroy() end for _, p in ipairs(cab.glass) do p.LocalTransparencyModifier = 0 end cab = nil hide(R) hide(L) end
local function cabin(car)
	if cab and cab.model == car.model then return cab end
	strip()
	local key = car.key local look = C.LOOK[C.LIST[key].look]
	local seat = car.root.CFrame:PointToObjectSpace(car.seat.Position)
	local o = { model = car.model, parts = {}, glass = {}, seat = seat, look = look, W = look.W }
	local function add(x, y, z, w, h, d, c, mat, rx, ry, rz, kind) table.insert(o.parts, { piece(V(w, h, d), c, mat, kind), CFrame.new(x, y, z) * A(0, ry or 0, 0) * A(rx or 0, 0, rz or 0) }) end
	for _, p in ipairs(car.model:GetChildren()) do if p:IsA("BasePart") and p.Material == Enum.Material.Glass then table.insert(o.glass, p) end end
	o.bike = look.own == "bike" or look.own == "quad"
	o.shut = not look.own and not look.open -- a normal car with a roof
	if not look.own then
		local up = look.up or 0 local hy = 0.8 + up
		local z0 = -look.L / 2 + 0.5 + look.hood local z1 = z0 + look.wl local w = look.W - 0.8
		local top = hy + look.ch - 0.12
		add(0, hy + 0.18, z1 - look.wl * 0.35, w, 0.5, look.wl * 0.9, "2a2c31") add(0, hy + 0.44, z1 - look.wl * 0.42, w * 0.98, 0.08, look.wl * 0.62, "34373d", "f") add(0, hy - 0.05, z1 + 0.16, w, 0.55, 0.16, "212327")
		add(seat.X, hy + 0.5, z1 - 0.06, 1.5, 0.34, 0.5, "121315") add(seat.X - 0.34, hy + 0.5, z1 + 0.2, 0.44, 0.24, 0.03, "ff9a3a", "n") add(seat.X + 0.34, hy + 0.5, z1 + 0.2, 0.44, 0.24, 0.03, "cfe8ff", "n") add(0, hy + 0.16, z1 + 0.25, 0.9, 0.4, 0.06, "3a6a8a", "n")
		for _, x in ipairs({ -0.38, 0.38 }) do add(x * w, hy + 0.14, z1 + 0.25, 0.8, 0.22, 0.05, "0c0d0e") end
		add(0, hy - 0.5, seat.Z - 0.6, 0.9, 0.5, 2.6, "1b1c1f") add(0.1, hy - 0.05, seat.Z - 1.1, 0.14, 0.6, 0.14, "8d9299", "m") add(0.1, hy + 0.28, seat.Z - 1.1, 0.26, 0.26, 0.26, "101113", "s", 0, 0, 0, "Ball")
		for s = -1, 1, 2 do
			add(s * (w / 2 - 0.02), hy + 0.02, seat.Z + 0.2, 0.3, 0.5, 5, "33363c") add(s * (w / 2 - 0.2), hy - 0.35, seat.Z - 0.2, 0.2, 0.4, 2.2, "3a2c22", "f")
			if o.shut then local a, b = V(s * (w / 2 - 0.05), hy + 0.1, z0 + 0.25), V(s * (w / 2 - 0.25), top, z1 + 0.05) local c = CFrame.lookAt((a + b) / 2, b) table.insert(o.parts, { piece(V(0.2, 0.26, (b - a).Magnitude), "16171a"), c }) end
		end
		if o.shut then
			add(0, top + 0.02, z1 + 0.1, w - 0.3, 0.16, 0.34, "16171a") add(0, top - 0.3, z1 + 0.22, 1.35, 0.36, 0.1, "17181b") add(0, top - 0.3, z1 + 0.275, 1.22, 0.26, 0.02, "7f90a8", "m")
			for s = -1, 1, 2 do add(s * 1.65, top - 0.06, z1 + 0.55, 1.5, 0.06, 0.8, "24262a", "f", -0.1) end
		end
		add(-seat.X, hy - 0.2, seat.Z + 0.9, 1.9, 2.4, 0.6, "3a302b", "f", 0.12) add(-seat.X, hy - 1, seat.Z - 0.2, 1.9, 0.5, 2, "3a302b", "f")
	end
	if not o.bike and not (look.own == "heli") then -- the steering wheel: twelve short pieces in a ring
		o.hub = car.drive and CFrame.new(seat.X, seat.Y + 1.58, seat.Z - 1.62) * A(-0.42, 0, 0) or CFrame.new(-math.abs(seat.X), seat.Y + 1.58, seat.Z - 1.62) * A(-0.42, 0, 0) o.ring = {}
		for i = 0, 11 do local a = i / 12 * 2 * math.pi table.insert(o.ring, { piece(V(0.13, 0.4, 0.13), "141517", "f"), CFrame.new(math.cos(a) * 0.72, sin(a) * 0.72, 0) * A(0, 0, a) }) end
		for _, q in ipairs({ { 0.36, 0, 0.62, 0.12 }, { -0.36, 0, 0.62, 0.12 }, { 0, -0.34, 0.12, 0.6 } }) do table.insert(o.ring, { piece(V(q[3], q[4], 0.08), "2a2c30", "m"), CFrame.new(q[1], q[2], -0.03) }) end
		table.insert(o.ring, { piece(V(0.42, 0.34, 0.14), "1b1c1f"), CFrame.new(0, 0, 0.02) })
	end
	cab = o
	return o
end
---------------------------------------------------------------- your own body is not drawn while you look out of it
local function unseen(c, v) for _, p in ipairs(c:GetDescendants()) do if p:IsA("BasePart") then p.LocalTransparencyModifier = v end end end
function E.leave(c) if E.on then E.on = false strip() hide(R) hide(L) if gun then gun.base.CFrame = AWAY end dotP.CFrame = AWAY burn(nil) E.fire = nil E.gunAt = nil E.lean = 0 unseen(c, 0) end end
---------------------------------------------------------------- one frame. Gives back where the eyes are and how wide they look
function E.step(dt, now, r, h, c, car, S, aiming, up)
	E.on = true unseen(c, 1)
	E.rec *= math.max(0, 1 - dt * 11)
	local dy, dp = (S.yaw - (E.y0 or S.yaw) + math.pi) % (2 * math.pi) - math.pi, S.pitch - (E.p0 or S.pitch) E.y0, E.p0 = S.yaw, S.pitch
	local f = math.min(1, dt * 9)
	E.lag[1] += (math.clamp(dy * 1.6, -0.16, 0.16) - E.lag[1]) * f E.lag[2] += (math.clamp(-dp * 1.4, -0.12, 0.12) - E.lag[2]) * f
	local turn = A(0, S.yaw, 0) * A(math.clamp(S.pitch + S.kick, -1.3, 1.25), 0, 0)
	if not car then
		strip()
		local v = V(r.AssemblyLinearVelocity.X, 0, r.AssemblyLinearVelocity.Z).Magnitude
		local b = now * (v > 17 and 11 or 8.5) local w = math.min(1, v / 14) * (aiming and 0.3 or 1)
		local view = CFrame.new(r.Position + V(0, 1.75 - math.abs(math.cos(b)) * 0.1 * w, 0)) * turn * CFrame.new(sin(b) * 0.05 * w, 0, 0)
		hands(view, now, dt, aiming, v, S)
		return view
	end
	local o = cabin(car)
	local cf, k, s = car.root.CFrame, o.look, o.seat
	local out = up and S.gun > 0 and not o.bike
	E.lean += ((out and 1 or 0) - E.lean) * math.min(1, dt * 7)
	local L_ = cf.LookVector local cy = math.atan2(-L_.X, -L_.Z)
	local rel = (S.yaw - cy + math.pi) % (2 * math.pi) - math.pi
	local side = s.X > 0.2 and 1 or -1
	local eye = V(s.X, s.Y + 2.66, s.Z - (o.bike and 0.9 or 0.35))
	local e = E.lean e = e * e * (3 - 2 * e)
	if e > 0.001 then
		local own = rel * -side local over = math.clamp((-own - 0.12) / 0.5, 0, 1) if own < -2.5 then over = math.clamp((own + math.pi) / 0.6, 0, 1) end over = over * over * (3 - 2 * over)
		local top = k.own and s.Y + 4.6 or 0.8 + (k.up or 0) + k.ch + 1.15
		local a, b = V(side * (k.W / 2 + 0.85), eye.Y + 0.5, s.Z - 0.5), V(side * (k.W / 2 - 0.9), top, s.Z - 0.2)
		local to = eye:Lerp(a:Lerp(b, over), e) local p0 = cf * eye local way = cf * to - p0
		local wall = way.Magnitude > 0.1 and W:Raycast(p0, way * 1.25, X.solid) -- never with your head in a wall
		eye = wall and eye:Lerp(to, math.clamp((wall.Distance - 0.4) / way.Magnitude, 0, 1)) or to
	end
	-- the head leans with the car, and a little against the bend
	local v = car.root.AssemblyLinearVelocity
	local acc = (v - (E.v0 or v)) / math.max(dt, 1 / 120) E.v0 = v E.acc = (E.acc or V(0, 0, 0)):Lerp(acc.Magnitude < 260 and acc or V(0, 0, 0), math.min(1, dt * 5))
	local push = cf:VectorToObjectSpace(E.acc)
	eye += V(math.clamp(-push.X * 0.0022, -0.16, 0.16), math.clamp(-push.Y * 0.0008, -0.06, 0.06), math.clamp(-push.Z * 0.002, -0.14, 0.14))
	local tilt, roll = math.asin(math.clamp(L_.Y, -1, 1)), math.asin(math.clamp(cf.RightVector.Y, -1, 1))
	local view = CFrame.new(cf * eye) * A(0, S.yaw, 0) * A(math.clamp(S.pitch + S.kick + (tilt * math.cos(rel) + roll * sin(rel) * -1) * 0.9, -1.35, 1.3), 0, (roll * math.cos(rel) + tilt * sin(rel)) * 0.8)
	for _, p in ipairs(o.glass) do p.LocalTransparencyModifier = 1 end
	for _, q in ipairs(o.parts) do q[1].CFrame = cf * q[2] end
	local steer = car.drive and car.sim.steer or 0 E.st = (E.st or 0) + (steer - (E.st or 0)) * math.min(1, dt * 10)
	local hub = o.hub and cf * o.hub * A(0, 0, -E.st * 2.6)
	if hub then for _, q in ipairs(o.ring) do q[1].CFrame = hub * q[2] end end
	if E.lean > 0.35 then hands(view, now, dt, aiming, 0, S) return view end
	if gun then gun.base.CFrame = AWAY end dotP.CFrame = AWAY E.gunAt = nil
	local a, b
	if o.bike then a, b = cf * V(s.X - 0.95, 1.62 + (k.dirt and 0.4 or 0) + (k.own == "quad" and 0.4 or 0), -1.8), cf * V(s.X + 0.95, 1.62 + (k.dirt and 0.4 or 0) + (k.own == "quad" and 0.4 or 0), -1.8)
	elseif hub and car.drive then a, b = hub * V(-0.66, 0.3, 0.06), hub * V(0.66, 0.3, 0.06)
	else a, b = cf * V(s.X - 0.5, s.Y + 0.7, s.Z - 0.9), cf * V(s.X + 0.5, s.Y + 0.7, s.Z - 0.9) end
	R.gone, L.gone = nil, nil
	local pole = cf:VectorToWorldSpace(V(0, -1, 0.1))
	armTo(L, cf * V(s.X - 0.8, s.Y + 1.15, s.Z + 0.1), a, pole + cf.RightVector * -0.5, 1.12) armTo(R, cf * V(s.X + 0.8, s.Y + 1.15, s.Z + 0.1), b, pole + cf.RightVector * 0.5, 1.12)
	return view
end
---------------------------------------------------------------- other people, and you from behind: both hands on the gun, the eyes along it
local held = {}
local function grip(c)
	local h, g = c:FindFirstChildOfClass("Humanoid"), c:FindFirstChild("Gun")
	local handle, chest = g and g:FindFirstChild("Handle"), c:FindFirstChild("UpperTorso")
	local lh, lu, rh, ru = c:FindFirstChild("LeftHand"), c:FindFirstChild("LeftUpperArm"), c:FindFirstChild("RightHand"), c:FindFirstChild("RightUpperArm")
	local q = held[c]
	if not (h and handle and chest and lh and lu and rh and ru) then if q then for _, o in ipairs(q.all) do o:Destroy() end held[c] = nil end return end
	if q and q.handle == handle then return q end
	if q then for _, o in ipairs(q.all) do o:Destroy() end end
	local p = Players:GetPlayerFromCharacter(c) local d = D.GUNS[p and p:GetAttribute("Gun") or 1] or D.GUNS[1]
	if d.melee then held[c] = { handle = handle, all = {} } return held[c] end
	local long = d.len > 1.9
	local fore, want = Instance.new("Attachment"), Instance.new("Attachment")
	fore.Position = long and V(0, 0.2, -math.min(1.5, d.len * 0.45)) or V(-0.15, -0.15, 0.05) fore.Parent = handle want.Parent = chest
	local function ik(hand, root, target, kind, weight) local k = Instance.new("IKControl") k.Type, k.ChainRoot, k.EndEffector, k.Target, k.Weight, k.SmoothTime = kind, root, hand, target, weight, 0.05 k.Parent = h return k end
	local a = ik(rh, ru, want, Enum.IKControlType.Transform, 1) local b = ik(lh, lu, fore, Enum.IKControlType.Position, 1) a.Priority, b.Priority = 1, 2
	held[c] = { handle = handle, want = want, a = a, b = b, long = long, all = { fore, want, a, b } }
	return held[c]
end
function E.grips(pitch, me) -- a few times a second would do; the arms follow smoothly by themselves
	for _, p in ipairs(Players:GetPlayers()) do local c = p.Character
		if c then local ok, q = pcall(grip, c)
			if ok and q and q.want then q.want.CFrame = CFrame.new(q.long and 0.55 or 0.3, 0.42 + (p == me and pitch or 0) * 0.7, q.long and -0.95 or -1.5) * A(math.pi / 2 + (p == me and pitch or 0), 0, 0) local sits = c:FindFirstChildOfClass("Humanoid") sits = sits and sits.SeatPart ~= nil q.a.Enabled, q.b.Enabled = not sits, not sits end
		end
	end
	for c, q in pairs(held) do if not c.Parent then for _, o in ipairs(q.all) do pcall(function() o:Destroy() end) end held[c] = nil end end
end
return E
