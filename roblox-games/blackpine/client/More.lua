-- The bigger things a screen draws by itself: the pay train, the smugglers' plane, lasers, fire, smoke, things that fly, golden pinecones
local RS, W = game:GetService("ReplicatedStorage"), workspace
local Shared = RS:WaitForChild("Shared")
local D, M, X, N = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Make")), require(Shared:WaitForChild("Draw")), require(Shared:WaitForChild("Noise"))
local V, clock, hex = Vector3.new, os.clock, M.hex
local Y = {}
local solidF = Instance.new("Folder") solidF.Name = "Moving" solidF.Parent = W
Y.solid = solidF
-- a thing made of parts that moves as one: list of { part, place }
local function thing(list)
	local o = {}
	for _, q in ipairs(list) do local cf = CFrame.new(q[1], q[2], q[3]) * CFrame.Angles(0, q[9] or 0, 0) * CFrame.Angles(q[10] or 0, 0, q[11] or 0) local p = M.part(solidF, cf + V(0, -700, 0), V(q[4], q[5], q[6]), q[7], q[8], q[12], q[13] ~= false) p.Name = q[14] or "P" table.insert(o, { p, cf }) end
	return o
end
local function move(o, cf) for _, q in ipairs(o) do q[1].CFrame = cf * q[2] end end
---------------------------------------------------------------- the train
local train, ts, tv, tt, tat
local function wheels(l) for s = -1, 1, 2 do for _, z in ipairs({ -10, -6.6, 6.6, 10 }) do table.insert(l, { s * 2.8, 1.5, z, 0.7, 2.6, 2.6, "2a2c30", "m", 0, 0, 0, "Cyl", false }) end end return l end
local function buildTrain()
	local e = wheels({ { 0, 3, 0, 8.6, 1.4, 31, "17181b", "s" }, { 0, 7.4, 3, 6.6, 7.4, 22, "2f5a46", "s" }, { 0, 8.6, -10.6, 8.8, 9.8, 6, "2f5a46", "s" }, { 0, 5.6, -14.4, 7, 3.8, 2.6, "2f5a46", "s" }, { 0, 10.6, -13.7, 7.4, 2.8, 0.2, "1b222b", "g" }, { 0, 5.2, -15.8, 8.8, 0.9, 0.2, "d8a52a", "s" }, { 0, 2, -16, 8, 2, 0.8, "d8a52a", "m", 0, 0.3 }, { 0, 11.6, 6, 2.4, 1.2, 8, "3a3d41", "d" }, { 0, 12, 0, 1.6, 1.6, 1.6, "3a3d41", "m", 0, 0, 0, "Post" } })
	for s = -1, 1, 2 do table.insert(e, { s * 1.6, 7.8, -15.8, 1.1, 1.1, 0.3, "fff3d6", "n", 0, 0, 0, nil, false }) table.insert(e, { s * 3.4, 7, 3, 0.2, 1.2, 22, "d8a52a", "s", 0, 0, 0, nil, false }) end
	train = { thing(e) }
	for i = 1, 3 do
		local c = ({ "7a3a2a", "4a5a6a", "6a5a3a" })[i]
		local l = wheels({ { 0, 3, 0, 9, 1.2, 32, "17181b", "s" }, { 0, 12.4, 0, 9.4, 0.8, 32, "3a3d41", "m" }, { 4.4, 8, 0, 0.6, 8.6, 32, c, "w" }, { 0, 8, -15.8, 9, 8.6, 0.6, c, "w" }, { 0, 8, 15.8, 9, 8.6, 0.6, c, "w" }, { -4.4, 8, -10.6, 0.6, 8.6, 10.8, c, "w" }, { -4.4, 8, 10.6, 0.6, 8.6, 10.8, c, "w" }, { -4.5, 8, 0, 0.5, 8.6, 10.6, "8d9296", "d", 0, 0, 0, nil, true, "Door" }, { 0, 2.6, 17, 1, 0.8, 3, "17181b", "m" } })
		for k = -1, 1 do table.insert(l, { -1.6, 4.8, k * 3, 2.2, 2.4, 2, "c9b98a", "f", 0, 0, 0, nil, false, "Bag" .. k + 2 }) table.insert(l, { -1.6, 6.2, k * 3, 0.9, 0.6, 0.9, "8a7a50", "f", 0, 0, 0, nil, false, "Bag" .. k + 2 }) end
		table.insert(train, thing(l))
	end
