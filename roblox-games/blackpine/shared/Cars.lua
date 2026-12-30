-- Cars: how they look and how they drive. The same code builds the real ones (server) and the drawn ones (screens)
local M = require(script.Parent:WaitForChild("Make"))
local V, hex = Vector3.new, M.hex
local C = {}
-- top in studs a second (about km/h on the dial), acc in studs a second squared
C.LIST = {
	dart = { n = "Old Dart", look = "sedan", price = 0, top = 98, acc = 40, grip = 0.86, hp = 220, c = "7d6248", rust = true },
	mule = { n = "Mule Pickup", look = "pickup", price = 2500, top = 108, acc = 46, grip = 0.9, hp = 380, c = "35506b" },
	county = { n = "County Wagon", look = "suv", price = 5200, top = 118, acc = 50, grip = 0.94, hp = 400, c = "3d4a3a" },
	brawler = { n = "Brawler 440", look = "muscle", price = 11000, top = 146, acc = 68, grip = 0.9, hp = 320, c = "8f1f1c" },
	kaido = { n = "Kaido RS", look = "coupe", price = 19000, top = 156, acc = 70, grip = 1.08, hp = 260, c = "e8e8ea" },
	sable = { n = "Sable GT", look = "coupe", price = 34000, top = 170, acc = 78, grip = 1.12, hp = 280, c = "20242c" },
	vanta = { n = "Vanta V12", look = "super", price = 78000, top = 192, acc = 92, grip = 1.22, hp = 280, c = "c98a12" },
	cruiser = { n = "Sheriff Cruiser", look = "sedan", top = 148, acc = 68, grip = 1.04, hp = 360, c = "20242c", police = true },
	vault = { n = "Cash Truck", look = "van", top = 84, acc = 34, grip = 0.9, hp = 700, c = "5d6660", cash = true },
	van = { n = "Hauler Van", look = "van", price = 3800, top = 100, acc = 40, grip = 0.86, hp = 460, c = "b9b5aa" },
}
C.SHOP = { "mule", "van", "county", "brawler", "kaido", "sable", "vanta" }
C.TRAFFIC = { "dart", "mule", "county", "van", "brawler", "county", "dart", "mule" }
C.PAINT = { "7d6248", "35506b", "3d4a3a", "8f1f1c", "e8e8ea", "20242c", "c98a12", "5c5f66", "1f5b50", "6a3f73", "b9b5aa", "a34a1e" }
C.R = 1.4 -- wheel
-- L length, W width, hood and trunk lengths, ch cabin height, wl and rl how long the front and rear windows lean
C.LOOK = {
	sedan = { L = 18.4, W = 7.4, hood = 5, trunk = 3.4, ch = 2.55, wl = 2.4, rl = 1.9 }, coupe = { L = 17.4, W = 7.4, hood = 5.4, trunk = 1.9, ch = 2.35, wl = 2.9, rl = 3.6, wing = 0.9 },
	muscle = { L = 18.8, W = 7.7, hood = 6.6, trunk = 2.6, ch = 2.35, wl = 2.3, rl = 3, scoop = true }, super = { L = 17.6, W = 8, hood = 3.7, trunk = 1, ch = 2.2, wl = 4, rl = 5.2, wing = 1.5, low = 0.15 },
	pickup = { L = 20, W = 7.8, hood = 5, trunk = 7, ch = 2.8, wl = 1.8, rl = 0.5, bed = true, up = 0.35 }, suv = { L = 18.6, W = 7.8, hood = 4.6, trunk = 0.4, ch = 2.95, wl = 2, rl = 0.9, up = 0.3, rack = true },
	van = { L = 21, W = 8.2, hood = 2.6, trunk = 0.2, ch = 4.6, wl = 1.9, rl = 0.2, box = true, up = 0.3 },
}
-- the pieces of one car around the middle of its body: { kind, x, y, z, w, h, d, colour, material, turnY, turnX, turnZ, tag }
function C.pieces(key, paint)
	local q, o = C.LIST[key], {}
	local k = C.LOOK[q.look]
	local c = paint or q.c
	local L, W, up = k.L, k.W, k.up or 0
	local function add(...) table.insert(o, { ... }) end
	local dark, chrome = "15171b", "8d9299"
	local f, b = -L / 2, L / 2
	add("Block", 0, 0.05 + up, 0, W, 1.5, L - 1, c, "s") -- body
	add("Block", 0, -0.75 + up, 0, W - 0.7, 0.5, L - 1.6, dark, "s")
	add("Block", 0, -0.15 + up, f + 0.45, W - 0.2, 1.1, 0.9, c, "s") add("Block", 0, -0.15 + up, b - 0.45, W - 0.2, 1.1, 0.9, c, "s") -- noses
	add("Block", 0, -0.5 + up, f - 0.05, W - 0.9, 0.55, 0.5, dark, "s") add("Block", 0, -0.5 + up, b + 0.05, W - 0.9, 0.55, 0.5, dark, "s")
	add("Block", 0, 0.12 + up, f + 0.02, W * 0.42, 0.55, 0.2, dark, "d") -- grille
	for s = -1, 1, 2 do
		add("Block", s * (W / 2 - 1.05), 0.22 + up, f + 0.02, 1.5, 0.42, 0.2, "fff3d6", "n", 0, 0, 0, "head")
		add("Block", s * (W / 2 - 1), 0.25 + up, b - 0.02, 1.5, 0.34, 0.2, "c01818", "n", 0, 0, 0, "tail")
		add("Block", s * (W / 2 + 0.02), -0.25 + up, 0, 0.12, 0.3, L * 0.42, dark, "s") -- sills
		add("Block", s * (W / 2 + 0.3), 1.35 + up, f + k.hood + k.wl * 0.7, 0.6, 0.42, 0.35, c, "s") -- mirrors
		add("Block", s * (W / 2 + 0.03), 0.4 + up, 1.3, 0.1, 0.14, 0.8, chrome, "m")
		for _, z in ipairs({ f + 3.35, b - 3.45 }) do add("Cyl", s * (W / 2 - 0.42), -0.7 + up * 0.5, z, 0.95, 3.35, 3.35, "0c0d0f", "s") end -- wheel arches
	end
	local hy = 0.8 + up
	add("Wedge", 0, hy + 0.17, f + 0.5 + k.hood / 2, W - 0.5, 0.36, k.hood, c, "s") -- the bonnet rises to the window
	if k.bed then
		add("Block", 0, hy - 0.35, b - k.trunk / 2 - 0.4, W - 1, 0.2, k.trunk, dark, "d")
		for s = -1, 1, 2 do add("Block", s * (W / 2 - 0.25), hy + 0.35, b - k.trunk / 2 - 0.3, 0.5, 0.9, k.trunk + 0.4, c, "s") end
		add("Block", 0, hy + 0.35, b - 0.35, W, 0.9, 0.4, c, "s")
	elseif k.trunk > 0.6 then add("Wedge", 0, hy + 0.17, b - 0.5 - k.trunk / 2, W - 0.5, 0.36, k.trunk, c, "s", math.pi) end
	local z0, z1 = f + 0.5 + k.hood, b - 0.5 - k.trunk
	local cw, y = W - 0.7, hy + k.ch / 2
	local m0, m1 = z0 + k.wl, z1 - k.rl
	add("Wedge", 0, y, z0 + k.wl / 2, cw, k.ch, k.wl, "1b222b", "g")
	add("Wedge", 0, y, z1 - k.rl / 2, cw, k.ch, k.rl, "1b222b", "g", math.pi)
	if k.box then
		local cut = m0 + 3.4
		add("Block", 0, y, (m0 + cut) / 2, cw, k.ch, cut - m0, "1b222b", "g") add("Block", 0, y, (cut + m1) / 2, W - 0.2, k.ch, m1 - cut, c, "s")
		if q.cash then for s = -1, 1, 2 do add("Block", s * (W / 2), y, (cut + m1) / 2, 0.3, 0.7, m1 - cut - 0.6, "c9a227", "s") end add("Block", 0, y - 0.3, b - 0.5, W * 0.6, k.ch * 0.75, 0.3, "3b413d", "d") end
	else
		add("Block", 0, y - 0.1, (m0 + m1) / 2, cw, k.ch - 0.2, m1 - m0, "1b222b", "g")
		for s = -1, 1, 2 do add("Block", s * (cw / 2 - 0.05), y - 0.1, (m0 + m1) / 2 + 0.2, 0.24, k.ch - 0.1, 0.5, c, "s") end
	end
	add("Block", 0, hy + k.ch + 0.02, (m0 + m1) / 2, cw + 0.05, 0.26, m1 - m0 + 0.3, c, "s") -- roof
	if k.scoop then add("Wedge", 0, hy + 0.55, f + 4.2, 2.2, 0.5, 2.6, dark, "s") for s = -1, 1, 2 do add("Block", s * 1.4, hy + 0.36, f + 3.8, 0.9, 0.06, k.hood * 0.9, "e9e4d6", "s", 0, -0.052) end end
	if k.wing then add("Block", 0, hy + 0.5 + k.wing, b - 0.9, W - 0.6, 0.16, 1.4, dark, "s") for s = -1, 1, 2 do add("Block", s * (W / 2 - 1.2), hy + 0.2 + k.wing / 2, b - 0.9, 0.2, k.wing + 0.4, 0.8, dark, "s") end end
	if k.rack then for s = -1, 1, 2 do add("Block", s * (cw / 2 - 0.5), hy + k.ch + 0.35, (m0 + m1) / 2, 0.18, 0.18, m1 - m0, dark, "m") end end
	if q.rust then add("Block", W / 2 + 0.01, 0.2 + up, 3, 0.08, 0.8, 3, "5a3420", "k") add("Block", 0, hy + 0.24, f + 3, 3, 0.3, 2.4, "5a3420", "k") end
	if q.police then
		add("Block", 0, 0.2 + up, 0.6, W + 0.06, 1.2, 6.4, "e8e4d8", "s") add("Block", 0, hy + k.ch + 0.35, (m0 + m1) / 2, 4.6, 0.3, 0.9, dark, "s")
		add("Block", -1.3, hy + k.ch + 0.45, (m0 + m1) / 2, 1.9, 0.4, 0.8, "ff2a2a", "n", 0, 0, 0, "red") add("Block", 1.3, hy + k.ch + 0.45, (m0 + m1) / 2, 1.9, 0.4, 0.8, "2a5bff", "n", 0, 0, 0, "blue")
		add("Block", 0, -0.2 + up, f - 0.45, W * 0.55, 1.5, 0.3, dark, "m")
	end
	for s = -1, 1, 2 do add("Cyl", s * 1.6, -0.75 + up, b + 0.1, 0.9, 0.4, 0.4, chrome, "m", math.pi / 2) end
	return o, k
