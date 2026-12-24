-- Torches Out on one player's screen: the picture, the buttons and the sounds. The server decides everything that counts.
local Players, RS, Run, UIS, Lighting, Tween = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("UserInputService"), game:GetService("Lighting"), game:GetService("TweenService")
local Shared = RS:WaitForChild("Shared")
local C, Data, Figure, Dungeon, Kit, Models = require(Shared:WaitForChild("Core")), require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Figure")), require(Shared:WaitForChild("Dungeon")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("Models"))
local remote, state = RS:WaitForChild("Torches"), RS:WaitForChild("TorchesState")
local me = Players.LocalPlayer
local K, AT = Data.K, Data.AT
local rgb = Color3.fromRGB
local INK, CARD, HOT, GREEN, RED, WHITE, SOFT, BLUE = rgb(20, 17, 30), rgb(43, 37, 62), rgb(255, 166, 64), rgb(70, 200, 120), rgb(225, 66, 66), Color3.new(1, 1, 1), rgb(196, 188, 214), rgb(92, 120, 240)
local st = { me = nil, round = nil, snap = nil, mine = nil, on = false, watch = nil, phase = "camp" }
local W, figs, fxs = nil, {}, {}

---------------------------------------------------------------- the screen
local gui = Instance.new("ScreenGui")
gui.Name, gui.ResetOnSpawn, gui.DisplayOrder, gui.ZIndexBehavior = "Torches", false, 5, Enum.ZIndexBehavior.Sibling
gui.Parent = me:WaitForChild("PlayerGui")
local function mk(class, parent, props) local o = Instance.new(class) for k, v in pairs(props) do o[k] = v end o.Parent = parent return o end
local function round(o, r) mk("UICorner", o, { CornerRadius = UDim.new(0, r or 12) }) return o end
local function edge(o, c, t) mk("UIStroke", o, { Color = c or WHITE, Thickness = t or 2, Transparency = 0.35, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) return o end
local function text(parent, t, pos, size, ts, props)
	local o = mk("TextLabel", parent, { BackgroundTransparency = 1, Position = pos, Size = size, Font = Enum.Font.FredokaOne, TextSize = ts, TextColor3 = WHITE, Text = t, TextWrapped = true })
	for k, v in pairs(props or {}) do o[k] = v end
	return o
end
local function button(parent, t, pos, size, c, ts, f)
	local b = edge(round(mk("TextButton", parent, { Position = pos, Size = size, BackgroundColor3 = c, Font = Enum.Font.FredokaOne, TextSize = ts or 18, TextColor3 = WHITE, Text = t, TextWrapped = true, AutoButtonColor = true })))
	if f then b.Activated:Connect(f) end
	return b
end
local off, px = UDim2.fromOffset, UDim2.new
local scales = {}
local function scaled(o) table.insert(scales, mk("UIScale", o, {})) return o end
local function fit()
	local v = workspace.CurrentCamera.ViewportSize
	local s = math.clamp(math.min(v.X / 844, v.Y / 390), 0.78, 1.5)
	if v.Y > v.X then s = math.clamp(v.X / 390, 0.78, 1.4) end
	for _, u in ipairs(scales) do u.Scale = s end
	if st.tall ~= (v.Y > v.X) then -- a phone held upright has no room for everything side by side
		st.tall = v.Y > v.X
		local top, mates = gui:FindFirstChild("Top"), gui:FindFirstChild("Mates")
		if top and mates then top.Position, mates.Position = UDim2.new(0.5, 0, 0, st.tall and 86 or 6), UDim2.fromOffset(12, st.tall and 160 or 50) else st.tall = nil end
	end
	return v, s
end
local SOUND = { good = "electronicpingshort.wav", bad = "bass.wav", grab = "swordslash.wav", tap = "clickfast.wav", snap = "snap.mp3" }
local sounds = {}
for k, f in pairs(SOUND) do sounds[k] = mk("Sound", gui, { SoundId = "rbxasset://sounds/" .. f, Volume = 0.5 }) end
local function play(k, pitch) local s = sounds[k] s.PlaybackSpeed = pitch or 1 s:Play() end

-- the top: how the round is going, and where to go next
local top = scaled(mk("Frame", gui, { Name = "Top", AnchorPoint = Vector2.new(0.5, 0), Position = px(0.5, 0, 0, 6), Size = off(330, 74), BackgroundTransparency = 1 }))
local bar = round(mk("Frame", top, { Position = off(35, 0), Size = off(260, 34), BackgroundColor3 = INK, BackgroundTransparency = 0.25 }), 17)
local pips = {}
for i = 1, C.NEED do pips[i] = round(mk("Frame", bar, { Position = off(14 + (i - 1) * 25, 8), Size = off(18, 18), BackgroundColor3 = CARD }), 9) end
local barText = text(bar, "0 of 5 runes", off(140, 2), off(112, 30), 16)
local goal = text(top, "", off(0, 38), off(330, 24), 17, { TextStrokeTransparency = 0.4 })
local arrow = text(top, "➤", off(0, 38), off(26, 24), 22, { TextColor3 = HOT, TextStrokeTransparency = 0.4 })
-- everyone in the round, on the left
local mates = scaled(mk("Frame", gui, { Name = "Mates", Position = off(12, 50), Size = off(150, 200), BackgroundTransparency = 1 }))
local mateRows = {}
for i = 1, 8 do
	local f = round(mk("Frame", mates, { Position = off(0, (i - 1) * 25), Size = off(138, 23), BackgroundColor3 = INK, BackgroundTransparency = 0.4, Visible = false }), 8)
	mateRows[i] = { f = f, t = text(f, "", off(8, 0), off(126, 23), 14, { TextXAlignment = Enum.TextXAlignment.Left, TextTruncate = Enum.TextTruncate.AtEnd, TextWrapped = false }) }
end
-- the round buttons, under the right thumb
local pad = scaled(mk("Frame", gui, { Name = "Pad", AnchorPoint = Vector2.new(1, 1), Position = px(1, -10, 1, -10), Size = off(190, 180), BackgroundTransparency = 1 }))
local function padButton(name, x, y, s, c) local b = edge(round(mk("TextButton", pad, { Name = name, Position = off(x, y), Size = off(s, s), BackgroundColor3 = c, BackgroundTransparency = 0.12, Font = Enum.Font.FredokaOne, TextSize = s > 80 and 17 or 14, TextColor3 = WHITE, Text = "", TextWrapped = true }), s)) return b end
local bigB, sideB, topB = padButton("Big", 98, 88, 90, HOT), padButton("Side", 16, 106, 70, CARD), padButton("Item", 112, 8, 70, CARD)
-- waking a rune: tap the sign that matches
local quiz = scaled(edge(round(mk("Frame", gui, { Name = "Quiz", AnchorPoint = Vector2.new(0.5, 1), Position = px(0.5, 0, 1, -10), Size = off(292, 150), BackgroundColor3 = INK, BackgroundTransparency = 0.08, Visible = false }), 18), BLUE, 3))
local quizBar = round(mk("Frame", quiz, { Position = off(14, 10), Size = off(264, 8), BackgroundColor3 = CARD }), 4)
local quizFill = round(mk("Frame", quizBar, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = BLUE }), 4)
local quizSign = text(quiz, "🌙", off(14, 22), off(70, 50), 42)
local quizTip = text(quiz, "Tap the same sign below", off(90, 24), off(190, 46), 17, { TextXAlignment = Enum.TextXAlignment.Left })
local picks = {}
for i = 1, 4 do picks[i] = button(quiz, "", off(14 + (i - 1) * 67, 78), off(62, 60), CARD, 34, function() local m = st.mine if m and m.o then remote:FireServer("pick", m.o[i]) play("tap") end end) end
-- a big message in the middle, and a small one for news
local big = text(gui, "", px(0.5, 0, 0.3, 0), off(560, 46), 40, { AnchorPoint = Vector2.new(0.5, 0.5), TextStrokeTransparency = 0.2, Visible = false, TextScaled = true }) mk("UITextSizeConstraint", big, { MaxTextSize = 40 }) mk("UISizeConstraint", big, { MaxSize = Vector2.new(560, 46) }) big.Size = px(0.92, 0, 0, 46)
local small = text(gui, "", px(0.5, 0, 0.3, 26), px(0.86, 0, 0, 44), 18, { AnchorPoint = Vector2.new(0.5, 0), TextStrokeTransparency = 0.3, Visible = false, TextColor3 = rgb(255, 230, 190) }) mk("UISizeConstraint", small, { MaxSize = Vector2.new(520, 60) })
local bigN = 0
local function flash(a, b, c, secs) bigN += 1 local n = bigN big.Text, small.Text, big.TextColor3 = a, b or "", c or WHITE big.Visible, small.Visible = true, true task.delay(secs or 3, function() if n == bigN then big.Visible, small.Visible = false, false end end) end
local news = {}
local newsBox = scaled(mk("Frame", gui, { Name = "News", AnchorPoint = Vector2.new(1, 0), Position = px(1, -12, 0, 8), Size = off(200, 90), BackgroundTransparency = 1 }))
for i = 1, 3 do news[i] = text(newsBox, "", off(0, (i - 1) * 24), off(200, 23), 14, { TextXAlignment = Enum.TextXAlignment.Right, TextStrokeTransparency = 0.4, TextTruncate = Enum.TextTruncate.AtEnd, TextWrapped = false }) end
local newsN = 0
local function tell(t, c)
	for i = 3, 2, -1 do news[i].Text, news[i].TextColor3 = news[i - 1].Text, news[i - 1].TextColor3 end
	news[1].Text, news[1].TextColor3 = t, c or WHITE
	newsN += 1 local n = newsN
	task.delay(6, function() if n == newsN then for i = 1, 3 do news[i].Text = "" end end end)
