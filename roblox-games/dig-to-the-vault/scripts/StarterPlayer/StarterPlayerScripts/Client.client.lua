-- ADMIN PANEL + fly (only visible to the owner and admins)
task.spawn(function()
	-- ADMIN PANEL (only shows for the owner and admins; the server checks every command anyway)
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local UserInputService = game:GetService("UserInputService")
	local RunService = game:GetService("RunService")
	local player = Players.LocalPlayer

	------------------------------------------------------------ fly (works for anyone the admin gives fly to)
	do
		local flying, lv, ao, att = false, nil, nil, nil
		local function stop()
			flying = false
			if lv then lv:Destroy() end
			if ao then ao:Destroy() end
			if att then att:Destroy() end
			lv, ao, att = nil, nil, nil
			local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
			if hum then hum.PlatformStand = false end
		end
		local function start()
			local char = player.Character
			local root = char and char:FindFirstChild("HumanoidRootPart")
			local hum = char and char:FindFirstChildOfClass("Humanoid")
			if not root or not hum then return end
			stop()
			att = Instance.new("Attachment")
			att.Name = "AdminFlyAtt"
			att.Parent = root
			lv = Instance.new("LinearVelocity")
			lv.Attachment0 = att
			lv.MaxForce = math.huge
			lv.RelativeTo = Enum.ActuatorRelativeTo.World
			lv.VectorVelocity = Vector3.zero
			lv.Parent = root
			ao = Instance.new("AlignOrientation")
			ao.Mode = Enum.OrientationAlignmentMode.OneAttachment
			ao.Attachment0 = att
			ao.MaxTorque = math.huge
			ao.Responsiveness = 40
			ao.Parent = root
			hum.PlatformStand = true
			flying = true
		end
		RunService.RenderStepped:Connect(function()
			local want = player:GetAttribute("AdminFly") == true
			if want and not flying then start() elseif not want and flying then stop() end
			if not flying or not lv or not lv.Parent then
				if flying then stop() end
				return
			end
			local cam = workspace.CurrentCamera
			local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
			local move = hum and hum.MoveDirection or Vector3.zero
			-- MoveDirection is flat; tilt it with the camera so you fly where you look
			local look = cam.CFrame.LookVector
			local dir = Vector3.zero
			if move.Magnitude > 0.05 then
				local flatLook = Vector3.new(look.X, 0, look.Z)
				local forwardAmount = flatLook.Magnitude > 0 and move:Dot(flatLook.Unit) or 0
				dir = move + Vector3.new(0, look.Y * forwardAmount, 0)
			end
			if UserInputService:IsKeyDown(Enum.KeyCode.Space) then dir += Vector3.new(0, 1, 0) end
			if UserInputService:IsKeyDown(Enum.KeyCode.LeftControl) then dir -= Vector3.new(0, 1, 0) end
			local speed = UserInputService:IsKeyDown(Enum.KeyCode.LeftShift) and 160 or 70
			lv.VectorVelocity = dir.Magnitude > 0 and dir.Unit * speed or Vector3.zero
			ao.CFrame = CFrame.lookAt(Vector3.zero, Vector3.new(look.X, 0, look.Z).Magnitude > 0 and Vector3.new(look.X, 0, look.Z) or Vector3.new(0, 0, -1))
		end)
		player.CharacterAdded:Connect(function() flying = false; lv, ao, att = nil, nil, nil end)
	end

	------------------------------------------------------------ announcements (everyone sees these)
	local msgRemote = ReplicatedStorage:WaitForChild("AdminMsg", 30)
	local cmdRemote = ReplicatedStorage:WaitForChild("AdminCmd", 30)
	if not msgRemote or not cmdRemote then return end

	local pg = player:WaitForChild("PlayerGui")
	local old = pg:FindFirstChild("AdminPanel")
	if old then old:Destroy() end
	local gui = Instance.new("ScreenGui")
	gui.Name = "AdminPanel"
	gui.ResetOnSpawn = false
	gui.DisplayOrder = 50
	gui.Parent = pg

	local function corner(o) Instance.new("UICorner", o).CornerRadius = UDim.new(0, 8) end
	local function mk(class, parent, props)
		local o = Instance.new(class)
		for k, v in pairs(props) do o[k] = v end
		o.Parent = parent
		return o
	end

	local announceLabel = mk("TextLabel", gui, {
		AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 120), Size = UDim2.new(0.7, 0, 0, 60),
		BackgroundColor3 = Color3.fromRGB(20, 20, 30), BackgroundTransparency = 0.15, TextColor3 = Color3.new(1, 1, 1),
		Font = Enum.Font.GothamBold, TextScaled = true, Visible = false, ZIndex = 80,
	})
	corner(announceLabel)
	local replyLabel = mk("TextLabel", gui, {
		AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -200), Size = UDim2.new(0, 520, 0, 26),
		BackgroundTransparency = 1, TextColor3 = Color3.fromRGB(255, 230, 120), TextStrokeTransparency = 0.3,
		Font = Enum.Font.GothamBold, TextSize = 16, Text = "", ZIndex = 80,
	})
	local function reply(t)
		replyLabel.Text = tostring(t or "")
		local my = replyLabel.Text
		task.delay(5, function() if replyLabel.Text == my then replyLabel.Text = "" end end)
	end
	local annToken = 0
	msgRemote.OnClientEvent:Connect(function(kind, a, b)
		if kind == "announce" then
			annToken += 1
			local my = annToken
			announceLabel.Text = "📢 " .. tostring(b) .. ": " .. tostring(a)
			announceLabel.Visible = true
			task.delay(6, function() if my == annToken then announceLabel.Visible = false end end)
		elseif kind == "reply" then
			reply(a)
		end
	end)

	------------------------------------------------------------ the panel (admins only)
	local built = false
	local function build()
		if built then return end
		local ok, info = pcall(function() return cmdRemote:InvokeServer("info") end)
		if not ok or type(info) ~= "table" then return end
		built = true

		local openBtn = mk("TextButton", gui, {
			AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 48), Size = UDim2.new(0, 96, 0, 32),
			BackgroundColor3 = Color3.fromRGB(200, 40, 60), TextColor3 = Color3.new(1, 1, 1), Font = Enum.Font.GothamBlack, TextSize = 15,
			Text = "🛡 ADMIN",
		})
		corner(openBtn)

		local panel = mk("Frame", gui, {
			AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 86), Size = UDim2.new(0, 340, 0, 470),
			BackgroundColor3 = Color3.fromRGB(18, 18, 26), BackgroundTransparency = 0.05, Visible = false,
		})
		corner(panel)
		local sc = Instance.new("UIScale", panel)
		local function fit()
			local v = workspace.CurrentCamera.ViewportSize
			sc.Scale = math.min(1, (v.Y - 110) / 470, (v.X - 20) / 340)
		end
		fit()
		workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
		mk("TextLabel", panel, {
			Position = UDim2.new(0, 10, 0, 4), Size = UDim2.new(1, -20, 0, 24), BackgroundTransparency = 1,
			Text = "🛡 ADMIN - " .. tostring(info.game), TextColor3 = Color3.fromRGB(255, 120, 130), Font = Enum.Font.GothamBlack, TextSize = 16,
			TextXAlignment = Enum.TextXAlignment.Left,
		})

		local scroll = mk("ScrollingFrame", panel, {
			Position = UDim2.new(0, 8, 0, 32), Size = UDim2.new(1, -16, 1, -40), BackgroundTransparency = 1,
			ScrollBarThickness = 5, AutomaticCanvasSize = Enum.AutomaticSize.Y, CanvasSize = UDim2.new(),
		})
		local layout = Instance.new("UIListLayout", scroll)
		layout.Padding = UDim.new(0, 5)
		layout.SortOrder = Enum.SortOrder.LayoutOrder
		local order = 0
		local function row(h)
			order += 1
			local f = mk("Frame", scroll, { Size = UDim2.new(1, -6, 0, h or 30), BackgroundTransparency = 1, LayoutOrder = order })
			local l = Instance.new("UIListLayout", f)
			l.FillDirection = Enum.FillDirection.Horizontal
			l.Padding = UDim.new(0, 4)
			l.VerticalAlignment = Enum.VerticalAlignment.Center
			return f
		end
		local function heading(t)
			order += 1
			mk("TextLabel", scroll, {
				Size = UDim2.new(1, -6, 0, 18), BackgroundTransparency = 1, Text = t, LayoutOrder = order,
				TextColor3 = Color3.fromRGB(150, 170, 255), Font = Enum.Font.GothamBold, TextSize = 13, TextXAlignment = Enum.TextXAlignment.Left,
			})
		end
		local function btn(parent, text, w, color, fn)
			local b = mk("TextButton", parent, {
				Size = UDim2.new(0, w, 0, 28), BackgroundColor3 = color or Color3.fromRGB(45, 45, 60), TextColor3 = Color3.new(1, 1, 1),
				Font = Enum.Font.GothamBold, TextSize = 13, Text = text,
			})
			corner(b)
			b.Activated:Connect(fn)
			return b
		end
		local function box(parent, placeholder, w)
			local b = mk("TextBox", parent, {
				Size = UDim2.new(0, w, 0, 28), BackgroundColor3 = Color3.fromRGB(32, 32, 44), TextColor3 = Color3.new(1, 1, 1),
				PlaceholderText = placeholder, PlaceholderColor3 = Color3.fromRGB(130, 130, 145), Text = "", ClearTextOnFocus = false,
				Font = Enum.Font.Gotham, TextSize = 13,
			})
			corner(b)
			return b
		end
		-- a button that cycles through choices
		local function picker(parent, choices, w)
			local i = 1
			local b = btn(parent, tostring(choices[1] or "-") .. " ▾", w, Color3.fromRGB(60, 60, 85), function() end)
			b.Activated:Connect(function()
				i = i % math.max(1, #choices) + 1
				b.Text = tostring(choices[i] or "-") .. " ▾"
			end)
			return function() return choices[i] end
		end
		local function send(...)
			local okc, res = pcall(function(...) return cmdRemote:InvokeServer(...) end, ...)
			reply(okc and res or "Couldn't reach the server")
		end

		heading("PLAYER  (me / all / others / part of a name)")
		local r1 = row()
		local whoBox = box(r1, "me", 150)
		local function who() return whoBox.Text ~= "" and whoBox.Text or "me" end
		btn(r1, "God", 50, Color3.fromRGB(200, 150, 30), function() send("god", who()) end)
		btn(r1, "Ungod", 60, nil, function() send("ungod", who()) end)
		btn(r1, "Heal", 50, Color3.fromRGB(50, 160, 80), function() send("heal", who()) end)

		local r2 = row()
		btn(r2, "Fly", 46, Color3.fromRGB(60, 120, 230), function() send("fly", who()) end)
		btn(r2, "Unfly", 54, nil, function() send("unfly", who()) end)
		btn(r2, "Bring", 54, nil, function() send("bring", who()) end)
		btn(r2, "Go to", 54, nil, function() send("goto", who()) end)
		btn(r2, "Respawn", 70, nil, function() send("respawn", who()) end)

		local r3 = row()
		local speedBox = box(r3, "speed 16", 70)
		btn(r3, "Set speed", 80, nil, function() send("speed", who(), speedBox.Text) end)
		btn(r3, "Kill", 46, Color3.fromRGB(170, 50, 50), function() send("kill", who()) end)
		btn(r3, "Kick", 50, Color3.fromRGB(170, 50, 50), function() send("kick", who(), "") end)

		if #info.stats > 0 then
			heading("STATS  (" .. table.concat(info.stats, ", ") .. ")")
			local r4 = row()
			local stat = picker(r4, info.stats, 110)
			local valBox = box(r4, "amount", 80)
			btn(r4, "Set", 46, Color3.fromRGB(60, 120, 230), function() send("set", who(), stat(), valBox.Text) end)
			btn(r4, "Add", 46, Color3.fromRGB(50, 160, 80), function() send("add", who(), stat(), valBox.Text) end)
			if info.canReset then
				local r5 = row()
				local armed = false
				local resetBtn
				resetBtn = btn(r5, "⚠ Reset ALL progress", 180, Color3.fromRGB(150, 40, 40), function()
					if not armed then
						armed = true
						resetBtn.Text = "Tap again to confirm"
						task.delay(3, function() armed = false; resetBtn.Text = "⚠ Reset ALL progress" end)
					else
						armed = false
						resetBtn.Text = "⚠ Reset ALL progress"
						send("reset", who())
					end
				end)
			end
		end

		if #info.items > 0 then
			heading("GIVE ITEM")
			local r6 = row()
			local item = picker(r6, info.items, 200)
			btn(r6, "Give", 60, Color3.fromRGB(50, 160, 80), function() send("give", who(), item()) end)
		end

		if info.offline then
			heading("NOT IN THIS SERVER  (exact username)")
			local r7 = row()
			local nameBox = box(r7, "username", 120)
			local ostat = picker(r7, info.stats, 90)
			local oval = box(r7, "amount", 60)
			btn(r7, "Set", 40, Color3.fromRGB(60, 120, 230), function() send("setoffline", nameBox.Text, ostat(), oval.Text) end)
			local r8 = row()
			local armed2 = false
			local wipeBtn
			wipeBtn = btn(r8, "⚠ Wipe their saved progress", 220, Color3.fromRGB(150, 40, 40), function()
				if nameBox.Text == "" then reply("Type a username first") return end
				if not armed2 then
					armed2 = true
					wipeBtn.Text = "Tap again to wipe " .. nameBox.Text
					task.delay(3, function() armed2 = false; wipeBtn.Text = "⚠ Wipe their saved progress" end)
				else
					armed2 = false
					wipeBtn.Text = "⚠ Wipe their saved progress"
					send("resetoffline", nameBox.Text)
				end
			end)
		end

		heading("MODERATION  (exact username)")
		local r9 = row()
		local banBox = box(r9, "username", 120)
		local banArmed = false
		local banBtn
		banBtn = btn(r9, "Ban", 50, Color3.fromRGB(170, 50, 50), function()
			if banBox.Text == "" then reply("Type a username first") return end
			if not banArmed then
				banArmed = true
				banBtn.Text = "Sure?"
				task.delay(3, function() banArmed = false; banBtn.Text = "Ban" end)
			else
				banArmed = false
				banBtn.Text = "Ban"
				send("ban", banBox.Text, "")
			end
		end)
		btn(r9, "Unban", 60, nil, function() send("unban", banBox.Text) end)

		heading("ANNOUNCE TO EVERYONE")
		local r10 = row()
		local annBox = box(r10, "message", 230)
		btn(r10, "Send", 60, Color3.fromRGB(60, 120, 230), function() send("announce", annBox.Text); annBox.Text = "" end)

		if info.owner then
			heading("ADMINS  (owner only)")
			local r11 = row()
			local adminBox = box(r11, "username", 120)
			btn(r11, "Add", 46, Color3.fromRGB(50, 160, 80), function() send("addadmin", adminBox.Text) end)
			btn(r11, "Remove", 66, Color3.fromRGB(170, 50, 50), function() send("removeadmin", adminBox.Text) end)
			btn(r11, "List", 46, nil, function() send("admins") end)
		end

		heading("Chat works too: ;god me  ;speed all 50  ;fly me  ;give me <item>  ;set <name> <stat> <n>")

		openBtn.Activated:Connect(function() panel.Visible = not panel.Visible end)
	end

	if player:GetAttribute("IsAdmin") then build() end
	player:GetAttributeChangedSignal("IsAdmin"):Connect(function()
		if player:GetAttribute("IsAdmin") then build() end
	end)
end)

