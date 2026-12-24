-- Vaultbreakers: Extraction (Roblox) - client: menus, HUD, third-person camera, weapon, controls
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")
local ContextActionService = game:GetService("ContextActionService")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")
local ProximityPromptService = game:GetService("ProximityPromptService")

local player = Players.LocalPlayer
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Items = require(Shared:WaitForChild("Items"))
local Visuals = require(Shared:WaitForChild("Visuals"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Act = Remotes:WaitForChild("Act")
local AttackEvent = Remotes:WaitForChild("Attack")
local AbilityEvent = Remotes:WaitForChild("Ability")

---------------------------------------------------------------- theme
local C = {
	bg = Color3.fromRGB(10, 9, 13), panel = Color3.fromRGB(22, 20, 27), card = Color3.fromRGB(32, 29, 38),
	card2 = Color3.fromRGB(42, 38, 50), gold = Color3.fromRGB(217, 164, 65), text = Color3.fromRGB(234, 229, 216),
	muted = Color3.fromRGB(150, 144, 160), red = Color3.fromRGB(205, 60, 55), green = Color3.fromRGB(90, 200, 120),
	line = Color3.fromRGB(70, 62, 80),
}
local TITLE = Enum.Font.Garamond
local BODY = Enum.Font.GothamMedium
local BOLD = Enum.Font.GothamBold

local state = { gold = 0, pot = 0, cls = "Fighter", eq = { w = 0, h = 0, a = 0, b = 0, t = 0 }, stash = {}, bag = {}, inRaid = false, hp = 100, dm = 0, def = 0, gs = 0, kills = 0, extracts = 0, deaths = 0, others = {}, openParties = {}, level = 1, xp = 0, xpNext = 100, storyFloor = 1 }
local view = "none" -- menu | bag | none (you arrive standing in the hall, not in a menu)
local tab = "play"
local blocking = false -- holding block (Shift)
local setBlockRef -- lets the menu drop your block when it opens
-- player settings (saved on the server): sfx volume, cinematic effects, damage numbers, camera, tips
local settings = { sfx = 0.8, fx = true, dmg = true, cam = true, tips = true, bright = 0.6 }
local applySettings -- set further down, once the effects and sounds exist

---------------------------------------------------------------- helpers
local gui = Instance.new("ScreenGui")
gui.Name = "Vaultbreakers"
gui.ResetOnSpawn = false
gui.IgnoreGuiInset = true
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
gui.Parent = player:WaitForChild("PlayerGui")

local function new(class, props, parent)
	local o = Instance.new(class)
	for k, v in pairs(props) do
		o[k] = v
	end
	o.Parent = parent
	return o
end
local function corner(o, r)
	new("UICorner", { CornerRadius = UDim.new(0, r or 8) }, o)
	return o
end
local function stroke(o, color, th)
	new("UIStroke", { Color = color or C.line, Thickness = th or 1, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }, o)
	return o
end
local function pad(o, px)
	new("UIPadding", { PaddingTop = UDim.new(0, px), PaddingBottom = UDim.new(0, px), PaddingLeft = UDim.new(0, px), PaddingRight = UDim.new(0, px) }, o)
	return o
end
local function text(parent, str, size, color, font, props)
	local t = new("TextLabel", {
		BackgroundTransparency = 1, Text = str, TextSize = size or 14, TextColor3 = color or C.text, Font = font or BODY,
		TextWrapped = true, RichText = true, TextXAlignment = Enum.TextXAlignment.Left, Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
	}, parent)
	if props then
		for k, v in pairs(props) do
			t[k] = v
		end
	end
	return t
end
local function hex(c)
	return string.format("#%02x%02x%02x", math.floor(c.R * 255 + 0.5), math.floor(c.G * 255 + 0.5), math.floor(c.B * 255 + 0.5))
end
local function btn(parent, label, style, cb, enabled)
	local primary = style == "primary"
	local danger = style == "danger"
	local b = new("TextButton", {
		Size = UDim2.fromOffset(0, 34), AutomaticSize = Enum.AutomaticSize.X,
		BackgroundColor3 = primary and C.gold or (danger and C.red or C.card2),
		TextColor3 = primary and Color3.fromRGB(20, 16, 10) or C.text, Font = BOLD, TextSize = 14,
		Text = "   " .. label .. "   ", AutoButtonColor = true,
	}, parent)
	corner(b, 7)
	if not primary then
		stroke(b, C.line)
	end
	if enabled == false then
		b.BackgroundTransparency = 0.6
		b.TextTransparency = 0.55
		b.AutoButtonColor = false
	elseif cb then
		b.Activated:Connect(cb)
		local base = b.BackgroundColor3
		b.MouseEnter:Connect(function()
			TweenService:Create(b, TweenInfo.new(0.12), { BackgroundColor3 = base:Lerp(Color3.new(1, 1, 1), 0.18) }):Play()
		end)
		b.MouseLeave:Connect(function()
			TweenService:Create(b, TweenInfo.new(0.12), { BackgroundColor3 = base }):Play()
		end)
	end
	return b
end
local function row(parent, gap, order)
	local f = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = order or 0 }, parent)
	new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Wraps = true, Padding = UDim.new(0, gap or 6), VerticalAlignment = Enum.VerticalAlignment.Center }, f)
	return f
end
local function send(a, b)
	Act:FireServer(a, b)
end
local function isEq(id)
	if not id or id == 0 then
		return false
	end
	for _, sl in ipairs(Items.Slots) do
		if state.eq[sl] == id then
			return true
		end
	end
	return false
end
local function findItem(id)
	for _, list in ipairs({ state.stash, state.bag }) do
		for _, it in ipairs(list) do
			if it.id == id then
				return it
			end
		end
	end
end

---------------------------------------------------------------- HUD
local hud = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1 }, gui)
-- cinematic dark edges
local cine = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1 }, hud)
for _, rot in ipairs({ 0, 90 }) do
	local v = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.new(0, 0, 0), BorderSizePixel = 0 }, cine)
	new("UIGradient", { Rotation = rot, Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.72), NumberSequenceKeypoint.new(0.14, 1), NumberSequenceKeypoint.new(0.86, 1), NumberSequenceKeypoint.new(1, 0.72) }) }, v)
end
local vignette = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(150, 0, 0), BackgroundTransparency = 1, BorderSizePixel = 0 }, hud)
new("UIGradient", { Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0), NumberSequenceKeypoint.new(0.25, 0.9), NumberSequenceKeypoint.new(0.75, 0.9), NumberSequenceKeypoint.new(1, 0) }) }, vignette)

-- main status bar, bottom centre: a big level badge, a wide health bar with the XP bar under it, potions and backpack
local hpBox = new("Frame", { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -50), Size = UDim2.fromOffset(560, 64), BackgroundTransparency = 1 }, hud)
local hudScale = new("UIScale", { Scale = 1 }, hpBox)
local function fitHud()
	hudScale.Scale = math.clamp(workspace.CurrentCamera.ViewportSize.X / 1150, 0.62, 1.2)
end
fitHud()
workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fitHud)
local lvlBadge = corner(new("Frame", { Size = UDim2.fromOffset(64, 64), BackgroundColor3 = Color3.fromRGB(26, 22, 16) }, hpBox), 32)
stroke(lvlBadge, C.gold, 3)
new("UIGradient", { Color = ColorSequence.new(Color3.fromRGB(255, 255, 255), Color3.fromRGB(150, 130, 100)), Rotation = 90 }, lvlBadge)
text(lvlBadge, "LEVEL", 10, C.muted, BOLD, { Position = UDim2.fromOffset(0, 8), Size = UDim2.new(1, 0, 0, 12), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Center })
local lvlChip = text(lvlBadge, "1", 30, C.gold, Enum.Font.GothamBlack, { Position = UDim2.fromOffset(0, 19), Size = UDim2.new(1, 0, 0, 34), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.6 })
local hpBack = corner(new("Frame", { Position = UDim2.fromOffset(74, 6), Size = UDim2.fromOffset(350, 32), BackgroundColor3 = Color3.fromRGB(45, 10, 12), BorderSizePixel = 0 }, hpBox), 8)
stroke(hpBack, Color3.fromRGB(20, 8, 8), 3)
local hpGhost = corner(new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(255, 230, 200), BackgroundTransparency = 0.2, BorderSizePixel = 0 }, hpBack), 8)
local hpBar = corner(new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(200, 45, 45), BorderSizePixel = 0 }, hpBack), 8)
new("UIGradient", { Color = ColorSequence.new(Color3.fromRGB(245, 95, 80), Color3.fromRGB(150, 18, 28)), Rotation = 90 }, hpBar)
local hpText = text(hpBack, "", 17, Color3.new(1, 1, 1), BOLD, { TextXAlignment = Enum.TextXAlignment.Center, Size = UDim2.fromScale(1, 1), AutomaticSize = Enum.AutomaticSize.None, TextStrokeTransparency = 0.3, ZIndex = 2 })
local xpBack = corner(new("Frame", { Position = UDim2.fromOffset(74, 46), Size = UDim2.fromOffset(350, 10), BackgroundColor3 = Color3.fromRGB(30, 26, 16), BorderSizePixel = 0 }, hpBox), 5)
stroke(xpBack, Color3.fromRGB(14, 12, 8), 2)
local xpBar = corner(new("Frame", { Size = UDim2.fromScale(0, 1), BackgroundColor3 = C.gold, BorderSizePixel = 0 }, xpBack), 5)
new("UIGradient", { Color = ColorSequence.new(Color3.fromRGB(255, 230, 140), Color3.fromRGB(200, 130, 40)), Rotation = 90 }, xpBar)
local chips = new("Frame", { Position = UDim2.fromOffset(436, 6), Size = UDim2.fromOffset(124, 32), BackgroundTransparency = 1 }, hpBox)
new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 6) }, chips)
local function chip(w)
	local f = corner(new("TextLabel", { Size = UDim2.fromOffset(w, 32), BackgroundColor3 = C.panel, BackgroundTransparency = 0.1, TextColor3 = C.text, Font = BOLD, TextSize = 15, Text = "" }, chips), 8)
	stroke(f, C.line)
	return f
end
local potChip, bagChip = chip(56), chip(62)
local KEYS = { "F", "G", "V" }
local abilityBar = new("Frame", { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -132), Size = UDim2.fromOffset(0, 34), AutomaticSize = Enum.AutomaticSize.X, BackgroundTransparency = 1 }, hud)
new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 6) }, abilityBar)
local abChips, abFill, abTotal = {}, {}, { 1, 1, 1 }
for i = 1, 3 do
	local c = corner(new("TextLabel", { Size = UDim2.fromOffset(150, 34), BackgroundColor3 = C.panel, BackgroundTransparency = 0.15, TextColor3 = C.gold, Font = BOLD, TextSize = 13, Text = "", LayoutOrder = i, ClipsDescendants = true }, abilityBar), 7)
	stroke(c, C.line)
	abChips[i] = c
	abFill[i] = new("Frame", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.fromScale(1, 0), Size = UDim2.fromScale(0, 1), BackgroundColor3 = Color3.new(0, 0, 0), BackgroundTransparency = 0.55, BorderSizePixel = 0 }, c)
end
local abilityReady = { 0, 0, 0 }

-- what you're carrying, always visible in a dungeon
local carry = new("Frame", { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -12), Size = UDim2.fromOffset(0, 30), AutomaticSize = Enum.AutomaticSize.X, BackgroundColor3 = C.panel, BackgroundTransparency = 0.25 }, hud)
corner(carry, 8)
stroke(carry, C.line)
new("UIPadding", { PaddingLeft = UDim.new(0, 8), PaddingRight = UDim.new(0, 8) }, carry)
new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 4), VerticalAlignment = Enum.VerticalAlignment.Center }, carry)

-- party members' health
local partyBox = new("Frame", { Position = UDim2.fromOffset(14, 64), Size = UDim2.fromOffset(200, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundTransparency = 1 }, hud)
new("UIListLayout", { Padding = UDim.new(0, 4) }, partyBox)
local partyRows = {}

local protectUntil = 0

local compass = text(hud, "", 14, C.muted, BOLD, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 56), Size = UDim2.fromOffset(260, 18), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.5 })
local banner = text(hud, "", 46, C.gold, TITLE, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.33), Size = UDim2.new(0.9, 0, 0, 60), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.2, TextTransparency = 1 })
local function showBanner(str, color)
	banner.Text = str
	banner.TextColor3 = color or C.gold
	banner.TextTransparency = 0
	banner.TextStrokeTransparency = 0.2
	banner.Size = UDim2.new(0.9, 0, 0, 30)
	TweenService:Create(banner, TweenInfo.new(0.35, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Size = UDim2.new(0.9, 0, 0, 60) }):Play()
	task.delay(2.4, function()
		if banner.Text == str then
			TweenService:Create(banner, TweenInfo.new(0.6), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
		end
	end)
end
local topBox = new("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.fromOffset(420, 46), BackgroundTransparency = 1 }, hud)
local dName = text(topBox, "", 20, C.gold, TITLE, { TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.4 })
local dTimer = text(topBox, "", 14, C.text, BOLD, { Position = UDim2.fromOffset(0, 24), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.4 })

local feedBox = new("Frame", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 96), Size = UDim2.fromOffset(300, 160), BackgroundTransparency = 1 }, hud)
new("UIListLayout", { HorizontalAlignment = Enum.HorizontalAlignment.Right, Padding = UDim.new(0, 4), VerticalAlignment = Enum.VerticalAlignment.Top }, feedBox)

local msgLabel = text(hud, "", 18, Color3.fromRGB(255, 217, 138), BOLD, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.24), Size = UDim2.new(0.8, 0, 0, 40), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.3 })
local cross = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(18, 18), BackgroundTransparency = 1 }, hud)
local crossParts = {}
for _, sz in ipairs({ { 2, 7, 0, -6 }, { 2, 7, 0, 6 }, { 7, 2, -6, 0 }, { 7, 2, 6, 0 } }) do
	table.insert(crossParts, new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, sz[3], 0.5, sz[4]), Size = UDim2.fromOffset(sz[1], sz[2]), BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0 }, cross))
end
local menuBtn = corner(new("TextButton", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 50), Size = UDim2.fromOffset(150, 38), BackgroundColor3 = C.panel, TextColor3 = C.gold, Font = BOLD, TextSize = 15, Text = "MENU" }, hud), 8)
stroke(menuBtn, C.gold)

local function feedLine(str)
	local l = corner(new("TextLabel", { Size = UDim2.fromOffset(0, 24), AutomaticSize = Enum.AutomaticSize.X, BackgroundColor3 = Color3.fromRGB(0, 0, 0), BackgroundTransparency = 0.45, TextColor3 = C.text, Font = BODY, TextSize = 13, Text = "  " .. str .. "  " }, feedBox), 5)
	if #feedBox:GetChildren() > 6 then
		for _, c in ipairs(feedBox:GetChildren()) do
			if c:IsA("TextLabel") and c ~= l then
				c:Destroy()
				break
			end
		end
	end
	task.delay(7, function()
		if l.Parent then
			TweenService:Create(l, TweenInfo.new(0.6), { BackgroundTransparency = 1, TextTransparency = 1 }):Play()
			task.wait(0.7)
			l:Destroy()
		end
	end)
end

---------------------------------------------------------------- menu overlay
local overlay = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.bg, BackgroundTransparency = 0.12, BorderSizePixel = 0, Visible = false, ZIndex = 10 }, gui)
local backdrop = new("TextButton", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = "", Modal = true, AutoButtonColor = false, ZIndex = 10 }, overlay)
local win = corner(new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(1200, 760), BackgroundColor3 = C.panel, ZIndex = 11 }, overlay), 16)
local winScale = new("UIScale", { Scale = 1 }, win)
-- the menu fills the screen at any resolution; UIScale makes text and buttons bigger on big screens
local SIDEBAR = 250
local uiScale = 1
local compact = false -- in a match the window is smaller, to one side and see-through so you can watch your back
local sideW = SIDEBAR
local fitWindow
-- gold ornament along the top of the window
local sidebar, profLine, hdrXp
do local box = function() -- its own box: one Roblox script may hold only 200 values at the top
local ornament = corner(new("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, -3), Size = UDim2.new(0.6, 0, 0, 6), BackgroundColor3 = C.gold, BorderSizePixel = 0, ZIndex = 14 }, win), 3)
new("UIGradient", { Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.5, 0), NumberSequenceKeypoint.new(1, 1) }) }, ornament)
win.Active = true -- clicks inside the window don't fall through to the backdrop
stroke(win, Color3.fromRGB(110, 84, 52), 2)
new("UIGradient", { Color = ColorSequence.new(Color3.fromRGB(255, 255, 255), Color3.fromRGB(200, 195, 210)), Rotation = 90 }, win)

-- left sidebar: logo, your profile, big tab buttons
sidebar = corner(new("Frame", { Size = UDim2.new(0, SIDEBAR, 1, 0), BackgroundColor3 = Color3.fromRGB(14, 12, 18), BorderSizePixel = 0, ZIndex = 12 }, win), 16)
new("UIGradient", { Color = ColorSequence.new(Color3.fromRGB(255, 235, 200), Color3.fromRGB(160, 150, 180)), Rotation = 90 }, sidebar)
new("Frame", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.fromScale(1, 0), Size = UDim2.new(0, 1, 1, 0), BackgroundColor3 = C.line, BorderSizePixel = 0, ZIndex = 13 }, sidebar)
text(sidebar, "VAULTBREAKERS", 26, C.gold, TITLE, { Position = UDim2.fromOffset(18, 16), Size = UDim2.new(1, -36, 0, 30), AutomaticSize = Enum.AutomaticSize.None, ZIndex = 13, TextScaled = true })
local verL = text(sidebar, Items.VERSION .. "  ·  extraction dungeon crawler", 11, C.muted, BODY, { Position = UDim2.fromOffset(18, 48), Size = UDim2.new(1, -36, 0, 14), AutomaticSize = Enum.AutomaticSize.None, ZIndex = 13 })
local profile = corner(new("Frame", { Position = UDim2.fromOffset(12, 72), Size = UDim2.new(1, -24, 0, 92), BackgroundColor3 = C.card, ZIndex = 13 }, sidebar), 10)
stroke(profile, Color3.fromRGB(90, 70, 50))
local profName = text(profile, player.DisplayName, 17, C.text, BOLD, { Position = UDim2.fromOffset(12, 8), Size = UDim2.new(1, -24, 0, 20), AutomaticSize = Enum.AutomaticSize.None, TextTruncate = Enum.TextTruncate.AtEnd, ZIndex = 14 })
profLine = text(profile, "", 13, C.muted, BODY, { Position = UDim2.fromOffset(12, 30), Size = UDim2.new(1, -24, 0, 36), AutomaticSize = Enum.AutomaticSize.None, ZIndex = 14, TextYAlignment = Enum.TextYAlignment.Top })
local hdrXpBack = corner(new("Frame", { Position = UDim2.new(0, 12, 1, -16), Size = UDim2.new(1, -24, 0, 7), BackgroundColor3 = Color3.fromRGB(40, 34, 22), BorderSizePixel = 0, ZIndex = 14 }, profile), 3)
hdrXp = corner(new("Frame", { Size = UDim2.fromScale(0, 1), BackgroundColor3 = C.gold, BorderSizePixel = 0, ZIndex = 15 }, hdrXpBack), 3)
end box() end
local nav = new("ScrollingFrame", { Position = UDim2.fromOffset(12, 176), Size = UDim2.new(1, -24, 1, -232), BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 3, ScrollBarImageColor3 = C.gold, ScrollingDirection = Enum.ScrollingDirection.Y, AutomaticCanvasSize = Enum.AutomaticSize.Y, CanvasSize = UDim2.new(), ZIndex = 13 }, sidebar)
new("UIListLayout", { FillDirection = Enum.FillDirection.Vertical, Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder }, nav)
text(sidebar, "Tab  menu   ·   Shift  block   ·   C  roll\nClick  attack   ·   F G V  abilities", 11, C.muted, BODY, { AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 18, 1, -12), Size = UDim2.new(1, -36, 0, 30), AutomaticSize = Enum.AutomaticSize.None, ZIndex = 13 })

