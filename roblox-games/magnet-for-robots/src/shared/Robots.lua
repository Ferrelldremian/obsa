-- Builds robots and props out of ordinary parts. Each robot has a head and a body, so any two can be mixed.
local Data = require(script.Parent:WaitForChild("Extra"))
local Rules = require(script.Parent:WaitForChild("Rules"))
local M = {}
local GOLD, CHROME, NEON = Color3.fromRGB(255, 196, 40), Color3.fromRGB(190, 208, 232), Color3.fromRGB(40, 255, 150)
local hexes = {}
local function hex(c) local h = hexes[c] if not h then h = Color3.fromHex(c) hexes[c] = h end return h end
M.hex = hex

local function paint(p, c, f, i)
	local col = hex(c)
	local _, _, v = col:ToHSV()
	p.Material = Enum.Material.SmoothPlastic
	if f == 2 then col = col:Lerp(CHROME, 0.55) p.Material = Enum.Material.Metal p.Reflectance = 0.18
	elseif f == 3 then if v > 0.2 then col = col:Lerp(GOLD, 0.72) end p.Reflectance = 0.12
	elseif f == 4 then if v > 0.2 then col = col:Lerp(NEON, 0.5) p.Material = Enum.Material.Neon end
	elseif f == 5 and v > 0.2 then col = Color3.fromHSV((i * 0.13) % 1, 0.75, 1) p.Material = Enum.Material.Neon end
	p.Color = col
end
-- one shape -> one or more parts. put(part, offset) decides what to do with each
local function shape(q, k, f, i, put)
	local t, x, y, z, w, h, d, c = q[1], q[2] * k, q[3] * k, q[4] * k, q[5] * k, q[6] * k, q[7] * k, q[8]
	local at = CFrame.new(x, y, z) * CFrame.Angles(q[9] or 0, q[10] or 0, q[11] or 0)
	local function part(class, size, cf)
		local p = Instance.new(class)
		p.Size = Vector3.new(math.max(0.05, size.X), math.max(0.05, size.Y), math.max(0.05, size.Z))
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.CastShadow = math.max(size.X, size.Y, size.Z) > 0.7 * k
		paint(p, c, f, i)
		put(p, cf)
		return p
	end
	if t == "b" then part("Part", Vector3.new(w, h, d), at)
	elseif t == "c" then part("Part", Vector3.new(h, w, d), at * CFrame.Angles(0, 0, math.pi / 2)).Shape = Enum.PartType.Cylinder
	elseif t == "s" or t == "h" then
		local p = part("Part", Vector3.new(w, h, d), at)
		if w == h and h == d then p.Shape = Enum.PartType.Ball
		else local m = Instance.new("SpecialMesh") m.MeshType = Enum.MeshType.Sphere m.Parent = p end
	elseif t == "k" then -- a pyramid from four corner wedges: each has its tip at +X +Y -Z
		for n = 0, 3 do
			local a, b = w / 2, d / 2
			if n % 2 == 1 then a, b = b, a end
			local turn = CFrame.Angles(0, n * math.pi / 2, 0)
			part("CornerWedgePart", Vector3.new(a, h, b), at * turn * CFrame.new(-a / 2, 0, b / 2))
		end
	elseif t == "t" then
		local n, r, thick = (w > 1.1 * k and d > 1.5 * k) and 12 or 8, 0.4, 0
		thick = (0.2 * w + 0.2 * d) / 2
		for s = 0, n - 1 do
			local g = s / n * 2 * math.pi
			local len = 2 * math.pi * r * (w + h) / 2 / n * 1.18
			part("Part", Vector3.new(len, thick, thick), at * CFrame.new(math.cos(g) * r * w, math.sin(g) * r * h, 0) * CFrame.Angles(0, 0, g + math.pi / 2)).Shape = Enum.PartType.Cylinder
		end
	end
end
-- a prop that never moves
function M.static(parts, cf, k, parent, solid, glow) -- glow: { colour = true } for the colours that shine
	local m = Instance.new("Model")
	for i, q in ipairs(parts) do shape(q, k, 1, i, function(p, off) p.Anchored = true p.CanCollide = solid == true p.CanTouch = false p.CFrame = cf * off if glow and glow[q[8]] then p.Material, p.CastShadow = Enum.Material.Neon, false end p.Parent = m end) end
	m.Parent = parent
	return m
end
local function handle(name, parent)
	local p = Instance.new("Part")
	p.Name = name
	p.Size = Vector3.new(0.2, 0.2, 0.2)
	p.Transparency = 1
	p.CanCollide, p.CanTouch, p.CanQuery, p.CastShadow = false, false, false, false
	p.Massless = true
	p.Parent = parent
	return p