-- Dig to the Vault: player controls, menus and animations
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Debris = game:GetService("Debris")
local MarketplaceService = game:GetService("MarketplaceService")

local player = Players.LocalPlayer
local Config = require(ReplicatedStorage:WaitForChild("Config"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local function R(name)
	return Remotes:WaitForChild(name)
end
local MineRE, BuyRE, RebirthRE, SurfaceRE = R("Mine"), R("Buy"), R("Rebirth"), R("Surface")
local NotifyRE, BannerRE, SoldRE, BlockFXRE = R("Notify"), R("Banner"), R("Sold"), R("BlockFX")
local ShakeRE, SwingRE, ZapRE, SuperDigRE, ThrowRE = R("Shake"), R("Swing"), R("Zap"), R("SuperDig"), R("ThrowTNT")
local RedeemRF = R("Redeem")
local mineFolder = workspace:WaitForChild("Mine")
local vaultDoor = workspace:WaitForChild("World"):WaitForChild("VaultDoor")
local camera = workspace.CurrentCamera

local FONT = Enum.Font.FredokaOne
local WHITE = Color3.new(1, 1, 1)
local DARK = Color3.fromRGB(25, 22, 30)
local GOLD = Color3.fromRGB(255, 215, 70)
local rng = Random.new()

local function tween(obj, time, props, style, dir)
	local t = TweenService:Create(obj, TweenInfo.new(time, style or Enum.EasingStyle.Quad, dir or Enum.EasingDirection.Out), props)
	t:Play()
	return t
end

--------------------------------------------------------------------------
-- UI helpers
--------------------------------------------------------------------------
local gui = Instance.new("ScreenGui")
gui.Name = "DigUI"
gui.ResetOnSpawn = false
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
gui.Parent = player:WaitForChild("PlayerGui")

local function corner(p, r)
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(0, r or 10)
	c.Parent = p
end

local function textStroke(p, t)
	local s = Instance.new("UIStroke")
	s.Thickness = t or 1.5
	s.ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual
	s.Parent = p
	return s
end

local function pad(p, px)
	local u = Instance.new("UIPadding")
	u.PaddingTop = UDim.new(0, px)
	u.PaddingBottom = UDim.new(0, px)
	u.PaddingLeft = UDim.new(0, px)
	u.PaddingRight = UDim.new(0, px)
	u.Parent = p
end

local function scaler(p)
	local s = p:FindFirstChildOfClass("UIScale")
	if not s then
		s = Instance.new("UIScale")
		s.Parent = p
	end
	return s
end

local function pop(p, amount)
	local s = scaler(p)
	s.Scale = amount or 1.25
	tween(s, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
end

local function label(parent, props)
	local l = Instance.new("TextLabel")
	l.BackgroundTransparency = 1
	l.Font = FONT
	l.TextColor3 = WHITE
	l.TextScaled = true
	for k, v in pairs(props) do
		l[k] = v
	end
	textStroke(l)
	l.Parent = parent
	return l
end

local function button(parent, text, color, props)
	local b = Instance.new("TextButton")
	b.Text = text
	b.Font = FONT
	b.TextScaled = true
	b.TextColor3 = WHITE
	b.BackgroundColor3 = color
	b.AutoButtonColor = true
	corner(b, 12)
	textStroke(b, 2)
	pad(b, 6)
	-- simulator look: shiny top, darker bottom, thick black outline
	local g = Instance.new("UIGradient")
	g.Rotation = 90
	g.Color = ColorSequence.new({
		ColorSequenceKeypoint.new(0, Color3.new(1, 1, 1)),
		ColorSequenceKeypoint.new(0.45, Color3.new(0.92, 0.92, 0.92)),
		ColorSequenceKeypoint.new(1, Color3.new(0.62, 0.62, 0.62)),
	})
	g.Parent = b
	local border = Instance.new("UIStroke")
	border.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	border.Thickness = 3
	border.Color = Color3.fromRGB(15, 12, 20)
	border.Parent = b
	for k, v in pairs(props or {}) do
		b[k] = v
	end
	local s = scaler(b)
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
	b.Parent = parent
	return b
end

local function frame(parent, props)
	local f = Instance.new("Frame")
	f.BackgroundColor3 = DARK
	f.BackgroundTransparency = 0.25
	f.BorderSizePixel = 0
	for k, v in pairs(props) do
		f[k] = v
	end
	f.Parent = parent
	return f
end

--------------------------------------------------------------------------
-- Stats panel (top left)
--------------------------------------------------------------------------
local stats = frame(gui, { Position = UDim2.fromOffset(10, 10), Size = UDim2.fromOffset(230, 156), BackgroundColor3 = Color3.fromRGB(45, 110, 220), BackgroundTransparency = 0.1 })
corner(stats, 14)
do
	local st = Instance.new("UIStroke")
	st.Thickness = 3
	st.Color = Color3.fromRGB(15, 12, 20)
	st.Parent = stats
	local g = Instance.new("UIGradient")
	g.Rotation = 90
	g.Color = ColorSequence.new(Color3.new(1, 1, 1), Color3.new(0.7, 0.7, 0.75))
	g.Parent = stats
end
pad(stats, 8)
local statsList = Instance.new("UIListLayout")
statsList.Padding = UDim.new(0, 2)
statsList.Parent = stats
local goldLabel = label(stats, { Size = UDim2.new(1, 0, 0, 32), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = GOLD })
local packLabel = label(stats, { Size = UDim2.new(1, 0, 0, 24), TextXAlignment = Enum.TextXAlignment.Left })
local depthLabel = label(stats, { Size = UDim2.new(1, 0, 0, 24), TextXAlignment = Enum.TextXAlignment.Left })
local rebirthLabel = label(stats, { Size = UDim2.new(1, 0, 0, 22), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = Color3.fromRGB(200, 160, 255) })
local treasureLabel = label(stats, { Size = UDim2.new(1, 0, 0, 22), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = Color3.fromRGB(255, 230, 150) })

-- Gold counts up smoothly
local shownGold = Instance.new("NumberValue")
shownGold.Value = player:GetAttribute("Gold") or 0
shownGold.Changed:Connect(function(v)
	goldLabel.Text = "💰 " .. Config.fmt(v)
end)
goldLabel.Text = "💰 " .. Config.fmt(shownGold.Value)

-- Top centre: timers and events
local timerLabel = label(gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 74), Size = UDim2.fromOffset(280, 22), TextColor3 = Color3.fromRGB(235, 235, 235) })
local eventLabel = label(gui, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 96), Size = UDim2.fromOffset(380, 22), TextColor3 = Color3.fromRGB(255, 160, 70) })