-- right side: page title + stats, then the page itself
local content = new("Frame", { Position = UDim2.fromOffset(SIDEBAR, 0), Size = UDim2.new(1, -SIDEBAR, 1, 0), BackgroundTransparency = 1, ZIndex = 12 }, win)
new("UIPadding", { PaddingTop = UDim.new(0, 16), PaddingBottom = UDim.new(0, 12), PaddingLeft = UDim.new(0, 22), PaddingRight = UDim.new(0, 16) }, content)
local header = new("Frame", { Size = UDim2.new(1, 0, 0, 46), BackgroundTransparency = 1, ZIndex = 12 }, content)
local titleL = text(header, "", 34, C.gold, TITLE, { Size = UDim2.new(0.5, 0, 1, 0), AutomaticSize = Enum.AutomaticSize.None, TextScaled = false, ZIndex = 12 })
local statsL = text(header, "", 14, C.text, BOLD, { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -124, 0, 2), Size = UDim2.new(0.5, -124, 1, -4), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Right, ZIndex = 12 })
local closeBtn = corner(new("TextButton", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.fromScale(1, 0), Size = UDim2.fromOffset(112, 42), BackgroundColor3 = C.red, TextColor3 = Color3.new(1, 1, 1), Font = BOLD, TextSize = 16, Text = "CLOSE  X", ZIndex = 13 }, header), 9)
new("Frame", { Position = UDim2.fromOffset(0, 54), Size = UDim2.new(1, 0, 0, 1), BackgroundColor3 = C.line, BorderSizePixel = 0, ZIndex = 12 }, content)
function fitWindow()
	local vp = workspace.CurrentCamera.ViewportSize
	uiScale = math.clamp(math.min(vp.X / 1280, vp.Y / 760), 0.7, 1.6)
	local m = vp.X < 900 and 6 or 24
	compact = state.inRaid == true
	sideW = compact and 0 or SIDEBAR
	if compact then
		local s2 = uiScale * 0.85
		win.AnchorPoint, win.Position = Vector2.new(1, 0.5), UDim2.new(1, -m, 0.5, 0)
		win.Size = UDim2.fromOffset(math.floor(math.min(620, (vp.X - m * 2) / s2)), math.floor(vp.Y * 0.62 / s2))
		uiScale = s2
	else
		win.AnchorPoint, win.Position = Vector2.new(0.5, 0.5), UDim2.fromScale(0.5, 0.5)
		win.Size = UDim2.fromOffset(math.floor((vp.X - m * 2) / uiScale), math.floor((vp.Y - m * 2) / uiScale))
	end
	winScale.Scale = uiScale
	sidebar.Visible = not compact
	content.Position, content.Size = UDim2.fromOffset(sideW, 0), UDim2.new(1, -sideW, 1, 0)
	overlay.BackgroundTransparency = compact and 1 or 0.12
	win.BackgroundTransparency = compact and 0.45 or 0
end
fitWindow()
local body = new("ScrollingFrame", { Position = UDim2.fromOffset(0, 64), Size = UDim2.new(1, 0, 1, -64), BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 6, ScrollBarImageColor3 = C.gold, AutomaticCanvasSize = Enum.AutomaticSize.Y, CanvasSize = UDim2.new(), ZIndex = 12 }, content)
new("UIListLayout", { Padding = UDim.new(0, 12), SortOrder = Enum.SortOrder.LayoutOrder }, body)
new("UIPadding", { PaddingRight = UDim.new(0, 10), PaddingBottom = UDim.new(0, 10) }, body)

local dungeonTimers = {}

local function clearBody()
	for _, c in ipairs(body:GetChildren()) do
		if not c:IsA("UIListLayout") and not c:IsA("UIPadding") then
			c:Destroy()
		end
	end
	for _, c in ipairs(nav:GetChildren()) do
		if not c:IsA("UIListLayout") then
			c:Destroy()
		end
	end
	dungeonTimers = {}
end

local order = 0
local function o()
	order += 1
	return order
end

local function section(title)
	return text(body, title, 20, C.gold, TITLE, { LayoutOrder = o() })
end

local function grid(cellH, minW)
	local f = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = o() }, body)
	local g = new("UIGridLayout", { CellPadding = UDim2.fromOffset(8, 8), CellSize = UDim2.new(0.5, -4, 0, cellH), SortOrder = Enum.SortOrder.LayoutOrder }, f)
	local function fit()
		local w = win.Size.X.Offset - sideW - 60
		local cols = math.max(1, math.floor(w / (minW or 250)))
		g.CellSize = UDim2.new(1 / cols, -8 * (cols - 1) / cols, 0, cellH)
	end
	fit()
	return f
end

local function card(parent, accent)
	local f = corner(new("Frame", { BackgroundColor3 = C.card, BackgroundTransparency = compact and 0.35 or 0, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y }, parent), 10)
	stroke(f, C.line)
	if accent then
		corner(new("Frame", { Size = UDim2.new(0, 5, 1, 0), BackgroundColor3 = accent, BorderSizePixel = 0 }, f), 3)
	end
	local inner = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y }, f)
	new("UIPadding", { PaddingTop = UDim.new(0, 9), PaddingBottom = UDim.new(0, 9), PaddingLeft = UDim.new(0, 14), PaddingRight = UDim.new(0, 10) }, inner)
	new("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder }, inner)
	return f, inner
end

local shimmer = {} -- strokes of Masterwork/Mythic tiles that pulse
local function itemTile(parent, it, buttons, note)
	local color = Items.RarityColor[it.r] or C.text
	local f = corner(new("Frame", { BackgroundColor3 = C.card, BackgroundTransparency = compact and 0.3 or 0 }, parent), 9)
	local st = new("UIStroke", { Color = color:Lerp(C.card, 0.45), Thickness = it.r >= 4 and 2 or 1.5, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }, f)
	if it.r >= 4 then
		table.insert(shimmer, { stroke = st, color = color })
	end
	f.MouseEnter:Connect(function()
		st.Color = color
		st.Thickness = 2.5
	end)
	f.MouseLeave:Connect(function()
		st.Color = color:Lerp(C.card, 0.45)
		st.Thickness = it.r >= 4 and 2 or 1.5
	end)
	new("UIGradient", { Color = ColorSequence.new(color:Lerp(C.card, 0.82), C.card), Rotation = 0 }, f)
	local inner = new("Frame", { BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1) }, f)
	pad(inner, 8)
	text(inner, "<b>" .. it.n .. "</b>" .. (note and (' <font color="' .. hex(C.gold) .. '">' .. note .. "</font>") or ""), 14, color, BODY, { Size = UDim2.new(1, 0, 0, 18), AutomaticSize = Enum.AutomaticSize.None, TextTruncate = Enum.TextTruncate.AtEnd })
	text(inner, Items.describe(it) .. '  <font color="' .. hex(C.gold) .. '">' .. it.v .. "g</font>", 11, C.muted, BODY, { Position = UDim2.fromOffset(0, 19), Size = UDim2.new(1, 0, 0, 40), AutomaticSize = Enum.AutomaticSize.None, TextYAlignment = Enum.TextYAlignment.Top })
	local r = new("Frame", { AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), Size = UDim2.new(1, 0, 0, 30), BackgroundTransparency = 1 }, inner)
	new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, Padding = UDim.new(0, 5) }, r)
	for _, b in ipairs(buttons or {}) do
		local bb = btn(r, b[1], b[3] or nil, b[2], b[4])
		bb.Size = UDim2.fromOffset(0, 28)
		bb.TextSize = 13
	end
	return f
end

local function setNav(tabs, current, onPick)
	for _, t in ipairs(tabs) do
		local on = t[1] == current
		local b = btn(nav, t[2], on and "primary" or nil, function()
			onPick(t[1])
		end)
		b.AutomaticSize = Enum.AutomaticSize.None
		b.Size = UDim2.new(1, 0, 0, 46)
		b.TextXAlignment = Enum.TextXAlignment.Left
		b.TextSize = 16
		b.Text = "   " .. t[2]
	end
end

local render
local updateCarry, updateParty

