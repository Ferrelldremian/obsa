-- Builds a mission out of parts from the same plans the DREX version uses, with its sky, sea or clouds.
local Rig = require(script.Parent:WaitForChild("Rig"))
local Models = require(script.Parent:WaitForChild("Models"))
local Lighting = game:GetService("Lighting")
local M = {}
local S, hex, A, V = Rig.S, Rig.hex, CFrame.Angles, Vector3.new
local Mat = Enum.Material
local MAT = { [0] = Mat.SmoothPlastic, Mat.Metal, Mat.WoodPlanks, Mat.SmoothPlastic, Mat.Neon, Mat.Asphalt, Mat.DiamondPlate, Mat.Metal, Mat.SmoothPlastic, Mat.Glass }
-- time of day, brightness, ambient, outdoor light, air colour, far air colour, density, haze, glare, exposure, cloud light, cloud dark
local SKY = {
	[0] = { 17.75, 2.6, "7a6a98", "9a86b0", "ff9d8a", "6a3f98", 0.31, 2.3, 0.35, 0.1, "ffc9a8", "b0789a" },
	[1] = { 14, 1.1, "9a9cc0", "8a8cb0", "8088b0", "40446a", 0.2, 0, 0, 0.15, "ffb27a", "5b4a80" },
	[2] = { 17.3, 3, "8a7aa8", "b09ac0", "ffb48c", "b05a98", 0.27, 1.9, 0.4, 0.1, "fff0dc", "e8a8a8" },
	[3] = { 17.9, 2.4, "7a5fa8", "8f70b8", "ff7a6a", "4a2a90", 0.33, 2.6, 0.3, 0.15, "ffa890", "9a5aa8" },
	[4] = { 9, 3, "8fb0c4", "c4dcea", "cfe6f2", "7fb4d8", 0.3, 1.2, 0, 0.05, "ffffff", "cfe2ee" },
	[5] = { 21.5, 1.5, "6a70a0", "6a74aa", "3a4a90", "1c2560", 0.34, 2, 0, 0.2, "6a78bc", "2a3570" },
	[6] = { 17.6, 2.9, "8a6fa8", "a886b8", "ff9a78", "8a3f98", 0.3, 2.3, 0.4, 0.1, "ffb08c", "9a6498" },
}
local function light(n)
	local k = SKY[n]
	Lighting.ClockTime, Lighting.Brightness, Lighting.ExposureCompensation = k[1], k[2], k[10]
	Lighting.Ambient, Lighting.OutdoorAmbient = hex(k[3]), hex(k[4])
	local a = Lighting:FindFirstChildOfClass("Atmosphere")
	if a then a.Color, a.Decay, a.Density, a.Haze, a.Glare = hex(k[5]), hex(k[6]), k[7], k[8], k[9] end
end
M.light = light
local function part(parent, size, cf, c, mat, solid, class)
	local p = Instance.new(class or "Part")
	p.Size = V(math.clamp(size.X, 0.05, 2040), math.clamp(size.Y, 0.05, 2040), math.clamp(size.Z, 0.05, 2040))
	p.CFrame = cf
	p.Color = if typeof(c) == "string" then hex(c) else c
	p.Material = mat
	p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery = true, solid, false, false
	p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
	p.Parent = parent
	return p