end
-- red edges when the hunter is near
local danger = {}
for i, q in ipairs({ { px(0, 0, 0, 0), px(0, 70, 1, 0), 0 }, { px(1, -70, 0, 0), px(0, 70, 1, 0), 180 }, { px(0, 0, 1, -50), px(1, 0, 0, 50), 270 } }) do
	local f = mk("Frame", gui, { Name = "Danger", Position = q[1], Size = q[2], BackgroundColor3 = RED, BorderSizePixel = 0, BackgroundTransparency = 1, ZIndex = 0 })
	mk("UIGradient", f, { Rotation = q[3], Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0), NumberSequenceKeypoint.new(1, 1) }) })
	danger[i] = f
end

-- the camp: next round, flames, role, help
local camp = scaled(mk("Frame", gui, { Name = "Camp", AnchorPoint = Vector2.new(0.5, 1), Position = px(0.5, 0, 1, -10), Size = off(372, 96), BackgroundTransparency = 1 }))
local waitText = text(camp, "", off(0, 0), off(372, 34), 22, { TextStrokeTransparency = 0.3 })
local nowB = button(camp, "▶ START", off(0, 42), off(88, 50), GREEN, 17, function() remote:FireServer("now") play("tap") end)
local ROLES = { any = { "🎲 ANY", "run" }, run = { "🔥 RUNNER", "hunt" }, hunt = { "👹 HUNTER", "any" } }
local roleB = button(camp, "🎲 ANY", off(94, 42), off(104, 50), CARD, 16, function() local r = st.me and st.me.role or "any" remote:FireServer("role", ROLES[r][2]) play("tap") end)
local flameB = button(camp, "🕯️ FLAMES", off(204, 42), off(104, 50), CARD, 16)
local helpB = button(camp, "?", off(314, 42), off(50, 50), CARD, 24)
local watchBar = scaled(mk("Frame", gui, { Name = "Watch", AnchorPoint = Vector2.new(0.5, 1), Position = px(0.5, 0, 1, -10), Size = off(300, 48), BackgroundTransparency = 1, Visible = false }))
local watchB = button(watchBar, "👁️ WATCH THE ROUND", off(0, 0), off(300, 44), BLUE, 17)
-- windows
local function window(name, w, h, title)
	local f = scaled(edge(round(mk("Frame", gui, { Name = name, AnchorPoint = Vector2.new(0.5, 0.5), Position = px(0.5, 0, 0.5, 0), Size = off(w, h), BackgroundColor3 = INK, Visible = false, ZIndex = 10 }), 18), HOT, 3))
	text(f, title, off(18, 10), off(w - 76, 30), 24, { TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = HOT })
	button(f, "X", off(w - 48, 8), off(38, 34), RED, 18, function() f.Visible = false end)
	return f
