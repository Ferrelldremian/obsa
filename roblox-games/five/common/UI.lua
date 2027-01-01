-- Shared by the five games, screen side: coins, big words, tips, the upgrade / looks / quests menu, sounds and small effects.
local Players, RS, TS, UIS, Sounds = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("TweenService"), game:GetService("UserInputService"), game:GetService("SoundService")
local Kit = require(script.Parent:WaitForChild("Kit"))
local hex = Kit.hex
local PETS, GAMES = require(script.Parent:WaitForChild("Pets")), require(script.Parent:WaitForChild("Games"))
local me = Players.LocalPlayer
local UI = { on = {}, me = nil, hex = hex }
local remote
function UI.send(...) remote:FireServer(...) end
local SND = { ping = "electronicpingshort.wav", click = "clickfast.wav", button = "button.wav", whoosh = "swordslash.wav", launch = "swordlunge.wav", thud = "collide.wav", snap = "snap.mp3" }
local pool = {}
function UI.snd(name, speed, vol, after)
	local function go()
		local list = pool[name] or { i = 0 }
		pool[name] = list
		list.i = list.i % 4 + 1
		local s = list[list.i]
		if not s then s = Instance.new("Sound") s.SoundId = "rbxasset://sounds/" .. SND[name] s.Parent = Sounds list[list.i] = s end
		s.PlaybackSpeed, s.Volume = speed or 1, vol or 0.4
		s:Play()
	end
	if after then task.delay(after, go) else go() end
end
function UI.tune(n) for i, v in ipairs(n) do UI.snd("ping", v, 0.35, (i - 1) * 0.09) end end
local WHITE, INK, CARD, HOT, GREEN = Color3.new(1, 1, 1), hex("231a3a"), hex("33285a"), hex("ffb52e"), hex("3fcf74")
UI.WHITE, UI.INK, UI.HOT, UI.GREEN, UI.RED = WHITE, INK, HOT, GREEN, hex("ff4b5f")
local function new(class, parent, props)
	local o = Instance.new(class)
	if o:IsA("GuiObject") then o.BorderSizePixel, o.BackgroundColor3 = 0, INK end
	if o:IsA("TextLabel") or o:IsA("TextButton") then o.Font, o.TextColor3, o.Text, o.TextScaled = Enum.Font.FredokaOne, WHITE, "", true end
	if o:IsA("TextLabel") then o.BackgroundTransparency = 1 end
	for k, v in pairs(props or {}) do o[k] = v end
	o.Parent = parent
	return o
