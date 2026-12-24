-- >>> EXTRAS (made by roblox-games/extras/inject.py, don't edit here)
task.spawn(function() -- EXTRAS: the level button, quests, trails, pets and top 10. Made in roblox-games/extras, put in by inject.py
	local CFG = { button = UDim2.new(1, -122, 0, 8) }
	local Players, RS, RunService = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService")
	local me = Players.LocalPlayer
	local remote = RS:WaitForChild("Extras", 60)
	if not remote then return end
	local rgb = Color3.fromRGB
	local TRAILS = { { "Sunset", 2, rgb(255, 150, 60), rgb(255, 80, 140) }, { "Ocean", 4, rgb(60, 200, 255), rgb(40, 90, 230) }, { "Lime", 6, rgb(190, 255, 80), rgb(40, 190, 90) }, { "Candy", 9, rgb(255, 170, 220), rgb(170, 120, 255) }, { "Ice", 12, rgb(230, 250, 255), rgb(120, 200, 255) }, { "Fire", 16, rgb(255, 220, 70), rgb(240, 50, 20) }, { "Galaxy", 20, rgb(190, 110, 255), rgb(40, 30, 140) }, { "Rainbow", 25 } }
	-- name, level, body, belly, extra bits: ears, wings, horns, leaf, crown
	local PETS = { { "Bean", 3, rgb(120, 210, 90), rgb(210, 245, 170), "leaf" }, { "Puff", 5, rgb(245, 245, 255), rgb(255, 215, 230), "ears" }, { "Ember", 7, rgb(255, 120, 50), rgb(255, 215, 110), "horns" }, { "Frosty", 10, rgb(130, 210, 255), rgb(235, 250, 255), "horns" }, { "Buzz", 14, rgb(255, 205, 50), rgb(60, 45, 40), "wings" }, { "Moony", 18, rgb(120, 100, 210), rgb(215, 205, 255), "ears" }, { "Goldie", 22, rgb(255, 200, 60), rgb(255, 240, 180), "crown" }, { "Cosmo", 30, rgb(60, 40, 120), rgb(255, 110, 230), "wings" } }
	local st, top, page, open = nil, {}, "quests", false
	local INK, CARD, HOT, GREEN, WHITE = rgb(24, 22, 38), rgb(44, 41, 66), rgb(255, 181, 46), rgb(63, 190, 110), Color3.new(1, 1, 1)
	local gui = Instance.new("ScreenGui")
	gui.Name, gui.ResetOnSpawn, gui.DisplayOrder = "Extras", false, 20
	gui.Parent = me:WaitForChild("PlayerGui")
	local function mk(class, parent, props) local o = Instance.new(class) for k, v in pairs(props) do o[k] = v end o.Parent = parent return o end
	local function round(o, r) mk("UICorner", o, { CornerRadius = UDim.new(0, r or 10) }) return o end
	local function text(parent, t, x, y, w, h, size, props)
		local o = mk("TextLabel", parent, { BackgroundTransparency = 1, Position = UDim2.fromOffset(x, y), Size = UDim2.fromOffset(w, h), Font = Enum.Font.GothamBold, TextSize = size, TextColor3 = WHITE, Text = t, TextWrapped = true })
		for k, v in pairs(props or {}) do o[k] = v end
		return o
	end
	local LEFT = Enum.TextXAlignment.Left
	local openBtn = round(mk("TextButton", gui, { Name = "ExtrasButton", Size = UDim2.fromOffset(110, 36), Position = CFG.button, BackgroundColor3 = HOT, TextColor3 = INK, Font = Enum.Font.GothamBlack, TextSize = 15, Text = "⭐ Level 1" }), 8)
	local toast = round(mk("TextLabel", gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 88), Size = UDim2.fromOffset(360, 40), BackgroundColor3 = INK, BackgroundTransparency = 0.1, TextColor3 = rgb(255, 225, 120), Font = Enum.Font.GothamBlack, TextSize = 17, TextWrapped = true, Visible = false, Text = "" }), 12)
	local queue, showing = {}, false
	local function say(t)
		table.insert(queue, t)
		if showing then return end
		showing = true
		task.spawn(function() while #queue > 0 do toast.Text = table.remove(queue, 1) toast.Visible = true task.wait(3) end toast.Visible, showing = false, false end)
	end
	local win = round(mk("Frame", gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(440, 330), BackgroundColor3 = INK, BackgroundTransparency = 0.03, Visible = false }), 16)
	mk("UIStroke", win, { Color = HOT, Thickness = 2, Transparency = 0.3 })
	local s1, s2 = mk("UIScale", win, {}), mk("UIScale", toast, {})
	local cam = workspace.CurrentCamera
	local function fit() local v = cam.ViewportSize s1.Scale = math.min(1.25, (v.X - 16) / 440, (v.Y - 70) / 330) s2.Scale = math.min(1, (v.X - 16) / 360) end
	cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit) fit()

	-- a pet, made from balls. feet at 0
	local function petParts(p)
		local l = { { 0, 0.9, 0, 1.7, 1.55, 1.5, p[3] }, { 0, 0.72, -0.32, 1.15, 1.05, 1.05, p[4] }, { 0.42, 0.2, -0.2, 0.5, 0.4, 0.6, p[3] }, { -0.42, 0.2, -0.2, 0.5, 0.4, 0.6, p[3] } }
		for _, s in ipairs({ -1, 1 }) do
			table.insert(l, { s * 0.36, 1.16, -0.62, 0.36, 0.44, 0.24, WHITE }) table.insert(l, { s * 0.34, 1.16, -0.72, 0.2, 0.28, 0.14, rgb(25, 20, 35) })
			if p[5] == "ears" then table.insert(l, { s * 0.5, 1.8, 0, 0.4, 0.9, 0.3, p[3] }) elseif p[5] == "horns" then table.insert(l, { s * 0.42, 1.72, 0, 0.26, 0.55, 0.26, p[4] }) elseif p[5] == "wings" then table.insert(l, { s * 1.05, 1.25, 0.25, 0.9, 0.7, 0.14, p[4], 0.3 }) end
		end
		if p[5] == "leaf" then table.insert(l, { 0.2, 1.85, 0, 0.75, 0.2, 0.4, rgb(70, 170, 60) }) elseif p[5] == "crown" then for i = 0, 4 do local a = i * 1.257 table.insert(l, { math.sin(a) * 0.4, 1.7, math.cos(a) * 0.4, 0.22, 0.5, 0.22, rgb(255, 225, 90) }) end end
		return l
	end
	local function petModel(p, parent)
		local m, at = Instance.new("Model"), {}
		for _, q in ipairs(petParts(p)) do
			local o = mk("Part", m, { Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.SmoothPlastic, Size = Vector3.new(q[4], q[5], q[6]), Color = q[7], Transparency = q[8] or 0, CFrame = CFrame.new(q[1], q[2], q[3]) })
			mk("SpecialMesh", o, { MeshType = Enum.MeshType.Sphere })
			at[o] = CFrame.new(q[1], q[2], q[3])
		end
		m.Name = "ExtraPet"
		m.Parent = parent
		return m, at
	end

	-- the window
	local body
	local function draw()
		if body then body:Destroy() end
		body = mk("Frame", win, { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1 })
		if not st then text(body, "Loading...", 0, 130, 440, 40, 20) return end
		text(body, "⭐ LEVEL " .. st.level, 14, 8, 200, 28, 21, { TextXAlignment = LEFT, Font = Enum.Font.GothamBlack, TextColor3 = rgb(255, 225, 120) })
		text(body, st.have .. " / " .. st.need, 210, 10, 170, 22, 13, { TextXAlignment = Enum.TextXAlignment.Right })
		local bar = round(mk("Frame", body, { Position = UDim2.fromOffset(14, 38), Size = UDim2.fromOffset(412, 10), BackgroundColor3 = CARD }), 5)
		round(mk("Frame", bar, { Size = UDim2.fromScale(math.clamp(st.have / st.need, 0.02, 1), 1), BackgroundColor3 = HOT }), 5)
		round(mk("TextButton", body, { Position = UDim2.fromOffset(394, 5), Size = UDim2.fromOffset(34, 30), BackgroundColor3 = rgb(210, 60, 70), TextColor3 = WHITE, Font = Enum.Font.GothamBlack, TextSize = 17, Text = "X" }), 8).Activated:Connect(function() open = false win.Visible = false end)
		for i, t in ipairs({ { "quests", "QUESTS" }, { "trails", "TRAILS" }, { "pets", "PETS" }, { "top", "TOP 10" } }) do
			round(mk("TextButton", body, { Position = UDim2.fromOffset(14 + (i - 1) * 104, 56), Size = UDim2.fromOffset(100, 32), BackgroundColor3 = page == t[1] and HOT or CARD, TextColor3 = page == t[1] and INK or WHITE, Font = Enum.Font.GothamBlack, TextSize = 14, Text = t[2] }), 8).Activated:Connect(function() page = t[1] draw() end)
		end
		if page == "quests" then
			for i, q in ipairs(st.q) do
				local done = q[2] >= q[3]
				local f = round(mk("Frame", body, { Position = UDim2.fromOffset(14, 98 + (i - 1) * 62), Size = UDim2.fromOffset(412, 56), BackgroundColor3 = done and rgb(38, 110, 66) or CARD }), 10)
				text(f, q[1], 12, 6, 280, 22, 16, { TextXAlignment = LEFT })
				text(f, done and "DONE!" or "+" .. q[4] .. " XP", 300, 6, 100, 22, 15, { TextXAlignment = Enum.TextXAlignment.Right, TextColor3 = rgb(255, 225, 120) })
				local b = round(mk("Frame", f, { Position = UDim2.fromOffset(12, 35), Size = UDim2.fromOffset(290, 10), BackgroundColor3 = INK }), 5)
				round(mk("Frame", b, { Size = UDim2.fromScale(math.clamp(q[2] / q[3], 0.01, 1), 1), BackgroundColor3 = GREEN }), 5)
				text(f, math.floor(q[2]) .. " / " .. q[3], 308, 30, 92, 20, 13, { TextXAlignment = Enum.TextXAlignment.Right })
			end
			text(body, "New quests every day. Day " .. st.days .. " in a row: come back tomorrow for +" .. 40 * math.min(st.days + 1, 7) .. " XP", 14, 290, 412, 30, 13, { TextColor3 = rgb(200, 195, 225) })
		elseif page == "top" then
			if #top == 0 then text(body, "Nobody is on the board yet. Be the first!", 14, 160, 412, 40, 17) end
			for i, q in ipairs(top) do
				local c = i == 1 and rgb(255, 215, 70) or i == 2 and rgb(215, 225, 240) or i == 3 and rgb(235, 160, 100) or WHITE
				local x, y = i <= 5 and 14 or 224, 100 + (i - 1) % 5 * 43
				local f = round(mk("Frame", body, { Position = UDim2.fromOffset(x, y), Size = UDim2.fromOffset(202, 38), BackgroundColor3 = CARD }), 8)
				text(f, i .. ". " .. q[1], 8, 4, 128, 30, 13, { TextXAlignment = LEFT, TextColor3 = c, TextTruncate = Enum.TextTruncate.AtEnd, TextWrapped = false })
				text(f, "Lv " .. q[2], 138, 4, 58, 30, 14, { TextColor3 = c })
			end
		else
			local list, what = page == "trails" and TRAILS or PETS, page == "trails" and "trail" or "pet"
			for i, q in ipairs(list) do
				local own, on = st.level >= q[2], st[what] == i
				local b = round(mk("TextButton", body, { Position = UDim2.fromOffset(14 + (i - 1) % 4 * 104, 98 + math.floor((i - 1) / 4) * 104), Size = UDim2.fromOffset(100, 98), BackgroundColor3 = on and rgb(70, 60, 130) or CARD, Text = "", AutoButtonColor = own }), 10)
				if on then mk("UIStroke", b, { Color = HOT, Thickness = 2.5, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) end
				if page == "trails" then
					local f = round(mk("Frame", b, { Position = UDim2.fromOffset(10, 16), Size = UDim2.fromOffset(80, 28), BackgroundColor3 = WHITE, BackgroundTransparency = own and 0 or 0.55 }), 14)
					mk("UIGradient", f, { Color = q[3] and ColorSequence.new(q[3], q[4]) or ColorSequence.new({ ColorSequenceKeypoint.new(0, rgb(255, 70, 70)), ColorSequenceKeypoint.new(0.33, rgb(255, 225, 60)), ColorSequenceKeypoint.new(0.66, rgb(60, 220, 130)), ColorSequenceKeypoint.new(1, rgb(80, 120, 255)) }) })
				else
					local v = mk("ViewportFrame", b, { Position = UDim2.fromOffset(16, 0), Size = UDim2.fromOffset(68, 60), BackgroundTransparency = 1, Ambient = rgb(190, 190, 200), LightColor = WHITE, LightDirection = Vector3.new(-1, -2, 1), ImageTransparency = own and 0 or 0.55 })
					petModel(q, v)
					v.CurrentCamera = mk("Camera", v, { FieldOfView = 30, CFrame = CFrame.lookAt(Vector3.new(1.6, 1.9, -4.8), Vector3.new(0, 0.95, 0)) })
				end
				text(b, q[1], 2, 56, 96, 20, 14)
				text(b, on and "ON" or own and "Tap to use" or "🔒 Level " .. q[2], 2, 75, 96, 18, 12, { TextColor3 = on and rgb(130, 255, 160) or rgb(200, 195, 225) })
				b.Activated:Connect(function() if not own then say("Reach level " .. q[2] .. " to get " .. q[1]) return end st[what] = on and 0 or i remote:FireServer(what, st[what]) draw() end)
			end
		end
	end
	openBtn.Activated:Connect(function() open = not open win.Visible = open if open then draw() end end)
	local On = {}
	function On.me(s) st = s openBtn.Text = "⭐ Level " .. s.level if open then draw() end end
	function On.top(t) top = t if open and page == "top" then draw() end end
	function On.up(l, prize) say("⭐ LEVEL " .. l .. "!" .. (prize and "  You got " .. prize or "")) end
	function On.quest(words, n) say("✅ " .. words .. "   +" .. n .. " XP") end
	function On.gift(days, n) say("🎁 Daily gift: +" .. n .. " XP   Day " .. days) end
	remote.OnClientEvent:Connect(function(what, ...) if On[what] then On[what](...) end end)
	task.spawn(function() for _ = 1, 10 do remote:FireServer("hello") task.wait(1.5) if st then break end end end)

	-- trails and pets, drawn on this screen for everybody
	local worn = {} -- player -> { char, trail, pet, tm, m, at, cf }
	local rainbow = ColorSequence.new({ ColorSequenceKeypoint.new(0, rgb(255, 70, 70)), ColorSequenceKeypoint.new(0.33, rgb(255, 225, 60)), ColorSequenceKeypoint.new(0.66, rgb(60, 220, 130)), ColorSequenceKeypoint.new(1, rgb(80, 120, 255)) })
	local function strip(w) if w.tm then for _, o in ipairs(w.tm) do o:Destroy() end w.tm = nil end if w.m then w.m:Destroy() w.m = nil end end
	local function hidden(plr) return CFG.hide and plr:GetAttribute(CFG.hide) and true or false end -- no trails or pets while hiding would give you away
	local folder = mk("Folder", workspace, { Name = "ExtraPets" })
	local T = 0
	RunService.RenderStepped:Connect(function(dt)
		T += dt
		for plr, w in pairs(worn) do if not plr.Parent then strip(w) worn[plr] = nil end end
		for _, plr in ipairs(Players:GetPlayers()) do
			local root = plr.Character and plr.Character:FindFirstChild("HumanoidRootPart")
			local off = not root or hidden(plr)
			local tr, pe = off and 0 or plr:GetAttribute("XTrail") or 0, off and 0 or plr:GetAttribute("XPet") or 0
			local w = worn[plr] or {}
			worn[plr] = w
			if w.root ~= root or w.trail ~= tr or w.pet ~= pe then
				strip(w)
				w.root, w.trail, w.pet = root, tr, pe
				if TRAILS[tr] then
					local a, b = mk("Attachment", root, { Position = Vector3.new(0, 0.7, 0.3) }), mk("Attachment", root, { Position = Vector3.new(0, -1.6, 0.3) })
					w.tm = { a, b, mk("Trail", root, { Attachment0 = a, Attachment1 = b, Lifetime = 0.55, LightEmission = 0.5, FaceCamera = true, Color = TRAILS[tr][3] and ColorSequence.new(TRAILS[tr][3], TRAILS[tr][4]) or rainbow, Transparency = NumberSequence.new(0.25, 1) }) }
				end
				if PETS[pe] then w.m, w.at = petModel(PETS[pe], folder) w.cf = root.CFrame end
			end
			if w.m and root then
				local cf = root.CFrame
				local speed = (Vector3.new(cf.Position.X, 0, cf.Position.Z) - Vector3.new(w.cf.Position.X, 0, w.cf.Position.Z)).Magnitude
				local hop = math.abs(math.sin(T * (speed > 3.4 and 9 or 3))) * (speed > 3.4 and 0.7 or 0.15)
				local goal = cf * CFrame.new(2.6, -2.9, 2.2)
				w.cf = speed > 60 and goal or w.cf:Lerp(goal, math.min(1, dt * 6))
				local now = w.cf * CFrame.new(0, hop, 0)
				for o, q in pairs(w.at) do o.CFrame = now * q end
			end
		end
	end)
end)

