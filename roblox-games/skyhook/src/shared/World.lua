-- Builds a mission out of parts from the same plans the DREX version uses, with its sky, sea or clouds.
local Rig = require(script.Parent:WaitForChild("Rig"))
local Models = require(script.Parent:WaitForChild("Models"))
local Ids = require(script.Parent:WaitForChild("Ids"))
local Bank = require(script.Parent:WaitForChild("Bank"))
local Lighting = game:GetService("Lighting")
local M = {}
local S, hex, A, V = Rig.S, Rig.hex, CFrame.Angles, Vector3.new
local Mat = Enum.Material
local MAT = { [0] = Mat.SmoothPlastic, Mat.Metal, Mat.WoodPlanks, Mat.SmoothPlastic, Mat.Neon, Mat.Asphalt, Mat.DiamondPlate, Mat.Metal, Mat.SmoothPlastic, Mat.Glass }
-- time of day, brightness, ambient, outdoor light, air colour, far air colour, density, haze, glare, exposure, cloud light, cloud dark
local SKY = {
	[0] = { 16.7, 3.1, "8f86b8", "ae9cc6", "ffa98c", "b45a9c", 0.24, 1.1, 0, 0.12, "ffd9c0", "b0789a" },
	[1] = { 14, 1.1, "a4a6c8", "8a8cb0", "8088b0", "40446a", 0.2, 0, 0, 0.25, "ffb27a", "5b4a80" },
	[2] = { 16.6, 3.3, "988cbc", "b6a6c8", "ffb898", "c8609a", 0.22, 0.9, 0, 0.1, "fff0dc", "e8a8a8" },
	[3] = { 16.9, 3, "9078bc", "a484c6", "ff9a7a", "7a3aa8", 0.25, 1.1, 0, 0.15, "ffb8a0", "9a5aa8" },
	[4] = { 10, 3, "9cb8c8", "c0d8e6", "cfe6f2", "7fb4d8", 0.24, 0.6, 0, 0.1, "ffffff", "cfe2ee" },
	[5] = { 21.5, 1.8, "7a82b8", "7680ba", "4a5cae", "2a3688", 0.24, 0.8, 0, 0.35, "8a98dc", "2a3570" },
	[6] = { 16.8, 3.3, "9a86bc", "b498c0", "ffa888", "b45a98", 0.22, 0.9, 0, 0.12, "ffc4a4", "9a6498" },
	[8] = { 15.4, 1.8, "6e6a68", "7d8596", "ece4e0", "b4b2c6", 0.3, 1.5, 0, -0.18, "ffffff", "dcd0d8" }, -- the flying bank: its light is baked into the models
	[7] = { 15.4, 3.1, "aba4b6", "c8c0cc", "ffe4c8", "b9a4c4", 0.22, 0.7, 0, 0.1, "ffffff", "ead2c8" },
}
local function light(n)
	local k = SKY[n]
	Lighting.ClockTime, Lighting.Brightness, Lighting.ExposureCompensation = k[1], k[2], k[10]
	Lighting.Ambient, Lighting.OutdoorAmbient = hex(k[3]), hex(k[4])
	Lighting.EnvironmentDiffuseScale = if n == 8 then 0.3 else 0.75
	local a = Lighting:FindFirstChildOfClass("Atmosphere")
	local want = if n == 5 or n == 1 then "Night" elseif n == 4 or n == 7 or n == 8 then "Morning" else "Sunset"
	local sky = Lighting:FindFirstChildOfClass("Sky")
	if Ids.SKY and Ids.SKY[want] and (not sky or sky.Name ~= want) then -- our own painted skies
		if sky then sky:Destroy() end
		sky = Instance.new("Sky")
		sky.Name = want
		for k, id in pairs(Ids.SKY[want]) do sky["Skybox" .. k] = id end
		sky.CelestialBodiesShown, sky.StarCount = false, 0
		sky.Parent = Lighting
	end
	local land = if sky then nil else workspace:FindFirstChildOfClass("Terrain")
	if land then
		local c = land:FindFirstChildOfClass("Clouds")
		if not c then c = Instance.new("Clouds") c.Parent = land end
		c.Cover, c.Density, c.Color = if n == 5 then 0.45 else 0.62, 0.55, hex(k[11])
	end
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
-- what big plain surfaces are made of in each mission: walls, then floors
local FEEL, here = { gala = { Mat.Plaster, Mat.Marble }, chase = { Mat.Rock, Mat.Asphalt }, runway = { Mat.Concrete, Mat.Concrete }, belly = { Mat.Metal, Mat.Metal }, roof = { Mat.Metal, Mat.Metal }, planes = { Mat.Metal, Mat.Metal }, captain = { Mat.Wood, Mat.Fabric }, jack = { Mat.SmoothPlastic, Mat.Metal } }, nil
-- cloth in the flying bank: the carpet and the seats
local CLOTH = { ["4a3b4c"] = true, ["8e3038"] = true, ["27405c"] = true, ["2f4d6e"] = true, ["3a5d84"] = true }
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
	if k == 2 and math.min(w, h, d) > 0.9 then -- a crate
		local m = Rig.mesh("CRATE", parent, V(w, h, d) * S)
		if m then m.CFrame = at p.Transparency = 1 p.CastShadow = false return end
	elseif k == 7 and h > 2 then -- a shipping container
		local long = w > d
		local m = Rig.mesh("W.container", parent, V(if long then w else d, h, if long then d else w) * S)
		if m then m.CFrame = at * A(0, if long then 0 else math.pi / 2, 0) m.Color = p.Color m.Material = Mat.Metal p.Transparency = 1 p.CastShadow = false return end
	end
	p.CastShadow = big > 0.4
	if here and big > 5 and (k == 0 or k == 1 or k == 8) and (math.max(h, math.min(w, d)) > 2.4) then p.Material = if h < math.min(w, d) * 0.5 then here[2] else here[1] end
	if here and here == FEEL.jack then
		if CLOTH[c] then p.Material = Mat.Fabric p.Reflectance = 0 elseif k == 1 and (c == "e8b13a" or c == "ffc64a") then p.Reflectance = 0.18 end
	end
	if k == 4 then p.CastShadow = false if big > 1 and big < 5 then local l = Instance.new("PointLight") l.Color, l.Range, l.Brightness = p.Color, if here == FEEL.jack then 26 else 16, if here == FEEL.jack then 0.5 else 0.22 l.Shadows = false l.Parent = p end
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
	here = FEEL[W.id]
	local fine = W.id == "jack" and Bank.has()
	G.fine = fine
	if fine then Bank.build(W, home) end
	if not fine then for i = 0, W.boxes.n - 1 do local b = W.boxes[i] box(home(b.gn), (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2, b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0, b.c, b.k, none, not b.ghost) end end
	for i = 0, if fine then -1 else W.decor.n - 1 do
		local b = W.decor[i]
		if W.id == "chase" and b.w == 1 and b.h == 4 and b.c == "#5a3424" then -- a palm tree by the road
			local m, off = Rig.mesh("W.palm", home(b.gn))
			if m then m.Size *= 1.35 m.CFrame = CFrame.new(b.x * S, (b.y - 2.4) * S, b.z * S) * A(0, b.z * 1.7, 0) * CFrame.new(off.Position * 1.35) continue end
		elseif W.id == "chase" and b.w > 3.39 and b.w < 3.41 and Rig.has("W.palm") then continue end
		box(home(b.gn), b.x, b.y, b.z, b.w, b.h, b.d, b.c, b.k, A(b.rx, b.ry, b.rz), false) if i % 300 == 299 then task.wait() end
	end
	-- the parts that move together (doors, planes, Goliath)
	for gn, f in pairs(fold) do if gn ~= "" then local l, c, o = {}, {}, {} for _, p in ipairs(f:GetDescendants()) do if p:IsA("BasePart") then table.insert(l, p) table.insert(c, p.CFrame) table.insert(o, p.CFrame) end end G.groups[gn] = { parts = l, from = c, to = o, x = 0, y = 0, z = 0 } end end
	light(if fine then 8 else W.sky)
	for i = 0, if fine then -1 else W.lamps.n - 1 do
		local q = W.lamps[i]
		local p = part(folder, V(1, 1, 1), CFrame.new(q[0] * S, q[1] * S, q[2] * S), "ffffff", Mat.SmoothPlastic, false)
		p.Transparency = 1
		local l = Instance.new("PointLight")
		l.Color, l.Range, l.Brightness, l.Shadows = hex(string.gsub(q[3], "#", "")), 46, 0.42, false
		l.Parent = p
		table.insert(G.puffs, { lamp = l })
	end
	local k = SKY[if fine then 8 else W.sky]
	local id = W.id
	if W.signs then -- the name painted on its side
		for i = 0, W.signs.n - 1 do
			local q = W.signs[i]
			local at = V(q.x, q.y, q.z) * S
			local p = part(folder, V(q.w, q.h, 0.02) * S, CFrame.lookAt(at, at + V(q.side, 0, 0)), "ffffff", Mat.SmoothPlastic, false)
			p.Transparency, p.CastShadow = 1, false
			local g = Instance.new("SurfaceGui")
			g.Face, g.SizingMode, g.PixelsPerStud, g.LightInfluence = Enum.NormalId.Front, Enum.SurfaceGuiSizingMode.PixelsPerStud, 20, 1
			g.Parent = p
			local t = Instance.new("TextLabel")
			t.Size, t.BackgroundTransparency, t.Text, t.TextScaled, t.Font, t.TextColor3 = UDim2.fromScale(1, 1), 1, q.t, true, Enum.Font.GothamBlack, hex("c8452f")
			t.Parent = g
		end
	end
	if W.vents then -- loose papers that fly to the nearest hole
		G.papers, G.paperCf = {}, {}
		for i = 1, 70 do local p = part(folder, V(0.26, 0.36, 0.02) * S, CFrame.new(0, -5000, 0), if i % 4 == 0 then "9cc48e" else "fff8ea", Mat.SmoothPlastic, false) p.CastShadow = false G.papers[i] = p G.paperCf[i] = p.CFrame end
		G.paper = {} for i = 1, 70 do G.paper[i] = { y = -900, x = 0, z = 0, vx = 0, vy = 0, vz = 0, t = -math.random() * 2, r = math.random() * 6 } end
	end
	if id == "runway" then
		for i = 0, 25 do local a, r = i / 26 * 6.283, 420 + i * 37 % 90 part(folder, V(120 + i * 31 % 70, 50 + i * 53 % 60, 50) * S, CFrame.new(math.sin(a) * r * S, 4 * S, (math.cos(a) * r - 120) * S) * A(0, a, 0), if i % 2 == 1 then "6b4a80" else "7c5488", Mat.SmoothPlastic, false) end
		for x = -1, 1 do for z = -1, 1 do part(folder, V(600, 1, 600) * S, CFrame.new(x * 600 * S, -1.7 * S, (z * 600 - 120) * S), "6a5a78", Mat.Ground, false) end end
	elseif id == "gala" or id == "chase" or W.fall then -- the sea
		local y = if W.fall then -2300 else -24
		G.sea = {}
		for x = -2, 2 do for z = -2, 2 do local p = part(folder, V(680, 2, 680) * S, CFrame.new(x * 680 * S, y * S, z * 680 * S), if id == "gala" then "101a48" else "2f8fae", Mat.SmoothPlastic, false) p.Reflectance = if id == "gala" then 0.25 else 0.12 p.CastShadow = false table.insert(G.sea, { p, x * 680, z * 680, y }) end end
	elseif not W.inside then -- a sea of cloud, always rushing past
		G.sea = {}
		if fine then -- one floor of cloud that reaches the horizon
			local p = part(folder, V(2040, 6, 2040), CFrame.new(), k[12], Mat.SmoothPlastic, false)
			p.CastShadow = false
			local m = Instance.new("BlockMesh") m.Scale = V(24, 1, 24) m.Parent = p
			table.insert(G.sea, { p, 0, 0, -58 })
		else
		for x = -2, 2 do for z = -2, 2 do local p = part(folder, V(680, 2, 680) * S, CFrame.new(), k[12], Mat.SmoothPlastic, false) p.CastShadow = false table.insert(G.sea, { p, x * 680, z * 680, -58 }) end end
		end
		for i = 1, 74 do
			local w = 40 + math.random() * 80
			if Bank.cloud then -- a painted cloud that always faces you
				local near = i > 62
				w = if near then w * 0.5 else w * 0.62
				local p = part(folder, V(1, 1, 1), CFrame.new(), "ffffff", Mat.SmoothPlastic, false)
				p.Transparency, p.CastShadow = 1, false
				local b = Instance.new("BillboardGui")
				b.Size, b.LightInfluence, b.MaxDistance, b.Brightness = UDim2.fromScale(w * 1.5 * S, w * 1.5 * S), 0, 6000, 1
				local m = Instance.new("ImageLabel")
				m.Size, m.BackgroundTransparency, m.Image = UDim2.fromScale(1, 1), 1, "rbxassetid://" .. Bank.cloud[i % #Bank.cloud + 1]
				m.ImageColor3, m.ImageTransparency = hex(k[11]):Lerp(hex(k[12]), (i % 5) / 8), if near then 0.5 else 0.2
				m.Parent = b
				b.Parent = p
				table.insert(G.puffs, { p = p, x = (math.random() - 0.5) * 900, y = if near then -24 + math.random() * 6 else -60 + w * 0.42, z = math.random() * 900 - 700, near = near })
				continue
			end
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
local function papers(G, W, px, pz, cam, dt)
	local v = W.vents[0]
	for i = 1, W.vents.n - 1 do if math.abs(W.vents[i][2] - pz) < math.abs(v[2] - pz) then v = W.vents[i] end end
	for i, a in ipairs(G.paper) do
		a.t += dt
		if not a.on and a.t > 0 then a.on = true a.x, a.y, a.z = (math.random() - 0.5) * 5, -4.7 + math.random() * 2.8, math.clamp(v[2] + (math.random() - 0.5) * 26, -57, 14) a.vx, a.vy, a.vz = 0, 0, 0 end
		if a.on then
			local out = a.y > -0.6 or a.x < -4.4
			local x, y, z = v[0] - a.x, v[1] - a.y, v[2] - a.z
			local d = math.sqrt(x * x + y * y + z * z) + 0.1
			local k = if out then 0 else (if d < 6 then 46 else 14) / d * dt
			a.vx += x * k + math.sin(a.t * 7 + i) * dt * 8
			a.vy += y * k + math.cos(a.t * 6 + i * 2) * dt * 7 + (if out then dt * 3 else 0)
			a.vz += z * k + (if out then 70 * dt else 0)
			if not out then local w = 1 - dt * 1.4 a.vx *= w a.vy *= w a.vz *= w end
			a.x += a.vx * dt a.y += a.vy * dt a.z += a.vz * dt
			if not out then a.y = math.max(a.y, -4.85) end
			if a.t > 6 or a.z > 44 then a.on = false a.t = -math.random() * 1.2 a.y = -900 end
		end
		local at = V(a.x * S, a.y * S, a.z * S)
		G.paperCf[i] = if (at - cam).Magnitude < 2.2 then CFrame.new(0, -5000, 0) else CFrame.new(at) * A(a.t * 5 + a.r, a.t * 3, a.r + a.t * 4)
	end
	workspace:BulkMoveTo(G.papers, G.paperCf, Enum.BulkMoveMode.FireCFrameChanged)
end
function M.frame(G, W, cx, cy, cz, dt)
	if G.papers and W.vents.n > 0 then papers(G, W, cx, cz, workspace.CurrentCamera.CFrame.Position, dt) end
	for gn, g in pairs(G.groups) do
		local q = W.groups[gn]
		if q and (q.x ~= g.x or q.y ~= g.y or q.z ~= g.z) then
			g.x, g.y, g.z = q.x, q.y, q.z
			local o = V(q.x * S, q.y * S, q.z * S)
			for i, c in ipairs(g.from) do g.to[i] = c + o end
			workspace:BulkMoveTo(g.parts, g.to, Enum.BulkMoveMode.FireCFrameChanged)
		end
	end
	if G.sea then local gx, gz = math.floor(cx / 200) * 200, math.floor(cz / 200) * 200 if gx ~= G.gx or gz ~= G.gz or W.fall or G.rise then G.gx, G.gz = gx, gz for _, s in ipairs(G.sea) do s[1].CFrame = CFrame.new((s[2] + gx) * S, (if W.fall then G.seaY or s[4] else s[4] + (G.rise or 0)) * S, (s[3] + gz) * S) end end end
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
