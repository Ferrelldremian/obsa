--Aerodynamics script by RikOne2--
--				1.1				--
--Fixed NaN angle issue (car spazzing)--
--Script is now FE+
--For drag value, multiply actual drag by 271.875‬
local Drag2 = 450  --Drag (The higher is the value, less the drag is | Standard is 30-40, depends from how aereodynamic your car is)
local Vol = 200 -- Wind sound volume (The higher is the value, less the volume is)

local car = script.Parent.Car.Value
local sound = car.Body.Drag.Wind
local handler = car.Aerodynamics
sound:Play()
handler:FireServer("SoundPlay")

while wait() do
	if script.Parent.Values.Throttle.Value >= 0.2 then
		car.Body.Drag2.T.Force = Vector3.new(0,0,(30*(car.DriveSeat.Velocity.magnitude)^(1/2))+100)
	
		handler:FireServer("SoundUpdate",sound.Volume)
	else
		car.Body.Drag2.T.Force = Vector3.new(0,0,0)
	end
end