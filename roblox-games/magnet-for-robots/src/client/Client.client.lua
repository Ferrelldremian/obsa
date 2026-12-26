-- Magnet for Robots: everything you see and touch. Aiming, the tug of war, menus, and drawing the robots.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local GuiService = game:GetService("GuiService")
local HttpService = game:GetService("HttpService")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")
local SoundService = game:GetService("SoundService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Rules = require(Shared:WaitForChild("Rules"))
local Data = require(Shared:WaitForChild("Extra"))
local Robots = require(Shared:WaitForChild("Robots"))
local Sights = require(Shared:WaitForChild("Sights"))
local Shop = require(Shared:WaitForChild("Shop"))
local MarketplaceService = game:GetService("MarketplaceService")
local me = Players.LocalPlayer
local remote = ReplicatedStorage:WaitForChild("Magnet")
local map = workspace:WaitForChild("Map")
local cam = workspace.CurrentCamera
local S, hex, short, rnd = Rules.S, Robots.hex, Rules.short, math.random
local function now() return workspace:GetServerTimeNow() end
local function lerp(a, b, k) return a + (b - a) * k end
local function send(...) remote:FireServer(...) end

local st = Rules.fresh() -- what the server last told us
local G = { mode = "wait", tab = nil, aimX = 0, aimD = 22, shown = 0, rush = 0, plot = 0, shake = 0, sel = {}, T = 0 }
local folder = Instance.new("Folder")
folder.Name = "Robots"
folder.Parent = workspace

---------------------------------------------------------------- sounds (all come with Roblox)
local SND = { ping = "electronicpingshort.wav", click = "clickfast.wav", button = "button.wav", whoosh = "swordslash.wav", launch = "swordlunge.wav", thud = "collide.wav", snap = "snap.mp3" }
local pool, muted = {}, false
local function snd(name, speed, vol, after)
	if muted then return end
	local function go()
		local list = pool[name] or { i = 0 }
		pool[name] = list
		list.i = list.i % 4 + 1
		local s = list[list.i]
		if not s then
			s = Instance.new("Sound")
			s.SoundId = "rbxasset://sounds/" .. SND[name]
			s.Parent = SoundService
			list[list.i] = s
		end
		s.PlaybackSpeed, s.Volume = speed or 1, vol or 0.4
		s:Play()
	end
	if after then task.delay(after, go) else go() end
end
local function tune(notes) for i, n in ipairs(notes) do snd("ping", n, 0.35, (i - 1) * 0.09) end end

---------------------------------------------------------------- building the screen
local FONT, BOLD = Enum.Font.FredokaOne, Enum.Font.GothamBold
local INK, CARD, HOT, GREEN, WHITE = hex("241a3d"), hex("33265a"), hex("ffb52e"), hex("45e07b"), Color3.new(1, 1, 1)
-- Every word is TextScaled: it always fits its box, on any screen and with any text size setting. TextSize is only the size we aim for;
-- the padding around the words is worked out from it.
local function tall(o) -- how high a box is, in the units the screen was drawn in
	local y = o.Size.Y
	if y.Scale == 0 then return y.Offset end
	local up = o.Parent
	local h = up and up:IsA("GuiObject") and tall(up)
	return h and h > 0 and h * y.Scale + y.Offset or 0
end
local function new(class, parent, props)
	local o = Instance.new(class)
	local words, h, want = o:IsA("TextLabel") or o:IsA("TextButton"), props and props.H, 18
	if o:IsA("GuiObject") then o.BorderSizePixel = 0 o.BackgroundColor3 = INK end
	if words then o.Font = FONT o.TextColor3 = WHITE o.Text = "" o.TextScaled = true o.TextWrapped = true end
	if o:IsA("TextLabel") then o.BackgroundTransparency = 1 end
	if o:IsA("TextButton") then o.AutoButtonColor = true end
	for k, v in pairs(props or {}) do if k == "TextSize" then want = v elseif k ~= "H" then o[k] = v end end
	o.Parent = parent
	if words and (o:IsA("TextLabel") or o.Text ~= "") then
		h = h or tall(o)
		local v = h > 0 and math.clamp((1 - want * 1.18 / h) / 2, 0, 0.42) or 0
		local side = o.BackgroundTransparency < 1 and 0.07 or 0.005
		local q = Instance.new("UIPadding")
		q.PaddingTop, q.PaddingBottom, q.PaddingLeft, q.PaddingRight = UDim.new(v, 0), UDim.new(v, 0), UDim.new(side, 0), UDim.new(side, 0)
		q.Parent = o
	end
	if o:IsA("TextButton") and o.BackgroundTransparency < 1 then -- a little shine
		local q = Instance.new("UIGradient")
		q.Color, q.Rotation = ColorSequence.new(WHITE, Color3.new(0.76, 0.74, 0.82)), 90
		q.Parent = o
	end
	return o
end
local function round(o, r) new("UICorner", o, { CornerRadius = UDim.new(0, r or 14) }) return o end
local function edge(o, c, t, th) new("UIStroke", o, { Color = c or WHITE, Transparency = t or 0.8, Thickness = th or 2, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) return o end
local function outline(o, th) new("UIStroke", o, { Color = Color3.new(0, 0, 0), Transparency = 0.35, Thickness = th or 2 }) return o end
local gui = new("ScreenGui", me:WaitForChild("PlayerGui"), { Name = "Magnet", ResetOnSpawn = false, ZIndexBehavior = Enum.ZIndexBehavior.Sibling, DisplayOrder = 5 })
local under = new("ScreenGui", me.PlayerGui, { Name = "MagnetAim", ResetOnSpawn = false, IgnoreGuiInset = true, DisplayOrder = 1 })
local scales = {}
local function scaled(o) table.insert(scales, new("UIScale", o)) return o end
local U = {}
-- the whole screen is the aiming pad while you hunt
U.pad = new("TextButton", under, { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, AutoButtonColor = false, Visible = false, Active = true, Modal = true })
U.coins = scaled(edge(round(new("Frame", gui, { Position = UDim2.fromOffset(12, 8), Size = UDim2.fromOffset(210, 62), BackgroundTransparency = 0.15 }), 16)))
U.coinN = new("TextLabel", U.coins, { Position = UDim2.fromOffset(44, 5), Size = UDim2.new(1, -50, 0, 30), TextXAlignment = Enum.TextXAlignment.Left, TextSize = 28, Text = "0" })
round(new("Frame", U.coins, { Position = UDim2.fromOffset(12, 10), Size = UDim2.fromOffset(24, 24), BackgroundColor3 = hex("ffc21f") }), 12)
U.rate = new("TextLabel", U.coins, { Position = UDim2.fromOffset(14, 36), Size = UDim2.new(1, -20, 0, 18), TextXAlignment = Enum.TextXAlignment.Left, Font = BOLD, TextSize = 14, TextColor3 = hex("ffe3a1") })
U.goal = scaled(edge(round(new("Frame", gui, { Position = UDim2.fromOffset(12, 78), Size = UDim2.fromOffset(300, 50), BackgroundTransparency = 0.25 }), 14)))
U.goalT = new("TextLabel", U.goal, { Position = UDim2.fromOffset(12, 6), Size = UDim2.new(1, -24, 0, 24), TextXAlignment = Enum.TextXAlignment.Left, Font = BOLD, TextSize = 17 })
local track = round(new("Frame", U.goal, { Position = UDim2.new(0, 12, 1, -15), Size = UDim2.new(1, -24, 0, 7), BackgroundColor3 = WHITE, BackgroundTransparency = 0.8 }), 4)
U.goalB = round(new("Frame", track, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = HOT }), 4)
-- the Mega Bot's health, at the top
U.boss = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(330, 62), BackgroundTransparency = 0.1, Visible = false }), 16), hex("ff4b5f"), 0, 3))
U.bossN = new("TextLabel", U.boss, { Position = UDim2.fromOffset(12, 4), Size = UDim2.new(1, -24, 0, 28), TextSize = 23, TextColor3 = hex("ff9aa5") })
do
	local q = round(new("Frame", U.boss, { Position = UDim2.fromOffset(12, 35), Size = UDim2.new(1, -24, 0, 18), BackgroundColor3 = WHITE, BackgroundTransparency = 0.8, ClipsDescendants = true }), 9)
	U.bossB = round(new("Frame", q, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex("ff4b5f") }), 9)
	U.bossT = outline(new("TextLabel", q, { Size = UDim2.fromScale(1, 1), Font = BOLD, TextSize = 14, ZIndex = 3 }), 1)
end
U.mute = scaled(edge(round(new("TextButton", gui, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 8), Size = UDim2.fromOffset(92, 44), BackgroundTransparency = 0.15, Text = "Sound on", TextSize = 15 }), 14)))
U.hint = scaled(edge(round(new("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -104), Size = UDim2.fromOffset(400, 48), BackgroundTransparency = 0.1, Font = BOLD, TextSize = 20, Visible = false }), 14), HOT, 0))
U.flash = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.27), Size = UDim2.fromOffset(720, 110), BackgroundTransparency = 1, ZIndex = 20 }))
U.flashT = outline(new("TextLabel", U.flash, { Size = UDim2.new(1, 0, 0, 66), TextSize = 58, TextTransparency = 1, ZIndex = 20 }), 3)
U.flashS = outline(new("TextLabel", U.flash, { Position = UDim2.fromOffset(0, 68), Size = UDim2.new(1, 0, 0, 30), Font = BOLD, TextSize = 21, TextTransparency = 1, ZIndex = 20 }), 2)
local flashN = 0
local function flash(t, small, c)
	flashN += 1
	local n = flashN
	U.flashT.Text, U.flashS.Text = t, small or ""
	U.flashT.TextColor3, U.flashS.TextColor3 = c or WHITE, c or WHITE
	for _, l in ipairs({ U.flashT, U.flashS }) do l.TextTransparency = 0 l:FindFirstChildOfClass("UIStroke").Transparency = 0.35 end
	U.flash.Position = UDim2.fromScale(0.5, 0.31)
	TweenService:Create(U.flash, TweenInfo.new(0.25, Enum.EasingStyle.Back), { Position = UDim2.fromScale(0.5, 0.27) }):Play()
	task.delay(1.2, function()
		if n ~= flashN then return end
		for _, l in ipairs({ U.flashT, U.flashS }) do
			TweenService:Create(l, TweenInfo.new(0.3), { TextTransparency = 1 }):Play()
			TweenService:Create(l:FindFirstChildOfClass("UIStroke"), TweenInfo.new(0.3), { Transparency = 1 }):Play()
		end
	end)
end
local hintUntil = 0
local function hint(t, secs)
	U.hint.Text = t or ""
	U.hint.Size = UDim2.fromOffset(math.clamp(#(t or "") * 11.5 + 50, 180, 690), 48)
	U.hint.Visible = t ~= nil and t ~= ""
	hintUntil = secs and os.clock() + secs or 0
end
-- buttons along the bottom
U.tabs = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = UDim2.fromOffset(730, 82), BackgroundTransparency = 1, Visible = false }))
new("UIListLayout", U.tabs, { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Center, Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder })
local TABS = { { "hunt", "HUNT", "ff6b6b" }, { "work", "WORK", "ffb52e" }, { "up", "BOOST", "45e07b" }, { "mix", "MIX", "5ad1ff" }, { "book", "BOOK", "c79bff" }, { "quest", "QUESTS", "ff9d4d" }, { "shop", "SHOP", "ffe45c" } }
U.tab = {}
for i, t in ipairs(TABS) do
	local b = round(new("TextButton", U.tabs, { Size = UDim2.fromOffset(94, 80), BackgroundColor3 = hex(t[3]), LayoutOrder = i, Visible = t[1] ~= "shop" or Shop.any() }), 18)
	local word = new("TextLabel", b, { Position = UDim2.new(0, 3, 1, -28), Size = UDim2.new(1, -6, 0, 25), TextColor3 = hex("1d1433"), Text = t[2], TextSize = 20, ZIndex = 2 })
	local dot = round(new("TextLabel", b, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, 4, 0, -6), Size = UDim2.fromOffset(28, 28), BackgroundTransparency = 0, BackgroundColor3 = hex("ff3b5c"), Font = BOLD, TextSize = 16, Visible = false, ZIndex = 3 }), 14)
	local ring = new("UIStroke", b, { Color = WHITE, Thickness = 3, Enabled = false, ApplyStrokeMode = Enum.ApplyStrokeMode.Border })
	U.tab[t[1]] = { b = b, dot = dot, ring = ring, word = word }
