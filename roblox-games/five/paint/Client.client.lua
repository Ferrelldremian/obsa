-- Colour Clash: draws the floor, the lines, the painters and the list of who is winning
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W, N = Players.LocalPlayer, Kit.hex, UI.new, workspace, D.N
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Floor" folder.Parent = W
local function A(k, d) local v = W:GetAttribute(k) if v == nil then return d end return v end
local function body(plr) local c = (plr or me).Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
local function mine() return me:GetAttribute("Me") or 0 end
---------------------------------------------------------------- dials and the list
local bar = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(340, 74), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local pcL = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 6), Size = UDim2.fromOffset(316, 38), TextColor3 = hex("ffe45c") })
local timeL = new("TextLabel", bar, { Position = UDim2.fromOffset(12, 46), Size = UDim2.fromOffset(316, 22) })
local list = UI.scaled(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 12), Size = UDim2.fromOffset(212, 178), BackgroundTransparency = 0.25 }), 14))
local rows = {}
for i = 1, 6 do local f = UI.round(new("Frame", list, { Position = UDim2.fromOffset(6, 6 + (i - 1) * 28), Size = UDim2.fromOffset(200, 25), BackgroundTransparency = 0.1 }), 8) rows[i] = { f = f, n = new("TextLabel", f, { Position = UDim2.fromOffset(8, 3), Size = UDim2.fromOffset(130, 19), TextXAlignment = Enum.TextXAlignment.Left }), p = new("TextLabel", f, { Position = UDim2.fromOffset(140, 3), Size = UDim2.fromOffset(54, 19), TextXAlignment = Enum.TextXAlignment.Right }) } new("UIStroke", rows[i].n, { Thickness = 1.5, Color = UI.INK }) new("UIStroke", rows[i].p, { Thickness = 1.5, Color = UI.INK }) end
---------------------------------------------------------------- tiles: only the painted ones exist
local who, tile, pool, pop = {}, {}, {}, {}
local own, line = {}, {}
local function get() local p = table.remove(pool) if p then return p end return new("Part", nil, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.SmoothPlastic }) end
local BIG = Vector3.new(D.CELL, 0.5, D.CELL)
local function paint(c, quick)
	local o, l = own[c] or 0, line[c] or 0
	local q = who[l ~= 0 and l or o]
	local p = tile[c]
	if not q then if p then p.Parent = nil table.insert(pool, p) tile[c] = nil end return end
	if not p then p = get() tile[c] = p p.Parent = folder end
	local x = (c - 1) % N + (c - 1) // N
	if l ~= 0 then p.Color, p.Material, p.Transparency = hex(q[3]), Enum.Material.Neon, 0.1 else p.Color, p.Material, p.Transparency = hex(q[2]):Lerp(Color3.new(1, 1, 1), x % 2 == 0 and 0.12 or 0), Enum.Material.SmoothPlastic, 0 end
	local at = D.at(c)
	p.Size = l ~= 0 and Vector3.new(D.CELL, 0.4, D.CELL) or BIG
	p.CFrame = CFrame.new(at.X, l ~= 0 and 0.12 or 0, at.Z)
	if not quick and l == 0 then pop[p] = os.clock() end
end
function UI.on.who(l) who = {} for id, q in pairs(l) do who[tonumber(id)] = q end for c in pairs(own) do paint(c, true) end end
function UI.on.tiles(l, all)
	local quick = all or #l > 900
	for _, v in ipairs(l) do local c, o, k = v // 1024, v % 1024 // 32, v % 32 local was = own[c] own[c], line[c] = o, k paint(c, quick or was == o) end