end
local function wagons() local s = RS:GetAttribute("Wagons") or "xxx" for i = 1, 3 do local c = s:sub(i, i) local n = tonumber(c) for _, q in ipairs(train[i + 1]) do if q[1].Name == "Door" then q[1].Transparency, q[1].CanCollide, q[1].CanQuery = n and 1 or 0, n == nil, n == nil elseif q[1].Name:sub(1, 3) == "Bag" then q[1].Transparency = (n or 3) >= tonumber(q[1].Name:sub(4)) and 0 or 1 end end end end
function Y.train(dt, now)
	local s = RS:GetAttribute("Train")
	if not s then if train then for _, o in ipairs(train) do for _, q in ipairs(o) do q[1]:Destroy() end end train = nil end ts = nil N.train(nil) return end
	if not train then buildTrain() ts, tv, tt, tat = s, 0, s, now wagons() end
	if s ~= tt then local v = (s - tt) / math.max(0.03, now - tat) tv += (math.clamp(v, 0, 70) - tv) * 0.5 tt, tat = s, now elseif now - tat > 0.4 then tv = 0 end
	local goal = tt + tv * math.min(0.3, now - tat)
	ts = math.abs(goal - ts) > 60 and goal or ts + tv * dt + (goal - ts - tv * dt) * math.min(1, dt * 5)
	for i = 0, 3 do
		local a, b = D.along(math.max(0, ts - i * 36 + 11)), D.along(math.max(0, ts - i * 36 - 11))
		local c = (a - b).Magnitude > 0.5 and CFrame.lookAt((a + b) / 2, a) or CFrame.new(0, -700, 0)
		if ts - i * 36 < 8 then c = CFrame.new(0, -700, 0) end
		move(train[i + 1], c)
	end
	N.train(D.along(ts), tv)
	if tv > 20 and now > (Y.smokeAt or 0) then Y.smokeAt = now + 0.18 X.puff((D.along(ts)) + V(0, 14, 0), "4a4846", 1, 3) end
end
RS:GetAttributeChangedSignal("Wagons"):Connect(function() if train then wagons() end end)
---------------------------------------------------------------- the plane
local plane, prop, crates
local function buildPlane()
	plane = thing({ { 0, 3.4, 0, 5.2, 5, 22, "d8d4c8", "s" }, { 0, 3, -12.4, 4.6, 4, 3, "d8d4c8", "s" }, { 0, 5.2, -8.4, 4.4, 2.4, 4, "1b222b", "g" }, { 0, 4.4, 14, 3, 3, 9, "d8d4c8", "s", 0, 0.12 }, { 0, 6.4, -2, 46, 0.7, 6, "a34a1e", "s" }, { 0, 6, 17, 16, 0.5, 3.6, "a34a1e", "s" }, { 0, 9, 17.4, 0.6, 7, 4, "a34a1e", "s" }, { 0, 3.2, 0, 5.4, 0.8, 21, "a34a1e", "s", 0, 0, 0, nil, false }, { -2, 0.8, -4, 0.9, 2, 2, "17181b", "s", 0, 0, 0, "Cyl" }, { 2, 0.8, -4, 0.9, 2, 2, "17181b", "s", 0, 0, 0, "Cyl" }, { 0, 0.6, 16, 0.6, 1.2, 1.2, "17181b", "s", 0, 0, 0, "Cyl" } })
	for s = -1, 1, 2 do for _, q in ipairs(thing({ { s * 9, 5.6, -5.4, 2.4, 2.4, 5, "8d9296", "m" }, { s * 22.6, 6.6, -2, 0.7, 0.5, 0.7, s < 0 and "ff3a2a" or "3fdc5a", "n", 0, 0, 0, nil, false }, { s * 9, 5.6, -8.2, 0.4, 9, 0.2, "2a2c30", "s", 0, 0, 0, nil, false, "Prop" } })) do table.insert(plane, q) end end