local function fmtTime(sec)
	sec = math.max(0, math.floor(sec))
	return string.format("%d:%02d", sec // 60, sec % 60)
end

local function equipButtons(it, inBag)
	local b = {}
	if it.k ~= "l" and not isEq(it.id) then
		table.insert(b, { "Equip", function() send("equip", it.id) end, "primary", Items.canEquip(it, state.cls) })
	end
	if inBag then
		if not isEq(it.id) then
			table.insert(b, { "Drop", function() send("drop", it.id) end })
		end
	elseif not isEq(it.id) then
		table.insert(b, { "Sell " .. it.v .. "g", function() send("sell", it.id) end })
	end
	return b
end

local function renderEquipment(canUnequip)
	section(state.cls .. "  ·  Level " .. state.level .. "  ·  Health " .. state.hp .. "  ·  Damage " .. state.dm .. "  ·  Defense " .. state.def .. "  ·  Speed " .. math.floor(state.sp or 16))
	text(body, "Crit " .. string.format("%.1f", state.crit or 10) .. "%  ·  Cooldowns -" .. string.format("%.0f", state.cdr or 0) .. "%  ·  Lifesteal " .. (state.ls or 0) .. "%  ·  Gear score " .. state.gs .. "  ·  Raid bracket: " .. Items.Brackets[state.bracket or 1].name, 13, C.muted, BODY, { LayoutOrder = o() })
	local g = grid(112, 230)
	for i, sl in ipairs(Items.Slots) do
		local it = findItem(state.eq[sl] or 0)
		local name = Items.SlotName[sl]
		if it then
			itemTile(g, it, canUnequip and { { "Unequip", function() send("unequip", sl) end } } or {}, name).LayoutOrder = i
		else
			local f = corner(new("Frame", { BackgroundColor3 = C.card, LayoutOrder = i }, g), 9)
			stroke(f, C.line)
			text(f, name .. "\n<font color=\"" .. hex(C.muted) .. "\">empty</font>", 14, C.muted, BODY, { Size = UDim2.fromScale(1, 1), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Center })
		end
	end
end

local function renderPlay()
	-- welcome banner with one-click ways to jump in
	do
		local f = corner(new("Frame", { BackgroundColor3 = Color3.fromRGB(60, 40, 20), Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = o() }, body), 14)
		new("UIGradient", { Color = ColorSequence.new({ ColorSequenceKeypoint.new(0, Color3.fromRGB(120, 78, 30)), ColorSequenceKeypoint.new(0.55, Color3.fromRGB(58, 34, 70)), ColorSequenceKeypoint.new(1, Color3.fromRGB(20, 40, 80)) }), Rotation = 15 }, f)
		stroke(f, C.gold, 2)
		local inner = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y }, f)
		new("UIPadding", { PaddingTop = UDim.new(0, 18), PaddingBottom = UDim.new(0, 18), PaddingLeft = UDim.new(0, 22), PaddingRight = UDim.new(0, 22) }, inner)
		new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder }, inner)
		text(inner, "Welcome back, " .. player.DisplayName .. "!", 32, Color3.fromRGB(255, 225, 150), TITLE, { LayoutOrder = 1 })
		text(inner, "Loot the vaults, beat the bosses and get out alive. Jump straight in, or pick a mode below.", 15, C.text, BODY, { LayoutOrder = 2 })
		local r = row(inner, 10, 3)
		local can = not state.party or state.party.isLeader
		local b1 = btn(r, "▶  CONTINUE CAMPAIGN  ·  Floor " .. (state.storyFloor or 1), "primary", function() send("story", state.storyFloor or 1) end, can)
		local quick
		for _, d in ipairs(Items.Dungeons) do
			if state.level >= (d.minLevel or 1) and state.gold >= d.fee then
				quick = d
			end
		end
		local b2 = quick and btn(r, "⚔  QUICK RAID  ·  " .. quick.name, nil, function() send("enter", quick.id) end, can)
		local b3 = btn(r, "🏟  SURVIVAL WAVES", nil, function() send("trial", "waves") end, can)
		for _, b in pairs({ b1, b2 or b1, b3 }) do
			b.Size = UDim2.fromOffset(0, 50)
			b.TextSize = 17
		end
		if state.party and not state.party.isLeader then
			text(inner, "You're in " .. state.party.leader .. "'s party: your leader picks where you go.", 13, C.muted, BODY, { LayoutOrder = 4 })
		end
	end
	-- story mode
	section("Story: The Descent")
	do
		local f, inner = card(body, Color3.fromRGB(190, 110, 255))
		f.LayoutOrder = o()
		text(inner, "One long run, alone or with your party", 20, Color3.fromRGB(210, 160, 255), TITLE)
		text(inner, "No PvP, no timer. Each floor is a bit harder. Beat the boss, then take the RED portal deeper. Every 3rd floor is a Sanctuary with a campfire, a merchant and a BLUE portal: the only place to extract. Fallen teammates rejoin on the next floor. You keep your equipped gear if you fall.", 13, C.muted)
		local r = row(inner, 6)
		local can = not state.party or state.party.isLeader
		btn(r, "NEW RUN  (Floor 1)", "primary", function() send("story", 1) end, can)
		btn(r, state.allowHunters and "Hunters can invade: ON" or "Hunters can invade: OFF", nil, function() send("allowhunters") end)
		if state.storyFloor > 1 then
			btn(r, "FROM CHECKPOINT  (Floor " .. state.storyFloor .. ")", "primary", function() send("story", state.storyFloor) end, can)
		end
	end
	section("Trials: arena loot runs")
	do
		local f, inner = card(body, Color3.fromRGB(255, 170, 60))
		f.LayoutOrder = o()
		text(inner, "Test yourself in the Arena", 20, Color3.fromRGB(255, 190, 90), TITLE)
		text(inner, "Better loot the deeper you go: every wave raises the item level. Bosses can drop UNIQUE items. If you fall here you lose what you carry, so escape through the portal when the chest window opens.", 13, C.muted)
		local can = not state.party or state.party.isLeader
		for _, id in ipairs({ "waves", "bossrush" }) do
			local t = Items.Trials[id]
			local r = row(inner, 8)
			btn(r, string.upper(t.name), "primary", function() send("trial", id) end, can)
			text(r, t.info, 12, C.text, BODY, { Size = UDim2.new(1, -200, 0, 0) })
		end
	end
	section("Hunt: invade someone's campaign")
	do
		local f, inner = card(body, Color3.fromRGB(255, 60, 60))
		f.LayoutOrder = o()
		text(inner, "Become a Hunter", 20, Color3.fromRGB(255, 110, 100), TITLE)
		text(inner, "Break into another player's campaign run and hunt them down. Monsters ignore you, but the players can fight back and kill you. You only get in when a floor is mostly cleared, and never more hunters than players. Rewards: gold, XP and materials for each kill.", 13, C.muted)
		if state.huntQueue then
			text(inner, "Searching for a run to invade as a " .. state.huntQueue .. "...", 14, C.gold, BOLD)
			btn(row(inner, 6), "Cancel search", "danger", function() send("cancelhunt") end)
		else
			for _, hname in ipairs(Items.HunterOrder) do
				local hd = Items.Hunters[hname]
				local names = {}
				for _, id in ipairs(hd.abilities) do
					table.insert(names, Items.Abilities[id].name)
				end
				local r = row(inner, 8)
				btn(r, "HUNT as " .. hname, "primary", function() send("hunt", hname) end, not state.party)
				text(r, hd.info .. "  Abilities: " .. table.concat(names, ", "), 12, C.text, BODY, { Size = UDim2.new(1, -200, 0, 0) })
			end
		end
	end
	section("Raids: loot and extract")
	if state.party then
		text(body, state.party.isLeader and "You lead a party of " .. #state.party.members .. ". Everyone enters together." or ("In " .. state.party.leader .. "'s party. Your leader picks the dungeon."), 13, C.muted, BODY, { LayoutOrder = o() })
	end
	for _, d in ipairs(Items.Dungeons) do
		local f, inner = card(body, d.portal)
		f.LayoutOrder = o()
		local locked = state.level < (d.minLevel or 1)
		text(inner, d.name .. (locked and ('  <font size="14" color="' .. hex(C.red) .. '">🔒 Level ' .. d.minLevel .. "</font>") or ""), 22, d.portal, TITLE)
		text(inner, d.info, 13, C.muted)
		local tl = text(inner, "", 13, C.text, BOLD)
		dungeonTimers[d.id] = tl
		local r = row(inner, 6)
		local canGo = (not state.party or state.party.isLeader) and state.gold >= d.fee and not locked
		btn(r, d.fee > 0 and ("ENTER  (" .. d.fee .. "g)") or "ENTER", "primary", function()
			send("enter", d.id)
		end, canGo)
	end
	text(body, "Raids: BLUE portals let you escape with your loot (more open as time runs out). RED portals take you deeper to the Depths: harder monsters, better loot. Gear you bring is lost if you die; your gold and stash are safe.", 12, C.muted, BODY, { LayoutOrder = o() })
end

local function renderGear()
	renderEquipment(true)
	section("Stash  " .. #state.stash .. "/" .. Items.STASH_MAX)
	local list = {}
	for _, it in ipairs(state.stash) do
		if not isEq(it.id) then
			table.insert(list, it)
		end
	end
	table.sort(list, function(a, b)
		if a.r ~= b.r then
			return a.r > b.r
		end
		return a.v > b.v
	end)
	if #list == 0 then
		text(body, "Your stash is empty. Extract with loot to fill it.", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	local g2 = grid(112, 230)
	for i, it in ipairs(list) do
		itemTile(g2, it, equipButtons(it, false)).LayoutOrder = i
	end
end

local function renderShop()
	section("Merchant")
	local total = 0
	for _, it in ipairs(state.stash) do
		if it.k == "l" then
			total += it.v
		end
	end
	local g = grid(104, 230)
	local offers = {
		{ "Sell all treasures", "Turn every treasure in your stash into gold.", total .. "g", "Sell all", function() send("sellall") end, total > 0 },
		{ "Health potion", "Heals 50%. Press Q in a dungeon. Max 9. You have " .. state.pot .. ".", Items.POTION_PRICE .. "g", "Buy", function() send("buypot") end, state.gold >= Items.POTION_PRICE and state.pot < 9 },
		{ "Mystery gear crate", "A random weapon, helmet, armor, boots or amulet.", Items.CRATE_PRICE .. "g", "Buy", function() send("crate") end, state.gold >= Items.CRATE_PRICE },
	}
	for i, of in ipairs(offers) do
		local f = corner(new("Frame", { BackgroundColor3 = C.card, LayoutOrder = i }, g), 9)
		stroke(f, C.line)
		pad(f, 9)
		text(f, "<b>" .. of[1] .. "</b>  " .. '<font color="' .. hex(C.gold) .. '">' .. of[3] .. "</font>", 15, C.text)
		text(f, of[2], 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 20) })
		local b = btn(f, of[4], "primary", of[5], of[6])
		b.AnchorPoint = Vector2.new(0, 1)
		b.Position = UDim2.fromScale(0, 1)
	end
	section("Sell items")
	local g2 = grid(112, 230)
	local n = 0
	for _, it in ipairs(state.stash) do
		if not isEq(it.id) then
			n += 1
			itemTile(g2, it, { { "Sell " .. it.v .. "g", function() send("sell", it.id) end } }).LayoutOrder = n
		end
	end
end

local renderClass, renderForge
do local box = function() -- its own box: one Roblox script may hold only 200 values at the top
local function colored(txt, ok)
	return '<font color="' .. hex(ok and C.green or C.red) .. '">' .. txt .. "</font>"
end

local function costText(gold, mats)
	local parts = { colored(gold .. "g", state.gold >= gold) }
	for _, k in ipairs(Items.MatOrder) do
		local n = mats[k]
		if n and n > 0 then
			local have = (state.mats or {})[k] or 0
			table.insert(parts, colored(n .. " " .. Items.Mats[k].name .. " (" .. have .. ")", have >= n))
		end
	end
	return table.concat(parts, "  ·  ")
end

local function canAfford(gold, mats)
	if state.gold < gold then
		return false
	end
	for k, n in pairs(mats) do
		if ((state.mats or {})[k] or 0) < n then
			return false
		end
	end
	return true
end

renderClass = function()
	section("Choose your class")
	local g = grid(150, 240)
	for i, name in ipairs(Items.ClassOrder) do
		local c = Items.Classes[name]
		local on = state.cls == name
		local f = corner(new("Frame", { BackgroundColor3 = on and C.card2 or C.card, LayoutOrder = i }, g), 10)
		stroke(f, on and C.gold or C.line, on and 2 or 1)
		pad(f, 10)
		text(f, name, 22, on and C.gold or C.text, TITLE)
		text(f, c.info, 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 26) })
		text(f, "Health " .. c.hp .. "  ·  Damage " .. c.dm .. "  ·  Speed " .. c.sp .. (c.melee and "  ·  melee" or "  ·  ranged"), 12, C.text, BODY, { Position = UDim2.fromOffset(0, 56) })
		text(f, "Weapons: " .. table.concat(Items.ClassWeapons[name], ", "), 12, C.text, BODY, { Position = UDim2.fromOffset(0, 74) })
		local b = btn(f, on and "Selected" or "Choose", on and nil or "primary", function() send("class", name) end, not on)
		b.AnchorPoint = Vector2.new(0, 1)
		b.Position = UDim2.fromScale(0, 1)
	end
	text(body, "Weapons only fit their own class. Plate armor fits Fighter, Cleric and Barbarian only.", 12, C.muted, BODY, { LayoutOrder = o() })

	-- the hex spellbook: abilities and boosts are learned on a honeycomb, working outwards from the middle
	local hx = state.hex or {}
	local own, va = hx.own or {}, hx.va or {}
	local hv = Items.HexView
	local board = Items.Boards[state.cls] or {}
	local byId = Items.Hex[state.cls] or {}
	if not (hv.sel and byId[hv.sel]) then
		hv.sel = board[1] and board[1].id
	end
	local pts = state.points or 0
	local TEAL = Color3.fromRGB(94, 214, 196)
	-- which tree is open: the class Spellbook (learned with points), or one of the tomes (bought or found, learned with gold)
	local tomes = state.tomes or {}
	if hv.tree ~= "class" and not Items.Tomes[hv.tree] then
		hv.tree = "class"
	end
	section("Skill trees")
	text(body, "The Spellbook is your class tree. Tomes are extra trees of passives, perks and armour skills: buy one here, or find one on a boss or in a chest.", 12, C.muted, BODY, { LayoutOrder = o() })
	local treeRow = row(body, 6, o())
	btn(treeRow, "✨ Spellbook", hv.tree == "class" and "primary" or nil, function()
		hv.tree = "class"
		render()
	end, true)
	for _, tid in ipairs(Items.TomeOrder) do
		local T = Items.Tomes[tid]
		btn(treeRow, (tomes[tid] and "" or "🔒 ") .. T.ic .. " " .. T.name, hv.tree == tid and "primary" or nil, function()
			hv.tree = tid
			render()
		end, true)
	end
	local tome = Items.Tomes[hv.tree]
	local R = math.clamp(math.floor((win.Size.X.Offset - sideW - 50) / (0.866 * 14)), 14, 26) -- as big as the window allows
	local hw = R * 0.866
	local W, H = math.ceil(hw * 14) + 8, R * 11 + 8
	local cx0, cy0 = W / 2, H / 2
	local boardF
	local function makeBoard()
		local holder = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, tome and R * 8 + 8 or H), LayoutOrder = o() }, body)
		boardF = new("Frame", { BackgroundTransparency = 1, AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(W, H) }, holder)
	end
	-- a hexagon built from flat strips (rotated frames would spill out of the scrolling page)
	local function hexShape(cx, cy, r, color, z)
		local w0 = r * 0.866
		local function strip(y0, y1, w)
			local top = math.floor(cy + y0 + 0.5)
			new("Frame", { BackgroundColor3 = color, BorderSizePixel = 0, ZIndex = z, Position = UDim2.fromOffset(math.floor(cx - w + 0.5), top), Size = UDim2.fromOffset(math.max(1, math.floor(w * 2 + 0.5)), math.max(1, math.floor(cy + y1 + 0.5) - top)) }, boardF)
		end
		strip(-r / 2, r / 2, w0)
		local n = math.max(3, math.floor(r / 4))
		local h = r / 2 / n
		for i = 0, n - 1 do
			local y = r / 2 + i * h
			local w = w0 * (r - (y + h / 2)) / (r / 2)
			strip(y, y + h, w)
			strip(-y - h, -y, w)
		end
	end
	local function cell(cx, cy, fill, edge, thick, label, faded, badge, onTap)
		hexShape(cx, cy, R - 2.5, edge, 1) -- a small gap between neighbours keeps every outline whole
		hexShape(cx, cy, R - 2.5 - thick, fill, 2)
		new("TextLabel", { BackgroundTransparency = 1, ZIndex = 3, Text = label, TextSize = math.floor(R * 0.78), Font = BOLD, TextColor3 = C.text, TextTransparency = faded and 0.65 or 0,
			Position = UDim2.fromOffset(math.floor(cx - hw), math.floor(cy - R / 2)), Size = UDim2.fromOffset(math.floor(hw * 2), R) }, boardF)
		if badge then
			corner(new("TextLabel", { ZIndex = 4, Text = badge, TextSize = 11, Font = BOLD, TextColor3 = Color3.fromRGB(20, 16, 10), BackgroundColor3 = C.gold, BorderSizePixel = 0,
				Position = UDim2.fromOffset(math.floor(cx + hw * 0.25), math.floor(cy - R * 0.92)), Size = UDim2.fromOffset(16, 16) }, boardF), 8)
		end
		if onTap then
			new("TextButton", { BackgroundTransparency = 1, Text = "", ZIndex = 5, Position = UDim2.fromOffset(math.floor(cx - hw), math.floor(cy - R * 0.75)), Size = UDim2.fromOffset(math.floor(hw * 2), math.floor(R * 1.5)) }, boardF).Activated:Connect(onTap)
		end
	end
	if tome then
		-- a tome: 6 boosts of 3 ranks, bought with gold
		local book = tomes[tome.id]
		local tOwn = type(book) == "table" and book.own or {}
		section(tome.ic .. " " .. tome.name .. '  <font size="14" color="' .. hex(C.muted) .. '">' .. tome.group .. "  ·  you have " .. state.gold .. " gold</font>")
		text(body, tome.info .. " Six boosts with three ranks each: rank 1 on the inner ring, ranks 2 and 3 around it. Hexes cost gold (" .. Items.TOME_HEX_GOLD[1] .. " inner, " .. Items.TOME_HEX_GOLD[2] .. " outer) and are learned next to one you already have."
			.. (tome.armor and (" It only works while you wear " .. tome.armor .. " body armour" .. (state.bodyArmor == tome.armor and " (you do right now)." or " (you don't right now).")) or ""), 12, C.muted, BODY, { LayoutOrder = o() })
		if not book then
			local lf, linner = card(body, C.gold)
			lf.LayoutOrder = o()
			text(linner, "You don't have this tome yet", 17, C.text, TITLE)
			text(linner, "Find it in the vault (bosses often drop a tome, chests sometimes hold one) or buy it here. A tome is yours for good.", 13, C.muted)
			btn(row(linner, 6), "Buy for " .. Items.TOME_PRICE .. " gold", "primary", function()
				send("tomebuy", tome.id)
			end, state.gold >= Items.TOME_PRICE)
		end
		makeBoard()
		cell(cx0, cy0, Color3.fromRGB(20, 62, 58), TEAL, 3, tome.ic, book == nil, nil, nil)
		if not (hv.tsel and tome.byId[hv.tsel]) then
			hv.tsel = tome.nodes[1].id
		end
		for _, node in ipairs(tome.nodes) do
			local has = tOwn[node.id] == true
			local can = book ~= nil and not has and Items.tomeCanLearn(tome.id, tOwn, state.gold, node.id)
			local fill = has and Color3.fromRGB(26, 88, 80) or (can and C.card2 or C.panel)
			local edge = hv.tsel == node.id and Color3.new(1, 1, 1) or (has and TEAL or (can and TEAL:Lerp(C.card2, 0.35) or C.line))
			local id = node.id
			cell(cx0 + hw * 2 * (node.q + node.r / 2), cy0 + R * 1.5 * node.r, fill, edge, hv.tsel == id and 4 or 2, node.ic, not has and not can, tostring(node.rank), function()
				hv.tsel = id
				render()
			end)
		end
		local node = tome.byId[hv.tsel]
		local has = tOwn[node.id] == true
		local okLearn, why = false, "Get the tome first"
		if book then
			okLearn, why = Items.tomeCanLearn(tome.id, tOwn, state.gold, node.id)
		end
		local f, inner = card(body, TEAL)
		f.LayoutOrder = o()
		text(inner, node.ic .. "  " .. node.info .. '  <font size="13" color="' .. hex(C.muted) .. '">Rank ' .. node.rank .. "  ·  " .. node.cost .. " gold</font>", 18, C.text, TITLE)
		btn(row(inner, 6), has and "Learned" or (okLearn and ("Learn for " .. node.cost .. " gold") or tostring(why)), (okLearn and not has) and "primary" or nil, function()
			send("tomelearn", { t = tome.id, n = node.id })
		end, okLearn == true and not has)
	else
		section("Hex Spellbook: " .. state.cls .. '  <font size="14" color="' .. hex(pts > 0 and C.green or C.muted) .. '">' .. pts .. (pts == 1 and " point" or " points") .. " to spend</font>")
		text(body, 'You get 1 point per level. Start from the middle and work outwards: a hex can only be learned next to one you already have. <font color="' .. hex(C.gold) .. '">Gold</font> hexes are abilities, <font color="' .. hex(TEAL) .. '">teal</font> ones are boosts. Ring 1 costs 1 point, ring 2 costs 2 (level ' .. Items.RING_LEVEL[2] .. "), ring 3 costs 3 (level " .. Items.RING_LEVEL[3] .. "). You can't afford everything, so choose. Tap a hex to see it.", 12, C.muted, BODY, { LayoutOrder = o() })
		makeBoard()
		cell(cx0, cy0, Color3.fromRGB(60, 46, 16), C.gold, 3, string.sub(state.cls, 1, 2), false, nil, nil)
		local load = state.loadout or {}
		for _, node in ipairs(board) do
			local has = own[node.id] == true
			local can = not has and Items.canLearn(state.cls, own, state.level, node.id)
			local accent = node.a and C.gold or TEAL
			local fill = has and (node.a and Color3.fromRGB(122, 86, 24) or Color3.fromRGB(26, 88, 80)) or (can and C.card2 or C.panel)
			local edge = hv.sel == node.id and Color3.new(1, 1, 1) or (has and accent or (can and accent:Lerp(C.card2, 0.35) or (node.a and Color3.fromRGB(84, 66, 30) or C.line)))
			local badge
			for i = 1, 3 do
				if has and load[i] == node.id then
					badge = KEYS[i]
				end
			end
			local id = node.id
			cell(cx0 + hw * 2 * (node.q + node.r / 2), cy0 + R * 1.5 * node.r, fill, edge, hv.sel == id and 4 or (node.a and 3 or 2),
				node.a and (Items.Icon[id] or "?") or Items.Passives[id].ic, not has and not can, badge, function()
					hv.sel = id
					render()
				end)
		end
		-- the hex you tapped
		local node = byId[hv.sel or ""]
		if node then
			local ab, ps = Items.Abilities[node.id], Items.Passives[node.id]
			local has = own[node.id] == true
			local okLearn, why = Items.canLearn(state.cls, own, state.level, node.id)
			local cost = node.ring .. (node.ring == 1 and " point" or " points")
			local f, inner = card(body, node.a and C.gold or TEAL)
			f.LayoutOrder = o()
			text(inner, (ab and (Items.Icon[node.id] or "") or ps.ic) .. "  " .. (ab and ab.name or ps.name) .. '  <font size="13" color="' .. hex(C.muted) .. '">' .. (ab and ("Ability  ·  cooldown " .. ab.cd .. "s") or "Boost") .. "  ·  " .. cost .. "</font>", 19, C.text, TITLE)
			text(inner, ab and ab.info or (ps.info .. "."), 13, C.muted)
			if ab then
				-- every ability comes in three versions
				local cur = Items.Variants[va[node.id] or ""] and va[node.id] or "s"
				local vr = row(inner, 6)
				for _, v in ipairs(Items.VariantOrder) do
					local V = Items.Variants[v]
					btn(vr, V.ic .. " " .. V.name, cur == v and "primary" or nil, function()
						send("hexvar", { id = node.id, v = v })
					end, true)
				end
				text(inner, "<b>" .. Items.Variants[cur].info .. ".</b> " .. Items.variantText(ab, cur), 13, C.text)
			end
			local r = row(inner, 6)
			if has then
				if ab then
					for i = 1, 3 do
						local inSlot = load[i] == node.id
						btn(r, inSlot and ("In slot " .. KEYS[i]) or (state.level < Items.SLOT_LEVELS[i] and ("Slot " .. KEYS[i] .. " at Lv " .. Items.SLOT_LEVELS[i]) or ("Put in " .. KEYS[i])), inSlot and nil or "primary", function()
							send("setability", { slot = i, id = node.id })
						end, not inSlot and state.level >= Items.SLOT_LEVELS[i])
					end
				end
				local canF = Items.canForget(state.cls, own, node.id)
				btn(r, canF and ("Forget (get " .. cost .. " back)") or "Other hexes hang off this one", "danger", function()
					send("hexforget", node.id)
				end, canF)
			else
				btn(r, okLearn and ("Learn for " .. cost) or tostring(why), okLearn and "primary" or nil, function()
					send("hexlearn", node.id)
				end, okLearn == true)
			end
		end
		-- the three ability slots
		local lr = row(body, 8, o())
		for i = 1, 3 do
			local ab = Items.Abilities[load[i] or ""]
			local locked = state.level < Items.SLOT_LEVELS[i]
			local c = corner(new("TextLabel", { Size = UDim2.fromOffset(170, 32), BackgroundColor3 = C.card2, TextColor3 = locked and C.muted or C.gold, Font = BOLD, TextSize = 13,
				Text = "[" .. KEYS[i] .. "] " .. (locked and ("locked until Lv " .. Items.SLOT_LEVELS[i]) or (ab and ab.name or "empty")) }, lr), 7)
			stroke(c, C.line)
		end
		btn(lr, "Reset this board", "danger", function()
			send("hexreset")
		end, true)

	end

	local known, got = state.combos or {}, 0
	for _, id in ipairs(Items.ComboOrder) do
		if known[id] then
			got += 1
		end
	end
	section("Combos  " .. got .. "/" .. #Items.ComboOrder .. " learned")
	local cf, ci = card(body, C.gold)
	cf.LayoutOrder = o()
	for _, id in ipairs(Items.ComboOrder) do
		local c = Items.Combos[id]
		text(ci, (known[id] and "✔ " or "▫ ") .. c.ic .. "  <b>" .. c.name .. ".</b> " .. c.info, 13, known[id] and C.text or C.muted)
	end
	text(ci, "Pull one off in a run to learn it (+" .. Items.COMBO_XP .. " XP the first time). Deeper in, monsters burn, poison, slow and stagger you too. A potion or any heal washes burn and poison off.", 12, C.muted)
end

local forgeSel = { kind = "a", at = "Leather", wt = nil }
renderForge = function()
	section("Blacksmith")
	text(body, "Craft new gear, upgrade it up to +10, raise its rarity and reroll its bonus stats. The best gear takes many runs: rare materials come from bosses, the Depths, higher brackets and deep campaign floors.", 12, C.muted, BODY, { LayoutOrder = o() })
	section("Your materials")
	local mr = row(body, 6, o())
	for _, k in ipairs(Items.MatOrder) do
		local m = Items.Mats[k]
		local c = corner(new("TextLabel", { Size = UDim2.fromOffset(0, 28), AutomaticSize = Enum.AutomaticSize.X, BackgroundColor3 = C.card, TextColor3 = m.color, Font = BOLD, TextSize = 13, Text = "  " .. m.name .. ": " .. ((state.mats or {})[k] or 0) .. "  " }, mr), 6)
		stroke(c, C.line)
	end

	section("Forge new gear")
	local wlist = Items.ClassWeapons[state.cls]
	if not table.find(wlist, forgeSel.wt) then
		forgeSel.wt = wlist[1]
	end
	local r1 = row(body, 6, o())
	text(r1, "Weapon:", 13, C.muted, BODY, { Size = UDim2.fromOffset(70, 0) })
	for _, w in ipairs(wlist) do
		btn(r1, w, forgeSel.wt == w and "primary" or nil, function() forgeSel.wt = w; render() end)
	end
	local r2 = row(body, 6, o())
	text(r2, "Slot:", 13, C.muted, BODY, { Size = UDim2.fromOffset(70, 0) })
	for _, sl in ipairs({ "h", "a", "b", "t", "r", "w" }) do
		btn(r2, Items.SlotName[sl], forgeSel.kind == sl and "primary" or nil, function() forgeSel.kind = sl; render() end)
	end
	local r3 = row(body, 6, o())
	text(r3, "Armor type:", 13, C.muted, BODY, { Size = UDim2.fromOffset(90, 0) })
	for _, at in ipairs(Items.ArmorOrder) do
		local a = Items.ArmorTypes[at]
		local allowed = not a.classes or a.classes[state.cls]
		btn(r3, at .. (allowed and "" or " (can't wear)"), forgeSel.at == at and "primary" or nil, function() forgeSel.at = at; render() end)
	end
	text(body, "Cloth: " .. Items.ArmorTypes.Cloth.info .. ".  Leather: " .. Items.ArmorTypes.Leather.info .. ".  Plate: " .. Items.ArmorTypes.Plate.info .. ".", 12, C.muted, BODY, { LayoutOrder = o() })
	for _, rc in ipairs(Items.Recipes) do
		local valid = rc.kind == "w" or rc.kind == "r" or rc.kind == "t" or rc.kind == "any" or (rc.kind == "armor" and (forgeSel.kind == "h" or forgeSel.kind == "a" or forgeSel.kind == "b"))
		local f, inner = card(body, Items.RarityColor[rc.maxR or 3])
		f.LayoutOrder = o()
		local what = rc.kind == "w" and forgeSel.wt or (rc.kind == "r" and "Ring" or (rc.kind == "t" and "Amulet" or Items.SlotName[forgeSel.kind]))
		text(inner, rc.name .. '  <font size="13" color="' .. hex(C.muted) .. '">makes: ' .. what .. ((rc.kind == "armor" or rc.kind == "any") and (forgeSel.kind == "h" or forgeSel.kind == "a") and (" (" .. forgeSel.at .. ")") or "") .. "</font>", 18, C.text, TITLE)
		text(inner, rc.info, 12, C.muted)
		text(inner, costText(rc.gold, rc.mats), 12, C.text)
		btn(row(inner, 6), valid and "FORGE" or "Pick Helmet, Armor or Boots", "primary", function()
			send("craft", { recipe = rc.id, kind = forgeSel.kind, wt = forgeSel.wt, at = forgeSel.at })
		end, valid and canAfford(rc.gold, rc.mats))
	end

	section("Improve your gear")
	text(body, "Upgrade: +8% power per level, up to +10.  Ascend: raise rarity one step and reroll bonus stats.  Reforge: reroll bonus stats (Fine or better).  Salvage: break an item into materials.", 12, C.muted, BODY, { LayoutOrder = o() })
	local list = {}
	for _, it in ipairs(state.stash) do
		if it.k ~= "l" then
			table.insert(list, it)
		end
	end
	table.sort(list, function(a, b)
		return Items.gearScore(a) > Items.gearScore(b)
	end)
	if #list == 0 then
		text(body, "No gear in your stash yet.", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	for _, it in ipairs(list) do
		local f, inner = card(body, Items.RarityColor[it.r])
		f.LayoutOrder = o()
		text(inner, "<b>" .. it.n .. "</b>" .. (isEq(it.id) and ('  <font color="' .. hex(C.gold) .. '">equipped</font>') or ""), 15, Items.RarityColor[it.r])
		text(inner, Items.describe(it), 12, C.muted)
		if (it.up or 0) < Items.MAX_UPGRADE then
			local g, m = Items.upgradeCost(it)
			local r = row(inner, 6)
			btn(r, "Upgrade to +" .. ((it.up or 0) + 1), "primary", function() send("upgrade", it.id) end, canAfford(g, m))
			text(r, costText(g, m), 11, C.text, BODY, { Size = UDim2.new(1, -170, 0, 0) })
		end
		if it.r < 5 then
			local g, m = Items.ascendCost(it)
			local r = row(inner, 6)
			btn(r, "Ascend to " .. Items.RarityName[it.r + 1], "primary", function() send("ascend", it.id) end, canAfford(g, m))
			text(r, costText(g, m), 11, C.text, BODY, { Size = UDim2.new(1, -190, 0, 0) })
		end
		local r = row(inner, 6)
		if it.r >= 3 and not it.u then
			local g, m = Items.reforgeCost(it)
			btn(r, "Reforge", nil, function() send("reforge", it.id) end, canAfford(g, m))
		end
		local y = Items.salvageYield(it)
		local parts = {}
		for _, k in ipairs(Items.MatOrder) do
			if y[k] then
				table.insert(parts, y[k] .. " " .. Items.Mats[k].name)
			end
		end
		btn(r, "Salvage", "danger", function() send("salvage", it.id) end, not isEq(it.id))
		text(r, "Salvage gives: " .. table.concat(parts, ", "), 11, C.muted, BODY, { Size = UDim2.new(1, -200, 0, 0) })
	end
end
end box() end

local function renderParty()
	section("Your party")
	if state.party then
		for _, m in ipairs(state.party.members) do
			text(body, (m == state.party.leader and "👑 " or "• ") .. m, 15, C.text, BODY, { LayoutOrder = o() })
		end
		local r = row(body, 6, o())
		btn(r, "Leave party", "danger", function() send("leaveparty") end)
		if state.party.isLeader then
			btn(r, state.party.open and "Open to anyone: ON" or "Open to anyone: OFF", nil, function() send("partyopen") end)
		end
		text(body, "Party members enter story floors and raids together and can't hurt each other. Up to " .. Items.PARTY_MAX .. " players.", 12, C.muted, BODY, { LayoutOrder = o() })
	else
		text(body, "You're solo. Make a party others can join, join an open party, or invite someone.", 13, C.muted, BODY, { LayoutOrder = o() })
		btn(row(body, 6, o()), "Create party", "primary", function() send("createparty") end)
	end
	section("Open parties")
	if #state.openParties == 0 then
		text(body, "No open parties right now.", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	for _, op in ipairs(state.openParties) do
		local r = row(body, 8, o())
		text(r, op.leader .. "'s party  (" .. op.size .. "/" .. Items.PARTY_MAX .. ")", 15, C.text, BODY, { Size = UDim2.fromOffset(230, 0) })
		btn(r, "Join", "primary", function() send("joinparty", op.id) end, not state.party)
	end
	section("Players in this server")
	if #state.others == 0 then
		text(body, "Nobody else is here yet. Share your game link with friends!", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	for _, other in ipairs(state.others) do
		local r = row(body, 8, o())
		text(r, other.name, 15, C.text, BODY, { Size = UDim2.fromOffset(200, 0) })
		btn(r, other.busy and "Busy" or "Invite", "primary", function() send("invite", other.id) end, not other.busy and (not state.party or #state.party.members < Items.PARTY_MAX))
	end
end

local previews, closeOverlay
do local box = function() -- its own box: one Roblox script may hold only 200 values at the top
local function bagValue()
	local v = 0
	for _, it in ipairs(state.bag) do
		v += it.v
	end
	return v
end

local function renderBag()
	section("Backpack  " .. #state.bag .. "/" .. Items.BAG_MAX .. "   ·   worth " .. bagValue() .. " gold")
	text(body, "Find a portal and hold E to keep this loot. Equip upgrades right here.", 12, C.muted, BODY, { LayoutOrder = o() })
	local g = grid(112, 230)
	for i, it in ipairs(state.bag) do
		itemTile(g, it, equipButtons(it, true), isEq(it.id) and "equipped" or nil).LayoutOrder = i
	end
	if #state.bag == 0 then
		text(body, "Empty. Search chests and remains!", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	renderEquipment(false)
end

local function renderLoot()
	section(state.loot.title)
	text(body, "Backpack " .. #state.bag .. "/" .. Items.BAG_MAX .. "  ·  press R to take everything", 13, C.muted, BODY, { LayoutOrder = o() })
	local r = row(body, 6, o())
	btn(r, "TAKE ALL  [R]", "primary", function() send("takeall") end)
	btn(r, "Close", nil, function() send("closeloot") end)
	local g = grid(112, 230)
	for i, it in ipairs(state.loot.items) do
		itemTile(g, it, { { "Take", function() send("take", i) end, "primary" } }).LayoutOrder = i
	end
end

local function renderRunShop()
	section("Wandering Merchant")
	text(body, "You have " .. state.gold .. " gold. Your backpack is worth " .. bagValue() .. " gold.", 13, C.muted, BODY, { LayoutOrder = o() })
	local g = grid(104, 230)
	local offers = {
		{ "Sell backpack treasures", "Turn the treasures you're carrying into gold now.", "", "Sell", "sell", true },
		{ "Health potion", "Cheaper out here. You have " .. state.pot .. ".", "25g", "Buy", "potion", state.gold >= 25 and state.pot < 9 },
		{ "Bandages", "Heal to full right away.", "20g", "Buy", "heal", state.gold >= 20 },
		{ "Gear crate", "Random gear. Better the deeper you are. Goes in your backpack.", "150g", "Buy", "crate", state.gold >= 150 and #state.bag < Items.BAG_MAX },
	}
	for i, of in ipairs(offers) do
		local f = corner(new("Frame", { BackgroundColor3 = C.card, LayoutOrder = i }, g), 9)
		stroke(f, C.line)
		pad(f, 9)
		text(f, "<b>" .. of[1] .. "</b>  " .. '<font color="' .. hex(C.gold) .. '">' .. of[3] .. "</font>", 15, C.text)
		text(f, of[2], 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 20) })
		local b = btn(f, of[4], "primary", function() send("runbuy", of[5]) end, of[6])
		b.AnchorPoint = Vector2.new(0, 1)
		b.Position = UDim2.fromScale(0, 1)
	end
end

-- 3D previews that slowly spin inside the Wardrobe
previews = {}
local function preview(parent, model, dist, height)
	local vp = new("ViewportFrame", { Size = UDim2.new(1, 0, 0, 130), BackgroundColor3 = Color3.fromRGB(14, 12, 18), Ambient = Color3.fromRGB(150, 140, 160), LightColor = Color3.fromRGB(255, 240, 220), LightDirection = Vector3.new(-1, -1, -1) }, parent)
	corner(vp, 8)
	local cam = Instance.new("Camera")
	cam.FieldOfView = 40
	cam.Parent = vp
	vp.CurrentCamera = cam
	for _, d in ipairs(model:GetDescendants()) do
		if d:IsA("BasePart") then
			d.Anchored = true
		elseif d:IsA("Script") or d:IsA("LocalScript") or d:IsA("Sound") then
			d:Destroy()
		end
	end
	local cf, size = model:GetBoundingBox()
	local base = CFrame.new(cf.Position):Inverse() * model:GetPivot()
	model:PivotTo(base)
	model.Parent = vp
	cam.CFrame = CFrame.lookAt(Vector3.new(0, height or 0, dist or size.Magnitude * 1.3), Vector3.new(0, 0, 0))
	table.insert(previews, { vp = vp, model = model, base = base, angle = math.random() * 6 })
	return vp
end

local function skinUnlocked(skin)
	if skin.id == "default" then
		return true
	end
	if state.skins and state.skins.owned and state.skins.owned[skin.id] then
		return true
	end
	return skin.req ~= nil and (state[skin.req[1]] or 0) >= skin.req[2]
end

local function skinStatus(skin, kind)
	local equipped = state.skins and state.skins[kind == "w" and "weapon" or "outfit"] == skin.id
	if equipped then
		return "Equipped", nil, false
	end
	if skinUnlocked(skin) then
		return "Unlocked", { "Equip", function() send("equipskin", { t = kind, id = skin.id }) end, "primary", true }, true
	end
	if skin.gold then
		return skin.gold .. " gold", { "Buy " .. skin.gold .. "g", function() send("buyskin", { t = kind, id = skin.id }) end, "primary", state.gold >= skin.gold }, false
	end
	local have = state[skin.req[1]] or 0
	return Items.ReqName[skin.req[1]] .. " " .. skin.req[2] .. "  (" .. math.min(have, skin.req[2]) .. "/" .. skin.req[2] .. ")", nil, false
end

local function skinCard(g, i, skin, kind, model, dist, height)
	local f = corner(new("Frame", { BackgroundColor3 = C.card, LayoutOrder = i }, g), 10)
	local equipped = state.skins and state.skins[kind == "w" and "weapon" or "outfit"] == skin.id
	stroke(f, equipped and C.gold or C.line, equipped and 2 or 1)
	pad(f, 8)
	new("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder }, f)
	if model then
		preview(f, model, dist, height)
	end
	local status, action = skinStatus(skin, kind)
	text(f, skin.name, 18, equipped and C.gold or C.text, TITLE, { LayoutOrder = 2 })
	text(f, skin.info, 11, C.muted, BODY, { LayoutOrder = 3 })
	text(f, status, 12, (status == "Equipped" or status == "Unlocked") and C.green or C.text, BOLD, { LayoutOrder = 4 })
	if action then
		local b = btn(f, action[1], action[3], action[2], action[4])
		b.LayoutOrder = 5
	end
end

local function renderWardrobe()
	section("Weapon skins")
	text(body, "Skins change how your weapon looks for every class. Buy them with gold or earn them: bosses slain " .. (state.bossKills or 0) .. ", kills " .. state.kills .. ", hunter kills " .. (state.huntKills or 0) .. ", campaign checkpoint floor " .. state.storyFloor .. ".", 12, C.muted, BODY, { LayoutOrder = o() })
	local g = grid(268, 190)
	local kind = state.wtModel or Visuals.ClassWeapon[state.cls]
	for i, skin in ipairs(Items.WeaponSkins) do
		local m = Visuals.weapon(kind, Color3.fromRGB(200, 200, 210), 1, skin)
		skinCard(g, i, skin, "w", m, 6, 0)
	end
	section("Outfits")
	text(body, "Outfits are worn in the lobby and in every dungeon, so everyone sees them.", 12, C.muted, BODY, { LayoutOrder = o() })
	local g2 = grid(268, 190)
	local char = player.Character
	for i, skin in ipairs(Items.Outfits) do
		local clone
		if char then
			local ok = pcall(function()
				char.Archivable = true
				clone = char:Clone()
			end)
			if ok and clone then
				for _, n in ipairs({ "VB_Outfit", "Weapon", "VB_Helmet" }) do
					local x = clone:FindFirstChild(n)
					if x then
						x:Destroy()
					end
				end
				local hum = clone:FindFirstChildOfClass("Humanoid")
				if hum then
					hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
				end
				pcall(Visuals.outfit, clone, skin.id)
			else
				clone = nil
			end
		end
		skinCard(g2, i, skin, "o", clone, 9, 0.5)
	end
end

local function renderGuide()
	local function entry(accent, title, lines)
		local f, inner = card(body, accent)
		f.LayoutOrder = o()
		text(inner, title, 21, accent, TITLE)
		for _, l in ipairs(lines) do
			text(inner, l, 14, C.text, BODY)
		end
	end
	text(body, "New here? Follow the NEW ADVENTURER steps on the left of your screen. They walk you through your first run and give you 250 gold and 2 potions at the end.", 15, C.muted, BODY, { LayoutOrder = o() })
	entry(Color3.fromRGB(255, 205, 120), "The hall", {
		"Everything is done at a place in the hall. Walk up to it, stand on the glowing disc and press E (on a phone, tap the prompt). Walk away and it closes.",
		"Adventure Table (on the red carpet, in front of the gates): pick a mode and start a run. The gates on the back wall go straight into a dungeon.",
		"Along one wall: Bram's Forge (craft and upgrade), Mara's Stall (buy and sell) and the Armoury (stash and equipment).",
		"Along the other wall: the Mirror (class, abilities and wardrobe), the Quest Board, the Top Raiders board and the training dummy.",
		"By the great doors: the Tavern bar (find or make a party) and the Library handbook (this guide).",
		"Tab opens your journal: this guide and the settings.",
	})
	entry(C.gold, "The goal", {
		"Go into a dungeon, grab loot, and get out alive through a BLUE portal. Loot you escape with goes to your stash.",
		"If you die in a raid you lose the gear you brought and everything you picked up. Gold and your stash are always safe.",
	})
	entry(Color3.fromRGB(140, 200, 255), "Controls", {
		"<b>Move</b> WASD  ·  <b>Camera</b> right-click and drag, scroll to zoom  ·  <b>T</b> first/third person in the lobby (dungeons are first person, Hunters third person)",
		"<b>Attack</b> left-click (aims at your cursor)  ·  <b>Abilities</b> F, G, V  ·  <b>Potion</b> Q",
		"<b>Parry</b> tap Shift  ·  <b>Dodge roll</b> C  ·  <b>Interact</b> E  ·  <b>Take all loot</b> R  ·  <b>Menu</b> Tab",
	})
	entry(Color3.fromRGB(255, 120, 90), "Fighting with skill", {
		"<b>Red !</b> over a monster means it's about to hit you. Back off, roll, or block.",
		"There is no holding block. Your guard only lasts half a second after you tap Shift, then needs about a second before the next try.",
		"<b>PARRY</b>: tap Shift just before the hit lands. You take no damage, the attacker is stunned, and your next hit deals double damage.",
		"<b>Dodge roll</b> (C): a quick dash. You can't be hit during the roll. 1 second cooldown.",
	})
	entry(Color3.fromRGB(190, 110, 255), "Game modes", {
		"<b>Campaign</b>: a long run, floor by floor. No PvP. You keep your equipped gear if you fall. Best place to start.",
		"<b>Raids</b>: timed loot runs with other players and adventurers who can attack you. Better loot, more risk.",
		"<b>Trials</b>: arena waves or a boss rush. Item level rises every wave.",
		"<b>Hunt</b>: invade someone's campaign as a Hunter.",
	})
	entry(Color3.fromRGB(80, 170, 255), "Portals", {
		"<b>BLUE portal</b>: escape with your loot. In raids more open as the timer runs out.",
		"<b>RED portal</b>: go deeper. Harder monsters, better loot, no way back.",
	})
	local rar = {}
	for r = 1, #Items.RarityName do
		table.insert(rar, '<font color="' .. hex(Items.RarityColor[r]) .. '">' .. Items.RarityName[r] .. "</font>")
	end
	entry(Color3.fromRGB(120, 220, 140), "Loot", {
		"Rarity, from worst to best: " .. table.concat(rar, "  ›  "),
		"<b>Item level</b> shows how strong an item is. Deeper floors, higher brackets and late Trial waves drop higher levels. Tiers: Iron › Steel › Mithril › Adamant › Dragonbone.",
		"<b>UNIQUE</b> items are rare boss drops with fixed, powerful stats.",
		"Bring materials to the <b>Blacksmith</b> to upgrade, reforge or craft gear.",
	})
	entry(Color3.fromRGB(255, 190, 90), "Getting stronger", {
		"Kills, extracts and quests give XP. Levels raise your health and damage and unlock ability slots at levels 1, 5 and 15.",
		"Raids put you in brackets (Novice, Veteran, Champion), so you only face players near your level.",
		"Learn abilities and boosts on the <b>Hex Spellbook</b> in <b>Class & Abilities</b>: 1 point per level, and each ability has a Solo, Group and Hunt version. A good build matters as much as good gear.",
		"<b>Combos:</b> three attacks in a row end in a Finisher, attacking out of a roll is a Dash Strike, and mixing burn, poison, slow, stun and lightning sets off reactions. The Class & Abilities page lists them all.",
	})
end

local function renderQuests()
	section("Daily quests")
	text(body, "Three new quests every day (they reset at midnight UTC). Finish them for gold and XP.", 14, C.muted, BODY, { LayoutOrder = o() })
	for i, q in ipairs(state.quests and state.quests.list or {}) do
		local def = Items.Quests[q.id]
		local done = q.have >= q.need
		local f, inner = card(body, q.claimed and C.muted or (done and C.green or C.gold))
		f.LayoutOrder = o()
		text(inner, string.format(def.text, q.need), 20, q.claimed and C.muted or C.text, TITLE)
		local back = corner(new("Frame", { Size = UDim2.new(1, -10, 0, 10), BackgroundColor3 = Color3.fromRGB(40, 34, 22), BorderSizePixel = 0 }, inner), 4)
		corner(new("Frame", { Size = UDim2.fromScale(math.clamp(q.have / q.need, 0, 1), 1), BackgroundColor3 = done and C.green or C.gold, BorderSizePixel = 0 }, back), 4)
		local r = row(inner, 8)
		text(r, q.have .. " / " .. q.need .. "   ·   Reward: " .. q.gold .. " gold + 60 XP", 14, C.muted, BODY, { Size = UDim2.fromOffset(330, 0) })
		if q.claimed then
			text(r, "✔ Claimed", 14, C.green, BOLD, { Size = UDim2.fromOffset(120, 0) })
		else
			btn(r, "CLAIM", "primary", function() send("claimquest", i) end, done)
		end
	end
	section("Achievements")
	local n, total = 0, #Items.Achievements
	for _, a in ipairs(Items.Achievements) do
		if state.ach and state.ach[a.id] then
			n += 1
		end
	end
	text(body, n .. " / " .. total .. " unlocked", 14, C.muted, BODY, { LayoutOrder = o() })
	local g = grid(104, 300)
	for i, a in ipairs(Items.Achievements) do
		local have = math.min(a.goal, state[a.stat] or 0)
		local got = state.ach and state.ach[a.id]
		local ready = not got and have >= a.goal
		local f = corner(new("Frame", { BackgroundColor3 = got and Color3.fromRGB(40, 52, 36) or C.card, LayoutOrder = ready and i - 100 or i }, g), 9)
		stroke(f, ready and C.gold or (got and C.green or C.line), ready and 2 or 1)
		local inner = new("Frame", { BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1) }, f)
		pad(inner, 10)
		text(inner, (got and "🏆 " or "") .. a.name, 16, got and C.green or C.text, BOLD, { Size = UDim2.new(1, 0, 0, 20), AutomaticSize = Enum.AutomaticSize.None })
		text(inner, a.desc .. "  ·  " .. have .. "/" .. a.goal .. "  ·  " .. a.gold .. " gold", 12, C.muted, BODY, { Position = UDim2.fromOffset(0, 22), Size = UDim2.new(1, 0, 0, 30), AutomaticSize = Enum.AutomaticSize.None })
		if ready then
			local b = btn(inner, "CLAIM " .. a.gold .. "g", "primary", function() send("claimach", a.id) end)
			b.AnchorPoint = Vector2.new(0, 1)
			b.Position = UDim2.fromScale(0, 1)
			b.Size = UDim2.fromOffset(0, 28)
		end
	end
end

local function renderSettings()
	local function saveSettings()
		send("settings", settings)
		if applySettings then
			applySettings()
		end
		render()
	end
	section("Sound")
	do
		local r = row(body, 8, o())
		text(r, "Sound effects: " .. math.floor(settings.sfx * 100 + 0.5) .. "%", 15, C.text, BODY, { Size = UDim2.fromOffset(220, 0) })
		btn(r, "–", nil, function() settings.sfx = math.max(0, settings.sfx - 0.1) saveSettings() end)
		btn(r, "+", nil, function() settings.sfx = math.min(1, settings.sfx + 0.1) saveSettings() end)
		btn(r, settings.sfx > 0 and "Mute" or "Unmute", nil, function() settings.sfx = settings.sfx > 0 and 0 or 0.8 saveSettings() end)
	end
	section("Display")
	do
		local r = row(body, 8, o())
		text(r, "Brightness: " .. math.floor((settings.bright or 0.6) * 100 + 0.5) .. "%", 15, C.text, BODY, { Size = UDim2.fromOffset(220, 0) })
		btn(r, "–  Darker", nil, function() settings.bright = math.max(0, (settings.bright or 0.6) - 0.1) saveSettings() end)
		btn(r, "+  Brighter", "primary", function() settings.bright = math.min(1, (settings.bright or 0.6) + 0.1) saveSettings() end)
	end
	local function toggle(key, label, info)
		local r = row(body, 8, o())
		btn(r, (settings[key] and "ON " or "OFF") .. "   " .. label, settings[key] and "primary" or nil, function()
			settings[key] = not settings[key]
			saveSettings()
		end)
		text(r, info, 13, C.muted, BODY, { Size = UDim2.new(1, -330, 0, 0) })
	end
	toggle("fx", "Cinematic effects", "Glow, depth of field and colour grading. Turn off if the game runs slowly.")
	toggle("dmg", "Damage numbers", "Show how much damage each hit does.")
	toggle("cam", "Third-person camera in the lobby", "Dungeons are always first person. Hunters are always third person. T also switches it in the lobby.")
	toggle("tips", "Gameplay tips", "Show a helpful tip at the bottom of the screen now and then.")
	section("Codes")
	do
		local r = row(body, 8, o())
		local box = corner(new("TextBox", { Size = UDim2.fromOffset(260, 36), BackgroundColor3 = C.card2, TextColor3 = C.text, PlaceholderText = "Enter a code…", PlaceholderColor3 = C.muted, Font = BOLD, TextSize = 15, Text = "", ClearTextOnFocus = false }, r), 7)
		stroke(box, C.line)
		btn(r, "REDEEM", "primary", function()
			if box.Text ~= "" then
				send("code", box.Text)
				box.Text = ""
			end
		end)
		text(body, "Follow @vaultbreakersroblox on Instagram for new codes.", 13, C.muted, BODY, { LayoutOrder = o() })
	end
	section("Your stats")
	text(body, "Kills " .. state.kills .. "  ·  Escapes " .. state.extracts .. "  ·  Deaths " .. state.deaths .. "  ·  Bosses " .. (state.bossKills or 0) .. "  ·  Parries " .. (state.parries or 0) .. "  ·  Uniques found " .. (state.uniques or 0) .. "  ·  Quests done " .. (state.questsDone or 0), 14, C.text, BODY, { LayoutOrder = o() })
end

closeOverlay = function()
	if state.loot then
		send("closeloot")
		state.loot = nil
	end
	if state.runShop then
		send("closeshop")
		state.runShop = nil
	end
	view = "none"
	render()
end

function render()
	fitWindow()
	clearBody()
	table.clear(shimmer)
	table.clear(previews)
	order = 0
	local show = false
	if state.runShop and not state.loot then
		show = true
		titleL.Text = "MERCHANT"
		setNav({ { "shop", "Shop" } }, "shop", function() end)
		renderRunShop()
	elseif state.loot then
		show = true
		titleL.Text = "LOOT"
		setNav({ { "loot", "Loot" } }, "loot", function() end)
		renderLoot()
	elseif view == "bag" and state.inRaid then
		show = true
		titleL.Text = "INVENTORY"
		setNav({ { "bag", "Backpack & gear" } }, "bag", function() end)
		renderBag()
	elseif view == "menu" and not state.inRaid then
		show = true
		-- in the hall each place opens only its own pages; Tab opens the journal (guide and settings)
		local station = Items.Stations[Items.station or ""]
		local allowed = station and station.tabs or Items.MenuTabs
		if not table.find(allowed, tab) then
			tab = allowed[1]
		end
		titleL.Text = (station and (station.title .. "  ·  ") or "Journal  ·  ") .. (({ play = "Play", gear = "Inventory", forge = "Blacksmith", ward = "Wardrobe", shop = "Merchant", cls = "Class & Abilities", party = "Party", guide = "How to Play", quests = "Quests & Achievements", settings = "Settings" })[tab] or "Menu")
		local nav = {}
		for _, t in ipairs({ { "play", "⚔ Play" }, { "gear", "🎒 Inventory" }, { "forge", "🔨 Blacksmith" }, { "ward", "👑 Wardrobe" }, { "shop", "💰 Merchant" }, { "cls", "✨ Class & Abilities" }, { "party", "👥 Party" }, { "quests", "📜 Quests" }, { "guide", "📖 How to Play" }, { "settings", "⚙ Settings" } }) do
			if table.find(allowed, t[1]) then
				table.insert(nav, t)
			end
		end
		setNav(nav, tab, function(t)
			tab = t
			render()
		end)
		if tab == "play" then
			renderPlay()
		elseif tab == "gear" then
			renderGear()
		elseif tab == "shop" then
			renderShop()
		elseif tab == "cls" then
			renderClass()
		elseif tab == "ward" then
			renderWardrobe()
		elseif tab == "forge" then
			renderForge()
		elseif tab == "guide" then
			renderGuide()
		elseif tab == "quests" then
			renderQuests()
		elseif tab == "settings" then
			renderSettings()
		else
			renderParty()
		end
	end
	statsL.Text = '<font color="' .. hex(C.gold) .. '">💰 ' .. state.gold .. " gold</font>    🧪 " .. state.pot .. " potions\nKills " .. state.kills .. "  ·  Extracts " .. state.extracts .. "  ·  Deaths " .. state.deaths
	profLine.Text = state.cls .. "  ·  Level " .. state.level .. '\n<font color="' .. hex(C.gold) .. '">Gear score ' .. (state.gs or 0) .. "</font>  ·  " .. Items.Brackets[state.bracket or 1].name
	if show and not overlay.Visible then
		fitWindow()
		winScale.Scale = uiScale * 0.94
		TweenService:Create(winScale, TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = uiScale }):Play()
	end
	hdrXp.Size = UDim2.fromScale(math.clamp((state.xp or 0) / math.max(1, state.xpNext or 100), 0, 1), 1)
	overlay.Visible = show
	if show and blocking and setBlockRef then
		setBlockRef(false)
	end
	menuBtn.Text = state.inRaid and "INVENTORY [I]" or "JOURNAL [Tab]"
end
end box() end
closeBtn.Activated:Connect(closeOverlay)
backdrop.Activated:Connect(closeOverlay)

---------------------------------------------------------------- result card + invite
local resultCard = corner(new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.45), Size = UDim2.new(0.9, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundColor3 = C.panel, Visible = false, ZIndex = 30 }, gui), 14)
new("UISizeConstraint", { MaxSize = Vector2.new(460, 600) }, resultCard)
stroke(resultCard, C.gold, 2)
pad(resultCard, 16)
new("UIListLayout", { Padding = UDim.new(0, 6), HorizontalAlignment = Enum.HorizontalAlignment.Center, SortOrder = Enum.SortOrder.LayoutOrder }, resultCard)
local resultModal = new("TextButton", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.new(0, 0, 0), BackgroundTransparency = 0.5, Text = "", Modal = true, Visible = false, ZIndex = 29, AutoButtonColor = false }, gui)

local function showResult(r)
	for _, c in ipairs(resultCard:GetChildren()) do
		if c:IsA("GuiObject") then
			c:Destroy()
		end
	end
	text(resultCard, r.title, 40, r.good and C.green or C.red, TITLE, { TextXAlignment = Enum.TextXAlignment.Center, LayoutOrder = 1, ZIndex = 31 })
	for i, l in ipairs(r.lines or {}) do
		text(resultCard, l, 14, i == 1 and C.text or C.muted, BODY, { TextXAlignment = Enum.TextXAlignment.Center, LayoutOrder = 1 + i, ZIndex = 31 })
	end
	local b = btn(resultCard, "Continue", "primary", function()
		resultCard.Visible = false
		resultModal.Visible = false
	end)
	b.LayoutOrder = 99
	b.ZIndex = 31
	resultCard.Visible = true
	resultModal.Visible = true
	local token = {}
	resultCard:SetAttribute("Token", tostring(token))
	task.delay(12, function()
		if resultCard:GetAttribute("Token") == tostring(token) then
			resultCard.Visible = false
			resultModal.Visible = false
		end
	end)
end
resultModal.Activated:Connect(function()
	resultCard.Visible = false
	resultModal.Visible = false
end)

local inviteBox = corner(new("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 70), Size = UDim2.fromOffset(330, 92), BackgroundColor3 = C.panel, Visible = false, ZIndex = 40 }, gui), 10)
new("TextButton", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = "", Modal = true, AutoButtonColor = false, ZIndex = 0 }, inviteBox)
stroke(inviteBox, C.gold, 2)
pad(inviteBox, 10)
local inviteText = text(inviteBox, "", 15, C.text, BOLD, { ZIndex = 41 })
local inviteRow = row(inviteBox, 8)
inviteRow.Position = UDim2.fromOffset(0, 34)
local inviteFrom = 0
btn(inviteRow, "Accept", "primary", function()
	inviteBox.Visible = false
	send("accept", inviteFrom)
end).ZIndex = 41
btn(inviteRow, "Decline", nil, function()
	inviteBox.Visible = false
	send("decline")
end).ZIndex = 41

---------------------------------------------------------------- lighting per area
-- cinematic look: soft bloom on glowing things, a little depth of field, graded colour per area
local bloom = Instance.new("BloomEffect")
bloom.Intensity = 0.55
bloom.Size = 36
bloom.Threshold = 1.15
bloom.Parent = Lighting
local dof = Instance.new("DepthOfFieldEffect")
dof.FarIntensity = 0.18
dof.FocusDistance = 34
dof.InFocusRadius = 40
dof.NearIntensity = 0
dof.Parent = Lighting
local atm = Lighting:FindFirstChildOfClass("Atmosphere")
if atm then
	atm:Destroy()
end
local cc = Instance.new("ColorCorrectionEffect")
cc.Contrast = 0.2
cc.Saturation = -0.2
cc.Brightness = 0.05
Lighting.ExposureCompensation = 0.66
cc.Parent = Lighting
local TINT = { crypt = Color3.fromRGB(225, 232, 255), caves = Color3.fromRGB(220, 255, 235), inferno = Color3.fromRGB(255, 226, 205) }
-- fog you can feel: big soft wisps drifting around you, lit by nearby torches, plus dust in the air
local fogPart = Instance.new("Part")
fogPart.Anchored, fogPart.CanCollide, fogPart.CanQuery, fogPart.CanTouch, fogPart.Transparency = true, false, false, false, 1
fogPart.Size = Vector3.new(70, 7, 70)
fogPart.Parent = workspace.CurrentCamera
local fogEm = Instance.new("ParticleEmitter")
fogEm.Texture = "rbxasset://textures/particles/smoke_main.dds"
fogEm.Rate = 7
fogEm.Lifetime = NumberRange.new(6, 9)
fogEm.Speed = NumberRange.new(0.4, 1.2)
fogEm.SpreadAngle = Vector2.new(180, 180)
fogEm.Rotation = NumberRange.new(0, 360)
fogEm.RotSpeed = NumberRange.new(-10, 10)
fogEm.Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, 10), NumberSequenceKeypoint.new(1, 20) })
fogEm.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.35, 0.9), NumberSequenceKeypoint.new(0.7, 0.92), NumberSequenceKeypoint.new(1, 1) })
fogEm.LightInfluence = 1
fogEm.LightEmission = 0.06
fogEm.Parent = fogPart
local dustEm = Instance.new("ParticleEmitter")
dustEm.Texture = "rbxasset://textures/particles/sparkles_main.dds"
dustEm.Rate = 14
dustEm.Lifetime = NumberRange.new(4, 7)
dustEm.Speed = NumberRange.new(0.2, 0.7)
dustEm.SpreadAngle = Vector2.new(180, 180)
dustEm.Size = NumberSequence.new(0.09)
dustEm.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.3, 0.45), NumberSequenceKeypoint.new(1, 1) })
dustEm.LightInfluence = 0.6
dustEm.LightEmission = 0.5
dustEm.Parent = fogPart
local FOGC = { crypt = Color3.fromRGB(150, 150, 185), caves = Color3.fromRGB(130, 175, 140), inferno = Color3.fromRGB(200, 120, 95) }
local function setArea(id)
	local fc = (id and FOGC[id]) or (id and Color3.fromRGB(160, 160, 175)) or Color3.fromRGB(205, 175, 145)
	fogEm.Color = ColorSequence.new(fc)
	dustEm.Color = ColorSequence.new(fc:Lerp(Color3.new(1, 1, 1), 0.5))
	TweenService:Create(Lighting, TweenInfo.new(1.5), { ExposureCompensation = -0.3 + (settings.bright or 0.6) * 1.6 - (id and 0 or 0.75) }):Play()
	fogEm.Rate = id and 7 or 3
	local d = id and Items.DungeonById[id]
	local goal = d and { FogEnd = d.fogEnd, FogColor = d.fog, Ambient = d.ambient, OutdoorAmbient = d.ambient }
		or { FogEnd = 320, FogColor = Color3.fromRGB(46, 32, 24), Ambient = Color3.fromRGB(168, 146, 124), OutdoorAmbient = Color3.fromRGB(150, 130, 112) }
	TweenService:Create(Lighting, TweenInfo.new(1.5), goal):Play()
	TweenService:Create(cc, TweenInfo.new(1.5), { TintColor = (id and TINT[id]) or (id and Color3.fromRGB(235, 235, 245)) or Color3.fromRGB(255, 240, 222) }):Play()
