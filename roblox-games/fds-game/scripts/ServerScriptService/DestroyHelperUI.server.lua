-- Original job: remove the editing helper UI
pcall(function()
	workspace.TempStorage.HelperGUI:Destroy()
end)

---------------------------------------------------------------------
-- FD's Game upgrade (server side)
--   * day / night cycle
--   * saved "Minutes" played on the leaderboard
--   * safe teleports for the menu on the left of the screen
---------------------------------------------------------------------
local Players = game:GetService("Players")
local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")

-- Day / night: one full day every 12 minutes.
-- The TimeChanger pads still work: the cycle carries on from the time they set.
local DAY_LENGTH = 12 * 60
task.spawn(function()
	while true do
		local dt = task.wait(1)
		Lighting.ClockTime = (Lighting.ClockTime + 24 * dt / DAY_LENGTH) % 24
	end
end)

-- Saved play time
local okStore, store = pcall(function()
	return DataStoreService:GetDataStore("FDsGame_v1")
end)
if not okStore then store = nil end

local joinedAt = {}

local function onJoin(player)
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local minutes = Instance.new("IntValue")
	minutes.Name = "Minutes"
	minutes.Parent = ls
	ls.Parent = player
	joinedAt[player] = os.clock()

	if store then
		local ok, saved = pcall(function()
			return store:GetAsync("p_" .. player.UserId)
		end)
		if ok and type(saved) == "table" then
			minutes.Value = tonumber(saved.Minutes) or 0
		end
	end
	player:SetAttribute("FDLoaded", true)
end

local function save(player)
	if not store or not player:GetAttribute("FDLoaded") then return end
	local ls = player:FindFirstChild("leaderstats")
	if not ls then return end
	pcall(function()
		store:SetAsync("p_" .. player.UserId, { Minutes = ls.Minutes.Value })
	end)
end

Players.PlayerAdded:Connect(onJoin)
for _, p in ipairs(Players:GetPlayers()) do task.spawn(onJoin, p) end
Players.PlayerRemoving:Connect(function(p)
	save(p)
	joinedAt[p] = nil
end)
game:BindToClose(function()
	for _, p in ipairs(Players:GetPlayers()) do save(p) end
end)

task.spawn(function()
	while true do
		task.wait(60)
		for _, p in ipairs(Players:GetPlayers()) do
			local ls = p:FindFirstChild("leaderstats")
			if ls and ls:FindFirstChild("Minutes") then
				ls.Minutes.Value += 1
			end
		end
	end
end)

-- Teleports. Only these names can be used, so players can't teleport anywhere else.
local DESTINATIONS = {
	{ label = "Spawn", find = { "SpawnLocation" } },
	{ label = "Car Spawner", find = { "Car spawner", "Car Parking + Car Spawner By _ BroxbloxGaming", "Jeep spawner" } },
	{ label = "Weapons", find = { "Weapon Spawner!", "Machine Gun Spawn", "Lazer Gun Giver", "Sword Giver" } },
	{ label = "Planes", find = { "F-14", "Plane", "Helicopter" } },
	{ label = "City", find = { "City_Template" } },
	{ label = "Become Small", find = { "Become small" } },
}

local function findTarget(names)
	for _, name in ipairs(names) do
		local obj = workspace:FindFirstChild(name, name == "SpawnLocation")
		if obj then return obj end
	end
	return nil
end

local function standingSpotNear(obj)
	local cf, size
	if obj:IsA("Model") then
		cf, size = obj:GetBoundingBox()
	elseif obj:IsA("BasePart") then
		cf, size = obj.CFrame, obj.Size
	else
		return nil
	end
	-- Stand just outside the object (not inside it), then drop onto the ground
	local side = cf.Position + Vector3.new(size.X / 2 + 6, 0, 0)
	if size.Magnitude > 300 then side = cf.Position end -- big areas like the city: land in the middle
	local params = RaycastParams.new()
	params.FilterType = Enum.RaycastFilterType.Exclude
	local chars = {}
	for _, p in ipairs(Players:GetPlayers()) do
		if p.Character then table.insert(chars, p.Character) end
	end
	params.FilterDescendantsInstances = chars
	local hit = workspace:Raycast(side + Vector3.new(0, 300, 0), Vector3.new(0, -800, 0), params)
	return (hit and hit.Position or side) + Vector3.new(0, 4, 0)
end

local teleportEvent = Instance.new("RemoteEvent")
teleportEvent.Name = "FDTeleport"
teleportEvent.Parent = ReplicatedStorage

local labels = Instance.new("StringValue")
labels.Name = "FDTeleportList"
local names = {}
for _, d in ipairs(DESTINATIONS) do
	if findTarget(d.find) then table.insert(names, d.label) end
end
labels.Value = table.concat(names, "|")
labels.Parent = ReplicatedStorage

local lastUse = {}
teleportEvent.OnServerEvent:Connect(function(player, label)
	if type(label) ~= "string" then return end
	if lastUse[player] and os.clock() - lastUse[player] < 2 then return end
	lastUse[player] = os.clock()

	local char = player.Character
	local root = char and char:FindFirstChild("HumanoidRootPart")
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if not root or not hum or hum.Health <= 0 then return end
	if hum.SeatPart then hum.Sit = false; task.wait(0.1) end

	for _, d in ipairs(DESTINATIONS) do
		if d.label == label then
			local target = findTarget(d.find)
			local spot = target and standingSpotNear(target)
			if spot then
				char:PivotTo(CFrame.new(spot))
			end
			return
		end
	end
end)
Players.PlayerRemoving:Connect(function(p) lastUse[p] = nil end)