end
local help = window("Help", 360, 300, "HOW TO PLAY")
for i, l in ipairs({ { "🔥", "Your torch is your light. It also shows the hunter where you are" }, { "🌑", "Hunter near? Put your torch OUT and hide in the dark" }, { "🌙", "Wake 5 rune stones: tap the sign that matches" }, { "🔒", "Friends in a cage? Hold SAVE next to them" }, { "🚪", "When 5 runes glow, hold OPEN at an exit and run out" } }) do
	text(help, l[1], off(14, 6 + i * 40), off(40, 38), 26)
	text(help, l[2], off(60, 6 + i * 40), off(286, 38), 15, { TextXAlignment = Enum.TextXAlignment.Left })
end
button(help, "GOT IT", off(110, 250), off(140, 40), GREEN, 18, function() help.Visible = false remote:FireServer("seen") end)
helpB.Activated:Connect(function() help.Visible = not help.Visible end)
local flameW = window("Flames", 360, 270, "FLAMES")
text(flameW, "Escape from the dungeon to get new flames", off(18, 40), off(324, 20), 14, { TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = SOFT })
local flameCards = {}
for i, q in ipairs(Data.FLAMES) do
	local b = button(flameW, "", off(16 + ((i - 1) % 4) * 83, 68 + math.floor((i - 1) / 4) * 98), off(78, 92), CARD, 14, function() remote:FireServer("flame", i) play("tap") end)
	local dot = round(mk("Frame", b, { Position = off(24, 10), Size = off(30, 30), BackgroundColor3 = q[3] }), 15)
	round(mk("Frame", dot, { Position = off(8, 10), Size = off(14, 14), BackgroundColor3 = q[4] }), 7)
	text(b, q[1], off(0, 44), off(78, 20), 14)
	flameCards[i] = { b = b, t = text(b, "", off(0, 64), off(78, 20), 12, { TextColor3 = SOFT }) }
end
flameB.Activated:Connect(function() flameW.Visible = not flameW.Visible end)
local over = window("Over", 360, 290, "ROUND OVER")
local overTitle = over:FindFirstChildOfClass("TextLabel")
local overSub = text(over, "", off(18, 40), off(324, 22), 15, { TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = SOFT })
local overRows = {}
for i = 1, 9 do overRows[i] = text(over, "", off(18, 42 + i * 23), off(324, 22), 15, { TextXAlignment = Enum.TextXAlignment.Left }) end

---------------------------------------------------------------- light: evening in the camp, night in the dungeon
local function mood(air)
	if air then
		air = air:Lerp(rgb(92, 84, 128), 0.45) -- a little moonlight, so black corners still have a shape
		Lighting.ClockTime, Lighting.Brightness, Lighting.Ambient, Lighting.OutdoorAmbient, Lighting.FogColor, Lighting.FogEnd = 0, 0, air, air, rgb(6, 5, 10), 190
	else
		Lighting.ClockTime, Lighting.Brightness, Lighting.Ambient, Lighting.OutdoorAmbient, Lighting.FogColor, Lighting.FogEnd = 18.4, 1, rgb(92, 78, 110), rgb(104, 88, 120), rgb(60, 44, 74), 600
	end
end
mood(nil)
-- a player's own body stands right in front of the torch: no black shadow over the path, and big wings are hidden while a round is on
task.spawn(function()
	while true do
		task.wait(0.5)
		for _, plr in ipairs(Players:GetPlayers()) do
			local ch = plr.Character
			for _, d in ipairs(ch and ch:GetDescendants() or {}) do
				if d:IsA("BasePart") then
					if d.CastShadow then d.CastShadow = false end
					if d.Name == "Handle" and d.Parent:IsA("Accessory") and math.max(d.Size.X, d.Size.Y, d.Size.Z) > 2.4 then
						-- not LocalTransparencyModifier: Roblox's camera resets that one when a wall pushes it close
						local was = d:GetAttribute("Was")
						if st.phase ~= "camp" then if not was then d:SetAttribute("Was", d.Transparency) end d.Transparency = 1
						elseif was then d.Transparency = was d:SetAttribute("Was", nil) end
					end
				end
			end
		end
	end
end)

