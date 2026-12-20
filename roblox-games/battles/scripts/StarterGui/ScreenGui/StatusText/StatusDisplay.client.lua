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

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local displayValues = ReplicatedStorage:WaitForChild("DisplayValues")
local status = displayValues:WaitForChild("Status")

local textLabel = script.Parent
local screenGui = textLabel.Parent
local localPlayer = Players.LocalPlayer

local function updateText()
	textLabel.Text = status.Value
end

status.Changed:Connect(updateText)
updateText()

---------------------------------------------------------------------
-- Kill feed (top right)
---------------------------------------------------------------------
local feedFrame = Instance.new("Frame")
feedFrame.Name = "KillFeed"
feedFrame.BackgroundTransparency = 1
feedFrame.AnchorPoint = Vector2.new(1, 0)
feedFrame.Position = UDim2.new(1, -12, 0, 60)
feedFrame.Size = UDim2.new(0, 320, 0, 200)
feedFrame.Parent = screenGui

local layout = Instance.new("UIListLayout")
layout.SortOrder = Enum.SortOrder.LayoutOrder
layout.HorizontalAlignment = Enum.HorizontalAlignment.Right
layout.Padding = UDim.new(0, 4)
layout.Parent = feedFrame

local feedOrder = 0
local function addFeedLine(text, color)
	feedOrder += 1
	local line = Instance.new("TextLabel")
	line.LayoutOrder = feedOrder
	line.AutomaticSize = Enum.AutomaticSize.X
	line.Size = UDim2.new(0, 0, 0, 26)
	line.BackgroundColor3 = Color3.fromRGB(15, 15, 20)
	line.BackgroundTransparency = 0.35
	line.TextColor3 = color or Color3.new(1, 1, 1)
	line.Font = Enum.Font.GothamBold
	line.TextSize = 16
	line.Text = "  " .. text .. "  "
	Instance.new("UICorner", line).CornerRadius = UDim.new(0, 6)
	line.Parent = feedFrame

	-- keep the newest 6 lines
	local lines = {}
	for _, c in ipairs(feedFrame:GetChildren()) do
		if c:IsA("TextLabel") then table.insert(lines, c) end
	end
	table.sort(lines, function(a, b) return a.LayoutOrder < b.LayoutOrder end)
	while #lines > 6 do
		table.remove(lines, 1):Destroy()
	end

	task.delay(6, function()
		if line.Parent then
			local t = TweenService:Create(line, TweenInfo.new(0.5), { TextTransparency = 1, BackgroundTransparency = 1 })
			t:Play()
			t.Completed:Wait()
			line:Destroy()
		end
	end)
end

---------------------------------------------------------------------
-- Big centre banner (match start / winner)
---------------------------------------------------------------------
local banner = Instance.new("TextLabel")
banner.Name = "Banner"
banner.AnchorPoint = Vector2.new(0.5, 0.5)
banner.Position = UDim2.new(0.5, 0, 0.3, 0)
banner.Size = UDim2.new(0.8, 0, 0, 80)
banner.BackgroundTransparency = 1
banner.Font = Enum.Font.FredokaOne
banner.TextScaled = true
banner.TextColor3 = Color3.fromRGB(255, 215, 70)
banner.TextStrokeTransparency = 0.2
banner.TextTransparency = 1
banner.TextStrokeTransparency = 1
banner.Text = ""
banner.Parent = screenGui