end
-- how far down the canyon you're looking
U.depth = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.46, 0), Size = UDim2.fromOffset(54, 344), ClipsDescendants = true, Visible = false }), 14), WHITE, 0.6))
U.zone = {}
for i, z in ipairs(Rules.ZONES) do U.zone[i] = outline(new("TextButton", U.depth, { Position = UDim2.fromScale(0, (#Rules.ZONES - i) / #Rules.ZONES), Size = UDim2.fromScale(1, 1 / #Rules.ZONES), BackgroundColor3 = hex(z.c), Text = tostring(i), TextSize = 20 }), 1) end
U.mark = new("Frame", U.depth, { AnchorPoint = Vector2.new(0, 0.5), Size = UDim2.new(1, 0, 0, 5), BackgroundColor3 = WHITE, ZIndex = 4 })
-- the tug of war
U.tug = scaled(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -16), Size = UDim2.fromOffset(480, 176), BackgroundTransparency = 1, Visible = false }))
local function bar(y, h, text, a, b)
	local f = edge(round(new("Frame", U.tug, { Position = UDim2.fromOffset(0, y), Size = UDim2.new(1, 0, 0, h), ClipsDescendants = true }), 13), WHITE, 0, 3)
	local fill = round(new("Frame", f, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = WHITE }), 13)
	new("UIGradient", fill, { Color = ColorSequence.new(hex(a), hex(b)) })
	outline(new("TextLabel", f, { Size = UDim2.fromScale(1, 1), Font = BOLD, TextSize = 15, Text = text, ZIndex = 3 }), 1)
	return fill
end
U.pb, U.sb = bar(0, 30, "PULLING IT IN", "34d17c", "a6ff6b"), bar(38, 22, "ROPE STRAIN", "ffd23f", "ff2f3f")
U.pull = round(new("TextButton", U.tug, { Position = UDim2.fromOffset(0, 72), Size = UDim2.new(1, 0, 0, 100), BackgroundColor3 = HOT, TextColor3 = hex("2a1600"), Text = "HOLD TO PULL", TextSize = 40, AutoButtonColor = false }), 24)
-- the panel the menus open in
U.sheet = scaled(edge(round(new("Frame", gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -98), Size = UDim2.fromOffset(620, 440), Visible = false, Active = true }), 22)))
U.title = new("TextLabel", U.sheet, { Position = UDim2.fromOffset(20, 8), Size = UDim2.new(1, -90, 0, 44), TextXAlignment = Enum.TextXAlignment.Left, TextSize = 30 })
U.x = round(new("TextButton", U.sheet, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -10, 0, 8), Size = UDim2.fromOffset(46, 44), BackgroundColor3 = CARD, Text = "X", TextSize = 24 }), 12)
U.body = new("ScrollingFrame", U.sheet, { Position = UDim2.fromOffset(12, 58), Size = UDim2.new(1, -24, 1, -68), BackgroundTransparency = 1, ScrollBarThickness = 6, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y, ScrollingDirection = Enum.ScrollingDirection.Y })
new("UIListLayout", U.body, { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, HorizontalAlignment = Enum.HorizontalAlignment.Center })
-- what you caught
local over = new("ScreenGui", me.PlayerGui, { Name = "MagnetGot", ResetOnSpawn = false, ScreenInsets = Enum.ScreenInsets.None, ZIndexBehavior = Enum.ZIndexBehavior.Sibling, DisplayOrder = 10 })
U.got = new("Frame", over, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = hex("1a1033"), BackgroundTransparency = 0.2, Visible = false, Active = true, ZIndex = 10 })
U.gotBox = (new("Frame", U.got, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(640, 580), BackgroundTransparency = 1, ZIndex = 10 }))
U.gotScale = new("UIScale", U.gotBox)
U.rays = {}
for i = 1, 7 do U.rays[i] = new("Frame", U.gotBox, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromOffset(320, 150), Size = UDim2.fromOffset(760, 34), BackgroundTransparency = 0.86, ZIndex = 9 }) end
U.gotRing = round(new("Frame", U.gotBox, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 0), Size = UDim2.fromOffset(300, 300), ZIndex = 10 }), 150)
U.gotView = new("ViewportFrame", U.gotBox, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, -10), Size = UDim2.fromOffset(340, 320), BackgroundTransparency = 1, Ambient = Color3.fromRGB(118, 110, 138), LightColor = Color3.fromRGB(255, 245, 225), LightDirection = Vector3.new(-0.5, -1, -0.8), ZIndex = 11 })
U.gotNew = round(new("TextLabel", U.gotBox, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 310), Size = UDim2.fromOffset(270, 34), BackgroundTransparency = 0, BackgroundColor3 = hex("ff3b5c"), Text = "NEW! +1% COINS FOREVER", TextSize = 21, ZIndex = 11 }), 12)
U.gotR = outline(new("TextLabel", U.gotBox, { Position = UDim2.fromOffset(0, 344), Size = UDim2.new(1, 0, 0, 26), TextSize = 23, ZIndex = 11 }))
U.gotN = outline(new("TextLabel", U.gotBox, { Position = UDim2.fromOffset(0, 370), Size = UDim2.new(1, 0, 0, 56), TextSize = 46, ZIndex = 11 }), 3)
U.gotE = outline(new("TextLabel", U.gotBox, { Position = UDim2.fromOffset(0, 428), Size = UDim2.new(1, 0, 0, 28), Font = BOLD, TextSize = 21, TextColor3 = hex("ffe08a"), ZIndex = 11 }))
U.gotRow = new("Frame", U.gotBox, { Position = UDim2.fromOffset(0, 472), Size = UDim2.new(1, 0, 0, 84), BackgroundTransparency = 1, ZIndex = 11 })
new("UIListLayout", U.gotRow, { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Center, Padding = UDim.new(0, 12), SortOrder = Enum.SortOrder.LayoutOrder })
local function fit()
	local v = cam.ViewportSize
	local k = math.clamp(math.min(v.Y / 580, v.X / 1000), 0.4, 1.3)
	if v.X < v.Y then k = math.clamp(v.X / 750, 0.4, 1.3) end
	U.gotScale.Scale = math.clamp(math.min(v.Y / 590, v.X / 670), 0.4, 1.35)
	for _, s in ipairs(scales) do s.Scale = k end
	local high = math.min(470, v.Y / k - 175)
	U.sheet.Size = UDim2.fromOffset(620, high)
	U.boss.Position = v.X < v.Y and UDim2.new(0.5, 0, 0, 24 + 116 * k) or UDim2.new(0.5, 0, 0, 8)
	U.goal.Position, U.hint.Position, U.sheet.Position = UDim2.fromOffset(12, 14 + 62 * k), UDim2.new(0.5, 0, 1, -104 * k), UDim2.new(0.5, 0, 1, -102 * k)
end
cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
fit()

---------------------------------------------------------------- pictures of robots in the menus
local function picture(parent, bot, props, plainSize)
	local v = new("ViewportFrame", parent, props)
	v.BackgroundTransparency = 1
	v.Ambient, v.LightColor, v.LightDirection = Color3.fromRGB(128, 120, 148), Color3.fromRGB(255, 245, 225), Vector3.new(-0.5, -1, -0.8)
	local m = Robots.make(bot, 1, plainSize ~= false)
	m:PivotTo(CFrame.Angles(0, 0.4, 0))
	m.Parent = v
	local h = m:GetAttribute("Tall")
	local c = new("Camera", v, { FieldOfView = 30, CFrame = CFrame.lookAt(Vector3.new(0, h * 0.56, h * 2.05 + 1.4), Vector3.new(0, h * 0.5, 0)) })
	v.CurrentCamera = c
	return v, m
end
local function snap(parent, parts, props) -- a small picture of a thing that isn't a robot
	local v = new("ViewportFrame", parent, props)
	v.BackgroundTransparency = 1
	v.Ambient, v.LightColor, v.LightDirection = Color3.fromRGB(140, 132, 160), Color3.fromRGB(255, 245, 225), Vector3.new(-0.5, -1, -0.8)
	Robots.static(parts, CFrame.Angles(0, 0.45, 0), 1, v, false)
	v.CurrentCamera = new("Camera", v, { FieldOfView = 30, CFrame = CFrame.lookAt(Vector3.new(0, 0.7, 3.3), Vector3.new(0, 0.5, 0)) })
	return v
end
do
	local at = { Position = UDim2.fromOffset(12, -8), Size = UDim2.new(1, -24, 1, -18) }
	local up = {}
	for i, q in ipairs(Data.MAGNET) do up[i] = table.clone(q) up[i][3] += 0.55 end
	snap(U.tab.hunt.b, up, at)
	for t, bot in pairs({ work = { a = "toaster" }, up = { a = "rocket" }, mix = { a = "donut", b = "crab" }, book = { a = "king" } }) do picture(U.tab[t].b, { a = bot.a, b = bot.b, s = 1, f = 1 }, at) end
	snap(U.tab.quest.b, { { "b", 0, 0.42, 0, 1.05, 0.8, 1.05, "ff4b4b" }, { "b", 0, 0.86, 0, 1.2, 0.22, 1.2, "ff6b6b" }, { "b", 0, 0.5, 0, 0.24, 1, 1.24, "ffe45c" }, { "b", 0, 0.5, 0, 1.24, 1, 0.24, "ffe45c" }, { "s", -0.2, 1.08, 0, 0.42, 0.26, 0.26, "ffe45c", 0, 0, 0.5 }, { "s", 0.2, 1.08, 0, 0.42, 0.26, 0.26, "ffe45c", 0, 0, -0.5 } }, at)
	snap(U.tab.shop.b, { { "c", 0, 0.5, 0, 1.2, 0.24, 1.2, "ffb01f", 1.571 }, { "c", 0, 0.5, 0.05, 0.92, 0.24, 0.92, "ffe27a", 1.571 }, { "b", 0, 0.5, 0.17, 0.2, 0.5, 0.08, "e08a00" } }, at)
