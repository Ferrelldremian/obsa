--!native
--!optimize 2
-- Builds Blackpine: the ground, the roads, the forest and every building
local Shared = game:GetService("ReplicatedStorage"):WaitForChild("Shared")
local D, M = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make"))
local V, W, T = Vector3.new, workspace, workspace.Terrain
local noise, floor, sqrt, clamp = math.noise, math.floor, math.sqrt, math.clamp
local G = { homes = {}, atms = {}, gems = {}, keep = {}, parks = {} }
local LINES = table.clone(D.ROADS) table.insert(LINES, D.RAIL) -- everything the land has to be flat for
local HALF, N = D.HALF, D.HALF * 2 / 4 -- one column every 4 studs
local ground, roadD = table.create(N * N, 0), table.create(N * N, 1e6)
local world = Instance.new("Folder") world.Name = "World"
local trees = Instance.new("Folder") trees.Name = "Trees"
G.folder = world
local function idx(i, k) return (i - 1) * N + k end
local function smooth(t) t = clamp(t, 0, 1) return t * t * (3 - 2 * t) end
function G.H(x, z) -- how high the ground is
	local a, b = clamp((x + HALF) / 4 + 0.5, 1, N - 1), clamp((z + HALF) / 4 + 0.5, 1, N - 1)
	local i, k = floor(a), floor(b)
	local u, v = a - i, b - k
	local p, q, r, s = ground[idx(i, k)], ground[idx(i + 1, k)], ground[idx(i, k + 1)], ground[idx(i + 1, k + 1)]
	return (p * (1 - u) + q * u) * (1 - v) + (r * (1 - u) + s * u) * v
end
---------------------------------------------------------------- the shape of the land
local function shape()
	-- the land follows the roads: every place takes its height from the roads around it
	local C = 33 -- a coarse net, 80 studs wide
	local step = HALF * 2 / (C - 1)
	local net, pts = {}, {}
	for _, r in ipairs(LINES) do for i, p in ipairs(D.line(r)) do if i % 3 == 1 then table.insert(pts, p) end end end
	for a = 1, C do net[a] = {} for b = 1, C do
		local x, z = -HALF + (a - 1) * step, -HALF + (b - 1) * step
		local s, t = 0, 0
		for _, p in ipairs(pts) do local d = (p.X - x) ^ 2 + (p.Z - z) ^ 2 + 400 local q = 1 / (d * d) s += p.Y * q t += q end
		net[a][b] = s / t
	end end
	local lx, lz, lr = D.LAKE[1], D.LAKE[2], D.LAKE[3]
	for i = 1, N do
		local x = -HALF + (i - 0.5) * 4
		for k = 1, N do
			local z = -HALF + (k - 0.5) * 4
			local fa, fb = (x + HALF) / step + 1, (z + HALF) / step + 1
			local a, b = math.min(floor(fa), C - 1), math.min(floor(fb), C - 1)
			local u, v = smooth(fa - a), smooth(fb - b)
			local h = (net[a][b] * (1 - u) + net[a + 1][b] * u) * (1 - v) + (net[a][b + 1] * (1 - u) + net[a + 1][b + 1] * u) * v
			ground[idx(i, k)] = h
		end
	end
	-- how far every column is from a road, and how high that road is there
	local roadY = table.create(N * N, 0)
	for _, r in ipairs(LINES) do
		local extra = r.w / 2 - 20
		for _, p in ipairs(D.line(r)) do
			local ci, ck = floor((p.X + HALF) / 4) + 1, floor((p.Z + HALF) / 4) + 1
			for i = math.max(1, ci - 34), math.min(N, ci + 34) do for k = math.max(1, ck - 34), math.min(N, ck + 34) do
				local dx, dz = -HALF + (i - 0.5) * 4 - p.X, -HALF + (k - 0.5) * 4 - p.Z
				local d, at = sqrt(dx * dx + dz * dz) - extra, idx(i, k)
				if d < roadD[at] then roadD[at], roadY[at] = d, p.Y end
			end end
		end
	end
	local pads = {}
	for _, p in pairs(D.PLACES) do if p[4] > 0 then table.insert(pads, p) end end
	for i = 1, N do
		local x = -HALF + (i - 0.5) * 4
		for k = 1, N do
			local z = -HALF + (k - 0.5) * 4
			local at = idx(i, k)
			local h, d, r = ground[at], roadD[at], sqrt(x * x + z * z)
			local far = clamp((d - 30) / 220, 0, 1)
			local wild = noise(x / 210, z / 210, 3.7) * 34 + noise(x / 70, z / 70, 9.1) * 9 + noise(x / 26, z / 26, 1.3) * 2.2
			h += wild * (0.12 + 0.88 * far) + far * 10
			local north = clamp((-z - 150) / 500, 0, 1)
			h += north * far * (26 + 42 * math.abs(noise(x / 160, z / 160, 5.5)))
			if r > 1010 then local e = (r - 1010) / 270 local ridge = 1 - math.abs(noise(x / 190, z / 190, 2.2)) * 1.5 h += e ^ 1.35 * (120 + 190 * ridge) * clamp((d - 26) / 90, 0, 1) end
			local ld = sqrt((x - lx) ^ 2 + (z - lz) ^ 2) + noise(x / 50, z / 50, 7) * 26
			if ld < lr + 70 then local t = smooth((ld - lr) / 70) local bed = D.WATER + 1.5 - 17 * smooth((lr - ld) / 90) h = bed * (1 - t) + h * t end
			for _, p in ipairs(pads) do
				local e = sqrt((x - p[1]) ^ 2 + (z - p[2]) ^ 2) - p[4]
				if e < 60 then local t = smooth(e / 60) h = (p[3] - 0.4) * (1 - t) + h * t end
			end
			if d < 78 then local t = smooth((d - 24) / 54) h = (roadY[at] - 1) * (1 - t) + h * t end
			ground[at] = h
		end
	end
end
local function sculpt() -- into Roblox terrain, in blocks of 64 studs
	local E = Enum.Material
	for m, c in pairs({ Grass = { 106, 110, 50 }, LeafyGrass = { 66, 80, 42 }, Ground = { 92, 78, 58 }, Rock = { 92, 95, 102 }, Snow = { 232, 238, 246 }, Mud = { 88, 74, 58 }, Sand = { 140, 126, 98 }, Slate = { 92, 92, 96 } }) do T:SetMaterialColor(E[m], Color3.fromRGB(c[1], c[2], c[3])) end
	T.WaterColor, T.WaterTransparency, T.WaterReflectance, T.WaterWaveSize = Color3.fromRGB(38, 66, 74), 0.35, 0.7, 0.12
	local air, grass, leafy, dirt, rock, snow, sand, water = E.Air, E.Grass, E.LeafyGrass, E.Ground, E.Rock, E.Snow, E.Sand, E.Water
	local lx, lz, lr = D.LAKE[1], D.LAKE[2], D.LAKE[3]
	for ci = 0, N / 16 - 1 do
		for ck = 0, N / 16 - 1 do
			local lo, hi = 1e9, -1e9
			for i = 1, 16 do for k = 1, 16 do local h = ground[idx(ci * 16 + i, ck * 16 + k)] lo, hi = math.min(lo, h), math.max(hi, h) end end
			local x0, z0 = -HALF + ci * 64, -HALF + ck * 64
			local lake = sqrt((x0 + 32 - lx) ^ 2 + (z0 + 32 - lz) ^ 2) < lr + 110
			if lake then hi = math.max(hi, D.WATER) end
			local base = floor((lo - 14) / 4) * 4
			local tall = math.ceil((hi + 4 - base) / 4) local low = 2 -- Roblox draws the ground 2 studs above the numbers written, so they are written 2 lower (water is not)
			local mats, occ = table.create(16), table.create(16)
			for i = 1, 16 do
				local ma, oc = table.create(tall), table.create(tall)
				for y = 1, tall do ma[y], oc[y] = table.create(16, air), table.create(16, 0) end
				for k = 1, 16 do
					local gi, gk = ci * 16 + i, ck * 16 + k
					local h, d = ground[idx(gi, gk)], roadD[idx(gi, gk)]
					local x, z = x0 + i * 4 - 2, z0 + k * 4 - 2
					local e = ground[idx(math.min(N, gi + 1), gk)] - h local f = ground[idx(gi, math.min(N, gk + 1))] - h
					local steep = sqrt(e * e + f * f) / 4
					local n = noise(x / 40, z / 40, 4.4)
					local top = steep > 0.85 and rock or h > 232 + n * 26 and snow or lake and h < D.WATER + 3 and sand or (d < 27 or steep > 0.6 or n > 0.42) and dirt or n < -0.12 and leafy or grass
					for y = 1, tall do
						local b = base + (y - 1) * 4
						local q = clamp((h - low - b) / 4, 0, 1)
						if q > 0 then oc[y][k] = q ma[y][k] = h - b > 9 and rock or top
						elseif lake and b < D.WATER then oc[y][k] = clamp((D.WATER - b) / 4, 0, 1) ma[y][k] = water end
						if lake and q > 0 and q < 1 and b + 4 <= D.WATER + 0.1 then oc[y][k] = 1 end
					end
				end
				mats[i], occ[i] = ma, oc
			end
			T:WriteVoxels(Region3.new(V(x0, base, z0), V(x0 + 64, base + tall * 4, z0 + 64)), 4, mats, occ)
		end
		task.wait()
	end
end
---------------------------------------------------------------- roads
local function pave()
	local f = Instance.new("Folder") f.Name = "Roads" f.Parent = world
	for ri, r in ipairs(D.ROADS) do
		local pts, n = D.line(r), #D.line(r)
		local lift = -0.05 * (ri - 1)
		local walk = 0
		local function edgeAt(i, o) -- a point beside the middle of the road, so that painted lines meet exactly in bends
			local a, b = pts[r.loop and (i - 2) % n + 1 or math.max(1, i - 1)], pts[r.loop and i % n + 1 or math.min(n, i + 1)]
			local k = b - a k = V(k.X, 0, k.Z).Unit
			return pts[(i - 1) % n + 1] + V(-k.Z, 0, k.X) * o
		end
		local function paint(i, j, o, w, c) local a, b = edgeAt(i, o), edgeAt(j, o) M.part(f, CFrame.lookAt((a + b) / 2, b) * CFrame.new(0, lift + 0.1, 0), V(w, 0.3, (b - a).Magnitude + 0.1), c, "s", nil, false) end
		local by = r.straight and 2 or 1 -- short pieces, because the roads bend uphill
		for i = 1, r.loop and n or n - 1, by do
			local a, b = pts[i], pts[r.loop and (i + by - 1) % n + 1 or math.min(n, i + by)]
			local c = pts[r.loop and (i + by * 2 - 1) % n + 1 or math.min(n, i + by * 2)]
			local l = (b - a).Magnitude
			if l > 1 then
				local cf = CFrame.lookAt((a + b) / 2, b)
				local bend = (c - b).Magnitude > 1 and math.acos(clamp((b - a).Unit:Dot((c - b).Unit), -1, 1)) or 0
				local over = math.min(9, r.w * math.tan(bend / 2)) + 0.6
				local up = lift + (floor(i / by) % 2) * 0.02
				M.part(f, cf * CFrame.new(0, up - 1, 0), V(r.w, 2, l + over), i % 7 == 0 and "3d4148" or "41454c", "a").Name = "Road"
				if ri == 1 then for s = -1, 1, 2 do M.part(f, cf * CFrame.new(s * (r.w / 2 + 1.7), up - 1.12, 0), V(3.6, 2, l + 0.8), "5d584e", "p").Name = "Road" end end -- gravel beside it
				local town = b.Z > 540 and math.abs(b.X) < 270
				local j = r.loop and (i + 1) % n + 1 or math.min(n, i + by)
				if ri == 1 then if i % 2 == 1 then for s = -1, 1, 2 do paint(i, j, s * 0.5, 0.34, "d09a24") paint(i, j, s * (r.w / 2 - 2.4), 0.4, "d2d2cc") end end
				elseif floor(i / 2) % 2 == 0 then paint(i, j, 0, 0.42, "c79a2e") end
				-- a rail where the land falls away
				if not town and r.w >= 26 then
					for s = -1, 1, 2 do
						local o = cf * CFrame.new(s * (r.w / 2 + 30), 0, 0)
						local e = cf * CFrame.new(s * (r.w / 2 + 1.4), 0, 0)
						if G.H(o.X, o.Z) < o.Y - 5.5 and G.H(e.X, e.Z) < e.Y + 1 then
							local near = true
							for j, q in ipairs(D.ROADS) do if j ~= ri then local dd = D.near(e.X, e.Z, j) if dd < q.w / 2 + 6 then near = false end end end
							if near then
								M.part(f, e * CFrame.new(0, 2.1, 0), V(0.3, 1.1, l + 0.8), "a9adb0", "m") M.part(f, e * CFrame.new(0, 0.6, 0), V(0.5, 3, 0.5), "6d6f70", "m", nil, false)
							end
						end
					end
				end
				-- poles and wires along the big road
				walk += l
				if ri == 1 and walk > 118 then
					walk = 0
					local p = cf * CFrame.new(-(r.w / 2 + 9), 0, 0)
					local g = CFrame.new(p.X, G.H(p.X, p.Z), p.Z) * cf.Rotation
					local up2 = CFrame.lookAt(g.Position, g.Position + V(cf.LookVector.X, 0, cf.LookVector.Z))
					if not town then
						M.part(f, up2 * CFrame.new(0, 15, 0), V(1, 34, 1), "4c3a2a", "l", "Post") M.part(f, up2 * CFrame.new(0, 29, 0), V(9, 0.6, 0.6), "4c3a2a", "l", nil, false)
						if G.wire then for s = -1, 1 do local a2, b2 = (G.wire * CFrame.new(s * 3.8, 29.5, 0)).Position, (up2 * CFrame.new(s * 3.8, 29.5, 0)).Position local mid = (a2 + b2) / 2 - V(0, 2.4, 0) for _, w in ipairs({ { a2, mid }, { mid, b2 } }) do M.part(f, CFrame.lookAt((w[1] + w[2]) / 2, w[2]), V(0.12, 0.12, (w[2] - w[1]).Magnitude), "17181a", "s", nil, false).CastShadow = false end end end
						G.wire = up2
					else G.wire = nil end
				end
			end
		end
		task.wait()
	end
