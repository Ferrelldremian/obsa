--HP READER BY RIKONE2
--Place this script into the Plugins folder of a-chassis, and the actual reader brick into the body

local car = script.Parent.Car.Value
local MaxHP = 0

while wait() do
	if math.floor(script.Parent.Values.Horsepower.Value) > MaxHP then
		MaxHP = math.floor(script.Parent.Values.Horsepower.Value)
	end
	car.Body.HPreader.GUI.Read.Text ="HP: ".. math.floor(script.Parent.Values.Horsepower.Value)
	car.Body.HPreader.GUI.MAXRead.Text = "MaxHP: " .. MaxHP
end