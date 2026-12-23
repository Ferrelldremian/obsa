-- Brick Builder controls (B = build mode, R = rotate, click = place, X = blow up bombs)
task.spawn(function()
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local UserInputService = game:GetService("UserInputService")
	local RunService = game:GetService("RunService")
	local player = Players.LocalPlayer
	local mouse = player:GetMouse()
	local remote = ReplicatedStorage:WaitForChild("BrickBuild", 30)
	if not remote then return end

	local KINDS = {
		{ "Block", Vector3.new(4, 1, 2), "🧱" },
		{ "BigBlock", Vector3.new(4, 4, 4), "⬛" },
		{ "Plate", Vector3.new(8, 0.4, 8), "▭" },
		{ "Wedge", Vector3.new(4, 2, 4), "◢" },
		{ "Wheel", Vector3.new(1.2, 3, 3), "⚙" },
		{ "BigWheel", Vector3.new(2, 6, 6), "🛞" },
		{ "Seat", Vector3.new(2, 1, 2), "💺" },
		{ "Thruster", Vector3.new(1.5, 1.5, 3), "🚀" },
		{ "Bomb", Vector3.new(2, 2, 2), "💣" },
	}
	local COLORS = {
		Color3.fromRGB(230, 60, 60), Color3.fromRGB(255, 160, 40), Color3.fromRGB(250, 220, 60), Color3.fromRGB(70, 190, 90),
		Color3.fromRGB(60, 140, 240), Color3.fromRGB(150, 90, 220), Color3.fromRGB(240, 240, 240), Color3.fromRGB(50, 50, 55),
	}

	local building = false
	local tool = "place" -- place | delete | paint
	local kindIndex = 1
	local color = COLORS[5]
	local yaw = 0
	local driving = false

	local gui = Instance.new("ScreenGui")
	gui.Name = "BrickBuilder"
	gui.ResetOnSpawn = false
	gui.Parent = player:WaitForChild("PlayerGui")

	local function button(parent, text, size, bg)
		local b = Instance.new("TextButton")
		b.Size = size
		b.BackgroundColor3 = bg or Color3.fromRGB(35, 35, 45)
		b.TextColor3 = Color3.new(1, 1, 1)
		b.Font = Enum.Font.GothamBold
		b.TextScaled = true
		b.Text = text
		Instance.new("UICorner", b).CornerRadius = UDim.new(0, 8)
		local pad = Instance.new("UIPadding", b)
		pad.PaddingTop, pad.PaddingBottom = UDim.new(0, 4), UDim.new(0, 4)
		b.Parent = parent
		return b
	end

	local buildBtn = button(gui, "🔨 Build [B]", UDim2.new(0, 110, 0, 36), Color3.fromRGB(240, 140, 30))
	buildBtn.Position = UDim2.new(0, 12, 0.35, -88)

	local bar = Instance.new("Frame")
	bar.AnchorPoint = Vector2.new(0.5, 1)
	bar.Position = UDim2.new(0.5, 0, 1, -10)
	bar.Size = UDim2.new(0, 640, 0, 120)
	bar.BackgroundColor3 = Color3.fromRGB(20, 20, 28)
	bar.BackgroundTransparency = 0.2
	bar.Visible = false
	Instance.new("UICorner", bar).CornerRadius = UDim.new(0, 12)
	bar.Parent = gui
	local scale = Instance.new("UIScale", bar)
	local function fit()
		local w = workspace.CurrentCamera.ViewportSize.X
		scale.Scale = math.min(1, (w - 20) / 640)
	end
	fit()
	workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)

	local row1 = Instance.new("Frame")
	row1.BackgroundTransparency = 1
	row1.Position = UDim2.new(0, 8, 0, 6)
	row1.Size = UDim2.new(1, -16, 0, 48)
	row1.Parent = bar
	local l1 = Instance.new("UIListLayout", row1)
	l1.FillDirection = Enum.FillDirection.Horizontal
	l1.Padding = UDim.new(0, 4)

	local row2 = row1:Clone()
	row2.Position = UDim2.new(0, 8, 0, 62)
	row2.Parent = bar

	local kindButtons = {}
	for i, k in ipairs(KINDS) do
		local b = button(row1, k[3] .. " " .. k[1], UDim2.new(0, 66, 1, 0))
		b.TextScaled = true
		kindButtons[i] = b
		b.Activated:Connect(function()
			kindIndex = i
			tool = "place"
		end)
	end

	for _, c in ipairs(COLORS) do
		local b = button(row2, "", UDim2.new(0, 30, 1, 0), c)
		b.Activated:Connect(function()
			color = c
			if tool == "delete" then tool = "place" end
		end)
	end
	local rotBtn = button(row2, "↻ [R]", UDim2.new(0, 50, 1, 0))
	local paintBtn = button(row2, "🎨 Paint", UDim2.new(0, 60, 1, 0))
	local delBtn = button(row2, "❌ Delete", UDim2.new(0, 66, 1, 0))
	local driveBtn = button(row2, "▶ Drive", UDim2.new(0, 70, 1, 0), Color3.fromRGB(40, 160, 70))
	local boomBtn = button(row2, "💥 [X]", UDim2.new(0, 50, 1, 0), Color3.fromRGB(200, 50, 40))
	local clearBtn = button(row2, "🗑 Clear", UDim2.new(0, 60, 1, 0))

	local msg = Instance.new("TextLabel")
	msg.AnchorPoint = Vector2.new(0.5, 1)
	msg.Position = UDim2.new(0.5, 0, 1, -140)
	msg.Size = UDim2.new(0, 400, 0, 26)
	msg.BackgroundTransparency = 1
	msg.TextColor3 = Color3.new(1, 1, 1)
	msg.TextStrokeTransparency = 0.3
	msg.Font = Enum.Font.GothamBold
	msg.TextSize = 18
	msg.Text = ""
	msg.Parent = gui
	local function say(t)
		msg.Text = t
		task.delay(3, function() if msg.Text == t then msg.Text = "" end end)
	end

	-- ghost preview
	local ghost = Instance.new("Part")
	ghost.Anchored, ghost.CanCollide, ghost.CanQuery, ghost.CanTouch = true, false, false, false
	ghost.Transparency = 0.5
	ghost.Material = Enum.Material.ForceField

	local function myBuild()
		local f = workspace:FindFirstChild("PlayerBuilds")
		return f and f:FindFirstChild(player.Name .. "'s build")
	end

	local function targetCF()
		local k = KINDS[kindIndex]
		local hit = mouse.Hit
		local target = mouse.Target
		if not hit or not target then return nil end
		local rot = CFrame.Angles(0, math.rad(yaw), 0)
		local size = (rot * CFrame.new(k[2])).Position -- rotated size
		size = Vector3.new(math.abs(size.X), math.abs(size.Y), math.abs(size.Z))
		-- push out from the surface we're pointing at
		local normal = Vector3.yAxis
		local ray = workspace:Raycast(workspace.CurrentCamera.CFrame.Position, (hit.Position - workspace.CurrentCamera.CFrame.Position).Unit * 1000)
		if ray then normal = ray.Normal end
		local offset = Vector3.new(normal.X * size.X / 2, normal.Y * size.Y / 2, normal.Z * size.Z / 2)
		local pos = hit.Position + offset
		pos = Vector3.new(math.round(pos.X), math.round(pos.Y * 2) / 2, math.round(pos.Z))
		return CFrame.new(pos) * rot
	end

	local function setBuilding(on)
		building = on
		bar.Visible = on
		buildBtn.Text = on and "✖ Stop [B]" or "🔨 Build [B]"
		ghost.Parent = on and workspace.CurrentCamera or nil
		mouse.TargetFilter = on and workspace.CurrentCamera or nil
	end
	buildBtn.Activated:Connect(function() setBuilding(not building) end)

	rotBtn.Activated:Connect(function() yaw = (yaw + 90) % 360 end)
	paintBtn.Activated:Connect(function() tool = "paint"; say("Tap your parts to paint them") end)
	delBtn.Activated:Connect(function() tool = "delete"; say("Tap your parts to delete them") end)
	driveBtn.Activated:Connect(function() remote:FireServer("drive") end)
	clearBtn.Activated:Connect(function() remote:FireServer("clear") end)
	boomBtn.Activated:Connect(function() remote:FireServer("detonate") end)

	remote.OnClientEvent:Connect(function(kind, a)
		if kind == "msg" then
			say(a)
		elseif kind == "mode" then
			driving = a
			driveBtn.Text = a and "■ Freeze" or "▶ Drive"
			driveBtn.BackgroundColor3 = a and Color3.fromRGB(200, 120, 30) or Color3.fromRGB(40, 160, 70)
			if a then say("Sit in your seat: W/S to drive, A/D to turn, X for bombs") end
		end
	end)

	local function click()
		if not building then return end
		local target = mouse.Target
		if tool == "delete" or tool == "paint" then
			local mine = myBuild()
			if target and mine and target.Parent == mine then
				if tool == "delete" then
					remote:FireServer("delete", target)
				else
					remote:FireServer("paint", target, color)
				end
			end
			return
		end
		local cf = targetCF()
		if cf then remote:FireServer("place", KINDS[kindIndex][1], cf, color) end
	end

	UserInputService.InputBegan:Connect(function(input, gp)
		if gp then return end
		if input.KeyCode == Enum.KeyCode.B then
			setBuilding(not building)
		elseif input.KeyCode == Enum.KeyCode.R and building then
			yaw = (yaw + 90) % 360
		elseif input.KeyCode == Enum.KeyCode.X then
			remote:FireServer("detonate")
		elseif input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			click()
		end
	end)

	RunService.RenderStepped:Connect(function()
		for i, b in ipairs(kindButtons) do
			b.BackgroundColor3 = (tool == "place" and i == kindIndex) and Color3.fromRGB(60, 120, 230) or Color3.fromRGB(35, 35, 45)
		end
		paintBtn.BackgroundColor3 = tool == "paint" and Color3.fromRGB(60, 120, 230) or Color3.fromRGB(35, 35, 45)
		delBtn.BackgroundColor3 = tool == "delete" and Color3.fromRGB(200, 60, 60) or Color3.fromRGB(35, 35, 45)
		if building and tool == "place" then
			local cf = targetCF()
			if cf then
				local k = KINDS[kindIndex]
				ghost.Size = k[2]
				ghost.Shape = (k[1] == "Wheel" or k[1] == "BigWheel") and Enum.PartType.Cylinder or (k[1] == "Bomb" and Enum.PartType.Ball or Enum.PartType.Block)
				ghost.Color = color
				ghost.CFrame = cf
				ghost.Transparency = 0.5
			else
				ghost.Transparency = 1
			end
		else
			ghost.Transparency = 1
		end
	end)
