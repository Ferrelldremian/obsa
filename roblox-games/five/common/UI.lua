-- Shared by the five games, screen side: coins, big words, tips, the upgrade / looks / quests menu, sounds and small effects.
local Players, RS, TS, UIS, Sounds = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("TweenService"), game:GetService("UserInputService"), game:GetService("SoundService")
local Kit = require(script.Parent:WaitForChild("Kit"))
local hex = Kit.hex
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
	b.Activated:Connect(function() UI.snd("click", 1, 0.5) f() end)
	return b
end
local gui, top, panel, body, sayL, bigL, subL, tipL, scales = nil, nil, nil, nil, nil, nil, nil, nil, {}
local tab, cfg = nil, nil
function UI.scaled(o) table.insert(scales, new("UIScale", o)) return o end
local function fit() local v = workspace.CurrentCamera.ViewportSize local k = math.clamp(math.min(v.X / 1150, v.Y / 640), 0.5, 1.25) for _, s in ipairs(scales) do s.Scale = k end end
function UI.nice(n) if n >= 1e9 then return ("%.2fB"):format(n / 1e9) elseif n >= 1e6 then return ("%.2fM"):format(n / 1e6) elseif n >= 1e4 then return ("%.1fK"):format(n / 1e3) end return tostring(math.floor(n)) end
local sayN, bigN = 0, 0
function UI.say(t, c, secs) sayN += 1 local n = sayN sayL.Text, sayL.TextColor3, sayL.Visible = t, c and hex(c) or WHITE, true task.delay(secs or 2.6, function() if n == sayN then sayL.Visible = false end end) end
function UI.big(t, s, c, secs)
	bigN += 1
	local n = bigN
	bigL.Text, bigL.TextColor3, bigL.Visible, subL.Text, subL.Visible = t, c and hex(c) or WHITE, true, s or "", s ~= nil
	bigL.Rotation = -7
	TS:Create(bigL, TweenInfo.new(0.35, Enum.EasingStyle.Back), { Rotation = 0 }):Play()
	task.delay(secs or 2, function() if n == bigN then bigL.Visible, subL.Visible = false, false end end)
end
function UI.tip(t) tipL.Visible = t ~= nil and t ~= "" if t then tipL.Text = t end end
function UI.cost(u, l) return math.floor(u.cost * u.grow ^ l / 5 + 0.5) * 5 end
local TABS = { { "UPGRADES", "ffb52e" }, { "LOOKS", "ff7aa8" }, { "QUESTS", "3fcf74" }, { "BEST", "4b8dff" } }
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
			txt(f, u.d, 62, 36, 285, 19, hex("d9cfff"), { Font = bodyF })
			txt(f, l >= u.max and "MAX" or l .. " / " .. u.max, 352, 21, 76, 24, hex("ffe45c"), { TextXAlignment = Enum.TextXAlignment.Center })
			local can = l < u.max and s.coins >= c
			UI.btn(f, l >= u.max and "DONE" or "💰 " .. UI.nice(c), can and GREEN or hex("5a5070"), { Position = pos(438, 11), Size = pos(134, 44) }, function() if can then UI.send("buy", u.id) else UI.snd("thud", 1.4, 0.3) end end)
		end
		local f, n = row(99, 74, hex("5a3f9a")), s.st.Stars or 0
		txt(f, "⭐", 10, 16, 42, 42)
		txt(f, cfg.starName .. (n > 0 and "  ⭐" .. n or ""), 62, 8, 360, 25, hex("ffe45c"))
		txt(f, ("Start over with coins x%.1f for ever"):format(1.5 + n * 0.5), 62, 38, 360, 19, hex("e6dcff"), { Font = bodyF })
		UI.btn(f, UI.sure and "SURE?" or "💰 " .. UI.nice(s.star), s.coins >= s.star and HOT or hex("5a5070"), { Position = pos(438, 14), Size = pos(134, 46) }, function() if s.coins < s.star then UI.snd("thud", 1.4, 0.3) elseif UI.sure then UI.sure = nil UI.send("star") else UI.sure = true UI.draw() task.delay(4, function() UI.sure = nil UI.draw() end) end end)
	elseif tab == 2 then
		for i, q in ipairs(cfg.looks) do
			local f = row(i)
			local sw = edge(round(new("Frame", f, { Position = pos(12, 12), Size = pos(42, 42), BackgroundColor3 = hex(q.c) }), 21), q.c2 and hex(q.c2) or WHITE, 0, 5)
			txt(f, q.n, 70, 8, 300, 25)
			txt(f, q.d or "", 70, 36, 340, 19, hex("d9cfff"), { Font = bodyF })
			local own = s.looks[i]
			UI.btn(f, s.look == i and "WEARING" or own and "WEAR" or "💰 " .. UI.nice(q.price), s.look == i and hex("7d5cff") or (own or s.coins >= q.price) and GREEN or hex("5a5070"), { Position = pos(438, 11), Size = pos(134, 44) }, function() UI.send("look", i) end)
		end
	elseif tab == 3 then
		txt(row(0, 40, INK), ("Day %d in a row. Come back tomorrow for a bigger gift!"):format(s.days), 12, 9, 560, 22, hex("ffe45c"))
		for i, q in ipairs(s.q) do
			local f = row(i)
			txt(f, q[1], 14, 8, 400, 25)
			local b = round(new("Frame", f, { Position = pos(14, 42), Size = pos(400, 12), BackgroundColor3 = INK }), 6)
			round(new("Frame", b, { Size = UDim2.fromScale(math.clamp(q[2] / q[3], 0, 1), 1), BackgroundColor3 = GREEN }), 6)
			txt(f, q[2] >= q[3] and "DONE ✔" or "💰 " .. q[4], 438, 20, 134, 26, q[2] >= q[3] and GREEN or hex("ffe45c"), { TextXAlignment = Enum.TextXAlignment.Center })
		end
	else
		for i, e in ipairs(UI.top or {}) do local f = row(i, 42) txt(f, i .. ". " .. e[1], 14, 9, 380, 24, i == 1 and hex("ffe45c") or WHITE) txt(f, UI.nice(e[2]), 400, 9, 170, 24, HOT, { TextXAlignment = Enum.TextXAlignment.Right }) end
		if #(UI.top or {}) == 0 then txt(row(1, 42), "Nobody yet. Be the first!", 14, 9, 500, 24) end
	end
	body.CanvasPosition = keep