end
local FCOL = { nil, "cfe0f5", "ffcf3f", "2dffab", "ff6bf2" }
local function cell(parent, bot, order, click, on)
	local c = round(new("TextButton", parent, { BackgroundColor3 = on and hex("5a45a0") or CARD, LayoutOrder = order, AutoButtonColor = click ~= nil }), 14)
	if on then edge(c, WHITE, 0, 3) end
	picture(c, bot, { Size = UDim2.new(1, 0, 1, -44) })
	if FCOL[bot.f] then round(new("Frame", c, { Position = UDim2.fromOffset(7, 7), Size = UDim2.fromOffset(14, 14), BackgroundColor3 = hex(FCOL[bot.f]) }), 7) end
	new("TextLabel", c, { Position = UDim2.new(0, 4, 1, -47), Size = UDim2.new(1, -8, 0, 28), Font = BOLD, TextSize = 24, Text = Rules.name(bot) })
	if bot.l then outline(new("TextLabel", c, { Position = UDim2.new(1, -52, 0, 4), Size = UDim2.fromOffset(46, 18), Font = BOLD, TextSize = 15, TextColor3 = hex("9dffb0"), Text = "Lv " .. bot.l }), 1) end
	new("TextLabel", c, { Position = UDim2.new(0, 0, 1, -20), Size = UDim2.new(1, 0, 0, 18), Font = BOLD, TextSize = 15, TextColor3 = hex("ffe08a"), Text = short(Rules.income(bot) * Rules.mult(st)) .. "/s" })
	if click then c.Activated:Connect(click) end
	return c