end
UI.new = new
local function pos(x, y) return UDim2.fromOffset(x, y) end
local function round(o, r) new("UICorner", o, { CornerRadius = UDim.new(0, r or 14) }) return o end
local function edge(o, c, t, th) new("UIStroke", o, { Color = c or WHITE, Transparency = t or 0.8, Thickness = th or 2, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) return o end
local function pad(o, v, s) new("UIPadding", o, { PaddingTop = UDim.new(v, 0), PaddingBottom = UDim.new(v, 0), PaddingLeft = UDim.new(s or v, 0), PaddingRight = UDim.new(s or v, 0) }) return o end
UI.round, UI.edge, UI.pad = round, edge, pad
function UI.btn(parent, text, c, props, f)
	props.Text, props.BackgroundColor3, props.AutoButtonColor = text, c, true
	local b = pad(round(new("TextButton", parent, props), 14), 0.2, 0.08)
	new("UIGradient", b, { Color = ColorSequence.new(WHITE, Color3.new(0.76, 0.74, 0.84)), Rotation = 90 })
	local k = new("UIScale", b)
	local function to(v) TS:Create(k, TweenInfo.new(0.12, Enum.EasingStyle.Back), { Scale = v * (k:GetAttribute("Base") or 1) }):Play() end
	b.MouseEnter:Connect(function() to(1.05) end) b.MouseLeave:Connect(function() to(1) end)
	b.MouseButton1Down:Connect(function() to(0.92) end) b.MouseButton1Up:Connect(function() to(1) end)
	b.Activated:Connect(function() UI.snd("click", 1, 0.5) f() end)
	return b
end
local gui, top, panel, body, sayL, bigL, subL, tipL, scales = nil, nil, nil, nil, nil, nil, nil, nil, {}
local tab, cfg = nil, nil
local function size() local v = workspace.CurrentCamera.ViewportSize return math.clamp(math.min(v.X / 1150, v.Y / 640), 0.5, 1.25) end
function UI.scaled(o) local s = o:FindFirstChildOfClass("UIScale") or new("UIScale", o) s.Scale = size() s:SetAttribute("Base", s.Scale) table.insert(scales, s) return o end -- right from the start, or it is too big on phones
local spots = {}
local function fit()
	local v = workspace.CurrentCamera.ViewportSize
	local k, tall = math.clamp(math.min(v.X / 1150, v.Y / 640), 0.5, 1.25), v.Y > v.X
	for _, s in ipairs(scales) do s.Scale = k s:SetAttribute("Base", k) end
	if not top then return end
	local big = math.max(k, tall and math.min(0.74, v.X / 430) or 0.66) -- the corner buttons stay big enough for a thumb
	for _, s in ipairs(top:GetChildren()) do if s:IsA("UIScale") then s.Scale = big end end
	sayL.Position = UDim2.new(0.5, 0, tall and 0.45 or 0.195, 0) -- clear of the lists at the side
	-- a phone held upright has no room beside the corner buttons, so what a game shows along the top goes under them
	for _, o in ipairs(gui:GetChildren()) do
		if o ~= top and o:IsA("GuiObject") then
			local p = o.Position
			local was = spots[o]
			if not was or p ~= was.now then was = { base = p, now = p } spots[o] = was end
			local b = was.base
			local up = b.Y.Scale == 0 and b.Y.Offset < 170 and o.AnchorPoint.Y == 0
			local to = tall and up and UDim2.new(b.X.Scale, b.X.Offset, 0, b.Y.Offset + 158 * big + (b.X.Scale >= 0.9 and 84 * k or 0)) or b
			if not tall and up and b.X.Scale == 0.5 and o.AnchorPoint.X == 0.5 then -- on a small phone held sideways: beside the corner buttons, not over them
				local left, need = gui.AbsoluteSize.X / 2 + b.X.Offset - o.Size.X.Offset * k / 2, 10 + 410 * big + 8
				if o.Size.X.Scale == 0 and left < need then to = UDim2.new(0.5, b.X.Offset + math.min(need - left, math.max(0, gui.AbsoluteSize.X - 6 - left - o.Size.X.Offset * k)), 0, b.Y.Offset) end
			end
			if to ~= p then o.Position = to end
			was.now = to
		end
	end
end
function UI.nice(n) if n >= 1e9 then return ("%.2fB"):format(n / 1e9) elseif n >= 1e6 then return ("%.2fM"):format(n / 1e6) elseif n >= 1e4 then return ("%.1fK"):format(n / 1e3) end return tostring(math.floor(n)) end
local sayN, bigN = 0, 0
function UI.say(t, c, secs) sayN += 1 local n = sayN sayL.Text, sayL.TextColor3, sayL.Visible = t, c and hex(c) or WHITE, true task.delay(secs or 2.6, function() if n == sayN then sayL.Visible = false end end) end
function UI.big(t, s, c, secs)
	bigN += 1
	local n = bigN
	bigL.Text, bigL.TextColor3, bigL.Visible, subL.Text, subL.Visible = t, c and hex(c) or WHITE, true, s or "", s ~= nil
	bigL.Rotation, bigL.Size = -7, pos(560, 52)
	TS:Create(bigL, TweenInfo.new(0.4, Enum.EasingStyle.Back), { Size = pos(760, 76) }):Play()
	TS:Create(bigL, TweenInfo.new(0.35, Enum.EasingStyle.Back), { Rotation = 0 }):Play()
	task.delay(secs or 2, function() if n == bigN then bigL.Visible, subL.Visible = false, false end end)
end
function UI.tip(t) tipL.Visible = t ~= nil and t ~= "" if t then tipL.Text = t end end
function UI.cost(u, l) return math.floor(u.cost * u.grow ^ l / 5 + 0.5) * 5 end
local TABS = { { "UPGRADES", "ffb52e" }, { "LOOKS", "ff7aa8" }, { "QUESTS", "3fcf74" }, { "BEST", "4b8dff" }, { "PETS", "ff8a4b" }, { "TROPHIES", "d9a21f" }, { "GIFTS", "a05cff" }, { "GAMES", "19b5c9" } }
local function row(i, h, c) return edge(round(new("Frame", body, { LayoutOrder = i, Size = UDim2.new(1, -14, 0, h or 66), BackgroundColor3 = c or CARD }), 12)) end
local function txt(p, t, x, y, w, h, c, props) props = props or {} props.Position, props.Size, props.Text, props.TextColor3, props.TextXAlignment = pos(x, y), pos(w, h), t, c or WHITE, props.TextXAlignment or Enum.TextXAlignment.Left return new("TextLabel", p, props) end
local bodyF = Enum.Font.GothamBold
function UI.draw()
	if not panel or not panel.Visible or not UI.me then return end
	local keep = body.CanvasPosition
	for _, o in ipairs(body:GetChildren()) do if o:IsA("GuiObject") then o:Destroy() end end
	local s = UI.me
	if tab == 1 then
		for i, u in ipairs(cfg.upgrades) do
			local l = s.up[u.id] or 0
			local f, c = row(i), UI.cost(u, l)
			txt(f, u.icon, 10, 12, 42, 42)
			txt(f, u.n, 62, 8, 250, 25)
			txt(f, u.d, 62, 36, 405, 19, hex("d9cfff"), { Font = bodyF })
			txt(f, l >= u.max and "MAX" or l .. " / " .. u.max, 472, 21, 76, 24, hex("ffe45c"), { TextXAlignment = Enum.TextXAlignment.Center })
			local can = l < u.max and s.coins >= c
			UI.btn(f, l >= u.max and "DONE" or "💰 " .. UI.nice(c), can and GREEN or hex("5a5070"), { Position = pos(558, 11), Size = pos(134, 44) }, function() if can then UI.send("buy", u.id) else UI.snd("thud", 1.4, 0.3) end end)
		end
		local f, n = row(99, 74, hex("5a3f9a")), s.st.Stars or 0
		txt(f, "⭐", 10, 16, 42, 42)
		txt(f, cfg.starName .. (n > 0 and "  ⭐" .. n or ""), 62, 8, 360, 25, hex("ffe45c"))
		txt(f, ("Start over with coins x%.1f for ever"):format(1.5 + n * 0.5), 62, 38, 360, 19, hex("e6dcff"), { Font = bodyF })
		UI.btn(f, UI.sure and "SURE?" or "💰 " .. UI.nice(s.star), s.coins >= s.star and HOT or hex("5a5070"), { Position = pos(558, 14), Size = pos(134, 46) }, function() if s.coins < s.star then UI.snd("thud", 1.4, 0.3) elseif UI.sure then UI.sure = nil UI.send("star") else UI.sure = true UI.draw() task.delay(4, function() UI.sure = nil UI.draw() end) end end)
	elseif tab == 2 then
		for i, q in ipairs(cfg.looks) do
			local f = row(i)
			local sw = edge(round(new("Frame", f, { Position = pos(12, 12), Size = pos(42, 42), BackgroundColor3 = hex(q.c) }), 21), q.c2 and hex(q.c2) or WHITE, 0, 5)
			txt(f, q.n, 70, 8, 300, 25)
			txt(f, q.d or "", 70, 36, 340, 19, hex("d9cfff"), { Font = bodyF })
			local own = s.looks[i]
			UI.btn(f, s.look == i and "WEARING" or own and "WEAR" or "💰 " .. UI.nice(q.price), s.look == i and hex("7d5cff") or (own or s.coins >= q.price) and GREEN or hex("5a5070"), { Position = pos(558, 11), Size = pos(134, 44) }, function() UI.send("look", i) end)
		end
	elseif tab == 3 then
		local d = row(0, 98, INK) -- the seven days of gifts
		txt(d, s.days >= 7 and ("Day %d in a row! Every day is the biggest gift now."):format(s.days) or ("Day %d in a row. Come back tomorrow for a bigger gift!"):format(s.days), 12, 8, 680, 22, hex("ffe45c"))
		for i = 1, 7 do
			local got, now = i < s.days or s.days > 7, i == math.min(7, s.days)
			local b = edge(round(new("Frame", d, { Position = pos(12 + (i - 1) * 98, 38), Size = pos(90, 50), BackgroundColor3 = now and GREEN or got and hex("3a6a4f") or CARD }), 10), WHITE, now and 0.2 or 0.85, 2)
			txt(b, "DAY " .. i .. (i == 7 and "+" or ""), 4, 5, 82, 17, nil, { TextXAlignment = Enum.TextXAlignment.Center })
			txt(b, (now or got) and "✔" or "💰" .. cfg.gift * i, 4, 25, 82, 20, hex("ffe45c"), { TextXAlignment = Enum.TextXAlignment.Center })
		end
		if s.week then -- the big one
			local q = s.week
			local f = row(1, 78, hex("5a3f9a"))
			txt(f, "WEEKLY GOAL", 14, 7, 300, 18, hex("ffe45c"))
			txt(f, q[1], 14, 27, 480, 24)
			local b = round(new("Frame", f, { Position = pos(14, 58), Size = pos(400, 12), BackgroundColor3 = INK }), 6)
			round(new("Frame", b, { Size = UDim2.fromScale(math.clamp(q[2] / q[3], 0, 1), 1), BackgroundColor3 = HOT }), 6)
			txt(f, UI.nice(q[2]) .. "/" .. UI.nice(q[3]), 424, 54, 110, 18, hex("d9cfff"))
			txt(f, q[2] >= q[3] and "DONE ✔" or "💰 " .. UI.nice(q[4]), 558, 26, 134, 28, q[2] >= q[3] and GREEN or hex("ffe45c"), { TextXAlignment = Enum.TextXAlignment.Center })
		end
		for i, q in ipairs(s.q) do
			local f = row(i + 1)
			txt(f, q[1], 14, 8, 400, 25)
			local b = round(new("Frame", f, { Position = pos(14, 42), Size = pos(400, 12), BackgroundColor3 = INK }), 6)
			round(new("Frame", b, { Size = UDim2.fromScale(math.clamp(q[2] / q[3], 0, 1), 1), BackgroundColor3 = GREEN }), 6)
			txt(f, q[2] >= q[3] and "DONE ✔" or "💰 " .. q[4], 558, 20, 134, 26, q[2] >= q[3] and GREEN or hex("ffe45c"), { TextXAlignment = Enum.TextXAlignment.Center })
		end
	elseif tab == 5 then
		txt(row(0, 40, INK), "A pet follows you and earns more coins. You keep it for ever, even with a new star.", 12, 9, 690, 22, hex("ffe45c"))
		for i, q in ipairs(PETS) do
			local f, own = row(i), s.pets[i]
			local c = math.floor(cfg.star * q.f / 10 + 0.5) * 10
			round(new("Frame", f, { Position = pos(8, 7), Size = pos(52, 52), BackgroundColor3 = hex(q.art[1][8]) }), 14)
			txt(f, q.icon, 14, 13, 40, 40)
			txt(f, q.n, 74, 8, 300, 25)
			txt(f, ("+%d%% coins"):format(q.plus), 74, 36, 300, 19, hex("8dff7a"), { Font = bodyF })
			UI.btn(f, s.pet == i and "REST" or own and "TAKE" or "💰 " .. UI.nice(c), s.pet == i and hex("7d5cff") or (own or s.coins >= c) and GREEN or hex("5a5070"), { Position = pos(558, 11), Size = pos(134, 44) }, function() if own or s.coins >= c then UI.send("pet", s.pet == i and 0 or i) else UI.snd("thud", 1.4, 0.3) end end)
		end
	elseif tab == 6 then
		for i, t in ipairs(UI.trophies()) do
			local f = row(i, 66, t.can and hex("6a4a1f") or nil)
			txt(f, t.max and "👑" or ({ "🥉", "🥈", "🥇", "🏆", "💎" })[t.i], 12, 12, 42, 42)
			txt(f, t.text, 66, 8, 430, 24)
			local b = round(new("Frame", f, { Position = pos(66, 42), Size = pos(400, 12), BackgroundColor3 = INK }), 6)
			round(new("Frame", b, { Size = UDim2.fromScale(math.clamp(t.have / t.need, 0, 1), 1), BackgroundColor3 = hex("ffc92f") }), 6)
			txt(f, UI.nice(math.min(t.have, t.need)) .. "/" .. UI.nice(t.need), 474, 36, 78, 20, hex("d9cfff"), { TextXAlignment = Enum.TextXAlignment.Center })
			UI.btn(f, t.max and "ALL DONE" or "💰 " .. UI.nice(t.pay), t.can and GREEN or hex("5a5070"), { Position = pos(558, 11), Size = pos(134, 44) }, function() if t.can then UI.send("trophy", t.k) else UI.snd("thud", 1.4, 0.3) end end)
		end
	elseif tab == 7 then
		local f = row(1, 74)
		local left = UI.freeAt and math.max(0, UI.freeAt - os.clock())
		txt(f, "🎁", 10, 14, 46, 46) txt(f, "Present for playing", 68, 10, 400, 26)
		txt(f, not left and "You opened them all today. More next time!" or left > 0 and ("Next one in %d:%02d (%d of 5)"):format(left // 60, left % 60, s.free) or "Ready! Open it now", 68, 42, 440, 20, hex("d9cfff"), { Font = bodyF })
		if left then UI.btn(f, left > 0 and "WAIT" or "OPEN", left > 0 and hex("5a5070") or GREEN, { Position = pos(558, 14), Size = pos(134, 46) }, function() UI.send("free") end) end
		f = row(2, 74)
		txt(f, "🔑", 10, 14, 46, 46) txt(f, "Secret code", 68, 24, 170, 26)
		local box = pad(round(new("TextBox", f, { Position = pos(250, 14), Size = pos(290, 46), BackgroundColor3 = INK, Font = Enum.Font.FredokaOne, TextScaled = true, TextColor3 = WHITE, PlaceholderText = "type it here", Text = UI.typed or "", ClearTextOnFocus = false }), 12), 0.2, 0.05)
		box:GetPropertyChangedSignal("Text"):Connect(function() UI.typed = box.Text end)
		UI.btn(f, "USE", GREEN, { Position = pos(558, 14), Size = pos(134, 46) }, function() UI.send("code", box.Text) end)
		f = row(3)
		txt(f, "👫", 10, 12, 42, 42) txt(f, ("Friend bonus: +%d%%"):format(math.min(3, s.friends or 0) * 10), 68, 8, 400, 25) txt(f, "+10% for each friend here. Invite a new one: coins for both!", 68, 36, 480, 19, hex("d9cfff"), { Font = bodyF })
		UI.btn(f, "INVITE", GREEN, { Position = pos(558, 11), Size = pos(134, 44) }, UI.invite)
		f = row(4)
		txt(f, "💰", 10, 12, 42, 42) txt(f, "Everything together", 68, 8, 400, 25) txt(f, s.party and "WEEKEND PARTY x1.5, your stars, pet and friends" or "Your stars, pet and friends. Weekends pay 50% more!", 68, 36, 480, 19, hex("d9cfff"), { Font = bodyF })
		txt(f, ("x%.2f"):format(s.mult or 1), 558, 20, 134, 26, hex("ffe45c"), { TextXAlignment = Enum.TextXAlignment.Center })
	elseif tab == 8 then
		txt(row(0, 40, INK), "More games by DREX. 🎁 = welcome coins the first time you arrive from here!", 12, 9, 690, 22, hex("ffe45c"))
		for i, q in ipairs(GAMES) do
			if q.place ~= game.PlaceId then
				local f = row(i)
				txt(f, q.icon, 12, 12, 42, 42)
				txt(f, q.n .. (q.g and "  🎁" or ""), 66, 8, 470, 25)
				txt(f, q.d, 66, 36, 470, 19, hex("d9cfff"), { Font = bodyF })
				UI.btn(f, UI.hopTo == i and "GO?" or "PLAY", UI.hopTo == i and HOT or GREEN, { Position = pos(558, 11), Size = pos(134, 44) }, function()
					if UI.hopTo == i then UI.hopTo = nil UI.send("hop", i) UI.draw() return end
					UI.hopTo = i UI.draw() task.delay(4, function() if UI.hopTo == i then UI.hopTo = nil UI.draw() end end)
				end)
			end
		end
	else
		for i, e in ipairs(UI.top or {}) do local f = row(i, 42) txt(f, i .. ". " .. e[1], 14, 9, 380, 24, i == 1 and hex("ffe45c") or WHITE) txt(f, UI.nice(e[2]), 520, 9, 170, 24, HOT, { TextXAlignment = Enum.TextXAlignment.Right }) end
		if #(UI.top or {}) == 0 then txt(row(1, 42), "Nobody yet. Be the first!", 14, 9, 500, 24) end
	end
	body.CanvasPosition = keep
end
function UI.trophies() -- the same ladder that the server uses
	local l, seen, s = {}, {}, UI.me
	for _, t in ipairs(cfg.quests) do
		if s and not seen[t[1]] then
			seen[t[1]] = true
			local T = { { 5, 2 }, { 20, 5 }, { 60, 12 }, { 200, 30 }, { 600, 80 } }
			local i = (s.tro[t[1]] or 0) + 1
			local q = T[i] or T[#T]
			local need = t[2] * q[1]
			local have = s.tot[t[1]] or 0
			table.insert(l, { k = t[1], i = math.min(i, #T), text = Kit.goal(t, need), need = need, have = have, pay = t[4] * q[2], max = T[i] == nil, can = T[i] ~= nil and have >= need })
		end
	end
	return l
end
function UI.invite() -- Roblox's own window for asking friends
	task.spawn(function()
		local S = game:GetService("SocialService")
		local ok, can = pcall(function() return S:CanSendGameInviteAsync(me) end)
		if not (ok and can and pcall(function() S:PromptGameInvite(me) end)) then UI.say("Roblox can't send invites from here right now", "ff8a8a") end
	end)
end
function UI.open(n) if not panel.Visible then panel.Position = UDim2.fromScale(0.5, 0.62) TS:Create(panel, TweenInfo.new(0.28, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Position = UDim2.fromScale(0.5, 0.52) }):Play() UI.snd("whoosh", 1.8, 0.15) end tab = n or tab or 1 panel.Visible = true for i, b in ipairs(UI.tabs) do b.BackgroundTransparency = i == tab and 0 or 0.55 end body.CanvasPosition = Vector2.zero UI.draw() end
function UI.close() panel.Visible = false end
function UI.isOpen() return panel.Visible end
function UI.start(c)
	cfg = c
	remote = RS:WaitForChild("Game")
	gui = new("ScreenGui", me:WaitForChild("PlayerGui"), { Name = "Main", ResetOnSpawn = false, DisplayOrder = 5, ZIndexBehavior = Enum.ZIndexBehavior.Sibling })
	UI.gui = gui
	top = UI.scaled(new("Frame", gui, { Position = pos(10, 6), Size = pos(420, 160), BackgroundTransparency = 1 }))
	local chip = edge(round(new("Frame", top, { Size = pos(170, 44), BackgroundTransparency = 0.12 }), 22))
	txt(chip, "💰", 10, 8, 28, 28)
	UI.coinL = txt(chip, "0", 46, 7, 114, 30)
	UI.chip = edge(round(new("Frame", top, { Position = pos(180, 0), Size = pos(230, 44), BackgroundTransparency = 0.12 }), 22))
	UI.chipL = txt(UI.chip, "", 14, 8, 202, 28, nil, { TextXAlignment = Enum.TextXAlignment.Center })
	UI.btn(top, "🛒 UPGRADES", HOT, { Position = pos(0, 52), Size = pos(170, 46) }, function() if panel.Visible then UI.close() else UI.open(1) end end)
	UI.btn(top, "📋 QUESTS", hex("7d5cff"), { Position = pos(180, 52), Size = pos(150, 46) }, function() UI.open(3) end)
	UI.dots = {}
	for i, q in ipairs({ { "🐾", 5, "ff8a4b" }, { "🏆", 6, "d9a21f" }, { "🎁", 7, "a05cff" }, { "🎵", 0, "4b8dff" }, { "🎮", 8, "19b5c9" } }) do
		local b = UI.btn(top, q[1], hex(q[3]), { Position = pos(i == 5 and 336 or (i - 1) * 50, i == 5 and 53 or 106), Size = pos(44, 44) }, function() if q[2] == 0 then UI.setMute(not UI.muted) UI.send("mute", UI.muted) elseif panel.Visible and tab == q[2] then UI.close() else UI.open(q[2]) end end)
		if q[2] == 0 then UI.muteB = b else UI.dots[q[2]] = round(new("Frame", b, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(1, -0.1), Size = pos(16, 16), BackgroundColor3 = UI.RED, Visible = false, ZIndex = 4 }), 8) end
	end
	local lv = edge(round(new("Frame", top, { Position = pos(204, 112), Size = pos(126, 32), BackgroundColor3 = INK, BackgroundTransparency = 0.12 }), 16))
	UI.lvF = round(new("Frame", lv, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = hex("4bd0ff"), BackgroundTransparency = 0.25 }), 16)
	UI.lvL = txt(lv, "LEVEL 1", 6, 5, 114, 22, nil, { TextXAlignment = Enum.TextXAlignment.Center, ZIndex = 3 })
	new("UIStroke", UI.lvL, { Thickness = 1.5, Color = INK })
	sayL = UI.scaled(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0.24, 0), Size = pos(620, 34), Visible = false, ZIndex = 20 }))
	bigL = UI.scaled(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, 0, 0.32, 0), Size = pos(760, 76), Visible = false, ZIndex = 20 }))
	subL = UI.scaled(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0.4, 0), Size = pos(700, 32), Visible = false, ZIndex = 20 }))
	tipL = UI.scaled(pad(round(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -14), Size = pos(560, 42), Visible = false, BackgroundTransparency = 0.25 }), 20), 0.18, 0.04))
	for _, l in ipairs({ sayL, bigL, subL }) do new("UIStroke", l, { Thickness = 3, Color = INK }) end
	panel = UI.scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.52), Size = pos(760, 470), Visible = false, ZIndex = 30, Active = true }), 20), WHITE, 0.6, 3))
	UI.tabs = {}
	local x = 14
	for i, t in ipairs(TABS) do
		local w = ({ 104, 74, 82, 64, 64, 104, 70, 76 })[i] -- long words get a wider button, so that they can be read on a phone
		UI.tabs[i] = UI.btn(panel, t[1], hex(t[2]), { Position = pos(x, 14), Size = pos(w, 44) }, function() UI.open(i) end)
		x += w + 5
	end
	UI.btn(panel, "X", UI.RED, { Position = pos(697, 14), Size = pos(48, 44) }, UI.close)
	body = new("ScrollingFrame", panel, { Position = pos(18, 72), Size = pos(724, 382), BackgroundTransparency = 1, ScrollBarThickness = 8, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y })
	new("UIListLayout", body, { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder })
	new("UIPadding", body, { PaddingTop = UDim.new(0, 3), PaddingLeft = UDim.new(0, 3) })
	workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
	fit()
	gui.ChildAdded:Connect(function() task.defer(fit) end)
	task.spawn(UI.dress)
	remote.OnClientEvent:Connect(function(what, ...) if UI.on[what] then UI.on[what](...) end end)
	task.spawn(function() for _ = 1, 8 do UI.send("hello") if UI.me then break end task.wait(1.5) end end)
