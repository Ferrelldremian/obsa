function waitForChild(instance, name)
	while not instance:FindFirstChild(name) do
		instance.ChildAdded:wait()
	end
end

local vehicle = script.Parent

waitForChild(vehicle, "FrontForceField")
waitForChild(vehicle, "BackForceField")
waitForChild(vehicle, "Hood")
waitForChild(vehicle.Hood, "Smoke")
waitForChild(vehicle, "VehicleScript")
waitForChild(script, "IsDamaged")
waitForChild(vehicle, "Wheel_FrontLeft")
waitForChild(vehicle, "Wheel_FrontRight")
waitForChild(vehicle, "Wheel_BackLeft")
waitForChild(vehicle, "Wheel_BackRight")

-- REQUIRED PARTS ----------------------------
-- Include these, or things will break!
local frontForceField = vehicle.FrontForceField
local backForceField = vehicle.BackForceField
local hood = vehicle.Hood
local vehicleSmoke = hood.Smoke
local wheel_frontLeft = vehicle.Wheel_FrontLeft
local wheel_frontRight = vehicle.Wheel_FrontRight
local wheel_backLeft = vehicle.Wheel_BackLeft
local wheel_backRight = vehicle.Wheel_BackRight

-- SETTINGS ----------------------------------
local timeToRespawn = 60
local allowDamage = true
----------------------------------------------

local debris = game:GetService("Debris")
while vehicle:FindFirstChild("StamperFloor") or vehicle:FindFirstChild("StamperFloor2") do vehicle.ChildRemoved:wait() end
local vehicleSize = vehicle:GetModelSize().magnitude

--[[local vehiclePart = vehicle.Undercarriage

local newForceField = Instance.new("Part")
newForceField.Name = "CarForceField"
newForceField.CanCollide = false
newForceField.Anchored = false
newForceField.Transparency = .5
newForceField.formFactor = "Custom"
newForceField.Size = vehicle:GetModelSize()*Vector3.new(.5, 1, .5)
newForceField.CFrame = vehicle:GetModelCFrame()
newForceField.Parent = vehicle

local newWeld = Instance.new("Weld")
newWeld.Part0 = newForceField
newWeld.Part1 = vehiclePart
newWeld.C1 = vehiclePart.CFrame:inverse() * (vehicle:GetModelCFrame() - vehicle:GetModelCFrame().p + vehiclePart.CFrame.p)
newWeld.Parent = vehiclePart
]]--

function vAbs(vect)
	return Vector3.new(math.abs(vect.X), math.abs(vect.Y), math.abs(vect.Z))
end

function clearToRespawn(modelToRespawn)
	if modelToRespawn:IsA("Model") then
		local diag = .9*vAbs(modelToRespawn:GetModelCFrame():vectorToWorldSpace(modelToRespawn:GetModelSize()/2))
		return #game.Workspace:FindPartsInRegion3(Region3.new(modelToRespawn:GetModelCFrame().p - diag, modelToRespawn:GetModelCFrame().p + diag), nil, 100) < 1
	elseif modelToRespawn:IsA("BasePart") then
		local diag = .9*vAbs(modelToRespawn.CFrame:vectorToWorldSpace(modelToRespawn.Size/2))
		return #game.Workspace:FindPartsInRegion3(Region3.new(modelToRespawn.CFrame.p - diag, modelToRespawn.CFrame.p + diag), nil, 100) < 1
	else
		return true
	end
end

function respawnIt(toRespawn, oldParent)
	wait(timeToRespawn)

	while not (clearToRespawn(toRespawn)) do wait() end

	-- we want things with vehicle seats to NOT be welded to ground
	if not toRespawn:FindFirstChild("VehicleSeat") then
		game.JointsService:SetJoinAfterMoveInstance(toRespawn)
	end
	toRespawn.Parent = oldParent
	toRespawn:MakeJoints()
	if not toRespawn:FindFirstChild("VehicleSeat") then
		game.JointsService:CreateJoinAfterMoveJoints()
	end