end
local function blank(parent, text, order) return edge(round(new("TextLabel", parent, { H = 120, Font = BOLD, TextSize = 34, Text = text, TextTransparency = 0.3, LayoutOrder = order }), 14), WHITE, 0.75) end
local function grid(order, n, w, h)
	local f = new("Frame", U.body, { Size = UDim2.new(1, -8, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundTransparency = 1, LayoutOrder = order })
	new("UIGridLayout", f, { CellSize = UDim2.fromOffset(w or 108, h or 132), CellPadding = UDim2.fromOffset(8, 8), SortOrder = Enum.SortOrder.LayoutOrder, FillDirectionMaxCells = n or 5, HorizontalAlignment = Enum.HorizontalAlignment.Center })
	return f
end
local function say(text, order, c, size)
	local z = size or 16
	local lines = 0
	for _, l in ipairs(string.split(text, "\n")) do lines += math.max(1, math.ceil(#l * z * 0.56 / 580)) end
	return new("TextLabel", U.body, { Size = UDim2.new(1, -16, 0, math.ceil(lines * z * 1.28)), Font = size and FONT or BOLD, TextSize = lines * z * 1.1, TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = c or hex("d8cff2"), Text = text, LayoutOrder = order })
end
local function wide(text, order, c, click, off) local b = round(new("TextButton", U.body, { Size = UDim2.new(1, -16, 0, 56), BackgroundColor3 = off and hex("4a3f6b") or c, TextColor3 = off and hex("b9b0d0") or hex("06321a"), Text = text, TextSize = 24, LayoutOrder = order, AutoButtonColor = not off }), 16) b.Activated:Connect(function() if not off then click(b) end end) return b end

local function two(order, ...) -- two buttons side by side: { text, colour, click, off }
	local f = new("Frame", U.body, { Size = UDim2.new(1, -16, 0, 56), BackgroundTransparency = 1, LayoutOrder = order })
	for i, q in ipairs({ ... }) do
		local b = round(new("TextButton", f, { Position = UDim2.new((i - 1) * 0.5, i == 2 and 5 or 0, 0, 0), Size = UDim2.new(0.5, -5, 1, 0), BackgroundColor3 = q[4] and hex("4a3f6b") or q[2], TextColor3 = q[4] and hex("b9b0d0") or hex("06321a"), Text = q[1], TextSize = 23, AutoButtonColor = not q[4] }), 16)
		b.Activated:Connect(function() if q[4] then snd("click", 0.7) else q[3]() end end)
	end
end
local function item(order, o) -- one line in a list: o = { name, d, now, c, text, can, click, k = how full (0 to 1) }
	local f = round(new("Frame", U.body, { Size = UDim2.new(1, -16, 0, 80), BackgroundColor3 = CARD, LayoutOrder = order }), 18)
	round(new("Frame", f, { Position = UDim2.fromOffset(12, 13), Size = UDim2.fromOffset(12, 54), BackgroundColor3 = hex(o.c) }), 6)
	new("TextLabel", f, { Position = UDim2.fromOffset(38, 7), Size = UDim2.new(1, -198, 0, 28), TextXAlignment = Enum.TextXAlignment.Left, TextSize = 23, Text = o.name })
	new("TextLabel", f, { Position = UDim2.fromOffset(38, 34), Size = UDim2.new(1, -198, 0, 20), TextXAlignment = Enum.TextXAlignment.Left, Font = BOLD, TextSize = 15, TextColor3 = hex("d8cff2"), Text = o.d })
	if o.k then
		local bar = round(new("Frame", f, { Position = UDim2.fromOffset(38, 60), Size = UDim2.new(1, -204, 0, 9), BackgroundColor3 = WHITE, BackgroundTransparency = 0.8 }), 5)
		round(new("Frame", bar, { Size = UDim2.fromScale(math.clamp(o.k, 0, 1), 1), BackgroundColor3 = hex(o.c) }), 5)
	elseif o.now then new("TextLabel", f, { Position = UDim2.fromOffset(38, 54), Size = UDim2.new(1, -198, 0, 20), TextXAlignment = Enum.TextXAlignment.Left, Font = BOLD, TextSize = 15, TextColor3 = hex(o.c), Text = o.now }) end
	local b = round(new("TextButton", f, { AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.5, 0), Size = UDim2.fromOffset(136, 54), BackgroundColor3 = o.can and GREEN or hex("4a3f6b"), TextColor3 = o.can and hex("06321a") or hex("b9b0d0"), Text = o.text, TextSize = 24, AutoButtonColor = o.can }), 14)
	b.Activated:Connect(function() if o.can then o.click() else snd("click", 0.7) end end)
	return b
end

---------------------------------------------------------------- menus
local draw, ui, stopHunt, startHunt = nil, nil, nil, nil
local function wipe() for _, o in ipairs(U.body:GetChildren()) do if o:IsA("GuiObject") then o:Destroy() end end end
local function close() G.tab, G.one, G.sel = nil, nil, {} U.sheet.Visible = false wipe() ui() end
local function open(t)
	if G.mode == "hunt" then stopHunt() end
	G.tab, G.one, G.sel = t, nil, {}
	U.sheet.Visible = true
	hint()
	draw()
	U.body.CanvasPosition = Vector2.zero
	ui()
end
local Draw = {}
function Draw.up()
	U.title.Text = "Boosts"
	if Rules.canOver(st) then
		local sure = false
		wide("OVERDRIVE: start again, earn more, get " .. Rules.voltsFor(st) .. " Volts", 0, hex("ff6bf2"), function(b)
			if not sure then sure = true b.Text = "Coins, boosts and robots go. Sure?" return end
			send("over")
			close()
		end)
		local z = st.over < 2 and Rules.ZONES[7 + st.over].name
		say("You keep your robot book, Volts and perks. All coins go from x" .. 1 + st.over .. " to x" .. 2 + st.over .. (z and ", and the " .. z .. " opens." or "."), 1)
	end
	for i, k in ipairs(Rules.UPS) do
		local u, l, c = Rules.UP[k], st.up[k], Rules.upCost(st, k)
		local top = c == math.huge
		item(1 + i, { name = u.n, d = u.d, c = u.c, now = u.show(l) .. (top and "" or "  >  " .. u.show(l + 1)), text = top and "MAX" or short(c), can = not top and G.coins() >= c, click = function()
			if G.coins() < c then return end
			send("buy", k)
			snd("ping", 1.2, 0.4)
			snd("ping", 1.6, 0.3, 0.08)
			if k == "reach" then G.aimD = math.max(G.aimD, math.min(Rules.reachOf(l + 1) - 2, G.aimD + 10)) end
		end })
	end
	say("Perks: you have " .. st.volts .. " Volts", 10, hex("ffe45c"), 24)
	say("Volts come from quests, daily gifts and Overdrives. Perks stay forever.", 11)
	for i, k in ipairs(Rules.PERKS) do
		local u, l, c = Rules.PERK[k], st.perk[k], Rules.perkCost(st, k)
		local top = c == math.huge
		item(11 + i, { name = u.n, d = u.d, c = u.c, now = u.show(l) .. (top and "" or "  >  " .. u.show(l + 1)), text = top and "MAX" or c .. (c == 1 and " Volt" or " Volts"), can = not top and st.volts >= c, click = function() send("perk", k) tune({ 1, 1.5, 2 }) end })
	end
end
local function clockOf(n) return n >= 3600 and string.format("%d h %d min", n // 3600, n % 3600 // 60) or string.format("%d min", math.max(1, n // 60)) end
function Draw.quest()
	U.title.Text = "Quests"
	local free = st.day < Rules.today()
	local n, coins, volts = Rules.gift(st)
	item(1, { name = "Daily gift, day " .. (free and n or st.streak) .. " of 7", c = "ff4b4b", d = free and short(coins) .. " coins and " .. volts .. (volts == 1 and " Volt" or " Volts") or "Come back tomorrow for a bigger one", now = "Day 4 has 2 Volts, day 7 has 5", text = free and "OPEN" or "DONE", can = free, click = function() send("gift") end })
	if st.play then
		local g, left = Rules.playNext(st), G.playLeft()
		local coins2 = g and Rules.playPay(st, g)
		G.playB = item(2, { name = g and "Gift for playing, " .. st.play.n + 1 .. " of " .. #Rules.PLAY or "Gifts for playing", c = "ffe45c", d = not g and "All opened. New ones tomorrow" or short(coins2) .. " coins" .. (g.volts > 0 and " and " .. g.volts .. " Volts" .. (st.perk.drone == 0 and ", enough for a Helper drone" or "") or ""), k = g and 1 - left / g.at or 1, text = not g and "DONE" or left == 0 and "OPEN" or string.format("%d:%02d", left // 60, left % 60), can = left == 0, click = function() send("play") end })
	end
	say("Today's jobs. New ones in " .. clockOf(86400 - os.time() % 86400), 3, WHITE, 20)
	if st.quest.got then
		for i = 1, 3 do
			local have, to, text = Rules.questAt(st, i)
			local done = have >= to
			item(3 + i, { name = text, c = ({ "5ad1ff", "45e07b", "ff6bf2" })[i], d = math.floor(have) .. " of " .. to .. ". Pays " .. short(Rules.questPay(st)) .. " coins and 1 Volt", k = have / to, text = st.quest.got[i] and "DONE" or done and "CLAIM" or "NOT YET", can = done and not st.quest.got[i], click = function() send("quest", i) end })
		end
	end
	say("Got a code? Type it here", 20, WHITE, 20)
	local f = new("Frame", U.body, { Size = UDim2.new(1, -16, 0, 56), BackgroundTransparency = 1, LayoutOrder = 21 })
	local box = round(new("TextBox", f, { Size = UDim2.new(1, -150, 1, 0), BackgroundColor3 = CARD, TextColor3 = WHITE, PlaceholderText = "CODE", PlaceholderColor3 = hex("b9b0d0"), Text = "", Font = FONT, TextScaled = true, ClearTextOnFocus = true }), 14)
	new("UIPadding", box, { PaddingTop = UDim.new(0.24, 0), PaddingBottom = UDim.new(0.24, 0) })
	local ok = round(new("TextButton", f, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.fromScale(1, 0), Size = UDim2.new(0, 138, 1, 0), BackgroundColor3 = GREEN, TextColor3 = hex("06321a"), Text = "USE", TextSize = 24 }), 14)
	ok.Activated:Connect(function() if box.Text ~= "" then send("code", box.Text) snd("click") end end)
	local g = Rules.GOALS[st.goal]
	if g then
		say(string.format("Big goal %d of %d", st.goal, #Rules.GOALS), 8, WHITE, 20)
		item(9, { name = g.t, c = "ffd23f", d = "Pays " .. short(g.pay) .. " coins by itself", k = g.n(st) / g.to, text = math.floor(math.clamp(g.n(st) / g.to, 0, 1) * 100) .. "%", can = false })
	end
end
local prices = {}
function Draw.shop()
	U.title.Text = "Shop"
	local R = utf8.char(0xE002) -- the Robux sign
	if Rules.turbo(st) then say("Turbo is on: 2x coins for " .. clockOf(st.x2 - os.time()), 0, hex("9dffb0"), 20) end
	say("Everything here is optional, and nothing is random.", 1)
	for i, q in ipairs(Shop.PASSES) do if q.id > 0 then
		local has = st.own[q.key] == true
		item(1 + i, { name = q.name, d = q.d, c = q.c, text = has and "OWNED" or R .. " " .. (prices[q.id] or q.robux), can = not has, click = function() MarketplaceService:PromptGamePassPurchase(me, q.id) end })
	end end
	for i, q in ipairs(Shop.PRODUCTS) do if q.id > 0 then
		item(10 + i, { name = q.name, d = q.d, now = q.hours and "Right now: " .. short(Shop.coins(st, q)) .. " coins" or nil, c = q.c, text = R .. " " .. (prices[q.id] or q.robux), can = true, click = function() MarketplaceService:PromptProductPurchase(me, q.id) end })
	end end
end
task.spawn(function() -- the real prices, straight from Roblox
	for list, kind in pairs({ PASSES = Enum.InfoType.GamePass, PRODUCTS = Enum.InfoType.Product }) do
		for _, q in ipairs(Shop[list]) do if q.id > 0 then
			local ok, info = pcall(function() return MarketplaceService:GetProductInfo(q.id, kind) end)
			if ok and info and info.PriceInRobux then prices[q.id] = info.PriceInRobux end
		end end
	end
end)
function Draw.work()
	U.title.Text = "Workshop"
	if G.one then
		local list, i = G.one[1], G.one[2]
		local b = st[list][i]
		if b and Rules.key(b) == G.one[3] then
			local f = new("Frame", U.body, { Size = UDim2.new(1, -16, 0, 170), BackgroundTransparency = 1, LayoutOrder = 1 })
			picture(f, b, { Size = UDim2.fromOffset(180, 170) })
			new("TextLabel", f, { Position = UDim2.fromOffset(200, 30), Size = UDim2.new(1, -200, 0, 40), TextXAlignment = Enum.TextXAlignment.Left, TextSize = 30, Text = Rules.name(b) })
			new("TextLabel", f, { Position = UDim2.fromOffset(200, 76), Size = UDim2.new(1, -200, 0, 66), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Font = BOLD, TextSize = 52, TextColor3 = hex("d8cff2"), Text = "Earns " .. short(Rules.income(b) * Rules.mult(st)) .. " a second\nLevel " .. (b.l or 0) .. " of " .. Rules.TOP .. (b.b and "\n" .. Rules.BY[b.a].name .. " + " .. Rules.BY[b.b].name or "") })
			local room = list == "bag" and #st.work < Rules.slots(st) or list == "work" and #st.bag < Rules.bag(st)
			local c = Rules.trainCost(st, b)
			local top = c == math.huge
			local function train(n) return function() send("train", list, i, G.one[3], n) snd("ping", 1.3) snd("ping", 1.7, 0.3, 0.07) end end
			two(2, { top and "FULLY TRAINED" or "TRAIN  " .. short(c), hex("5ad1ff"), train(1), top or G.coins() < c }, { "TRAIN x10", hex("5ad1ff"), train(10), top or G.coins() < c })
			two(3, { list == "bag" and (room and "PUT TO WORK" or "WORK SPOTS FULL") or room and "PUT IN BAG" or "BAG FULL", GREEN, function() send("move", list, i, G.one[3]) snd("click") G.one = nil end, not room }, { "SELL  +" .. short(Rules.price(st, b)), HOT, function() send("sell", list, i, G.one[3]) snd("ping", 1.5) G.one = nil end })
			say("Each level adds 12% to what it earns. A mix keeps the higher level of the two.", 4)
			wide("BACK", 5, hex("8d7fc0"), function() G.one = nil draw() end)
			return
		end
		G.one = nil
	end
	local g = grid(1)
	for i, b in ipairs(st.work) do cell(g, b, i, function() G.one = { "work", i, Rules.key(b) } snd("click") draw() end) end
	for i = #st.work + 1, Rules.slots(st) do blank(g, "Empty spot", i) end
	if #st.bag > 0 then
		say(string.format("In your bag (%d of %d)", #st.bag, Rules.bag(st)), 2, WHITE, 20)
		local h = grid(3)
		for i, b in ipairs(st.bag) do cell(h, b, i, function() G.one = { "bag", i, Rules.key(b) } snd("click") draw() end) end
	end
	say("Tap a robot to train it, move it or sell it. The ones at work also stand in your workshop on the plaza.", 4)
end
function Draw.mix()
	U.title.Text = "Robot mixer"
	local all = {}
	for _, l in ipairs({ "bag", "work" }) do for i, b in ipairs(st[l]) do if not b.b then table.insert(all, { l, i, b }) end end end
	-- keep only choices that are still there
	for n = #G.sel, 1, -1 do local q, ok = G.sel[n], false for _, a in ipairs(all) do if a[1] == q[1] and a[2] == q[2] and Rules.key(a[3]) == Rules.key(q[3]) then ok = true q[3] = a[3] end end if not ok then table.remove(G.sel, n) end end
	local x, y = G.sel[1], G.sel[2]
	local ok = x and y and Rules.canMix(x[3], y[3])
	local top = grid(1, 3, 150, 150)
	if x then cell(top, x[3], 1) else blank(top, "Head", 1) end
	if y then cell(top, y[3], 2) else blank(top, "Body", 2) end
	if ok then
		local out, c = Rules.mix(x[3], y[3]), Rules.mixCost(st, x[3], y[3])
		cell(top, out, 3)
		wide("MIX FOR " .. short(c), 2, GREEN, function() send("mix", x[1], x[2], Rules.key(x[3]), y[1], y[2], Rules.key(y[3])) snd("launch", 0.7) close() end, G.coins() < c)
		say("A mix earns more than both robots together, and takes one spot instead of two.", 3)
	else
		blank(top, "?", 3)
		say(#all < 2 and "Catch at least two different robots, then mix them here." or "Pick two different robots. The first gives the head, the second gives the body.", 3)
	end
	local g = grid(4)
	for i, a in ipairs(all) do
		local on = false
		for _, q in ipairs(G.sel) do if q[1] == a[1] and q[2] == a[2] then on = true end end
		cell(g, a[3], i, function()
			snd("click")
			if on then for n = #G.sel, 1, -1 do if G.sel[n][1] == a[1] and G.sel[n][2] == a[2] then table.remove(G.sel, n) end end
			else
				if #G.sel > 1 then table.remove(G.sel, 1) end
				if G.sel[1] and G.sel[1][3].a == a[3].a then G.sel = {} end
				table.insert(G.sel, a)
			end
			draw()
		end, on)
	end
end
function Draw.book()
	U.title.Text = G.magnets and "Your magnets" or "Robot book"
	two(0, { "ROBOTS", hex(G.magnets and "8577b5" or "ffe45c"), function() G.magnets = false draw() end }, { G.fresh and "MAGNETS (NEW!)" or "MAGNETS", hex(G.magnets and "ffe45c" or "8577b5"), function() G.magnets, G.fresh = true, false draw() ui() end })
	if G.magnets then
		local n = 0
		for _, q in ipairs(Rules.SKINS) do if Rules.hasSkin(st, q.id) then n += 1 end end
		say(n .. " of " .. #Rules.SKINS .. " earned. Everyone sees the magnet you wear.", 1, WHITE, 20)
		local g = grid(2, 4, 138, 192)
		for i, q in ipairs(Rules.SKINS) do
			local has, on = Rules.hasSkin(st, q.id), st.skin == q.id
			local c = round(new("TextButton", g, { BackgroundColor3 = on and hex("5a45a0") or CARD, LayoutOrder = i, AutoButtonColor = has }), 14)
			if on then edge(c, WHITE, 0, 3) end
			local up = {}
			for k, s in ipairs(Sights.SKINS[q.id]) do up[k] = table.clone(s) up[k][3] += 0.5 if not has then up[k][8] = "17112b" end end
			snap(c, up, { Position = UDim2.fromOffset(8, 4), Size = UDim2.new(1, -16, 0, 100) })
			new("TextLabel", c, { Position = UDim2.new(0, 4, 0, 104), Size = UDim2.new(1, -8, 0, 24), Font = BOLD, TextSize = 20, Text = q.n })
			new("TextLabel", c, { Position = UDim2.new(0, 6, 0, 127), Size = UDim2.new(1, -12, 0, 40), Font = BOLD, TextSize = has and 17 or 34, TextColor3 = hex(on and "9dffb0" or has and "ffe08a" or "d8cff2"), Text = on and "WEARING IT" or has and "TAP TO WEAR" or q.t })
			if not has then
				local bar = round(new("Frame", c, { Position = UDim2.new(0, 10, 1, -16), Size = UDim2.new(1, -20, 0, 8), BackgroundColor3 = WHITE, BackgroundTransparency = 0.8 }), 4)
				round(new("Frame", bar, { Size = UDim2.fromScale(math.clamp(q.f(st) / q.to, 0, 1), 1), BackgroundColor3 = hex("7dffcf") }), 4)
			elseif not on then c.Activated:Connect(function() snd("click", 1.3) remote:FireServer("skin", q.id) end) end
		end
		return
	end
	say(string.format("%d of %d discovered", Rules.count(st.found), Rules.TOTAL) .. ". Coins +" .. st.n .. "%", 1, WHITE, 22)
	say("Every new robot or mix adds 1% to all coins, forever. " .. #Rules.BOTS .. " to catch, and each pair makes two mixes. Best catch: " .. st.best .. " m.", 2)
	local n = 0
	for i, z in ipairs(Rules.ZONES) do
		say(z.name, 3 + i * 2, hex(z.c), 20)
		local g = grid(4 + i * 2, 4)
		for _, b in ipairs(Rules.BOTS) do
			if b.zone == i - 1 then
				n += 1
				if st.found[b.id] then cell(g, { a = b.id, s = 1, f = 1 }, n) else blank(g, "???\n" .. Rules.RAR[b.rar].n, n) end
			end
		end
	end
	say("Your chances on each catch: " .. Rules.odds(st), 200)
	local mixes = {}
	for k in pairs(st.found) do if string.find(k, "+", 1, true) then table.insert(mixes, k) end end
	if #mixes > 0 then
		table.sort(mixes)
		say("Your mixes", 60, hex("7dffcf"), 20)
		local g = grid(61)
		for i = 1, math.min(40, #mixes) do local p = string.split(mixes[i], "+") cell(g, { a = p[1], b = p[2], s = 1, f = 1 }, i) end
	end
end
function draw()
	if not G.tab then return end
	local y = U.body.CanvasPosition
	wipe()
	Draw[G.tab]()
	U.body.CanvasPosition = y
end
-- coins go up smoothly between messages from the server
function G.coins() return st.coins + Rules.rate(st) * (os.clock() - (G.at or os.clock())) end
-- the gift for playing: how many seconds until the next one, or nil if they are all opened
function G.playLeft()
	local g = st.play and Rules.playNext(st)
	return g and math.max(0, g.at - st.play.t - (os.clock() - (G.playAt or os.clock()))) or nil
end
-- which button a new player should press next, and why
local function coach()
	if G.mode == "wait" or st.over > 0 then return nil end
	local c = G.coins()
	if st.up.reach == 0 and st.caught > 0 and c >= Rules.upCost(st, "reach") then return "up", "Tap BOOST and buy more Reach" end
	if st.mixes == 0 and st.up.reach > 0 then
		local l = {}
		for _, k in ipairs({ "bag", "work" }) do for _, b in ipairs(st[k]) do if not b.b then table.insert(l, b) end end end
		for i, x in ipairs(l) do for j = i + 1, #l do if Rules.canMix(x, l[j]) and c >= Rules.mixCost(st, x, l[j]) then return "mix", "Tap MIX to put two robots together" end end end
	end
	if st.caught >= 5 and st.day < Rules.today() then return "quest", "Tap QUESTS for your daily gift" end
	if G.playLeft() == 0 then return "quest", "Tap QUESTS to open your gift" end
end
function ui()
	local hunting = G.mode == "hunt"
	local free = (hunting or G.mode == "walk") and not G.pull and not U.got.Visible
	U.tabs.Visible = free
	U.goal.Visible = free and not G.tab and Rules.GOALS[st.goal] ~= nil
	U.depth.Visible = hunting and not G.pull and not U.got.Visible
	U.mute.Visible = not U.got.Visible
	U.pad.Visible = hunting
	for _, t in ipairs(TABS) do
		local q, n = U.tab[t[1]], 0
		q.ring.Enabled = t[1] == (G.tab or (hunting and "hunt" or ""))
		if t[1] == "up" then for _, k in ipairs(Rules.UPS) do if Rules.upCost(st, k) <= G.coins() then n += 1 end end for _, k in ipairs(Rules.PERKS) do if Rules.perkCost(st, k) <= st.volts then n += 1 end end
		elseif t[1] == "quest" then
			if st.day < Rules.today() then n += 1 end
			if G.playLeft() == 0 then n += 1 end
			if st.quest.got then for i = 1, 3 do local a, b = Rules.questAt(st, i) if a >= b and not st.quest.got[i] then n += 1 end end end
		elseif t[1] == "book" then n = G.fresh and 1 or 0
		elseif t[1] == "work" then n = math.min(#st.bag, Rules.slots(st) - #st.work) end
		q.dot.Visible = n > 0
		q.dot.Text = tostring(n)
	end
	local say1
	G.coach, say1 = coach()
	if G.coach and G.coach ~= G.coached and free and not G.tab then G.coached = G.coach hint(say1, 6) end
	U.tab.hunt.word.Text = hunting and "WALK" or "HUNT"
	for i, b in ipairs(U.zone) do local no = Rules.laneZ(i * 3 - 2) > Rules.reachOf(st.up.reach) b.BackgroundTransparency = no and 0.65 or 0 b.TextTransparency = no and 0.5 or 0 end
	local g = Rules.GOALS[st.goal]
	if g then
		U.goalT.Text = g.t .. "  +" .. short(g.pay)
		U.goalB.Size = UDim2.fromScale(math.clamp(g.n(st) / g.to, 0, 1), 1)
	end
end
for _, t in ipairs(TABS) do
	U.tab[t[1]].b.Activated:Connect(function()
		snd("click")
		if G.shot or G.pull or U.got.Visible then return end
		if t[1] == "hunt" then if G.mode == "hunt" then stopHunt() else startHunt() end
		elseif G.tab == t[1] then close() else open(t[1]) end
	end)
end
U.x.Activated:Connect(function() snd("click") close() end)
U.mute.Activated:Connect(function() muted = not muted U.mute.Text = muted and "Sound off" or "Sound on" snd("click") end)
for i, b in ipairs(U.zone) do
	b.Activated:Connect(function()
		local d, z = Rules.laneZ(i * 3 - 2), Rules.ZONES[i]
		if d > Rules.reachOf(st.up.reach) then flash(z.name, (z.over or 0) > st.over and "Opens after " .. z.over .. (z.over == 1 and " Overdrive" or " Overdrives") or "Boost your Reach to " .. d .. " m to get here", hex(z.c)) snd("click", 0.6) return end
		G.aimD = d
		snd("click")
	end)
end

---------------------------------------------------------------- hunting: standing at the edge and aiming
local controls
task.spawn(function()
	local ok, m = pcall(function() return require(me:WaitForChild("PlayerScripts"):WaitForChild("PlayerModule", 20)) end)
	if ok and m then controls = m:GetControls() end
end)
local function root() local c = me.Character return c and c:FindFirstChild("HumanoidRootPart") end
function startHunt()
	if G.mode ~= "walk" then return end
	if G.tab then close() end
	G.mode = "hunt"
	local r, spot = root(), map:FindFirstChild("Launch" .. math.max(1, G.plot))
	if r and spot then me.Character:PivotTo(CFrame.new(spot.Position + Vector3.new(0, 3.4, 0))) r.AssemblyLinearVelocity = Vector3.zero end
	if controls then controls:Disable() end
	pcall(function() GuiService.TouchControlsEnabled = false end)
	cam.CameraType = Enum.CameraType.Scriptable
	G.cp, G.cl = cam.CFrame.Position, cam.CFrame.Position + cam.CFrame.LookVector * 60
	if st.caught < 3 then hint("Drag the yellow ring onto the green spot, then let go") end
	ui()
end
function stopHunt()
	if G.mode ~= "hunt" then return end
	G.mode, G.drag = "walk", nil
	if controls then controls:Enable() end
	pcall(function() GuiService.TouchControlsEnabled = true end)
	cam.CameraType = Enum.CameraType.Custom
	cam.FieldOfView = 70
	hint()
	ui()
end
me.CharacterAdded:Connect(function() if G.mode == "hunt" and not G.pull then stopHunt() end end)
local function muzzle(plr)
	local c = (plr or me).Character
	local r = c and c:FindFirstChild("HumanoidRootPart")
	return r and r.Position + Vector3.new(1.6, 2.4, -2) or Vector3.new(0, 9, 6)
end
local function magnet(skin)
	local m = Robots.static(Sights.SKINS[skin or "classic"] or Data.MAGNET, CFrame.new(), S, nil, false, Sights.GLOW)
	local p = new("Part", m, { Name = "Root", Size = Vector3.new(0.2, 0.2, 0.2), Transparency = 1, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false })
	m.PrimaryPart = p
	for _, q in ipairs(m:GetChildren()) do q.CanQuery = false end
	m.Parent = folder
	return m
end
local function ropePart(c) return new("Part", folder, { Name = "Rope", Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = c or hex("fff2c4"), Size = Vector3.new(0.25, 0.25, 1) }) end
local function ropeTo(r, a, b)
	local l = (b - a).Magnitude
	if l < 0.5 then return end
	r.Size = Vector3.new(0.25, 0.25, l)
	r.CFrame = CFrame.lookAt((a + b) / 2, b)
end
local FAR = CFrame.new(0, -500, 0)
local mine, rope = nil, ropePart()
local worn
local function wear(skin) -- put the chosen magnet on the end of the rope
	if worn == skin then return end
	if mine then mine:Destroy() end
	worn, mine = skin, magnet(skin)
	mine:PivotTo(FAR)
end
wear("classic")
rope.CFrame = FAR
-- the ring on the ground, the robots' names, and the edge of your reach
local ringP = new("Part", folder, { Name = "Ring", Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("ffe45c"), Transparency = 0.55, Size = Vector3.new(0.15, 8, 8), CFrame = FAR })
local dotP = new("Part", folder, { Name = "Dot", Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = WHITE, Size = Vector3.new(0.2, 1.2, 1.2), CFrame = FAR })
local limit = new("Part", folder, { Name = "Limit", Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.ForceField, Color = hex("ff4b5f"), Transparency = 0.4, Size = Vector3.new(Rules.HALF * 2 * S, 5, 0.3), CFrame = FAR })
local lead = new("Part", folder, { Name = "Lead", Shape = Enum.PartType.Cylinder, Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Color = hex("45e07b"), Transparency = 0.35, Size = Vector3.new(0.3, 5.5, 5.5), CFrame = FAR })
local leadTag = new("BillboardGui", lead, { Size = UDim2.new(8, 0, 2, 0), StudsOffsetWorldSpace = Vector3.new(0, 3, 0), AlwaysOnTop = true, Enabled = false })
outline(new("TextLabel", leadTag, { H = 40, Size = UDim2.fromScale(1, 1), Text = "AIM HERE", TextSize = 34, TextColor3 = hex("9dffb0") }))
local tooFar = new("BillboardGui", ringP, { Size = UDim2.new(12, 0, 3, 0), StudsOffsetWorldSpace = Vector3.new(0, 7, 0), AlwaysOnTop = true, Enabled = false })
outline(new("TextLabel", tooFar, { Size = UDim2.fromScale(1, 1), H = 60, Text = "TOO FAR\nBoost your Reach", TextSize = 50, TextColor3 = hex("ff8a95") }))
local function fire()
	if G.mode ~= "hunt" or G.shot or G.pull or G.tab or U.got.Visible then return end
	-- a beginner who lets go near the green spot gets it exactly
	if G.lead and math.abs(G.lead.x - G.aimX) < 6 and math.abs(G.lead.d - G.aimD) < 9 then G.aimX, G.aimD = G.lead.x, G.lead.d end
	local d = math.min(G.aimD, Rules.reachOf(st.up.reach))
	local t0 = now()
	G.shot = { t0 = t0, dur = Rules.flight(d), from = muzzle(), to = Vector3.new(G.aimX * S, 2, -d * S), d = d }
	send("fire", G.aimX, d, t0)
	hint()
	snd("launch", 1.1, 0.5)
	G.shake = 0.25
end
local function burst(pos, cols, n)
	local a = new("Part", folder, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, Transparency = 1, Size = Vector3.one, Position = pos })
	for _, c in ipairs(cols) do
		local e = new("ParticleEmitter", a, { Enabled = false, Texture = "rbxasset://textures/particles/sparkles_main.dds", Color = ColorSequence.new(hex(c)), Lifetime = NumberRange.new(0.5, 1), Speed = NumberRange.new(10, 24), SpreadAngle = Vector2.new(180, 180), Acceleration = Vector3.new(0, -40, 0), Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1.3), NumberSequenceKeypoint.new(1, 0) }), Rotation = NumberRange.new(0, 360), LightEmission = 0.6 })
		e:Emit(n or 12)
	end
	task.delay(1.6, function() a:Destroy() end)
end
local function dragTo(p)
	local g = G.drag
	local dx, dy, k = p.X - g.x, p.Y - g.y, math.min(cam.ViewportSize.X, 520)
	g.x, g.y = p.X, p.Y
	G.aimX = math.clamp(G.aimX + dx * 30 / k, -20, 20)
	G.aimD = math.clamp(G.aimD * math.exp(-dy * 0.0042) - dy * 0.02, 14, math.min(Rules.FAR, Rules.reachOf(st.up.reach) + 24))
end
local function press(i) return i.UserInputType == Enum.UserInputType.MouseButton1 or i.UserInputType == Enum.UserInputType.Touch end
U.pad.InputBegan:Connect(function(i)
	if not press(i) then return end
	if G.pull then G.hold = true return end
	if not G.shot and not G.drag and not U.got.Visible then G.drag = { i = i, x = i.Position.X, y = i.Position.Y, mouse = i.UserInputType == Enum.UserInputType.MouseButton1 } end
end)
UserInputService.InputChanged:Connect(function(i)
	local g = G.drag
	if g and (i == g.i or (g.mouse and i.UserInputType == Enum.UserInputType.MouseMovement)) then dragTo(i.Position) end
end)
UserInputService.InputEnded:Connect(function(i)
	if press(i) then
		G.hold = false
		if G.drag and (i == G.drag.i or G.drag.mouse) then G.drag = nil fire() end
	elseif i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.ButtonR2 then G.hold = false end
end)
UserInputService.InputBegan:Connect(function(i, busy)
	if i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.ButtonR2 then
		if G.pull then G.hold = true elseif not busy or G.mode == "hunt" then fire() end
	end
end)
U.pull.InputBegan:Connect(function(i) if press(i) then G.hold = true end end)
UserInputService.WindowFocusReleased:Connect(function() G.hold = false G.drag = nil end)

---------------------------------------------------------------- robots on the belts
local bots = {} -- uid -> { b, rig }
local function addBots(list) for _, b in ipairs(list) do bots[b.u] = { b = b } end end
local function hide(e) if e.rig then e.rig.m:Destroy() e.rig = nil end end
local function tag(e)
	local q, r = Rules.BY[e.b.id], nil
	r = Rules.RAR[q.rar]
	local g = new("BillboardGui", e.rig.root, { Name = "Tag", Size = UDim2.new(6.4, 0, 1.9, 0), StudsOffsetWorldSpace = Vector3.new(0, e.rig.tall + 1.2, 0), AlwaysOnTop = true, MaxDistance = 130 })
	outline(new("TextLabel", g, { H = 24, Size = UDim2.fromScale(1, 0.58), TextSize = 20, TextColor3 = hex(e.b.f == 3 and "ffd23f" or r.c), Text = (e.b.f == 3 and "GOLD " or "") .. (st.found[e.b.id] and q.name or "???") }))
	outline(new("TextLabel", g, { H = 18, Position = UDim2.fromScale(0, 0.58), Size = UDim2.fromScale(1, 0.42), Font = BOLD, TextSize = 14, TextColor3 = hex(r.c), Text = r.n }), 1)
end
local function belts(t)
	local focus = G.mode == "hunt" and G.aimD or 0
	local made = 0
	for u, e in pairs(bots) do
		local b = e.b
		local age = t - b.t0
		if age > Rules.botLife(b.lane) then hide(e) bots[u] = nil
		else
			local d = Rules.laneZ(b.lane)
			local show = d > focus - 34 and d < focus + 74 and age > -1
			if not show then hide(e)
			elseif not e.rig then
				if made < 3 then -- a few each frame, so nothing stutters
					made += 1
					local m = Robots.make({ a = b.id, s = 1, f = b.f }, 1.12 * S)
					m.Parent = folder
					e.rig = Robots.rig(m)
					tag(e)
				end
			end
			if e.rig then
				local dir = Rules.laneDir(b.lane)
				e.rig.root.CFrame = CFrame.new(Rules.botX(b, t) * S, 0.5, -d * S) * CFrame.Angles(0, dir * 0.95, 0)
				Robots.walk(e.rig, t, 1)
			end
		end
	end
end

---------------------------------------------------------------- everyone's workshops
local shops = {} -- player -> { json, list of rigs }
local function shopOf(plr)
	local json, plot = plr:GetAttribute("Work"), plr:GetAttribute("Plot")
	local s = shops[plr]
	if not json or not plot or plot == 0 then return end
	if s and s.json == json and s.plot == plot then return s end
	if s then for _, g in ipairs(s.rigs) do g.m:Destroy() end end
	s = { json = json, plot = plot, rigs = {} }
	shops[plr] = s
	local m = map.Plots:FindFirstChild("Plot" .. plot)
	local ok, list = pcall(function() return HttpService:JSONDecode(json) end)
	if m and ok then
		for i, b in ipairs(list) do
			local pad = m:FindFirstChild("Pad" .. i)
			if pad then
				local r = Robots.make(b, 0.88, true)
				r.Parent = folder
				local g = Robots.rig(r)
				local face = m.PrimaryPart.CFrame.Rotation
				g.at = CFrame.new(pad.Position + Vector3.new(0, 0.3, 0)) * face
				g.root.CFrame = g.at
				table.insert(s.rigs, g)
			end
		end
	end
	return s
end
Players.PlayerRemoving:Connect(function(plr) local s = shops[plr] if s then for _, g in ipairs(s.rigs) do g.m:Destroy() end shops[plr] = nil end end)

---------------------------------------------------------------- messages from the server
local On = {}
function On.start(plot, list, rush, away, safe)
	G.plot, G.rush, G.mode = plot, rush, "walk"
	addBots(list)
	if away > 0 then flash("WELCOME BACK!", "Your robots made " .. short(away) .. " coins", hex("ffe45c")) tune({ 1, 1.25, 1.5 }) end
	if not safe then hint("Saving isn't working right now, so this visit won't be kept", 12) elseif st.caught == 0 then task.delay(1.5, function() if G.mode == "walk" and not G.tab and st.caught == 0 then startHunt() end end) elseif st.day < Rules.today() then hint("Your daily gift is waiting in QUESTS", 8) end
	ui()
end
function On.state(s)
	s.found = s.found or st.found
	local old = st
	st = s
	G.at = os.clock()
	G.playAt = G.at
	if old.up.reach > s.up.reach then G.aimD = 22 end
	if not G.shot then wear(s.skin or "classic") end
	if G.known then -- a magnet has just been earned
		for _, q in ipairs(Rules.SKINS) do if not G.known[q.id] and Rules.hasSkin(st, q.id) then G.known[q.id], G.fresh = true, true On.newskin(q) break end end
	else
		G.known = {}
		for _, q in ipairs(Rules.SKINS) do if Rules.hasSkin(st, q.id) then G.known[q.id] = true end end
	end
	ui()
	draw()
end
function On.newskin(q)
	if U.got.Visible or G.pull then local before = G.later G.later = function() if before then before() end On.newskin(q) end return end
	flash("NEW MAGNET!", q.n .. ". Put it on in BOOK", hex("7dffcf"))
	tune({ 1, 1.3, 1.6, 2, 2.6 })
end
function On.coins(n) st.coins = n G.at = os.clock() end
function On.spawn(list) addBots(list) end
function On.gone(u, plr, hit)
	if plr == me then return end
	task.delay(math.max(0, hit - now()), function() local e = bots[u] if e then hide(e) bots[u] = nil end end)
end
function On.shot(plr, x, d, t0) -- someone else's magnet
	local m, r = magnet(plr:GetAttribute("Skin")), ropePart()
	local a, b, dur = muzzle(plr), Vector3.new(x * S, 2, -d * S), Rules.flight(d)
	local c
	c = RunService.RenderStepped:Connect(function()
		local k = (now() - t0) / dur
		if k >= 1.5 then c:Disconnect() m:Destroy() r:Destroy() return end
		k = k < 1 and k or 1 - (k - 1) * 2
		local p = a:Lerp(b, math.clamp(k, 0, 1)) + Vector3.new(0, math.sin(math.clamp(k, 0, 1) * math.pi) * (4 + d * 0.12), 0)
		m:PivotTo(CFrame.new(p) * CFrame.Angles(-math.pi / 2, 0, 0))
		ropeTo(r, a, p)
	end)
end
-- the Mega Bot
local mega -- { b, rig, name }
local function megaGone() if mega then mega.rig.m:Destroy() mega = nil end U.boss.Visible = false end
function On.boss(b)
	megaGone()
	local q = Rules.BOSSES[b.i]
	local m = Robots.make({ a = q.a, s = 1, f = 1 }, Rules.BOSS.size)
	m.Parent = folder
	mega = { b = b, rig = Robots.rig(m), name = q.n, shake = 0 }
	U.bossN.Text = q.n
	if not U.got.Visible and not G.pull then flash("MEGA BOT!", G.mode == "hunt" and "Fire at it with everyone! " .. "Win 2 Volts" or "Tap HUNT and fire at it. Win 2 Volts", hex("ff9aa5")) end
	tune({ 0.5, 0.6, 0.5, 0.75 })
end
function On.bosshp(hp)
	if not mega then return end
	mega.b.hp = hp
	mega.shake = 0.35
	burst(mega.rig.root.Position + Vector3.new(0, mega.rig.tall * 0.6, 4), { "ffd23f", "ff4b4b" }, 6)
end
function On.hitboss() if G.shot then G.shot.miss, G.shot.boss = true, true end end
function On.bossend(won)
	if mega and won then
		local p = mega.rig.root.Position
		for i = 1, 5 do task.delay(i * 0.12, function() burst(p + Vector3.new(rnd() * 12 - 6, rnd() * 12 + 2, rnd() * 6), { "ffd23f", "ffffff", "ff4b4b", "5ad1ff" }, 16) snd("thud", 0.5 + i * 0.1, 0.6) end) end
		G.shake = 0.6
	end
	megaGone()
end
function On.bosspay(won, pay, hits)
	if U.got.Visible or G.pull then G.later = function() On.bosspay(won, pay, hits) end return end
	flash(won and "MEGA BOT DOWN!" or "IT GOT AWAY!", (won and short(pay) .. " coins and 2 Volts" or short(pay) .. " coins for trying") .. ", " .. hits .. (hits == 1 and " hit" or " hits"), hex(won and "ffe45c" or "ffd9b0"))
	tune(won and { 1, 1.25, 1.5, 2, 2.5, 3 } or { 1, 0.8 })
end
local function megaStep(t, dt)
	if not mega then return end
	local left = mega.b.till - t
	if left < -4 then megaGone() return end
	local x = Rules.bossX(mega.b, t)
	mega.shake = math.max(0, mega.shake - dt)
	mega.rig.root.CFrame = CFrame.new(x * S + math.sin(t * 60) * mega.shake * 1.6, 0.1, -Rules.BOSS.d * S) * CFrame.Angles(0, math.cos((t - mega.b.t0) * 0.55) * 0.5, 0)
	Robots.walk(mega.rig, t * 0.45, 1)
	U.boss.Visible = not U.got.Visible and not G.pull and not G.tab
	U.bossB.Size = UDim2.fromScale(math.clamp(mega.b.hp / mega.b.max, 0, 1), 1)
	U.bossT.Text = string.format("%d of %d   %d s", math.max(0, mega.b.hp), mega.b.max, math.max(0, math.ceil(left)))
end
function On.miss() if G.shot then G.shot.miss = true end end
function On.hit(b, perfect, ratio) if G.shot then G.shot.hit = { b = b, perfect = perfect, ratio = ratio } else send("tug", false) end end
function On.goal(t, pay)
	if U.got.Visible then G.later = function() On.goal(t, pay) end return end -- wait until the robot has been dealt with
	flash("GOAL DONE!", t .. "  +" .. short(pay) .. " coins", hex("ffe45c"))
	tune({ 1.2, 1.5, 1.8, 2.4 })
end
function On.rush(untilT) G.rush = untilT flash("GOLD RUSH!", "Every robot walking in is gold for 25 seconds", hex("ffd23f")) tune({ 1.5, 1.8, 2.2, 3, 2.2, 3 }) end
function On.gift(n, coins, volts) flash("DAY " .. n .. " GIFT!", short(coins) .. " coins and " .. volts .. (volts == 1 and " Volt" or " Volts"), hex("ffe45c")) tune({ 1, 1.25, 1.5, 2 }) end
function On.play(n, coins, volts) flash("GIFT " .. n .. "!", short(coins) .. " coins" .. (volts > 0 and " and " .. volts .. " Volts" or ""), hex("ffe45c")) tune({ 1, 1.25, 1.5, 2 }) if volts > 0 and st.perk.drone == 0 then hint("Tap BOOST: 3 Volts can get you a Helper drone", 8) end end
function On.quest(pay) flash("QUEST DONE!", short(pay) .. " coins and 1 Volt", hex("9dffb0")) tune({ 1.2, 1.5, 1.8, 2.4 }) end
function On.code(good, text) flash(good and "CODE USED!" or "HMM", text, hex(good and "9dffb0" or "ffd9b0")) if good then tune({ 1, 1.25, 1.5, 2 }) else snd("click", 0.6) end end
function On.thanks(name) flash("THANK YOU!", name .. " is yours", hex("ffe45c")) tune({ 1, 1.25, 1.5, 2, 2.5 }) end
function On.drone(b, new, where)
	if new then st.found[Rules.key(b)] = true end
	if not U.hint.Visible and not G.pull and not U.got.Visible then hint("Your drone caught " .. Rules.name(b) .. (where == "sold" and " and sold it" or where == "bag" and ". It's in your bag" or ". It's at work"), 3.5) end
end
function On.over(m, volts) flash("OVERDRIVE!", "Coins x" .. m .. " from now on, and " .. volts .. " Volts", hex("ff9bf6")) tune({ 0.75, 1, 1.25, 1.5, 2, 2.5, 3 }) end
function On.prize(b, isNew, mixed)
	st.found[Rules.key(b)] = true
	for _, o in ipairs(U.gotView:GetChildren()) do o:Destroy() end
	for _, o in ipairs(U.gotRow:GetChildren()) do if o:IsA("GuiObject") then o:Destroy() end end
	local m = Robots.make(b, 1, true)
	m.Parent = U.gotView
	local h = m:GetAttribute("Tall")
	U.gotView.CurrentCamera = new("Camera", U.gotView, { FieldOfView = 34, CFrame = CFrame.lookAt(Vector3.new(0, h * 0.6, h * 1.8 + 1.8), Vector3.new(0, h * 0.5, 0)) })
	G.prize = m
	local r = b.b and { n = "NEW MIX", c = "7dffcf" } or Rules.RAR[Rules.BY[b.a].rar]
	U.gotRing.BackgroundColor3 = hex(FCOL[b.f] or r.c):Lerp(INK, 0.35)
	U.gotNew.Visible = isNew
	for _, q in ipairs(U.rays) do q.BackgroundColor3 = hex(FCOL[b.f] or r.c) end
	U.gotR.Text, U.gotR.TextColor3 = r.n, hex(r.c)
	U.gotN.Text = Rules.name(b)
	U.gotE.Text = "Earns " .. short(Rules.income(b) * Rules.mult(st)) .. " a second"
	local n = 0
	local function choice(text, small, c, how)
		n += 1
		local q = round(new("TextButton", U.gotRow, { Size = UDim2.fromOffset(204, 80), BackgroundColor3 = c, LayoutOrder = n, ZIndex = 11 }), 18)
		new("TextLabel", q, { Position = UDim2.fromOffset(10, small and 10 or 22), Size = UDim2.new(1, -20, 0, 36), TextColor3 = hex("06221a"), TextSize = 25, Text = text, ZIndex = 12 })
		if small then new("TextLabel", q, { Position = UDim2.fromOffset(6, 45), Size = UDim2.new(1, -12, 0, 22), Font = BOLD, TextColor3 = hex("06221a"), TextSize = 14, Text = small, ZIndex = 12 }) end
		q.Activated:Connect(function()
			if not U.got.Visible then return end
			send("keep", how)
			snd("ping", how == "sell" and 1.8 or 1.1)
			U.got.Visible = false
			G.prize = nil
			ui()
			local later = G.later
			G.later = nil
			if later then later() end
			if st.caught == 1 and #st.work == 0 then hint("Nice! Robots at work earn coins, even while you're away", 6) end
			if mixed then open("mix") else ui() end
		end)
	end
	local full, room = #st.work >= Rules.slots(st), #st.bag < Rules.bag(st)
	-- the caught robots of a mix have already left their spots, so the newest numbers matter here
	if not full then choice("PUT TO WORK", nil, GREEN, "work")
	else
		local low = st.work[Rules.lowest(st)]
		if Rules.income(b) > Rules.income(low) then choice("SWAP IN", "for " .. Rules.name(low), GREEN, "swap") end
		if room then choice("KEEP", "for mixing", hex("7ad7ff"), "bag") end
	end
	choice("SELL", "+" .. short(Rules.price(st, b)), HOT, "sell")
	flashN += 1
	U.flashT.TextTransparency, U.flashS.TextTransparency = 1, 1
	for _, l in ipairs({ U.flashT, U.flashS }) do l:FindFirstChildOfClass("UIStroke").Transparency = 1 end
	U.got.Visible = true
	U.gotBox.Position = UDim2.fromScale(0.5, 0.56)
	TweenService:Create(U.gotBox, TweenInfo.new(0.35, Enum.EasingStyle.Back), { Position = UDim2.fromScale(0.5, 0.5) }):Play()
	local good = b.f + b.s + (b.b and 2 or Rules.BY[b.a].rar)
	tune(good > 6 and { 1, 1.25, 1.5, 2, 2.5, 3 } or good > 4 and { 1, 1.25, 1.5, 2 } or { 1, 1.25, 1.5 })
	ui()
end
remote.OnClientEvent:Connect(function(what, ...) local f = On[what] if f then f(...) end end)

---------------------------------------------------------------- the shot and the tug of war, frame by frame
local function endPull(res)
	local g = G.pull
	G.pull, G.shot, G.hold = nil, nil, false
	U.tug.Visible = false
	send("tug", res == "won")
	mine:PivotTo(FAR)
	rope.CFrame = FAR
	if res == "won" then g.rig.m:Destroy()
	else
		flash(res == "snap" and "ROPE SNAPPED!" or "IT GOT AWAY!", res == "snap" and "Let go when it turns red" or "Hold longer to pull it in", hex("ff9aa5"))
		snd("snap", 0.8, 0.6)
		local run = os.clock() -- it runs off home
		local c
		c = RunService.RenderStepped:Connect(function(dt)
			g.rig.root.CFrame = CFrame.new(g.rig.root.Position + Vector3.new(0, 0, -44 * dt)) * CFrame.Angles(0, math.pi, 0)
			Robots.walk(g.rig, G.T, 2.4)
			if os.clock() - run > 1.4 then c:Disconnect() g.rig.m:Destroy() end
		end)
	end
	ui()
end
local function shotStep(dt)
	local s, M = G.shot, muzzle()
	if G.pull then
		local g = G.pull
		local was = g.st.yank > 0
		local res = Rules.tugStep(g.st, G.hold == true, dt, rnd)
		local y = g.st.yank > 0
		if y and not was then snd("thud", 0.7, 0.6) end
		g.k = lerp(g.k, math.clamp((g.st.p - 0.14) / 0.86, 0, 1), math.min(1, dt * 10))
		local x = lerp(g.x0, M.X, g.k) + math.sin(G.T * (y and 44 or 14)) * (y and 0.5 or 0.1)
		local z = lerp(g.z0, -11, g.k)
		g.pos = Vector3.new(x, 0.5 + (y and math.abs(math.sin(G.T * 24)) * 0.8 or 0), z)
		g.rig.root.CFrame = CFrame.new(g.pos) * CFrame.Angles(0, math.sin(G.T * 9) * 0.25 + (y and math.pi * 0.85 or 0), 0) * CFrame.Angles(G.hold and 0.16 or -0.05, 0, 0)
		Robots.walk(g.rig, G.T, y and 2.4 or 1.4)
		local at = g.pos + Vector3.new(0, g.rig.tall + 0.9, 0)
		mine:PivotTo(CFrame.new(at) * CFrame.Angles(math.pi, 0, math.sin(G.T * 20) * 0.1))
		ropeTo(rope, M, at)
		rope.Color = hex(g.st.s > 0.75 and "ff4b4b" or g.st.s > 0.45 and "ffb52e" or g.st.gold and "ffd23f" or "fff2c4")
		U.pb.Size, U.sb.Size = UDim2.fromScale(math.clamp(g.st.p, 0, 1), 1), UDim2.fromScale(math.clamp(g.st.s, 0, 1), 1)
		local stop = y or g.st.s > 0.72
		U.pull.BackgroundColor3 = stop and hex("ff3b4f") or G.hold and hex("ffd98a") or HOT
		U.pull.TextColor3 = stop and WHITE or hex("2a1600")
		U.pull.Text = y and "LET GO!" or g.st.s > 0.72 and "EASE OFF!" or "HOLD TO PULL"
		if res then endPull(res) end
	elseif s then
		local k = (now() - s.t0) / s.dur
		if k < 1 then
			local p = s.from:Lerp(s.to, math.max(0, k)) + Vector3.new(0, math.sin(math.clamp(k, 0, 1) * math.pi) * (4 + s.d * 0.12), 0)
			mine:PivotTo(CFrame.new(p) * CFrame.Angles(-math.pi / 2 - 0.7 * (1 - 2 * k), 0, 0))
			ropeTo(rope, M, p)
		elseif s.hit then
			local h = s.hit
			local e = bots[h.b.u] or { b = h.b }
			bots[h.b.u] = nil
			if not e.rig then local m = Robots.make({ a = h.b.id, s = 1, f = h.b.f }, 1.12 * S) m.Parent = folder e.rig = Robots.rig(m) end
			local t = e.rig.root:FindFirstChild("Tag")
			if t then t:Destroy() end
			G.shot = nil
			G.pull = { rig = e.rig, st = Rules.tug(h.ratio, rnd), k = 0, x0 = Rules.botX(h.b, s.t0 + s.dur) * S, z0 = -Rules.laneZ(h.b.lane) * S }
			G.pull.st.gold = st.own.rope == true
			G.pull.pos = Vector3.new(G.pull.x0, 0.5, G.pull.z0)
			G.hold = false
			flash(h.perfect and "PERFECT!" or "GOT IT!", h.perfect and "Double luck" or nil, hex(h.perfect and "ffe45c" or "9dffb0"))
			tune(h.perfect and { 1.3, 2.6 } or { 1.3, 1.9 })
			burst(G.pull.pos + Vector3.new(0, 4, 0), { "ffd23f", "ffffff", "ff4b4b" })
			U.tug.Visible = true
			ui()
		elseif s.miss or k > 1 + 3 / s.dur then -- a miss, or no answer for 3 seconds
			if not s.back then
				s.back = 0
				burst(s.to, { "c9b6a0" }, 10)
				snd("thud", 1.3, 0.4)
				if s.boss then flash("BOOM!", nil, hex("ffe45c")) snd("thud", 0.6, 0.7) G.shake = 0.35 end
				local close = math.huge
				for _, e in pairs(bots) do if math.abs(Rules.laneZ(e.b.lane) - s.d) < 6 then close = math.min(close, math.abs(Rules.botX(e.b, s.t0 + s.dur) - s.to.X / S)) end end
				if not s.boss then flash(close < Rules.radiusOf(st.up.size) + 2.4 and "SO CLOSE!" or "MISS", nil, hex("ffd9b0")) end
				if st.caught < 2 then hint("Put the yellow ring on the green spot, then let go", 6) end
			end
			s.back += dt / 0.32
			local p = s.to:Lerp(M, math.min(1, s.back))
			mine:PivotTo(CFrame.new(p) * CFrame.Angles(-math.pi / 2, 0, 0))
			ropeTo(rope, M, p)
			if s.back >= 1 then G.shot = nil mine:PivotTo(FAR) rope.CFrame = FAR ui() end
		end
	end
end

---------------------------------------------------------------- camera and light
local AIR = { { "3d2a86", "ff9d6b" }, { "8a5ad8", "ffb3c4" }, { "4f9fe8", "cdeeff" }, { "1b6fa0", "7fe0e0" }, { "5a1f2c", "ff7a45" }, { "241a6a", "b48bff" }, { "10261c", "5fae62" }, { "b04a9a", "ffc6ea" } }
local atmo = Lighting:FindFirstChildOfClass("Atmosphere") or new("Atmosphere", Lighting, { Density = 0.3, Offset = 0.2, Haze = 1.6, Glare = 0.2 })
local gates = map:WaitForChild("Gates")
local function camera(dt)
	local zone = 0
	if G.mode == "hunt" then
		local d, x = math.min(G.aimD, Rules.reachOf(st.up.reach) + 6), G.aimX
		if G.pull then d, x = math.max(16, -G.pull.pos.Z / S), G.pull.pos.X / S end
		local b = 21 + d * 0.008
		local P = Vector3.new(x * 0.82, 9.4 + math.min(d, 200) * 0.005, -d + b)
		if d < 34 then P = Vector3.new(P.X, P.Y + 1.5, math.max(P.Z, 14 - (d - 18) * 0.35)) end
		local L = Vector3.new(x * 0.94, 2, -d - 4)
		local k = math.min(1, dt * 7)
		G.cp, G.cl = G.cp:Lerp(P * S, k), G.cl:Lerp(L * S, k)
		local p = G.cp
		if G.shake > 0 then G.shake -= dt p += Vector3.new(rnd() - 0.5, rnd() - 0.5, 0) * G.shake * 2.4 end
		cam.CFrame = CFrame.lookAt(p, G.cl)
		cam.FieldOfView = cam.ViewportSize.X < cam.ViewportSize.Y and 66 or 50
		zone = Rules.zoneAt(d)
	end
	for _, g in ipairs(gates:GetChildren()) do -- a gate you have reached gets out of the way
		local far = g:GetPivot().Position.Z < cam.CFrame.Position.Z - 70
		if g:GetAttribute("Far") ~= far then
			g:SetAttribute("Far", far)
			for _, p in ipairs(g:GetChildren()) do p.LocalTransparencyModifier = far and 0 or 1 local s = p:FindFirstChildOfClass("SurfaceGui") if s then s.Enabled = far end end
		end
	end
	local a, q = AIR[zone + 1], math.min(1, dt * 3)
	atmo.Color, atmo.Decay = atmo.Color:Lerp(hex(a[2]), q), atmo.Decay:Lerp(hex(a[1]), q)
	-- the aiming ring
	local aim = G.mode == "hunt" and not G.shot and not G.pull and not U.got.Visible
	local reach = Rules.reachOf(st.up.reach)
	local far = G.aimD > reach
	if aim then
		local at = CFrame.new(G.aimX * S, 0.62, -math.min(G.aimD, reach) * S) * CFrame.Angles(0, 0, math.pi / 2)
		local r = Rules.radiusOf(st.up.size) * S * 2
		ringP.Size = Vector3.new(0.15, r, r)
		ringP.CFrame, dotP.CFrame = at, at
		ringP.Color = hex(far and "ff5b6b" or "ffe45c")
		limit.CFrame = st.up.reach < 44 and CFrame.new(0, 2.5, (-reach - 3.4) * S) or FAR
	else ringP.CFrame, dotP.CFrame, limit.CFrame = FAR, FAR, FAR end
	tooFar.Enabled = aim and far
	-- the first catches: show where the nearest robot will be when the magnet lands
	G.lead = nil
	if aim and st.caught < 6 then
		local t, close = now(), 1e9
		for _, e in pairs(bots) do
			local z = Rules.laneZ(e.b.lane)
			if z <= reach then
				local x = Rules.botX(e.b, t + Rules.flight(z))
				local q = math.abs(x - G.aimX) + math.abs(z - G.aimD) * 1.5 - (G.leadU == e.b.u and 6 or 0)
				if math.abs(x) < 17 and q < close then close = q G.lead = { x = x, d = z, u = e.b.u } end
			end
		end
		G.leadU = G.lead and G.lead.u
	end
	lead.CFrame = G.lead and CFrame.new(G.lead.x * S, 0.7, -G.lead.d * S) * CFrame.Angles(0, 0, math.pi / 2) or FAR
	leadTag.Enabled = G.lead ~= nil and st.caught < 3
	U.mark.Position = UDim2.fromScale(0, 1 - math.clamp((G.aimD - 10) / (#Rules.ZONES * 60), 0, 0.99))
end

-- belts that really move, and something in the air that suits the area
local dashes, places = {}, {}
for i = 1, 60 do dashes[i] = new("Part", folder, { Name = "Dash", Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Color = hex("59617c"), Size = Vector3.new(0.7, 0.1, 6.2), CFrame = FAR }) places[i] = FAR end
local dust = new("Part", folder, { Name = "Dust", Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Transparency = 1, Size = Vector3.new(64, 1, 70), CFrame = FAR })
local motes = new("ParticleEmitter", dust, { Texture = "rbxasset://textures/particles/sparkles_main.dds", Rate = 16, Lifetime = NumberRange.new(4, 7), Speed = NumberRange.new(1, 3), SpreadAngle = Vector2.new(40, 40), Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0), NumberSequenceKeypoint.new(0.3, 0.55), NumberSequenceKeypoint.new(1, 0) }), LightEmission = 0.8, Rotation = NumberRange.new(0, 360) })
local turning = {} -- the big things that turn: { about, speed, swing, at = middle, z, parts, offs, to }
task.spawn(function()
	for _, m in ipairs(map:WaitForChild("Spin"):GetChildren()) do
		local at = m:GetAttribute("At")
		local q = { about = m:GetAttribute("About"), speed = m:GetAttribute("Speed"), swing = m:GetAttribute("Swing"), at = at, z = -at.Position.Z / S, parts = {}, offs = {}, to = {} }
		for i, p in ipairs(m:GetChildren()) do q.parts[i], q.offs[i] = p, at:Inverse() * p.CFrame end
		table.insert(turning, q)
	end
end)
local function turn(t)
	local eye = -cam.CFrame.Position.Z / S
	for _, q in ipairs(turning) do
		if q.z > eye - 30 and q.z < eye + 190 or q.z < 0 and G.mode ~= "hunt" then -- only the ones near enough to see
			local a = q.swing > 0 and math.sin(t * q.speed) * q.swing or t * q.speed % (math.pi * 2)
			local cf = q.at * (q.about == "z" and CFrame.Angles(0, 0, a) or CFrame.Angles(0, a, 0))
			for i, o in ipairs(q.offs) do q.to[i] = cf * o end
			workspace:BulkMoveTo(q.parts, q.to, Enum.BulkMoveMode.FireCFrameChanged)
		end
	end
end
local function scenery(t)
	local focus = G.mode == "hunt" and (G.pull and -G.pull.pos.Z / S or math.min(G.aimD, Rules.reachOf(st.up.reach))) or 24
	local first, n = math.max(1, math.floor((focus - 20) / 20)), 0
	for lane = first, math.min(Rules.LANES, first + 5) do
		local v, dir = Rules.laneSpeed(lane), Rules.laneDir(lane)
		for i = 0, 9 do
			n += 1
			local x = ((t * v + i * 4.6) % 46 - 23) * dir
			places[n] = math.abs(x) < Rules.HALF - 0.5 and CFrame.new(x * S, 0.46, -Rules.laneZ(lane) * S) * CFrame.Angles(0, dir * 0.5, 0) or FAR
		end
	end
	for i = n + 1, 60 do places[i] = FAR end
	workspace:BulkMoveTo(dashes, places, Enum.BulkMoveMode.FireCFrameChanged)
	local zone = Rules.zoneAt(focus)
	dust.CFrame = CFrame.new(0, 1, -(focus + 12) * S)
	if G.mote ~= zone then G.mote = zone motes.Color = ColorSequence.new(hex(Rules.ZONES[zone + 1].c)) end
end

local slowT, uiT = 0, 0
RunService.RenderStepped:Connect(function(dt)
	dt = math.min(dt, 0.1)
	G.T += dt
	local t = now()
	if G.mode == "wait" then return end
	belts(t)
	scenery(t)
	turn(t)
	megaStep(t, dt)
	for k, q in pairs(U.tab) do -- the button to press next glows
		if G.coach == k and G.tab ~= k then q.ring.Enabled, q.ring.Color, q.ring.Thickness = true, hex("ffe45c"), 4 + math.sin(G.T * 7) * 2.5 q.glow = true
		elseif q.glow then q.glow = nil q.ring.Color, q.ring.Thickness = WHITE, 3 q.ring.Enabled = k == (G.tab or (G.mode == "hunt" and "hunt" or "")) end
	end
	if U.got.Visible then for i, q in ipairs(U.rays) do q.Rotation = (G.T * 16 + i * 180 / 7) % 360 end end
	shotStep(dt)
	camera(dt)
	local r = root()
	local eye = r and r.Position or cam.CFrame.Position
	if G.mode == "walk" then for _, s in pairs(shops) do for i, g in ipairs(s.rigs) do if (g.at.Position - eye).Magnitude < 70 then
		g.root.CFrame = g.at * CFrame.new(0, math.max(0, math.sin(G.T * 5 + i * 1.7)) * 0.5, 0) * CFrame.Angles(0, math.sin(G.T + i) * 0.4, 0)
		Robots.walk(g, G.T, 0)
	end end end end
	if G.prize then G.prize:PivotTo(CFrame.Angles(0, 0.35 + math.sin(G.T * 0.8) * 0.6, 0)) end
	local c = G.coins()
	G.shown = math.abs(c - G.shown) < 1 and c or lerp(G.shown, c, math.min(1, dt * 9))
	U.coinN.Text = short(math.max(0, G.shown))
	uiT -= dt
	if uiT <= 0 then
		uiT = 0.5
		U.rate.Text = short(Rules.rate(st)) .. " a second" .. (Rules.turbo(st) and "  2x " .. clockOf(st.x2 - os.time()) or "")
		local n = 0
		for _, k in ipairs(Rules.UPS) do if Rules.upCost(st, k) <= c then n += 1 end end
		if n ~= G.can then G.can = n if G.tab == "up" then draw() end ui() end
		if hintUntil > 0 and os.clock() > hintUntil then hint() end
		if G.mode == "hunt" and not U.hint.Visible and G.rush > t then hint(string.format("GOLD RUSH! %d", math.ceil(G.rush - t)), 0.6) end
	end
	slowT -= dt
	if slowT <= 0 then
		slowT = 0.7
		for _, plr in ipairs(Players:GetPlayers()) do shopOf(plr) end
	end
end)
while not me:GetAttribute("Ready") do me:GetAttributeChangedSignal("Ready"):Wait() end
task.spawn(function() -- says so when a gift for playing is ready, and keeps its clock right
	local was
	while true do
		task.wait(1)
		local left = G.playLeft()
		if G.tab == "quest" and left and left > 0 and G.playB and G.playB.Parent then G.playB.Text = string.format("%d:%02d", left // 60, left % 60) end
		if G.tab == "quest" and left == 0 and was ~= 0 and not UserInputService:GetFocusedTextBox() then local at = U.body.CanvasPosition draw() U.body.CanvasPosition = at end
		if left == 0 and was ~= 0 then ui() if not G.tab and not G.pull and not U.got.Visible then hint("A gift for playing is ready in QUESTS", 6) end end
		was = left
	end
end)
send("hello")