end
function UI.on.me(s) local was = UI.me UI.me = s
	if was and s.coins > was.coins then UI.snd("ping", 1.5, 0.2) end
	UI.freeAt = s.freeIn and os.clock() + s.freeIn or nil
	if not was then UI.setMute(s.mute) end
	local l, a, b = Kit.level(s.st.Earned or 0)
	UI.lvL.Text = "LEVEL " .. l
	TS:Create(UI.lvF, TweenInfo.new(0.4), { Size = UDim2.fromScale(math.clamp(((s.st.Earned or 0) - a) / (b - a), 0.12, 1), 1) }):Play()
	local can = false for _, t in ipairs(UI.trophies()) do can = can or t.can end
	UI.dots[6].Visible = can
	if not (panel.Visible and tab == 7 and was) then UI.draw() elseif was.free ~= s.free or was.coins ~= s.coins then UI.draw() end if UI.changed then UI.changed(s, was) end if not was and not s.seen and cfg.how then UI.send("seen") UI.big(cfg.title, cfg.how, "ffd23f", 6) end end
function UI.on.top(l) UI.top = l UI.draw() end
function UI.on.say(t, c) UI.say(t, c) end
function UI.on.gift(d, n) UI.big("DAILY GIFT", ("Day %d: +%d coins"):format(d, n), "ffd23f", 3) UI.tune({ 1, 1.25, 1.5, 2 }) end
function UI.on.quest(t, n) UI.say("Quest done: " .. t .. "  +" .. n, "8dff7a") UI.tune({ 1.2, 1.6, 2 }) end
function UI.on.week(n) UI.big("WEEKLY GOAL DONE!", "+" .. UI.nice(n) .. " coins", "ffb52e", 4) UI.tune({ 1, 1.25, 1.5, 1.75, 2, 2.5 }) end
function UI.on.hop(i) UI.close() UI.big(GAMES[i].icon .. " " .. GAMES[i].n:upper(), "Here we go! Your coins are saved.", "4bd0ff", 7) UI.snd("whoosh", 1.2, 0.4) end
function UI.on.nohop() UI.say("That game didn't open. Try again in a moment.", "ff8a8a", 4) end
function UI.on.fav() -- asked once, after eight minutes of playing
	local f = UI.scaled(edge(round(new("Frame", gui, { Name = "Favourite", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.4), Size = pos(440, 120), BackgroundTransparency = 0.05, ZIndex = 25, Active = true }), 18), HOT, 0.2, 3))
	txt(f, "Having fun? Add the game to your favourites!", 16, 14, 408, 28, nil, { TextXAlignment = Enum.TextXAlignment.Center })
	local function away() if f.Parent then f:Destroy() end end
	UI.btn(f, "⭐ FAVOURITE", HOT, { Position = pos(20, 58), Size = pos(230, 46) }, function() pcall(function() game:GetService("AvatarEditorService"):PromptSetFavorite(game.PlaceId, Enum.AvatarItemType.Asset, true) end) away() end)
	UI.btn(f, "LATER", hex("5a5070"), { Position = pos(266, 58), Size = pos(154, 46) }, away)
	task.delay(20, away)