end
M.part = part
local DARK = "2b2a45"
-- one box of the plan. k says what it looks like
local function box(parent, x, y, z, w, h, d, c, k, rot, solid)
	c = string.gsub(c, "#", "")
	local at = CFrame.new(x * S, y * S, z * S) * rot
	if k == 3 then -- yellow and black stripes
		local L = math.max(w, h, d)
		local n = math.clamp(math.floor(L / 0.7), 2, 18)
		for i = 0, n - 1 do
			local o = ((i + 0.5) / n - 0.5) * L * S
			local col = if i % 2 == 0 then c else DARK
			if L == w then part(parent, V(w / n, h, d) * S, at * CFrame.new(o, 0, 0), col, Mat.SmoothPlastic, solid) elseif L == d then part(parent, V(w, h, d / n) * S, at * CFrame.new(0, 0, o), col, Mat.SmoothPlastic, solid) else part(parent, V(w, h / n, d) * S, at * CFrame.new(0, o, 0), col, Mat.SmoothPlastic, solid) end
		end
		return
	end
	local p = part(parent, V(w, h, d) * S, at, c, MAT[k], solid)
	local big = math.max(w, h, d)
	p.CastShadow = big > 0.4
	if k == 4 then p.CastShadow = false if big > 1 and big < 5 then local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness = p.Color, 16, 0.22 l.Shadows = false l.Parent = p end
	elseif k == 9 then p.Transparency = 0.45 p.Reflectance = 0.1
	elseif k == 2 and math.min(w, h, d) > 0.9 then -- a crate gets a frame
		local e, t = 0.14, 0.05
		local f = p.Color:Lerp(Color3.new(0.25, 0.13, 0.05), 0.35)
		for _, sx in ipairs({ -1, 1 }) do for _, sz in ipairs({ -1, 1 }) do part(parent, V(e, h + t, e) * S, at * CFrame.new(sx * (w / 2 - e / 2 + t / 2) * S, 0, sz * (d / 2 - e / 2 + t / 2) * S), f, Mat.Wood, false) end end
		for _, sy in ipairs({ -1, 1 }) do part(parent, V(w + t, e, d + t) * S, at * CFrame.new(0, sy * (h / 2 - e / 2) * S, 0), f, Mat.Wood, false) end
	elseif k == 7 and h > 2 then -- a shipping container gets ribs
		local along = if w > d then w else d
		local f = p.Color:Lerp(Color3.new(), 0.28)
		for i = 1, math.floor(along / 0.75) - 1 do
			local o = (i / math.floor(along / 0.75) - 0.5) * along * S
			part(parent, (if w > d then V(0.16, h * 0.86, d + 0.08) else V(w + 0.08, h * 0.86, 0.16)) * S, at * (if w > d then CFrame.new(o, 0, 0) else CFrame.new(0, 0, o)), f, Mat.Metal, false).CastShadow = false
		end
	elseif k == 1 and big > 6 and h > 2.4 then -- walls get seams
		local along = if w > d then w else d
		local f, n = p.Color:Lerp(Color3.new(), 0.3), math.min(12, math.floor(along / 4))
		for i = 1, n - 1 do local o = (i / n - 0.5) * along * S part(parent, (if w > d then V(0.07, h, d + 0.04) else V(w + 0.04, h, 0.07)) * S, at * (if w > d then CFrame.new(o, 0, 0) else CFrame.new(0, 0, o)), f, Mat.Metal, false).CastShadow = false end
	end