end
function C.size(key) local k = C.LOOK[C.LIST[key].look] return V(k.W - 0.3, 2, k.L - 0.8), k end
function C.wheels(key) local k = C.LOOK[C.LIST[key].look] local x, a, b = k.W / 2 - 0.45, -k.L / 2 + 3.35, k.L / 2 - 3.45 return { V(-x, -0.95, a), V(x, -0.95, a), V(-x, -0.95, b), V(x, -0.95, b) } end
-- builds a car. real = one that somebody can drive
function C.build(key, paint, cf, parent, real)
	local q = C.LIST[key]
	local size, k = C.size(key)
	local m = Instance.new("Model") m.Name = "Car"
	local root = Instance.new("Part")
	root.Name, root.Size, root.CFrame, root.Transparency, root.Anchored, root.CanTouch = "Root", size, cf, 1, true, false
	root.CustomPhysicalProperties = PhysicalProperties.new(1, 0.15, 0.1, 100, 1)
	root.CanCollide, root.CanQuery = real == true, true
	root.Parent = m m.PrimaryPart = root
	local list = C.pieces(key, paint)
	local function stick(p, off, name) p.Name, p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery, p.Massless = name or "P", false, false, false, false, true p.CFrame = cf * off local w = Instance.new("Weld") w.Part0, w.Part1, w.C0 = root, p, off w.Parent = p p.Parent = m return w end
	for _, e in ipairs(list) do
		local p = M.part(nil, cf, V(e[5], e[6], e[7]), e[8], e[9], e[1], false)
		if e[9] == "g" then p.Transparency = 0.25 elseif e[8] == (paint or q.c) and not q.rust then p.Reflectance = 0.06 end
		if e[13] == "head" then local l = Instance.new("SpotLight") l.Name, l.Face, l.Range, l.Angle, l.Brightness, l.Color, l.Enabled, l.Parent = "Beam", Enum.NormalId.Front, 60, 70, 2.4, hex("fff0d0"), false, p end
		stick(p, CFrame.new(e[2], e[3], e[4]) * CFrame.Angles(0, e[10] or 0, 0) * CFrame.Angles(e[11] or 0, 0, e[12] or 0), e[13])
	end
	for i, o in ipairs(C.wheels(key)) do
		local t = M.part(nil, cf, V(1.05, C.R * 2, C.R * 2), "17181a", "s", "Cyl", false) stick(t, CFrame.new(o), "Wheel" .. i)
		for n = 0, 1 do -- rims turn with the tyre
			local r = M.part(nil, cf, n == 0 and V(1.12, C.R * 1.3, C.R * 1.3) or V(1.16, C.R * 1.24, 0.42), n == 0 and "9aa0a8" or "4b4f56", "m", n == 0 and "Cyl" or nil, false)
			r.Name, r.Anchored, r.Massless = "Rim", false, true r.CFrame = cf * CFrame.new(o) local w = Instance.new("Weld") w.Part0, w.Part1 = t, r w.Parent = r r.Parent = m
		end
	end
	if real then
		for i, p in ipairs({ { -1.65, 0 }, { 1.65, 0 }, { -1.65, 3.6 }, { 1.65, 3.6 } }) do
			if i > 2 and (k.bed or k.box or k.wl > 2.8) then break end
			local s = Instance.new(i == 1 and "VehicleSeat" or "Seat")
			s.Name, s.Size, s.Transparency, s.TopSurface = i == 1 and "Drive" or "Ride", V(2, 0.4, 2), 1, Enum.SurfaceType.Smooth
			if i == 1 then s.HeadsUpDisplay, s.MaxSpeed, s.Torque, s.TurnSpeed = false, 0, 0, 0 end
			stick(s, CFrame.new(p[1], -0.55 + (k.up or 0) - (k.low or 0), -k.L / 2 + 0.5 + k.hood + k.wl + 1 + p[2]))
			s.Name = i == 1 and "Drive" or "Ride" -- CanTouch is off: you get in with the button, never by bumping into it
		end
	end
	m.Parent = parent
	return m, root