end
function UI.on.star(n) UI.close() UI.big("NEW STAR!", ("You now earn %.1f times the coins"):format(1 + n * 0.5), "ffd23f", 4) UI.tune({ 1, 1.25, 1.5, 1.75, 2 }) end
function UI.on.bought(n) UI.snd("button", 1, 0.5) UI.tune({ 1.3, 1.7 }) end
function UI.on.level(l, n) UI.big("LEVEL " .. l .. "!", "+" .. UI.nice(n) .. " coins", "4bd0ff", 2.4) UI.tune({ 1, 1.25, 1.5, 2, 2.5 }) local r = me.Character and me.Character:FindFirstChild("HumanoidRootPart") if r then UI.burst(r.Position + Vector3.new(0, 3, 0), 26, { "4bd0ff", "ffe45c", "ffffff" }, 26, 0.6, 1.2) end end
function UI.on.newpet(i) UI.close() UI.big(PETS[i].icon .. " " .. PETS[i].n:upper() .. "!", ("Your new friend. +%d%% coins"):format(PETS[i].plus), "ffb52e", 3) UI.tune({ 1.2, 1.5, 1.8, 2.4 }) end
function UI.on.trophy(i, n) UI.say("Trophy! +" .. UI.nice(n) .. " coins", "ffd23f") UI.tune({ 1, 1.25, 1.5, 2 }) end
function UI.on.free(n) UI.say("Present opened! +" .. UI.nice(n) .. " coins", "ff9adf") UI.tune({ 1.2, 1.6, 2, 2.4 }) end
function UI.on.code(ok, t) UI.say(t, ok and "8dff7a" or "ff8a8a") if ok then UI.typed = nil UI.tune({ 1.2, 1.6, 2 }) UI.draw() else UI.snd("thud", 1.3, 0.4) end end
---------------------------------------------------------------- everything that makes a game feel alive: music, pets, dust, clouds and the opening curtain
local music
local fxPets = Instance.new("Folder") fxPets.Name = "Pets" fxPets.Parent = workspace
function UI.setMute(v) UI.muted = v == true UI.muteB.BackgroundTransparency = v and 0.6 or 0 if music then TS:Create(music, TweenInfo.new(0.5), { Volume = v and 0 or 0.22 }):Play() end end
function UI.dress()
	local list, i = cfg.music or {}, 0
	if #list > 0 then
		music = new("Sound", Sounds, { Name = "Music", Volume = 0 })
		local function go() i = i % #list + 1 music.SoundId = "rbxassetid://" .. list[i] music:Play() end
		music.Ended:Connect(function() task.wait(1) go() end)
		go()
	end
	if not workspace.Terrain:FindFirstChildOfClass("Clouds") then new("Clouds", workspace.Terrain, { Cover = 0.58, Density = 0.55, Color = hex("ffffff") }) end
	pcall(function() local c = game:GetService("TextChatService"):WaitForChild("ChatWindowConfiguration", 5) c.VerticalAlignment, c.HeightScale = Enum.VerticalAlignment.Bottom, 0.6 end) -- the chat makes room for the buttons
	-- the curtain with the name of the game
	local g = new("ScreenGui", me.PlayerGui, { Name = "Curtain", DisplayOrder = 50, IgnoreGuiInset = true, ResetOnSpawn = false })
	local f = new("Frame", g, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = WHITE })
	new("UIGradient", f, { Color = ColorSequence.new(hex(cfg.looks[1].c):Lerp(INK, 0.45), INK), Rotation = 60 })
	local t = new("TextLabel", f, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.45), Size = UDim2.fromScale(0.8, 0.17), Text = cfg.title, TextColor3 = hex("ffd23f") }) new("UIStroke", t, { Thickness = 5, Color = INK })
	local u = new("TextLabel", f, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.6), Size = UDim2.fromScale(0.5, 0.045), Text = "a DREX game" })
	task.spawn(function()
		local e = os.clock() + 9
		while os.clock() < e and not UI.me do t.Rotation = math.sin(os.clock() * 3) * 2 task.wait() end
		task.wait(0.9)
		TS:Create(t, TweenInfo.new(0.5, Enum.EasingStyle.Back, Enum.EasingDirection.In), { Position = UDim2.fromScale(0.5, -0.3) }):Play()
		TS:Create(u, TweenInfo.new(0.3), { TextTransparency = 1 }):Play()
		TS:Create(f, TweenInfo.new(0.7), { BackgroundTransparency = 1 }):Play()
		task.wait(0.8) g:Destroy()
	end)
	-- pets hop along behind their people
	local crowd = {}
	game:GetService("RunService").RenderStepped:Connect(function(dt)
		local t = os.clock()
		for _, plr in ipairs(Players:GetPlayers()) do
			local k, r, o = plr:GetAttribute("Pet") or 0, plr.Character and plr.Character:FindFirstChild("HumanoidRootPart"), crowd[plr]
			if o and (o.k ~= k or not r) then o.m:Destroy() crowd[plr] = nil o = nil end
			if r and PETS[k] then
				local at = (r.CFrame * CFrame.new(2.9, 0, 2.6)).Position
				if not o then o = { k = k, m = Kit.static(PETS[k].art, CFrame.new(), 1, fxPets, false), at = at, ph = math.random() * 6 } o.m.WorldPivot = CFrame.new() crowd[plr] = o UI.burst(at, 10, { "ffffff", PETS[k].art[1][8] }, 14, 0.5, 0.6) end
				local v = at - o.at
				o.at = v.Magnitude > 40 and at or o.at + v * math.min(1, dt * 5)
				local go = v.Magnitude > 1.2
				local face = go and v * Vector3.new(1, 0, 1) or r.CFrame.LookVector * Vector3.new(1, 0, 1)
				if face.Magnitude > 0.1 then local a = math.atan2(-face.X, -face.Z) o.a = (o.a or a) + ((a - (o.a or a) + math.pi) % (2 * math.pi) - math.pi) * math.min(1, dt * 9) end
				o.m:PivotTo(CFrame.new(o.at + Vector3.new(0, -1.4 + (go and math.abs(math.sin(t * 11 + o.ph)) * 1.1 or math.sin(t * 2.5 + o.ph) * 0.12), 0)) * CFrame.Angles(go and math.sin(t * 11 + o.ph) * 0.12 or 0, o.a or 0, 0))
			end
		end
		for plr, o in pairs(crowd) do if not plr.Parent then o.m:Destroy() crowd[plr] = nil end end
	end)
	-- a little dust under running feet
	local function dust(c)
		local r, h = c:WaitForChild("HumanoidRootPart", 8), c:WaitForChild("Humanoid", 8)
		if not r or not h then return end
		local a = new("Attachment", r, { Position = Vector3.new(0, -2.8, 0.4) })
		local e = new("ParticleEmitter", a, { Texture = "rbxasset://textures/particles/smoke_main.dds", Rate = 9, Lifetime = NumberRange.new(0.3, 0.55), Speed = NumberRange.new(1, 2.5), SpreadAngle = Vector2.new(40, 40), Size = NumberSequence.new(0.5, 1.5), Transparency = NumberSequence.new(0.65, 1), LightInfluence = 1, Enabled = false })
		while c.Parent and e.Parent do e.Enabled = h.MoveDirection.Magnitude > 0.1 and h.FloorMaterial ~= Enum.Material.Air task.wait(0.12) end
	end
	me.CharacterAdded:Connect(dust)
	if me.Character then task.spawn(dust, me.Character) end
	-- coins count up, presents become ready
	local shown, lastS = 0, 0
	while true do
		task.wait(0.05)
		if UI.me then
			local c = UI.me.coins
			if shown ~= c then shown = math.abs(c - shown) < 2 and c or shown + (c - shown) * 0.3 UI.coinL.Text = UI.nice(math.floor(shown + 0.5)) end
			local ready = UI.freeAt ~= nil and os.clock() >= UI.freeAt
			if ready ~= UI.dots[7].Visible then UI.dots[7].Visible = ready if ready then UI.say("A present is waiting for you! 🎁", "ff9adf") UI.snd("ping", 1.8, 0.4) end end
			if panel.Visible and tab == 7 and os.clock() > lastS + 1 and not UI.typing then lastS = os.clock() local box = UIS:GetFocusedTextBox() if not box then UI.draw() end end
		end
	end
