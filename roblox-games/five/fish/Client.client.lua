-- Sky Fishing: the line, the bite, the fight, the fish book, the balloon and the Sky Whale
local Players, RS, Run, TS, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("TweenService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex, new, W, V = Players.LocalPlayer, Kit.hex, UI.new, workspace, Vector3.new
UI.start(D.CFG)
local folder = Instance.new("Folder") folder.Name = "Drawn" folder.Parent = W
local function body() local c = me.Character return c and c:FindFirstChild("HumanoidRootPart") end
local function model(l, k) local m = Kit.static(l, CFrame.new(), k or 1, folder, false) m.WorldPivot = CFrame.new() return m end
---------------------------------------------------------------- dials
local bag = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(300, 58), BackgroundTransparency = 0.12 }), 18), nil, 0.5, 3))
local bagL = new("TextLabel", bag, { Position = UDim2.fromOffset(10, 6), Size = UDim2.fromOffset(280, 28) })
local bagV = new("TextLabel", bag, { Position = UDim2.fromOffset(10, 34), Size = UDim2.fromOffset(280, 19), TextColor3 = hex("ffe45c") })
local full = false
function UI.on.bag(n, max, v) full = n >= max bagL.Text = ("🧺 %d / %d fish"):format(n, max) bagL.TextColor3 = full and hex("ff8a8a") or UI.WHITE bagV.Text = n == 0 and "Your bucket is empty" or "worth " .. UI.nice(v) .. " coins" end
---------------------------------------------------------------- the fight: keep the fish inside the green bar
local fight = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.68, 0.5), Size = UDim2.fromOffset(120, 400), Visible = false, BackgroundTransparency = 0.08, ZIndex = 12 }), 22), nil, 0.3, 4))
local track = UI.round(new("Frame", fight, { Position = UDim2.fromOffset(16, 16), Size = UDim2.fromOffset(58, 368), BackgroundColor3 = hex("2f7fc0"), ZIndex = 13, ClipsDescendants = true }), 16)
new("UIGradient", track, { Color = ColorSequence.new(hex("bfeaff"), hex("4b7fc0")), Rotation = 90 })
local zone = UI.round(new("Frame", track, { Size = UDim2.fromScale(1, 0.3), BackgroundColor3 = hex("5fe06a"), BackgroundTransparency = 0.25, ZIndex = 14 }), 14)
local fishL = new("TextLabel", track, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(46, 46), Text = "🐟", ZIndex = 15 })
local prog = UI.round(new("Frame", fight, { Position = UDim2.fromOffset(84, 16), Size = UDim2.fromOffset(22, 368), BackgroundColor3 = hex("1a1530"), ZIndex = 13, ClipsDescendants = true }), 11)
local progF = UI.round(new("Frame", prog, { AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), Size = UDim2.fromScale(1, 0.3), ZIndex = 14 }), 11)
local cover = new("TextButton", UI.gui, { Size = UDim2.new(1, 0, 1, 60), Position = UDim2.fromOffset(0, -60), BackgroundTransparency = 1, Text = "", Visible = false, ZIndex = 11 }) -- hold anywhere
local state, held = "idle", false
local F = {}
cover.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then held = true end end)
UIS.InputEnded:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 or i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.ButtonR2 then held = false end end)
UIS.InputBegan:Connect(function(i) if state == "fight" and (i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.ButtonR2) then held = true end end)
local biteAt, castPos = 0, nil
local mark -- the big "!"
local act
local function press()
	if state == "idle" then
		if full then UI.on.full() return end
		UI.send("cast") act.wait(0.6)
	elseif state == "wait" then
		if os.clock() >= biteAt - 0.05 then state = "asked" UI.send("hook") else UI.send("pull") end
	end
