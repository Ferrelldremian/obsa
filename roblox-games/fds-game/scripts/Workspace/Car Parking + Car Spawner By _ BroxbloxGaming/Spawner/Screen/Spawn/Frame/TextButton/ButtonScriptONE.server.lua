script.Parent.MouseButton1Click:connect(function(GetCar)
	Mod = game.ServerStorage.CarBlack     --Change test to whatever you have named the item you want to spawn
		clone = Mod:clone()
		clone.Parent = workspace
		clone:MakeJoints()
end)