end
local function joint(name, a, b, c0)
	local w = Instance.new("Weld")
	w.Name = name
	w.Part0, w.Part1, w.C0 = a, b, c0
	w.Parent = a
	return w
end
local function group(m, root, name, at, lists, k, f)
	local g = handle(name, m)
	g.CFrame = root.CFrame * at
	joint(name, root, g, at)
	local n = 0
	for _, l in ipairs(lists) do
		for _, q in ipairs(l[1]) do
			n += 1
			shape(q, k, f, n, function(p, off)
				off = l[2] * off
				p.CanCollide, p.CanTouch, p.CanQuery, p.Massless = false, false, false, true
				p.CFrame = g.CFrame * off
				p.Parent = m
				joint("Weld", g, p, off)
			end)
		end
	end
end
local cache = {}
-- a robot { a = head, b = body or nil, s = size, f = finish } standing on y = 0. Comes back unparented; move it with M.move
function M.make(bot, scale, plainSize)
	local s = plainSize and 1 or Rules.SIZES[bot.s or 1].s
	local k = scale * s
	local key = string.format("%s|%s|%d|%.3f", bot.a, bot.b or bot.a, bot.f or 1, k)
	local t = cache[key]
	if not t then
		local A, B, f = Data.PARTS[bot.a], Data.PARTS[bot.b or bot.a], bot.f or 1
		t = Instance.new("Model")
		t.Name = "Robot"
		local root = handle("Root", t)
		root.Anchored = true
		root.CFrame = CFrame.new()
		t.PrimaryPart = root
		group(t, root, "Body", CFrame.new(0, B.base * k, 0), { { B.body, CFrame.new() }, { A.head, CFrame.new(0, (B.bodyH + 0.02) * k, 0) } }, k, f)
		if B.gap > 0 then
			group(t, root, "Leg1", CFrame.new(-B.gap * k, B.base * k, 0) * (B.kind == "spider" and CFrame.Angles(0, math.pi, 0) or CFrame.new()), { { B.leg, CFrame.new() } }, k, f)
			group(t, root, "Leg2", CFrame.new(B.gap * k, B.base * k, 0), { { B.leg, CFrame.new() } }, k, f)
		else
			group(t, root, "Leg1", CFrame.new(0, B.base * k, 0), { { B.leg, CFrame.new() } }, k, f)
		end
		t:SetAttribute("Kind", B.kind)
		t:SetAttribute("Base", B.base * k)
		t:SetAttribute("Gap", B.gap * k)
		t:SetAttribute("Tall", (B.base + B.bodyH + A.headH) * k)
		cache[key] = t
	end
	return t:Clone()
end
-- handles for moving and animating a robot that is in the world
function M.rig(m)
	local root = m.PrimaryPart
	return { m = m, root = root, body = root:FindFirstChild("Body"), l1 = root:FindFirstChild("Leg1"), l2 = root:FindFirstChild("Leg2"), kind = m:GetAttribute("Kind"), base = m:GetAttribute("Base"), gap = m:GetAttribute("Gap"), tall = m:GetAttribute("Tall"), ph = math.random() * 9 }
end
function M.walk(g, t, sp) -- sp 0 = standing still
	local mv = sp > 0 and sp or 0.5
	local k = t * 7 * mv + g.ph
	local a = math.sin(k)
	local bodyY, tilt, lean = g.base, 0, 0
	if g.kind == "walk" then
		bodyY += math.abs(math.cos(k)) * 0.1 * (sp > 0 and sp or 0.6) * 1.6
		tilt = a * 0.06
		g.l1.C0 = CFrame.new(-g.gap, g.base, 0) * CFrame.Angles(a * 0.7 * sp, 0, 0)
		g.l2.C0 = CFrame.new(g.gap, g.base, 0) * CFrame.Angles(-a * 0.7 * sp, 0, 0)
	elseif g.kind == "wheel" then
		lean = sp * 0.07
		local r = CFrame.Angles((t * 6 * sp) % (2 * math.pi), 0, 0)
		g.l1.C0 = CFrame.new(-g.gap, g.base, 0) * r
		g.l2.C0 = CFrame.new(g.gap, g.base, 0) * r
	elseif g.kind == "spider" then
		bodyY += math.sin(k * 2) * 0.08
		g.l1.C0 = CFrame.new(-g.gap, g.base, 0) * CFrame.Angles(0, math.pi, a * 0.16)
		g.l2.C0 = CFrame.new(g.gap, g.base, 0) * CFrame.Angles(0, 0, a * 0.16)
	else
		local y = math.sin(t * 2.6 + g.ph) * 0.22
		bodyY += y
		lean = sp * 0.1
		g.l1.C0 = CFrame.new(0, g.base + y, 0)
	end
	g.body.C0 = CFrame.new(0, bodyY, 0) * CFrame.Angles(lean, 0, tilt)
end
return M