end
act = UI.action("🎣\nCAST", -26, -130, 132, "2f9fe0", Enum.KeyCode.E, press)
UIS.InputBegan:Connect(function(i, busy) if not busy and state == "wait" and (i.UserInputType == Enum.UserInputType.MouseButton1 or i.UserInputType == Enum.UserInputType.Touch) and os.clock() >= biteAt then press() end end)
local function idle() state = "idle" fight.Visible, cover.Visible, held = false, false, false if mark then mark:Destroy() mark = nil end end
local rodPose
function UI.on.cast(at, wait) state, biteAt, castPos = "wait", os.clock() + wait, at UI.snd("whoosh", 1.2, 0.5) UI.snd("snap", 0.7, 0.3, 0.6) end
function UI.on.nothing() idle() UI.snd("whoosh", 1.6, 0.25) end
function UI.on.gone() idle() UI.say("Too slow! It swam away", "ff9a8a") UI.snd("thud", 1.3, 0.4) end
function UI.on.away() idle() UI.big("IT GOT AWAY!", "Hold to lift the green bar, let go to drop it", "ff8a8a", 2.2) UI.snd("thud", 0.8, 0.5) end
function UI.on.edge() UI.say("Go to the edge or a pier and look out over the clouds", "ffe45c", 2.4) end
function UI.on.full() UI.say("Your bucket is full! Sell your fish at the shop", "ff9a6a", 2.6) end
function UI.on.splash() UI.say("Splash! The clouds threw you back", "bfe8ff") end
function UI.on.fight(r, reel)
	state = "fight" fight.Visible, cover.Visible = true, true
	if mark then mark:Destroy() mark = nil end
	F = { r = r, z = 0.28, v = 0, size = 0.25 + reel * 0.018, f = 0.4, to = 0.5, t = 0, p = 0.35, clean = true, speed = 0.35 + r * 0.17 }
	fishL.Text = r >= 5 and "🐋" or r == 4 and "🦈" or r == 3 and "🐡" or "🐟"
	UI.tune({ 0.9, 1.2 })
end
Run.RenderStepped:Connect(function(dt)
	if state ~= "fight" then return end
	dt = math.min(dt, 0.05)
	F.v += (held and 2.5 or -2.3) * dt
	F.z += F.v * dt
	if F.z < 0 then F.z, F.v = 0, math.abs(F.v) * 0.35 elseif F.z > 1 - F.size then F.z, F.v = 1 - F.size, -math.abs(F.v) * 0.2 end
	F.t -= dt
	if F.t <= 0 then F.t = math.random() * 1.1 + 0.9 - F.r * 0.1 F.to = math.clamp(F.f + (math.random() - 0.5) * (0.5 + F.r * 0.16), 0.06, 0.94) end
	F.f += math.clamp(F.to - F.f, -F.speed * dt, F.speed * dt)
	local inside = F.f > F.z - 0.02 and F.f < F.z + F.size + 0.02
	if not inside then F.clean = false end
	F.p += (inside and 0.34 - F.r * 0.03 or -0.24) * dt
	zone.Size, zone.Position = UDim2.fromScale(1, F.size), UDim2.fromScale(0, 1 - F.z - F.size)
	zone.BackgroundColor3 = inside and hex("5fe06a") or hex("ffb52e")
	fishL.Position = UDim2.fromScale(0.5 + (inside and math.sin(os.clock() * 40) * 0.03 or 0), 1 - F.f)
	progF.Size = UDim2.fromScale(1, math.clamp(F.p, 0, 1))
	progF.BackgroundColor3 = hex("ff4b5f"):Lerp(hex("5fe06a"), math.clamp(F.p, 0, 1))
	if F.p >= 1 then state = "asked" fight.Visible, cover.Visible = false, false UI.send("land", true, F.clean) elseif F.p <= 0 then state = "asked" fight.Visible, cover.Visible = false, false UI.send("land", false) end
end)
---------------------------------------------------------------- what everybody sees: lines, floats and fish that jump out
local lines, shows = {}, {}
local function tip(plr) local c = plr.Character local h = c and (c:FindFirstChild("RightHand") or c:FindFirstChild("Right Arm")) local a = h and h:FindFirstChild("Tip") return a and a.WorldPosition end
local floatArt = { { "s", 0, 0.2, 0, 1.4, 1.4, 1.4, "ff3f4f" }, { "s", 0, -0.1, 0, 1.44, 1, 1.44, "ffffff" }, { "c", 0, 1.1, 0, 0.2, 0.8, 0.2, "2b2140" } }
function UI.on.caught(uid, id, w, kg, at)
	local plr = Players:GetPlayerByUserId(uid)
	if not plr then return end
	local k = math.clamp((kg / 3) ^ 0.33, 0.6, 5)
	table.insert(shows, { m = model(D.art(id, w), k), from = at, plr = plr, t = os.clock(), k = k, w = w })
	UI.burst(at, 16, { "ffffff", D.FISH[id].c }, 26, 1, 1)
end
function UI.on.mine(id, w, kg, worth, bonus, rec, perfect)
	idle()
	local q = D.FISH[id]
	local r = D.RARE[q.r]
	UI.big(D.WILD[w].n:upper() .. q.n:upper(), ("%s   %.1f kg   worth %s%s"):format(r.n, kg, UI.nice(worth), bonus > 0 and ("   NEW! +" .. UI.nice(bonus)) or rec and "   YOUR HEAVIEST!" or perfect and "   PERFECT!" or ""), D.WILD[w].c or r.c, 3)
	UI.tune(q.r >= 4 and { 1, 1.25, 1.5, 1.75, 2, 2.5 } or q.r >= 2 and { 1.2, 1.5, 1.9 } or { 1.3, 1.6 })