-- Bottom centre: aimed block info + vault bar
local infoLabel = label(gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -104), Size = UDim2.fromOffset(340, 30) })
local vaultBar = frame(gui, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -138), Size = UDim2.fromOffset(360, 30), Visible = false })
corner(vaultBar, 8)
local vaultFill = frame(vaultBar, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.fromRGB(240, 180, 40), BackgroundTransparency = 0 })
corner(vaultFill, 8)
local vaultText = label(vaultBar, { Size = UDim2.fromScale(1, 1), ZIndex = 3 })

--------------------------------------------------------------------------
-- Notifications, banners, flashes, confetti, coins
--------------------------------------------------------------------------
local notifs = Instance.new("Frame")
notifs.BackgroundTransparency = 1
notifs.AnchorPoint = Vector2.new(0.5, 0)
notifs.Position = UDim2.new(0.5, 0, 0, 122)
notifs.Size = UDim2.fromOffset(460, 200)
notifs.Parent = gui
local notifList = Instance.new("UIListLayout")
notifList.HorizontalAlignment = Enum.HorizontalAlignment.Center
notifList.Padding = UDim.new(0, 4)
notifList.Parent = notifs

local NOTIF_COLORS = {
	info = WHITE,
	warn = Color3.fromRGB(255, 120, 100),
	gold = GOLD,
	ore = Color3.fromRGB(120, 240, 255),
	treasure = Color3.fromRGB(255, 200, 60),
}

local function showNotif(msg, kind)
	local l = label(notifs, { Size = UDim2.new(1, 0, 0, 28), Text = msg, TextColor3 = NOTIF_COLORS[kind] or WHITE })
	pop(l, 0.6)
	local count = 0
	for _, c in ipairs(notifs:GetChildren()) do
		if c:IsA("TextLabel") then
			count += 1
		end
	end
	if count > 5 then
		for _, c in ipairs(notifs:GetChildren()) do
			if c:IsA("TextLabel") and c ~= l then
				c:Destroy()
				break
			end
		end
	end
	task.delay(3.5, function()
		if l.Parent then
			tween(l, 0.6, { TextTransparency = 1 })
			tween(l:FindFirstChildOfClass("UIStroke"), 0.6, { Transparency = 1 })
			Debris:AddItem(l, 0.7)
		end
	end)
end
NotifyRE.OnClientEvent:Connect(showNotif)

local flash = frame(gui, { Size = UDim2.fromScale(1, 1), BackgroundColor3 = WHITE, BackgroundTransparency = 1, ZIndex = 50, Active = false })
local function doFlash(color, strength)
	flash.BackgroundColor3 = color or WHITE
	flash.BackgroundTransparency = 1 - (strength or 0.5)
	tween(flash, 0.6, { BackgroundTransparency = 1 })
end

