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

---------------------------------------------------------------------
-- BRICK BUILDER (Brick Rigs style)
--   Players place blocks, wedges, wheels, seats, thrusters and bombs.
--   "Drive" welds the build together and lets it move:
--     wheels become motors driven by the seat (W/S + A/D),
--     thrusters push while you hold W, X blows up your bombs.
--   Hard crashes and explosions break parts off.
---------------------------------------------------------------------
do
	local Players = game:GetService("Players")
	local ReplicatedStorage = game:GetService("ReplicatedStorage")
	local RunService = game:GetService("RunService")
	local Debris = game:GetService("Debris")

	local MAX_PARTS = 300
	local MAX_DISTANCE = 120
	local GRID = 1

	local remote = Instance.new("RemoteEvent")
	remote.Name = "BrickBuild"
	remote.Parent = ReplicatedStorage

	local buildsFolder = Instance.new("Folder")
	buildsFolder.Name = "PlayerBuilds"
	buildsFolder.Parent = workspace

	local KINDS = {
		Block = { size = Vector3.new(4, 1, 2), material = Enum.Material.SmoothPlastic },
		BigBlock = { size = Vector3.new(4, 4, 4), material = Enum.Material.SmoothPlastic },
		Plate = { size = Vector3.new(8, 0.4, 8), material = Enum.Material.DiamondPlate },
		Wedge = { size = Vector3.new(4, 2, 4), material = Enum.Material.SmoothPlastic },
		Wheel = { size = Vector3.new(1.2, 3, 3), material = Enum.Material.Rubber },
		BigWheel = { size = Vector3.new(2, 6, 6), material = Enum.Material.Rubber },
		Seat = { size = Vector3.new(2, 1, 2), material = Enum.Material.Fabric },
		Thruster = { size = Vector3.new(1.5, 1.5, 3), material = Enum.Material.Metal },
		Bomb = { size = Vector3.new(2, 2, 2), material = Enum.Material.Neon },
	}

	local builds = {} -- [player] = { model, driving, lastPlace }

	local function getBuild(player)
		local b = builds[player]
		if not b or not b.model.Parent then
			local m = Instance.new("Model")
			m.Name = player.Name .. "'s build"
			m.Parent = buildsFolder
			b = { model = m, driving = false, lastPlace = 0, count = 0 }
			builds[player] = b
		end
		return b
	end

	local function countParts(model)
		local n = 0
		for _, d in ipairs(model:GetChildren()) do
			if d:IsA("BasePart") then n += 1 end
		end
		return n
	end

	local function makePart(kind, cf, color)
		local def = KINDS[kind]
		local p
		if kind == "Wedge" then
			p = Instance.new("WedgePart")
		elseif kind == "Seat" then
			p = Instance.new("VehicleSeat")
			p.MaxSpeed = 0 -- we drive the wheels ourselves
			p.Torque = 0
			p.TurnSpeed = 0
		else
			p = Instance.new("Part")
		end
		if kind == "Wheel" or kind == "BigWheel" then
			p.Shape = Enum.PartType.Cylinder
			color = Color3.fromRGB(30, 30, 30)
		elseif kind == "Bomb" then
			p.Shape = Enum.PartType.Ball
			color = Color3.fromRGB(255, 60, 40)
		elseif kind == "Thruster" then
			local glow = Instance.new("SurfaceLight")
			glow.Face = Enum.NormalId.Back
			glow.Color = Color3.fromRGB(255, 150, 60)
			glow.Brightness = 0
			glow.Range = 10
			glow.Parent = p
		end
		p.Name = kind
		p.Size = def.size
		p.Material = def.material
		p.Color = color
		p.Anchored = true
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.CFrame = cf
		p:SetAttribute("BuildCF", cf)
		p:SetAttribute("Kind", kind)
		return p
	end

	local function snap(v)
		return Vector3.new(math.round(v.X / GRID) * GRID, math.round(v.Y / GRID * 2) / 2 * GRID, math.round(v.Z / GRID) * GRID)
	end

	local function nearPlayer(player, pos)
		local root = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
		return root and (root.Position - pos).Magnitude <= MAX_DISTANCE
	end

	------------------------------------------------------------ freeze / drive
	local function clearJoints(model)
		for _, d in ipairs(model:GetDescendants()) do
			if d:IsA("WeldConstraint") or d:IsA("HingeConstraint") or d:IsA("VectorForce") or d:IsA("Attachment") then
				d:Destroy()
			end
		end
	end

	local function freeze(b)
		b.driving = false
		clearJoints(b.model)
		for _, p in ipairs(b.model:GetChildren()) do
			if p:IsA("BasePart") then
				if p:IsA("VehicleSeat") and p.Occupant then
					p.Occupant.Sit = false
				end
				p.Anchored = true
				p.AssemblyLinearVelocity = Vector3.zero
				p.AssemblyAngularVelocity = Vector3.zero
				local cf = p:GetAttribute("BuildCF")
				if cf then p.CFrame = cf end
			end
		end
	end

	local function touching(a, b)
		-- small overlap test using bounding boxes (works for any rotation well enough)
		local rel = a.CFrame:PointToObjectSpace(b.Position)
		local half = a.Size / 2 + b.Size / 2 + Vector3.new(0.15, 0.15, 0.15)
		return math.abs(rel.X) <= half.X and math.abs(rel.Y) <= half.Y and math.abs(rel.Z) <= half.Z
	end

	local function isWheel(p)
		local k = p:GetAttribute("Kind")
		return k == "Wheel" or k == "BigWheel"
	end

	local function drive(b)
		local parts = {}
		for _, p in ipairs(b.model:GetChildren()) do
			if p:IsA("BasePart") then table.insert(parts, p) end
		end
		clearJoints(b.model)

		-- weld every non-wheel part to the non-wheel parts it touches
		for i = 1, #parts do
			local a = parts[i]
			if not isWheel(a) then
				for j = i + 1, #parts do
					local c = parts[j]
					if not isWheel(c) and touching(a, c) then
						local w = Instance.new("WeldConstraint")
						w.Part0, w.Part1 = a, c
						w.Parent = a
					end
				end
			end
		end

		-- wheels: a motor hinge to the nearest touching block
		for _, wheel in ipairs(parts) do
			if isWheel(wheel) then
				local best, bestD = nil, math.huge
				for _, c in ipairs(parts) do
					if c ~= wheel and not isWheel(c) and touching(wheel, c) then
						local d = (c.Position - wheel.Position).Magnitude
						if d < bestD then best, bestD = c, d end
					end
				end
				if best then
					local a0 = Instance.new("Attachment")
					a0.Parent = wheel -- wheel axle is its X axis
					local a1 = Instance.new("Attachment")
					a1.CFrame = best.CFrame:ToObjectSpace(wheel.CFrame)
					a1.Parent = best
					local h = Instance.new("HingeConstraint")
					h.Attachment0, h.Attachment1 = a1, a0
					h.ActuatorType = Enum.ActuatorType.Motor
					h.MotorMaxTorque = wheel:GetAttribute("Kind") == "BigWheel" and 40000 or 15000
					h.MotorMaxAcceleration = 60
					h.AngularVelocity = 0
					h.Name = "Axle"
					h.Parent = wheel
				end
			end
		end

		-- thrusters
		for _, t in ipairs(parts) do
			if t:GetAttribute("Kind") == "Thruster" then
				local a = Instance.new("Attachment")
				a.Parent = t
				local f = Instance.new("VectorForce")
				f.Attachment0 = a
				f.RelativeTo = Enum.ActuatorRelativeTo.Attachment0
				f.Force = Vector3.zero
				f.ApplyAtCenterOfMass = false
				f.Name = "Thrust"
				f.Parent = t
			end
		end

		for _, p in ipairs(parts) do
			p.Anchored = false
		end
		b.driving = true
	end

	------------------------------------------------------------ destruction
	local function breakPart(p)
		for _, d in ipairs(p:GetChildren()) do
			if d:IsA("WeldConstraint") or d:IsA("HingeConstraint") then d:Destroy() end
		end
		-- welds owned by other parts
		for _, other in ipairs(p.Parent and p.Parent:GetChildren() or {}) do
			for _, w in ipairs(other:GetChildren()) do
				if w:IsA("WeldConstraint") and (w.Part0 == p or w.Part1 == p) then w:Destroy() end
			end
		end
	end

	local function explode(pos, owner)
		local e = Instance.new("Explosion")
		e.Position = pos
		e.BlastRadius = 10
		e.BlastPressure = 600000
		e.DestroyJointRadiusPercent = 1
		e.Parent = workspace
		for _, p in ipairs(workspace:GetPartBoundsInRadius(pos, 10)) do
			if p:IsDescendantOf(buildsFolder) then
				breakPart(p)
				if p.Anchored and not p:GetAttribute("Kind") then continue end
				p.Anchored = false
				p.AssemblyLinearVelocity += (p.Position - pos).Unit * 60 + Vector3.new(0, 30, 0)
			end
		end
	end

	------------------------------------------------------------ requests
	remote.OnServerEvent:Connect(function(player, cmd, a, b2, c)
		local b = getBuild(player)
		if cmd == "place" then
			local kind, cf, color = a, b2, c
			if typeof(cf) ~= "CFrame" or typeof(color) ~= "Color3" or not KINDS[kind] then return end
			if b.driving then freeze(b) end
			if os.clock() - b.lastPlace < 0.06 then return end
			b.lastPlace = os.clock()
			if countParts(b.model) >= MAX_PARTS then
				remote:FireClient(player, "msg", "Part limit reached (" .. MAX_PARTS .. ")")
				return
			end
			local pos = snap(cf.Position)
			if not nearPlayer(player, pos) then return end
			local p = makePart(kind, CFrame.new(pos) * cf.Rotation, color)
			p.Parent = b.model
		elseif cmd == "delete" then
			local part = a
			if typeof(part) == "Instance" and part:IsA("BasePart") and part.Parent == b.model then
				if b.driving then freeze(b) end
				part:Destroy()
			end
		elseif cmd == "paint" then
			local part, color = a, b2
			if typeof(part) == "Instance" and part:IsA("BasePart") and part.Parent == b.model and typeof(color) == "Color3" then
				part.Color = color
			end
		elseif cmd == "drive" then
			if b.driving then freeze(b) else drive(b) end
			remote:FireClient(player, "mode", b.driving)
		elseif cmd == "clear" then
			b.model:Destroy()
			builds[player] = nil
			remote:FireClient(player, "mode", false)
		elseif cmd == "detonate" then
			for _, p in ipairs(b.model:GetChildren()) do
				if p:GetAttribute("Kind") == "Bomb" then
					local pos = p.Position
					p:Destroy()
					explode(pos, player)
				end
			end
		end
	end)

	Players.PlayerRemoving:Connect(function(player)
		local b = builds[player]
		if b then b.model:Destroy() end
		builds[player] = nil
	end)

	------------------------------------------------------------ driving loop
	local SPEED = 25 -- wheel spin (radians per second) at full throttle
	RunService.Heartbeat:Connect(function()
		for player, b in pairs(builds) do
			if b.driving and b.model.Parent then
				local seat
				for _, p in ipairs(b.model:GetChildren()) do
					if p:IsA("VehicleSeat") and p.Occupant then seat = p break end
				end
				local throttle = seat and seat.ThrottleFloat or 0
				local steer = seat and seat.SteerFloat or 0
				for _, p in ipairs(b.model:GetChildren()) do
					local axle = p:FindFirstChild("Axle")
					if axle and seat then
						-- which side of the seat is this wheel on, and which way does its axle point
						local side = seat.CFrame:PointToObjectSpace(p.Position).X >= 0 and 1 or -1
						local axisSign = p.CFrame.RightVector:Dot(seat.CFrame.RightVector) >= 0 and 1 or -1
						local spin = (-throttle - steer * side * 0.8) * SPEED * axisSign
						axle.AngularVelocity = spin
					elseif axle then
						axle.AngularVelocity = 0
					end
					local thrust = p:FindFirstChild("Thrust")
					if thrust then
						local on = throttle > 0
						thrust.Force = on and Vector3.new(0, 0, -9000) or Vector3.zero
						local light = p:FindFirstChildOfClass("SurfaceLight")
						if light then light.Brightness = on and 8 or 0 end
					end
				end
			end
		end
	end)

	-- Crashes: a part hitting something very hard breaks off
	buildsFolder.DescendantAdded:Connect(function(p)
		if not p:IsA("BasePart") then return end
		local lastBreak = 0
		p.Touched:Connect(function(other)
			if p.Anchored or other:IsDescendantOf(p.Parent) then return end
			local speed = (p.AssemblyLinearVelocity - other.AssemblyLinearVelocity).Magnitude
			if speed > 85 and os.clock() - lastBreak > 0.5 then
				lastBreak = os.clock()
				breakPart(p)
			end
		end)
	end)
