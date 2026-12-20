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