local function confetti(amount)
	local colors = { GOLD, Color3.fromRGB(255, 90, 90), Color3.fromRGB(90, 200, 255), Color3.fromRGB(120, 255, 120), Color3.fromRGB(220, 120, 255) }
	for _ = 1, amount do
		local c = frame(gui, {
			Size = UDim2.fromOffset(rng:NextInteger(6, 12), rng:NextInteger(10, 18)),
			Position = UDim2.new(rng:NextNumber(), 0, 0, -20),
			BackgroundColor3 = colors[rng:NextInteger(1, #colors)],
			BackgroundTransparency = 0,
			Rotation = rng:NextInteger(0, 360),
			ZIndex = 40,
		})
		local t = rng:NextNumber(1.6, 3)
		tween(c, t, { Position = UDim2.new(c.Position.X.Scale + rng:NextNumber(-0.1, 0.1), 0, 1.1, 0), Rotation = c.Rotation + rng:NextInteger(180, 720) }, Enum.EasingStyle.Sine, Enum.EasingDirection.In)
		Debris:AddItem(c, t + 0.1)
	end
end

local bannerLabel
local function banner(text, color, kind)
	if bannerLabel then
		bannerLabel:Destroy()
	end
	local l = label(gui, {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.28),
		Size = UDim2.new(0.7, 0, 0, 56),
		Text = text,
		TextColor3 = color or GOLD,
		ZIndex = 30,
	})
	textStroke(l, 3)
	bannerLabel = l
	local s = scaler(l)
	s.Scale = 0.2
	tween(s, 0.45, { Scale = 1 }, Enum.EasingStyle.Back)
	if kind == "vault" or kind == "nuke" then
		doFlash(kind == "nuke" and Color3.fromRGB(160, 255, 120) or GOLD, 0.7)
		confetti(70)
	elseif kind == "treasure" or kind == "rebirth" then
		confetti(30)
	end
	task.delay(3, function()
		if l.Parent then
			tween(s, 0.3, { Scale = 0 }, Enum.EasingStyle.Back, Enum.EasingDirection.In)
			Debris:AddItem(l, 0.35)
		end
	end)
end
BannerRE.OnClientEvent:Connect(banner)

local function coinBurst(amount)
	local target = goldLabel.AbsolutePosition - gui.AbsolutePosition + Vector2.new(30, goldLabel.AbsoluteSize.Y / 2)
	local center = gui.AbsoluteSize / 2
	local big = label(gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromOffset(center.X, center.Y - 40), Size = UDim2.fromOffset(300, 50), Text = "+" .. Config.fmt(amount) .. " 💰", TextColor3 = GOLD, ZIndex = 25 })
	pop(big, 0.3)
	tween(big, 1.2, { Position = UDim2.fromOffset(center.X, center.Y - 110) })
	task.delay(0.8, function()
		tween(big, 0.4, { TextTransparency = 1 })
		tween(big:FindFirstChildOfClass("UIStroke"), 0.4, { Transparency = 1 })
	end)
	Debris:AddItem(big, 1.3)
	for i = 1, 12 do
		local c = label(gui, {
			AnchorPoint = Vector2.new(0.5, 0.5),
			Text = "💰",
			Size = UDim2.fromOffset(32, 32),
			Position = UDim2.fromOffset(center.X + rng:NextInteger(-140, 140), center.Y + rng:NextInteger(-90, 90)),
			ZIndex = 26,
		})
		pop(c, 0.2)
		task.delay(0.25 + i * 0.04, function()
			local t = tween(c, 0.45, { Position = UDim2.fromOffset(target.X, target.Y), Size = UDim2.fromOffset(18, 18) }, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
			t.Completed:Connect(function()
				c:Destroy()
				pop(goldLabel, 1.15)
			end)
		end)
	end
end
SoldRE.OnClientEvent:Connect(coinBurst)

--------------------------------------------------------------------------
-- 3D effects
--------------------------------------------------------------------------
local fxFolder = Instance.new("Folder")
fxFolder.Name = "LocalFX"
fxFolder.Parent = workspace

local function fxPart(props)
	local p = Instance.new("Part")
	p.Anchored = true
	p.CanCollide = false
	p.CanQuery = false
	p.CanTouch = false
	p.CastShadow = false
	for k, v in pairs(props) do
		p[k] = v
	end
	p.Parent = fxFolder
	return p
end

local floating = 0
local function floatText(pos, text, color, big)
	if floating > 40 then
		return
	end
	floating += 1
	local a = fxPart({ Size = Vector3.new(0.2, 0.2, 0.2), Transparency = 1, Position = pos + Vector3.new(rng:NextNumber(-1, 1), 1, rng:NextNumber(-1, 1)) })
	local bb = Instance.new("BillboardGui")
	bb.Size = big and UDim2.fromOffset(220, 60) or UDim2.fromOffset(120, 34)
	bb.AlwaysOnTop = true
	bb.MaxDistance = 80
	bb.Parent = a
	local l = label(bb, { Size = UDim2.fromScale(1, 1), Text = text, TextColor3 = color })
	pop(l, big and 0.3 or 0.5)
	tween(a, 0.9, { Position = a.Position + Vector3.new(0, big and 6 or 4, 0) })
	task.delay(0.45, function()
		tween(l, 0.45, { TextTransparency = 1 })
		tween(l:FindFirstChildOfClass("UIStroke"), 0.45, { Transparency = 1 })
	end)
	task.delay(0.95, function()
		a:Destroy()
		floating -= 1
	end)
end

local function debris(pos, color, count)
	for _ = 1, count or 4 do
		local p = Instance.new("Part")
		p.Size = Vector3.new(0.6, 0.6, 0.6)
		p.Color = color
		p.Material = Enum.Material.SmoothPlastic
		p.CanCollide = false
		p.CanQuery = false
		p.CanTouch = false
		p.Position = pos
		p.AssemblyLinearVelocity = Vector3.new(rng:NextInteger(-12, 12), rng:NextInteger(8, 22), rng:NextInteger(-12, 12))
		p.AssemblyAngularVelocity = Vector3.new(rng:NextInteger(-10, 10), rng:NextInteger(-10, 10), rng:NextInteger(-10, 10))
		p.Parent = fxFolder
		tween(p, 0.6, { Size = Vector3.new(0.1, 0.1, 0.1) })
		Debris:AddItem(p, 0.6)
	end
end

BlockFXRE.OnClientEvent:Connect(function(list)
	for _, fx in ipairs(list) do
		local pos, text, color, big = fx[1], fx[2], fx[3], fx[4]
		floatText(pos, text, color, big)
		debris(pos, color, big and 10 or 5)
		if big then
			local ring = fxPart({ Shape = Enum.PartType.Ball, Size = Vector3.new(2, 2, 2), Position = pos, Material = Enum.Material.Neon, Color = color, Transparency = 0.2 })
			tween(ring, 0.5, { Size = Vector3.new(12, 12, 12), Transparency = 1 })
			Debris:AddItem(ring, 0.55)
		end
	end
end)

-- Little squish when a block is hit
local squishing = {}
local function squish(part)
	if not part or part == vaultDoor or squishing[part] or not part.Parent then
		return
	end
	squishing[part] = true
	local s = Vector3.new(Config.BLOCK, Config.BLOCK, Config.BLOCK)
	local t = TweenService:Create(part, TweenInfo.new(0.06, Enum.EasingStyle.Quad, Enum.EasingDirection.Out, 0, true), { Size = s * 0.86 })
	t:Play()
	t.Completed:Connect(function()
		squishing[part] = nil
	end)
end

-- Camera shake
local shake = 0
RunService:BindToRenderStep("DigShake", Enum.RenderPriority.Camera.Value + 1, function()
	if shake > 0.02 then
		camera.CFrame = camera.CFrame * CFrame.new(rng:NextNumber(-1, 1) * shake, rng:NextNumber(-1, 1) * shake, 0) * CFrame.Angles(0, 0, rng:NextNumber(-1, 1) * shake * 0.02)
		shake *= 0.88
	end
end)

ShakeRE.OnClientEvent:Connect(function(pos, size)
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	local dist = root and (root.Position - pos).Magnitude or 1000
	shake = math.max(shake, math.clamp(size * 0.6 * (1 - dist / 200), 0, 3))
	local ball = fxPart({ Shape = Enum.PartType.Ball, Size = Vector3.new(2, 2, 2), Position = pos, Material = Enum.Material.Neon, Color = Color3.fromRGB(255, 170, 60), Transparency = 0.1 })
	tween(ball, 0.45, { Size = Vector3.new(1, 1, 1) * size * Config.BLOCK * 2.2, Transparency = 1, Color = Color3.fromRGB(255, 80, 30) })
	Debris:AddItem(ball, 0.5)
	debris(pos, Color3.fromRGB(255, 140, 40), 14)
end)

-- Drone laser
ZapRE.OnClientEvent:Connect(function(body, targetPos, color)
	if not body or not body.Parent then
		return
	end
	local from = body.Position
	local dist = (targetPos - from).Magnitude
	local beam = fxPart({
		Size = Vector3.new(0.25, 0.25, dist),
		CFrame = CFrame.lookAt((from + targetPos) / 2, targetPos),
		Material = Enum.Material.Neon,
		Color = color,
		Transparency = 0.1,
	})
	tween(beam, 0.25, { Transparency = 1, Size = Vector3.new(0.05, 0.05, dist) })
	Debris:AddItem(beam, 0.3)
	debris(targetPos, color, 3)
	local eye = body.Parent:FindFirstChild("Eye")
	if eye then
		tween(eye, 0.1, { Color = WHITE }).Completed:Connect(function()
			tween(eye, 0.2, { Color = Color3.fromRGB(120, 255, 255) })
		end)
	end
end)

-- Super Dig beam
SuperDigRE.OnClientEvent:Connect(function(pos, depth)
	local beam = fxPart({
		Size = Vector3.new(Config.BLOCK * 3, depth, Config.BLOCK * 3),
		Position = pos - Vector3.new(0, depth / 2, 0),
		Material = Enum.Material.Neon,
		Color = Color3.fromRGB(120, 220, 255),
		Transparency = 0.2,
	})
	tween(beam, 0.7, { Transparency = 1, Size = Vector3.new(0.5, depth, 0.5) })
	Debris:AddItem(beam, 0.75)
	local ring = fxPart({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(0.4, 4, 4), CFrame = CFrame.new(pos - Vector3.new(0, 3, 0)) * CFrame.Angles(0, 0, math.rad(90)), Material = Enum.Material.Neon, Color = Color3.fromRGB(120, 220, 255) })
	tween(ring, 0.5, { Size = Vector3.new(0.4, 30, 30), Transparency = 1 })
	Debris:AddItem(ring, 0.55)
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	if root and (root.Position - pos).Magnitude < 6 then
		doFlash(Color3.fromRGB(120, 220, 255), 0.4)
	end
end)

--------------------------------------------------------------------------
-- Pickaxe swing animation (everyone sees each other's swings)
--------------------------------------------------------------------------
local swinging = {}
local function findShoulder(char)
	local upper = char:FindFirstChild("RightUpperArm")
	local joint = upper and upper:FindFirstChild("RightShoulder")
	if not joint then
		local torso = char:FindFirstChild("Torso")
		joint = torso and torso:FindFirstChild("Right Shoulder")
	end
	if not joint then
		for _, d in ipairs(char:GetDescendants()) do
			if (d.Name == "RightShoulder" or d.Name == "Right Shoulder") and (d:IsA("Motor6D") or d:IsA("AnimationConstraint")) then
				joint = d
				break
			end
		end
	end
	return joint
end

-- 0 -> 1 progress of a swing -> arm angle: wind up, slam down past the block, recover
local function swingAngle(a)
	if a < 0.4 then
		local k = a / 0.4
		return 140 * (1 - (1 - k) * (1 - k))
	elseif a < 0.65 then
		local k = (a - 0.4) / 0.25
		return 140 - 160 * k * k
	end
	local k = (a - 0.65) / 0.35
	return -20 * (1 - k)
end

-- The swing is layered on top of the walk/idle animation by bending the shoulder
-- joint's Transform every frame (works for R6, R15 and the new avatar joints).
local function swing(char, interval)
	if not char or swinging[char] then
		return
	end
	local joint = findShoulder(char)
	if not joint then
		return
	end
	swinging[char] = { joint = joint, start = os.clock(), dur = math.clamp(interval or 0.4, 0.16, 0.5) }
end

RunService.Stepped:Connect(function()
	local now = os.clock()
	for char, s in pairs(swinging) do
		local j = s.joint
		local a = (now - s.start) / s.dur
		pcall(function()
			-- if the animator did not reset the joint this frame, take our last bend back off
			local base = j.Transform
			if s.written and base == s.written then
				base = s.written * s.offset:Inverse()
			end
			if a >= 1 or not j.Parent then
				j.Transform = base
				swinging[char] = nil
				return
			end
			s.offset = CFrame.Angles(math.rad(swingAngle(a)), 0, 0)
			s.written = base * s.offset
			j.Transform = s.written
		end)
		if a >= 1 then
			swinging[char] = nil
		end
	end
end)

SwingRE.OnClientEvent:Connect(function(who, interval)
	if who ~= player and who.Character then
		swing(who.Character, interval)
	end
end)

--------------------------------------------------------------------------
-- Menus (pop in/out)
--------------------------------------------------------------------------
local panels = {}
local function closePanel(p)
	if not p.Visible then
		return
	end
	local s = scaler(p)
	tween(s, 0.15, { Scale = 0.6 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In).Completed:Connect(function()
		if s.Scale <= 0.61 then
			p.Visible = false
		end
	end)
end
local function openPanel(p)
	for _, other in ipairs(panels) do
		if other ~= p then
			other.Visible = false
		end
	end
	p.Visible = true
	local s = scaler(p)
	s.Scale = 0.6
	tween(s, 0.3, { Scale = 1 }, Enum.EasingStyle.Back)
end
local function togglePanel(p)
	if p.Visible then
		closePanel(p)
	else
		openPanel(p)
	end
end

local function makePanel(title)
	local p = frame(gui, {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
		Size = UDim2.fromScale(0.6, 0.74),
		BackgroundTransparency = 0.06,
		Visible = false,
		ZIndex = 5,
	})
	p.BackgroundColor3 = Color3.fromRGB(55, 125, 235)
	corner(p, 18)
	local st = Instance.new("UIStroke")
	st.Thickness = 4
	st.Color = Color3.fromRGB(15, 12, 20)
	st.Parent = p
	local pg = Instance.new("UIGradient")
	pg.Rotation = 90
	pg.Color = ColorSequence.new(Color3.new(1, 1, 1), Color3.new(0.62, 0.62, 0.72))
	pg.Parent = p
	local lim = Instance.new("UISizeConstraint")
	lim.MinSize = Vector2.new(320, 250)
	lim.MaxSize = Vector2.new(620, 460)
	lim.Parent = p
	label(p, { Size = UDim2.new(1, -60, 0, 40), Position = UDim2.fromOffset(12, 6), Text = title, TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 6 })
	local close = button(p, "X", Color3.fromRGB(200, 60, 60), { Size = UDim2.fromOffset(40, 40), Position = UDim2.new(1, -48, 0, 6), ZIndex = 6 })
	close.MouseButton1Click:Connect(function()
		closePanel(p)
	end)
	table.insert(panels, p)
	return p
end

-- Shop
local shop = makePanel("🛒 SHOP")
local TABS = {
	{ id = "Drill", text = "⛏️ Picks" },
	{ id = "Pack", text = "🎒 Bags" },
	{ id = "Drone", text = "🤖 Drones" },
	{ id = "TNT", text = "💣 TNT" },
	{ id = "Robux", text = "⭐ VIP" },
}
local tab = "Drill"
local tabButtons = {}
for i, t in ipairs(TABS) do
	local b = button(shop, t.text, Color3.fromRGB(80, 80, 90), {
		Size = UDim2.new(0.2, -6, 0, 34),
		Position = UDim2.new((i - 1) * 0.2, i == 1 and 10 or 3, 0, 52),
		ZIndex = 6,
	})
	tabButtons[t.id] = b
end
local list = Instance.new("ScrollingFrame")
list.BackgroundTransparency = 1
list.BorderSizePixel = 0
list.Position = UDim2.fromOffset(12, 94)
list.Size = UDim2.new(1, -24, 1, -106)
list.AutomaticCanvasSize = Enum.AutomaticSize.Y
list.CanvasSize = UDim2.new()
list.ScrollBarThickness = 6
list.ZIndex = 6
list.Parent = shop
local listLayout = Instance.new("UIListLayout")
listLayout.Padding = UDim.new(0, 6)
listLayout.Parent = list

local robuxPrices = {}
local function robuxPrice(id, infoType, onDone)
	if robuxPrices[id] then
		return robuxPrices[id]
	end
	task.spawn(function()
		local ok, info = pcall(function()
			return MarketplaceService:GetProductInfo(id, infoType)
		end)
		if ok and info and info.PriceInRobux then
			robuxPrices[id] = "R$ " .. info.PriceInRobux
			onDone()
		end
	end)
	return "R$ ..."
end

local refreshShop
local function row(title, info, btnText, btnColor, onClick, titleColor)
	local r = frame(list, { Size = UDim2.new(1, -8, 0, 56), BackgroundColor3 = Color3.fromRGB(25, 55, 140), BackgroundTransparency = 0.15, ZIndex = 6 })
	corner(r, 12)
	label(r, { Size = UDim2.new(0.62, 0, 0.55, 0), Position = UDim2.fromOffset(10, 3), Text = title, TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 7, TextColor3 = titleColor or WHITE })
	label(r, { Size = UDim2.new(0.62, 0, 0.36, 0), Position = UDim2.new(0, 10, 0.58, 0), Text = info, TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = Color3.fromRGB(190, 190, 200), ZIndex = 7 })
	local b = button(r, btnText, btnColor, { Size = UDim2.new(0.33, 0, 1, -12), Position = UDim2.new(0.65, 0, 0, 6), ZIndex = 7 })
	if onClick then
		b.MouseButton1Click:Connect(onClick)
	end
end

function refreshShop()
	for _, c in ipairs(list:GetChildren()) do
		if c:IsA("Frame") then
			c:Destroy()
		end
	end
	for id, b in pairs(tabButtons) do
		b.BackgroundColor3 = id == tab and Color3.fromRGB(60, 120, 220) or Color3.fromRGB(80, 80, 90)
	end
	local gold = player:GetAttribute("Gold") or 0
	local orange, grey, green, dim = Color3.fromRGB(240, 170, 30), Color3.fromRGB(90, 90, 100), Color3.fromRGB(60, 160, 80), Color3.fromRGB(120, 100, 60)

	if tab == "Drill" or tab == "Pack" or tab == "Drone" then
		local items = tab == "Drill" and Config.Drills or (tab == "Pack" and Config.Packs or Config.Drones)
		local current = player:GetAttribute(tab) or (tab == "Drone" and 0 or 1)
		for i, item in ipairs(items) do
			local info
			if tab == "Drill" then
				info = "Power " .. item.damage .. "  •  Speed " .. item.interval .. "s" .. (item.radius > 0 and "  •  3x3 DIG!" or "")
			elseif tab == "Pack" then
				info = "Holds " .. Config.fmt(item.capacity) .. " blocks"
			else
				info = "Digs by itself  •  Power " .. item.damage .. " every " .. item.interval .. "s"
			end
			local text, color
			if i == current then
				text, color = "EQUIPPED", green
			elseif i < current then
				text, color = "OWNED", grey
			else
				text = Config.fmt(item.price) .. " 💰"
				color = gold >= item.price and orange or dim
			end
			row(item.name, info, text, color, i > current and function()
				BuyRE:FireServer(tab, i)
			end or nil, item.color)
		end
	elseif tab == "TNT" then
		local price = Config.tntPrice(player:GetAttribute("MaxDepth") or 0) * Config.TNT.packSize
		row("💣 Dynamite x" .. Config.TNT.packSize, "Throw with E or the TNT button. Blows up a big hole!", Config.fmt(price) .. " 💰", gold >= price and orange or dim, function()
			BuyRE:FireServer("TNT")
		end)
		row("⚡ Super Dig", "Free! Charges as you dig. Press F to blast down " .. Config.SUPER_DIG_DEPTH .. " blocks.", "FREE", green, nil)
	else
		for _, gp in ipairs(Config.GamePasses) do
			local owned = player:GetAttribute("Pass_" .. gp.key) == true
			local text, color, click
			if owned then
				text, color = "OWNED", green
			elseif gp.id == 0 then
				text, color = "Coming soon", grey
			else
				text, color = robuxPrice(gp.id, Enum.InfoType.GamePass, refreshShop), Color3.fromRGB(30, 170, 90)
				click = function()
					MarketplaceService:PromptGamePassPurchase(player, gp.id)
				end
			end
			row(gp.name, gp.info, text, color, click, GOLD)
		end
		for _, pr in ipairs(Config.Products) do
			local text, color, click
			if pr.id == 0 then
				text, color = "Coming soon", grey
			else
				text, color = robuxPrice(pr.id, Enum.InfoType.Product, refreshShop), Color3.fromRGB(30, 170, 90)
				click = function()
					MarketplaceService:PromptProductPurchase(player, pr.id)
				end
			end
			row(pr.name, pr.info, text, color, click)
		end
	end
end

for id, b in pairs(tabButtons) do
	b.MouseButton1Click:Connect(function()
		tab = id
		refreshShop()
	end)
end

-- Rebirth
local rebirth = makePanel("🌟 REBIRTH")
local rebirthInfo = label(rebirth, { Size = UDim2.new(1, -40, 0.55, 0), Position = UDim2.fromOffset(20, 56), ZIndex = 6, TextWrapped = true })
local rebirthBtn = button(rebirth, "REBIRTH!", Color3.fromRGB(150, 80, 220), { AnchorPoint = Vector2.new(0.5, 1), Size = UDim2.new(0.6, 0, 0, 54), Position = UDim2.new(0.5, 0, 1, -16), ZIndex = 6 })
rebirthBtn.MouseButton1Click:Connect(function()
	RebirthRE:FireServer()
	closePanel(rebirth)
end)

-- Codes
local codes = makePanel("🎁 CODES")
local box = Instance.new("TextBox")
box.PlaceholderText = "Type a code..."
box.Text = ""
box.Font = FONT
box.TextScaled = true
box.TextColor3 = Color3.new(0, 0, 0)
box.BackgroundColor3 = WHITE
box.Size = UDim2.new(1, -40, 0, 50)
box.Position = UDim2.fromOffset(20, 64)
box.ZIndex = 6
box.ClearTextOnFocus = false
corner(box, 10)
pad(box, 6)
box.Parent = codes
local codeResult = label(codes, { Size = UDim2.new(1, -40, 0, 34), Position = UDim2.fromOffset(20, 124), ZIndex = 6, Text = "Get new codes on our socials!" })
local redeem = button(codes, "REDEEM", Color3.fromRGB(60, 170, 90), { AnchorPoint = Vector2.new(0.5, 1), Size = UDim2.new(0.6, 0, 0, 54), Position = UDim2.new(0.5, 0, 1, -16), ZIndex = 6 })
redeem.MouseButton1Click:Connect(function()
	codeResult.Text = "..."
	local ok, msg = pcall(function()
		return RedeemRF:InvokeServer(box.Text)
	end)
	codeResult.Text = ok and msg or "Try again."
	pop(codeResult, 1.3)
end)

-- Left buttons
local sideL = Instance.new("Frame")
sideL.BackgroundTransparency = 1
sideL.AnchorPoint = Vector2.new(0, 0.5)
sideL.Position = UDim2.new(0, 10, 0.55, 0)
sideL.Size = UDim2.fromOffset(120, 286)
sideL.Parent = gui
local sideList = Instance.new("UIListLayout")
sideList.Padding = UDim.new(0, 8)
sideList.Parent = sideL
local surfaceBtn = button(sideL, "⬆️ SURFACE", Color3.fromRGB(230, 120, 40), { Size = UDim2.new(1, 0, 0, 50) })
local shopBtn = button(sideL, "🛒 SHOP", Color3.fromRGB(60, 120, 220), { Size = UDim2.new(1, 0, 0, 50) })
local vipBtn = button(sideL, "⭐ VIP", Color3.fromRGB(230, 170, 20), { Size = UDim2.new(1, 0, 0, 50) })
local rebirthOpen = button(sideL, "🌟 REBIRTH", Color3.fromRGB(150, 80, 220), { Size = UDim2.new(1, 0, 0, 50) })
local codesBtn = button(sideL, "🎁 CODES", Color3.fromRGB(60, 170, 90), { Size = UDim2.new(1, 0, 0, 50) })
surfaceBtn.MouseButton1Click:Connect(function()
	SurfaceRE:FireServer()
end)
shopBtn.MouseButton1Click:Connect(function()
	if tab == "Robux" then
		tab = "Drill"
	end
	refreshShop()
	togglePanel(shop)
end)
vipBtn.MouseButton1Click:Connect(function()
	tab = "Robux"
	refreshShop()
	openPanel(shop)
end)
rebirthOpen.MouseButton1Click:Connect(function()
	togglePanel(rebirth)
end)
codesBtn.MouseButton1Click:Connect(function()
	togglePanel(codes)
end)

-- Right buttons: TNT and Super Dig
local sideR = Instance.new("Frame")
sideR.BackgroundTransparency = 1
sideR.AnchorPoint = Vector2.new(1, 0.5)
sideR.Position = UDim2.new(1, -10, 0.42, 0)
sideR.Size = UDim2.fromOffset(130, 128)
sideR.Parent = gui
local sideRList = Instance.new("UIListLayout")
sideRList.Padding = UDim.new(0, 8)
sideRList.Parent = sideR
local tntBtn = button(sideR, "💣 TNT", Color3.fromRGB(200, 50, 50), { Size = UDim2.new(1, 0, 0, 56) })
local superBtn = button(sideR, "⚡ SUPER", Color3.fromRGB(40, 60, 90), { Size = UDim2.new(1, 0, 0, 56), ClipsDescendants = true })
superBtn.Text = ""
local superFill = frame(superBtn, { Size = UDim2.fromScale(0, 1), Position = UDim2.fromOffset(-6, -6), BackgroundColor3 = Color3.fromRGB(80, 190, 255), BackgroundTransparency = 0.1, ZIndex = 1 })
corner(superFill, 10)
local superText = label(superBtn, { Size = UDim2.fromScale(1, 1), ZIndex = 2, Text = "⚡ SUPER" })

local function throwTNT()
	local dir = camera.CFrame.LookVector
	ThrowRE:FireServer(dir)
	if (player:GetAttribute("TNT") or 0) > 0 and player.Character then
		swing(player.Character, 0.35)
	end
end
local function superDig()
	SuperDigRE:FireServer()
end
tntBtn.MouseButton1Click:Connect(throwTNT)
superBtn.MouseButton1Click:Connect(superDig)

--------------------------------------------------------------------------
-- Simulator HUD: quest banner, level bar, rainbow boosts, gift, claimed popups
--------------------------------------------------------------------------
local ClaimedRE, GiftRE = R("Claimed"), R("ClaimGift")
local SoundService = game:GetService("SoundService")
local BLACK = Color3.fromRGB(15, 12, 20)
local function sfx(name, volume)
	local folder = SoundService:FindFirstChild("SFX") or SoundService
	local snd = folder and folder:FindFirstChild(name)
	if snd and snd:IsA("Sound") then
		local c = snd:Clone()
		c.Volume = (volume or 1) * snd.Volume
		c.Parent = SoundService
		c:Play()
		Debris:AddItem(c, 8)
	end
end
local function outline(p, t)
	local st = Instance.new("UIStroke")
	st.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	st.Thickness = t or 3
	st.Color = BLACK
	st.Parent = p
	return st
end
local RAINBOW = ColorSequence.new({
	ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 70, 70)),
	ColorSequenceKeypoint.new(0.2, Color3.fromRGB(255, 170, 40)),
	ColorSequenceKeypoint.new(0.4, Color3.fromRGB(255, 240, 60)),
	ColorSequenceKeypoint.new(0.6, Color3.fromRGB(70, 230, 90)),
	ColorSequenceKeypoint.new(0.8, Color3.fromRGB(60, 160, 255)),
	ColorSequenceKeypoint.new(1, Color3.fromRGB(200, 90, 255)),
})
local rainbowGradients = {}
local function rainbow(btn)
	btn.BackgroundColor3 = WHITE
	local old = btn:FindFirstChildOfClass("UIGradient")
	if old then
		old:Destroy()
	end
	local g = Instance.new("UIGradient")
	g.Color = RAINBOW
	g.Parent = btn
	table.insert(rainbowGradients, g)
	return g
end

-- Quest banner (top centre)
local questCard = frame(gui, {
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 6),
	Size = UDim2.fromOffset(420, 62),
	BackgroundColor3 = Color3.fromRGB(255, 205, 60),
	BackgroundTransparency = 0,
})
corner(questCard, 14)
outline(questCard, 3)
do
	local g = Instance.new("UIGradient")
	g.Rotation = 90
	g.Color = ColorSequence.new(Color3.new(1, 1, 1), Color3.new(0.78, 0.7, 0.55))
	g.Parent = questCard