end)

-- FD's Game upgrade (player side): teleport menu + sprint.
-- Lives here because this game's only always-running player script is this one.
task.spawn(function()
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local UserInputService = game:GetService("UserInputService")
	local player = Players.LocalPlayer

	-- Sprint: hold Shift (or tap the RUN button on phones)
	local WALK, RUN = 16, 28
	local running = false
	local function applySpeed()
		local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
		if hum and not hum.SeatPart then hum.WalkSpeed = running and RUN or WALK end
	end
	UserInputService.InputBegan:Connect(function(input, gp)
		if gp then return end
		if input.KeyCode == Enum.KeyCode.LeftShift then running = true; applySpeed() end
	end)
	UserInputService.InputEnded:Connect(function(input)
		if input.KeyCode == Enum.KeyCode.LeftShift then running = false; applySpeed() end
	end)

	local listValue = ReplicatedStorage:WaitForChild("FDTeleportList", 30)
	local teleport = ReplicatedStorage:WaitForChild("FDTeleport", 30)
	if not listValue or not teleport then return end

	local gui = Instance.new("ScreenGui")
	gui.Name = "FDMenu"
	gui.ResetOnSpawn = false
	gui.Parent = player:WaitForChild("PlayerGui")

	local toggle = Instance.new("TextButton")
	toggle.Size = UDim2.new(0, 110, 0, 36)
	toggle.Position = UDim2.new(0, 12, 0.35, 0)
	toggle.BackgroundColor3 = Color3.fromRGB(30, 30, 38)
	toggle.TextColor3 = Color3.new(1, 1, 1)
	toggle.Font = Enum.Font.GothamBold
	toggle.TextSize = 16
	toggle.Text = "📍 Teleport"
	Instance.new("UICorner", toggle)
	toggle.Parent = gui

	local runBtn = toggle:Clone()
	runBtn.Text = "🏃 Run: off"
	runBtn.Position = UDim2.new(0, 12, 0.35, -44)
	runBtn.Visible = UserInputService.TouchEnabled
	runBtn.Parent = gui
	runBtn.Activated:Connect(function()
		running = not running
		runBtn.Text = running and "🏃 Run: on" or "🏃 Run: off"
		applySpeed()
	end)

	local list = Instance.new("Frame")
	list.Position = UDim2.new(0, 12, 0.35, 42)
	list.Size = UDim2.new(0, 150, 0, 0)
	list.AutomaticSize = Enum.AutomaticSize.Y
	list.BackgroundTransparency = 1
	list.Visible = false
	list.Parent = gui
	local layout = Instance.new("UIListLayout")
	layout.Padding = UDim.new(0, 4)
	layout.Parent = list

	for _, label in ipairs(string.split(listValue.Value, "|")) do
		if label ~= "" then
			local b = Instance.new("TextButton")
			b.Size = UDim2.new(1, 0, 0, 32)
			b.BackgroundColor3 = Color3.fromRGB(55, 120, 230)
			b.TextColor3 = Color3.new(1, 1, 1)
			b.Font = Enum.Font.GothamBold
			b.TextSize = 15
			b.Text = label
			Instance.new("UICorner", b)
			b.Parent = list
			b.Activated:Connect(function()
				teleport:FireServer(label)
				list.Visible = false
			end)
		end
	end

	toggle.Activated:Connect(function()
		list.Visible = not list.Visible
	end)
end)