end
function UI.on.clear() own, line = {}, {} for c, p in pairs(tile) do p.Parent = nil table.insert(pool, p) end tile, pop = {}, {} end
task.spawn(function() while not UI.me do task.wait(0.2) end UI.send("floor") end)
---------------------------------------------------------------- bots
local bots = {}
local function makeBot(id)
	local q = who[id] or { "Bot", "ffffff" }
	local m = Kit.static({ { "b", 0.55, 1, 0, 0.9, 2, 0.9, "3a3f58" }, { "b", -0.55, 1, 0, 0.9, 2, 0.9, "3a3f58" }, { "b", 0, 3, 0, 2, 2.1, 1.1, q[2] }, { "b", 1.45, 3, 0, 0.8, 2, 0.9, q[2] }, { "b", -1.45, 3, 0, 0.8, 2, 0.9, q[2] }, { "b", 0, 5, 0, 1.8, 1.8, 1.8, "ffe0b8" }, { "s", 0.42, 5.2, -0.9, 0.4, 0.5, 0.2, "20242e" }, { "s", -0.42, 5.2, -0.9, 0.4, 0.5, 0.2, "20242e" }, { "c", 0, 6.3, 0, 2.6, 0.5, 2.6, q[2] }, { "s", 0.4, 6.7, 0.2, 2, 0.9, 1.8, q[2] }, { "c", 1.5, 2.6, -1.3, 0.25, 3.4, 0.25, "b0764a", 1.2 }, { "b", 1.5, 3.2, -2.9, 0.8, 0.5, 1, q[2] } }, CFrame.new(), 1, folder, false)
	m.WorldPivot = CFrame.new()
	local g = new("BillboardGui", m:FindFirstChildWhichIsA("BasePart"), { Size = UDim2.fromOffset(120, 26), StudsOffset = Vector3.new(0, 7.4, 0), MaxDistance = 140 })
	local t = new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = q[1] }) new("UIStroke", t, { Thickness = 2, Color = UI.INK })
	return { m = m, a = 0 }
end
function UI.on.bots(l)
	local now = {}
	for _, q in ipairs(l) do now[q[1]] = true local o = bots[q[1]] local v = Vector3.new(q[2], 0.25, q[3]) if not o then o = makeBot(q[1]) o.at = v bots[q[1]] = o end if (v - o.at).Magnitude > 30 then o.at = v end o.to = v end
	for id, o in pairs(bots) do if not now[id] then o.m:Destroy() bots[id] = nil end end
end
---------------------------------------------------------------- power-ups
local ART = { bomb = { { "s", 0, 3, 0, 4, 4, 4, "ff5fd0" }, { "c", 0, 5.2, 0, 1, 1, 1, "2b2140" }, { "s", 0.6, 6.2, 0, 0.9, 0.9, 0.9, "ffe45c", 0, 0, 0, "n" } }, shoes = { { "b", 0, 2.6, 0, 2, 1.4, 4.4, "4bd0ff" }, { "b", 0, 3.8, 1.2, 2, 1.8, 2, "4bd0ff" }, { "b", 0, 1.8, 0, 2.2, 0.5, 4.6, "ffffff" }, { "b", 1.4, 4, 1.4, 0.3, 1.6, 2.4, "ffffff", 0.4 }, { "b", -1.4, 4, 1.4, 0.3, 1.6, 2.4, "ffffff", 0.4 } }, star = { { "k", 0, 5, 0, 2.4, 3, 1.2, "ffe45c", 0, 0, 0, "n" }, { "k", 1.9, 3.6, 0, 2.4, 3, 1.2, "ffe45c", 0, 0, -1.26, "n" }, { "k", 1.2, 1.5, 0, 2.4, 3, 1.2, "ffe45c", 0, 0, -2.5, "n" }, { "k", -1.2, 1.5, 0, 2.4, 3, 1.2, "ffe45c", 0, 0, 2.5, "n" }, { "k", -1.9, 3.6, 0, 2.4, 3, 1.2, "ffe45c", 0, 0, 1.26, "n" }, { "s", 0, 3.2, 0, 2.6, 2.6, 1.4, "ffe45c", 0, 0, 0, "n" } },
	roller = { { "c", 0, 4.4, 0, 2.2, 5, 2.2, "ff8a2f", 0, 0, math.pi / 2 }, { "b", 2.9, 3.4, 0, 0.4, 2.4, 0.4, "c9ccd8", 0, 0, 0, "m" }, { "b", 1.4, 2.3, 0, 3.2, 0.4, 0.4, "c9ccd8", 0, 0, 0, "m" }, { "b", 0, 1.3, 0, 0.9, 2.4, 0.9, "4b6fd6" } },
	ice = { { "k", 0, 4.9, 0, 3, 2.6, 3, "9fe8ff", 0, 0, 0, "n" }, { "k", 0, 2.3, 0, 3, 2.6, 3, "6fc4f0", math.pi, 0, 0, "n" }, { "s", 1.6, 5.4, 0.8, 0.7, 0.7, 0.7, "ffffff", 0, 0, 0, "n" }, { "s", -1.5, 2, -0.9, 0.6, 0.6, 0.6, "ffffff", 0, 0, 0, "n" } } }