end
setArea(nil)

---------------------------------------------------------------- first-person weapon
local vm, vmKind, vmColor
local swing = 0
local swingStart, swingDur, slashDir = -10, 0.35, 1

-- first-person weapon animations: real slashes, stabs, bow draws, casts and recoil
local weaponPose
do local box = function() -- its own box: one Roblox script may hold only 200 values at the top
local P2 = math.pi / 2
local function ease(t)
	t = math.clamp(t, 0, 1)
	return t < 0.5 and 2 * t * t or 1 - (-2 * t + 2) ^ 2 / 2
end
local function blend(a, b, t)
	return a:Lerp(b, ease(t))
end
local REST = CFrame.new(0.9, -0.8, -1.7) * CFrame.Angles(0, -0.3, 0) * CFrame.Angles(-P2 + 0.7, 0, 0.15)
local function slashPose(p, dir)
	-- wind up on one side, sweep the blade across in front of you, then recover
	local wind = CFrame.new(1.3 * dir, -0.45, -1.4) * CFrame.Angles(0, -1.3 * dir, 0) * CFrame.Angles(0, 0, -0.6 * dir) * CFrame.Angles(-P2 + 0.25, 0, 0)
	local finish = CFrame.new(-0.8 * dir, -0.8, -1.5) * CFrame.Angles(0, 1.15 * dir, 0) * CFrame.Angles(0, 0, 0.6 * dir) * CFrame.Angles(-P2 + 0.05, 0, 0)
	if p < 0.22 then
		return blend(REST, wind, p / 0.22)
	elseif p < 0.55 then
		return blend(wind, finish, (p - 0.22) / 0.33)
	end
	return blend(finish, REST, (p - 0.55) / 0.45)