end
-- a round button for thumbs and mice, with a key for keyboards
function UI.pad(...) return pad(...) end
function UI.action(text, x, y, d, c, key, f)
	local b = UI.scaled(edge(round(new("TextButton", gui, { AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, x, 1, y), Size = pos(d, d), BackgroundColor3 = hex(c), BackgroundTransparency = 0.12, Text = text }), d), WHITE, 0.4, 3))
	pad(b, 0.26, 0.1)
	local shade = round(new("Frame", b, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromScale(0, 0), BackgroundColor3 = Color3.new(0, 0, 0), BackgroundTransparency = 0.45 }), d)
	local o = { b = b, shade = shade, till = 0, len = 1 }
	function o.go() if b.Visible and os.clock() >= o.till then f(o) end end
	function o.wait(t) o.till, o.len = os.clock() + t, t end
	b.InputBegan:Connect(function(i) if i.UserInputType == Enum.UserInputType.Touch or i.UserInputType == Enum.UserInputType.MouseButton1 then o.go() end end)
	if key then UIS.InputBegan:Connect(function(i, busy) if not busy and i.KeyCode == key then o.go() end end) end
	task.spawn(function() while b.Parent do local k = math.clamp((o.till - os.clock()) / o.len, 0, 1) shade.Size = UDim2.fromScale(k * 1.6, k * 1.6) task.wait(0.05) end end)
	return o