-- FD's Game: SPAWN MENU (G) + tools + GAME MODES (votes, status, roles)
task.spawn(function()
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local UserInputService = game:GetService("UserInputService")
	local TweenService = game:GetService("TweenService")
	local player = Players.LocalPlayer
	local mouse = player:GetMouse()

	local spawnRemote = ReplicatedStorage:WaitForChild("FDSpawn", 30)
	local catalogValue = ReplicatedStorage:WaitForChild("FDSpawnCatalog", 30)
	local modeRemote = ReplicatedStorage:WaitForChild("FDMode", 30)
	local modeList = ReplicatedStorage:WaitForChild("FDModeList", 30)
	local modeStatus = ReplicatedStorage:WaitForChild("FDModeStatus", 30)
	local gunRemote = ReplicatedStorage:WaitForChild("FDGunFire", 30)
	local buildRemote = ReplicatedStorage:FindFirstChild("BrickBuild")

	local gui = Instance.new("ScreenGui")
	gui.Name = "FDSpawnAndModes"
	gui.ResetOnSpawn = false
	gui.IgnoreGuiInset = false
	gui.Parent = player:WaitForChild("PlayerGui")

	local DARK, BLUE = Color3.fromRGB(22, 22, 30), Color3.fromRGB(55, 120, 230)
	local function corner(o, r) Instance.new("UICorner", o).CornerRadius = UDim.new(0, r or 8) end
	local function label(parent, text, size, pos, textSize, color, font)
		local t = Instance.new("TextLabel")
		t.BackgroundTransparency = 1
		t.Size = size
		t.Position = pos or UDim2.new()
		t.Text = text
		t.TextSize = textSize or 16
		t.TextColor3 = color or Color3.new(1, 1, 1)
		t.Font = font or Enum.Font.GothamBold
		t.TextWrapped = true
		t.Parent = parent
		return t
	end
	local function button(parent, text, size, pos, bg)
		local b = Instance.new("TextButton")
		b.Size = size
		b.Position = pos or UDim2.new()
		b.BackgroundColor3 = bg or Color3.fromRGB(40, 40, 52)
		b.TextColor3 = Color3.new(1, 1, 1)
		b.Font = Enum.Font.GothamBold
		b.TextSize = 15
		b.Text = text
		b.AutoButtonColor = true
		corner(b)
		b.Parent = parent
		return b
	end
	local function fitScale(frame, w, h)
		local sc = Instance.new("UIScale", frame)
		local function fit()
			local v = workspace.CurrentCamera.ViewportSize
			sc.Scale = math.min(1, (v.X - 20) / w, (v.Y - 60) / h)
		end
		fit()
		workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
	end

	-- toast messages
	local toast = label(gui, "", UDim2.new(0, 480, 0, 28), UDim2.new(0.5, -240, 1, -175), 18)
	toast.TextStrokeTransparency = 0.3
	local function say(t)
		toast.Text = t
		task.delay(3, function() if toast.Text == t then toast.Text = "" end end)
	end

	------------------------------------------------------------ SPAWN MENU
	-- Brick Rigs style: tabs on top, a 3D picture of everything, and a big turning preview
	-- of the item you picked with a SPAWN button, so you see it before it lands.
	if spawnRemote and catalogValue then
		local RunService = game:GetService("RunService")
		local previews = ReplicatedStorage:WaitForChild("FDSpawnPreviews", 30)
		local W, H = 860, 470
		local openBtn = button(gui, "🧰 Spawn [G]", UDim2.new(0, 110, 0, 36), UDim2.new(0, 12, 0.35, -132), Color3.fromRGB(70, 170, 90))

		local panel = Instance.new("Frame")
		panel.AnchorPoint = Vector2.new(0.5, 0.5)
		panel.Position = UDim2.new(0.5, 0, 0.5, 0)
		panel.Size = UDim2.new(0, W, 0, H)
		panel.BackgroundColor3 = DARK
		panel.BackgroundTransparency = 0.05
		panel.Visible = false
		corner(panel, 14)
		panel.Parent = gui
		fitScale(panel, W, H)

		label(panel, "SPAWN", UDim2.new(0, 200, 0, 34), UDim2.new(0, 14, 0, 6), 24, Color3.fromRGB(255, 215, 70), Enum.Font.GothamBlack).TextXAlignment = Enum.TextXAlignment.Left
		local closeBtn = button(panel, "✖", UDim2.new(0, 34, 0, 34), UDim2.new(1, -44, 0, 8), Color3.fromRGB(180, 50, 50))

		local tabs = Instance.new("ScrollingFrame")
		tabs.BackgroundTransparency = 1
		tabs.Position = UDim2.new(0, 12, 0, 46)
		tabs.Size = UDim2.new(1, -24, 0, 34)
		tabs.ScrollBarThickness = 0
		tabs.ScrollingDirection = Enum.ScrollingDirection.X
		tabs.AutomaticCanvasSize = Enum.AutomaticSize.X
		tabs.CanvasSize = UDim2.new()
		tabs.Parent = panel
		local tl = Instance.new("UIListLayout", tabs)
		tl.FillDirection = Enum.FillDirection.Horizontal
		tl.Padding = UDim.new(0, 6)
		tl.SortOrder = Enum.SortOrder.LayoutOrder

		local note = label(panel, "", UDim2.new(0, 560, 0, 18), UDim2.new(0, 12, 0, 84), 13, Color3.fromRGB(190, 190, 200), Enum.Font.Gotham)
		note.TextXAlignment = Enum.TextXAlignment.Left

		local grid = Instance.new("ScrollingFrame")
		grid.Position = UDim2.new(0, 12, 0, 106)
		grid.Size = UDim2.new(0, 566, 1, -156)
		grid.BackgroundTransparency = 1
		grid.ScrollBarThickness = 6
		grid.AutomaticCanvasSize = Enum.AutomaticSize.Y
		grid.CanvasSize = UDim2.new()
		grid.Parent = panel
		local gl = Instance.new("UIGridLayout", grid)
		gl.CellSize = UDim2.new(0, 104, 0, 100)
		gl.CellPadding = UDim2.new(0, 7, 0, 7)
		gl.SortOrder = Enum.SortOrder.LayoutOrder

		-- right side: the big preview
		local side = Instance.new("Frame")
		side.Position = UDim2.new(1, -272, 0, 84)
		side.Size = UDim2.new(0, 260, 1, -96)
		side.BackgroundColor3 = Color3.fromRGB(32, 32, 44)
		corner(side, 12)
		side.Parent = panel
		local bigView = Instance.new("ViewportFrame")
		bigView.Position = UDim2.new(0, 8, 0, 8)
		bigView.Size = UDim2.new(1, -16, 0, 220)
		bigView.BackgroundColor3 = Color3.fromRGB(120, 170, 220)
		bigView.Ambient = Color3.fromRGB(170, 170, 180)
		bigView.LightColor = Color3.fromRGB(255, 250, 240)
		bigView.LightDirection = Vector3.new(-1, -2, -1)
		corner(bigView, 10)
		bigView.Parent = side
		local bigIcon = label(bigView, "", UDim2.new(1, 0, 1, 0), nil, 70)
		local bigName = label(side, "Pick something", UDim2.new(1, -16, 0, 30), UDim2.new(0, 8, 0, 234), 20, Color3.new(1, 1, 1), Enum.Font.GothamBlack)
		local bigInfo = label(side, "Tap any picture on the left to see it here.", UDim2.new(1, -16, 0, 50), UDim2.new(0, 8, 0, 264), 13, Color3.fromRGB(190, 190, 200), Enum.Font.Gotham)
		bigInfo.TextYAlignment = Enum.TextYAlignment.Top
		local spawnBtn = button(side, "SPAWN", UDim2.new(1, -16, 0, 46), UDim2.new(0, 8, 1, -54), Color3.fromRGB(70, 170, 90))
		spawnBtn.TextSize = 22
		spawnBtn.Font = Enum.Font.GothamBlack
		spawnBtn.Visible = false

		local undoBtn = button(panel, "↩ Undo", UDim2.new(0, 100, 0, 34), UDim2.new(0, 12, 1, -42))
		local clearBtn = button(panel, "🗑 Clear mine", UDim2.new(0, 130, 0, 34), UDim2.new(0, 120, 1, -42))
		label(panel, "Max 3 vehicles, 2 buildings, 30 props", UDim2.new(0, 300, 0, 34), UDim2.new(0, 260, 1, -42), 13, Color3.fromRGB(170, 170, 180), Enum.Font.Gotham).TextXAlignment = Enum.TextXAlignment.Left

		local items = {} -- category -> list of {name, icon}
		for _, line in ipairs(string.split(catalogValue.Value, "\n")) do
			local bits = string.split(line, "|")
			if #bits >= 3 then
				items[bits[1]] = items[bits[1]] or {}
				table.insert(items[bits[1]], { bits[2], bits[3] })
			end
		end
		local order = {}
		for _, c in ipairs({ "Vehicles", "Aircraft", "Creations", "Weapons", "Buildings", "Props", "Tools" }) do
			if items[c] then table.insert(order, c) end
		end
		for c in pairs(items) do
			if not table.find(order, c) then table.insert(order, c) end
		end
		local NOTES = {
			Vehicles = "Every car from the map. Spawns in front of you - hop in the driver's seat.",
			Aircraft = "Give it room! Sit in the seat to fly.",
			Creations = "Builder vehicles - this replaces your current build. Press B to edit it.",
			Weapons = "Goes in your backpack.",
			Buildings = "A whole building lands in front of you. Step back first!",
			Props = "Ramps, pads and toys. Shoot or crash into barrels...",
			Tools = "Delete Tool removes things you spawned.",
		}

		-- puts a still copy of an item into a ViewportFrame, framed so all of it shows
		local function fill(view, name, yaw)
			for _, c in ipairs(view:GetChildren()) do
				if c:IsA("Model") or c:IsA("Camera") then c:Destroy() end
			end
			local src = previews and previews:FindFirstChild(name)
			if not src then return nil end
			local m = src:Clone()
			m.Parent = view
			local cam = Instance.new("Camera")
			cam.FieldOfView = 40
			cam.Parent = view
			view.CurrentCamera = cam
			local cf, size = m:GetBoundingBox()
			local radius = math.max(size.Magnitude / 2, 1)
			local dist = radius / math.tan(math.rad(cam.FieldOfView / 2)) * 1.05
			local function aim(a)
				local dir = CFrame.Angles(0, a, 0) * Vector3.new(0.75, 0.45, 0.75).Unit
				cam.CFrame = CFrame.lookAt(cf.Position + dir * dist, cf.Position)
			end
			aim(yaw or math.rad(35))
			return aim
		end

		local selected, spin, spinAngle = nil, nil, 0
		local function select(name, icon, cat)
			selected = name
			bigName.Text = name
			local infos = {
				Vehicles = "Drive it: W/S and A/D.", Aircraft = "Fly it from the seat.", Creations = "A ready-made build you can drive.",
				Weapons = "Goes in your backpack.", Buildings = "Lands in front of you.", Props = "Lands in front of you.",
				Tools = "Goes in your backpack.",
			}
			bigInfo.Text = infos[cat] or ""
			spinAngle = math.rad(35)
			spin = fill(bigView, name, spinAngle)
			bigIcon.Text = spin and "" or icon
			spawnBtn.Visible = true
		end
		RunService.RenderStepped:Connect(function(dt)
			if spin and panel.Visible then
				spinAngle += dt * 0.6
				spin(spinAngle)
			end
		end)

		local tabButtons, cells = {}, {}
		local function show(cat)
			for c, b in pairs(tabButtons) do b.BackgroundColor3 = (c == cat) and BLUE or Color3.fromRGB(40, 40, 52) end
			for _, c in ipairs(grid:GetChildren()) do
				if c:IsA("GuiObject") then c:Destroy() end
			end
			cells = {}
			note.Text = NOTES[cat] or ""
			for i, it in ipairs(items[cat] or {}) do
				local b = button(grid, "", UDim2.new(), nil, Color3.fromRGB(36, 36, 48))
				b.LayoutOrder = i
				local view = Instance.new("ViewportFrame")
				view.Size = UDim2.new(1, -8, 0, 64)
				view.Position = UDim2.new(0, 4, 0, 4)
				view.BackgroundColor3 = Color3.fromRGB(70, 90, 120)
				view.Ambient = Color3.fromRGB(170, 170, 180)
				view.LightDirection = Vector3.new(-1, -2, -1)
				corner(view, 6)
				view.Parent = b
				local icon = label(view, "", UDim2.new(1, 0, 1, 0), nil, 30)
				local n = label(b, it[1], UDim2.new(1, -8, 0, 28), UDim2.new(0, 4, 0, 70), 12)
				n.TextScaled = false
				local stroke = Instance.new("UIStroke")
				stroke.Color = Color3.fromRGB(255, 215, 70)
				stroke.Thickness = 2
				stroke.Enabled = it[1] == selected
				stroke.Parent = b
				cells[it[1]] = stroke
				-- pictures are filled in one per frame so the menu opens straight away
				task.delay(i * 0.03, function()
					if view.Parent and not fill(view, it[1]) then icon.Text = it[2] end
				end)
				b.Activated:Connect(function()
					for _, st in pairs(cells) do st.Enabled = false end
					stroke.Enabled = true
					select(it[1], it[2], cat)
				end)
			end
		end
		for i, cat in ipairs(order) do
			local b = button(tabs, cat, UDim2.new(0, 104, 1, 0))
			b.LayoutOrder = i
			tabButtons[cat] = b
			b.Activated:Connect(function() show(cat) end)
		end
		if order[1] then show(order[1]) end

		spawnBtn.Activated:Connect(function()
			if selected then spawnRemote:FireServer("spawn", selected) end
		end)

		local function toggle(on)
			if on == nil then on = not panel.Visible end
			panel.Visible = on
		end
		openBtn.Activated:Connect(function() toggle() end)
		closeBtn.Activated:Connect(function() toggle(false) end)
		undoBtn.Activated:Connect(function() spawnRemote:FireServer("undo") end)
		clearBtn.Activated:Connect(function() spawnRemote:FireServer("clear") end)
		UserInputService.InputBegan:Connect(function(input, gp)
			if gp then return end
			if input.KeyCode == Enum.KeyCode.G then toggle() end
		end)
		spawnRemote.OnClientEvent:Connect(function(kind, text)
			if kind == "msg" then say(text) end
		end)
	end

	------------------------------------------------------------ TOOLS (guns + delete)
	local function watchTool(tool)
		if not tool:IsA("Tool") or tool:GetAttribute("FDHooked") then return end
		if tool:GetAttribute("FDGun") then
			tool:SetAttribute("FDHooked", true)
			local holding = false
			tool.Activated:Connect(function()
				holding = true
				while holding and tool.Parent == player.Character do
					if gunRemote and mouse.Hit then gunRemote:FireServer(mouse.Hit.Position) end
					task.wait(0.2)
				end
			end)
			tool.Deactivated:Connect(function() holding = false end)
			tool.Unequipped:Connect(function() holding = false end)
		elseif tool:GetAttribute("FDDelete") then
			tool:SetAttribute("FDHooked", true)
			tool.Activated:Connect(function()
				local target = mouse.Target
				if not target then return end
				local stuff = workspace:FindFirstChild("SpawnedStuff")
				local builds = workspace:FindFirstChild("PlayerBuilds")
				local myBuild = builds and builds:FindFirstChild(player.Name .. "'s build")
				if stuff and target:IsDescendantOf(stuff) and spawnRemote then
					spawnRemote:FireServer("delete", target)
				elseif myBuild and target.Parent == myBuild and buildRemote then
					buildRemote:FireServer("delete", target)
				end
			end)
		end
	end
	local function watchContainer(c)
		for _, t in ipairs(c:GetChildren()) do watchTool(t) end
		c.ChildAdded:Connect(watchTool)
	end
	task.spawn(function()
		watchContainer(player:WaitForChild("Backpack"))
	end)
	if player.Character then watchContainer(player.Character) end
	player.CharacterAdded:Connect(function(char)
		watchContainer(char)
		task.spawn(function() watchContainer(player:WaitForChild("Backpack")) end)
	end)

	------------------------------------------------------------ GAME MODES
	if not (modeRemote and modeList and modeStatus) then return end

	local modesBtn = button(gui, "🎮 Modes", UDim2.new(0, 110, 0, 36), UDim2.new(0, 12, 0.35, -176), Color3.fromRGB(150, 80, 220))

	local mpanel = Instance.new("Frame")
	mpanel.AnchorPoint = Vector2.new(0.5, 0.5)
	mpanel.Position = UDim2.new(0.5, 0, 0.5, 0)
	mpanel.Size = UDim2.new(0, 460, 0, 420)
	mpanel.BackgroundColor3 = DARK
	mpanel.BackgroundTransparency = 0.08
	mpanel.Visible = false
	corner(mpanel, 14)
	mpanel.Parent = gui
	fitScale(mpanel, 460, 420)
	label(mpanel, "GAME MODES", UDim2.new(0, 260, 0, 34), UDim2.new(0, 14, 0, 6), 24, Color3.fromRGB(200, 150, 255), Enum.Font.GothamBlack).TextXAlignment = Enum.TextXAlignment.Left
	label(mpanel, "Pick one. If friends are here, everyone votes.", UDim2.new(1, -28, 0, 18), UDim2.new(0, 14, 0, 40), 13, Color3.fromRGB(190, 190, 200), Enum.Font.Gotham).TextXAlignment = Enum.TextXAlignment.Left
	local mclose = button(mpanel, "✖", UDim2.new(0, 34, 0, 34), UDim2.new(1, -44, 0, 8), Color3.fromRGB(180, 50, 50))
	mclose.Activated:Connect(function() mpanel.Visible = false end)
	modesBtn.Activated:Connect(function() mpanel.Visible = not mpanel.Visible end)

	local mlist = Instance.new("ScrollingFrame")
	mlist.Position = UDim2.new(0, 12, 0, 64)
	mlist.Size = UDim2.new(1, -24, 1, -76)
	mlist.BackgroundTransparency = 1
	mlist.ScrollBarThickness = 6
	mlist.AutomaticCanvasSize = Enum.AutomaticSize.Y
	mlist.CanvasSize = UDim2.new()
	mlist.Parent = mpanel
	local ml = Instance.new("UIListLayout", mlist)
	ml.Padding = UDim.new(0, 6)
	for i, line in ipairs(string.split(modeList.Value, "\n")) do
		local bits = string.split(line, "|")
		if #bits >= 3 then
			local row = Instance.new("Frame")
			row.Size = UDim2.new(1, -8, 0, 58)
			row.BackgroundColor3 = Color3.fromRGB(36, 36, 48)
			row.LayoutOrder = i
			corner(row)
			row.Parent = mlist
			label(row, bits[2], UDim2.new(0, 44, 1, 0), UDim2.new(0, 4, 0, 0), 28)
			local n = label(row, bits[1], UDim2.new(1, -150, 0, 22), UDim2.new(0, 50, 0, 4), 17)
			n.TextXAlignment = Enum.TextXAlignment.Left
			local d = label(row, bits[3], UDim2.new(1, -150, 0, 30), UDim2.new(0, 50, 0, 25), 12, Color3.fromRGB(190, 190, 200), Enum.Font.Gotham)
			d.TextXAlignment = Enum.TextXAlignment.Left
			d.TextYAlignment = Enum.TextYAlignment.Top
			local go = button(row, "Play", UDim2.new(0, 80, 0, 36), UDim2.new(1, -90, 0.5, -18), BLUE)
			go.Activated:Connect(function()
				modeRemote:FireServer("propose", bits[1])
				mpanel.Visible = false
			end)
		end
	end

	-- status bar (top middle)
	local status = label(gui, "", UDim2.new(0, 620, 0, 30), UDim2.new(0.5, -310, 0, 6), 17)
	status.BackgroundColor3 = Color3.fromRGB(15, 15, 22)
	status.BackgroundTransparency = 0.25
	status.Visible = false
	corner(status)
	fitScale(status, 620, 30)
	local function refreshStatus()
		status.Text = modeStatus.Value
		status.Visible = modeStatus.Value ~= ""
	end
	modeStatus.Changed:Connect(refreshStatus)
	refreshStatus()

	-- role chip under the status bar
	local roleChip = label(gui, "", UDim2.new(0, 260, 0, 26), UDim2.new(0.5, -130, 0, 40), 16, Color3.fromRGB(255, 215, 70))
	roleChip.TextStrokeTransparency = 0.4
	local ROLE_TEXT = {
		Seeker = "You are a SEEKER - find the hiders", Hider = "You are HIDING - don't get found",
		Prop = "You are a PROP - blend in!", Hunter = "You are the HUNTER", Runner = "RUN - the hunter is after you",
		Zombie = "You are a ZOMBIE - infect them", Human = "You are HUMAN - survive", It = "You're IT! Tag someone",
		Player = "", Out = "You're out - watching",
	}
	local propBtn = button(gui, "🔄 Change prop [E]", UDim2.new(0, 170, 0, 40), UDim2.new(0.5, -85, 1, -120), Color3.fromRGB(240, 150, 40))
	propBtn.Visible = false
	local function refreshRole()
		local r = player:GetAttribute("FDRole")
		roleChip.Text = r and (ROLE_TEXT[r] or r) or ""
		propBtn.Visible = r == "Prop"
	end
	player:GetAttributeChangedSignal("FDRole"):Connect(refreshRole)
	refreshRole()
	propBtn.Activated:Connect(function() modeRemote:FireServer("changeProp") end)
	UserInputService.InputBegan:Connect(function(input, gp)
		if not gp and input.KeyCode == Enum.KeyCode.E and player:GetAttribute("FDRole") == "Prop" then
			modeRemote:FireServer("changeProp")
		end
	end)

	-- blindfold for seekers / hunters while the others hide
	local blind = Instance.new("Frame")
	blind.Size = UDim2.new(1, 0, 1, 60)
	blind.Position = UDim2.new(0, 0, 0, -60)
	blind.BackgroundColor3 = Color3.new(0, 0, 0)
	blind.Visible = false
	blind.ZIndex = 50
	blind.Parent = gui
	local blindText = label(blind, "Eyes closed!\nThe others are hiding...", UDim2.new(1, 0, 0, 100), UDim2.new(0, 0, 0.45, 0), 32)
	blindText.ZIndex = 51
	local function refreshBlind()
		blind.Visible = player:GetAttribute("FDBlind") == true
	end
	player:GetAttributeChangedSignal("FDBlind"):Connect(refreshBlind)
	refreshBlind()

	-- big banner
	local banner = label(gui, "", UDim2.new(0.8, 0, 0, 60), UDim2.new(0.1, 0, 0.22, 0), 34, Color3.fromRGB(255, 215, 70), Enum.Font.GothamBlack)
	banner.TextScaled = true
	banner.TextStrokeTransparency = 0.2
	banner.ZIndex = 60
	local bannerToken = 0
	local function showBanner(text, color)
		bannerToken += 1
		local my = bannerToken
		banner.Text = text
		banner.TextColor3 = color or Color3.fromRGB(255, 215, 70)
		banner.TextTransparency = 0
		banner.TextStrokeTransparency = 0.2
		task.delay(3.5, function()
			if my == bannerToken then
				TweenService:Create(banner, TweenInfo.new(0.5), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play()
			end
		end)
	end

	-- vote popup
	local vpanel = Instance.new("Frame")
	vpanel.AnchorPoint = Vector2.new(0.5, 0)
	vpanel.Position = UDim2.new(0.5, 0, 0, 80)
	vpanel.Size = UDim2.new(0, 380, 0, 150)
	vpanel.BackgroundColor3 = DARK
	vpanel.BackgroundTransparency = 0.05
	vpanel.Visible = false
	vpanel.ZIndex = 40
	corner(vpanel, 14)
	vpanel.Parent = gui
	fitScale(vpanel, 380, 150)
	local vtitle = label(vpanel, "", UDim2.new(1, -20, 0, 26), UDim2.new(0, 10, 0, 8), 19, Color3.fromRGB(200, 150, 255), Enum.Font.GothamBlack)
	local vdesc = label(vpanel, "", UDim2.new(1, -20, 0, 36), UDim2.new(0, 10, 0, 36), 13, Color3.fromRGB(200, 200, 210), Enum.Font.Gotham)
	local yesBtn = button(vpanel, "✔ Yes", UDim2.new(0.5, -15, 0, 40), UDim2.new(0, 10, 1, -50), Color3.fromRGB(50, 170, 80))
	local noBtn = button(vpanel, "✖ No", UDim2.new(0.5, -15, 0, 40), UDim2.new(0.5, 5, 1, -50), Color3.fromRGB(180, 60, 60))
	local voteToken = 0
	local function castVote(v)
		modeRemote:FireServer("vote", v)
		yesBtn.BackgroundTransparency = v and 0 or 0.6
		noBtn.BackgroundTransparency = v and 0.6 or 0
	end
	yesBtn.Activated:Connect(function() castVote(true) end)
	noBtn.Activated:Connect(function() castVote(false) end)

	modeRemote.OnClientEvent:Connect(function(kind, a, b, c, d)
		if kind == "banner" then
			showBanner(a, b)
		elseif kind == "vote" then
			voteToken += 1
			local my = voteToken
			vpanel.Visible = true
			yesBtn.BackgroundTransparency, noBtn.BackgroundTransparency = 0, 0
			if b == player.DisplayName then yesBtn.BackgroundTransparency = 0; noBtn.BackgroundTransparency = 0.6 end
			vdesc.Text = tostring(d or "")
			task.spawn(function()
				for t = tonumber(c) or 15, 1, -1 do
					if my ~= voteToken or not vpanel.Visible then return end
					vtitle.Text = ("%s wants %s  (%d)"):format(tostring(b), tostring(a), t)
					task.wait(1)
				end
			end)
		elseif kind == "voteEnd" then
			vpanel.Visible = false
		end
	end)
end)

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

local SoundPlayer = require(script.SoundPlayer)
local rng = Random.new()

while not script.Sounds.Value do wait() end
while not script.Part.Value do wait() end

function PositionWithin(part: Part?) : Vector3?
	if not part then return nil end
	
	local halfSize = part.Size / 2
	local offset = Vector3.new(
		rng:NextNumber(-halfSize.X, halfSize.X),
		rng:NextNumber(-halfSize.Y, halfSize.Y),
		rng:NextNumber(-halfSize.Z, halfSize.Z)
	)
	return part.CFrame:PointToWorldSpace(offset)
end

while true do 
	local playbackInterval = script:GetAttribute("PlaybackInterval")
	wait(rng:NextNumber(playbackInterval.Min, playbackInterval.Max))
	
	local isVolumetric = script:GetAttribute("IsVolumetric") or false
	local Sounds = script.Sounds.Value
	local Part = script.Part.Value
	
	local from = if isVolumetric then Part else PositionWithin(Part)
	
	if script:GetAttribute("VisualizeEmitters") then
		SoundPlayer.PlayWithVisuals(Sounds, from)
	else
		SoundPlayer.Play(Sounds, from)
	end
end