end
local questText = label(questCard, { Position = UDim2.fromOffset(10, 3), Size = UDim2.new(1, -20, 0, 30), Text = "📜 Quest" })
textStroke(questText, 2.5)
local questBar = frame(questCard, { Position = UDim2.new(0, 12, 0, 36), Size = UDim2.new(1, -24, 0, 18), BackgroundColor3 = Color3.fromRGB(60, 40, 20), BackgroundTransparency = 0 })
corner(questBar, 9)
outline(questBar, 2)
local questFill = frame(questBar, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = Color3.fromRGB(90, 225, 90), BackgroundTransparency = 0 })
corner(questFill, 9)
local questNums = label(questBar, { Size = UDim2.fromScale(1, 1), ZIndex = 3, Text = "" })

local function refreshQuest()
	local q = Config.questInfo(player:GetAttribute("Quest") or 1)
	local prog = player:GetAttribute("QuestProgress") or 0
	if q.kind == "depth" then
		prog = math.max(prog, player:GetAttribute("MaxDepth") or 0)
	end
	prog = math.min(prog, q.goal)
	questText.Text = "📜 " .. q.text .. "   🎁 " .. Config.fmt(q.gold)
	tween(questFill, 0.3, { Size = UDim2.fromScale(math.clamp(prog / q.goal, 0, 1), 1) })
	questNums.Text = (q.kind == "gold" and Config.fmt(prog) or tostring(prog)) .. " / " .. (q.kind == "gold" and Config.fmt(q.goal) or tostring(q.goal))