end
function M.build(W, folder)
	local G = { groups = {}, folder = folder, puffs = {} }
	local fold = {}
	local function home(gn)
		if not fold[gn] then
			local f = Instance.new("Folder")
			f.Name = if gn == "" then "Still" else gn
			f.Parent = folder
			fold[gn] = f
		end
		return fold[gn]
	end
	local none = CFrame.new()
	for i = 0, W.boxes.n - 1 do local b = W.boxes[i] box(home(b.gn), (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2, b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0, b.c, b.k, none, not b.ghost) end
	for i = 0, W.decor.n - 1 do local b = W.decor[i] box(home(b.gn), b.x, b.y, b.z, b.w, b.h, b.d, b.c, b.k, A(b.rx, b.ry, b.rz), false) if i % 300 == 299 then task.wait() end end
	-- the parts that move together (doors, planes, Goliath)
	for gn, f in pairs(fold) do if gn ~= "" then local l, c, o = {}, {}, {} for _, p in ipairs(f:GetDescendants()) do if p:IsA("BasePart") then table.insert(l, p) table.insert(c, p.CFrame) table.insert(o, p.CFrame) end end G.groups[gn] = { parts = l, from = c, to = o, x = 0, y = 0, z = 0 } end end
	light(W.sky)
	for i = 0, W.lamps.n - 1 do
		local q = W.lamps[i]
		local p = part(folder, V(1, 1, 1), CFrame.new(q[0] * S, q[1] * S, q[2] * S), "ffffff", Mat.SmoothPlastic, false)
		p.Transparency = 1
		local l = Instance.new("PointLight")
		l.Color, l.Range, l.Brightness, l.Shadows = hex(string.gsub(q[3], "#", "")), 46, 0.42, false
		l.Parent = p
		table.insert(G.puffs, { lamp = l })
	end
	local k = SKY[W.sky]
	local id = W.id
	if id == "runway" then
		for i = 0, 25 do local a, r = i / 26 * 6.283, 420 + i * 37 % 90 part(folder, V(120 + i * 31 % 70, 50 + i * 53 % 60, 50) * S, CFrame.new(math.sin(a) * r * S, 4 * S, (math.cos(a) * r - 120) * S) * A(0, a, 0), if i % 2 == 1 then "6b4a80" else "7c5488", Mat.SmoothPlastic, false) end
		for x = -1, 1 do for z = -1, 1 do part(folder, V(600, 1, 600) * S, CFrame.new(x * 600 * S, -1.7 * S, (z * 600 - 120) * S), "6a5a78", Mat.Ground, false) end end
	elseif id == "gala" or id == "chase" or W.fall then -- the sea
		local y = if W.fall then -2300 else -24
		G.sea = {}
		for x = -2, 2 do for z = -2, 2 do local p = part(folder, V(680, 2, 680) * S, CFrame.new(x * 680 * S, y * S, z * 680 * S), if id == "gala" then "101a48" else "2f8fae", Mat.SmoothPlastic, false) p.Reflectance = if id == "gala" then 0.25 else 0.12 p.CastShadow = false table.insert(G.sea, { p, x * 680, z * 680, y }) end end
	elseif not W.inside then -- a sea of cloud, always rushing past
		G.sea = {}
		for x = -2, 2 do for z = -2, 2 do local p = part(folder, V(680, 2, 680) * S, CFrame.new(), k[12], Mat.SmoothPlastic, false) p.CastShadow = false table.insert(G.sea, { p, x * 680, z * 680, -58 }) end end
		for i = 1, 74 do
			local w = 40 + math.random() * 80
			local p = part(folder, V(w, w * (0.22 + math.random() * 0.14), w * (0.7 + math.random() * 0.6)) * S, CFrame.new(), if i % 3 == 0 then k[12] else k[11], Mat.SmoothPlastic, false)
			p.CastShadow = false
			local m = Instance.new("SpecialMesh") m.MeshType = Enum.MeshType.Sphere m.Parent = p
			local near = i > 62
			if near then p.Size *= 0.4 p.Transparency = 0.25 end
			table.insert(G.puffs, { p = p, x = (math.random() - 0.5) * 760, y = if near then -24 + math.random() * 6 else -54 + math.random() * 10, z = math.random() * 900 - 700, near = near })
		end
	end
	return G
end
function M.frame(G, W, cx, cy, cz, dt)
	for gn, g in pairs(G.groups) do
		local q = W.groups[gn]
		if q and (q.x ~= g.x or q.y ~= g.y or q.z ~= g.z) then
			g.x, g.y, g.z = q.x, q.y, q.z
			local o = V(q.x * S, q.y * S, q.z * S)
			for i, c in ipairs(g.from) do g.to[i] = c + o end
			workspace:BulkMoveTo(g.parts, g.to, Enum.BulkMoveMode.FireCFrameChanged)
		end
	end
	if G.sea then local gx, gz = math.floor(cx / 200) * 200, math.floor(cz / 200) * 200 if gx ~= G.gx or gz ~= G.gz or W.fall then G.gx, G.gz = gx, gz for _, s in ipairs(G.sea) do s[1].CFrame = CFrame.new((s[2] + gx) * S, (if W.fall then G.seaY or s[4] else s[4]) * S, (s[3] + gz) * S) end end end
	for _, u in ipairs(G.puffs) do if u.p then u.z += dt * 52 if u.z > cz + 260 then u.z -= 960 u.x = cx + (math.random() - 0.5) * 760 end if u.near and math.abs(u.x - cx) < 60 then u.x = cx + (if u.x > cx then 60 else -60) end u.p.CFrame = CFrame.new(u.x * S, u.y * S, u.z * S) end end
end
function M.dark(G, W, on) -- the bay with the lights out
	if G.off == on then return end
	G.off = on
	for _, u in ipairs(G.puffs) do if u.lamp then u.lamp.Enabled = not on end end
	for _, l in ipairs(G.folder:GetDescendants()) do if l:IsA("PointLight") then l.Enabled = not on end end
	Lighting.Ambient = if on then hex("14142a") else hex(SKY[W.sky][3])
	Lighting.OutdoorAmbient = if on then hex("14142a") else hex(SKY[W.sky][4])
	Lighting.Brightness = if on then 0 else SKY[W.sky][2]
end
return M