end
local function thrustPose(p)
	local back = CFrame.new(0.7, -0.75, -1.2) * CFrame.Angles(-P2 + 0.1, 0, 0)
	local out = CFrame.new(0.25, -0.5, -2.8) * CFrame.Angles(-P2, 0, 0)
	if p < 0.25 then
		return blend(REST, back, p / 0.25)
	elseif p < 0.5 then
		return blend(back, out, (p - 0.25) / 0.25)
	end
	return blend(out, REST, (p - 0.5) / 0.5)
end
weaponPose = function(kind, p, dir, bob)
	local cf
	if kind == "bow" or kind == "crossbow" then
		local rest = CFrame.new(-0.55, -0.55, -1.9) * CFrame.Angles(-P2, 0, math.rad(8))
		local drawn = CFrame.new(-0.45, -0.5, -1.6) * CFrame.Angles(-P2 + 0.12, 0, math.rad(4))
		cf = p < 0.2 and blend(rest, drawn, p / 0.2) or blend(drawn, rest, (p - 0.2) / 0.8)
	elseif kind == "gun" then
		local rest = CFrame.new(0.7, -0.65, -1.8) * CFrame.Angles(-P2 + 0.05, 0, 0)
		local kick = CFrame.new(0.7, -0.5, -1.5) * CFrame.Angles(-P2 + 0.6, 0, 0.1)
		cf = p < 0.12 and blend(rest, kick, p / 0.12) or blend(kick, rest, (p - 0.12) / 0.88)
	elseif kind == "staff" or kind == "wand" or kind == "book" then
		local push = CFrame.new(0.5, -0.45, -2.4) * CFrame.Angles(0, -0.1, 0) * CFrame.Angles(-P2 + 1.1, 0, 0)
		cf = p < 0.3 and blend(REST, push, p / 0.3) or blend(push, REST, (p - 0.3) / 0.7)
	elseif kind == "rapier" or (kind == "dagger" and dir < 0) then
		cf = thrustPose(p)
	else
		cf = slashPose(p, dir)
	end
	return CFrame.new(0, bob, 0) * cf