end
---------------------------------------------------------------- the forest: a trunk is real, the needles are drawn by every screen
local function forest()
	local r = Random.new(41)
	local n, tries = 0, 0
	while n < 3300 and tries < 30000 do
		tries += 1
		local x, z = r:NextNumber(-1190, 1190), r:NextNumber(-1190, 1190)
		local at = idx(floor((x + HALF) / 4) + 1, floor((z + HALF) / 4) + 1)
		local h, d = ground[at], roadD[at]
		local thick = noise(x / 130, z / 130, 8.8) + 0.25 + (z < -150 and 0.2 or 0)
		local edge = d > 33 and d < 62 -- the road runs through the trees
		if d > 33 and h < 330 and h > D.WATER + 4 and r:NextNumber() < (edge and math.max(0.55, thick * 1.7) or thick * 1.5) then
			local ok = true
			for _, p in pairs(D.PLACES) do if p[4] > 0 and (x - p[1]) ^ 2 + (z - p[2]) ^ 2 < (p[4] + 8) ^ 2 then ok = false break end end if ok then for _, q in ipairs(G.keep) do if (x - q.X) ^ 2 + (z - q.Z) ^ 2 < 200 then ok = false break end end end
			local s = G.H(x + 3, z) - G.H(x - 3, z) local t = G.H(x, z + 3) - G.H(x, z - 3)
			if ok and s * s + t * t < 45 then
				n += 1
				local k = r:NextNumber(0.8, 1.75)
				M.part(trees, CFrame.new(x, h + 6 * k, z), V(1.5 * k, 15 * k, 1.5 * k), "382b22", "l", "Post").Name = "Tree"
			end
		end
	end
	local rocks = 0
	for _ = 1, 900 do
		local x, z = r:NextNumber(-1100, 1100), r:NextNumber(-1100, 1100)
		local d = roadD[idx(floor((x + HALF) / 4) + 1, floor((z + HALF) / 4) + 1)]
		if rocks < 170 and d > 36 and (z < 0 or r:NextNumber() < 0.3) and G.H(x, z) > D.WATER then
			local ok = true for _, p in pairs(D.PLACES) do if p[4] > 0 and (x - p[1]) ^ 2 + (z - p[2]) ^ 2 < (p[4] + 6) ^ 2 then ok = false break end end
			if ok then rocks += 1 local s = r:NextNumber(3, 11) M.part(world, CFrame.new(x, G.H(x, z) + s * 0.12, z) * CFrame.Angles(r:NextNumber(-0.5, 0.5), r:NextNumber(0, 6), r:NextNumber(-0.5, 0.5)), V(s * 1.4, s, s * 1.1), "6b6864", "r", r:NextNumber() < 0.5 and "Wedge" or nil) end
		end
	end