---------------------------------------------------------------- the dungeon and everyone in it
local function role() local r = st.round return r and r.me > 0 and r.who[r.me].role or nil end
local function rowOf(i) return st.snap and st.snap.p[i] end
local function mineRow() return st.round and st.round.me > 0 and rowOf(st.round.me) or nil end
local function clear()
	if W then W.dir:Destroy() W = nil end
	for _, f in pairs(figs) do if f.model then f.model:Destroy() end if f.extra then for _, p in ipairs(f.extra) do p:Destroy() end end end
	figs, fxs = {}, {}
end
local function label(part, up, dist)
	local b = mk("BillboardGui", part, { Size = off(150, 40), StudsOffset = Vector3.new(0, up, 0), AlwaysOnTop = true, MaxDistance = dist, LightInfluence = 0 })
	return b, text(b, "", px(0, 0, 0, 0), px(1, 0, 1, 0), 15, { TextStrokeTransparency = 0.3 })
end
local function flameOf(i) local c = st.round.who[i] return Data.FLAMES[c.f or 1] end
local function person(i) -- the body for one player: their own avatar with a torch, or a figure
	local w = st.round.who[i]
	local f = figs[i]
	local plr = w.id ~= 0 and not w.bot and Players:GetPlayerByUserId(w.id) or nil
	local root = plr and plr.Character and plr.Character:FindFirstChild("HumanoidRootPart") or nil
	local kind = w.role == "hunt" and "h" or root and "a" or "f"
	if f and f.how == kind and (kind ~= "a" or f.root == root and root.Parent) then f.av = root return f end
	if f then if f.model then f.model:Destroy() end if f.extra then for _, p in ipairs(f.extra) do p:Destroy() end end end
	if kind == "a" then
		f = { how = "a", root = root, av = root, extra = {} }
		f.extra = Kit.stick(Models.runner.torch, root, CFrame.new(1.45, 0.2, -1.3) * CFrame.Angles(-0.35, 0, 0), K, W.dir)
		f.fire = f.extra[#f.extra]
	else
		f = Figure.new(w.role == "hunt" and st.round.hunter or nil, w.c, W.dir)
		f.how, f.av = kind, root
	end
	local q = flameOf(i)
	if w.role == "hunt" then
		local P = Models.HUNT[st.round.hunter]
		f.light = mk("PointLight", f.fire, { Color = Color3.fromHex(P.light[1]), Range = P.light[2] * K * 1.25, Brightness = 1.6 })
	else
		f.flame, f.light = Dungeon.fire(f.fire, q[3], q[4], 3, i == st.round.me and 34 or 28, 1.7)
		f.light.Shadows = true
		f.flame.Enabled, f.light.Enabled = false, false
		f.rainbow = w.f == 8
	end
	f.tag, f.tagText = label(f.root, w.role == "hunt" and 6 or 3.6, 400)
	f.tag.Enabled = false
	figs[i] = f
	return f
end
local function begin(r)
	clear()
	st.round, st.snap, st.mine, st.watch, st.on = r, nil, nil, nil, false
	W = Dungeon.build(r.seed, r.me > 0 and r.who[r.me].role == "hunt")
	for i, q in ipairs(W.runes) do q.tag, q.text = label(q.o, 5, 260) end
	for i, q in ipairs(W.exits) do q.tag, q.text = label(q.lamp, 3, 600) q.tag.Enabled = false end
	for i in ipairs(r.who) do person(i) end
	remote:FireServer("built")
end
local function smokeAt(x, z)
	local p = mk("Part", W.dir, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1, Size = Vector3.new(16, 6, 16), CFrame = CFrame.new(Dungeon.pos(x, z, 3)) })
	for i = 1, 9 do local a = i * 0.7 mk("Part", p, { Shape = Enum.PartType.Ball, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Transparency = 0.25, Color = rgb(120, 124, 138), Size = Vector3.new(8, 8, 8), CFrame = CFrame.new(Dungeon.pos(x, z, 3 + i % 3)) * CFrame.new(math.sin(a) * 5 * (i > 1 and 1 or 0), 0, math.cos(a) * 5 * (i > 1 and 1 or 0)) }) end
	return p
end
local function decoyAt(x, z, i)
	local m = Kit.static(Models.THINGS.decoy, CFrame.new(Dungeon.pos(x, z)), K, W.dir)
	local p = mk("Part", m, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1, Size = Vector3.new(0.5, 0.5, 0.5), CFrame = CFrame.new(Dungeon.pos(x, z, 2.6)) })
	Dungeon.fire(p, rgb(255, 150, 50), rgb(255, 230, 150), 3, 28, 1.6)
	return m
end

---------------------------------------------------------------- news from the server
local function nameOf(i) local w = st.round and st.round.who[i] return not w and "?" or i == st.round.me and "You" or w.name end
local function showMe()
	local m = st.me
	if not m then return end
	roleB.Text = ROLES[m.role][1]
	for i, q in ipairs(flameCards) do local open = m.esc >= Data.FLAMES[i][2] q.t.Text = m.flame == i and "ON" or open and "Tap to use" or "🔒 " .. Data.FLAMES[i][2] .. " escapes" q.b.BackgroundColor3 = m.flame == i and rgb(92, 66, 150) or CARD end
	if not m.seen and not st.told then st.told = true help.Visible = true end