end
end box() end
local function updateViewmodel()
	local w = findItem(state.eq.w)
	local kind = state.wtModel or Visuals.ClassWeapon[state.cls]
	local color = w and Items.RarityColor[w.r] or nil
	if vm and vmKind == kind and vmColor == color and vm:GetAttribute("Scale") == (state.wtScale or 1) and vm:GetAttribute("Skin") == (state.skins and state.skins.weapon or "default") then
		return
	end
	if vm then
		vm:Destroy()
	end
	local skinId = state.skins and state.skins.weapon or "default"
	vm = Visuals.weapon(kind, color, 0.55 * (state.wtScale or 1), Items.WeaponSkinById[skinId])
	vm:SetAttribute("Skin", skinId)
	vmKind, vmColor = kind, color
	vm:SetAttribute("Scale", state.wtScale or 1)
	for _, part in ipairs(vm:GetDescendants()) do
		if part:IsA("BasePart") then
			part.Anchored = true
			part.CastShadow = false
		end
	end
	vm.Parent = workspace.CurrentCamera
end

---------------------------------------------------------------- sounds
local sfxGroup = Instance.new("SoundGroup")
sfxGroup.Name = "VB_SFX"
sfxGroup.Parent = game:GetService("SoundService")
local function sound(id, vol)
	local s = Instance.new("Sound")
	s.SoundId = id
	s.Volume = vol or 0.5
	s.SoundGroup = sfxGroup
	s.Parent = gui
	return s
end
local sSwing = sound("rbxasset://sounds/swordslash.wav", 0.4)
local sShoot = sound("rbxasset://sounds/swordlunge.wav", 0.35)
local sHit = sound("rbxasset://sounds/electronicpingshort.wav", 0.25)

---------------------------------------------------------------- carried loot strip + party HUD
function updateCarry()
	for _, c in ipairs(carry:GetChildren()) do
		if c:IsA("GuiObject") then
			c:Destroy()
		end
	end
	local v = 0
	for _, it in ipairs(state.bag) do
		v += it.v
	end
	new("TextLabel", { Size = UDim2.fromOffset(0, 24), AutomaticSize = Enum.AutomaticSize.X, BackgroundTransparency = 1, TextColor3 = C.text, Font = BOLD, TextSize = 13,
		Text = "🎒 " .. #state.bag .. "/" .. Items.BAG_MAX .. "  ·  " .. v .. "g  ", LayoutOrder = 0 }, carry)
	for i, it in ipairs(state.bag) do
		local sq = corner(new("Frame", { Size = UDim2.fromOffset(18, 18), BackgroundColor3 = Items.RarityColor[it.r] or C.text, LayoutOrder = i }, carry), 4)
		if isEq(it.id) then
			stroke(sq, Color3.new(1, 1, 1), 2)
		end
	end
	local mats = 0
	for _, n in pairs(state.runMats or {}) do
		mats += n
	end
	new("TextLabel", { Size = UDim2.fromOffset(0, 24), AutomaticSize = Enum.AutomaticSize.X, BackgroundTransparency = 1, TextColor3 = C.muted, Font = BODY, TextSize = 12,
		Text = "   ⛏ " .. mats .. " materials   [I] inventory", LayoutOrder = 99 }, carry)
end

function updateParty()
	for _, r in pairs(partyRows) do
		r.frame:Destroy()
	end
	partyRows = {}
	for _, pl in ipairs(Players:GetPlayers()) do
		local ch = pl.Character
		local hl = ch and ch:FindFirstChild("VB_Team")
		local mate = state.party and pl ~= player and table.find(state.party.members, pl.Name) ~= nil
		if mate and ch and not hl then
			new("Highlight", { Name = "VB_Team", FillTransparency = 1, OutlineColor = C.green, DepthMode = Enum.HighlightDepthMode.AlwaysOnTop }, ch)
		elseif not mate and hl then
			hl:Destroy()
		end
	end
	if not state.party then
		return
	end
	for _, name in ipairs(state.party.members) do
		if name ~= player.Name then
			local f = corner(new("Frame", { Size = UDim2.fromOffset(200, 34), BackgroundColor3 = C.panel, BackgroundTransparency = 0.25 }, partyBox), 6)
			pad(f, 4)
			text(f, name, 12, C.green, BOLD, { Size = UDim2.new(1, 0, 0, 14), AutomaticSize = Enum.AutomaticSize.None })
			local back = corner(new("Frame", { Position = UDim2.fromOffset(0, 17), Size = UDim2.new(1, 0, 0, 8), BackgroundColor3 = Color3.fromRGB(45, 10, 12), BorderSizePixel = 0 }, f), 3)
			local fill = corner(new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.green, BorderSizePixel = 0 }, back), 3)
			partyRows[name] = { frame = f, fill = fill }
		end
	end
end

---------------------------------------------------------------- monster limb animation (client-side, smooth and free for the server)
local CollectionService = game:GetService("CollectionService")
local firstState, hitUntil, playAttackAnim
do local box = function() -- its own box: one Roblox script may hold only 200 values at the top
local animated = {}
local function track(model)
	local joints = {}
	for _, d in ipairs(model:GetDescendants()) do
		if d:IsA("Weld") and d.Name:sub(1, 2) == "J_" then
			joints[d.Name] = { weld = d, base = d.C0 }
		end
	end
	local entry = { model = model, joints = joints, root = model:FindFirstChild("HumanoidRootPart"), phase = math.random() * 6, atk = 0, lastAtk = model:GetAttribute("Atk"), bow = model:GetAttribute("Bow") == true }
	animated[model] = entry
	model:GetAttributeChangedSignal("Atk"):Connect(function()
		entry.atk = 1
		-- a red "!" warns that a hit is coming: block (Shift) right now to parry it
		local head = model:FindFirstChild("Head") or entry.root
		if head and entry.root and player.Character and player.Character:FindFirstChild("HumanoidRootPart") and (entry.root.Position - player.Character.HumanoidRootPart.Position).Magnitude < 40 then
			local bb = Instance.new("BillboardGui")
			bb.Size = UDim2.fromOffset(44, 44)
			bb.StudsOffset = Vector3.new(0, 2.6, 0)
			bb.AlwaysOnTop = true
			bb.LightInfluence = 0
			local t = Instance.new("TextLabel")
			t.Size = UDim2.fromScale(1, 1)
			t.BackgroundTransparency = 1
			t.Text = "!"
			t.Font = Enum.Font.GothamBlack
			t.TextScaled = true
			t.TextColor3 = Color3.fromRGB(255, 60, 40)
			t.TextStrokeTransparency = 0
			t.Parent = bb
			bb.Parent = head
			task.delay(0.45, function()
				bb:Destroy()
			end)
		end
	end)
	model:GetAttributeChangedSignal("Stun"):Connect(function()
		local head = model:FindFirstChild("Head") or entry.root
		if not head then
			return
		end
		local bb = Instance.new("BillboardGui")
		bb.Size = UDim2.fromOffset(120, 34)
		bb.StudsOffset = Vector3.new(0, 3, 0)
		bb.AlwaysOnTop = true
		local t = Instance.new("TextLabel")
		t.Size = UDim2.fromScale(1, 1)
		t.BackgroundTransparency = 1
		t.Text = "✦ STUNNED ✦"
		t.Font = Enum.Font.GothamBlack
		t.TextScaled = true
		t.TextColor3 = Color3.fromRGB(255, 220, 90)
		t.TextStrokeTransparency = 0
		t.Parent = t and bb
		bb.Parent = head
		task.delay(1.4, function()
			bb:Destroy()
		end)
	end)
	model:GetAttributeChangedSignal("Hurt"):Connect(function()
		local old = model:FindFirstChild("VB_Hurt")
		if old then
			old:Destroy()
		end
		local h = Instance.new("Highlight")
		h.Name = "VB_Hurt"
		h.FillColor = Color3.fromRGB(255, 60, 60)
		h.FillTransparency = 0.35
		h.OutlineTransparency = 1
		h.Parent = model
		TweenService:Create(h, TweenInfo.new(0.25), { FillTransparency = 1 }):Play()
		task.delay(0.3, function()
			h:Destroy()
		end)
	end)
end
CollectionService:GetInstanceAddedSignal("VBMob"):Connect(function(m)
	task.wait(0.1)
	track(m)
end)
CollectionService:GetInstanceRemovedSignal("VBMob"):Connect(function(m)
	animated[m] = nil
end)
for _, m in ipairs(CollectionService:GetTagged("VBMob")) do
	track(m)
end
RunService.Heartbeat:Connect(function(dt)
	local camPos = workspace.CurrentCamera.CFrame.Position
	for model, e in pairs(animated) do
		if not model.Parent or not e.root then
			animated[model] = nil
		elseif (e.root.Position - camPos).Magnitude < 120 then
			local v = e.root.AssemblyLinearVelocity
			local speed = Vector3.new(v.X, 0, v.Z).Magnitude
			local moving = math.clamp(speed / 8, 0, 1)
			e.phase += dt * (4 + speed * 0.5)
			local sw = math.sin(e.phase) * 0.7 * moving
			e.atk = math.max(0, e.atk - dt * (e.bow and 1.6 or 2.2))
			-- attack: raise the arm back, then strike down
			local p = 1 - e.atk
			local a = e.atk > 0 and (p < 0.45 and -2.2 * (p / 0.45) or -2.2 + 3.6 * ((p - 0.45) / 0.55)) or 0
			local aL = 0
			if e.bow and e.atk > 0 then
				-- archers: the bow arm comes up and aims, the other hand draws the string back and lets go
				a = 1.5 * math.min(1, p / 0.2) * (p > 0.82 and (1 - p) / 0.18 or 1)
				aL = p < 0.2 and 1.4 * p / 0.2 or (p < 0.64 and 1.4 - 0.9 * (p - 0.2) / 0.44 or 0.5 * (1 - p) / 0.36)
			end
			local j = e.joints
			if j.J_LeftLeg then j.J_LeftLeg.weld.C0 = j.J_LeftLeg.base * CFrame.Angles(sw, 0, 0) end
			if j.J_RightLeg then j.J_RightLeg.weld.C0 = j.J_RightLeg.base * CFrame.Angles(-sw, 0, 0) end
			if j.J_LeftArm then j.J_LeftArm.weld.C0 = j.J_LeftArm.base * CFrame.Angles(-sw * 0.6 + aL, 0, 0) end
			if j.J_RightArm then j.J_RightArm.weld.C0 = j.J_RightArm.base * CFrame.Angles(sw * 0.6 + a, 0, 0) end
		end
	end
end)

---------------------------------------------------------------- server events
firstState = true
Remotes:WaitForChild("State").OnClientEvent:Connect(function(s)
	local wasRaid = state.inRaid
	local oldLevel = state.level
	local oldBag = {}
	for _, it in ipairs(state.bag or {}) do
		oldBag[it.id] = true
	end
	if s.level and oldLevel and s.level > oldLevel and not firstState then
		task.defer(showBanner, "LEVEL " .. s.level .. "!", C.gold)
	end
	for _, it in ipairs(s.bag or {}) do
		if not oldBag[it.id] and it.r and it.r >= 4 and wasRaid then
			task.defer(showBanner, (it.r == 5 and "MYTHIC FIND: " or "MASTERWORK: ") .. it.n, Items.RarityColor[it.r])
		end
	end
	local oldTheme = state.area and state.area.theme
	state = s
	state.others = state.others or {}
	state.openParties = state.openParties or {}
	if s.inRaid and not wasRaid then
		view = "none"
		protectUntil = os.clock() + 8
	elseif wasRaid and not s.inRaid then
		-- back in the hall: walk to the Adventure Table (or a gate) for the next run
		view = "none"
		Items.station = nil
	end
	local theme = s.area and s.area.theme
	if theme ~= oldTheme then
		setArea(theme)
	end
	updateCarry()
	updateParty()
	firstState = false
	if s.msg then
		msgLabel.Text = s.msg
		task.delay(4, function()
			if msgLabel.Text == s.msg then
				msgLabel.Text = ""
			end
		end)
	end
	updateViewmodel()
	render()
end)

Remotes:WaitForChild("Msg").OnClientEvent:Connect(function(str)
	msgLabel.Text = str
	task.delay(6, function()
		if msgLabel.Text == str then
			msgLabel.Text = ""
		end
	end)
end)
Remotes:WaitForChild("Feed").OnClientEvent:Connect(feedLine)
Remotes:WaitForChild("Result").OnClientEvent:Connect(showResult)
Remotes:WaitForChild("Invite").OnClientEvent:Connect(function(name, id)
	inviteFrom = id
	inviteText.Text = name .. " invited you to their party"
	inviteBox.Visible = true
	task.delay(25, function()
		if inviteFrom == id then
			inviteBox.Visible = false
		end
	end)
end)

hitUntil = 0
Remotes:WaitForChild("Hit").OnClientEvent:Connect(function(pos, amount, crit)
	hitUntil = os.clock() + 0.15
	sHit:Play()
	if not settings.dmg then
		return
	end
	local att = Instance.new("Attachment")
	att.WorldPosition = pos + Vector3.new(math.random() - 0.5, 0, math.random() - 0.5)
	att.Parent = workspace.Terrain
	local bb = new("BillboardGui", { Size = UDim2.fromOffset(120, 40), AlwaysOnTop = true, LightInfluence = 0 }, att)
	local l = new("TextLabel", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = tostring(amount) .. (crit and "!" or ""), TextColor3 = crit and Color3.fromRGB(255, 200, 40) or Color3.new(1, 1, 1), TextStrokeTransparency = 0.2, Font = BOLD, TextScaled = true }, bb)
	if crit then
		bb.Size = UDim2.fromOffset(160, 52)
	end
	TweenService:Create(bb, TweenInfo.new(0.8), { StudsOffset = Vector3.new(0, 3, 0) }):Play()
	TweenService:Create(l, TweenInfo.new(0.8), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
	task.delay(0.85, function()
		bb:Destroy()
		att:Destroy()
	end)
end)

Remotes:WaitForChild("Xray").OnClientEvent:Connect(function(dur)
	for _, pl in ipairs(Players:GetPlayers()) do
		local ch = pl.Character
		if pl ~= player and ch then
			local h = Instance.new("Highlight")
			h.Name = "VB_Xray"
			h.FillColor = Color3.fromRGB(255, 40, 40)
			h.FillTransparency = 0.4
			h.OutlineColor = Color3.fromRGB(255, 200, 200)
			h.DepthMode = Enum.HighlightDepthMode.AlwaysOnTop
			h.Parent = ch
			task.delay(dur, function()
				h:Destroy()
			end)
		end
	end
	msgLabel.Text = "X-RAY: you can see every player through walls"
	task.delay(3, function()
		if msgLabel.Text:sub(1, 5) == "X-RAY" then
			msgLabel.Text = ""
		end
	end)
end)

