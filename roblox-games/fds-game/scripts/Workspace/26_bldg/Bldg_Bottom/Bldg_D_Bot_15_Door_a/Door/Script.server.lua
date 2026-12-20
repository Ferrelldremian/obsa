local doorModel = script.Parent
local door = doorModel.door
local proximityPrompt = door.ProximityPrompt
local pivot = doorModel.pivot
local hinge = pivot.HingeConstraint

local open = false

proximityPrompt.Triggered:Connect(function()
	open = not open
	
	local targetAngle = open and -90 or 0
	
	hinge.TargetAngle = targetAngle
	
end)