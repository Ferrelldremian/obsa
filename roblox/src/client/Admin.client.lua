-- Vaultbreakers: -- ADMIN PANEL + fly (only visible to the owner and admins)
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