end
local function screen()
	local r, row = role(), mineRow()
	local inside = st.on and r ~= nil and row and (row[4] == "run" or row[4] == "caged") and st.phase == "round"
	local watching = st.on and st.watch ~= nil and not inside
	pad.Visible = inside and row[4] == "run"
	top.Visible, mates.Visible = inside or watching, inside or watching
	camp.Visible = st.phase == "camp" or st.phase == "load"
	watchBar.Visible = st.on and not inside and st.phase == "round"
	watchB.Text = watching and "🏕️ BACK TO CAMP" or "👁️ WATCH THE ROUND"
	if inside then help.Visible, flameW.Visible = false, false end
	return inside, watching, r, row
end
local inWorld = nil
local handlers = {}
function handlers.me(m) st.me = m showMe() end
function handlers.wait(s)
	if st.phase ~= "camp" then st.phase = "camp" clear() st.round, st.on, st.watch = nil, false, nil over.Visible = false end
	waitText.Text = s > 0 and "Next round in " .. s or "Here we go..."
	nowB.Visible = #Players:GetPlayers() == 1
	screen()
end
function handlers.round(r)
	over.Visible = false
	st.phase = "load"
	waitText.Text = "Digging a new dungeon..."
	begin(r)
	screen()
end
function handlers.go()
	if not st.round then return end
	st.phase, st.on = "round", true
	local r = role()
	local h = Data.HUNTER[st.round.hunter]
	local n = C.HUNTERS[st.round.hunter].n
	if r == "run" then flash(h.icon .. " " .. n:upper(), h.tip, rgb(255, 140, 120), 5)
	elseif r == "hunt" then flash("YOU ARE " .. n:upper(), "They get 6 seconds. " .. h.you, rgb(255, 140, 120), 5) end
	play("bad", 0.7)
end
function handlers.bot(i, name) if st.round then st.round.who[i].bot, st.round.who[i].name = true, name if i == st.round.me then st.round.me = 0 end end end
function handlers.over(o)
	st.phase = "over"
	local r, row = role(), st.round and st.round.me > 0 and o.list[st.round.me] or nil
	local won = r == "run" and row and row[1] == "free" or r == "hunt" and o.free * 2 < o.of
	overTitle.Text = r == "run" and (won and "YOU ESCAPED!" or "THE HUNTER GOT YOU") or r == "hunt" and (won and "GOOD HUNT!" or "THEY GOT AWAY") or "ROUND OVER"
	overTitle.TextColor3 = (won or not r) and GREEN or HOT
	overSub.Text = o.free .. " of " .. o.of .. " got out in " .. math.floor(o.t / 60) .. ":" .. string.format("%02d", o.t % 60)
	for i, t in ipairs(overRows) do
		local q, w = o.list[i], st.round and st.round.who[i]
		if q and w then t.Text = w.role == "hunt" and "👹 " .. w.name .. ": caught " .. q[4] or (q[1] == "free" and "🚪 " or "💀 ") .. w.name .. ": " .. q[2] .. (q[2] == 1 and " rune, " or " runes, ") .. q[3] .. (q[3] == 1 and " save" or " saves") t.TextColor3 = i == st.round.me and HOT or WHITE else t.Text = "" end
	end
	quiz.Visible = false
	over.Visible = true
	play(won and "good" or "bad")
	screen()
end
local function shake(p) st.shake = math.max(st.shake or 0, p) end
function handlers.ev(list)
	if not st.round then return end
	local mine, hunter = st.round.me, role() == "hunt"
	for _, e in ipairs(list) do
		local k, n = e.k, e.n
		if k == "caught" then tell("🔒 " .. nameOf(n) .. (n == mine and " are" or " is") .. " in a cage", RED) play("bad") if n == mine then flash("CAUGHT!", "Friends can let you out. Hold on for 45 seconds", RED) shake(1) end
		elseif k == "saved" then tell("💚 " .. nameOf(e.by) .. " saved " .. (n == mine and "you" or nameOf(n)), GREEN) play("good") if n == mine then flash("FREE AGAIN!", "Run! The hunter can't grab you for 3 seconds", GREEN, 2) end
		elseif k == "rune" then tell("🌙 " .. nameOf(n) .. " woke a rune", BLUE) play("good", 1.2)
		elseif k == "open" then flash("THE EXITS HAVE POWER", hunter and "Guard the doors!" or "Find a green door and hold OPEN", GREEN, 4) play("good", 0.8)
		elseif k == "exit" then tell("🚪 An exit is open!", GREEN) play("good", 0.6)
		elseif k == "free" then tell("🚪 " .. nameOf(n) .. " got out", GREEN) if n == mine then flash("YOU ESCAPED!", "", GREEN) end
		elseif k == "out" then tell("💀 " .. nameOf(n) .. (n == mine and " are" or " is") .. " out", RED) if n == mine then flash("OUT!", "You can watch the others", RED) end
		elseif k == "power" then
			local h = st.round.hunter
			if h == "warden" and not hunter then flash("🔔 THE BELL", "It can see every lit torch!", HOT, 2) play("bad", 0.6) elseif h == "moth" then play("grab", 0.5) else play("grab", 0.8) end
			local f = figs[n] if f then f.flap = 1.2 end
		elseif k == "swing" or k == "leap" then play("grab", 1) local f = figs[n] if f then f.reach = 0.45 end
		elseif k == "gate" then play("snap", 0.6)
		elseif k == "found" and n == mine then play("good", 1.5) tell("🎒 You found " .. Data.ITEM[e.i][2], WHITE)
		elseif k == "item" then play("snap", 0.8)
		elseif k == "fooled" then tell("🕯️ The hunter fell for a decoy!", GREEN)
		elseif k == "right" and n == mine then play("good", 1.6)
		elseif k == "wrong" and n == mine then play("bad", 1.3) flash("", "Wrong sign! The hunter heard that", RED, 1.4) end
	end