AbilityEvent.OnClientEvent:Connect(function(slot, cd)
	if type(slot) == "number" and abilityReady[slot] then
		abilityReady[slot] = os.clock() + cd
		abTotal[slot] = math.max(0.1, cd)
	end
end)

---------------------------------------------------------------- your character's attack animation (other players see it too)
local ATTACK_ANIMS = { slash = "rbxassetid://522635514", lunge = "rbxassetid://522638767" }
local animCache = {}
playAttackAnim = function(kind)
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	local animator = hum and hum:FindFirstChildOfClass("Animator")
	if not animator then
		return
	end
	local cached = animCache[kind]
	if not cached or cached.animator ~= animator then
		local a = Instance.new("Animation")
		a.AnimationId = ATTACK_ANIMS[kind]
		local ok, tr = pcall(function()
			return animator:LoadAnimation(a)
		end)
		if not ok then
			return
		end
		tr.Priority = Enum.AnimationPriority.Action
		cached = { animator = animator, track = tr }
		animCache[kind] = cached
	end
	cached.track:Play(0.05, 1, 1.4)
end
end box() end

---------------------------------------------------------------- extraction cutscene
local extracting = false
Remotes:WaitForChild("ExtractFx").OnClientEvent:Connect(function(portalPos, names, color)
	extracting = true
	overlay.Visible = false
	local cam = workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Scriptable
	local tint = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = color or Color3.fromRGB(70, 150, 255), BackgroundTransparency = 1, BorderSizePixel = 0, ZIndex = 50 }, gui)
	local bigText = text(gui, "EXTRACTING", 54, Color3.new(1, 1, 1), TITLE, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.42), Size = UDim2.new(0.9, 0, 0, 70), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.3, TextTransparency = 1, ZIndex = 51 })
	local who = #names > 1 and ("Team extract: " .. table.concat(names, ", ")) or "Escaping the dungeon..."
	local sub = text(gui, who, 18, Color3.new(1, 1, 1), BOLD, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(0.9, 0, 0, 30), TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.3, TextTransparency = 1, ZIndex = 51 })
	TweenService:Create(bigText, TweenInfo.new(0.6), { TextTransparency = 0 }):Play()
	TweenService:Create(sub, TweenInfo.new(0.6), { TextTransparency = 0 }):Play()
	local start = os.clock()
	local conn
	conn = RunService.RenderStepped:Connect(function()
		local t = os.clock() - start
		local ang = t * 0.9
		local radius = 18 - t * 2.5
		local camPos = portalPos + Vector3.new(math.cos(ang) * radius, 4 + t * 2.2, math.sin(ang) * radius)
		cam.CFrame = CFrame.lookAt(camPos, portalPos + Vector3.new(0, 2 + t, 0))
		if t > 2.2 then
			tint.BackgroundTransparency = math.max(0, 1 - (t - 2.2) / 0.9)
			tint.BackgroundColor3 = (color or Color3.fromRGB(70, 150, 255)):Lerp(Color3.new(1, 1, 1), math.clamp((t - 2.2) / 0.9, 0, 1))
		end
		if t > 3.2 then
			conn:Disconnect()
		end
	end)
	task.delay(4.2, function()
		TweenService:Create(tint, TweenInfo.new(0.8), { BackgroundTransparency = 1 }):Play()
		bigText:Destroy()
		sub:Destroy()
		task.wait(0.9)
		tint:Destroy()
		local cam = workspace.CurrentCamera
		if cam.CameraType == Enum.CameraType.Scriptable then
			cam.CameraType = Enum.CameraType.Custom
		end
		extracting = false
	end)
end)
player.CharacterAdded:Connect(function()
	local cam = workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Custom
end)

---------------------------------------------------------------- controls
local holding = false
local lastSwing = 0
local thirdPerson = true
-- aim at whatever is under your mouse cursor (or the screen centre in first person / on touch), from your head
local function aimDir()
	local cam = workspace.CurrentCamera
	local char = player.Character
	local head = char and char:FindFirstChild("Head")
	local ray
	if thirdPerson and UserInputService.MouseEnabled then
		local mp = UserInputService:GetMouseLocation()
		ray = cam:ViewportPointToRay(mp.X, mp.Y)
	else
		ray = Ray.new(cam.CFrame.Position, cam.CFrame.LookVector)
	end
	local rp = RaycastParams.new()
	rp.FilterType = Enum.RaycastFilterType.Exclude
	rp.FilterDescendantsInstances = { char, cam }
	local hit = workspace:Raycast(ray.Origin, ray.Direction.Unit * 300, rp)
	local target = hit and hit.Position or (ray.Origin + ray.Direction.Unit * 300)
	local d = head and (target - head.Position)
	local dir = (d and d.Magnitude > 0.5) and d.Unit or cam.CFrame.LookVector
	-- turn your character to face the attack
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	if hrp and thirdPerson then
		local flat = Vector3.new(dir.X, 0, dir.Z)
		if flat.Magnitude > 0.1 then
			hrp.CFrame = CFrame.lookAt(hrp.Position, hrp.Position + flat)
		end
	end
	return dir
end

-- skill: block (hold Shift), perfect parry (block right as a hit lands), dodge roll (C)
local lastDodge = 0
local DODGE_CD = 1.6
local slowedSwing, swingKick = false, -10
local tutEvent -- new-player guide hook, set further down

local function tryAttack()
	if overlay.Visible or resultCard.Visible or extracting or blocking then
		return
	end
	local cd = state.cd or Items.Classes[state.cls].cd
	if os.clock() - lastSwing < cd then
		return
	end
	lastSwing = os.clock()
	swing = 1
	slashDir = -slashDir
	swingStart = os.clock()
	swingDur = math.clamp((state.cd or 0.6) * 0.85, 0.3, 0.85)
	-- committing to a swing slows you down, and the camera kicks with the weight of it
	local shum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
	if shum and not slowedSwing then
		slowedSwing = true
		local before = shum.WalkSpeed
		shum.WalkSpeed = before * 0.55
		task.delay(swingDur, function()
			slowedSwing = false
			if shum.Parent and math.abs(shum.WalkSpeed - before * 0.55) < 0.01 then
				shum.WalkSpeed = before
			end
		end)
	end
	swingKick = os.clock()
	if Items.Classes[state.cls].melee then
		sSwing:Play()
		playAttackAnim("slash")
	else
		sShoot:Play()
		playAttackAnim("lunge")
	end
	AttackEvent:FireServer(aimDir())
	local lobby = workspace:FindFirstChild("Lobby")
	local dummy = lobby and lobby:FindFirstChild("Dummy")
	local hrp = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
	if dummy and hrp and not state.inRaid and (dummy.Position - hrp.Position).Magnitude < 16 and tutEvent then
		tutEvent("dummy")
	end
end

local function toggleMenu()
	if state.inRaid then
		view = view == "bag" and "none" or "bag"
	else
		view = view == "menu" and "none" or "menu"
		Items.station = nil
	end
	render()
end
menuBtn.Activated:Connect(toggleMenu)

ContextActionService:BindAction("VB_Attack", function(_, st)
	if st == Enum.UserInputState.Begin then
		holding = true
		tryAttack()
	elseif st == Enum.UserInputState.End or st == Enum.UserInputState.Cancel then
		holding = false
	end
	return Enum.ContextActionResult.Pass
end, true, Enum.UserInputType.MouseButton1, Enum.KeyCode.ButtonR2)
ContextActionService:SetTitle("VB_Attack", "Attack")
ContextActionService:SetPosition("VB_Attack", UDim2.new(1, -150, 1, -150))

do local box = function() -- its own box: one Roblox script may hold only 200 values at the top
local abilityKeys = {
	{ Enum.KeyCode.F, Enum.KeyCode.ButtonX },
	{ Enum.KeyCode.G, Enum.KeyCode.ButtonB },
	{ Enum.KeyCode.V, Enum.KeyCode.ButtonL1 },
}
for i = 1, 3 do
	ContextActionService:BindAction("VB_Ability" .. i, function(_, st)
		if st == Enum.UserInputState.Begin and state.inRaid and not overlay.Visible and os.clock() >= abilityReady[i] then
			local id = (state.loadout or {})[i]
			if id and id ~= "" and (state.hunter or state.level >= Items.SLOT_LEVELS[i]) then
				AbilityEvent:FireServer(i, aimDir())
				swing = 1
				slashDir = -slashDir
				swingStart = os.clock()
				swingDur = 0.4
				playAttackAnim("slash")
			end
		end
		return Enum.ContextActionResult.Sink
	end, true, abilityKeys[i][1], abilityKeys[i][2])
	ContextActionService:SetTitle("VB_Ability" .. i, KEYS[i])
	ContextActionService:SetPosition("VB_Ability" .. i, UDim2.new(1, -230 - (i - 1) * 70, 1, -150))
end

ContextActionService:BindAction("VB_Potion", function(_, st)
	if st == Enum.UserInputState.Begin then
		send("potion")
	end
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.Q, Enum.KeyCode.ButtonY)
ContextActionService:SetTitle("VB_Potion", "Potion")
ContextActionService:SetPosition("VB_Potion", UDim2.new(1, -230, 1, -60))

-- block / parry: hold Shift. Blocking from the front takes 65% less damage; starting the block right as a hit lands is a PARRY
local blockIcon = corner(new("TextLabel", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.62), Size = UDim2.fromOffset(150, 30), BackgroundColor3 = Color3.fromRGB(30, 50, 90), BackgroundTransparency = 0.2, TextColor3 = Color3.fromRGB(190, 220, 255), Font = BOLD, TextSize = 15, Text = "🛡 PARRY", Visible = false }, hud), 8)
local lastParry = 0
local function setBlock(on)
	if blocking == on then
		return
	end
	if on then
		-- a parry is a quick guard, not a held block: it lasts half a second and needs a moment before the next try
		if os.clock() - lastParry < 1.2 then
			return
		end
		lastParry = os.clock()
		local stamp = lastParry
		task.delay(0.5, function()
			if blocking and lastParry == stamp and setBlockRef then
				setBlockRef(false)
			end
		end)
	end
	blocking = on
	blockIcon.Visible = on
	local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
	if hum then
		hum.AutoRotate = not on -- keep facing your aim while blocking, even when backing away
	end
	if on then
		send("block", true)
	end
end
ContextActionService:BindActionAtPriority("VB_Block", function(_, st)
	if st == Enum.UserInputState.Begin then
		if state.inRaid and not overlay.Visible then
			setBlock(true)
		end
	end
	return Enum.ContextActionResult.Sink
end, true, Enum.ContextActionPriority.High.Value, Enum.KeyCode.LeftShift, Enum.KeyCode.ButtonL2)
player.CharacterAdded:Connect(function()
	blocking = true
	setBlock(false)
end)
setBlockRef = setBlock
ContextActionService:SetTitle("VB_Block", "Parry")
ContextActionService:SetPosition("VB_Block", UDim2.new(1, -150, 1, -230))

-- dodge roll: a quick dash with a moment of invulnerability
-- roll animation: the body tucks down and flips once. Played for you at once, and for other players when the server says so.
local function rollAnim(char, sign)
	local lower = char and char:FindFirstChild("LowerTorso")
	local joint = lower and lower:FindFirstChild("Root")
	if not (joint and joint:IsA("Motor6D")) then
		return
	end
	local t0 = os.clock()
	local conn
	conn = RunService.Stepped:Connect(function()
		local a = (os.clock() - t0) / 0.42
		if a >= 1 or not joint.Parent then
			conn:Disconnect()
			return
		end
		joint.Transform = CFrame.new(0, -1.2 * math.sin(a * math.pi), 0) * CFrame.Angles(-sign * a * 2 * math.pi, 0, 0)
	end)