end

-- Level bar (bottom centre)
local levelCard = frame(gui, {
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -8),
	Size = UDim2.fromOffset(380, 30),
	BackgroundColor3 = Color3.fromRGB(30, 30, 45),
	BackgroundTransparency = 0,
})
corner(levelCard, 15)
outline(levelCard, 3)
local levelFill = frame(levelCard, { Size = UDim2.fromScale(0, 1), BackgroundColor3 = Color3.fromRGB(80, 200, 255), BackgroundTransparency = 0 })
corner(levelFill, 15)
do
	local g = Instance.new("UIGradient")
	g.Rotation = 90
	g.Color = ColorSequence.new(Color3.new(1, 1, 1), Color3.new(0.6, 0.6, 0.75))
	g.Parent = levelFill
end
local levelText = label(levelCard, { Size = UDim2.new(1, 0, 1, -4), Position = UDim2.fromOffset(0, 2), ZIndex = 3, Text = "Miner rank 1" })
local levelBadge = label(levelCard, {
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.new(0, 0, 0.5, 0),
	Size = UDim2.fromOffset(46, 46),
	ZIndex = 4,
	Text = "1",
	BackgroundTransparency = 0,
	BackgroundColor3 = Color3.fromRGB(255, 200, 50),
})
corner(levelBadge, 23)
outline(levelBadge, 3)

