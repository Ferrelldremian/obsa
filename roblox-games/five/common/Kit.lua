-- Turns lists of simple shapes into Roblox parts.
-- One shape: { kind, x, y, z, width, height, depth, colour, turnX, turnY, turnZ, look }
-- kind: b block, c cylinder (stands up), s ball or egg, k pyramid, t ring. look: a letter from LOOK below
local M = {}
local hexes = {}
local function hex(c) local h = hexes[c] if not h then h = Color3.fromHex(c) hexes[c] = h end return h end
M.hex = hex
local LOOK = { w = Enum.Material.WoodPlanks, g = Enum.Material.Grass, m = Enum.Material.Metal, n = Enum.Material.Neon, f = Enum.Material.Fabric, i = Enum.Material.Ice, r = Enum.Material.Brick, a = Enum.Material.Sand, l = Enum.Material.Glass, o = Enum.Material.Marble, x = Enum.Material.ForceField }
function M.shape(q, k, put)
	local t, x, y, z, w, h, d, c = q[1], q[2] * k, q[3] * k, q[4] * k, q[5] * k, q[6] * k, q[7] * k, q[8]
	local at = CFrame.new(x, y, z) * CFrame.Angles(q[9] or 0, q[10] or 0, q[11] or 0)
	local function part(class, size, cf)
		local p = Instance.new(class)
		p.Size = Vector3.new(math.max(0.05, size.X), math.max(0.05, size.Y), math.max(0.05, size.Z))
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.Material = LOOK[q[12]] or Enum.Material.SmoothPlastic
		if q[12] == "l" then p.Transparency = 0.45 end
		p.CastShadow = q[12] ~= "n" and math.max(size.X, size.Y, size.Z) > 0.7
		p.Color = hex(c)
		put(p, cf)
		return p
	end
	if t == "b" then part("Part", Vector3.new(w, h, d), at)
	elseif t == "c" then part("Part", Vector3.new(h, w, d), at * CFrame.Angles(0, 0, math.pi / 2)).Shape = Enum.PartType.Cylinder
	elseif t == "s" then
		local p = part("Part", Vector3.new(w, h, d), at)
		if w == h and h == d then p.Shape = Enum.PartType.Ball
		else local m = Instance.new("SpecialMesh") m.MeshType = Enum.MeshType.Sphere m.Parent = p end
	elseif t == "k" then
		for n = 0, 3 do
			local a, b = w / 2, d / 2
			if n % 2 == 1 then a, b = b, a end
			part("CornerWedgePart", Vector3.new(a, h, b), at * CFrame.Angles(0, n * math.pi / 2, 0) * CFrame.new(-a / 2, 0, b / 2))
		end
	elseif t == "t" then
		local n, thick = w > 6 and 14 or 8, 0.1 * (w + d)
		for s = 0, n - 1 do
			local g = s / n * 2 * math.pi
			part("Part", Vector3.new(0.4 * math.pi * (w + h) / n * 1.18, thick, thick), at * CFrame.new(math.cos(g) * 0.4 * w, math.sin(g) * 0.4 * h, 0) * CFrame.Angles(0, 0, g + math.pi / 2)).Shape = Enum.PartType.Cylinder
		end
	end
end
-- how good a player is, from every coin ever earned: level, coins where it began, coins for the next one
function M.level(e) local l = math.floor((e / 40) ^ (1 / 2.2) + 1e-6) + 1 return l, 40 * (l - 1) ^ 2.2, 40 * l ^ 2.2 end
-- a quest's sentence with a bigger number in it: "Deliver 6 cakes" becomes "Deliver 60 cakes"
function M.goal(t, need) local s, n = t[3]:gsub("%f[%d]" .. t[2] .. "%f[%D]", tostring(need), 1) return n > 0 and s or t[3] .. "  x" .. need end
-- scenery: never moves
function M.static(list, cf, k, parent, solid)
	local m = Instance.new("Model")
	for _, q in ipairs(list) do M.shape(q, k or 1, function(p, off) p.Anchored = true p.CanCollide = solid == true p.CanQuery = solid == true p.CanTouch = false p.CFrame = cf * off p.Parent = m end) end
	m.Parent = parent
	return m
end
-- worn or held: every piece is stuck to `to` and weighs nothing
function M.stick(list, to, off, k, parent, paint)
	local out = {}
	for _, q in ipairs(list) do M.shape(q, k or 1, function(p, at)
		p.CanCollide, p.CanQuery, p.CanTouch, p.Massless, p.Anchored = false, false, false, true, false
		if paint then paint(p) end
		p.CFrame = to.CFrame * off * at
		local w = Instance.new("Weld")
		w.Part0, w.Part1, w.C0 = to, p, off * at
		w.Parent = p
		p.Parent = parent
		table.insert(out, p)
	end) end
	return out
end
return M