end
function UI.on.sold(n, c) UI.say(("Sold %d fish for %s coins!"):format(n, UI.nice(c)), "8dff7a", 2.4) UI.tune({ 1, 1.2, 1.4, 1.6, 1.8, 2 }) local r = body() if r then UI.burst(r.Position + V(0, 2, 0), 22, { "ffd23f", "ffe98a" }, 22, 0.7, 1) end end
Run.RenderStepped:Connect(function(dt)
	local t = os.clock()
	for _, plr in ipairs(Players:GetPlayers()) do
		local at, a, o = plr:GetAttribute("Line"), tip(plr), lines[plr]
		if at and a then
			if not o then o = { m = model(floatArt), l = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CastShadow = false, Color = UI.WHITE, Material = Enum.Material.Neon, Transparency = 0.35 }), t = t, a = a } lines[plr] = o end
			local k = math.min(1, (t - o.t) / 0.6)
			local bite = plr == me and state == "wait" and t >= biteAt
			local pos = o.a:Lerp(at, k) + V(0, math.sin(k * math.pi) * 9 + (k >= 1 and (bite and -1.2 + math.sin(t * 30) * 0.5 or math.sin(t * 2.5) * 0.25) or 0), 0)
			if plr == me and (state == "fight" or state == "asked") then pos += V(math.sin(t * 9) * 1.6, math.sin(t * 23) * 0.4 - 0.8, math.cos(t * 7) * 1.6) end
			o.m:PivotTo(CFrame.new(pos))
			local d = (pos - a).Magnitude
			o.l.Size, o.l.CFrame = V(0.07, 0.07, d), CFrame.lookAt((a + pos) / 2, pos)
			if k >= 1 and not o.splash then o.splash = true UI.burst(at, 9, { "ffffff" }, 12, 0.9, 0.7) end
			if bite and not mark then
				mark = new("BillboardGui", o.l, { Size = UDim2.fromScale(7, 9), StudsOffsetWorldSpace = V(0, 0, 0), AlwaysOnTop = true })
				local l = new("TextLabel", mark, { Size = UDim2.fromScale(1, 1), Text = "!", TextColor3 = hex("ff3f4f") }) new("UIStroke", l, { Thickness = 5, Color = UI.WHITE })
				UI.snd("ping", 2.2, 0.7) UI.snd("ping", 2.2, 0.7, 0.1) UI.burst(at, 8, { "ffffff", "bfe8ff" }, 16, 0.8, 0.6)
			end
		elseif o then o.m:Destroy() o.l:Destroy() lines[plr] = nil end
	end
	for plr, o in pairs(lines) do if not plr.Parent then o.m:Destroy() o.l:Destroy() lines[plr] = nil end end
	for i = #shows, 1, -1 do
		local s = shows[i]
		local k = t - s.t
		local r = s.plr.Character and s.plr.Character:FindFirstChild("HumanoidRootPart")
		if k > 3.4 or not r then s.m:Destroy() table.remove(shows, i) else
			local to = r.Position + V(0, 5 + s.k * 1.3, 0)
			local f = math.min(1, k / 0.8)
			s.m:PivotTo(CFrame.new(s.from:Lerp(to, f) + V(0, math.sin(f * math.pi) * 14, 0)) * CFrame.Angles(f < 1 and -f * 8 or 0, k * 2.4, math.sin(k * 14) * 0.12))
			if s.w > 1 and k % 0.2 < dt then UI.burst(s.m:GetPivot().Position, 2, { "ffe45c", "ffffff" }, 10, 0.4, 0.6) end
		end
	end