end
remote.OnClientEvent:Connect(function(what, ...) if handlers[what] then handlers[what](...) end end)

---------------------------------------------------------------- the round buttons
local using = false
local function use(down) if using ~= down then using = down remote:FireServer("use", down) end end
local function bigDown() if role() == "hunt" then remote:FireServer("grab") else use(true) end end
local function bigUp() if using then use(false) end end
local function side() remote:FireServer(role() == "hunt" and "power" or "torch") end
local function item() remote:FireServer("item") end
local function press(b, down, up)
	b.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then down() end end)
	if up then b.InputEnded:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then up() end end) end
end
press(bigB, bigDown, bigUp) press(sideB, side) press(topB, item)
local KEYS = { E = bigDown, Space = function() if role() == "hunt" then bigDown() end end, F = side, R = side, Q = item, ButtonX = bigDown, ButtonY = side, ButtonB = item }
UIS.InputBegan:Connect(function(i, busy)
	if busy or not pad.Visible then return end
	local f = KEYS[i.KeyCode.Name]
	if f then f() return end
	local n = ({ One = 1, Two = 2, Three = 3, Four = 4 })[i.KeyCode.Name]
	if n and st.mine and st.mine.o then remote:FireServer("pick", st.mine.o[n]) elseif i.UserInputType == Enum.UserInputType.MouseButton1 and role() == "hunt" then bigDown() end
end)
UIS.InputEnded:Connect(function(i) if i.KeyCode == Enum.KeyCode.E or i.KeyCode == Enum.KeyCode.ButtonX then bigUp() end end)
local function living() local l = {} if st.snap then for i, w in ipairs(st.round.who) do local p = st.snap.p[i] if w.role == "run" and p and p[4] == "run" then table.insert(l, i) end end end return l end
watchB.Activated:Connect(function() if st.watch then st.watch = nil else st.watch = living()[1] end screen() end)

