-- Remade by Truenus(1)
wait(0.05)
local car = script.Parent.Parent.Car.Value
local GBrake = script.Parent.Parent.Values.Brake
function LightOn()
	for i,v in pairs(car.Body.Lights:GetChildren()) do
		if v.Name=="Light" then
			v.Material=Enum.Material.Neon
			v.BrickColor = BrickColor.new("Institutional white")
			v.Light.Enabled = true
			for i,v in pairs(car.Body.Lights:GetChildren()) do
				if v.Name=="R" then
					v.Material=Enum.Material.Neon
					v.BrickColor = BrickColor.new("Really red")
					v.Light.Enabled = true
					v.Transparency =0
				end
			end
		end
	end
end

function LightOff()
	for i,v in pairs(car.Body.Lights:GetChildren()) do
		if v.Name=="Light" then
			v.Material=Enum.Material.SmoothPlastic
			v.BrickColor = BrickColor.new("Really black")
			v.Light.Enabled = false

			for i,v in pairs(car.Body.Lights:GetChildren()) do
				if v.Name=="R" then
					v.Material=Enum.Material.SmoothPlastic
					v.BrickColor = BrickColor.new("Really black")
					v.Light.Enabled = false
					v.Transparency =0
				end
			end
		end
	end
end

script.Parent.MouseButton1Click:connect(function()
	if script.Parent.Text=="Lights: Auto" then
		LightOn()
		script.Parent.Text = "Lights: On"
	elseif script.Parent.Text == "Lights: On" then
		LightOff()
		script.Parent.Text = "Lights: Off"
	elseif script.Parent.Text == "Lights: Off" then
		LightOn ()
		script.Parent.Text = "Lights: On"
	end
end)
script.Parent.Parent.Values.Brake.Changed:connect(function()
	for i,v in pairs(car.Body.Lights:GetChildren()) do

		if v.Name=="RR" then
			if GBrake.Value>0 then
				v.Material=Enum.Material.Neon
				v.BrickColor = BrickColor.new("Really red")
				if v.Light.Enabled then
					v.Transparency=0
				else
					v.Transparency=0
				end
			else
				v.Transparency=0
				if v.Light.Enabled then
					v.Material=Enum.Material.Neon
					v.BrickColor = BrickColor.new("Really red")
				else
					v.Material=Enum.Material.SmoothPlastic
					v.BrickColor = BrickColor.new("Mid gray")
				end
			end
		end
	end
end)