local bannerToken = 0
local function showBanner(text, color)
	bannerToken += 1
	local myToken = bannerToken
	banner.Text = text
	banner.TextColor3 = color or Color3.fromRGB(255, 215, 70)
	banner.Size = UDim2.new(0.5, 0, 0, 50)
	banner.TextTransparency = 1
	banner.TextStrokeTransparency = 1
	TweenService:Create(banner, TweenInfo.new(0.35, Enum.EasingStyle.Back), {
		Size = UDim2.new(0.8, 0, 0, 80), TextTransparency = 0, TextStrokeTransparency = 0.2,
	}):Play()
	task.delay(3.5, function()
		if myToken == bannerToken then
			TweenService:Create(banner, TweenInfo.new(0.5), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
		end
	end)
end

---------------------------------------------------------------------
-- Messages from the server
---------------------------------------------------------------------
-- Traitor mode: your secret role (only you see it) + glow on your partners
local secretLabel = Instance.new("TextLabel")
secretLabel.Name = "SecretRole"
secretLabel.AnchorPoint = Vector2.new(0.5, 0)
secretLabel.Position = UDim2.new(0.5, 0, 0, 118)
secretLabel.Size = UDim2.new(0, 420, 0, 24)
secretLabel.BackgroundTransparency = 1
secretLabel.Font = Enum.Font.GothamBlack
secretLabel.TextSize = 17
secretLabel.TextStrokeTransparency = 0.3
secretLabel.Text = ""
secretLabel.Parent = screenGui
local partnerConns, partnerGlows = {}, {}
local function clearSecret()
	secretLabel.Text = ""
	for _, c in ipairs(partnerConns) do c:Disconnect() end
	for _, g in ipairs(partnerGlows) do g:Destroy() end
	partnerConns, partnerGlows = {}, {}
end
local function glowPartner(char)
	local h = Instance.new("Highlight")
	h.FillColor = Color3.fromRGB(255, 40, 40)
	h.OutlineColor = Color3.fromRGB(255, 40, 40)
	h.FillTransparency = 0.75
	h.Parent = char
	table.insert(partnerGlows, h)
end
local SECRET_TEXT = {
	Traitor = { "🔪 YOU ARE A TRAITOR", "🔪 Traitor - blend in, take them out one by one", Color3.fromRGB(255, 70, 70) },
	Innocent = { "🙂 YOU ARE INNOCENT", "🙂 Innocent - find the Traitor (killing an innocent hurts you)", Color3.fromRGB(150, 255, 150) },
	Detective = { "🔍 YOU ARE THE DETECTIVE", "🔍 Detective - everyone knows you're innocent. Lead the hunt", Color3.fromRGB(80, 170, 255) },
}

local feed = ReplicatedStorage:WaitForChild("BattleFeed", 30)
if feed then
	feed.OnClientEvent:Connect(function(kind, a, b, c)
		if kind == "kill" then
			local me = localPlayer.DisplayName
			local color = (a == me) and Color3.fromRGB(120, 255, 120) or ((b == me) and Color3.fromRGB(255, 110, 110) or nil)
			if a then
				addFeedLine(a .. "  ⚔  " .. b, color)
			else
				addFeedLine(b .. " was eliminated", color)
			end
		elseif kind == "role" then
			clearSecret()
			local t = SECRET_TEXT[a]
			if t then
				showBanner(t[1], t[3])
				secretLabel.Text = t[2]
				secretLabel.TextColor3 = t[3]
			end
			if a == "Traitor" then
				local names = {}
				for name in string.gmatch(tostring(b or ""), "[^,]+") do
					table.insert(names, name)
					local pl = Players:FindFirstChild(name)
					if pl then
						if pl.Character then glowPartner(pl.Character) end
						table.insert(partnerConns, pl.CharacterAdded:Connect(glowPartner))
						local dn = pl.DisplayName
						names[#names] = dn
					end
				end
				addFeedLine(#names > 0 and ("🔪 Your partner(s): " .. table.concat(names, ", ")) or "🔪 You're the only Traitor. Good luck.", Color3.fromRGB(255, 110, 110))
			end
		elseif kind == "start" then
			clearSecret()
			showBanner("FIGHT!  " .. tostring(a), Color3.fromRGB(255, 120, 70))
			if b then addFeedLine(tostring(b), Color3.fromRGB(255, 215, 120)) end
		elseif kind == "note" then
			addFeedLine(tostring(a), Color3.fromRGB(200, 220, 255))
		elseif kind == "winner" and c == true then
			clearSecret()
			showBanner("🏆 " .. tostring(a))
		elseif kind == "winner" then
			local suffix = (b and b > 0) and ("  (" .. b .. " kills)") or ""
			showBanner("🏆 " .. a .. " WINS!" .. suffix)
		elseif kind == "timeup" then
			clearSecret()
			showBanner("TIME'S UP", Color3.fromRGB(200, 200, 255))
		end
	end)
end

---------------------------------------------------------------------
-- Weapons + abilities (player side)
---------------------------------------------------------------------
local UserInputService = game:GetService("UserInputService")
local mouse = localPlayer:GetMouse()
local action = ReplicatedStorage:WaitForChild("BattleAction", 30)

local function aimPoint()
	return mouse.Hit and mouse.Hit.Position or Vector3.zero
end

-- Loadout card (bottom left)
local card = Instance.new("Frame")
card.Name = "Loadout"
card.AnchorPoint = Vector2.new(0, 1)
card.Position = UDim2.new(0, 12, 1, -12)
card.Size = UDim2.new(0, 250, 0, 86)
card.BackgroundColor3 = Color3.fromRGB(15, 15, 22)
card.BackgroundTransparency = 0.25
card.Visible = false
Instance.new("UICorner", card).CornerRadius = UDim.new(0, 10)
card.Parent = screenGui

local function cardLine(y, size, color)
	local t = Instance.new("TextLabel")
	t.BackgroundTransparency = 1
	t.Position = UDim2.new(0, 10, 0, y)
	t.Size = UDim2.new(1, -20, 0, size + 4)
	t.TextXAlignment = Enum.TextXAlignment.Left
	t.Font = Enum.Font.GothamBold
	t.TextSize = size
	t.TextColor3 = color
	t.TextWrapped = true
	t.Parent = card
	return t
end
local weaponLine = cardLine(6, 17, Color3.fromRGB(255, 220, 120))
local weaponDesc = cardLine(26, 12, Color3.fromRGB(200, 200, 210))
local abilityLine = cardLine(44, 17, Color3.fromRGB(120, 220, 255))
local abilityDesc = cardLine(64, 12, Color3.fromRGB(200, 200, 210))

-- Ability button (bottom right, also works on phones). Key: Q
local abilityBtn = Instance.new("TextButton")
abilityBtn.Name = "Ability"
abilityBtn.AnchorPoint = Vector2.new(1, 1)
abilityBtn.Position = UDim2.new(1, -24, 1, -150)
abilityBtn.Size = UDim2.new(0, 96, 0, 96)
abilityBtn.BackgroundColor3 = Color3.fromRGB(40, 140, 230)
abilityBtn.TextColor3 = Color3.new(1, 1, 1)
abilityBtn.Font = Enum.Font.GothamBlack
abilityBtn.TextScaled = true
abilityBtn.Visible = false
Instance.new("UICorner", abilityBtn).CornerRadius = UDim.new(1, 0)
local pad = Instance.new("UIPadding", abilityBtn)
pad.PaddingLeft, pad.PaddingRight = UDim.new(0, 10), UDim.new(0, 10)
abilityBtn.Parent = screenGui

local readyAt = 0
local function refreshLoadout()
	local inMatch = localPlayer:GetAttribute("InMatch") == true
	card.Visible = inMatch
	abilityBtn.Visible = inMatch
	weaponLine.Text = "🔫 " .. tostring(localPlayer:GetAttribute("WeaponName") or "")
	weaponDesc.Text = tostring(localPlayer:GetAttribute("WeaponDesc") or "")
	abilityLine.Text = "✨ " .. tostring(localPlayer:GetAttribute("Ability") or "") .. "  [Q]"
	abilityDesc.Text = tostring(localPlayer:GetAttribute("AbilityDesc") or "")
end
for _, attr in ipairs({ "InMatch", "WeaponName", "Ability" }) do
	localPlayer:GetAttributeChangedSignal(attr):Connect(function()
		if attr == "Ability" then readyAt = 0 end
		refreshLoadout()
	end)
end
refreshLoadout()

task.spawn(function()
	while abilityBtn.Parent do
		local left = readyAt - os.clock()
		if left > 0 then
			abilityBtn.Text = tostring(math.ceil(left))
			abilityBtn.BackgroundColor3 = Color3.fromRGB(70, 70, 80)
		else
			abilityBtn.Text = tostring(localPlayer:GetAttribute("Ability") or "")
			abilityBtn.BackgroundColor3 = Color3.fromRGB(40, 140, 230)
		end
		task.wait(0.1)
	end
end)

local function useAbility()
	if action and os.clock() >= readyAt and localPlayer:GetAttribute("InMatch") then
		action:FireServer("ability", aimPoint())
	end
end
abilityBtn.Activated:Connect(useAbility)
UserInputService.InputBegan:Connect(function(input, gp)
	if not gp and input.KeyCode == Enum.KeyCode.Q then useAbility() end
end)

-- Fire the new weapons (they have no scripts of their own)
local function watchTool(tool)
	if not tool:IsA("Tool") or not tool:GetAttribute("BWeapon") or tool:GetAttribute("Hooked") then return end
	tool:SetAttribute("Hooked", true)
	local holding = false
	tool.Activated:Connect(function()
		holding = true
		-- hold to keep firing (the server limits the fire rate)
		while holding and tool.Parent == localPlayer.Character do
			if action then action:FireServer("fire", aimPoint()) end
			task.wait(0.12)
		end
	end)
	tool.Deactivated:Connect(function() holding = false end)
	tool.Unequipped:Connect(function() holding = false end)
end
local function watchContainer(c)
	for _, t in ipairs(c:GetChildren()) do watchTool(t) end
	c.ChildAdded:Connect(watchTool)
end
watchContainer(localPlayer:WaitForChild("Backpack"))
if localPlayer.Character then watchContainer(localPlayer.Character) end
localPlayer.CharacterAdded:Connect(watchContainer)

-- Movement effects the server asks for (your own character moves on your device)
if action then
	action.OnClientEvent:Connect(function(kind, a)
		local char = localPlayer.Character
		local root = char and char:FindFirstChild("HumanoidRootPart")
		local hum = char and char:FindFirstChildOfClass("Humanoid")
		if kind == "abilityUsed" then
			readyAt = os.clock() + (tonumber(a) or 5)
		elseif not root then
			return
		elseif kind == "knock" and typeof(a) == "Vector3" then
			if hum then hum:ChangeState(Enum.HumanoidStateType.Freefall) end
			root.AssemblyLinearVelocity += a
		elseif kind == "dash" then
			local look = workspace.CurrentCamera.CFrame.LookVector
			local flat = Vector3.new(look.X, 0, look.Z).Unit
			root.AssemblyLinearVelocity = flat * 110 + Vector3.new(0, 12, 0)
		elseif kind == "superjump" then
			if hum then hum:ChangeState(Enum.HumanoidStateType.Jumping) end
			root.AssemblyLinearVelocity = Vector3.new(root.AssemblyLinearVelocity.X, 120, root.AssemblyLinearVelocity.Z)
		end
	end)
end

---------------------------------------------------------------------
-- Game modes: vote cards during intermission, live score line, team badge
---------------------------------------------------------------------
do
	local voteOptions = ReplicatedStorage:WaitForChild("BattleVoteOptions", 30)
	local voteCounts = ReplicatedStorage:WaitForChild("BattleVoteCounts", 30)
	local voteRemote = ReplicatedStorage:WaitForChild("BattleVote", 30)
	local modeInfo = ReplicatedStorage:WaitForChild("BattleModeInfo", 30)

	-- score line
	local info = Instance.new("TextLabel")
	info.Name = "ModeInfo"
	info.AnchorPoint = Vector2.new(0.5, 0)
	info.Position = UDim2.new(0.5, 0, 0, 58)
	info.Size = UDim2.new(0, 460, 0, 28)
	info.BackgroundColor3 = Color3.fromRGB(15, 15, 22)
	info.BackgroundTransparency = 0.3
	info.TextColor3 = Color3.new(1, 1, 1)
	info.Font = Enum.Font.GothamBold
	info.TextSize = 17
	info.Visible = false
	Instance.new("UICorner", info).CornerRadius = UDim.new(0, 8)
	info.Parent = screenGui
	if modeInfo then
		local function refresh()
			info.Text = modeInfo.Value
			info.Visible = modeInfo.Value ~= ""
		end
		modeInfo.Changed:Connect(refresh)
		refresh()
	end

	-- team badge
	local TEAM_TEXT = {
		Red = { "🔴 RED TEAM", Color3.fromRGB(235, 70, 70) }, Blue = { "🔵 BLUE TEAM", Color3.fromRGB(70, 140, 255) },
		Zombie = { "🧟 ZOMBIE - get them!", Color3.fromRGB(90, 230, 90) }, Survivor = { "🙂 SURVIVOR - stay alive", Color3.fromRGB(255, 255, 255) },
		Juggernaut = { "🛡 YOU ARE THE JUGGERNAUT", Color3.fromRGB(255, 170, 30) }, Hunters = { "🎯 Take down the Juggernaut", Color3.fromRGB(255, 220, 120) },
		Detective = { "🔍 DETECTIVE - everyone can see you", Color3.fromRGB(80, 170, 255) },
	}
	local badge = Instance.new("TextLabel")
	badge.AnchorPoint = Vector2.new(0.5, 0)
	badge.Position = UDim2.new(0.5, 0, 0, 90)
	badge.Size = UDim2.new(0, 360, 0, 26)
	badge.BackgroundTransparency = 1
	badge.Font = Enum.Font.GothamBlack
	badge.TextSize = 18
	badge.TextStrokeTransparency = 0.3
	badge.Text = ""
	badge.Parent = screenGui
	local function refreshBadge()
		local t = TEAM_TEXT[localPlayer:GetAttribute("BTeam") or ""]
		badge.Text = t and t[1] or ""
		badge.TextColor3 = t and t[2] or Color3.new(1, 1, 1)
	end
	localPlayer:GetAttributeChangedSignal("BTeam"):Connect(refreshBadge)
	refreshBadge()

	-- vote cards
	if voteOptions and voteCounts and voteRemote then
		local panel = Instance.new("Frame")
		panel.Name = "ModeVote"
		panel.AnchorPoint = Vector2.new(0.5, 1)
		panel.Position = UDim2.new(0.5, 0, 1, -110)
		panel.Size = UDim2.new(0, 600, 0, 150)
		panel.BackgroundTransparency = 1
		panel.Visible = false
		panel.Parent = screenGui
		local sc = Instance.new("UIScale", panel)
		local function fit()
			sc.Scale = math.min(1, (workspace.CurrentCamera.ViewportSize.X - 20) / 600)
		end
		fit()
		workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
		local title = Instance.new("TextLabel")
		title.BackgroundTransparency = 1
		title.Size = UDim2.new(1, 0, 0, 26)
		title.Font = Enum.Font.GothamBlack
		title.TextSize = 20
		title.TextColor3 = Color3.fromRGB(255, 215, 70)
		title.TextStrokeTransparency = 0.3
		title.Text = "VOTE FOR THE NEXT MODE"
		title.Parent = panel

		local cards = {}
		local myVote = nil
		local function paint()
			local c = string.split(voteCounts.Value, ",")
			for i, card in ipairs(cards) do
				card.btn.BackgroundColor3 = (myVote == i) and Color3.fromRGB(55, 120, 230) or Color3.fromRGB(28, 28, 38)
				card.count.Text = (c[i] or "0") .. " votes"
			end
		end
		local function build()
			for _, card in ipairs(cards) do card.btn:Destroy() end
			cards = {}
			myVote = nil
			if voteOptions.Value == "" then
				panel.Visible = false
				return
			end
			panel.Visible = not localPlayer:GetAttribute("InMatch")
			for i, line in ipairs(string.split(voteOptions.Value, "\n")) do
				local bits = string.split(line, "|")
				local btn = Instance.new("TextButton")
				btn.Text = ""
				btn.Size = UDim2.new(0, 192, 0, 116)
				btn.Position = UDim2.new(0, (i - 1) * 204, 0, 32)
				btn.BackgroundColor3 = Color3.fromRGB(28, 28, 38)
				btn.BackgroundTransparency = 0.1
				Instance.new("UICorner", btn).CornerRadius = UDim.new(0, 10)
				btn.Parent = panel
				local function text(t, y, h, size, color, font)
					local l = Instance.new("TextLabel")
					l.BackgroundTransparency = 1
					l.Position = UDim2.new(0, 6, 0, y)
					l.Size = UDim2.new(1, -12, 0, h)
					l.Text = t
					l.TextSize = size
					l.TextWrapped = true
					l.TextColor3 = color or Color3.new(1, 1, 1)
					l.Font = font or Enum.Font.GothamBold
					l.Parent = btn
					return l
				end
				text((bits[2] or "") .. " " .. (bits[1] or ""), 6, 22, 16, Color3.fromRGB(255, 220, 120), Enum.Font.GothamBlack)
				text(bits[3] or "", 30, 54, 12, Color3.fromRGB(200, 200, 210), Enum.Font.Gotham)
				local count = text("0 votes", 88, 22, 15, Color3.fromRGB(120, 220, 255))
				btn.Activated:Connect(function()
					myVote = i
					voteRemote:FireServer(i)
					paint()
				end)
				cards[i] = { btn = btn, count = count }
			end
			paint()
		end
		voteOptions.Changed:Connect(build)
		voteCounts.Changed:Connect(paint)
		localPlayer:GetAttributeChangedSignal("InMatch"):Connect(function()
			if localPlayer:GetAttribute("InMatch") then panel.Visible = false end
		end)
		build()
	end
end