end
-- small bits that fly and fade
local fx = Instance.new("Folder")
fx.Name = "Effects" fx.Parent = workspace
UI.fx = fx
function UI.burst(at, n, colours, speed, size, life)
	for _ = 1, n do
		local p = Instance.new("Part")
		p.Size, p.Color, p.Material, p.Anchored, p.CanCollide, p.CanQuery, p.CanTouch, p.CastShadow = Vector3.one * size * (0.6 + math.random() * 0.8), hex(colours[math.random(#colours)]), Enum.Material.SmoothPlastic, true, false, false, false, false
		p.CFrame = CFrame.new(at) p.Parent = fx
		local a, u = math.random() * 6.283, math.random() * 1.4 + 0.2
		local v = Vector3.new(math.cos(a), u, math.sin(a)) * speed * (0.4 + math.random() * 0.7)
		local t = (life or 0.8) * (0.7 + math.random() * 0.6)
		TS:Create(p, TweenInfo.new(t, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { CFrame = CFrame.new(at + v * t * 0.6 - Vector3.new(0, t * t * 14, 0)) * CFrame.Angles(a * 2, a, u), Size = Vector3.one * 0.05 }):Play()
		task.delay(t, function() p:Destroy() end)
	end
end
function UI.float(at, text, c)
	local a = new("Attachment", workspace.Terrain, { WorldPosition = at })
	local g = new("BillboardGui", a, { Size = UDim2.fromScale(7, 2), StudsOffset = Vector3.new(0, 1, 0), AlwaysOnTop = true })
	local t = new("TextLabel", g, { Size = UDim2.fromScale(1, 1), Text = text, TextColor3 = hex(c or "ffe45c") })
	new("UIStroke", t, { Thickness = 2, Color = INK })
	TS:Create(g, TweenInfo.new(0.9), { StudsOffset = Vector3.new(0, 5, 0) }):Play()
	task.delay(0.9, function() a:Destroy() end)
end
return UI