end
local LAND, STAY = 14, 92
function Y.plane(dt, now)
	local t0 = RS:GetAttribute("Plane")
	if not t0 then if plane then for _, q in ipairs(plane) do q[1]:Destroy() end plane = nil end if crates then for _, c in ipairs(crates) do c:Destroy() end crates = nil end N.plane(nil) return end
	if not plane then buildPlane() end
	local e = W:GetServerTimeNow() - t0
	local c = D.at("air", 20, 34)
	local x, y, pitch = 0, 0, 0
	if e < LAND then local k = math.clamp(e / LAND, 0, 1) x = -1000 * (1 - k) ^ 1.7 y = 190 * math.max(0, 1 - k / 0.72) ^ 1.5 pitch = k < 0.72 and -0.09 or 0
	elseif e > LAND + STAY then local u = math.min(1.2, (e - LAND - STAY) / 13) x = 1100 * u * u y = 300 * math.max(0, u - 0.36) ^ 1.3 pitch = u > 0.36 and 0.2 or 0 end
	local parked = e >= LAND and e <= LAND + STAY
	local cf = CFrame.new(c + V(x, y + 0.6, 0)) * CFrame.Angles(0, -math.pi / 2, 0) * CFrame.Angles(pitch, 0, 0)
	local spin = now * (parked and 6 or 40)
	for _, q in ipairs(plane) do q[1].CFrame = q[1].Name == "Prop" and cf * q[2] * CFrame.Angles(0, 0, spin) or cf * q[2] end
	N.plane(cf.Position, parked)
	if parked and not crates then crates = {} for i = 1, 5 do local at = D.at("air", 6 + i * 5, 20 + (i % 2) * 5) local p = M.part(solidF, CFrame.new(at + V(0, 1.9, 0)) * CFrame.Angles(0, i, 0), V(3.4, 3.4, 3.4), "8a6a42", "w", nil, false) crates[i] = p end end
	if crates then local s = RS:GetAttribute("Crates") or "11111" for i, p in ipairs(crates) do p.Transparency = parked and s:sub(i, i) == "1" and 0 or 1 end end
end
---------------------------------------------------------------- lasers in the casino. The screen sees the touch, the server believes it only in that corridor
local beams
function Y.lasers(now, root, hit)
	if not beams then local f = W.World:FindFirstChild("Lasers") if not f then return end beams = {} for _, p in ipairs(f:GetChildren()) do table.insert(beams, { p, p.CFrame, tonumber(p.Name:sub(6)) }) end end
	local near = root and beams[1] and (root.Position - beams[1][2].Position).Magnitude < 160
	if not near then return end
	local on = not X.nopower
	for _, b in ipairs(beams) do
		local i = b[3]
		local y = i % 2 == 1 and math.sin(now * (1.1 + i * 0.12) + i) * 2.5 or (math.sin(now * 1.7 + i) > 0 and 2.2 or -1.9)
		b[1].CFrame = b[2] * CFrame.new(0, y, 0) b[1].Transparency = on and 0.1 or 1
		if on then local o = b[2]:PointToObjectSpace(root.Position) if math.abs(o.X) < 9 and math.abs(o.Z) < 0.9 and y > o.Y - 2.7 and y < o.Y + 1.8 and now > (Y.zap or 0) then Y.zap = now + 1 hit() X.snd("ping", 0.5, 0.6) X.shake = 0.5 end end
	end
end
---------------------------------------------------------------- fire, smoke and things in the air
local fires, flying = {}, {}
function Y.fire(at, r, secs) table.insert(fires, { at = at, r = r, till = clock() + secs, n = 0 }) N.fire(at, secs) end
function Y.smoke(at, r, secs)
	for i = 1, 16 do
		local a, d = i * 2.4, r * math.sqrt(i / 16) * 0.8
		local p = Instance.new("Part") p.Shape, p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow, p.Material, p.Color, p.Size, p.Position, p.Transparency = Enum.PartType.Ball, true, false, false, false, false, Enum.Material.SmoothPlastic, hex(i % 2 == 0 and "c9ccd0" or "b4b8bd"), V(2, 2, 2), at, 0.3 p.Parent = X.folder
		local TS = game:GetService("TweenService") local s = r * 0.85
		TS:Create(p, TweenInfo.new(1.8), { Size = V(s, s, s), Position = at + V(math.cos(a) * d, 2 + (i % 4) * 2.4, math.sin(a) * d), Transparency = 0.42 }):Play()
		task.delay(secs - 3, function() TS:Create(p, TweenInfo.new(3), { Transparency = 1 }):Play() task.wait(3) p:Destroy() end)
	end