end

function isSmallerThanVehicle(robloxModel)
	if robloxModel == vehicle then return false end -- check ourselves, before we wreck ourselves

	if robloxModel:IsA("BasePart") then
		return robloxModel.Size.magnitude + 4 < vehicleSize
	elseif robloxModel:IsA("Model") then
		return robloxModel:GetModelSize().magnitude + 4 < vehicleSize
	else
		return false
	end
end

function onTouch(hit, direction)
--if hood.Velocity.magnitude < 15 then return end  -- must be going decently fast to break stuff...  can add invisible "prebumpers" in the future to make collisions smoother
if hood.CFrame:vectorToObjectSpace(hood.Velocity):Dot(direction) < 5 then return end -- must be going fast in correct direction to break stuff

	if hit and hit.Parent then
		if hit.Parent:FindFirstChild("Humanoid") then
			--hit.Parent:BreakJoints()  let's not kill 'em...  for now
			hit.Parent.Humanoid.Sit = true  -- but we do make 'em flyyyy!  XD
		elseif hit:FindFirstChild("RobloxModel") and not hit:FindFirstChild("RunOver") and isSmallerThanVehicle(hit) then
			local newModel = hit:Clone()
			local modelParent = hit.Parent
			local newRunOverTag = Instance.new("BoolValue")
			newRunOverTag.Name = "RunOver"
			newRunOverTag.Parent = hit

			hit:BreakJoints()
			debris:AddItem(hit, timeToRespawn)
			coroutine.resume(coroutine.create(respawnIt), newModel, modelParent)
		elseif hit.Parent:FindFirstChild("RobloxModel") and not hit.Parent:FindFirstChild("RunOver") and isSmallerThanVehicle(hit.Parent) then
			local newModel = hit.Parent:Clone()
			local modelParent = hit.Parent.Parent
			local newRunOverTag = Instance.new("BoolValue")
			newRunOverTag.Name = "RunOver"
			newRunOverTag.Parent = hit.Parent

			hit.Parent:BreakJoints()
			debris:AddItem(hit.Parent, timeToRespawn)
			coroutine.resume(coroutine.create(respawnIt), newModel, modelParent)
		end
	end
end

--newForceField.Touched:connect(onTouch)

--vehicle.Nose.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, -1)) end)
--vehicle.Bumper_Front.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, -1)) end)
--vehicle.Bumper_Back.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, 1)) end)
--vehicle.Tailgate.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, 1)) end)
--vehicle.ExhaustPipe.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, 1)) end)

frontForceField.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, -1, 0)) end)
backForceField.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 1, 0)) end)

vehicle.Wheel_BackLeft.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, 1)) end)
vehicle.Wheel_FrontLeft.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, 1)) end)
vehicle.Wheel_BackRight.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, -1)) end)
vehicle.Wheel_FrontRight.Touched:connect(function (hitPart) onTouch(hitPart, Vector3.new(0, 0, -1)) end)

local vehicleDamaged = false
function checkIfVehicleIsDamaged()
	if (not frontForceField.Parent or not backForceField.Parent) and not vehicleDamaged and allowDamage then
		vehicleDamaged = true
		script.IsDamaged.Value = true
		vehicle.VehicleScript.Disabled = true
		vehicleSmoke.Enabled = true
		vehicle.VehicleSeat.MaxSpeed = 0
		vehicle.ExhaustPipe.Smoke.Enabled = false
		-- Break Joints
		vehicle.Wheel_BackLeft:BreakJoints()
		vehicle.Wheel_FrontLeft:BreakJoints()
		vehicle.Wheel_BackRight:BreakJoints()
		vehicle.Wheel_FrontRight:BreakJoints()
		hood:BreakJoints()
	end
end

vehicle.ChildRemoved:connect(checkIfVehicleIsDamaged)