end)
---------------------------------------------------------------- the balloon and the fish book
local win = UI.scaled(UI.edge(UI.round(new("Frame", UI.gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.52), Size = UDim2.fromOffset(700, 440), Visible = false, ZIndex = 28, Active = true }), 20), UI.WHITE, 0.6, 3))
local winT = new("TextLabel", win, { Position = UDim2.fromOffset(20, 14), Size = UDim2.fromOffset(560, 38), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 29 })
UI.btn(win, "X", UI.RED, { Position = UDim2.fromOffset(638, 12), Size = UDim2.fromOffset(48, 42), ZIndex = 29 }, function() win.Visible = false end)
local list = new("ScrollingFrame", win, { Position = UDim2.fromOffset(16, 64), Size = UDim2.fromOffset(668, 362), BackgroundTransparency = 1, ScrollBarThickness = 8, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y, ZIndex = 29 })
local lay
local function clear(grid) for _, o in ipairs(list:GetChildren()) do o:Destroy() end lay = grid and new("UIGridLayout", list, { CellSize = UDim2.fromOffset(156, 130), CellPadding = UDim2.fromOffset(8, 8), SortOrder = Enum.SortOrder.LayoutOrder }) or new("UIListLayout", list, { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder }) end
local function book()
	if win.Visible and winT.Text:find("BOOK") then win.Visible = false return end
	clear(true)
	local n = 0
	for id, q in ipairs(D.FISH) do
		local best = UI.me and UI.me.st["f" .. id] or 0
		if best > 0 then n += 1 end
		local f = UI.edge(UI.round(new("Frame", list, { LayoutOrder = id, BackgroundColor3 = hex(best > 0 and "33285a" or "1a1530"), ZIndex = 29 }), 14), hex(D.RARE[q.r].c), best > 0 and 0.2 or 0.75, 2)
		if best > 0 then
			local v = new("ViewportFrame", f, { Position = UDim2.fromOffset(6, 2), Size = UDim2.fromOffset(144, 82), BackgroundTransparency = 1, ZIndex = 30, LightColor = Color3.new(1, 1, 1), Ambient = Color3.new(0.7, 0.7, 0.75) })
			Kit.static(D.art(id, 1), CFrame.new(), 1, v, false)
			local c = new("Camera", v, { CFrame = CFrame.lookAt(V(5.2, 1.6, -3.4), V(0, 0, 0.3)), FieldOfView = 48 }) v.CurrentCamera = c
		else new("TextLabel", f, { Position = UDim2.fromOffset(50, 16), Size = UDim2.fromOffset(56, 56), Text = "?", TextColor3 = hex("5a5080"), ZIndex = 30 }) end
		new("TextLabel", f, { Position = UDim2.fromOffset(6, 84), Size = UDim2.fromOffset(144, 20), Text = best > 0 and q.n or "? ? ?", TextColor3 = hex(D.RARE[q.r].c), ZIndex = 30 })
		new("TextLabel", f, { Position = UDim2.fromOffset(6, 105), Size = UDim2.fromOffset(144, 17), Text = best > 0 and ("best %.1f kg"):format(best / 10) or D.ISLES[q.z].n, TextColor3 = hex("d9cfff"), ZIndex = 30 })
	end
	winT.Text = ("FISH BOOK   %d of %d"):format(n, #D.FISH)
	win.Visible = true UI.snd("whoosh", 1.8, 0.2)
end
local function trips()
	clear(false)
	winT.Text = "WHERE TO?"
	local z = UI.me and math.max(1, UI.me.st.Zone or 1) or 1
	for i, q in ipairs(D.ISLES) do
		local f = UI.edge(UI.round(new("Frame", list, { LayoutOrder = i, Size = UDim2.new(1, -12, 0, 64), BackgroundColor3 = hex(q.top):Lerp(hex("231a3a"), 0.45), ZIndex = 29 }), 12))
		new("TextLabel", f, { Position = UDim2.fromOffset(14, 7), Size = UDim2.fromOffset(440, 26), Text = q.n, TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 30 })
		new("TextLabel", f, { Position = UDim2.fromOffset(14, 36), Size = UDim2.fromOffset(440, 19), Text = q.d, TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = hex("e6dcff"), ZIndex = 30 })
		local here, can = me:GetAttribute("At") == i, i == z + 1 and UI.me and UI.me.coins >= q.cost
		UI.btn(f, here and "HERE" or i <= z and "FLY" or i == z + 1 and "💰 " .. UI.nice(q.cost) or "🔒", here and hex("7d5cff") or (i <= z or can) and UI.GREEN or hex("5a5070"), { Position = UDim2.fromOffset(500, 10), Size = UDim2.fromOffset(140, 44), ZIndex = 30 }, function() if not here and (i <= z or can) then UI.send("trip", i) win.Visible = false end end)
	end
	win.Visible = true
end
UI.scaled(UI.btn(UI.gui, "📖 FISH BOOK", hex("2f9fe0"), { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 12), Size = UDim2.fromOffset(170, 48) }, book))
local shade = new("ColorCorrectionEffect", game:GetService("Lighting"), {})
local function mood(z) TS:Create(shade, TweenInfo.new(1.5), ({ { TintColor = Color3.new(1, 1, 1), Brightness = 0 }, { TintColor = hex("d0d8f0"), Brightness = -0.06 }, { TintColor = hex("ffe8f6"), Brightness = 0.02 }, { TintColor = hex("b8b8f4"), Brightness = -0.14 }, { TintColor = hex("ffd8c0"), Brightness = -0.05 } })[z]):Play() end
function UI.on.there(z) mood(z) UI.big(D.ISLES[z].n:upper(), D.ISLES[z].d, "ffffff", 2.4) UI.snd("whoosh", 0.7, 0.5) end
function UI.on.island(z) UI.tune({ 1, 1.25, 1.5, 2, 2.5 }) UI.say("New island! Eight new fish live here", "ffd23f", 3) end
me:GetAttributeChangedSignal("At"):Connect(function() mood(me:GetAttribute("At") or 1) end)
---------------------------------------------------------------- the Sky Whale swims by
local big
function UI.on.whale() UI.big("THE SKY WHALE!", "45 seconds of lucky fishing. Cast now!", "8fe8ff", 3.4) UI.tune({ 0.5, 0.6, 0.75, 1 }) end
function UI.changed(s) local n = 0 for id in ipairs(D.FISH) do if (s.st["f" .. id] or 0) > 0 then n += 1 end end UI.chipL.Text = ("🐟 %s caught  ·  📖 %d/40"):format(UI.nice(s.st.Fish or 0), n) end
local near = false
task.spawn(function() while true do
	task.wait(0.15)
	local r = body()
	if r then
		local q = D.ISLES[me:GetAttribute("At") or 1]
		local n = (r.Position - (q.at + V(-15, 2, -8))).Magnitude < 7
		if n and not near and not UI.isOpen() then trips() elseif not n and near and winT.Text == "WHERE TO?" then win.Visible = false end
		near = n
		act.b.Text = state == "wait" and (os.clock() >= biteAt and "❗\nPULL!" or "🎣\nWAIT...") or state == "idle" and "🎣\nCAST" or "💪\nHOLD"
		act.b.BackgroundColor3 = state == "wait" and os.clock() >= biteAt and UI.RED or hex(state == "wait" and "5a7a9a" or "2f9fe0")
		UI.tip(state == "fight" and "Hold anywhere to lift the bar. Keep the fish inside!" or state == "wait" and (os.clock() >= biteAt and "NOW! Tap!" or "Wait for the big red !") or full and "Bucket full: walk to the shop's green ring to sell" or UI.me and (UI.me.st.Fish or 0) < 2 and "Walk onto a pier, look at the clouds and press CAST" or nil)
	end
end end)
Run.RenderStepped:Connect(function()
	local left = (W:GetAttribute("Whale") or 0) - W:GetServerTimeNow()
	if left > 0 then
		if not big then big = model({ { "s", 0, 0, 0, 30, 24, 60, "8fc8ff" }, { "s", 0, -5, -4, 27, 18, 52, "e8f6ff" }, { "s", 0, 2, 34, 10, 8, 24, "8fc8ff" }, { "s", 10, 5, 46, 20, 2.4, 10, "8fc8ff", 0, 0.5, 0.2 }, { "s", -10, 5, 46, 20, 2.4, 10, "8fc8ff", 0, -0.5, -0.2 }, { "s", 19, -6, -4, 18, 2.4, 10, "8fc8ff", 0, -0.4, -0.4 }, { "s", -19, -6, -4, 18, 2.4, 10, "8fc8ff", 0, 0.4, 0.4 }, { "s", 12.4, 1, -20, 3.4, 3.8, 3.4, "ffffff" }, { "s", -12.4, 1, -20, 3.4, 3.8, 3.4, "ffffff" }, { "s", 13.6, 1, -20.6, 1.9, 2.2, 1.9, "14101c" }, { "s", -13.6, 1, -20.6, 1.9, 2.2, 1.9, "14101c" }, { "c", 0, 16, -8, 2, 9, 2, "ffffff", 0, 0, 0, "n" }, { "s", 0, 22, -8, 9, 3, 9, "ffffff", 0, 0, 0, "n" }, { "s", 6, 10, 6, 2, 1, 2, "ffe45c", 0, 0, 0, "n" }, { "s", -7, 9, 0, 2, 1, 2, "ffe45c", 0, 0, 0, "n" }, { "s", 2, 11.4, 14, 2, 1, 2, "ffe45c", 0, 0, 0, "n" } }) end
		local c = D.ISLES[me:GetAttribute("At") or 1].at
		local a = left / D.WHALE * math.pi * 2
		local p = c + V(math.cos(a) * 105, 16 + math.sin(left * 0.7) * 6, math.sin(a) * 105)
		big:PivotTo(CFrame.lookAt(p, p + V(math.sin(a), math.cos(left * 0.7) * 0.05, -math.cos(a))))
	elseif big then big:Destroy() big = nil end
end)