end
function UI.open(n) tab = n or tab or 1 panel.Visible = true for i, b in ipairs(UI.tabs) do b.BackgroundTransparency = i == tab and 0 or 0.55 end body.CanvasPosition = Vector2.zero UI.draw() end
function UI.close() panel.Visible = false end
function UI.isOpen() return panel.Visible end
function UI.start(c)
	cfg = c
	remote = RS:WaitForChild("Game")
	gui = new("ScreenGui", me:WaitForChild("PlayerGui"), { Name = "Main", ResetOnSpawn = false, DisplayOrder = 5, ZIndexBehavior = Enum.ZIndexBehavior.Sibling })
	UI.gui = gui
	top = UI.scaled(new("Frame", gui, { Position = pos(10, 6), Size = pos(420, 110), BackgroundTransparency = 1 }))
	local chip = edge(round(new("Frame", top, { Size = pos(170, 44), BackgroundTransparency = 0.12 }), 22))
	txt(chip, "💰", 10, 8, 28, 28)
	UI.coinL = txt(chip, "0", 46, 7, 114, 30)
	UI.chip = edge(round(new("Frame", top, { Position = pos(180, 0), Size = pos(230, 44), BackgroundTransparency = 0.12 }), 22))
	UI.chipL = txt(UI.chip, "", 14, 8, 202, 28, nil, { TextXAlignment = Enum.TextXAlignment.Center })
	UI.btn(top, "🛒 UPGRADES", HOT, { Position = pos(0, 52), Size = pos(170, 46) }, function() if panel.Visible then UI.close() else UI.open(1) end end)
	UI.btn(top, "📋 QUESTS", hex("7d5cff"), { Position = pos(180, 52), Size = pos(150, 46) }, function() UI.open(3) end)
	sayL = UI.scaled(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0.2, 0), Size = pos(620, 34), Visible = false, ZIndex = 20 }))
	bigL = UI.scaled(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, 0, 0.32, 0), Size = pos(760, 76), Visible = false, ZIndex = 20 }))
	subL = UI.scaled(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0.4, 0), Size = pos(700, 32), Visible = false, ZIndex = 20 }))
	tipL = UI.scaled(pad(round(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -14), Size = pos(560, 42), Visible = false, BackgroundTransparency = 0.25 }), 20), 0.18, 0.04))
	for _, l in ipairs({ sayL, bigL, subL }) do new("UIStroke", l, { Thickness = 3, Color = INK }) end
	panel = UI.scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.52), Size = pos(640, 470), Visible = false, ZIndex = 30, Active = true }), 20), WHITE, 0.6, 3))
	UI.tabs = {}
	for i, t in ipairs(TABS) do UI.tabs[i] = UI.btn(panel, t[1], hex(t[2]), { Position = pos(18 + (i - 1) * 136, 14), Size = pos(128, 46) }, function() UI.open(i) end) end
	UI.btn(panel, "X", UI.RED, { Position = pos(574, 14), Size = pos(48, 46) }, UI.close)
	body = new("ScrollingFrame", panel, { Position = pos(18, 72), Size = pos(604, 382), BackgroundTransparency = 1, ScrollBarThickness = 8, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y })
	new("UIListLayout", body, { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder })
	new("UIPadding", body, { PaddingTop = UDim.new(0, 3), PaddingLeft = UDim.new(0, 3) })
	workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
	fit()
	remote.OnClientEvent:Connect(function(what, ...) if UI.on[what] then UI.on[what](...) end end)
	task.spawn(function() for _ = 1, 8 do UI.send("hello") if UI.me then break end task.wait(1.5) end end)
end
function UI.on.me(s) local was = UI.me UI.me = s UI.coinL.Text = UI.nice(s.coins) if was and s.coins > was.coins then UI.snd("ping", 1.5, 0.2) end UI.draw() if UI.changed then UI.changed(s, was) end if not was and not s.seen and cfg.how then UI.send("seen") UI.big(cfg.title, cfg.how, "ffd23f", 6) end end
function UI.on.top(l) UI.top = l UI.draw() end
function UI.on.say(t, c) UI.say(t, c) end
function UI.on.gift(d, n) UI.big("DAILY GIFT", ("Day %d: +%d coins"):format(d, n), "ffd23f", 3) UI.tune({ 1, 1.25, 1.5, 2 }) end
function UI.on.quest(t, n) UI.say("Quest done: " .. t .. "  +" .. n, "8dff7a") UI.tune({ 1.2, 1.6, 2 }) end
function UI.on.star(n) UI.close() UI.big("NEW STAR!", ("You now earn %.1f times the coins"):format(1 + n * 0.5), "ffd23f", 4) UI.tune({ 1, 1.25, 1.5, 1.75, 2 }) end
function UI.on.bought(n) UI.snd("button", 1, 0.5) UI.tune({ 1.3, 1.7 }) end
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
