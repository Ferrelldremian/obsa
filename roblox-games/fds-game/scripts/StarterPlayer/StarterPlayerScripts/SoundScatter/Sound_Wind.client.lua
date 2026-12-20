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