local powers = {}
function UI.on.power(id, k, at) if powers[id] then return end local m = Kit.static(ART[k], CFrame.new(), 1.1, folder, false) m.WorldPivot = CFrame.new() powers[id] = { m = m, at = at, k = k } UI.burst(at + Vector3.new(0, 3, 0), 8, { D.POWERS[k].c }, 14, 0.6, 0.7) end
function UI.on.took(id) local q = powers[id] if q then UI.burst(q.at + Vector3.new(0, 3, 0), 14, { D.POWERS[q.k].c, "ffffff" }, 24, 0.7, 0.8) q.m:Destroy() powers[id] = nil end end
function UI.on.have(k) local q = D.POWERS[k] UI.big(q.n, q.d, q.c, 1.6) UI.tune({ 1.2, 1.5, 2 }) end
local shake = 0
function UI.on.boom(at, id, r) UI.snd("thud", 0.45, 0.8) local q = who[id] if q then UI.burst(at + Vector3.new(0, 2, 0), 34, { q[2], q[3], "ffffff" }, 20 + r * 6, 1.4, 1.1) end local b = body() if b and (b.Position - at).Magnitude < 60 then shake = 0.7 end end
function UI.on.roll(at, id, far) UI.snd("whoosh", 0.6, 0.7) local q = who[id] if not q then return end for i = -2, 2 do if i ~= 0 then for _, v in ipairs({ Vector3.xAxis, Vector3.zAxis }) do local p = at + v * (i / 2 * far * D.CELL) if math.abs(p.X) < D.HALF and math.abs(p.Z) < D.HALF then UI.burst(p + Vector3.new(0, 2, 0), 8, { q[2], q[3], "ffffff" }, 20, 1, 0.9) end end end end end
function UI.on.ice(at) UI.snd("ping", 2.4, 0.4) UI.burst(at + Vector3.new(0, 3, 0), 30, { "9fe8ff", "ffffff" }, 46, 1, 1) end
function UI.on.iced(by) UI.say("❄ " .. by .. " froze you! Slow for a moment", "9fe8ff", 2.4) UI.snd("thud", 1.6, 0.4) end
function UI.on.filled(id, n) if id ~= mine() and n > 60 then UI.snd("whoosh", 0.7, 0.2) end end
function UI.on.got(n, c) UI.snd("whoosh", 0.9, 0.4) UI.tune(n > 80 and { 1.2, 1.5, 1.8, 2.2 } or { 1.5, 1.8 }) local r = body() if r then UI.float(r.Position + Vector3.new(0, 4, 0), "+" .. n .. " tiles", "8dff7a") end if n > 80 then UI.big("HUGE! +" .. n .. " TILES", "+" .. c .. " coins", "8dff7a", 1.6) end end
function UI.on.cut(name, n, crown) UI.big(crown and "THE CROWN FALLS!" or "SNIP!", ("You cut %s's line and took all their land! +%d"):format(name, n), "ffe45c", 2.4) UI.tune({ 1, 1.4, 1.8, 2.2 }) end
function UI.on.lost(by) shake = 1.2 UI.big("SPLAT!", by and by .. " cut your line. Start again!" or "Start again!", "ff6a6a", 2.2) UI.snd("thud", 0.5, 1) end
function UI.on.saved() UI.big("PHEW!", "Your second chance saved your land", "4bd0ff", 2) UI.tune({ 1.4, 1.8 }) shake = 0.5 end
function UI.on.splat(id, at, by) local q = who[id] if q then UI.burst(at + Vector3.new(0, 3, 0), 26, { q[2], q[3] }, 34, 1.2, 1) end if id ~= mine() then UI.snd("thud", 0.9, 0.35) if who[by] and by ~= mine() then UI.say(who[by][1] .. " cut " .. (who[id] and who[id][1] or "?"), "ffffff", 1.8) end end end
function UI.on.start(k) for _, q in pairs(powers) do q.m:Destroy() end powers = {} UI.close() local q = D.ROUNDS[k or 1] UI.big(k == 1 and "PAINT!" or q.n, q.d, k == 1 and "ffffff" or "ffe45c", 3) UI.tune({ 0.8, 0.8, 0.8, 1.6 }) end
function UI.on.done(pl, pc, c, rec) UI.big(pl == 1 and "YOU WIN!" or "PLACE " .. pl, ("%s%% of the paper   +%s coins%s"):format(tostring(pc), UI.nice(c), rec and "   YOUR BIGGEST EVER!" or ""), pl == 1 and "ffd23f" or "ffffff", 5) UI.tune(pl == 1 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or { 1.2, 1.5 }) if pl == 1 then local r = body() if r then for i = 0, 3 do task.delay(i * 0.3, UI.burst, r.Position + Vector3.new(0, 6, 0), 20, { "ffd23f", "ff5fa8", "4bb3ff", "8dff7a" }, 34, 0.8, 1.4) end end end end
local king = 0
function UI.on.score(l, k)
	king = k or 0
	local shown = false
	for i, r in ipairs(rows) do
		local q = l[i]
		if i == 6 and not shown then for k, x in ipairs(l) do if x[1] == mine() then q = x q.k = k end end end -- you are always on the list
		r.f.Visible = q ~= nil and who[q[1]] ~= nil
		if r.f.Visible then local w = who[q[1]] r.f.BackgroundColor3 = hex(w[2]):Lerp(Color3.new(0, 0, 0), 0.18) r.n.Text = (q[1] == king and "👑 " or (q.k or i) .. ". ") .. w[1] r.p.Text = ("%.1f%%"):format(q[2] / (N * N) * 100) if q[1] == mine() then shown = true end end
	end
	for _, q in ipairs(l) do if q[1] == mine() then pcL.Text = ("%.1f%% is yours"):format(q[2] / (N * N) * 100) end end
