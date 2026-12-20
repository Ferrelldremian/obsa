Powder = script.Parent

function onTouched(part)
if part.Name == "Paintball" then
	local exp = Instance.new("Explosion")
	exp.Parent = game.Workspace
	exp.Position = Powder.Position
	exp.BlastRadius = Powder.Size.x * 8
	exp.BlastPressure = Powder.Size.x * 10000
end
end


Powder.Touched:connect(onTouched)