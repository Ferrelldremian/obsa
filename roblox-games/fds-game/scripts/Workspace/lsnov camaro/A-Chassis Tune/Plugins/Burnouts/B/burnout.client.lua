local car = script.Parent.Parent.Parent.Car.Value
local mouse = game.Players.LocalPlayer:GetMouse()
local tire = car.Wheels
local boolean = false
---
function Burnout(on)
	if not boolean then
		boolean = not boolean
		for i, v in pairs(tire:GetChildren()) do
			v.CustomPhysicalProperties = PhysicalProperties.new(.1, .1, 1, 1, .75)
			print(v.Name.." Density: .5")
			script.Parent.Text = "Burnout: On"
			script.Parent.BackgroundColor3 = Color3.fromRGB(0,255,0)
		end
	else
		boolean = not boolean
		for i,v in pairs(tire:GetChildren()) do
			v.CustomPhysicalProperties = PhysicalProperties.new(.1, 2, .5, 10, 1)
			print(v.Name.." Density: 6")
			script.Parent.Text = "Burnout: Off"
			script.Parent.BackgroundColor3 = Color3.fromRGB(255,0,0)
		end
	end
end

script.Parent.MouseButton1Click:connect(function()
	Burnout()
end)