end
function Y.toss(i, from, v, s, at) -- a thrown thing
	local p = M.part(X.folder, CFrame.new(from), V(0.9, 0.9, 0.9), ({ "3f4a36", "a86a2a", "8d9296" })[i] or "3f4a36", "s", "Ball", false)
	table.insert(flying, { p = p, from = from, v = v, t0 = clock(), s = s, at = at, stay = i == 1 and math.max(0, D.THROW[1].fuse - s) or 0, hot = i == 2 })
end
function Y.rocket(from, to, s, big)
	local p = M.part(X.folder, CFrame.lookAt(from, to), big and V(0.8, 0.8, 3) or V(0.8, 0.8, 1.2), big and "a82a1c" or "46503a", "m", nil, false)
	table.insert(flying, { p = p, from = from, to = to, t0 = clock(), s = s, big = big }) X.snd("launch", big and 0.5 or 0.8, 0.7, from) X.snd("whoosh", big and 0.4 or 0.6, 0.6, from)
end
function Y.things(dt, now)
	for i = #flying, 1, -1 do local o = flying[i] local e = now - o.t0
		if o.to then local k = math.min(1, e / o.s) local at = o.from:Lerp(o.to, k) + V(0, o.big and 0 or math.sin(k * math.pi) * 3, 0) o.p.CFrame = CFrame.new(at) * o.p.CFrame.Rotation if now > (o.puff or 0) then o.puff = now + 0.04 X.puff(at, o.big and "e8e4dc" or "8a8884", 1, o.big and 1.6 or 0.8) end if k >= 1 then o.p:Destroy() table.remove(flying, i) end
		else local k = math.min(e, o.s) o.p.CFrame = CFrame.new(e < o.s and o.from + o.v * k - V(0, 50 * k * k, 0) or o.at) * CFrame.Angles(e * 9, e * 5, 0) if o.hot and now > (o.puff or 0) then o.puff = now + 0.05 X.puff(o.p.Position, "ff9a3a", 1, 0.8) end if e > o.s + o.stay then o.p:Destroy() table.remove(flying, i) end end
	end
	for i = #fires, 1, -1 do local f = fires[i] if now > f.till then table.remove(fires, i) elseif now > f.n then f.n = now + 0.07 for _ = 1, 3 do local a, d = math.random() * 6.283, math.sqrt(math.random()) * f.r * 0.85 X.flame(f.at + V(math.cos(a) * d, 0.3, math.sin(a) * d)) end end end
end
---------------------------------------------------------------- golden pinecones that you have not found
local cones = {}
function Y.cones(spots, now, at)
	local seen = {}
	for _, q in ipairs(spots) do if q[1]:sub(1, 4) == "pine" and (q[4] - at).Magnitude < 260 then
		seen[q[1]] = true
		local c = cones[q[1]]
		if not c then c = { M.part(X.folder, CFrame.new(q[4]), V(1.5, 1.5, 1.5), "e8b83a", "m", "Ball", false), M.part(X.folder, CFrame.new(q[4]), V(1.1, 1.1, 1.1), "f5d06a", "m", "Ball", false), M.part(X.folder, CFrame.new(q[4]), V(0.4, 7, 0.4), "ffe08a", "n", nil, false) } c[3].Transparency = 0.7 cones[q[1]] = c end
		local y = math.sin(now * 2) * 0.3 c[1].CFrame, c[2].CFrame, c[3].CFrame = CFrame.new(q[4] + V(0, 1 + y, 0)), CFrame.new(q[4] + V(0, 1.9 + y, 0)), CFrame.new(q[4] + V(0, 5, 0))
	end end
	for id, c in pairs(cones) do if not seen[id] then for _, p in ipairs(c) do p:Destroy() end cones[id] = nil end end
end
return Y