local function refreshLevel()
	local lvl = player:GetAttribute("Level") or 1
	local xp, need = player:GetAttribute("XP") or 0, player:GetAttribute("XPNext") or 1
	levelBadge.Text = tostring(lvl)
	levelText.Text = "⛏️ Miner rank " .. lvl .. "   " .. Config.fmt(xp) .. " / " .. Config.fmt(need) .. " XP"
	tween(levelFill, 0.25, { Size = UDim2.fromScale(math.clamp(xp / math.max(need, 1), 0.04, 1), 1) })
end

-- Rainbow boost row (above the level bar)
local boostRow = Instance.new("Frame")
boostRow.BackgroundTransparency = 1
boostRow.AnchorPoint = Vector2.new(0.5, 1)
boostRow.Position = UDim2.new(0.5, 0, 1, -46)
boostRow.Size = UDim2.fromOffset(520, 48)
boostRow.Parent = gui
local boostLayout = Instance.new("UIListLayout")
boostLayout.FillDirection = Enum.FillDirection.Horizontal
boostLayout.HorizontalAlignment = Enum.HorizontalAlignment.Center
boostLayout.Padding = UDim.new(0, 10)
boostLayout.Parent = boostRow

-- smaller quest banner, boost row and rank bar on phones held sideways
do
	local scales = {}
	for _, o in ipairs({ questCard, levelCard, boostRow }) do
		local sc = Instance.new("UIScale")
		sc.Parent = o
		table.insert(scales, sc)
	end
	local cam = workspace.CurrentCamera
	local function fit()
		local short = cam.ViewportSize.Y < 540
		for _, sc in ipairs(scales) do
			sc.Scale = short and 0.66 or 1
		end
		boostRow.Position = UDim2.new(0.5, 0, 1, short and -34 or -46)
	end
	fit()
	cam:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
end

-- big wings and capes blocked the whole view down in the mine: hide your own (only for you) underground
task.spawn(function()
	while true do
		task.wait(0.4)
		local ch = player.Character
		if ch then
			local rt = ch:FindFirstChild("HumanoidRootPart")
			local under = rt and rt.Position.Y < Config.SURFACE_Y - Config.BLOCK
			for _, a in ipairs(ch:GetChildren()) do
				local h = a:IsA("Accessory") and a:FindFirstChild("Handle")
				if h and math.max(h.Size.X, h.Size.Y, h.Size.Z) > 2.4 then
					-- not LocalTransparencyModifier: Roblox's camera resets that one when a wall pushes it close
					local was = h:GetAttribute("Was")
					if under then
						if not was then
							h:SetAttribute("Was", h.Transparency)
						end
						h.Transparency = 1
					elseif was then
						h.Transparency = was
						h:SetAttribute("Was", nil)
					end
				end
			end
		end
	end
end)

local function passId(key)
	for _, gp in ipairs(Config.GamePasses) do
		if gp.key == key then
			return gp.id
		end
	end
	return 0
end

local giftBtn = button(boostRow, "🎁 GIFT", Color3.fromRGB(255, 110, 190), { Size = UDim2.fromOffset(120, 46) })
local goldBoostBtn = button(boostRow, "💰 2x GOLD", WHITE, { Size = UDim2.fromOffset(130, 46) })
rainbow(goldBoostBtn)
local autoBtn = button(boostRow, "🤖 AUTO DIG", Color3.fromRGB(90, 90, 110), { Size = UDim2.fromOffset(130, 46) })
local fastBtn = button(boostRow, "⚡ FAST DIG", WHITE, { Size = UDim2.fromOffset(120, 46) })
rainbow(fastBtn)

local autoDig = false
local function refreshBoosts()
	goldBoostBtn.Text = player:GetAttribute("Pass_VIP") and "💰 2x ✅" or "💰 2x GOLD"
	fastBtn.Text = player:GetAttribute("Pass_FastDig") and "⚡ FAST ✅" or "⚡ FAST DIG"
	autoBtn.Text = autoDig and "🤖 AUTO: ON" or "🤖 AUTO: OFF"
	autoBtn.BackgroundColor3 = autoDig and Color3.fromRGB(60, 200, 90) or Color3.fromRGB(90, 90, 110)
end
local function promptPass(key)
	if player:GetAttribute("Pass_" .. key) then
		return
	end
	local id = passId(key)
	if id > 0 then
		MarketplaceService:PromptGamePassPurchase(player, id)
	end
end
goldBoostBtn.MouseButton1Click:Connect(function()
	promptPass("VIP")
end)
fastBtn.MouseButton1Click:Connect(function()
	promptPass("FastDig")
end)
autoBtn.MouseButton1Click:Connect(function()
	autoDig = not autoDig
	refreshBoosts()
	pop(autoBtn, 1.15)
end)
giftBtn.MouseButton1Click:Connect(function()
	GiftRE:FireServer()
end)

-- "CLAIM ME" sign over the gift chest (each player sees their own timer)
local giftSign = Instance.new("BillboardGui")
giftSign.Size = UDim2.fromOffset(200, 70)
giftSign.StudsOffset = Vector3.new(0, 7, 0)
giftSign.AlwaysOnTop = true
giftSign.MaxDistance = 160
giftSign.Parent = gui
local giftSignText = Instance.new("TextLabel")
giftSignText.BackgroundTransparency = 1
giftSignText.Size = UDim2.fromScale(1, 1)
giftSignText.Font = FONT
giftSignText.TextScaled = true
giftSignText.TextColor3 = Color3.fromRGB(255, 240, 120)
giftSignText.Parent = giftSign
textStroke(giftSignText, 3)
task.spawn(function()
	local chest = workspace:WaitForChild("World"):WaitForChild("GiftChest", 30)
	if chest then
		giftSign.Adornee = chest:WaitForChild("Base")
	end
end)

-- big "+ claimed!" popups
local claimStack = 0
ClaimedRE.OnClientEvent:Connect(function(title, sub, kind)
	claimStack += 1
	local y = 0.36 + ((claimStack - 1) % 3) * 0.1
	local card = frame(gui, {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, y),
		Size = UDim2.fromOffset(360, 84),
		BackgroundColor3 = WHITE,
		BackgroundTransparency = 0,
		ZIndex = 40,
	})
	corner(card, 16)
	outline(card, 4)
	local g = Instance.new("UIGradient")
	g.Color = kind == "level" and RAINBOW
		or (kind == "gift" and ColorSequence.new(Color3.fromRGB(255, 120, 200), Color3.fromRGB(255, 200, 90))
		or ColorSequence.new(Color3.fromRGB(80, 220, 110), Color3.fromRGB(40, 170, 220)))
	g.Parent = card
	local t1 = label(card, { Position = UDim2.fromOffset(8, 6), Size = UDim2.new(1, -16, 0, 42), Text = title, ZIndex = 41 })
	textStroke(t1, 3)
	local t2 = label(card, { Position = UDim2.fromOffset(8, 48), Size = UDim2.new(1, -16, 0, 28), Text = sub, TextColor3 = Color3.fromRGB(255, 245, 160), ZIndex = 41 })
	textStroke(t2, 2.5)
	local sc = scaler(card)
	sc.Scale = 0.1
	card.Rotation = -8
	tween(sc, 0.45, { Scale = 1 }, Enum.EasingStyle.Back)
	tween(card, 0.45, { Rotation = 0 }, Enum.EasingStyle.Back)
	sfx(kind == "level" and "Fanfare" or "Cash", 0.9)
	confetti(kind == "level" and 40 or 18)
	task.delay(2.4, function()
		tween(card, 0.4, { Position = UDim2.fromScale(0.5, y - 0.08) })
		tween(sc, 0.4, { Scale = 0 }, Enum.EasingStyle.Back, Enum.EasingDirection.In)
		Debris:AddItem(card, 0.45)
		claimStack = math.max(0, claimStack - 1)
	end)
end)

-- level-up / quest bar bumps
local lastLevel = player:GetAttribute("Level") or 1
player.AttributeChanged:Connect(function(name)
	if name == "Level" or name == "XP" or name == "XPNext" then
		local lvl = player:GetAttribute("Level") or 1
		if lvl > lastLevel then
			pop(levelBadge, 1.6)
		end
		lastLevel = lvl
		refreshLevel()
	elseif name == "Quest" or name == "QuestProgress" or name == "MaxDepth" then
		refreshQuest()
		if name == "QuestProgress" then
			pop(questNums, 1.15)
		end
	elseif name == "Pass_VIP" or name == "Pass_FastDig" then
		refreshBoosts()
	end
end)
refreshLevel()
refreshQuest()
refreshBoosts()

-- shrink the new bars on small (phone) screens
local function fitScreen()
	local w = camera.ViewportSize.X
	local k = math.clamp(w / 1000, 0.62, 1)
	for _, f in ipairs({ questCard, levelCard, boostRow }) do
		scaler(f).Scale = k
	end
end
camera:GetPropertyChangedSignal("ViewportSize"):Connect(fitScreen)
fitScreen()