end
ContextActionService:BindAction("VB_Dodge", function(_, st)
	if st ~= Enum.UserInputState.Begin or overlay.Visible or extracting then
		return Enum.ContextActionResult.Pass
	end
	local char = player.Character
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if not (hrp and hum and hum.Health > 0) or os.clock() - lastDodge < DODGE_CD then
		return Enum.ContextActionResult.Sink
	end
	lastDodge = os.clock()
	setBlock(false)
	send("dodge")
	local dir = hum.MoveDirection.Magnitude > 0.1 and hum.MoveDirection or -hrp.CFrame.LookVector
	dir = Vector3.new(dir.X, 0, dir.Z).Unit
	local att = Instance.new("Attachment")
	att.Parent = hrp
	local lv = Instance.new("LinearVelocity")
	lv.Attachment0 = att
	lv.RelativeTo = Enum.ActuatorRelativeTo.World
	lv.VelocityConstraintMode = Enum.VelocityConstraintMode.Plane
	lv.PrimaryTangentAxis = Vector3.xAxis
	lv.SecondaryTangentAxis = Vector3.zAxis
	lv.PlaneVelocity = Vector2.new(dir.X, dir.Z) * 42
	rollAnim(char, dir:Dot(hrp.CFrame.LookVector) < -0.2 and -1 or 1)
	lv.MaxForce = 1e6
	lv.Parent = hrp
	task.delay(0.22, function()
		lv:Destroy()
		att:Destroy()
	end)
	sSwing:Play()
	local cam = workspace.CurrentCamera
	cam.FieldOfView = 78
	TweenService:Create(cam, TweenInfo.new(0.45, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { FieldOfView = 70 }):Play()
	if tutEvent then
		tutEvent("dodge")
	end
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.C, Enum.KeyCode.ButtonL3)
ContextActionService:SetTitle("VB_Dodge", "Dodge")
ContextActionService:SetPosition("VB_Dodge", UDim2.new(1, -230, 1, -230))

-- "DODGED!" / "PARRY!" / "BLOCKED" pop-ups
local combatLbl = text(hud, "", 34, C.gold, TITLE, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.4), Size = UDim2.fromOffset(400, 44), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.2, TextTransparency = 1 })
local flash = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(255, 220, 120), BackgroundTransparency = 1, BorderSizePixel = 0 }, hud)
Remotes:WaitForChild("Combat").OnClientEvent:Connect(function(kind, who)
	if kind == "roll" then
		if typeof(who) == "Instance" and who:IsA("Player") and who ~= player then
			rollAnim(who.Character, 1)
		end
		return
	end
	if kind == "combo" then
		-- a combo landed
		combatLbl.Text, combatLbl.TextColor3, combatLbl.TextTransparency = string.upper(tostring(who)) .. "!", Color3.fromRGB(255, 225, 90), 0
		combatLbl.TextSize = 32
		TweenService:Create(combatLbl, TweenInfo.new(1.1, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { TextTransparency = 1 }):Play()
		return
	end
	local bad = ({ stun = "STUNNED", burn = "BURNING  ·  a potion puts it out", pois = "POISONED  ·  a potion cures it", toxic = "TOXIC BLAST!" })[kind]
	if bad then
		combatLbl.Text, combatLbl.TextColor3, combatLbl.TextTransparency = bad, Color3.fromRGB(255, 110, 90), 0
		combatLbl.TextSize = 26
		TweenService:Create(combatLbl, TweenInfo.new(1.2, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { TextTransparency = 1 }):Play()
		return
	end
	local info = ({ parry = { "PARRY!  ·  next hit deals double damage", Color3.fromRGB(255, 215, 90) }, dodge = { "DODGED!", Color3.fromRGB(140, 220, 255) }, block = { "BLOCKED", Color3.fromRGB(180, 200, 230) } })[kind]
	if not info then
		return
	end
	combatLbl.Text, combatLbl.TextColor3, combatLbl.TextTransparency = info[1], info[2], 0
	combatLbl.TextSize = kind == "parry" and 38 or 28
	TweenService:Create(combatLbl, TweenInfo.new(0.9, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { TextTransparency = 1 }):Play()
	if kind == "parry" then
		flash.BackgroundTransparency = 0.6
		TweenService:Create(flash, TweenInfo.new(0.35), { BackgroundTransparency = 1 }):Play()
		sHit:Play()
	end
	if tutEvent then
		tutEvent(kind)
	end
end)
end box() end

---------------------------------------------------------------- new adventurer guide: a step-by-step quest for first-time players
do local box = function() -- its own box: one Roblox script may hold only 200 values at the top
local TUT = {
	{ "Visit the Adventure Table", "Walk along the red carpet to the glowing table and press E (on a phone, tap the prompt)." },
	{ "Practice on the dummy", "Walk to the Training Dummy and left-click to attack it." },
	{ "Dodge roll", "Press C to roll. You can't be hit while rolling." },
	{ "Start your first run", "At the Adventure Table: CONTINUE CAMPAIGN (Floor 1)." },
	{ "Slay a monster", "Click to attack. Abilities: F, G and V." },
	{ "Parry an attack", "When a monster flashes a red !, tap Shift just before the hit lands. Too early or too late and you take the hit." },
	{ "Grab some loot", "Open a chest or body with E. Press R to take everything." },
	{ "Escape alive", "Find a BLUE portal (Sanctuaries on every 3rd floor have one) and step in to extract." },
}
local tutBox = corner(new("Frame", { Position = UDim2.new(0, 14, 0.3, 0), Size = UDim2.fromOffset(300, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundColor3 = C.panel, BackgroundTransparency = 0.1, Visible = false }, hud), 10)
stroke(tutBox, C.gold, 1.5)
pad(tutBox, 10)
new("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder }, tutBox)
local tutHead = text(tutBox, "", 13, C.gold, BOLD, { LayoutOrder = 1 })
local tutTitle = text(tutBox, "", 18, C.text, TITLE, { LayoutOrder = 2 })
local tutText = text(tutBox, "", 13, C.muted, BODY, { LayoutOrder = 3 })
local tutBarBack = corner(new("Frame", { Size = UDim2.new(1, 0, 0, 5), BackgroundColor3 = Color3.fromRGB(40, 34, 22), BorderSizePixel = 0, LayoutOrder = 4 }, tutBox), 3)
local tutBar = corner(new("Frame", { Size = UDim2.fromScale(0, 1), BackgroundColor3 = C.gold, BorderSizePixel = 0 }, tutBarBack), 3)
local tutSkip = btn(tutBox, "Skip guide", nil, function()
	send("tut", 99)
end)
tutSkip.LayoutOrder = 5
tutSkip.Size = UDim2.fromOffset(0, 24)
tutSkip.TextSize = 12
local tutBase = {}
local tutSent, tutSentAt = 0, 0
local function tutStep()
	return (state.tut or 0) + 1
end
local function tutDone(n)
	if n == tutStep() and (tutSent < n or os.clock() - tutSentAt > 3) then
		local fresh = tutSent < n
		tutSent, tutSentAt = n, os.clock()
		if not fresh then
			send("tut", n)
			return
		end
		send("tut", n)
		showBanner("✔ " .. TUT[n][1], C.green)
	end
end
function tutEvent(kind)
	local n = tutStep()
	if (n == 2 and kind == "dummy") or (n == 3 and kind == "dodge") or (n == 6 and (kind == "parry" or kind == "block")) then
		tutDone(n)
	end
end
local function tutUpdate()
	if firstState then
		return
	end
	local n = tutStep()
	if n > #TUT then
		tutBox.Visible = false
		return
	end
	if tutBase.n ~= n then
		tutBase = { n = n, kills = state.kills or 0, extracts = state.extracts or 0, bag = #(state.bag or {}), raid = state.inRaid }
	end
	tutBox.Visible = not overlay.Visible
	tutHead.Text = "NEW ADVENTURER  ·  STEP " .. n .. " / " .. #TUT
	tutTitle.Text = TUT[n][1]
	tutText.Text = TUT[n][2]
	tutBar.Size = UDim2.fromScale((n - 1) / #TUT, 1)
	-- automatic checks
	if (n == 2 or n == 3) and state.inRaid then
		tutDone(n) -- went straight into a dungeon: don't leave the guide stuck on the hall's steps
	elseif n == 1 and overlay.Visible and view == "menu" and Items.station == "Play" and not state.inRaid then
		tutDone(1)
	elseif n == 4 and state.inRaid then
		tutDone(4)
	elseif n == 5 and (state.kills or 0) > tutBase.kills then
		tutDone(5)
	elseif n == 7 and state.inRaid and (not tutBase.raid or #(state.bag or {}) > tutBase.bag) then
		if not tutBase.raid then
			tutBase.raid, tutBase.bag = true, #(state.bag or {})
		elseif #(state.bag or {}) > tutBase.bag then
			tutDone(7)
		end
	elseif n == 8 and (state.extracts or 0) > tutBase.extracts then
		tutDone(8)
	end
end

ContextActionService:BindAction("VB_Menu", function(_, st)
	if st == Enum.UserInputState.Begin then
		toggleMenu()
	end
	return Enum.ContextActionResult.Sink
end, false, Enum.KeyCode.Tab, Enum.KeyCode.M, Enum.KeyCode.I, Enum.KeyCode.ButtonSelect)

ContextActionService:BindAction("VB_TakeAll", function(_, st)
	if st == Enum.UserInputState.Begin and state.loot then
		send("takeall")
		return Enum.ContextActionResult.Sink
	end
	return Enum.ContextActionResult.Pass
end, false, Enum.KeyCode.R, Enum.KeyCode.ButtonA)

-- walking up to a place in the hall and using it opens that place's pages
ProximityPromptService.PromptTriggered:Connect(function(pp)
	local station = Items.Stations[pp.Name]
	if station and not state.inRaid then
		Items.station = pp.Name
		Items.stationAt = pp.Parent and pp.Parent:IsA("BasePart") and pp.Parent.Position or nil
		tab = station.tabs[1]
		view = "menu"
		render()
	end
end)
-- and walking away closes them again
RunService.Heartbeat:Connect(function()
	if view == "menu" and Items.station and Items.stationAt and not state.inRaid then
		local hrp = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
		if hrp and (hrp.Position - Items.stationAt).Magnitude > 26 then
			closeOverlay()
		end
	end
end)

---------------------------------------------------------------- camera: third person with a free mouse cursor (T switches to first person)
local UserGameSettings = UserSettings():GetService("UserGameSettings")
local function applyCameraMode()
	if thirdPerson then
		player.CameraMode = Enum.CameraMode.Classic
		player.CameraMaxZoomDistance = 18
		player.CameraMinZoomDistance = 6
	else
		player.CameraMinZoomDistance = 0.5
		player.CameraMaxZoomDistance = 0.5
	end
end
applyCameraMode()
-- camera rule: dungeons are first person, Hunters are third person only, the lobby uses your own choice (T)
local function wantThird()
	if state.inRaid then
		return state.hunter and true or false
	end
	return settings.cam ~= false
end
local function syncCamera()
	local want = wantThird()
	if thirdPerson ~= want then
		thirdPerson = want
		applyCameraMode()
	end
end
ContextActionService:BindAction("VB_Camera", function(_, st)
	if st == Enum.UserInputState.Begin then
		if state.inRaid then
			msgLabel.Text = state.hunter and "Hunters play in third person." or "Dungeons are first person."
		else
			settings.cam = not thirdPerson
			syncCamera()
			send("settings", settings)
		end
	end
	return Enum.ContextActionResult.Sink
end, false, Enum.KeyCode.T)

---------------------------------------------------------------- atmosphere: living light, real shadows near you, camera feel
local shakeUntil, shakePower = 0, 0
local nearLights = {}
task.spawn(function()
	while true do
		task.wait(0.4)
		local cam = workspace.CurrentCamera
		local cp = cam.CFrame.Position
		local list = {}
		for _, l in ipairs(CollectionService:GetTagged("VBLight")) do
			local pr = l.Parent
			if pr and pr:IsA("BasePart") then
				local d = (pr.Position - cp).Magnitude
				if d < 70 then
					table.insert(list, { l = l, d = d, base = l:GetAttribute("Base") or 1, seed = pr.Position.X * 0.37 + pr.Position.Z * 0.11 })
				elseif l.Shadows then
					l.Shadows = false
				end
			end
		end
		table.sort(list, function(a, b)
			return a.d < b.d
		end)
		for i, e in ipairs(list) do
			local want = settings.fx and i <= 4
			if e.l.Shadows ~= want then
				e.l.Shadows = want
			end
		end
		nearLights = list
	end
end)
CollectionService:GetInstanceAddedSignal("VBMist"):Connect(function(e)
	e.Enabled = settings.fx
end)
RunService:BindToRenderStep("VB_Feel", Enum.RenderPriority.Camera.Value + 1, function()
	local cam = workspace.CurrentCamera
	local t = os.clock()
	-- torches and lanterns flicker
	for _, e in ipairs(nearLights) do
		if e.l.Parent then
			e.l.Brightness = e.base * (0.86 + 0.2 * math.noise(t * 3.2, e.seed))
		end
	end
	fogPart.CFrame = CFrame.new(cam.Focus.Position + Vector3.new(0, 2.5, 0))
	-- weight: heavy footsteps bob the view in first person, and swings jolt the camera
	local fhum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
	if fhum then
		local moving = fhum.MoveDirection.Magnitude > 0.1 and fhum.Health > 0 and not thirdPerson
		local goal = moving and Vector3.new(math.cos(t * 4.2) * 0.07, math.abs(math.sin(t * 4.2)) * -0.16, 0) or Vector3.zero
		-- first person looks out from the eyes. Roblox puts the camera at a fixed height whatever the avatar, so tall avatars
		-- looked out of their chest and short ones from above their head: measure where this avatar's eyes are (while it
		-- stands upright and still) and move the camera there, and forward from the middle of the head to the face
		local head, hrp = player.Character:FindFirstChild("Head"), fhum.RootPart
		if not thirdPerson and head and hrp and head:IsA("BasePart") then
			if fhum.MoveDirection.Magnitude < 0.1 and fhum.Health > 0 and fhum.FloorMaterial ~= Enum.Material.Air and head.CFrame.UpVector.Y > 0.96 then
				local eye = hrp.CFrame:PointToObjectSpace(head.Position).Y + head.Size.Y * 0.12 - (1.5 + (hrp.Size.Y - 2) / 2)
				eye = math.clamp(eye, -1.5, 3)
				if math.abs((fhum:GetAttribute("EyeY") or 99) - eye) > 0.03 then
					fhum:SetAttribute("EyeY", eye)
				end
			end
			goal += Vector3.new(0, fhum:GetAttribute("EyeY") or 0, -0.7)
		end
		fhum.CameraOffset = fhum.CameraOffset:Lerp(goal, 0.2)
	end
	local sk = (t - swingKick) / 0.3
	if sk >= 0 and sk < 1 and cam.CameraType == Enum.CameraType.Custom then
		cam.CFrame *= CFrame.Angles(0, 0, math.sin(sk * math.pi * 2) * 0.007) -- a slight roll only: never pushes your aim down
	end
	if t < shakeUntil and cam.CameraType == Enum.CameraType.Custom then
		local k = shakePower * (shakeUntil - t) / 0.25 * 0.02
		cam.CFrame *= CFrame.Angles(math.noise(t * 40, 1) * k, math.noise(t * 40, 2) * k, math.noise(t * 40, 3) * k)
	end
end)

---------------------------------------------------------------- per frame
local lastHealth
RunService.RenderStepped:Connect(function(dt)
	if holding then
		tryAttack()
	end
	tutUpdate()
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	-- the mouse cursor stays free: right-click drag turns the camera, your character turns toward where you attack
	if hum and UserGameSettings.RotationType ~= Enum.RotationType.MovementRelative then
		UserGameSettings.RotationType = Enum.RotationType.MovementRelative
	end
	if hum then
		local h, m = math.max(0, hum.Health), math.max(1, hum.MaxHealth)
		hpBar.Size = UDim2.fromScale(h / m, 1)
		-- the pale "ghost" bar drains slowly behind the real one so you can see how hard you were hit
		local g = hpGhost.Size.X.Scale
		hpGhost.Size = UDim2.fromScale(g > h / m and math.max(h / m, g - dt * 0.35) or h / m, 1)
		for _, sh in ipairs(shimmer) do
			if sh.stroke.Parent then
				sh.stroke.Transparency = 0.25 + 0.25 * math.sin(os.clock() * 4)
			end
		end
		hpText.Text = math.floor(h) .. " / " .. math.floor(m)
		if lastHealth and h < lastHealth - 0.5 then
			shakeUntil, shakePower = os.clock() + 0.25, math.clamp((lastHealth - h) / m * 4, 0.15, 1)
			vignette.BackgroundTransparency = 0.2
		end
		lastHealth = h
		local low = state.inRaid and h / m < 0.3
		local target = low and (0.45 + 0.15 * math.sin(os.clock() * 5)) or 1
		vignette.BackgroundTransparency = math.min(target, vignette.BackgroundTransparency + dt * 1.5)
	end
	potChip.Text = "🧪 " .. state.pot
	lvlChip.Text = tostring(state.level or 1)
	xpBar.Size = UDim2.fromScale(math.clamp((state.xp or 0) / math.max(1, state.xpNext or 100), 0, 1), 1)
	carry.Visible = state.inRaid
	if state.inRaid and os.clock() < protectUntil then
		msgLabel.Text = "Spawn protection: " .. math.ceil(protectUntil - os.clock()) .. "s"
	elseif msgLabel.Text:sub(1, 16) == "Spawn protection" then
		msgLabel.Text = ""
	end
	for name, r in pairs(partyRows) do
		local pl = Players:FindFirstChild(name)
		local h = pl and pl.Character and pl.Character:FindFirstChildOfClass("Humanoid")
		r.fill.Size = UDim2.fromScale(h and math.clamp(h.Health / math.max(1, h.MaxHealth), 0, 1) or 0, 1)
	end
	bagChip.Text = "🎒 " .. #state.bag .. "/" .. Items.BAG_MAX
	abilityBar.Visible = state.inRaid
	for i = 1, 3 do
		local ab = Items.Abilities[(state.loadout or {})[i] or ""]
		local c = abChips[i]
		if not state.hunter and state.level < Items.SLOT_LEVELS[i] then
			c.Text = "[" .. KEYS[i] .. "] Lv " .. Items.SLOT_LEVELS[i]
			c.TextColor3 = C.muted
		elseif not ab then
			c.Text = "[" .. KEYS[i] .. "] empty"
			c.TextColor3 = C.muted
		else
			local left = abilityReady[i] - os.clock()
			c.Text = left > 0 and (ab.name .. "  " .. math.ceil(left) .. "s") or ("[" .. KEYS[i] .. "] " .. ab.name)
			c.TextColor3 = left > 0 and C.muted or C.gold
			abFill[i].Size = UDim2.fromScale(math.clamp(left / abTotal[i], 0, 1), 1)
		end
	end
	bagChip.Visible = state.inRaid

	local t = workspace:GetServerTimeNow()
	if state.inRaid and state.area then
		dName.Text = state.area.name
		if state.hunter then
			dName.Text = "HUNTING · " .. state.area.name
			dTimer.Text = "You are a " .. state.hunter .. ". Monsters ignore you. Find and kill the players!"
			dTimer.TextColor3 = Color3.fromRGB(255, 110, 100)
		elseif state.area.sanctuary then
			dTimer.Text = "Safe. Shop, then BLUE portal to extract or RED to go deeper"
			dTimer.TextColor3 = C.green
		elseif state.area.trial then
			dTimer.Text = "Clear every wave. Take the BLUE portal when a reward opens it"
			dTimer.TextColor3 = Color3.fromRGB(255, 190, 90)
		elseif state.area.story then
			dTimer.Text = "Defeat the boss in the far corner, then take the RED portal"
			dTimer.TextColor3 = C.text
		else
			local remain = (workspace:GetAttribute(state.area.endKey or "") or t) - t
			dTimer.Text = "Collapses in " .. fmtTime(remain)
			dTimer.TextColor3 = remain < 120 and Color3.fromRGB(255, 110, 90) or C.text
		end
	else
		dName.Text = "The Lobby"
		dTimer.Text = "Walk to the Adventure Table to play"
		dTimer.TextColor3 = C.muted
	end
	for id, label in pairs(dungeonTimers) do
		local remain = (workspace:GetAttribute("End_" .. id) or t) - t
		local count = workspace:GetAttribute("Count_" .. id .. "_b" .. (state.bracket or 1)) or 0
		label.Text = (remain < 90 and "Collapsing, wait for the next one" or ("Collapses in " .. fmtTime(remain))) .. "   ·   Players inside: " .. count
	end

	-- compass
	if state.inRaid then
		local look = workspace.CurrentCamera.CFrame.LookVector
		local heading = math.deg(math.atan2(look.X, -look.Z)) % 360
		local dirs = { "N", "NE", "E", "SE", "S", "SW", "W", "NW" }
		local i = math.floor(heading / 45 + 0.5) % 8
		compass.Text = dirs[(i - 1) % 8 + 1] .. "     <font color=\"#d9a441\">" .. dirs[i + 1] .. "</font>     " .. dirs[(i + 1) % 8 + 1]
	else
		compass.Text = ""
	end
	for _, pv in ipairs(previews) do
		if pv.vp.Parent then
			pv.angle += dt * 0.7
			pv.model:PivotTo(CFrame.Angles(0, pv.angle, 0) * pv.base)
		end
	end
	local cHit = os.clock() < hitUntil and Color3.fromRGB(255, 80, 80) or Color3.new(1, 1, 1)
	for _, f in ipairs(crossParts) do
		f.BackgroundColor3 = cHit
	end
	syncCamera()
	cross.Visible = not overlay.Visible and not thirdPerson

	-- first-person weapon with a swing
	if vm then
		local cam = workspace.CurrentCamera
		local alive = hum and hum.Health > 0
		local firstPerson = (cam.CFrame.Position - cam.Focus.Position).Magnitude < 2
		swing = math.max(0, swing - dt * 4)
		local bob = 0
		if hum and hum.MoveDirection.Magnitude > 0.1 then
			bob = math.sin(os.clock() * 9) * 0.04
		end
		local p = math.clamp((os.clock() - swingStart) / swingDur, 0, 1)
		vm:PivotTo(cam.CFrame * weaponPose(vmKind, p, slashDir, bob))
		local visible = alive and firstPerson and not overlay.Visible
		for _, part in ipairs(vm:GetDescendants()) do
			if part:IsA("BasePart") then
				part.LocalTransparencyModifier = visible and 0 or 1
			end
		end
	end
end)

---------------------------------------------------------------- settings + tips
local TIPS = {
	"Tip: you can't hold block. Tap Shift just before a hit lands to PARRY it.",
	"Tip: dodge roll with C. You can't be hit while rolling.",
	"Tip: BLUE portals get you out with your loot. RED portals take you deeper.",
	"Tip: Sanctuaries on every 3rd campaign floor have a shop and a way out.",
	"Tip: press R in a loot window to take everything.",
	"Tip: daily quests reset every day. Check the Quests tab for free gold.",
	"Tip: the Blacksmith turns materials into upgrades. Don't sell your Iron Ore!",
	"Tip: higher item level = stronger gear. Go deeper for better loot.",
	"Tip: abilities unlock at levels 1, 5 and 15. Swap them at the Mirror in the hall.",
	"Tip: in raids, gear you bring is lost if you die. Campaign deaths keep your equipped gear.",
}
local tipLabel = text(hud, "", 14, Color3.fromRGB(220, 210, 190), BODY, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -176), Size = UDim2.fromOffset(640, 20), AutomaticSize = Enum.AutomaticSize.None, TextXAlignment = Enum.TextXAlignment.Center, TextStrokeTransparency = 0.4, TextTransparency = 1 })
task.spawn(function()
	local i = math.random(1, #TIPS)
	while true do
		task.wait(50)
		if settings.tips and not overlay.Visible then
			i = i % #TIPS + 1
			tipLabel.Text = TIPS[i]
			TweenService:Create(tipLabel, TweenInfo.new(0.6), { TextTransparency = 0 }):Play()
			task.wait(9)
			TweenService:Create(tipLabel, TweenInfo.new(0.8), { TextTransparency = 1 }):Play()
		end
	end
end)
function applySettings()
	sfxGroup.Volume = settings.sfx
	Lighting.ExposureCompensation = -0.3 + (settings.bright or 0.6) * 1.6 - (state.inRaid and 0 or 0.75) -- the hall has many lamps
	bloom.Enabled, dof.Enabled, cc.Enabled = settings.fx, settings.fx, settings.fx
	fogEm.Enabled, dustEm.Enabled, cine.Visible = settings.fx, settings.fx, settings.fx
	for _, e in ipairs(CollectionService:GetTagged("VBMist")) do
		e.Enabled = settings.fx
	end
	syncCamera()
end
end box() end
local settingsLoaded = false
Remotes:WaitForChild("State").OnClientEvent:Connect(function(s)
	if s.settings and not settingsLoaded then
		settingsLoaded = true
		for k, v in pairs(s.settings) do
			settings[k] = v
		end
		applySettings()
	end
end)

workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(function()
	fitWindow()
	if overlay.Visible then
		render()
	end
end)
render()
send("sync")