end
---------------------------------------------------------------- driving. Four rays look for the road; each is a spring and a tyre
local SAG = 0.55
function C.new(root, key) return { root = root, q = C.LIST[key], w = C.wheels(key), steer = 0, hit = { 0, 0, 0, 0 }, down = 0, slide = 0, boost = 1 } end
function C.step(c, dt, gas, turn, hand, nitro, eng, tyre, cast)
	local r, q = c.root, c.q
	dt = math.min(dt, 1 / 30)
	local cf, m, g = r.CFrame, r.AssemblyMass, workspace.Gravity
	local v = r.AssemblyLinearVelocity
	local up, look = cf.UpVector, cf.LookVector
	local speed = v:Dot(look)
	local fast = math.abs(speed)
	local top = q.top * (1 + 0.05 * (eng or 0)) * (nitro and 1.18 or 1)
	local pull = q.acc * (1 + 0.08 * (eng or 0)) * (nitro and 1.8 or 1)
	local grip = q.grip * (1 + 0.045 * (tyre or 0))
	c.steer += (turn * 0.62 / (1 + (fast / 46) ^ 1.35) - c.steer) * math.min(1, dt * 9)
	local down, slide = 0, 0
	local front = (cf * CFrame.Angles(0, -c.steer, 0)).LookVector
	for i = 1, 4 do
		local o = c.w[i]
		local from = cf * V(o.X, 0.7, o.Z)
		local len = 0.7 - o.Y + C.R + SAG
		local at, n, dist = cast(from, -up * len)
		c.hit[i] = 0
		if at then
			down += 1
			local press = len - dist
			c.hit[i] = press - SAG
			local pv = r:GetVelocityAtPosition(from)
			local f = math.clamp(m * g / 4 / SAG * press - m * 4.4 * pv:Dot(up), 0, m * g * 1.5)
			local dir = i <= 2 and front or look
			local side = dir:Cross(n)
			if side.Magnitude > 0.05 then
				side = side.Unit dir = n:Cross(side)
				local vs, vf = pv:Dot(side), pv:Dot(dir)
				local most = math.max(f, m * g * 0.12) * grip * (i > 2 and (hand and 0.4 or 1) or 1.02)
				local long = 0
				if gas ~= 0 and (gas > 0) == (speed > -2) and not (gas < 0 and speed < -38) then long = i > 2 and m * pull / 2 * gas * math.max(0, 1 - (fast / top) ^ 2) or 0
				elseif gas ~= 0 then long = -math.sign(vf) * m * 30 * math.min(1, math.abs(vf) / 4)
				else long = -math.clamp(vf * 1.2, -1, 1) * m * 2.4 end
				if gas > 0 and look.Y > 0 and i > 2 then long += m * g * look.Y * 0.65 / 2 * gas end -- weak cars still climb the mountain
				if fast > top then long -= math.sign(vf) * m * 6 end
				if hand and i > 2 then long -= math.sign(vf) * m * 9 * math.min(1, math.abs(vf) / 6) end
				if hand and gas == 0 and fast < 8 then long = -vf * m / 4 / dt * 0.42 end -- parked: it stays, also on a hill
				long = math.clamp(long, -most, most)
				local lat = -vs * m / 4 / dt * 0.42
				local left = math.sqrt(math.max(0, most * most - long * long * 0.5))
				if math.abs(lat) > left then slide = math.max(slide, math.abs(lat) / left - 1) lat = math.sign(lat) * left * 0.9 end
				r:ApplyImpulseAtPosition(up * f * dt, from)
				r:ApplyImpulseAtPosition((side * lat + dir * long) * dt, at + up * (C.R + 0.55)) -- high up, so it leans but doesn't roll over
			end
		end
	end
	c.down, c.slide, c.speed = down, slide, speed
	local av = r.AssemblyAngularVelocity
	if down >= 2 then
		r:ApplyImpulse(-up * m * fast * 0.22 * dt)
		r:ApplyAngularImpulse(-up * av:Dot(up) * m * (hand and 16 or 34) * dt)
	else -- in the air it slowly levels out
		local tilt = up:Cross(Vector3.yAxis)
		r:ApplyAngularImpulse((tilt * 260 - av * 40) * m * dt)
	end
	return down
end
return C
