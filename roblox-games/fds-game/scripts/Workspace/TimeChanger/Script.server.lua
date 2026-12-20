local part = script.Parent

local function onTouch(otherPart)
	local character = otherPart.Parent
	local player = game.Players:GetPlayerFromCharacter(character)

	if player then
		-- Change the time of day
		game.Lighting.ClockTime = 20 -- Change to any hour (0 to 24)
		print("Time changed to 20:00 (8 PM)")
	end
end

part.Touched:Connect(onTouch)
