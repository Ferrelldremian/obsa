local Plane = script.Parent
local Engine = Plane.MainParts.Engine
local Welded = Plane.Welded
local Parts = {}
function GetParts(Model)
	for i,v in pairs(Model:GetChildren()) do
		if ((v:IsA("BasePart")) and v ~= Engine) then
			table.insert(Parts,v)
		end
		GetParts(v)
	end
end
function WeldParts()
	GetParts(Plane)
	for i,v in pairs(Parts) do
		local Weld = Instance.new("Weld")
		Weld.Name = "MainWeld"
		Weld.Part0 = Engine
		Weld.Part1 = v
		Weld.C0 = Engine.CFrame:inverse()
		Weld.C1 = v.CFrame:inverse()
		Weld.Parent = v
	end
	wait(1)
	Engine.Anchored = false
	for i,v in pairs(Parts) do
		v.Anchored = false
	end
	Welded.Value = true
end
WeldParts()