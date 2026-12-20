script.Parent.ChildAdded:connect(function(child)
	local p = game.Players:GetPlayerFromCharacter(child.Part1.Parent)
	if child.Name=="SeatWeld" and child:IsA("Weld") and p~=nil then
		child.C0=CFrame.new(0,-.5,0)*CFrame.fromEulerAnglesXYZ(-(math.pi/2),0,0)*CFrame.Angles(math.rad(13),0,0)
	end
end)