local NEAR = { cage = "SAVE\nhold", rune = "WAKE\nRUNE", exit = "OPEN\nhold", gate = "DROP\nGATE" }
local STATE = { run = "🔥", caged = "🔒", free = "🚪", out = "💀" }
local function hud()
	local inside, watching, r, row = screen()
	local s, m = st.snap, st.mine
	if not s then return end
	local woke = 0
	for _, v in ipairs(s.r) do if v >= 1 then woke += 1 end end
	for i, q in ipairs(pips) do q.BackgroundColor3 = i <= woke and rgb(120, 150, 255) or CARD end
	barText.Text = s.w and "Exits on!" or woke .. " of " .. C.NEED .. " runes"
	local k = 0
	for i, w in ipairs(st.round.who) do
		if w.role == "run" then
			k += 1
			local p, q = s.p[i], mateRows[k]
			if q and p then
				q.f.Visible = true
				q.t.Text = (p[4] == "run" and p[5] % 2 == 0 and "🌑" or STATE[p[4]]) .. " " .. w.name .. (p[4] == "caged" and " " .. p[6] or "")
				q.t.TextColor3 = i == st.round.me and HOT or p[4] == "caged" and rgb(255, 130, 130) or p[4] == "run" and WHITE or SOFT
			end
		end
	end
	for i = k + 1, 8 do mateRows[i].f.Visible = false end
	-- the buttons say what they do right now
	local asking = false
	if inside and m and r == "hunt" then
		local ready = m.cd <= 0
		bigB.Text, bigB.BackgroundColor3 = m.slow > 0 and "WAIT\n" .. math.ceil(m.slow) or "GRAB", m.slow > 0 and CARD or RED
		sideB.Text, sideB.BackgroundColor3 = C.HUNTERS[st.round.hunter].p .. (ready and "" or "\n" .. math.ceil(m.cd)), ready and HOT or CARD
		topB.Visible = false
	elseif inside and m then
		local lit = row[5] % 2 == 1
		bigB.Text, bigB.BackgroundColor3 = NEAR[m.near] or "USE", m.near ~= "" and GREEN or CARD
		if m.hold > 0 then bigB.Text = math.floor(m.hold * 100) .. "%" end
		sideB.Text, sideB.BackgroundColor3 = lit and "TORCH\nOUT" or m.dark > 0 and "BLOWN\nOUT" or "LIGHT\nTORCH", lit and HOT or CARD
		topB.Visible = m.item ~= ""
		if m.item ~= "" then topB.Text = Data.ITEM[m.item][1] .. "\n" .. Data.ITEM[m.item][2] end
		if m.o then
			asking = true
			quizSign.Text = Data.GLYPHS[m.g]
			quizFill.Size = UDim2.fromScale(math.clamp(s.r[m.rune] or 0, 0, 1), 1)
			quizTip.Text = m.lock > 0.5 and "Wrong! Wait a moment..." or "Tap the same sign below. Walk away to stop"
			for i, b in ipairs(picks) do b.Text = Data.GLYPHS[m.o[i]] b.BackgroundColor3 = m.lock > 0.5 and rgb(90, 40, 50) or CARD end
		end
	end
	quiz.Visible = asking
	local v = workspace.CurrentCamera.ViewportSize
	quiz.Position = v.Y > v.X and px(0.5, 0, 1, -230) or px(0.44, 0, 1, -10)
	-- where to go
	local at = inside and row or watching and st.watch and s.p[st.watch] or nil
	arrow.Visible = false
	goal.Text = watching and "Watching " .. nameOf(st.watch) or ""
	if inside and row[4] == "caged" then goal.Text = "Friends can save you. " .. row[6] .. " seconds left" at = nil end
	if inside and at then
		local best, bd, what = nil, 1e9, ""
		local function try(q, w, add) local d = math.sqrt((q.x - at[1]) ^ 2 + (q.z - at[2]) ^ 2) if d + (add or 0) < bd then best, bd, what = q, d + (add or 0), w end end
		if r == "run" then
			for i, w in ipairs(st.round.who) do local p = s.p[i] if p and p[4] == "caged" and i ~= st.round.me then try({ x = p[1], z = p[2] }, "Save " .. w.name, s.w and 20 or 6) end end
			if s.w then for _, q in ipairs(W.exits) do try(q, "Get to an exit") end else for i, q in ipairs(W.runes) do if s.r[i] < 1 then try(q, "Wake a rune stone") end end end
		else goal.Text = "Look for torches. Listen for wrong signs" end
		if best then
			goal.Text = what .. "  " .. math.floor(math.sqrt((best.x - at[1]) ^ 2 + (best.z - at[2]) ^ 2)) .. " m"
			local cam = workspace.CurrentCamera.CFrame
			local d = Vector3.new(best.x - at[1], 0, best.z - at[2])
			arrow.Rotation = math.deg(math.atan2(d:Dot(cam.LookVector * -1), d:Dot(cam.RightVector)))
			arrow.Position = off(math.max(0, 165 - #goal.Text * 4.6 - 32), 38)
			arrow.Visible = true
		end
	end
end

---------------------------------------------------------------- every frame
state.OnClientEvent:Connect(function(s, mine)
	if not st.round or not W then return end
	st.snap, st.mine = s, mine
	for i, q in ipairs(W.runes) do
		local v = s.r[i]
		q.o.Color = v >= 1 and rgb(255, 200, 90) or rgb(90, 108, 255)
		q.light.Color, q.light.Range = q.o.Color, v >= 1 and 24 or 14
		q.text.Text = v >= 1 and "" or s.w and "" or v > 0 and "🌙 " .. math.floor(v * 100) .. "%" or "🌙"
	end
	for i, q in ipairs(W.exits) do q.light.Enabled = s.w == true q.tag.Enabled = s.w == true q.text.Text = s.e[i] >= 1 and "🚪 OPEN!" or s.e[i] > 0 and "🚪 " .. math.floor(s.e[i] * 100) .. "%" or "🚪 EXIT" q.want = s.e[i] >= 1 and 10 or 0 q.b.CanCollide = s.e[i] < 1 end
	for i, q in ipairs(W.gates) do q.want = s.g[i] == 1 and 0 or 9 q.b.CanCollide = s.g[i] == 1 end
	for i, q in ipairs(W.drops) do if s.i[i] == 0 and q.m then q.m:Destroy() q.b:Destroy() q.m = nil end end
	local keep = {}
	for _, f in ipairs(s.f) do local id = f[1] .. f[2] .. ":" .. f[3] keep[id] = true if not fxs[id] and f[1] ~= "dash" then fxs[id] = f[1] == "smoke" and smokeAt(f[2], f[3]) or decoyAt(f[2], f[3], f[4]) end end
	for id, p in pairs(fxs) do if not keep[id] then p:Destroy() fxs[id] = nil end end
	if st.watch then local p = s.p[st.watch] if not p or p[4] ~= "run" and p[4] ~= "caged" then st.watch = living()[1] end end
	local row = mineRow()
	if st.round.me > 0 and row and (row[4] == "free" or row[4] == "out") and not st.wasOut then st.wasOut = true st.watch = living()[1] elseif row and row[4] == "run" then st.wasOut = false end
	hud()
end)
local function bit(v, b) return math.floor(v / b) % 2 == 1 end
local beat = 0
local function frame(dt)
	dt = math.min(dt, 0.1)
	fit()
	local char = me.Character
	local root, hum = char and char:FindFirstChild("HumanoidRootPart"), char and char:FindFirstChildOfClass("Humanoid")
	local cam = workspace.CurrentCamera
	local s, row = st.snap, mineRow()
	local inside = st.on and row and (row[4] == "run" or row[4] == "caged") and st.phase == "round"
	local seeing = (inside or st.on and st.watch ~= nil) and W ~= nil
	local want = seeing and W or nil
	if inWorld ~= want then inWorld = want mood(want and want.air or nil) local hu = role() == "hunt" and inside me.CameraMinZoomDistance = 0.5 me.CameraMaxZoomDistance = want and (hu and 21 or 15) or 40 me.CameraMinZoomDistance = want and (hu and 15 or 9) or 0.5 if not want then for _, d in ipairs(danger) do d.BackgroundTransparency = 1 end end end
	if hum then local w = st.watch and figs[st.watch] local sub = not inside and seeing and w and w.root or hum if cam.CameraSubject ~= sub then cam.CameraSubject = sub end end
	if not W or not s then return end
	local hunterAt, near = nil, 1e9
	local myRole = role()
	for i, w in ipairs(st.round.who) do
		local p, f = s.p[i], person(i)
		if p then
			local lit, gone = bit(p[5], 1), p[4] == "free" or p[4] == "out"
			f.reach, f.flap = math.max(0, (f.reach or 0) - dt), math.max(0, (f.flap or 0) - dt)
			if f.how ~= "a" then
				local to = Vector3.new(p[1], 0, p[2])
				local own = i == st.round.me and f.av
				if own then to = (f.av.Position - AT) / K to = Vector3.new(to.X, 0, to.Z) end
				if not f.at or (f.at - to).Magnitude > 4 or own then f.at = to else f.at += (to - f.at) * (1 - math.exp(-dt * 11)) end
				local a = p[3]
				if own then local l = f.av.CFrame.LookVector a = math.atan2(l.X, l.Z) end
				local turn = (a - (f.a or a) + math.pi) % (math.pi * 2) - math.pi
				f.a = (f.a or a) + turn * (1 - math.exp(-dt * 12))
				if gone then f.at = Vector3.new(0, -60, 0) end
				local tile = C.tile(f.at.X) + C.tile(f.at.Z) * C.W
				f.look = f.look or {} local L = f.look
				L.mv, L.grab, L.dash, L.hide, L.busy, L.torch, L.caged, L.low = p[7], f.reach > 0 or bit(p[5], 16), bit(p[5], 8) or f.flap > 0, bit(p[5], 4), bit(p[5], 2), lit, p[4] == "caged", W.D.g[tile] == C.HOLE
				Figure.pose(f, CFrame.new(AT + f.at * K) * CFrame.Angles(0, f.a, 0), L, dt)
			elseif i ~= st.round.me and f.av then f.at = (f.av.Position - AT) / K
			end
			if i == st.round.me and w.role == "hunt" and f.root then -- see through yourself when a wall pushes the camera close
				local see = (cam.CFrame.Position - f.root.Position).Magnitude < 10 and 0.75 or 0
				if f.see ~= see then f.see = see for _, q in ipairs(f.model:GetDescendants()) do if q:IsA("BasePart") then q.LocalTransparencyModifier = see end end end
			end
			if w.role == "hunt" then hunterAt = f.at f.light.Enabled = not bit(p[5], 4)
			else
				if f.lit ~= lit then f.lit = lit f.flame.Enabled = lit if i ~= st.round.me then f.light.Enabled = lit end end
				if i == st.round.me then f.light.Enabled = p[4] == "run" f.light.Range, f.light.Brightness = lit and 36 or 15, lit and 1.8 or 0.55 end
				if lit then f.light.Brightness = 1.7 + math.sin(os.clock() * 13 + i) * 0.12 end
				if f.rainbow then local c = Color3.fromHSV(os.clock() * 0.2 % 1, 0.75, 1) f.flame.Color, f.light.Color = c, c end
			end
			-- names: friends always, torches for the hunter while the bell rings
			local show = not gone and i ~= st.round.me and (myRole ~= "hunt" and w.role == "run" or myRole == "hunt" and w.role == "run" and lit and s.b > 0) or false
			if f.tag.Enabled ~= show then f.tag.Enabled = show end
			if show then f.tagText.Text = (p[4] == "caged" and "🔒 " or myRole == "hunt" and "🔥 " or "") .. w.name end
		end
	end
	for _, l in ipairs({ W.gates, W.exits }) do for _, q in ipairs(l) do local go = (q.want or q.up) - q.up if math.abs(go) > 0.01 then local d = math.sign(go) * math.min(math.abs(go), dt * (go < 0 and 40 or 7)) q.up += d q.m:PivotTo(q.m:GetPivot() + Vector3.new(0, d, 0)) end end end
	-- the heart beats faster the closer the hunter is
	if inside and myRole == "run" and root and hunterAt then
		local h = (hunterAt - (root.Position - AT) / K) near = math.sqrt(h.X * h.X + h.Z * h.Z)
	end
	local fear = math.clamp((13 - near) / 11, 0, 1)
	beat += dt * (1.2 + fear * 2.6)
	for _, d in ipairs(danger) do d.BackgroundTransparency = 1 - fear * (0.4 + 0.4 * math.abs(math.sin(beat * math.pi))) end
	if fear > 0 and beat % 1 < dt * 3 and not st.beating then st.beating = true play("bad", 1.9) elseif beat % 1 > 0.5 then st.beating = false end
	-- the Hound's leap goes straight ahead
	if inside and myRole == "hunt" and hum and root and bit(row[5], 8) then hum:Move(root.CFrame.LookVector, false) end
	if hum then
		st.shake = math.max(0, (st.shake or 0) - dt * 2)
		hum.CameraOffset = Vector3.new(math.sin(os.clock() * 50), math.cos(os.clock() * 43), 0) * st.shake * 0.5
	end
	Figure.flush()
end
Run.RenderStepped:Connect(frame)
screen()
fit()
remote:FireServer("hello")
task.spawn(function() while not st.me do task.wait(2) if not st.me then remote:FireServer("hello") end end end) -- the server may still be loading what we saved