end

---------------------------------------------------------------------
-- ENDLESS WORLD: new random land keeps generating around the original map
--   * City   - copies of the buildings already in this game (City_Template etc.)
--   * War zone - desert with walls, crates, towers and explosive barrels (Battles style)
--   * Park   - grass and trees
--   * Stunt field - ramps and loops for builds and cars
--   * Any models put in ServerStorage > MapPieces (e.g. the Battles arenas) get placed too
-- Every server gets a new random layout. Chunks load near players and unload when empty.
---------------------------------------------------------------------
do
	local Players = game:GetService("Players")
	local ServerStorage = game:GetService("ServerStorage")

	local CHUNK = 256
	local ROAD = 24
	local LOAD_RADIUS = 2      -- chunks around each player
	local UNLOAD_RADIUS = 4
	local SEED = math.random(1, 1000000)

	local world = Instance.new("Folder")
	world.Name = "GeneratedWorld"
	world.Parent = workspace

	------------------------------------------------------------ the original map
	local skip = { GeneratedWorld = true, PlayerBuilds = true, Camera = true }
	local minV, maxV = Vector3.new(math.huge, math.huge, math.huge), Vector3.new(-math.huge, -math.huge, -math.huge)
	local groundY, bestArea = nil, 0
	for _, child in ipairs(workspace:GetChildren()) do
		if not skip[child.Name] and not child:IsA("Terrain") then
			local parts = child:IsA("BasePart") and { child } or child:GetDescendants()
			for _, p in ipairs(parts) do
				if p:IsA("BasePart") and p.Anchored then
					local area = p.Size.X * p.Size.Z
					if area > bestArea and p.Size.Y < 50 then
						bestArea = area
						groundY = p.Position.Y + p.Size.Y / 2
					end
					local half = p.Size / 2
					minV = Vector3.new(math.min(minV.X, p.Position.X - half.X), math.min(minV.Y, p.Position.Y), math.min(minV.Z, p.Position.Z - half.Z))
					maxV = Vector3.new(math.max(maxV.X, p.Position.X + half.X), math.max(maxV.Y, p.Position.Y), math.max(maxV.Z, p.Position.Z + half.Z))
				end
			end
		end
	end
	groundY = groundY or 0
	if minV.X == math.huge then minV, maxV = Vector3.zero, Vector3.zero end
	-- grid lined up with the original map so the new land fits around it
	local originX, originZ = minV.X, minV.Z

	local function chunkOverlapsOriginal(cx, cz)
		local x0, z0 = originX + cx * CHUNK, originZ + cz * CHUNK
		return x0 < maxV.X + 10 and x0 + CHUNK > minV.X - 10 and z0 < maxV.Z + 10 and z0 + CHUNK > minV.Z - 10
	end

	------------------------------------------------------------ building templates
	local buildingTemplates = {}
	local function addTemplate(m)
		if m:IsA("Model") then
			local size = m:GetExtentsSize()
			if size.X > 8 and size.Z > 8 and size.X < CHUNK / 2 - ROAD and size.Z < CHUNK / 2 - ROAD then
				local clone = m:Clone()
				for _, d in ipairs(clone:GetDescendants()) do
					if d:IsA("BaseScript") then d:Destroy() end -- decoration only, no extra scripts
				end
				table.insert(buildingTemplates, clone)
			end
		end
	end
	local cityFolder = workspace:FindFirstChild("City_Template")
	local cityBuildings = cityFolder and cityFolder:FindFirstChild("CityTemplateBuildings")
	if cityBuildings then
		for _, m in ipairs(cityBuildings:GetChildren()) do addTemplate(m) end
	end
	for _, m in ipairs(workspace:GetChildren()) do
		if m.Name:lower():match("^%d+_bldg$") then addTemplate(m) end
	end

	local extraPieces = {}
	local piecesFolder = ServerStorage:FindFirstChild("MapPieces")
	if piecesFolder then
		for _, m in ipairs(piecesFolder:GetChildren()) do
			if m:IsA("Model") then table.insert(extraPieces, m) end
		end
	end

	------------------------------------------------------------ helpers
	local function part(parent, size, cf, color, material, shape)
		local p = Instance.new(shape == "Wedge" and "WedgePart" or "Part")
		if shape and shape ~= "Wedge" then p.Shape = shape end
		p.Anchored = true
		p.Size = size
		p.CFrame = cf
		p.Color = color
		p.Material = material or Enum.Material.SmoothPlastic
		p.TopSurface, p.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
		p.Parent = parent
		return p
	end

	local function placeModel(template, parent, center, rng)
		local m = template:Clone()
		local cf, size = m:GetBoundingBox()
		local rot = CFrame.Angles(0, math.rad(90 * rng:NextInteger(0, 3)), 0)
		local pivotOffset = cf:ToObjectSpace(m:GetPivot())
		local target = CFrame.new(center.X, groundY + size.Y / 2 + 0.05, center.Z) * rot
		m:PivotTo(target * pivotOffset)
		m.Parent = parent
		return m
	end

	local function tree(parent, pos, rng)
		local h = rng:NextNumber(10, 18)
		part(parent, Vector3.new(1.6, h, 1.6), CFrame.new(pos + Vector3.new(0, h / 2, 0)), Color3.fromRGB(105, 70, 45), Enum.Material.Wood)
		local r = rng:NextNumber(8, 13)
		part(parent, Vector3.new(r, r, r), CFrame.new(pos + Vector3.new(0, h + r / 3, 0)), Color3.fromRGB(60, rng:NextInteger(120, 160), 55), Enum.Material.Grass, Enum.PartType.Ball)
	end

	local function barrel(parent, pos)
		local b = part(parent, Vector3.new(4, 3, 3), CFrame.new(pos + Vector3.new(0, 2, 0)) * CFrame.Angles(0, 0, math.rad(90)), Color3.fromRGB(190, 40, 30), Enum.Material.Metal, Enum.PartType.Cylinder)
		b.Name = "ExplosiveBarrel"
		b.Touched:Connect(function(other)
			if not b.Parent then return end
			local speed = (other.AssemblyLinearVelocity).Magnitude
			if speed > 45 or other.Name == "Paintball" then
				local e = Instance.new("Explosion")
				e.Position = b.Position
				e.BlastRadius = 14
				e.Parent = workspace
				b:Destroy()
			end
		end)
	end

	------------------------------------------------------------ biomes
	local BIOMES = {}

	BIOMES.City = function(parent, x0, z0, rng)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), Color3.fromRGB(160, 160, 160), Enum.Material.Concrete)
		if #buildingTemplates == 0 then return end
		local lot = (CHUNK - ROAD) / 2
		for i = 0, 1 do
			for j = 0, 1 do
				if rng:NextNumber() < 0.85 then
					local center = Vector3.new(x0 + ROAD + lot * i + lot / 2, 0, z0 + ROAD + lot * j + lot / 2)
					placeModel(buildingTemplates[rng:NextInteger(1, #buildingTemplates)], parent, center, rng)
				end
			end
		end
	end

	BIOMES.WarZone = function(parent, x0, z0, rng)
		local sand = Color3.fromRGB(205, 180, 130)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), sand, Enum.Material.Sand)
		local function rp() return Vector3.new(x0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10), groundY, z0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10)) end
		for _ = 1, rng:NextInteger(5, 9) do -- sandbag / concrete walls
			local p = rp()
			local len = rng:NextNumber(12, 30)
			part(parent, Vector3.new(len, rng:NextNumber(4, 8), 2), CFrame.new(p + Vector3.new(0, 3, 0)) * CFrame.Angles(0, rng:NextNumber(0, math.pi), 0), Color3.fromRGB(170, 150, 110), Enum.Material.Concrete)
		end
		for _ = 1, rng:NextInteger(6, 12) do -- crates
			local s = rng:NextNumber(3, 6)
			part(parent, Vector3.new(s, s, s), CFrame.new(rp() + Vector3.new(0, s / 2, 0)) * CFrame.Angles(0, rng:NextNumber(0, math.pi), 0), Color3.fromRGB(140, 100, 55), Enum.Material.WoodPlanks)
		end
		for _ = 1, rng:NextInteger(1, 2) do -- watchtower
			local p = rp()
			for _, o in ipairs({ Vector3.new(-5, 0, -5), Vector3.new(5, 0, -5), Vector3.new(-5, 0, 5), Vector3.new(5, 0, 5) }) do
				part(parent, Vector3.new(1.5, 24, 1.5), CFrame.new(p + o + Vector3.new(0, 12, 0)), Color3.fromRGB(110, 85, 60), Enum.Material.Wood)
			end
			part(parent, Vector3.new(13, 1, 13), CFrame.new(p + Vector3.new(0, 24, 0)), Color3.fromRGB(120, 95, 65), Enum.Material.WoodPlanks)
			local t = Instance.new("TrussPart")
			t.Anchored = true
			t.Size = Vector3.new(2, 24, 2)
			t.CFrame = CFrame.new(p + Vector3.new(0, 12, 7.5))
			t.Parent = parent
		end
		for _ = 1, rng:NextInteger(4, 8) do barrel(parent, rp()) end
	end

	BIOMES.Park = function(parent, x0, z0, rng)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), Color3.fromRGB(80, 150, 70), Enum.Material.Grass)
		for _ = 1, rng:NextInteger(12, 25) do
			tree(parent, Vector3.new(x0 + ROAD + rng:NextNumber(6, CHUNK - ROAD - 6), groundY, z0 + ROAD + rng:NextNumber(6, CHUNK - ROAD - 6)), rng)
		end
		if rng:NextNumber() < 0.5 then -- pond
			part(parent, Vector3.new(50, 0.4, 50), CFrame.new(x0 + CHUNK / 2 + 12, groundY + 0.25, z0 + CHUNK / 2 + 12), Color3.fromRGB(60, 130, 200), Enum.Material.Glass, Enum.PartType.Cylinder).CFrame = CFrame.new(x0 + CHUNK / 2 + 12, groundY + 0.25, z0 + CHUNK / 2 + 12) * CFrame.Angles(0, 0, math.rad(90))
		end
	end

	BIOMES.Stunts = function(parent, x0, z0, rng)
		part(parent, Vector3.new(CHUNK - ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD + (CHUNK - ROAD) / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), Color3.fromRGB(70, 70, 80), Enum.Material.Asphalt)
		for _ = 1, rng:NextInteger(3, 6) do
			local w, h, l = rng:NextNumber(16, 30), rng:NextNumber(6, 20), rng:NextNumber(30, 60)
			local p = Vector3.new(x0 + ROAD + rng:NextNumber(30, CHUNK - ROAD - 30), groundY + h / 2, z0 + ROAD + rng:NextNumber(30, CHUNK - ROAD - 30))
			local colors = { Color3.fromRGB(255, 170, 40), Color3.fromRGB(60, 160, 255), Color3.fromRGB(240, 70, 90) }
			part(parent, Vector3.new(w, h, l), CFrame.new(p) * CFrame.Angles(0, math.rad(90 * rng:NextInteger(0, 3)), 0), colors[rng:NextInteger(1, 3)], Enum.Material.SmoothPlastic, "Wedge")
		end
		for _ = 1, rng:NextInteger(2, 5) do barrel(parent, Vector3.new(x0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10), groundY, z0 + ROAD + rng:NextNumber(10, CHUNK - ROAD - 10))) end
	end

	BIOMES.Piece = function(parent, x0, z0, rng)
		BIOMES.WarZone(parent, x0, z0, rng)
		local piece = extraPieces[rng:NextInteger(1, #extraPieces)]
		placeModel(piece, parent, Vector3.new(x0 + ROAD + (CHUNK - ROAD) / 2, 0, z0 + ROAD + (CHUNK - ROAD) / 2), rng)
	end

	local function biomeFor(cx, cz, rng)
		if #extraPieces > 0 and rng:NextNumber() < 0.12 then return "Piece" end
		local n = math.noise(cx * 0.18, cz * 0.18, SEED % 1000 + 0.5)
		if n < -0.22 then return "WarZone" end
		if n < 0.2 then return "City" end
		if n < 0.4 then return "Park" end
		return "Stunts"
	end

	------------------------------------------------------------ chunks
	local loaded = {}

	local function generate(cx, cz)
		local key = cx .. "," .. cz
		if loaded[key] then return end
		if chunkOverlapsOriginal(cx, cz) then
			-- fill the part of this chunk the original map doesn't cover, so there are no holes
			local folder = Instance.new("Folder")
			folder.Name = key
			local x0, z0 = originX + cx * CHUNK, originZ + cz * CHUNK
			local x1, z1 = x0 + CHUNK, z0 + CHUNK
			local bx0, bx1 = math.max(x0, minV.X - 10), math.min(x1, maxV.X + 10)
			local bz0, bz1 = math.max(z0, minV.Z - 10), math.min(z1, maxV.Z + 10)
			local grass = Color3.fromRGB(85, 150, 70)
			local function fill(ax, az, bx, bz)
				if bx - ax > 0.5 and bz - az > 0.5 then
					part(folder, Vector3.new(bx - ax, 1, bz - az), CFrame.new((ax + bx) / 2, groundY - 0.6, (az + bz) / 2), grass, Enum.Material.Grass)
				end
			end
			fill(x0, z0, bx0, z1)
			fill(bx1, z0, x1, z1)
			fill(bx0, z0, bx1, bz0)
			fill(bx0, bz1, bx1, z1)
			folder.Parent = world
			loaded[key] = folder
			return
		end
		local rng = Random.new(SEED + cx * 73856 + cz * 19349)
		local folder = Instance.new("Folder")
		folder.Name = key
		local x0, z0 = originX + cx * CHUNK, originZ + cz * CHUNK
		-- roads along two edges join up into one grid
		local roadColor = Color3.fromRGB(45, 45, 50)
		part(folder, Vector3.new(CHUNK, 1, ROAD), CFrame.new(x0 + CHUNK / 2, groundY - 0.3, z0 + ROAD / 2), roadColor, Enum.Material.Asphalt)
		part(folder, Vector3.new(ROAD, 1, CHUNK - ROAD), CFrame.new(x0 + ROAD / 2, groundY - 0.3, z0 + ROAD + (CHUNK - ROAD) / 2), roadColor, Enum.Material.Asphalt)
		local biome = biomeFor(cx, cz, rng)
		local ok, err = pcall(BIOMES[biome], folder, x0, z0, rng)
		if not ok then warn("World chunk failed: " .. tostring(err)) end
		folder:SetAttribute("Biome", biome)
		folder.Parent = world
		loaded[key] = folder
	end

	local function chunkOf(pos)
		return math.floor((pos.X - originX) / CHUNK), math.floor((pos.Z - originZ) / CHUNK)
	end

	task.spawn(function()
		while true do
			local wanted = {}
			for _, p in ipairs(Players:GetPlayers()) do
				local root = p.Character and p.Character:FindFirstChild("HumanoidRootPart")
				if root then
					local cx, cz = chunkOf(root.Position)
					for dx = -UNLOAD_RADIUS, UNLOAD_RADIUS do
						for dz = -UNLOAD_RADIUS, UNLOAD_RADIUS do
							wanted[(cx + dx) .. "," .. (cz + dz)] = true
						end
					end
					for dx = -LOAD_RADIUS, LOAD_RADIUS do
						for dz = -LOAD_RADIUS, LOAD_RADIUS do
							generate(cx + dx, cz + dz)
							task.wait()
						end
					end
				end
			end
			for key, folder in pairs(loaded) do
				if not wanted[key] then
					folder:Destroy()
					loaded[key] = nil
				end
			end
			task.wait(1.5)
		end
	end)

	-- teleport menu: "Explore" goes to the edge of the original map
	local list = game:GetService("ReplicatedStorage"):FindFirstChild("FDTeleportList")
	local tpEvent = game:GetService("ReplicatedStorage"):FindFirstChild("FDTeleport")
	if list and tpEvent then
		list.Value = list.Value .. "|Explore"
		tpEvent.OnServerEvent:Connect(function(player, label)
			if label ~= "Explore" then return end
			local char = player.Character
			if char then
				local dest = Vector3.new(maxV.X + CHUNK * 0.6, groundY + 6, (minV.Z + maxV.Z) / 2)
				local cx, cz = chunkOf(dest)
				generate(cx, cz) -- make sure there is ground before landing
				char:PivotTo(CFrame.new(dest))
			end
		end)
	end
end