end
---------------------------------------------------------------- houses
local GLASS = "2a3640"
-- a building you can walk into. Its front looks to -z. o: w, d, h, wall, mat, trim, sign, signc, back, roof ("flat" or a colour for a gable), door
local function shop(cf, o)
	local b = M.at(world, cf)
	local w, d, h, t = o.w, o.d, o.h or 12, 0.8
	local c, mat, trim = o.wall, o.mat or "c", o.trim or "3b3d40"
	local door = o.door or 7
	b(0, 0.15, 0, w, 0.5, d, o.floor or "5e5a54", o.fm or "t") -- floor
	b(0, h / 2, d / 2 - t / 2, w, h, t, c, mat)
	for s = -1, 1, 2 do
		b(s * (w / 2 - t / 2), h / 2, 0, t, h, d, c, mat)
		local side = (w - door) / 2 -- front: low wall, window, high wall
		local x = s * (door / 2 + side / 2)
		if o.blind then b(x, h / 2, -d / 2 + t / 2, side, h, t, c, mat) else
			b(x, 1.6, -d / 2 + t / 2, side, 3.2, t, c, mat) b(x, (h + 8.6) / 2, -d / 2 + t / 2, side, h - 8.6, t, c, mat) b(x, 5.9, -d / 2 + t / 2, side, 5.4, 0.25, GLASS, "g").Name = o.home and "Win" or "Glass"
			for k = 0, 2 do b(x - side / 2 + side * k / 2, 5.9, -d / 2 + t / 2, 0.35, 5.4, 0.6, trim, "m") end
		end
	end
	b(0, (h + 9) / 2, -d / 2 + t / 2, door, h - 9, t, c, mat)
	if o.gable then
		local a = math.atan2(o.rise or 6, d / 2 + 1.5) local l = (d / 2 + 1.5) / math.cos(a)
		for s = -1, 1, 2 do b(0, h + (o.rise or 6) / 2, s * (d / 4 + 0.7), w + 3, 0.6, l, o.gable, "r", 0, s * a) for e = -1, 1, 2 do b(e * (w / 2 - t / 2), h + (o.rise or 6) / 2 - 0.4, s * d / 4, t, (o.rise or 6) - 0.4, d / 2, c, mat, s > 0 and math.pi or 0, 0, 0, "Wedge") end end
	else
		b(0, h + 0.3, 0, w, 0.7, d, "4a4a4c", "c") for s = -1, 1, 2 do b(s * (w / 2 - 0.3), h + 1.1, 0, 0.8, 1.4, d + 0.4, trim, "c") b(0, h + 1.1, s * (d / 2 - 0.2), w, 1.4, 0.8, trim, "c") end
		b(w * 0.25, h + 1.8, d * 0.2, 4, 2.4, 4, "80858a", "m")
	end
	if o.sign then local p = b(0, h - (o.gable and 1.6 or 0.6), -d / 2 - 0.35, math.min(w - 2, #o.sign * 1.75 + 3), 3, 0.5, o.back or "1d2126", "s", 0, 0, 0, nil, false) M.words(p, Enum.NormalId.Front, o.sign, o.signc or "f2e9d2") p.Name = "Sign" end
	if o.home then for s = -1, 1, 2 do for k = -1, 1, 2 do b(s * (w / 2 + 0.05), 5.9, k * d * 0.25, 0.2, 4.4, 4.6, GLASS, "s", 0, 0, 0, nil, false).Name = "Win" b(s * (w / 2 + 0.1), 3.5, k * d * 0.25, 0.4, 0.4, 5.4, trim, "s", 0, 0, 0, nil, false) end end b(w * 0.2, 5.9, d / 2 + 0.05, 5, 4.4, 0.2, GLASS, "s", 0, 0, 0, nil, false).Name = "Win" end
	b(0, h - 0.5, 0, w * 0.5, 0.2, 1, "fff1d8", "n", 0, 0, 0, nil, false)
	M.light(world, (cf * CFrame.new(0, h - 2, 0)).Position, "ffdfb0", math.max(w, d) * 0.9, 0.9)
	return b
end
local function road(x, z) local _, r, i = D.near(x, z) return D.line(r)[i] end
local function facing(k, dx, dz, look) local at = D.at(k, dx, dz) local p = look or road(at.X, at.Z) return CFrame.lookAt(at, V(p.X, at.Y, p.Z)) end
local function lamp(at, a) local b = M.at(world, CFrame.new(at) * CFrame.Angles(0, a or 0, 0)) b(0, 9, 0, 0.5, 18, 0.5, "33363a", "m", 0, 0, 0, "Post") b(0, 18, -2.2, 0.4, 0.4, 5, "33363a", "m", 0, 0, 0, nil, false) local p = b(0, 17.7, -4.4, 1, 0.3, 1.6, "ffe2b0", "n", 0, 0, 0, nil, false) p.Name = "Lamp" local l = Instance.new("SpotLight") l.Face, l.Angle, l.Range, l.Brightness, l.Color, l.Enabled, l.Parent = Enum.NormalId.Bottom, 120, 40, 1.6, M.hex("ffdca8"), false, p end
local function crate(b, x, y, z, s, c, a) b(x, y + s / 2, z, s, s, s, c or "8a6a42", "w", a or 0) b(x, y + s / 2, z, s + 0.1, s * 0.16, s + 0.1, "5b442a", "w", a or 0) end
local function barrel(b, x, z, c, y) b(x, (y or 0) + 1.9, z, 2.6, 3.8, 2.6, c, "m", 0, 0, 0, "Post") b(x, (y or 0) + 1.9, z, 2.7, 0.3, 2.7, "2a2c2f", "m", 0, 0, 0, "Post", false) end
local function town()
	local face = function(k) return CFrame.lookAt(D.at(k), D.at(k) + V(0, 0, 1)) end
	local back = function(k) return CFrame.lookAt(D.at(k), D.at(k) - V(0, 0, 1)) end
	-- Marlow's diner
	local b = shop(face("diner"), { w = 46, d = 30, h = 12, wall = "c9c2b0", mat = "m", trim = "8f2f2a", sign = "MARLOW'S DINER", signc = "ffce6b", back = "6e1f1c", floor = "b9b2a4", fm = "s" })
	b(0, 2, 5, 30, 3.4, 2, "8f2f2a", "s") b(0, 3.8, 5, 31, 0.3, 3, "d8d3c8", "o") for i = -3, 3 do b(i * 4, 1.4, 1.6, 1.5, 2.4, 1.5, "8f2f2a", "f", 0, 0, 0, "Post") end
	for i = -1, 1, 2 do b(i * 17, 1.6, -8, 6, 0.3, 4, "d8d3c8", "s") b(i * 17, 1.2, -11.5, 6, 2.4, 1.6, "8f2f2a", "f") b(i * 17, 1.2, -4.6, 6, 2.4, 1.6, "8f2f2a", "f") end
	b(0, 14.3, -15.4, 46, 0.35, 0.35, "ff6a4a", "n", 0, 0, 0, nil, false).Name = "Neon" b(0, 0.9, -15.3, 46, 0.25, 0.25, "5ad0ff", "n", 0, 0, 0, nil, false).Name = "Neon"
	-- the gun shop
	b = shop(face("guns"), { w = 40, d = 30, h = 13, wall = "6d5138", mat = "w", trim = "3a2b1e", sign = "DALE'S OUTFITTERS", signc = "f0d9a8", back = "2c2118", gable = "3a3530", floor = "5b4630", fm = "w" })
	b(0, 1.8, 6, 24, 3.4, 2.4, "4a3624", "w") b(0, 3.6, 6, 25, 0.25, 3, GLASS, "g") for i = -4, 4 do b(i * 3.6, 7.6, 14, 0.35, 0.5, 4, "1c1d20", "m", 0, 1.571) b(i * 3.6, 6, 14, 0.5, 1.6, 0.6, "5b3d22", "l") end b(0, 7, 14.4, 36, 7, 0.4, "4a3624", "w")
	-- the bank, with a vault at the back
	b = shop(face("bank"), { w = 54, d = 48, h = 17, wall = "b8ad98", mat = "c", trim = "8d8371", sign = "FIRST COUNTY BANK", signc = "e9dcb8", back = "3a3a34", floor = "8c8577", fm = "s", door = 9 })
	for i = -2, 2 do if i ~= 0 then b(i * 10.6, 8.4, -26, 2.6, 16.8, 2.6, "cfc5b0", "c", 0, 0, 0, "Post") end end b(0, 17.4, -26.2, 56, 1.6, 5, "cfc5b0", "c") b(0, 0.05, -28, 58, 0.5, 8, "a59b88", "c")
	b(-16, 2, -2, 18, 4, 2.4, "6b4a2e", "w") b(16, 2, -2, 18, 4, 2.4, "6b4a2e", "w") b(-16, 6, -2, 18, 4, 0.2, GLASS, "g") b(16, 6, -2, 18, 4, 0.2, GLASS, "g")
	b(-15.9, 8, 6, 21.6, 16, 1.4, "7c7466", "c") b(15.9, 8, 6, 21.6, 16, 1.4, "7c7466", "c") b(0, 13.4, 6, 15, 5.4, 1.4, "7c7466", "c")
	local v = b(0, 5.4, 5.6, 11, 11, 1.6, "6f757b", "d", 0, math.pi / 2, 0, "Post") v.Size = V(1.8, 11, 11) v.CFrame = face("bank") * CFrame.new(0, 5.5, 5.6) * CFrame.Angles(0, math.pi / 2, 0) v.Name = "Vault" G.vault, G.vaultAt = v, v.CFrame
	for i = 0, 7 do b(-24.5 + i * 7, 4, 22, 5.4, 7, 2, "5c6268", "m") end
	G.pile = {} for i, q in ipairs({ { -12, 12 }, { -4, 15 }, { 4, 15 }, { 12, 12 }, { -8, 18.6 }, { 8, 18.6 } }) do local p = b(q[1], 1.6, q[2], 4, 2.4, 2.6, "5f7f52", "f") p.Name = "Pile" G.pile[i] = p end
	-- the sheriff
	b = shop(face("police"), { w = 52, d = 32, h = 14, wall = "8a6f58", mat = "b", trim = "d8d2c2", sign = "COUNTY SHERIFF", signc = "ffe9b0", back = "22303f", floor = "7a7468", fm = "s" })
	b(-10, 2, 3, 16, 3.6, 2.4, "5b4630", "w") for i = 0, 6 do b(12 + i * 1.8, 6, 4, 0.3, 12, 0.3, "3a3d41", "m", 0, 0, 0, "Post") end b(-22, 12, -19, 0.6, 24, 0.6, "a9adb0", "m", 0, 0, 0, "Post") b(-19, 22, -19, 6, 3.4, 0.2, "7a2320", "f", 0, 0, 0, nil, false)
	b = shop(face("clinic"), { w = 40, d = 30, h = 13, wall = "d5d8d6", mat = "c", trim = "3f7a72", sign = "CLINIC", signc = "ffffff", back = "2f6a62", floor = "c8ccca", fm = "s" })
	for i = -1, 1 do b(i * 11, 1.6, 7, 5, 1.2, 9, "e6eae8", "f") b(i * 11, 2.6, 10.4, 4, 0.8, 2, "c8d8e8", "f") end
	b(16, 9, -15.5, 4, 1.2, 0.3, "ff5048", "n", 0, 0, 0, nil, false) b(16, 9, -15.5, 1.2, 4, 0.3, "ff5048", "n", 0, 0, 0, nil, false)
	-- Tess's garage: open front
	b = shop(face("garage"), { w = 48, d = 32, h = 14, wall = "5c6166", mat = "k", trim = "a34a1e", sign = "TESS'S GARAGE", signc = "ffb56b", back = "1d2126", door = 30, blind = true, floor = "4a4b4d", fm = "c" })
	b(-20, 2, 10, 5, 4, 9, "8f2f2a", "m") b(20, 3, 12, 6, 0.4, 7, "6b4a2e", "w") for i = 0, 3 do b(16 + i * 0.1, 1 + i * 1.1, -2, 3.2, 1, 3.2, "17181a", "s", 0, 0, 0, "Post") end b(0, 0.6, 2, 9, 0.5, 20, "caa12c", "d")
	-- cars for sale
	b = shop(back("cars"), { w = 62, d = 30, h = 14, wall = "d4d6d8", mat = "c", trim = "2f5a8f", sign = "RIDGE MOTORS", signc = "ffffff", back = "2f5a8f", door = 14, floor = "9a9c9e", fm = "s" })
	b = shop(back("store"), { w = 44, d = 30, h = 12, wall = "8f7a5c", mat = "w", trim = "4a3a28", sign = "GENERAL STORE", signc = "f5e6c4", back = "3f5a3a", floor = "6b5a44", fm = "w" })
	b(-12, 1.8, 0, 12, 3.4, 2.4, "5b4630", "w") for i = 0, 2 do b(8 + i * 5, 3, 4, 1.6, 6, 14, "7a6448", "w") for y = 0, 2 do b(8 + i * 5, 1.6 + y * 2, 4, 2.2, 1, 13, ({ "a8503a", "4a7a5a", "c9a13a" })[(i + y) % 3 + 1], "s") end end
	-- homes
	local r = Random.new(9)
	local walls = { "b7a98c", "7f8c86", "a3785a", "8d8f98", "c4b9a4", "6f7f6a", "9c6b5a" }
	local function home(cf, i) local w = r:NextNumber(30, 36) local h = shop(cf, { w = w, d = 26, h = 11, wall = walls[i % 7 + 1], mat = "w", trim = "e8e2d4", gable = ({ "3d3a38", "5a3a30", "3a4248" })[i % 3 + 1], rise = 7, floor = "6b5a44", fm = "w", door = 5, home = true }) h(0, 0.3, -16, w * 0.7, 0.6, 7, "7a6850", "w") for s = -1, 1, 2 do h(s * w * 0.33, 4.6, -19, 0.6, 9, 0.6, "e8e2d4", "w") end h(0, 9.4, -16, w * 0.74, 0.5, 7.6, "3d3a38", "r") h(w * 0.3, 17, 5, 3, 9, 3, "7a4a3a", "b") h(6, 1.2, 7, 7, 2.4, 3.4, "6a4a5a", "f") h(-w * 0.34, 1.8, 9.6, 3, 3.4, 2, "5b442a", "w") h(-w * 0.34, 4.2, 9.8, 2.6, 1.6, 0.3, "20242a", "s") table.insert(G.homes, cf * CFrame.new(-w * 0.34 + 1.5, 0.4, 6)) h(-w / 2 - 4, 0.9, -22, 0.4, 3.4, 0.4, "5b442a", "w") h(-w / 2 - 4, 2.9, -22, 1, 0.9, 1.7, "8f2f2a", "m") end
	local sp = Instance.new("SpawnLocation") sp.Anchored, sp.CanCollide, sp.Transparency, sp.Neutral, sp.Duration, sp.Size, sp.CFrame, sp.Parent = true, false, 1, true, 0, V(14, 1, 8), CFrame.new(60, 24.4, 594), world
	for i = 0, 6 do home(CFrame.lookAt(V(-216 + i * 72, 24, 744), V(-216 + i * 72, 24, 700)), i) end
	for i = 0, 3 do home(CFrame.lookAt(V(8 + i * 62, 24, 616), V(8 + i * 62, 24, 560)), i + 8) end
	-- water tower
	b = M.at(world, CFrame.new(-10, 24, 664)) for s = -1, 1, 2 do for e = -1, 1, 2 do b(s * 7, 20, e * 7, 1, 41, 1, "6d7276", "m", 0, e * -0.05, s * 0.05) end end
	b(0, 46, 0, 24, 14, 24, "9fb0b4", "m", 0, 0, 0, "Post") b(0, 54.5, 0, 25, 3, 25, "7d8c90", "m", 0, 0, 0, "Post") b(0, 57, 0, 15, 3, 15, "7d8c90", "m", 0, 0, 0, "Post")
	for i = 0, 1 do local p = b(0, 46, i == 0 and -12.1 or 12.1, 22, 6, 0.1, "9fb0b4", "s", i * math.pi, 0, 0, nil, false) p.Transparency = 1 M.words(p, Enum.NormalId.Front, "BLACKPINE", "2b3a40") end
	for x = -240, 240, 60 do if math.abs(x) > 5 then lamp(V(x, 24, 536), math.pi) end lamp(V(x + 30, 24, 584), 0) end
	for _, q in ipairs({ { -110, 539 }, { 30, 539 }, { -40, 581 }, { 120, 581 }, { 200, 581 } }) do b = M.at(world, CFrame.new(q[1], 24, q[2])) b(0, 1.2, 0, 6, 0.3, 1.8, "7a5a3a", "w") b(0, 2.4, q[2] < 560 and -0.9 or 0.9, 6, 1.4, 0.3, "7a5a3a", "w") end
	for s = -1, 1, 2 do M.part(world, CFrame.new(0, 24.05, 560 + s * 25), V(520, 0.7, 10), "8f8b84", "c") end
	b = M.at(world, CFrame.new(60, 24, 603)) b(0, 4.4, 0, 14, 0.4, 5, "2f5a8f", "m") for s = -1, 1, 2 do b(s * 6.6, 2.2, 2, 0.3, 4.6, 0.3, "33363a", "m") end b(0, 3, 2.3, 13, 3, 0.2, GLASS, "g") b(0, 1.1, 1.4, 11, 0.3, 1.8, "7a5a3a", "w") -- bus stop
end
local function places()
	-- petrol station
	local cf = facing("gas")
	local b = shop(cf * CFrame.new(0, 0, 24), { w = 46, d = 26, h = 12, wall = "d6d2c4", mat = "c", trim = "1f5b46", sign = "PUMP AND GO", signc = "ffe9a8", back = "1f5b46", floor = "a9a498", fm = "s" })
	G.till = { gas = cf * CFrame.new(12, 0, 29) } b(12, 1.8, 3, 12, 3.4, 2.4, "1f5b46", "s") b(12, 4, 3, 2, 1.2, 1.4, "22252a", "m") for i = 0, 2 do b(-16 + i * 6, 2.8, 2, 1.8, 5.6, 14, "8d9296", "m") for y = 0, 2 do b(-16 + i * 6, 1.4 + y * 1.9, 2, 2.4, 1, 13, ({ "c4452f", "3f7a9a", "d8b13a" })[(i + y) % 3 + 1], "s") end end
	b = M.at(world, cf) b(0, 0.1, -4, 60, 0.5, 34, "77766f", "c") b(0, 15, -6, 46, 1.8, 26, "e4e1d6", "s") b(0, 15, -6, 46.4, 0.9, 26.4, "1f5b46", "s") b(0, 14, -6, 30, 0.2, 14, "fff4dc", "n", 0, 0, 0, nil, false)
	M.light(world, (cf * CFrame.new(0, 11, -6)).Position, "fff0d0", 46, 1.4)
	for s = -1, 1, 2 do b(s * 15, 7.4, -6, 1.4, 14, 1.4, "c9c6bb", "m") b(s * 11, 0.6, -6, 4, 0.8, 14, "a9a69c", "c") for e = -1, 1, 2 do b(s * 11, 3.4, -6 + e * 3.6, 2.4, 5.4, 2, "1f5b46", "s") b(s * 11, 4.6, -6 + e * 3.6, 2.5, 1.4, 1.4, "dfe6d8", "n", 0, 0, 0, nil, false) end end
	b(-34, 9, -18, 0.8, 18, 0.8, "6d7276", "m") b(-26, 9, -18, 0.8, 18, 0.8, "6d7276", "m") local p = b(-30, 17, -18, 11, 8, 0.8, "1f5b46", "s") M.words(p, Enum.NormalId.Front, "PUMP & GO\n3.49", "ffe9a8") M.words(p, Enum.NormalId.Back, "PUMP & GO\n3.49", "ffe9a8")
	G.till.store = CFrame.new(D.at("store")) * CFrame.new(-12, 0, 3.4)
	G.till.guns = CFrame.new(D.at("guns")) * CFrame.new(0, 0, -8.4)
	-- quarry
	b = M.at(world, facing("quarry"))
	b(0, 0.3, 0, 60, 0.4, 60, "8a8276", "p") b(-42, 1, 22, 26, 22, 22, "7d766c", "r", 0.4, 0.5, 0.3) b(-30, 0, 48, 34, 34, 26, "87807a", "r", 0.9, 0.3, 0.6) b(34, 2, 44, 40, 40, 24, "78716a", "r", 0.2, 0.6, 0.2) b(50, 0, 4, 20, 20, 34, "87807a", "r", 0.3, 0.2, 0.7) b(-54, 0, -14, 18, 16, 28, "78716a", "r", 0.1, 0.1, 0.8)
	for i, q in ipairs({ { -14, -14 }, { 16, -10 }, { -20, 12 }, { 20, 14 }, { 0, 26 }, { 6, -30 }, { -30, -28 } }) do b(q[1], 1.9, q[2], 11, 3.6, 2, "a7a297", "c", i * 0.7) end
	b(26, 8, -30, 14, 7, 30, "d0a020", "m", 0.5) b(26, 3, -30, 11, 4, 26, "2a2c2f", "s", 0.5) for i = 0, 2 do crate(b, -6 + i * 6, 0, 8, 4, nil, i) end lamp((facing("quarry") * CFrame.new(-34, 0, -40)).Position) M.light(world, D.at("quarry") + V(0, 14, 0), "ffe0b0", 60, 1)
	-- the cabin by the lake
	b = shop(facing("cabin"), { w = 34, d = 26, h = 11, wall = "5d432c", mat = "w", trim = "33251a", gable = "2f2c2a", rise = 9, floor = "5b4630", fm = "w", door = 6 })
	b(0, 0.4, -16, 34, 0.7, 8, "6b4f34", "w") b(-10, 1.4, 7, 9, 2.4, 6, "7a2a22", "f") b(11, 4, 11, 6, 8, 2.4, "5c5650", "t") b(11, 1.6, 9.7, 3, 2.4, 0.4, "ff7a2a", "n", 0, 0, 0, nil, false) b(11, 14, 14, 4, 20, 4, "5c5650", "t")
	M.light(world, (facing("cabin") * CFrame.new(11, 3, 6)).Position, "ff8a3a", 20, 1.4)
	for i = 0, 7 do M.part(world, CFrame.new(-214 - i * 7, 23, 236 - i * 0.6), V(7.2, 0.6, 8), "6b4f34", "w") end
	-- Kessler's farm
	b = M.at(world, facing("farm"))
	for s = -1, 1, 2 do b(s * 19, 9, 18, 1, 18, 46, "8a2a22", "w") for e = -1, 1, 2 do b(s * 9.6, 23, 18 + e * 11.6, 21.4, 0.8, 24, "4a4a4c", "k", 0, 0, s * -0.42) end end b(0, 9, 41, 38, 18, 1, "8a2a22", "w") for s = -1, 1, 2 do b(s * 15, 9, -5, 8, 18, 1, "8a2a22", "w") b(s * 9.5, 22, -5, 19, 8, 1, "8a2a22", "w", s < 0 and math.pi / 2 or -math.pi / 2, 0, 0, "Wedge").Size = V(1, 8.4, 19) b(s * 9.5, 22, 41, 1, 8.4, 19, "8a2a22", "w", s < 0 and math.pi / 2 or -math.pi / 2, 0, 0, "Wedge") end b(0, 17, -5.2, 22, 1, 1.2, "e6e0d2", "w")
	b(0, 0.2, 18, 37, 0.4, 45, "6b5a44", "p") for i = 0, 3 do b(-15, 1.7 + (i % 2) * 3.2, 26 + floor(i / 2) * 6, 5, 3, 5.4, "c2a14e", "f") end for i = 0, 4 do b(-46 + i * 8, 1.7, -20, 5, 3, 5, "c2a14e", "f", i) end
	b(40, 12, 8, 14, 24, 14, "a9adb0", "m", 0, 0, 0, "Post") b(40, 25, 8, 14, 6, 14, "8d9296", "m", 0, 0, 0, "Post") for _, q in ipairs({ { -30, 6 }, { 28, -18 }, { -16, -28 } }) do b(q[1], 1.6, q[2], 8, 3.2, 3, "5e6a4a", "m", q[1]) end M.light(world, (facing("farm") * CFrame.new(0, 13, 14)).Position, "ffd9a0", 44, 1.2)
	-- trailer park
	local tc = { "b7b2a4", "7f96a0", "a88f6a", "93a08a", "b08a80" }
	for i, q in ipairs({ { -44, -20, 0.3 }, { -40, 20, -0.4 }, { -6, 44, 0.1 }, { 32, 34, 0.9 }, { 46, -8, 1.7 } }) do local h = M.at(world, CFrame.new(D.at("park", q[1], q[2])) * CFrame.Angles(0, q[3], 0)) h(0, 5.4, 0, 30, 8, 11, tc[i], "m") h(0, 9.8, 0, 31, 0.8, 12, "6d6a64", "k") h(0, 0.8, 0, 28, 1.6, 9.6, "3a3a3a", "s") h(-4, 4.8, -5.6, 4, 6.6, 0.3, "4a3a30", "w") h(6, 6, -5.6, 6, 3, 0.3, "ffd890", "n", 0, 0, 0, nil, false) h(-4, 0.8, -8, 5, 1.6, 4, "7a6850", "w") end
	b = M.at(world, CFrame.new(D.at("park"))) for i, q in ipairs({ { 8, -14 }, { -18, 2 }, { 16, 10 }, { -4, 20 }, { -20, -30 }, { 26, -30 } }) do b(q[1], 1.6, q[2], 8, 3.2, 2.4, i % 2 == 0 and "6b5a44" or "5c5f56", i % 2 == 0 and "w" or "k", i * 1.1) end
	b(0, 0.6, 0, 6, 1, 6, "4a4642", "t", 0, 0, 0, "Post") b(0, 1.6, 0, 2.6, 2, 2.6, "ff7a2a", "n", 0.4, 0, 0, nil, false).Name = "Fire" M.light(world, D.at("park") + V(0, 5, 0), "ff9a4a", 40, 1.6) barrel(b, 10, 24, "7a4a2e") barrel(b, 13, 26, "4a5a6a")
	-- sawmill
	b = M.at(world, facing("mill"))
	b(0, 13, 22, 60, 1, 36, "6d6a64", "k", 0, 0.1) for s = -1, 1, 2 do for e = 0, 2 do b(s * 28, 6, 8 + e * 14, 1.4, 13, 1.4, "5b442a", "l") end end b(0, 2, 22, 34, 1, 4, "8d9296", "m") b(0, 4, 22, 0.3, 5, 5, "c9ced2", "m", 0, 0, 0, "Cyl")
	for i = 0, 4 do for y = 0, 2 do if i + y < 5 then b(-44 + y * 2.4 + i * 4.6, 2.2 + y * 4, -14, 4.4, 4.4, 26, "8a6238", "l", math.pi / 2, 0, 0, "Cyl").Size = V(26, 4.4, 4.4) end end end
	for i, q in ipairs({ { 20, -18 }, { 40, -4 }, { -8, -30 }, { 10, 2 }, { -34, 12 } }) do b(q[1], 2, q[2], 10, 4, 3.4, "a07a48", "w", i * 0.8) end
	local o = shop(facing("mill", 44, 40, D.at("mill")), { w = 24, d = 18, h = 10, wall = "6d5138", mat = "w", trim = "3a2b1e", sign = "OFFICE", floor = "5b4630", fm = "w", door = 5 }) o(0, 2, 5, 5, 4, 4, "3b4046", "m") G.till.mill = facing("mill", 44, 40, D.at("mill")) * CFrame.new(0, 0, 1.6)
	G.tanks = { { -30, -40 }, { 28, -44 }, { 52, 8 }, { -12, 44 } } M.light(world, D.at("mill") + V(0, 11, 0), "ffe0b0", 56, 1.1)
	-- lookout and radio tower
	b = M.at(world, CFrame.new(D.at("look"))) for i = -3, 3 do b(i * 8, 1.6, -30, 0.6, 3.2, 0.6, "5b442a", "l") b(i * 8, 2.8, -30, 8, 0.5, 0.4, "5b442a", "l") end for i = -1, 1 do b(i * 14, 2.2, -26, 0.4, 4.4, 0.4, "4a5056", "m") b(i * 14, 4.6, -26, 1, 1, 2.4, "4a5056", "m") end b(16, 1.2, 0, 7, 0.4, 3, "7a5a3a", "w") b(16, 0.6, 0, 1, 1.2, 1, "7a5a3a", "w")
	b = M.at(world, CFrame.new(D.at("tower")))
	for s = -1, 1, 2 do for e = -1, 1, 2 do b(s * 8, 60, e * 8, 1.2, 122, 1.2, "b0382e", "m", 0, e * -0.055, s * 0.055) end end
	for y = 0, 9 do local w = 16 - y * 1.35 local at = 6 + y * 12 for i = 0, 3 do local c2 = CFrame.Angles(0, i * math.pi / 2, 0) * CFrame.new(0, at, w / 2) M.part(world, CFrame.new(D.at("tower")) * c2, V(w, 0.5, 0.5), y % 2 == 0 and "e2ddd0" or "b0382e", "m", nil, false) M.part(world, CFrame.new(D.at("tower")) * c2 * CFrame.new(0, 6, -0.6) * CFrame.Angles(0, 0, math.atan2(12, w)), V(sqrt(w * w + 144), 0.35, 0.35), "b0382e", "m", nil, false) end end
	b(0, 128, 0, 0.6, 16, 0.6, "e2ddd0", "m") b(0, 136, 0, 1.8, 1.8, 1.8, "ff2a2a", "n", 0, 0, 0, "Ball", false) M.light(world, D.at("tower") + V(0, 8, 0), "ffd0b0", 60, 1.2)
	o = shop(CFrame.lookAt(D.at("tower", -30, -22), D.at("tower")), { w = 24, d = 18, h = 11, wall = "7d8084", mat = "c", trim = "3b3d40", sign = "KBPN 98.7", signc = "ff9a6a", floor = "5e5a54", fm = "c", door = 6 }) for i, q in ipairs({ { 20, 14 }, { -18, 20 }, { 24, -20 }, { 0, 32 }, { -34, 6 } }) do b(q[1], 1.9, q[2], 10, 3.8, 2.4, "a7a297", "c", i * 0.9) end
end
local function atm(cf)
	local b = M.at(world, cf)
	b(0, 2.6, 0, 3, 5.2, 2, "2f5a8f", "s") b(0, 3.6, -1.02, 2.2, 1.3, 0.1, "8fd0e8", "n", 0, 0, 0, nil, false) b(0, 2.3, -1.2, 2.2, 0.3, 0.7, "20242a", "m", 0, -0.3) local p = b(0, 5.6, 0, 3.2, 0.9, 2.2, "1d2126", "s") M.words(p, Enum.NormalId.Front, "CASH 24H", "ffe9a8")
	table.insert(G.atms, cf * CFrame.new(0, 0.5, -3))
end
---------------------------------------------------------------- what can be robbed besides the bank
local function targets()
	-- Goldie's: eight glass cases, a shutter that falls, a way out at the back
	local cf = CFrame.lookAt(D.at("jewel"), D.at("jewel") - V(0, 0, 1))
	local b = shop(cf, { w = 34, d = 34, h = 13, wall = "3a3148", mat = "c", trim = "c9a227", sign = "GOLDIE'S JEWELS", signc = "ffe08a", back = "241d30", floor = "d8d0c4", fm = "s", door = 8 })
	for i = 0, 7 do
		local x, z = (i % 4 - 1.5) * 6.4, i < 4 and -3 or 5
		b(x, 1.4, z, 4, 2.6, 2.4, "4a3f5a", "s") b(x, 2.78, z, 4.2, 0.2, 2.6, "c9a227", "m")
		local g = b(x, 3.7, z, 3.8, 1.6, 2.2, "a8d8f0", "g") g.Name = "Case" G.gems[i + 1] = g
		for k = -1, 1 do b(x + k * 1.1, 3.1, z, 0.4, 0.4, 0.4, ({ "ff6a8a", "8ae0ff", "fff0a0" })[k + 2], "n", k, 0.8, 0.6, nil, false).Name = "Gem" .. (i + 1) end
	end
	b(0, 3, 13.4, 12, 5.4, 0.4, "20202a", "s") b(0, 5.8, 13.1, 10, 1.4, 0.2, "ffe08a", "n", 0, 0, 0, nil, false)
	local s = b(0, 4.6, -16.6, 34, 9.2, 0.5, "7d8288", "d") s.Name, s.CanCollide, s.Transparency = "Shutter", false, 1 G.shutter = s
	-- the back door is a hole behind a door
	for _, p in ipairs(world:GetChildren()) do if p:IsA("BasePart") and p.Size == V(34, 13, 0.8) and (p.Position - (cf * V(0, 6.5, 16.6))).Magnitude < 1 then p:Destroy() end end
	b(-7, 6.5, 16.6, 20, 13, 0.8, "3a3148", "c") b(13.5, 6.5, 16.6, 7, 13, 0.8, "3a3148", "c") b(6.5, 11, 16.6, 7, 4, 0.8, "3a3148", "c")
	local d = b(6.5, 4.6, 16.6, 7, 9, 0.6, "8d9296", "d") d.Name = "BackDoor" G.jback, G.jbackAt = d, cf * CFrame.new(6.5, 0.5, 13)
	-- the substation: cut the power and every alarm is silent
	b = M.at(world, CFrame.lookAt(D.at("power"), D.at("power", 10)))
	b(0, 0.2, 0, 34, 0.4, 34, "77766f", "p") for i = 0, 3 do local a = CFrame.Angles(0, i * math.pi / 2, 0) for s = -1, 1, 2 do if not (i == 0 and s == 1) then M.part(world, CFrame.new(D.at("power")) * CFrame.Angles(0, -math.pi / 2, 0) * a * CFrame.new(s * 8.6, 4, -17), V(16.8, 7.4, 0.3), "9aa0a4", "d").Transparency = 0.35 end end end
	for i = -1, 1 do b(i * 9, 3.6, 7, 5.6, 6.4, 5.6, "6d7a72", "m") for k = -1, 1 do b(i * 9 + k * 1.6, 8, 7, 0.7, 2.6, 0.7, "8a4a2e", "s", 0, 0, 0, "Post") b(i * 9 + k * 1.6, 9.4, 7, 0.9, 0.3, 0.9, "c9ced2", "m", 0, 0, 0, "Post") end end
	for s = -1, 1, 2 do b(s * 13, 13, 7, 0.9, 26, 0.9, "8d9296", "m") end b(0, 24, 7, 27, 0.8, 0.8, "8d9296", "m") b(0, 18, 7, 27, 0.6, 0.6, "8d9296", "m")
	b(0, 3, -7, 6, 6, 2.4, "c9a227", "s") local p = b(0, 4.2, -8.3, 4, 2, 0.1, "17181a", "s", 0, 0, 0, nil, false) M.words(p, Enum.NormalId.Front, "DANGER", "ffd24a") G.powerAt = CFrame.lookAt(D.at("power"), D.at("power", 10)) * CFrame.new(0, 0.6, -11)
	M.light(world, D.at("power") + V(0, 12, 0), "ffe0b0", 40, 1.1)
	-- the railway
	local line = D.line(D.RAIL)
	for i = 1, #line - 1 do
		local a, e = line[i], line[i + 1] local l = (e - a).Magnitude
		if l > 1 then local c = CFrame.lookAt((a + e) / 2, e)
			M.part(world, c * CFrame.new(0, -0.75, 0), V(13, 1.5, l + 0.6), "6f6a62", "p") for s = -1, 1, 2 do M.part(world, c * CFrame.new(s * 2.6, 0.42, 0), V(0.4, 0.5, l + 0.2), "8a8580", "m") end
			for k = -1, 1, 2 do M.part(world, c * CFrame.new(0, 0.1, k * 2), V(8.4, 0.4, 1.2), "4c3a2a", "l", nil, false) end
		end
	end
	for e = 1, 2 do -- the tunnels
		local a, k = D.along(e == 1 and 30 or (#line - 1) * 8 - 30) local c = CFrame.lookAt(a, e == 1 and a - k or a + k)
		c = CFrame.lookAt(c.Position, V(c.Position.X + c.LookVector.X, c.Position.Y, c.Position.Z + c.LookVector.Z)) -- looks into the hill
		b = M.at(world, c)
		for s = -1, 1, 2 do b(s * 22, 14, 0, 28, 36, 4, "8a857a", "c") b(s * 8.6, 9, -24, 1.4, 20, 50, "3a3835", "c") b(s * 32, 14, -26, 44, 44, 44, "6b6864", "r", s * 0.3, 0.1, s * 0.25) end
		b(0, 26, 0, 17, 12, 4, "8a857a", "c") b(0, 19.4, -24, 18, 1.4, 50, "3a3835", "c") b(0, 9, -48, 18, 20, 1, "050506", "s") b(0, 33, -1, 74, 2.4, 6, "a59f92", "c") b(0, 40, -30, 52, 32, 46, "6b6864", "r", 0.4, 0.2, 0.1)
		M.words(b(0, 27, 2.1, 12, 4, 0.2, "8a857a", "c", math.pi, 0, 0, nil, false), Enum.NormalId.Front, "1911", "4a463e")
	end
	b = shop(CFrame.lookAt(D.at("station"), D.at("station", 0, 10)), { w = 40, d = 16, h = 11, wall = "8a5a3c", mat = "w", trim = "e8e2d4", sign = "BLACKPINE STATION", signc = "f5e6c4", back = "3f2a1c", gable = "3a3530", rise = 5, floor = "6b5a44", fm = "w", door = 7 })
	b(0, 1.6, 4, 16, 0.5, 2, "7a5a3a", "w") b(0, 1, -13.6, 60, 1.4, 5, "8f8b84", "c") for s = -1, 1, 2 do b(s * 24, 6, -13.6, 0.6, 9, 0.6, "e8e2d4", "w") b(s * 14, 2.2, -12.6, 6, 0.3, 1.6, "7a5a3a", "w") end b(0, 10.6, -13.4, 60, 0.6, 7, "3a3530", "r")
	b = M.at(world, CFrame.new(D.at("station", 34, 8))) b(0, 7, 0, 0.6, 14, 0.6, "33363a", "m") local sg = b(0, 13, 0.6, 2, 4.4, 0.8, "15171b", "s") sg.Name = "Signal" local lamp2 = b(0, 13.9, 1.1, 1.2, 1.2, 0.3, "3fdc5a", "n", 0, 0, 0, nil, false) lamp2.Name = "SignalLamp" G.signal = lamp2 b(-3, 1.8, 0, 1.6, 3.2, 1.6, "8f2f2a", "m") b(-3, 4, 0.3, 0.3, 3, 0.3, "c9ced2", "m", 0, 0.5) G.leverAt = CFrame.new(D.at("station", 31, 5) + V(0, 0.6, 0))
	M.light(world, D.at("station", 0, 14) + V(0, 9, 0), "ffdfb0", 40, 1)
	-- Dusty Strip
	b = M.at(world, CFrame.new(D.at("air")))
	b(0, 0.05, 34, 200, 0.5, 30, "44454a", "a") for i = -5, 5 do b(i * 17, 0.34, 34, 9, 0.1, 0.8, "e8e4d8", "s", 0, 0, 0, nil, false) end for s = -1, 1, 2 do for i = -9, 9 do b(i * 10.6, 0.6, 34 + s * 16, 0.6, 1, 0.6, s > 0 and "ffce6b" or "6ab4ff", "n", 0, 0, 0, nil, false) end M.words(b(s * 88, 0.36, 34, 12, 0.1, 16, "44454a", "s", s * math.pi / 2, 0, 0, nil, false), Enum.NormalId.Top, s < 0 and "09" or "27", "e8e4d8") end
	b(48, 0.1, -38, 34, 0.4, 34, "55565a", "c") b(48, 0.36, -38, 26, 0.1, 3, "ffd24a", "s", 0, 0, 0, nil, false) for s = -1, 1, 2 do b(48 + s * 7, 0.38, -38, 3, 0.1, 18, "ffd24a", "s", 0, 0, 0, nil, false) end -- the helipad
	local hangar = shop(CFrame.lookAt(D.at("air", -46, -44), D.at("air", -46, 0)), { w = 60, d = 44, h = 22, wall = "7d8a90", mat = "k", trim = "a34a1e", sign = "DUSTY STRIP FLYING CLUB", signc = "ffb56b", back = "1d2126", door = 40, blind = true, floor = "4a4b4d", fm = "c", gable = "5c6166", rise = 8 })
	hangar(-22, 2, 12, 8, 4, 5, "8f2f2a", "m") for i = 0, 3 do hangar(18 + (i % 2) * 5, 1.9 + floor(i / 2) * 3.8, 14, 4.6, 3.6, 4.6, "8a6a42", "w", i * 0.2) end for i = 0, 2 do barrel(hangar, 24, -6 + i * 3.4, "3f6a8a") end
	G.till.air = CFrame.new(D.at("air", 48, -14) + V(0, 0.4, 0))
	b(18, 5, -52, 12, 10, 12, "d6d2c4", "c") b(18, 13, -52, 14, 6, 14, "2a3640", "g") b(18, 16.6, -52, 16, 1, 16, "a34a1e", "m") b(18, 21, -52, 0.4, 8, 0.4, "e2ddd0", "m") -- the tower
	b(-96, 9, 10, 0.5, 18, 0.5, "a9adb0", "m") b(-92.4, 17, 10, 7, 1.8, 1.8, "ff7a2a", "f", 0, 0, -0.2) for i, q in ipairs({ { -10, -12 }, { 8, -26 }, { -70, 4 }, { 76, -6 }, { 20, 4 }, { -28, 6 }, { 60, 8 } }) do b(q[1], 1.9, q[2], 9, 3.6, 3, i % 2 == 0 and "a7a297" or "6b5a44", i % 2 == 0 and "c" or "w", i * 0.9) end
	for i = 0, 5 do crate(b, 80 + (i % 3) * 5, 0, -30 - floor(i / 3) * 5, 4.2, nil, i * 0.3) end M.light(world, D.at("air", -46, -24) + V(0, 16, 0), "fff0d0", 60, 1.2) M.light(world, D.at("air", 48, -38) + V(0, 14, 0), "fff0d0", 50, 1)
	-- Lucky Pine Casino
	local cc = CFrame.lookAt(D.at("casino", 6, 10), D.at("casino", -34, -20)) G.casinoCf = cc
	b = shop(cc, { w = 74, d = 44, h = 17, wall = "4a2230", mat = "c", trim = "d8a52a", sign = "LUCKY PINE CASINO", signc = "ffe08a", back = "24101a", floor = "5a1f2a", fm = "f", door = 12 })
	for i = -9, 9 do b(i * 3.9, 17.8, -22.4, 0.8, 0.8, 0.8, i % 2 == 0 and "ffce6b" or "ff5a7a", "n", 0, 0, 0, "Ball", false).Name = i % 2 == 0 and "ChaseA" or "ChaseB" end for s = -1, 1, 2 do for i = 0, 6 do b(s * 5.6, 19.6 + i * 2.2, -21.2, 0.7, 0.7, 0.7, i % 2 == 0 and "ffce6b" or "ff5a7a", "n", 0, 0, 0, "Ball", false).Name = i % 2 == 0 and "ChaseA" or "ChaseB" end end b(0, 26, -20, 10, 15, 2, "24101a", "s") b(0, 26, -21.2, 6, 11, 0.4, "3fae5a", "n", 0, 0, 0, nil, false) b(0, 34.6, -21.2, 3, 3, 0.4, "ffe08a", "n", 0.78, 0, 0.78, nil, false)
	for i = 0, 7 do local x, z = (i % 4 - 1.5) * 15, i < 4 and -4 or 10 if i % 3 == 0 then b(x, 1.7, z, 9, 3, 5, "3a2418", "w") b(x, 3.3, z, 9.4, 0.3, 5.4, "2f7a4a", "f") for k = -1, 1 do b(x + k * 2.2, 3.7, z, 0.7, 0.5, 0.7, ({ "e8483a", "e8e4d8", "3a6ae8" })[k + 2], "s", 0, 0, 0, "Post", false) end else for k = -1, 1 do b(x + k * 3, 3.2, z, 2.4, 6, 2.2, "c9a227", "m") b(x + k * 3, 4.2, z - 1.15, 1.9, 1.8, 0.1, ({ "ff5a7a", "5ad0ff", "ffe08a" })[(i + k) % 3 + 1], "n", 0, 0, 0, nil, false) end end end
	b(-26, 2, 17, 18, 3.8, 3, "3a2418", "w") b(-26, 6, 20.6, 18, 6, 0.8, "24101a", "w") for i = 0, 6 do b(-33 + i * 2.3, 5.4, 19.8, 0.7, 1.7, 0.7, ({ "3f7a5a", "8f2f2a", "c98a12" })[i % 3 + 1], "g", 0, 0, 0, "Post") end
	b(0, 0.1, -30, 60, 0.4, 16, "5a1f2a", "f") for s = -1, 1, 2 do for k = 0, 2 do b(s * 10, 2, -26 - k * 6, 0.6, 3.6, 0.6, "d8a52a", "m", 0, 0, 0, "Post") end b(s * 24, 1.2, -34, 8, 2, 8, "8f8b84", "c") b(s * 24, 4, -34, 6, 4.6, 6, "35542f", "o", 0, 0, 0, "Ball") end
	-- the wing with the money: staff door, a corridor with lasers, the vault
	local v = cc * CFrame.new(51, 0, 8) G.vaultWing = v
	b = M.at(world, v)
	b(0, 0.15, 0, 28, 0.5, 74, "3a3d42", "s") b(0, 13, 0, 28, 0.8, 74, "4a4a4c", "c") for s = -1, 1, 2 do b(s * 13.6, 6.5, 0, 0.8, 13, 74, "4a2230", "c") b(s * 9, 6.5, -36.6, 10, 13, 0.8, "4a2230", "c") b(s * 9.4, 6.5, 12, 8, 13, 1.4, "5c6166", "c") b(s * 9.6, 6.5, -12, 0.8, 13, 48, "50555c", "c") end
	b(0, 11.2, -36.6, 8, 3.6, 0.8, "4a2230", "c") b(0, 12.4, 12, 11, 1.4, 1.4, "5c6166", "c") b(0, 6.5, 36.6, 28, 13, 0.8, "4a2230", "c")
	local d1 = b(0, 4.8, -36.6, 8, 9.2, 0.7, "6d7276", "d") d1.Name = "StaffDoor" M.words(b(0, 10.6, -37.1, 7, 1.4, 0.1, "1d2126", "s", 0, 0, 0, nil, false), Enum.NormalId.Front, "STAFF ONLY", "ffce6b") b(5.4, 5, -37.1, 1.2, 1.8, 0.3, "3fdc5a", "n", 0, 0, 0, nil, false)
	local d2 = b(0, 6, 12, 1.8, 11, 11, "8a8f95", "d", math.pi / 2, 0, 0, "Cyl") d2.Name = "CasinoVault"
	G.cdoor, G.cdoorAt, G.cvault, G.cvaultAt = d1, v * CFrame.new(0, 0.5, -40), d2, v * CFrame.new(0, 0.5, 7.4)
	local lasers = Instance.new("Folder") lasers.Name = "Lasers" lasers.Parent = world
	for i = 1, 5 do local z = -30 + i * 7 for s = -1, 1, 2 do b(s * 9, 5, z, 0.5, 9, 0.9, "20242a", "m") end local q = M.part(lasers, v * CFrame.new(0, 3, z), V(18, 0.22, 0.22), "ff2a2a", "n", nil, false) q.Name = "Laser" .. i end
	G.chips = {} for i = 0, 5 do local x, z = (i % 3 - 1) * 8, i < 3 and 20 or 30 b(x, 1.5, z, 5, 2.6, 3.6, "24282d", "m") local q = b(x, 3.6, z, 4.2, 1.8, 2.8, i % 2 == 0 and "d8a52a" or "5f7f52", i % 2 == 0 and "m" or "f") q.Name = "Chips" G.chips[i + 1] = q end
	M.light(world, (v * CFrame.new(0, 10, 24)).Position, "ffe9b0", 40, 1.4) M.light(world, (v * CFrame.new(0, 10, -14)).Position, "c8d8ff", 40, 0.8) M.light(world, (cc * CFrame.new(0, 13, 2)).Position, "ffc890", 60, 1.4)
	-- cash machines
	atm(CFrame.lookAt(D.at("store", 27, -8), D.at("store", 27, -20))) atm(CFrame.lookAt(D.at("cars", -36, -8), D.at("cars", -36, -20)))
	atm(facing("gas") * CFrame.new(-30, 0, 16)) atm(cc * CFrame.new(-42, 0, -18))
end
---------------------------------------------------------------- small things that make it a place
local function details()
	local r = Random.new(77)
	local f = Instance.new("Folder") f.Name = "Details" f.Parent = world
	local far = function(x, z, d) for _, p in pairs(D.PLACES) do if p[4] > 0 and p[1] ~= 0 and (x - p[1]) ^ 2 + (z - p[2]) ^ 2 < (p[4] + d) ^ 2 then return false end end return true end
	-- billboards along the big road
	local ads = { { "EAT AT MARLOW'S", "Ask for the pie. Not the ledger.", "8f2f2a" }, { "LUCKY PINE", "Somebody has to win. Not you.", "4a2230" }, { "RIDGE MOTORS", "No questions. No refunds.", "2f5a8f" }, { "GOLDIE'S JEWELS", "She'll say yes. Or keep the ring.", "3a3148" }, { "VOTE HARDEN", "He already counted the votes.", "3a2f22" }, { "DALE'S OUTFITTERS", "Second one half price.", "6d5138" }, { "KBPN 98.7", "All the hits. Some of them songs.", "1d2126" } }
	local L = D.line(D.ROADS[1]) local n = 0
	for i = 40, #L - 20, 88 do
		local a, e = L[i], L[i + 1] local k = (e - a).Unit local side = k:Cross(Vector3.yAxis) * (n % 2 == 0 and 44 or -44) local p = a + side
		local y = G.H(p.X, p.Z)
		if math.abs(y - a.Y) < 16 and far(p.X, p.Z, 4) and D.near(p.X, p.Z) > 34 and not (math.abs(p.X) < 300 and p.Z > 480) then
			n += 1 local q = ads[(n - 1) % #ads + 1]
			local c = CFrame.lookAt(V(p.X, y, p.Z), V(p.X, y, p.Z) - V(k.X, 0, k.Z) * 20 + V(a.X - p.X, 0, a.Z - p.Z) * 0.35) local b = M.at(f, c)
			for s = -1, 1, 2 do b(s * 8, 8, 0, 1, 20, 1, "4c3a2a", "l") end local w = b(0, 19, 0, 28, 12, 0.8, q[3], "s") M.words(w, Enum.NormalId.Front, q[1] .. "\n" .. q[2], "f5e9d0") M.words(w, Enum.NormalId.Back, q[1] .. "\n" .. q[2], "f5e9d0") b(0, 12.6, -1, 28, 0.4, 2, "33363a", "m")
		end
	end
	-- arrows before sharp bends, and signs at every turning
	for i = 5, #L - 8, 9 do
		local a, e, g = L[i], L[i + 3], L[i + 6] local u, v = (e - a).Unit, (g - e).Unit local bend = u.X * v.Z - u.Z * v.X
		if math.abs(bend) > 0.2 then local p = e + u:Cross(Vector3.yAxis) * (bend > 0 and -26 or 26) local y = G.H(p.X, p.Z)
			if math.abs(y - e.Y) < 6 and D.near(p.X, p.Z) > 22 then local b = M.at(f, CFrame.lookAt(V(p.X, y, p.Z), V(p.X - u.X * 9, y, p.Z - u.Z * 9))) b(0, 2.4, 0, 0.3, 5, 0.3, "8d9296", "m") local w = b(0, 5.6, 0, 3.4, 3.4, 0.2, "e8b21a", "s") M.words(w, Enum.NormalId.Front, bend > 0 and "»" or "«", "15171b") end end
	end
	for ri = 2, #D.ROADS do local ro = D.ROADS[ri] if not ro.straight then local l = D.line(ro) local a, e = l[4] or l[1], l[5] or l[2] local k = (e - a).Unit local p = a + k:Cross(Vector3.yAxis) * (ro.w / 2 + 6) local y = G.H(p.X, p.Z) if math.abs(y - a.Y) < 6 and D.near(p.X, p.Z, 1) > 24 then local b = M.at(f, CFrame.lookAt(V(p.X, y, p.Z), V(p.X - k.X * 9, y, p.Z - k.Z * 9))) b(0, 3.6, 0, 0.4, 7.4, 0.4, "8d9296", "m") local w = b(0, 7.4, 0, 9, 2.2, 0.2, "2f6a4a", "s") M.words(w, Enum.NormalId.Front, ro.n:upper(), "ffffff") M.words(w, Enum.NormalId.Back, ro.n:upper(), "ffffff") end end end
	-- town: hydrants, bins, flower boxes, parked cars, wires with lights
	for i = 0, 7 do local x = -235 + i * 66 local b = M.at(f, CFrame.new(x, 24.3, 537)) b(0, 1.1, 0, 1.1, 2.2, 1.1, "c4452f", "m", 0, 0, 0, "Post") b(0, 2.3, 0, 1.4, 0.3, 1.4, "c4452f", "m", 0, 0, 0, "Post") b = M.at(f, CFrame.new(x + 20, 24.3, 584)) b(0, 1.6, 0, 1.8, 3, 1.8, "3a5a44", "m", 0, 0, 0, "Post") b(0, 3.2, 0, 2, 0.3, 2, "2a3a30", "m", 0, 0, 0, "Post") end
	for _, x in ipairs({ -120, -48, 110, 182 }) do local b = M.at(f, CFrame.new(x, 24.3, 538.4)) b(0, 0.8, 0, 6, 1.4, 2, "7a5a3a", "w") for k = -2, 2 do b(k * 1.2, 1.9, (k % 2) * 0.5, 1, 1, 1, ({ "e85a7a", "ffd24a", "f2f2f2" })[k % 3 + 1], "s", 0, 0, 0, "Ball", false) end end
	for i = -3, 3 do if i ~= 0 then for k = 0, 9 do local x = i * 78 local s = (k - 4.5) / 4.5 M.part(f, CFrame.new(x, 40 - (1 - s * s) * 4, 560 + s * 25), V(0.5, 0.5, 0.5), ({ "ffce6b", "ff7a5a", "8fd0e8" })[k % 3 + 1], "n", "Ball", false).Name = "Bulb" end end end
	for _, q in ipairs({ { -188, 602, "8f2f2a" }, { -150, 602, "35506b" }, { 148, 603, "5c5f66" } }) do local b = M.at(f, CFrame.new(q[1], 24.3, q[2])) b(0, 1.8, 0, 7, 1.6, 17, q[3], "s") b(0, 3.5, 0.6, 6.2, 2, 8.6, GLASS, "g") b(0, 4.6, 0.6, 6, 0.3, 7, q[3], "s") for s = -1, 1, 2 do for e = -1, 1, 2 do b(s * 3.2, 1.2, e * 5, 1, 2.6, 2.6, "17181a", "s", 0, 0, 0, "Cyl") end b(s * 2.4, 2, -8.5, 1.4, 0.5, 0.2, "e8e4d8", "s") b(s * 2.4, 2, 8.5, 1.4, 0.4, 0.2, "8a1818", "s") end end
	-- hay, logs, mushrooms, camp fires in the woods
	local made, tries = 0, 0
	while made < 64 and tries < 900 do tries += 1
		local x, z = r:NextNumber(-1000, 1000), r:NextNumber(-1000, 1000) local d = D.near(x, z)
		if d > 34 and d < 190 and far(x, z, 14) and x * x + z * z < 1.05e6 and math.abs(G.H(x + 6, z) - G.H(x - 6, z)) < 4 and math.abs(G.H(x, z + 6) - G.H(x, z - 6)) < 4 and G.H(x, z) > D.WATER + 2 and math.sqrt(x * x + (z - 640) ^ 2) > 345 then
			made += 1 table.insert(G.keep, V(x, 0, z)) local b = M.at(f, CFrame.new(x, G.H(x, z), z) * CFrame.Angles(0, r:NextNumber(0, 6), 0)) local k = made % 5
			if k == 0 then b(0, 0.3, 0, 5, 0.6, 5, "4a4642", "t", 0, 0, 0, "Post") b(0, 1, 0, 2, 1.6, 2, "ff7a2a", "n", 0.5, 0, 0, nil, false) for i = 0, 2 do local a = CFrame.Angles(0, i * 2.1, 0) * V(0, 0, 6) b(a.X, 0.9, a.Z, 6, 1.6, 1.6, "5b442a", "l", -i * 2.1 + math.pi / 2, 0, 0, "Cyl") end b(12, 3, 4, 9, 0.4, 8, "6a7a4a", "f", 0, 0, 0.75) b(17.6, 3, 4, 9, 0.4, 8, "6a7a4a", "f", 0, 0, -0.75) M.light(f, (CFrame.new(x, G.H(x, z) + 4, z)).Position, "ff9a4a", 26, 1.4)
			elseif k == 1 then b(0, 1.2, 0, 14, 2.4, 2.4, "5b442a", "l", 0, 0, 0, "Cyl") b(4, 2.6, 0.4, 1.4, 0.4, 1.4, "c4452f", "s", 0, 0, 0, "Post", false)
			elseif k == 2 then for i = 0, 5 do local a, e = i * 1.05, 1.5 + i % 3 b(math.cos(a) * e, 0.5, math.sin(a) * e, 0.3, 1, 0.3, "efe6d4", "s", 0, 0, 0, "Post", false) b(math.cos(a) * e, 1.1, math.sin(a) * e, 1.1, 0.5, 1.1, i % 2 == 0 and "c4452f" or "b8925a", "s", 0, 0, 0, "Post", false) end
			elseif k == 3 then for i = 0, 6 do b(r:NextNumber(-5, 5), 0.7, r:NextNumber(-5, 5), 0.8, 0.8, 0.8, ({ "e8c84a", "b88ae0", "f2f2f2" })[i % 3 + 1], "s", 0, 0, 0, "Ball", false) end b(0, 1.4, 0, 4, 3.4, 3.6, "4a6a3a", "o", 0, 0, 0, "Ball")
			else b(0, 1.6, 0, 6, 3.2, 5, "6b6864", "r", 0.4, 0.2, 0.3) b(4, 0.8, 2, 3, 2, 3, "7a756e", "r", 0.9, 0.5, 0) end
		end
	end
end
---------------------------------------------------------------- a bigger town: blocks with lit windows, lamps along the roads, traffic lights, parked cars
local function block(cf, w, d, floors, o)
	local b, h = M.at(world, cf), floors * 10 + 2
	b(0, h / 2, 0, w, h, d, o.wall, o.mat or "b") b(0, 1.2, 0, w + 0.6, 2.4, d + 0.6, o.trim, "c") b(0, h + 0.4, 0, w + 1.6, 1.4, d + 1.6, o.trim, "c")
	local n = floor(w / 8.4)
	for f = 0, floors - 1 do
		b(0, f * 10 + 11.4, 0, w + 0.4, 0.5, d + 0.4, o.trim, "c")
		for i = 0, n - 1 do local x = (i - (n - 1) / 2) * 8.4
			for s = -1, 1, 2 do if not (s < 0 and f == 0 and o.shopfront) and not (s < 0 and f == 0 and i == floor(n / 2)) then b(x, f * 10 + 6.8, s * (d / 2 + 0.06), 4, 5, 0.2, GLASS, "s", 0, 0, 0, nil, false).Name = "Win" b(x, f * 10 + 4, s * (d / 2 + 0.2), 4.8, 0.4, 0.5, o.trim, "s", 0, 0, 0, nil, false) end end
		end
		for s = -1, 1, 2 do b(s * (w / 2 + 0.06), f * 10 + 6.8, 0, 0.2, 5, 4, GLASS, "s", 0, 0, 0, nil, false).Name = "Win" end
	end
	local x = (floor(n / 2) - (n - 1) / 2) * 8.4 b(x, 5, -d / 2 - 0.1, 5.4, 9, 0.3, "4a3a2a", "w") b(x, 10.4, -d / 2 - 2, 8, 0.5, 4, o.trim, "m")
	b(w * 0.3, h + 2.4, d * 0.15, 5, 3, 5, "80858a", "m") b(-w * 0.3, h + 3.4, 0, 3, 5, 3, "6d7276", "m", 0, 0, 0, "Post")
	return b, h
end
local function morelife()
	local z = function(k) return V(0, 0, k) end
	-- the Rusty Spur, a bar
	local at = V(-32, 24, 512)
	local b = shop(CFrame.lookAt(at, at + z(1)), { w = 24, d = 28, h = 12, wall = "4a3020", mat = "w", trim = "2a1c12", sign = "RUSTY SPUR", signc = "ff7a4a", back = "1a120c", floor = "5b442a", fm = "w", door = 6 })
	b(0, 2, 7, 18, 3.8, 2, "5b3d22", "w") b(0, 6.4, 13, 18, 6, 0.8, "2a1c12", "w") for i = 0, 7 do b(-8 + i * 2.3, 6.6, 12.4, 0.7, 1.7, 0.7, ({ "3f7a5a", "8f2f2a", "c98a12" })[i % 3 + 1], "g", 0, 0, 0, "Post") end for i = -2, 2 do b(i * 3.6, 1.3, 4.4, 1.4, 2.4, 1.4, "3a2418", "f", 0, 0, 0, "Post") end
	b(-9, 8.6, -14.6, 0.4, 5, 0.3, "ff4a8a", "n", 0, 0, 0.4, nil, false).Name = "Neon" b(9, 8.6, -14.6, 0.4, 5, 0.3, "5ad0ff", "n", 0, 0, -0.4, nil, false).Name = "Neon" b(8, 3, -4, 3, 6, 2.4, "8f2f2a", "s") b(8, 4.4, -5.3, 2.4, 2, 0.1, "ffce6b", "n", 0, 0, 0, nil, false)
	-- the Roxy, a cinema
	at = V(40, 24, 512)
	b = shop(CFrame.lookAt(at, at + z(1)), { w = 30, d = 30, h = 20, wall = "7a4a3a", mat = "b", trim = "e8dcc0", floor = "6e1f1c", fm = "f", door = 10, back = "1d2126" })
	b(0, 13, -19, 26, 3.4, 8, "e8dcc0", "s") local m1 = b(0, 13, -23.1, 24, 2.8, 0.2, "f5efe0", "s", 0, 0, 0, nil, false) m1.Name = "Sign" M.words(m1, Enum.NormalId.Front, "TONIGHT: CARS THAT EXPLODE 4", "8f1f1c") for i = -8, 8 do b(i * 1.5, 11.1, -23, 0.5, 0.5, 0.5, "ffe08a", "n", 0, 0, 0, "Ball", false).Name = i % 2 == 0 and "ChaseA" or "ChaseB" end
	local m2 = b(0, 24, -16, 4, 18, 3, "8f1f1c", "s") m2.Name = "Sign" M.words(m2, Enum.NormalId.Front, "R\nO\nX\nY", "ffe08a") for s = -1, 1, 2 do for i = 0, 7 do b(s * 2.3, 16 + i * 2.2, -17.6, 0.5, 0.5, 0.5, "ffce6b", "n", 0, 0, 0, "Ball", false).Name = i % 2 == 0 and "ChaseA" or "ChaseB" end end
	b(0, 2, 4, 14, 3.6, 2.4, "8f1f1c", "s") b(0, 4.4, 14, 20, 7, 0.4, "17181a", "s") for i = -1, 1, 2 do b(i * 10, 5, -15.4, 5, 7, 0.2, i < 0 and "3a5a8a" or "8a6a3a", "s", 0, 0, 0, nil, false).Name = "Neon" end
	-- the Pine Motel and a block of flats on Second Street
	local mb, mh = block(CFrame.new(-150, 24, 651) * CFrame.Angles(0, math.pi, 0), 84, 20, 2, { wall = "c9a98a", mat = "c", trim = "3f7a72" })
	mb(0, 11.4, -13, 84, 0.6, 6, "8f8b84", "c") for i = -5, 5 do mb(i * 8.2, 6, -15.6, 0.5, 11, 0.5, "3f7a72", "m") mb(i * 8.2, 13.4, -15.6, 0.3, 3.4, 0.3, "3f7a72", "m") end mb(0, 15, -15.6, 84, 0.3, 0.3, "3f7a72", "m") for i = -4, 4 do if i ~= 0 then mb(i * 9.2 + 3, 5, -10.2, 3.4, 8, 0.3, "8f2f2a", "w") mb(i * 9.2 + 3, 15.4, -10.2, 3.4, 8, 0.3, "8f2f2a", "w") end end
	b = M.at(world, CFrame.new(-198, 24, 680) * CFrame.Angles(0, math.pi, 0)) b(0, 10, 0, 1, 20, 1, "33363a", "m") local s1 = b(0, 21, 0, 14, 6, 1.2, "1d3a36", "s") s1.Name = "Sign" M.words(s1, Enum.NormalId.Front, "PINE MOTEL", "ff9ac0") M.words(s1, Enum.NormalId.Back, "PINE MOTEL", "ff9ac0") local s2 = b(0, 16.4, 0, 10, 2.4, 1, "1d2126", "s") s2.Name = "Sign" M.words(s2, Enum.NormalId.Front, "VACANCY", "6fffb0") M.words(s2, Enum.NormalId.Back, "VACANCY", "6fffb0") for s = -1, 1, 2 do b(0, 21 + s * 3.4, 0, 14.6, 0.3, 0.3, "ff5a9a", "n", 0, 0, 0, nil, false).Name = "Neon" end
	block(CFrame.new(130, 24, 656) * CFrame.Angles(0, math.pi, 0), 68, 22, 3, { wall = "8a5a48", trim = "d8cfba" })
	block(CFrame.new(-60, 24, 652) * CFrame.Angles(0, math.pi, 0), 34, 20, 3, { wall = "6f7f8a", mat = "c", trim = "c9ced2" })
	-- lamps: Second Street, the big road, the side roads
	for x = -230, 230, 46 do lamp(V(x, 24, 683), math.pi) lamp(V(x + 22, 24, 717), 0) end for _, x in ipairs({ -281, 281 }) do for k = 0, 2 do lamp(V(x, 24, 592 + k * 38), x < 0 and -math.pi / 2 or math.pi / 2) end end
	lamp(V(52, 24, 760), math.pi / 2) lamp(V(52, 24, 806), math.pi / 2)
	local L = D.line(D.ROADS[1]) local w2 = D.ROADS[1].w / 2
	for i = 8, #L - 8, 17 do local a, e = L[i], L[i + 1] local k = (e - a).Unit local p = a + k:Cross(Vector3.yAxis) * (w2 + 4)
		if not (math.abs(a.X) < 275 and a.Z > 540) then local ok = true for j = 2, #D.ROADS do if D.near(p.X, p.Z, j) < D.ROADS[j].w / 2 + 5 then ok = false end end local y = G.H(p.X, p.Z) if ok and math.abs(y - a.Y) < 5 then lamp(V(p.X, y - 0.5, p.Z), math.atan2(-(a.X - p.X), -(a.Z - p.Z))) end end end
	for ri = 2, #D.ROADS do local ro = D.ROADS[ri] if not ro.straight then local l = D.line(ro) for i = 9, #l - 2, 15 do local a, e = l[i], l[i + 1] local k = (e - a).Unit local p = a + k:Cross(Vector3.yAxis) * (ro.w / 2 + 3.4) local y = G.H(p.X, p.Z) if math.abs(y - a.Y) < 5 and D.near(p.X, p.Z, 1) > w2 + 4 then lamp(V(p.X, y - 0.5, p.Z), math.atan2(-(a.X - p.X), -(a.Z - p.Z))) end end end end
	for _, q in ipairs({ { "casino", -40, -34 }, { "casino", -66, 6 }, { "air", -14, 8 }, { "air", 78, 8 }, { "air", -84, 0 }, { "mill", 10, -46 }, { "farm", 12, -46 }, { "park", 40, -36 }, { "park", -16, -44 }, { "prison", 20, -104 }, { "prison", -20, -104 }, { "look", 10, 14 }, { "cabin", 24, -20 } }) do local p = D.at(q[1], q[2], q[3]) lamp(V(p.X, G.H(p.X, p.Z), p.Z), math.atan2(-(D.at(q[1]).X - p.X), -(D.at(q[1]).Z - p.Z))) end
	-- traffic lights
	for j, c in ipairs(D.CROSS) do
		local function head(p, look, axis, arm) local h = M.at(world, CFrame.lookAt(p, p + look)) h(0, 0, 0, 1.6, 4.6, 1.2, "15171b", "s") for i, q in ipairs({ { "r", 1.4 }, { "y", 0 }, { "g", -1.4 } }) do h(0, q[2], -0.7, 1.1, 1.1, 0.3, "2a2c30", "s", 0, 0, 0, nil, false).Name = "TL" .. j .. axis .. q[1] end end
		for s = -1, 1, 2 do -- for the main street, both ways
			local p = V(c[1] + s * 19, 24, 560 + s * 23) M.part(world, CFrame.new(p + V(0, 8.6, 0)), V(0.7, 17.2, 0.7), "33363a", "m", "Post") M.part(world, CFrame.new(p + V(0, 16.8, -s * 8)), V(0.5, 0.5, 17), "33363a", "m", nil, false) head(p + V(0, 14.8, -s * 14), V(-s, 0, 0), 1)
		end
		local n = c[1] == 0 and 1 or -1 -- which side the side road comes from
		local p = V(c[1] - n * 15, 24, 560 + n * 23.6) M.part(world, CFrame.new(p + V(0, 7.6, 0)), V(0.7, 15.2, 0.7), "33363a", "m", "Post") M.part(world, CFrame.new(p + V(n * 5, 14.8, 0)), V(10, 0.5, 0.5), "33363a", "m", nil, false) head(p + V(n * 9, 13, 0), V(0, 0, -n), 2)
		for s = -1, 1, 2 do for i = -3, 3 do M.part(world, CFrame.new(c[1] + s * 23, 24.16, 560 + i * 5), V(4.6, 0.1, 2.4), "d8d6cc", "s", nil, false) end end -- zebra
	end
	-- cars that stand somewhere: x, z, direction, which ones
	local function park(x, zz, a, ...) table.insert(G.parks, { x, zz, a, { ... } }) end
	local E, WW, N0 = -math.pi / 2, math.pi / 2, 0
	for _, q in ipairs({ { -168, 544, WW }, { -112, 576, E }, { -78, 576, E }, { -100, 544, WW }, { 130, 544, WW }, { 176, 576, E }, { 206, 576, E } }) do park(q[1], q[2], q[3], "county", "mule", "dart", "kaido", "duchess", "brawler", "taxi", "hornet") end
	park(66, 544, WW, "cruiser") park(102, 544, WW, "cruiser")
	for _, x in ipairs({ -180, -108, -36, 108, 180 }) do park(x, 738, N0, "mule", "county", "dart", "duchess", "quad") end for i = 0, 3 do park(-184 + i * 22, 675.6, N0 + math.pi, "dart", "county", "goat", "van") end
	local cc = G.casinoCf for _, x in ipairs({ -46, -35, 38, 49 }) do local p = cc * V(x, 0, -48) park(p.X, p.Z, -2.214, "sable", "vanta", "duchess", "kaido", "bastion", "phantom") end
	local gs = facing("gas") for _, q in ipairs({ { 30, 14 }, { -11 + 7, -6 } }) do local p = gs * V(q[1], 0, q[2]) park(p.X, p.Z, select(2, gs:ToEulerAnglesYXZ()) + (q[1] == 30 and 0 or 0), "ridge", "van", "mule", "rally") end
	park(D.at("park", 22, -14).X, D.at("park", 22, -14).Z, 0.8, "ridge", "dart", "mule") park(D.at("air", -46, -12).X, D.at("air", -46, -12).Z, 0.3, "mule", "county") park(60, 796, N0, "taxi", "county") park(D.at("mill", -20, -58).X, D.at("mill", -20, -58).Z, 1, "rig") park(D.at("look", 24, 12).X, D.at("look", 24, 12).Z, 0.6, "hornet", "rally") park(D.at("farm", 24, -40).X, D.at("farm", 24, -40).Z, 2, "mule", "quad")
end
local function prison()
	local c = D.at("prison")
	local cf = CFrame.lookAt(c, V(c.X, c.Y, c.Z - 10)) -- the gate looks north, to the road
	local b = M.at(world, cf)
	G.jail = cf
	local wall, X, Z, H = "8d8a82", 96, 84, 22
	b(0, 0.1, 0, X * 2, 0.5, Z * 2, "6f6b62", "p")
	b(0, H / 2, Z, X * 2, H, 3, wall, "c") b(X, H / 2, 0, 3, H, Z * 2, wall, "c") b(-X, H / 2, 0, 3, H, Z * 2, wall, "c")
	for s = -1, 1, 2 do b(s * (X / 2 + 7), H / 2, -Z, X - 14, H, 3, wall, "c") for e = -1, 1, 2 do b(s * X, 15, e * Z, 9, 30, 9, wall, "c") b(s * X, 32.4, e * Z, 13, 6, 13, GLASS, "g") b(s * X, 36, e * Z, 15, 1.2, 15, "3b3d40", "r") M.light(world, (cf * CFrame.new(s * (X - 12), 26, e * (Z - 12))).Position, "fff0d0", 60, 1.2) end end
	b(0, H - 3, -Z, 28, 6, 3, wall, "c") local g = b(0, 8, -Z, 28, 16, 0.8, "4a4e53", "d") g.Name = "Gate"
	local s2 = b(0, H + 2.4, -Z, 40, 4, 0.8, "1d2126", "s") M.words(s2, Enum.NormalId.Front, "COUNTY PRISON", "e9dcb8")
	for i = -11, 11 do b(i * 8, H + 0.8, Z, 8, 0.2, 0.2, "9aa0a4", "m", 0, 0, 0.2 * (i % 2 == 0 and 1 or -1), nil, false) end
	-- the cell block
	b(-52, 9, 40, 72, 18, 1.4, "7c7a74", "c") b(-88, 9, 58, 1.4, 18, 36, "7c7a74", "c") b(-16, 9, 58, 1.4, 18, 36, "7c7a74", "c") b(-52, 18.4, 58, 74, 1, 38, "4a4a4c", "c") b(-52, 9, 76, 72, 18, 1.4, "7c7a74", "c")
	for i = 0, 4 do b(-80 + i * 14, 4.6, 66, 0.6, 9, 18, "8d8a82", "c") b(-73 + i * 14, 1.6, 71, 9, 0.7, 4, "5a6a72", "f") for k = 0, 5 do if k ~= 2 and k ~= 3 then b(-78.4 + i * 14 + k * 2.2, 4.6, 57, 0.3, 9, 0.3, "2f3236", "m", 0, 0, 0, "Post") end end end
	-- a door in the cell block wall: two pieces instead of one, with a hole between
	for _, p in ipairs(world:GetChildren()) do if p:IsA("BasePart") and p.Size == V(72, 18, 1.4) and (p.Position - (cf * V(-52, 9, 40))).Magnitude < 1 then p:Destroy() end end
	b(-70, 9, 40, 36, 18, 1.4, "7c7a74", "c") b(-32, 9, 40, 32, 18, 1.4, "7c7a74", "c") b(-50, 13.4, 40, 4.2, 9.2, 1.4, "7c7a74", "c") M.light(world, (cf * CFrame.new(-52, 14, 56)).Position, "e8f0ff", 44, 1.2)
	-- workshop, yard and the old fence
	local w = shop(cf * CFrame.new(58, 0, 52), { w = 40, d = 26, h = 11, wall = "6f7276", mat = "k", trim = "3b3d40", sign = "WORKSHOP", floor = "5e5a54", fm = "c", door = 8, blind = true })
	w(0, 1.9, 6, 20, 3.8, 3, "6b4a2e", "w") w(-14, 3, 9, 5, 6, 4, "8f2f2a", "m")
	for s = -1, 1, 2 do b(s * 20 + 20, 5.5, -10, 0.5, 11, 0.5, "c9ced2", "m", 0, 0, 0, "Post") b(s * 20 + 20, 11, -10 , 4, 3, 0.3, "e8e4d8", "s") end b(20, 0.4, -10, 44, 0.1, 26, "7a5a48", "s")
	for i = -1, 1 do b(-50 + i * 16, 1.6, -30, 9, 0.4, 3, "7a7a78", "m") b(-50 + i * 16, 0.8, -30, 1, 1.6, 1, "7a7a78", "m") end
	G.cell, G.tool, G.fence = cf * CFrame.new(-59, 3.5, 62), cf * CFrame.new(58, 0, 56), cf * CFrame.new(X - 5, 0, -20)
	local hole = b(X - 2.2, 4, -20, 1.4, 8, 10, "77756c", "k") hole.Name = "Hole" G.hole = hole
	G.out = cf * CFrame.new(X + 14, 3, -20)
	G.spawnCop = CFrame.new(D.at("police", 0, 34))
end
local function tidy() -- no grass growing through floors and sidewalks
	local E, n = Enum.Material, 0
	for _, p in ipairs(world:GetDescendants()) do
		if p:IsA("BasePart") and p.CanCollide and p.Name ~= "Road" and p.Size.Magnitude < 110 then
			local s, c = p.Size, p.CFrame
			local r, u, l = c.RightVector, c.UpVector, c.LookVector
			local function half(k) return (math.abs(r[k]) * s.X + math.abs(u[k]) * s.Y + math.abs(l[k]) * s.Z) / 2 end
			local hx, hy, hz = half("X"), half("Y"), half("Z")
			if hx > 3 and hz > 3 and hy < 2 then
				local at = p.Position local land = G.H(at.X, at.Z)
				if at.Y - hy < land + 2.5 and at.Y + hy > land - 1 then
					local area = Region3.new(at - V(hx + 1.5, hy + 6, hz + 1.5), at + V(hx + 1.5, hy + 2, hz + 1.5)):ExpandToGrid(4)
					T:ReplaceMaterial(area, 4, E.Grass, E.Ground) T:ReplaceMaterial(area, 4, E.LeafyGrass, E.Ground)
					n += 1 if n % 120 == 0 then task.wait() end
				end
			end
		end
	end
end
function G.build()
	shape()
	pave()
	town() task.wait()
	places() task.wait()
	prison() targets() morelife() task.wait()
	details()
	forest()
	world.Parent = W trees.Parent = W
	local c = Instance.new("Clouds") c.Cover, c.Density, c.Color, c.Parent = 0.74, 0.72, M.hex("c8ced8"), T
	sculpt()
	tidy()
	W:SetAttribute("Ready", true)
end
return G
