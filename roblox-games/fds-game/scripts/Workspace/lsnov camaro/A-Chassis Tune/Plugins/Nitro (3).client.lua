local Tune = {}
mouse = game.Players.LocalPlayer:GetMouse()
local car = script.Parent.Car.Value
local _Tune = require(car["A-Chassis Tune"])
local rate=0
local prate=rate
for i,v in pairs(script:GetChildren()) do
	v.Parent=car.DriveSeat
end

local Nitro1=car.Body.NitroFlame.E1
local Nitro2=car.Body.NitroFlame.E2
local Nitro3=car.Body.NitroFlame.E3
local Nitro4=car.Body.NitroFlame.E4

function backfire(key)
	if key == "f" then
		rate = 450
		car.DriveSeat.Injection:Play()
		_Tune.Horsepower		= 3474328323823823892389
	if prate~=rate then
		Nitro1.Afterburn.Rate = rate
		Nitro1.L.Range = (3+(math.random(-10,10)/10))*rate/100
		Nitro2.Afterburn.Rate = rate
		Nitro2.L.Range = (3+(math.random(-10,10)/10))*rate/100
		Nitro3.Afterburn.Rate = rate
		Nitro3.L.Range = (3+(math.random(-10,10)/10))*rate/100
		Nitro4.Afterburn.Rate = rate
		Nitro4.L.Range = (3+(math.random(-10,10)/10))*rate/100
	end
	elseif rate>0 then
		rate = math.max(rate-25,0)
	end
	prate=rate
end
function stopbackfire(key)
	if key == "f" then
		rate = 0
		car.DriveSeat.Injection:Stop()
		_Tune.Horsepower		= 5000
	if not prate~=rate then
		Nitro1.Afterburn.Rate=0
		Nitro1.L.Range = 0
		Nitro2.Afterburn.Rate=0
		Nitro2.L.Range = 0
		Nitro3.Afterburn.Rate=0
		Nitro3.L.Range = 0
		Nitro4.Afterburn.Rate=0
		Nitro4.L.Range = 0
	end
	elseif rate>0 then
		rate = math.max(rate-25,0)
	end
	prate=rate
end

repeat wait()until game.Players.LocalPlayer
mouse.KeyDown:connect(backfire)

mouse.KeyUp:connect(stopbackfire)
return Tune