task.spawn(function() -- PHONES: held sideways, the buttons covered the gold panel and PRESTIGE was off the screen. Made in roblox-games/extras
	local cam, pg = workspace.CurrentCamera, game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui")
	local function find(start) for _, g in ipairs(pg:GetChildren()) do if g:IsA("ScreenGui") then for _, b in ipairs(g:GetDescendants()) do if (b:IsA("TextButton") or b:IsA("TextLabel")) and string.sub(b.Text, 1, #start) == start then return b end end end end return nil end
	local NAMES = { "⬆️ SURFACE", "🛒 SHOP", "⭐ VIP", "🌟 REBIRTH", "🎁 CODES", "👑 PRESTIGE", "💰 ", "👥 INVITE", "⚔️ VAULTBREAKERS", "Friends join" }
	local got, home = {}, {}
	for _ = 1, 40 do
		local all = true
		for i, name in ipairs(NAMES) do if not got[i] then got[i] = find(name) if got[i] then home[i] = { got[i].Parent, got[i].Position, got[i].Size, got[i].AnchorPoint } else all = false end end end
		if all then break end
		task.wait(1)
	end
	for i = 1, 7 do if not got[i] then return end end
	local grid = Instance.new("Frame")
	grid.BackgroundTransparency, grid.Position, grid.Size = 1, UDim2.fromOffset(10, 112), UDim2.fromOffset(212, 126)
	local lay = Instance.new("UIGridLayout")
	lay.CellSize, lay.CellPadding, lay.SortOrder = UDim2.fromOffset(102, 37), UDim2.fromOffset(6, 5), Enum.SortOrder.LayoutOrder
	lay.Parent = grid
	grid.Parent = home[6][1]
	local function scale(o, k) local s = o:FindFirstChildOfClass("UIScale") if not s then s = Instance.new("UIScale") s.Parent = o end s.Scale = k end
	local stats = got[7].Parent
	local function fit()
		local short = cam.ViewportSize.Y - 58 < 480
		for i = 1, 6 do
			got[i].LayoutOrder = i
			got[i].Parent = short and grid or home[i][1]
			if not short then got[i].Size, got[i].Position = home[i][3], home[i][2] end
		end
		scale(stats, short and 0.62 or 1)
		if got[8] then got[8].AnchorPoint, got[8].Position, got[8].Size = home[8][4], short and UDim2.new(1, -128, 0, 8) or home[8][2], short and UDim2.fromOffset(104, 36) or home[8][3] end
		if got[9] then got[9].Visible = not short end
		if got[10] then got[10].Visible = not short end
	end
	fit()
	cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
end)
-- <<< EXTRAS
-- Dig to the Vault: Prestige menu, perk shop, sound effects and pickaxe swing trails
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local SoundService = game:GetService("SoundService")
local RunService = game:GetService("RunService")

local player = Players.LocalPlayer
local Config = require(ReplicatedStorage:WaitForChild("Config"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local function R(name)
	return Remotes:WaitForChild(name)
end
local PrestigeRE, PerkRE = R("Prestige"), R("BuyPerk")

local FONT = Enum.Font.FredokaOne
local WHITE = Color3.new(1, 1, 1)
local PINK = Color3.fromRGB(255, 120, 220)
local TOKEN = Color3.fromRGB(120, 230, 255)

--------------------------------------------------------------------------
-- Sounds: Sound objects in SoundService > SFX named Dig, Break, Rare, Cash,
-- Boom, Zap and Fanfare. Any that are missing are simply skipped.
--------------------------------------------------------------------------
local function sfx(name, volume)
	local folder = SoundService:FindFirstChild("SFX") or SoundService
	local s = folder and folder:FindFirstChild(name)
	if not (s and s:IsA("Sound")) then
		return
	end
	local c = s:Clone()
	c.Volume = (volume or 1) * s.Volume
	c.PlaybackSpeed = s.PlaybackSpeed * (0.93 + math.random() * 0.14)
	c.Name = "PlayingSFX"
	c.Parent = SoundService
	c:Play()
	task.delay(8, function()
		c:Destroy()
	end)
end

R("Swing").OnClientEvent:Connect(function(who, interval)
	local char = who and who.Character
	local pick = char and char:FindFirstChild("Pickaxe")
	local trail = pick and pick:FindFirstChild("SwingTrail", true)
	if trail then
		trail.Enabled = true
		task.delay(math.clamp(interval or 0.4, 0.16, 0.5), function()
			trail.Enabled = false
		end)
	end
	if who == player then
		sfx("Dig", 0.6)
	end
end)
R("BlockFX").OnClientEvent:Connect(function(list)
	local big = false
	for _, fx in ipairs(list) do
		if fx[4] then
			big = true
		end
	end
	if big then
		sfx("Rare", 1)
	else
		sfx("Break", 0.5)
	end
end)
R("Sold").OnClientEvent:Connect(function()
	sfx("Cash", 0.8)
end)
R("Shake").OnClientEvent:Connect(function()
	sfx("Boom", 0.9)
end)
R("SuperDig").OnClientEvent:Connect(function()
	sfx("Zap", 0.9)
end)
R("Banner").OnClientEvent:Connect(function(_, _, kind)
	if kind ~= "info" then
		sfx("Fanfare", 0.8)
	end
end)

--------------------------------------------------------------------------
-- UI helpers
--------------------------------------------------------------------------
local function tween(o, t, props, style, dir)
	local tw = TweenService:Create(o, TweenInfo.new(t, style or Enum.EasingStyle.Quad, dir or Enum.EasingDirection.Out), props)
	tw:Play()
	return tw
end

local function corner(p, r)
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(0, r or 10)
	c.Parent = p
end

local function new(class, parent, props)
	local o = Instance.new(class)
	if o:IsA("TextLabel") or o:IsA("TextButton") then
		o.Font = FONT
		o.TextScaled = true
		o.TextColor3 = WHITE
		o.BorderSizePixel = 0
		local s = Instance.new("UIStroke")
		s.Thickness = 1.5
		s.ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual
		s.Parent = o
	end
	if o:IsA("Frame") then
		o.BorderSizePixel = 0
	end
	for k, v in pairs(props or {}) do
		o[k] = v
	end
	o.Parent = parent
	return o
end

local function button(parent, text, color, props)
	local b = new("TextButton", parent, props)
	b.Text = text
	b.BackgroundColor3 = color
	b.AutoButtonColor = true
	corner(b, 10)
	local p = Instance.new("UIPadding")
	p.PaddingTop, p.PaddingBottom = UDim.new(0, 6), UDim.new(0, 6)
	p.PaddingLeft, p.PaddingRight = UDim.new(0, 6), UDim.new(0, 6)
	p.Parent = b
	local s = Instance.new("UIScale")
	s.Parent = b
	b.MouseEnter:Connect(function()
		tween(s, 0.12, { Scale = 1.06 })
	end)
	b.MouseLeave:Connect(function()
		tween(s, 0.12, { Scale = 1 })
	end)
	b.MouseButton1Down:Connect(function()
		tween(s, 0.08, { Scale = 0.9 })
	end)
	b.MouseButton1Up:Connect(function()
		tween(s, 0.2, { Scale = 1 }, Enum.EasingStyle.Back)
	end)
	return b
end

local gui = Instance.new("ScreenGui")
gui.Name = "ProgressionUI"
gui.ResetOnSpawn = false
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
gui.Parent = player:WaitForChild("PlayerGui")

-- Status line under the stats panel + PRESTIGE button under the left buttons
local status = new("TextLabel", gui, {
	BackgroundTransparency = 1,
	Position = UDim2.fromOffset(18, 170),
	Size = UDim2.fromOffset(222, 22),
	TextXAlignment = Enum.TextXAlignment.Left,
	TextColor3 = PINK,
})
local openBtn = button(gui, "👑 PRESTIGE", Color3.fromRGB(200, 70, 160), {
	Position = UDim2.new(0, 10, 0.55, 151),
	Size = UDim2.fromOffset(120, 50),
})

--------------------------------------------------------------------------
-- Prestige panel
--------------------------------------------------------------------------
local panel = new("Frame", gui, {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromScale(0.6, 0.8),
	BackgroundColor3 = Color3.fromRGB(30, 22, 38),
	BackgroundTransparency = 0.04,
	Visible = false,
	ZIndex = 10,
})
corner(panel, 16)
local edge = Instance.new("UIStroke")
edge.Thickness = 3
edge.Color = PINK
edge.Parent = panel
local lim = Instance.new("UISizeConstraint")
lim.MinSize = Vector2.new(330, 320)
lim.MaxSize = Vector2.new(640, 520)
lim.Parent = panel
local panelScale = Instance.new("UIScale")
panelScale.Parent = panel

new("TextLabel", panel, {
	BackgroundTransparency = 1,
	Size = UDim2.new(1, -70, 0, 40),
	Position = UDim2.fromOffset(14, 8),
	Text = "👑 PRESTIGE",
	TextXAlignment = Enum.TextXAlignment.Left,
	TextColor3 = PINK,
	ZIndex = 11,
})
local closeBtn = button(panel, "X", Color3.fromRGB(200, 60, 60), { Size = UDim2.fromOffset(40, 40), Position = UDim2.new(1, -50, 0, 8), ZIndex = 11 })
local info = new("TextLabel", panel, {
	BackgroundTransparency = 1,
	Size = UDim2.new(1, -28, 0, 56),
	Position = UDim2.fromOffset(14, 52),
	TextWrapped = true,
	TextColor3 = Color3.fromRGB(230, 230, 240),
	ZIndex = 11,
})
local bar = new("Frame", panel, { Size = UDim2.new(1, -28, 0, 24), Position = UDim2.fromOffset(14, 114), BackgroundColor3 = Color3.fromRGB(60, 50, 70), ZIndex = 11 })
corner(bar, 8)
local fill = new("Frame", bar, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = PINK, ZIndex = 12 })
corner(fill, 8)
local barText = new("TextLabel", bar, { BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), ZIndex = 13 })
local goBtn = button(panel, "", Color3.fromRGB(90, 70, 100), { Size = UDim2.new(1, -28, 0, 46), Position = UDim2.fromOffset(14, 146), ZIndex = 11 })
local tokenLabel = new("TextLabel", panel, {
	BackgroundTransparency = 1,
	Size = UDim2.new(1, -28, 0, 26),
	Position = UDim2.fromOffset(14, 200),
	TextXAlignment = Enum.TextXAlignment.Left,
	TextColor3 = TOKEN,
	ZIndex = 11,
})
local list = new("ScrollingFrame", panel, {
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	Position = UDim2.fromOffset(14, 232),
	Size = UDim2.new(1, -28, 1, -244),
	AutomaticCanvasSize = Enum.AutomaticSize.Y,
	CanvasSize = UDim2.new(),
	ScrollBarThickness = 6,
	ZIndex = 11,
})
local listLayout = Instance.new("UIListLayout")
listLayout.Padding = UDim.new(0, 6)
listLayout.Parent = list

local rows = {}
for _, pk in ipairs(Config.PrestigePerks) do
	local r = new("Frame", list, { Size = UDim2.new(1, -8, 0, 56), BackgroundColor3 = Color3.fromRGB(55, 42, 66), ZIndex = 11 })
	corner(r, 10)
	local title = new("TextLabel", r, {
		BackgroundTransparency = 1,
		Size = UDim2.new(0.62, 0, 0.55, 0),
		Position = UDim2.fromOffset(10, 3),
		TextXAlignment = Enum.TextXAlignment.Left,
		ZIndex = 12,
	})
	new("TextLabel", r, {
		BackgroundTransparency = 1,
		Size = UDim2.new(0.62, 0, 0.36, 0),
		Position = UDim2.new(0, 10, 0.58, 0),
		Text = pk.info,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextColor3 = Color3.fromRGB(190, 190, 200),
		ZIndex = 12,
	})
	local b = button(r, "", Color3.fromRGB(40, 150, 200), { Size = UDim2.new(0.33, 0, 1, -12), Position = UDim2.new(0.65, 0, 0, 6), ZIndex = 12 })
	b.MouseButton1Click:Connect(function()
		PerkRE:FireServer(pk.key)
	end)
	rows[pk.key] = { title = title, btn = b, perk = pk }
end

local ready = false
local function refresh()
	local prestige = player:GetAttribute("Prestige") or 0
	local tokens = player:GetAttribute("Tokens") or 0
	local best = player:GetAttribute("MaxDepth") or 0
	local reward = Config.prestigeTokens(player:GetAttribute("Rebirths") or 0)
	ready = best >= Config.MAX_DEPTH
	status.Text = "👑 Prestige " .. prestige .. "   💎 " .. tokens .. " tokens"
	info.Text = "Reach " .. Config.MAX_DEPTH .. "m, then restart for +" .. math.floor(Config.PRESTIGE_BONUS * 100)
		.. "% gold forever, more LUCKY finds and 💎 " .. reward .. " tokens. Rebirth more first to earn more tokens!"
	fill.Size = UDim2.fromScale(math.clamp(best / Config.MAX_DEPTH, 0, 1), 1)
	barText.Text = "Best depth " .. best .. " / " .. Config.MAX_DEPTH .. "m"
	goBtn.Text = ready and ("👑 PRESTIGE NOW  (+" .. reward .. " 💎)") or "🔒 Reach the bottom to prestige"
	goBtn.BackgroundColor3 = ready and Color3.fromRGB(210, 70, 170) or Color3.fromRGB(90, 70, 100)
	tokenLabel.Text = "💎 " .. tokens .. " Prestige Tokens  •  perks are kept forever"
	for k, row in pairs(rows) do
		local lvl = player:GetAttribute("Perk_" .. k) or 0
		row.title.Text = row.perk.name .. "   Lv " .. lvl .. "/" .. row.perk.max
		if lvl >= row.perk.max then
			row.btn.Text = "MAX"
			row.btn.BackgroundColor3 = Color3.fromRGB(60, 160, 80)
		else
			local cost = Config.perkCost(row.perk, lvl)
			row.btn.Text = "💎 " .. cost
			row.btn.BackgroundColor3 = tokens >= cost and Color3.fromRGB(40, 150, 200) or Color3.fromRGB(70, 70, 85)
		end
	end
end
player.AttributeChanged:Connect(refresh)
refresh()

local function openPanel()
	refresh()
	panel.Visible = true
	panelScale.Scale = 0.6
	tween(panelScale, 0.3, { Scale = 1 }, Enum.EasingStyle.Back)
end
local function closePanel()
	tween(panelScale, 0.15, { Scale = 0.6 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In).Completed:Connect(function()
		if panelScale.Scale <= 0.61 then
			panel.Visible = false
		end
	end)
end
openBtn.MouseButton1Click:Connect(function()
	if panel.Visible then
		closePanel()
	else
		openPanel()
	end
end)
closeBtn.MouseButton1Click:Connect(closePanel)
goBtn.MouseButton1Click:Connect(function()
	if ready then
		PrestigeRE:FireServer()
		closePanel()
	end
end)

-- The PRESTIGE button wiggles and glows once you can prestige
local clock = 0
RunService.RenderStepped:Connect(function(dt)
	clock += dt
	if ready then
		openBtn.Rotation = math.sin(clock * 6) * 4
		openBtn.BackgroundColor3 = Color3.fromRGB(200, 70, 160):Lerp(Color3.fromRGB(255, 170, 230), (math.sin(clock * 4) + 1) / 2)
	else
		openBtn.Rotation = 0
	end
end)

--------------------------------------------------------------------------
-- Growth: INVITE button and a friendly "favorite the game" pop-up
--------------------------------------------------------------------------
local SocialService = game:GetService("SocialService")
local AvatarEditorService = game:GetService("AvatarEditorService")

local inviteBtn = button(gui, "👥 INVITE", Color3.fromRGB(70, 140, 230), {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -10, 0.42, 72),
	Size = UDim2.fromOffset(130, 50),
})
new("TextLabel", gui, {
	BackgroundTransparency = 1,
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -10, 0.42, 124),
	Size = UDim2.fromOffset(130, 18),
	Text = "Friends join = +gold!",
	TextColor3 = Color3.fromRGB(190, 225, 255),
})
inviteBtn.MouseButton1Click:Connect(function()
	local ok, canInvite = pcall(function()
		return SocialService:CanSendGameInviteAsync(player)
	end)
	if ok and canInvite then
		pcall(function()
			SocialService:PromptGameInvite(player)
		end)
	end
end)

