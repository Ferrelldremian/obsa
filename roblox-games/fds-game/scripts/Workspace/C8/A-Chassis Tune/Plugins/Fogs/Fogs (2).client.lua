local car = script.Parent.Parent.Car.Value
local GBrake = script.Parent.Parent.Values.Brake
local fog=0

function Fog(statusx)
	for i,v in pairs(car.Body.Fogs:GetChildren()) do
		if v:FindFirstChild("Fogs")~=nil then
			v.Fogs.Enabled=statusx
		end
		if statusx then
			v.Material=Enum.Material.Neon
			v.BrickColor=BrickColor.new("Institutional white")
		else
			v.Material=Enum.Material.SmoothPlastic
			v.BrickColor=BrickColor.new("Mid gray")
		end
	end
end

script.Parent.MouseButton1Click:connect(function()
	if fog==1 then
		fog=0
	else
		fog=fog+1
	end
	if fog==1 then
		script.Parent.Text="F_On"
		Fog(true)
	else
		script.Parent.Text="F_Off"
		Fog(false)
	end
end)