--------------------------------------------------------------------------
-- Stats refresh
--------------------------------------------------------------------------
local lastGold = player:GetAttribute("Gold") or 0
local function refreshStats(changed)
	local gold = player:GetAttribute("Gold") or 0
	if changed == nil or changed == "Gold" then
		tween(shownGold, 0.5, { Value = gold })
		if gold > lastGold then
			pop(goldLabel, 1.12)
		end
		lastGold = gold
	end
	local r = player:GetAttribute("Rebirths") or 0
	local bp, bpMax = player:GetAttribute("Backpack") or 0, player:GetAttribute("BackpackMax") or 0
	packLabel.Text = "🎒 " .. Config.fmt(bp) .. " / " .. Config.fmt(bpMax)
	packLabel.TextColor3 = (bpMax > 0 and bp >= bpMax) and Color3.fromRGB(255, 110, 90) or WHITE
	rebirthLabel.Text = "🌟 Rebirth " .. r .. "  •  x" .. tostring(player:GetAttribute("Multiplier") or 1) .. " gold"
	treasureLabel.Text = "📖 Treasures " .. (player:GetAttribute("Treasures") or 0) .. "/" .. #Config.Treasures
	local cost = Config.rebirthCost(r)
	rebirthInfo.Text = "Cost: " .. Config.fmt(cost) .. " gold\n\nResets your gold, pick and bag (you keep drones!).\nRebirth bonus goes from +"
		.. (r * Config.REBIRTH_BONUS * 100) .. "% to +" .. ((r + 1) * Config.REBIRTH_BONUS * 100) .. "% forever!"
	rebirthBtn.BackgroundColor3 = gold >= cost and Color3.fromRGB(150, 80, 220) or Color3.fromRGB(90, 80, 100)
	tntBtn.Text = "💣 TNT x" .. (player:GetAttribute("TNT") or 0)
	if changed == "TNT" or changed == "Drill" or changed == "Drone" or changed == "Pack" then
		pop(changed == "TNT" and tntBtn or goldLabel, 1.15)
	end
	if shop.Visible and changed ~= "Charge" and changed ~= "Backpack" then
		refreshShop()
	end
end
player.AttributeChanged:Connect(refreshStats)
refreshStats()

--------------------------------------------------------------------------
-- Digging input
--------------------------------------------------------------------------
local highlight = Instance.new("SelectionBox")
highlight.LineThickness = 0.06
highlight.Color3 = Color3.fromRGB(255, 230, 80)
highlight.SurfaceTransparency = 0.85
highlight.SurfaceColor3 = Color3.fromRGB(255, 230, 80)
highlight.Parent = camera

local params = RaycastParams.new()
params.FilterType = Enum.RaycastFilterType.Exclude

local holding = false
local activeTouch = nil
local lastSwing = 0

UserInputService.InputBegan:Connect(function(input, processed)
	if processed then
		return
	end
	if input.KeyCode == Enum.KeyCode.E then
		throwTNT()
	elseif input.KeyCode == Enum.KeyCode.F then
		superDig()
	elseif input.UserInputType == Enum.UserInputType.MouseButton1 then
		holding = true
	elseif input.UserInputType == Enum.UserInputType.Touch and not activeTouch then
		holding = true
		activeTouch = input
	end
end)

UserInputService.InputEnded:Connect(function(input)
	if input.UserInputType == Enum.UserInputType.MouseButton1 then
		holding = false
	elseif input == activeTouch then
		holding = false
		activeTouch = nil
	end
end)

local function screenRay()
	if activeTouch then
		local pos = activeTouch.Position
		return camera:ScreenPointToRay(pos.X, pos.Y)
	elseif UserInputService.MouseEnabled then
		local m = UserInputService:GetMouseLocation()
		return camera:ViewportPointToRay(m.X, m.Y)
	end
	return nil
end

local clock = 0
RunService.RenderStepped:Connect(function(dt)
	clock += dt
	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	local target, hitPos = nil, nil

	if root then
		local depth = math.max(0, math.floor((Config.SURFACE_Y - root.Position.Y) / Config.BLOCK))
		depthLabel.Text = "⬇️ " .. depth .. "m  (best " .. (player:GetAttribute("MaxDepth") or 0) .. "m)"
		vaultBar.Visible = depth >= Config.MAX_DEPTH - 40
		if vaultBar.Visible then
			local hp, maxHp = vaultDoor:GetAttribute("HP") or 0, vaultDoor:GetAttribute("MaxHP") or 1
			vaultFill.Size = UDim2.fromScale(math.clamp(hp / maxHp, 0, 1), 1)
			vaultText.Text = hp > 0 and ("🏆 VAULT " .. Config.fmt(hp) .. " HP") or "🏆 VAULT OPEN!"
		end

		local ray = screenRay()
		if ray then
			params.FilterDescendantsInstances = { char, fxFolder }
			local res = workspace:Raycast(ray.Origin, ray.Direction * 300, params)
			if res and (res.Instance.Parent == mineFolder or res.Instance == vaultDoor) and (res.Position - root.Position).Magnitude <= Config.REACH then
				target, hitPos = res.Instance, res.Position
			end
		end
	end

	highlight.Adornee = (target and target ~= vaultDoor) and target or nil
	if target then
		local hp = target:GetAttribute("HP") or 0
		local maxHp = target:GetAttribute("MaxHP") or 1
		local value = target:GetAttribute("Value")
		local hot = workspace:GetAttribute("HotOre") == target.Name and " 🔥x3" or ""
		infoLabel.Text = target.Name .. "  " .. Config.fmt(hp) .. "/" .. Config.fmt(maxHp) .. ((value and target ~= vaultDoor) and ("  •  " .. Config.fmt(value) .. "💰" .. hot) or "")
	else
		infoLabel.Text = ""
	end

	-- Auto Dig: no click needed, digs the block under you (or in front)
	local digging = holding and target ~= nil
	if autoDig and not digging and root then
		params.FilterDescendantsInstances = { char, fxFolder }
		local look = camera.CFrame.LookVector
		local tries = {
			{ root.Position, Vector3.new(0, -9, 0) },
			{ root.Position, Vector3.new(look.X, 0, look.Z).Unit * 9 },
			{ root.Position + Vector3.new(0, -2, 0), (Vector3.new(look.X, 0, look.Z).Unit * 6 + Vector3.new(0, -6, 0)) },
		}
		for _, t in ipairs(tries) do
			if t[2] == t[2] then -- skip NaN when looking straight down
				local res = workspace:Raycast(t[1], t[2], params)
				if res and (res.Instance.Parent == mineFolder or res.Instance == vaultDoor) then
					target, hitPos = res.Instance, res.Position
					digging = true
					break
				end
			end
		end
	end

	local drill = Config.Drills[player:GetAttribute("Drill") or 1] or Config.Drills[1]
	local interval = drill.interval * (player:GetAttribute("Pass_FastDig") and 0.7 or 1)
	if digging and target and os.clock() - lastSwing >= interval then
		lastSwing = os.clock()
		MineRE:FireServer(target)
		swing(char, interval)
		squish(target)
		debris(hitPos, target.Color, 3)
	end

	-- rainbow buttons shimmer
	for _, g in ipairs(rainbowGradients) do
		g.Offset = Vector2.new(math.sin(clock * 1.5) * 0.35, 0)
	end
	-- free gift timer
	local nextGift = player:GetAttribute("NextGift")
	if nextGift then
		local left = math.floor(nextGift - os.time())
		if left <= 0 then
			giftBtn.Text = "🎁 CLAIM!"
			giftSignText.Text = "🎁 CLAIM ME!"
			local bob = 1 + math.abs(math.sin(clock * 4)) * 0.08
			scaler(giftBtn).Scale = bob
			giftSign.StudsOffset = Vector3.new(0, 7 + math.sin(clock * 3) * 0.6, 0)
		else
			giftBtn.Text = string.format("🎁 %d:%02d", left // 60, left % 60)
			giftSignText.Text = string.format("🎁 %d:%02d", left // 60, left % 60)
		end
	end

	-- Super Dig charge
	local charge = player:GetAttribute("Charge") or 0
	local ratio = math.clamp(charge / Config.SUPER_DIG_COST, 0, 1)
	superFill.Size = UDim2.new(ratio, 12 * ratio, 1, 12)
	if ratio >= 1 then
		superText.Text = "⚡ SUPER! (F)"
		scaler(superBtn).Scale = 1 + math.sin(clock * 8) * 0.05
	else
		superText.Text = "⚡ " .. charge .. "/" .. Config.SUPER_DIG_COST
	end

	-- Drones bob and spin (for every player)
	for _, plr in ipairs(Players:GetPlayers()) do
		local c = plr.Character
		if c then
			for _, m in ipairs(c:GetChildren()) do
				if m.Name == "Drone" and m.PrimaryPart then
					local w = m.PrimaryPart:FindFirstChild("DroneWeld")
					local base = w and w:GetAttribute("Base")
					if base then
						local slot = m:GetAttribute("Slot") or 1
						w.C0 = CFrame.new(base + Vector3.new(0, math.sin(clock * 3 + slot) * 0.45, 0)) * CFrame.Angles(0, math.sin(clock * 1.3 + slot) * 0.5, 0)
					end
					local rotor = m:FindFirstChild("Rotor")
					local rw = rotor and rotor:FindFirstChild("PartWeld")
					if rw then
						rw.C0 = CFrame.new(0, 1, 0) * CFrame.Angles(0, clock * 25, 0)
					end
				end
			end
		end
	end

	-- Timers and events
	local now = workspace:GetServerTimeNow()
	local nextReset = workspace:GetAttribute("NextReset")
	if nextReset then
		local left = math.max(0, math.floor(nextReset - now))
		timerLabel.Text = string.format("⏳ Mine resets in %d:%02d", left // 60, left % 60)
	end
	local events = {}
	local hotOre, hotUntil = workspace:GetAttribute("HotOre"), workspace:GetAttribute("HotOreUntil") or 0
	if hotOre and hotUntil > now then
		local left = math.floor(hotUntil - now)
		table.insert(events, string.format("🔥 %s x3 (%d:%02d)", hotOre, left // 60, left % 60))
	end
	local luckUntil = workspace:GetAttribute("LuckUntil") or 0
	if luckUntil > now then
		local left = math.floor(luckUntil - now)
		table.insert(events, string.format("🍀 Luck x3 (%d:%02d)", left // 60, left % 60))
	end
	eventLabel.Text = table.concat(events, "   ")
end)