local function favoritePopup()
	local pop = new("Frame", gui, {
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.new(0.5, 0, 1, -100),
		Size = UDim2.fromOffset(380, 110),
		BackgroundColor3 = Color3.fromRGB(30, 22, 38),
		BackgroundTransparency = 0.05,
		ZIndex = 20,
	})
	corner(pop, 14)
	local st = Instance.new("UIStroke")
	st.Thickness = 3
	st.Color = Color3.fromRGB(255, 210, 70)
	st.Parent = pop
	local sc = Instance.new("UIScale")
	sc.Scale = 0.5
	sc.Parent = pop
	tween(sc, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
	new("TextLabel", pop, {
		BackgroundTransparency = 1,
		Position = UDim2.fromOffset(12, 8),
		Size = UDim2.new(1, -24, 0, 40),
		Text = "Enjoying Dig to the Vault? ⭐ Favorite it to see new updates!",
		TextWrapped = true,
		ZIndex = 21,
	})
	local fav = button(pop, "⭐ FAVORITE", Color3.fromRGB(230, 170, 20), {
		Position = UDim2.new(0, 12, 1, -54),
		Size = UDim2.new(0.5, -18, 0, 44),
		ZIndex = 21,
	})
	local later = button(pop, "Later", Color3.fromRGB(80, 80, 90), {
		Position = UDim2.new(0.5, 6, 1, -54),
		Size = UDim2.new(0.5, -18, 0, 44),
		ZIndex = 21,
	})
	local function close()
		tween(sc, 0.15, { Scale = 0 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
		task.delay(0.2, function()
			pop:Destroy()
		end)
	end
	fav.MouseButton1Click:Connect(function()
		pcall(function()
			AvatarEditorService:PromptSetFavorite(game.PlaceId, Enum.AvatarItemType.Asset, true)
		end)
		close()
	end)
	later.MouseButton1Click:Connect(close)
end

-- ask once, after 8 minutes of play
task.delay(8 * 60, favoritePopup)

-- Sister game: button to try Vaultbreakers (tap twice to confirm)
local goVB = Remotes:WaitForChild("GoVaultbreakers", 30)
local vbBtn = button(gui, "⚔️ VAULTBREAKERS", Color3.fromRGB(40, 36, 60), {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -10, 0.42, 148),
	Size = UDim2.fromOffset(130, 44),
})
local vbConfirm = 0
vbBtn.MouseButton1Click:Connect(function()
	if not goVB then
		return
	end
	if os.clock() - vbConfirm > 4 then
		vbConfirm = os.clock()
		vbBtn.Text = "Tap again to go!"
		task.delay(4, function()
			vbBtn.Text = "⚔️ VAULTBREAKERS"
		end)
		return
	end
	vbBtn.Text = "Teleporting..."
	goVB:FireServer()
end)


--------------------------------------------------------------------------
-- Locked safe: crack the code. Pick a digit for each dial, then TRY.
-- 🟢 = right digit, right spot. 🟡 = right digit, wrong spot.
--------------------------------------------------------------------------
local SafeRE = Remotes:WaitForChild("Safe", 30)
if SafeRE then
	local safeGui = new("Frame", gui, {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
		Size = UDim2.fromOffset(330, 380),
		BackgroundColor3 = Color3.fromRGB(28, 32, 44),
		Visible = false,
		ZIndex = 20,
	})
	corner(safeGui, 16)
	local title = new("TextLabel", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 8), Size = UDim2.new(1, -24, 0, 34),
		Text = "🔒 LOCKED SAFE", TextColor3 = Color3.fromRGB(120, 200, 255), ZIndex = 21,
	})
	local info = new("TextLabel", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 42), Size = UDim2.new(1, -24, 0, 34),
		Text = "", TextColor3 = WHITE, ZIndex = 21,
	})
	local history = new("Frame", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 82), Size = UDim2.new(1, -24, 0, 170), ZIndex = 21,
	})
	local list = Instance.new("UIListLayout")
	list.Padding = UDim.new(0, 3)
	list.Parent = history
	local dialsRow = new("Frame", safeGui, {
		BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 258), Size = UDim2.new(1, -24, 0, 56), ZIndex = 21,
	})
	local tryBtn = button(safeGui, "TRY", Color3.fromRGB(60, 170, 90), {
		Position = UDim2.new(0, 12, 1, -56), Size = UDim2.new(0.62, -12, 0, 44), ZIndex = 21,
	})
	local quitBtn = button(safeGui, "GIVE UP", Color3.fromRGB(150, 60, 60), {
		Position = UDim2.new(0.62, 6, 1, -56), Size = UDim2.new(0.38, -18, 0, 44), ZIndex = 21,
	})

	local dials, values = {}, {}
	local maxDigit, triesLeft, deadline = 6, 0, 0
	local busy = false

	local function addLine(text, color)
		new("TextLabel", history, {
			BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 24), Text = text,
			TextColor3 = color or WHITE, ZIndex = 21,
		})
	end
	local function clearHistory()
		for _, c in ipairs(history:GetChildren()) do
			if c:IsA("TextLabel") then c:Destroy() end
		end
	end
	local function buildDials(n)
		for _, dl in ipairs(dials) do dl:Destroy() end
		dials, values = {}, {}
		for i = 1, n do
			values[i] = 1
			local w = 1 / n
			local b = button(dialsRow, "1", Color3.fromRGB(70, 80, 110), {
				Position = UDim2.new(w * (i - 1), 4, 0, 0), Size = UDim2.new(w, -8, 1, 0), ZIndex = 22,
			})
			b.MouseButton1Click:Connect(function()
				values[i] = values[i] % maxDigit + 1
				b.Text = tostring(values[i])
				sfx("Dig", 0.4)
			end)
			dials[i] = b
		end
	end
	local function refreshInfo()
		local left = math.max(0, math.ceil(deadline - os.clock()))
		info.Text = ("Tries left: %d   ·   %ds\nTap a dial to change it (1-%d)"):format(triesLeft, left, maxDigit)
	end
	local function close(delay)
		task.delay(delay or 0, function()
			safeGui.Visible = false
		end)
	end

	tryBtn.MouseButton1Click:Connect(function()
		if busy or not safeGui.Visible or triesLeft <= 0 then return end
		busy = true
		SafeRE:FireServer("guess", table.clone(values))
		task.delay(0.4, function() busy = false end)
	end)
	quitBtn.MouseButton1Click:Connect(function()
		SafeRE:FireServer("giveup")
	end)

	SafeRE.OnClientEvent:Connect(function(kind, a, b, c, dd, e)
		if kind == "open" then
			clearHistory()
			maxDigit, triesLeft, deadline = c, dd, os.clock() + e
			buildDials(b)
			title.Text = "🔒 LOCKED SAFE  ·  worth " .. tostring(a) .. "+"
			addLine("Find the " .. b .. "-digit code. 🟢 right spot  🟡 wrong spot", Color3.fromRGB(200, 200, 220))
			refreshInfo()
			safeGui.Visible = true
			sfx("Rare", 0.8)
			task.spawn(function()
				while safeGui.Visible and triesLeft > 0 do
					refreshInfo()
					task.wait(1)
				end
			end)
		elseif kind == "result" then
			local pegs = string.rep("🟢", b) .. string.rep("🟡", c)
			if pegs == "" then pegs = "⚫ none" end
			addLine(tostring(a):gsub(".", "%0 ") .. "  →  " .. pegs)
			triesLeft = dd
			refreshInfo()
			sfx("Zap", 0.5)
		elseif kind == "win" then
			addLine(tostring(a):gsub(".", "%0 ") .. "  →  " .. string.rep("🟢", #tostring(a)), Color3.fromRGB(120, 255, 140))
			title.Text = "🔓 CRACKED in " .. tostring(c) .. "!  +" .. tostring(b)
			triesLeft = 0
			sfx("Fanfare", 1)
			close(2.5)
		elseif kind == "fail" then
			title.Text = "💥 Locked out! Code was " .. tostring(a)
			addLine("Scraps inside: +" .. tostring(b), Color3.fromRGB(255, 180, 120))
			triesLeft = 0
			sfx("Boom", 0.6)
			close(2.5)
		end
	end)
end