end
local safe = {}
function UI.on.safe(l) safe = {} for _, id in ipairs(l) do safe[id] = true end end
function UI.changed(s) UI.chipL.Text = ("🏆 Wins %d  ·  best %.0f%%"):format(s.st.Wins or 0, (s.st.Best or 0) / (N * N) * 100) end
---------------------------------------------------------------- seen from above, like a painter
local cam, was, zoom = W.CurrentCamera, nil, 62
UIS.InputChanged:Connect(function(i, busy) if i.UserInputType == Enum.UserInputType.MouseWheel and not busy then zoom = math.clamp(zoom - i.Position.Z * 6, 40, 110) end end)
UIS.TouchPinch:Connect(function(_, k, v) zoom = math.clamp(zoom - v * 1.2, 40, 110) end)
Run:BindToRenderStep("Above", Enum.RenderPriority.Camera.Value + 1, function(dt)
	local r = body()
	if not r then return end
	cam.CameraType = Enum.CameraType.Scriptable
	was = was and was:Lerp(r.Position, math.min(1, dt * 8)) or r.Position
	if (was - r.Position).Magnitude > 60 then was = r.Position end
	shake = math.max(0, shake - dt * 1.7)
	local t = os.clock() * 15
	cam.CFrame = CFrame.lookAt(Vector3.new(was.X, zoom, was.Z + zoom * 0.52), Vector3.new(was.X, 0, was.Z)) * CFrame.new(math.noise(t, 1) * shake * 3, math.noise(t, 6) * shake * 3, 0)
	cam.FieldOfView = 62
end)
local stars = {}
local crown = Kit.static({ { "c", 0, 0, 0, 2.6, 0.9, 2.6, "ffc21f", 0, 0, 0, "m" }, { "k", 0.95, 1, 0, 0.8, 1.2, 0.8, "ffd23f" }, { "k", -0.95, 1, 0, 0.8, 1.2, 0.8, "ffd23f" }, { "k", 0, 1, 0.95, 0.8, 1.2, 0.8, "ffd23f" }, { "k", 0, 1, -0.95, 0.8, 1.2, 0.8, "ffd23f" }, { "s", 0, 0.2, 1.3, 0.6, 0.6, 0.4, "ff3b5c" } }, CFrame.new(), 1.3, nil, false) -- for whoever is in front
crown.WorldPivot = CFrame.new()
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	for p, t0 in pairs(pop) do
		local k = (t - t0) / 0.3
		if k >= 1 or not p.Parent then pop[p] = nil if p.Parent then p.Size = BIG p.CFrame = CFrame.new(p.Position.X, 0, p.Position.Z) end
		else p.CFrame = CFrame.new(p.Position.X, math.sin(k * math.pi) * 1.6, p.Position.Z) end
	end
	for id, o in pairs(bots) do
		local v = o.to - o.at
		o.at = o.at:Lerp(o.to, math.min(1, dt * 11))
		if v.Magnitude > 0.3 then local a = math.atan2(-v.X, -v.Z) o.a += ((a - o.a + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 12) end
		o.m:PivotTo(CFrame.new(o.at + Vector3.new(0, math.abs(math.sin(t * 13 + id)) * 0.5, 0)) * CFrame.Angles(0, o.a, math.sin(t * 13 + id) * 0.08))
	end
	for _, q in pairs(powers) do q.m:PivotTo(CFrame.new(q.at + Vector3.new(0, 0.8 + math.sin(t * 3) * 0.5, 0)) * CFrame.Angles(0, t * 2, 0)) end
	-- a bubble round painters who can't be cut, and the crown
	local head
	for id in pairs(who) do
		local at = bots[id] and bots[id].at + Vector3.new(0, 3, 0)
		if not at then for _, plr in ipairs(Players:GetPlayers()) do if plr:GetAttribute("Me") == id then local r = body(plr) at = r and r.Position end end end
		if id == king then head = at end
		local s = stars[id]
		if safe[id] and at then if not s then s = new("Part", folder, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Material = Enum.Material.ForceField, Color = hex("ffe45c"), Size = Vector3.one * 9 }) stars[id] = s end s.CFrame = CFrame.new(at) elseif s then s:Destroy() stars[id] = nil end
	end
	crown.Parent = head and folder or nil
	if head then crown:PivotTo(CFrame.new(head + Vector3.new(0, 7 + math.sin(t * 3) * 0.4, 0)) * CFrame.Angles(0, t * 1.5, 0)) end
	local st, left = A("State", "break"), math.max(0, math.ceil(A("Ends", 0) - W:GetServerTimeNow()))
	timeL.Text = st == "play" and ("%d:%02d left"):format(left // 60, left % 60) or st == "break" and ("Next painting in %d"):format(left) or "Time's up!"
	timeL.TextColor3 = st == "play" and left <= 15 and UI.RED or UI.WHITE
	if st == "break" then pcL.Text = "COLOUR CLASH!" end
	local out = false
	local r = body()
	if r then local c = D.cell(r.Position.X, r.Position.Z) out = c and own[c] ~= mine() end
	UI.tip(st == "break" and "The paper is being cleaned. Buy upgrades while you wait!" or st == "play" and (out and "Get back to your colour to keep it all!" or "Run off your colour and draw a loop") or nil)
end)
