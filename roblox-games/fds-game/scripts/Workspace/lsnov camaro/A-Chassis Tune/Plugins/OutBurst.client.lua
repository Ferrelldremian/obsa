local Tune = {}
mouse = game.Players.LocalPlayer:GetMouse()
local car = script.Parent.Car.Value
local _Tune = require(car["A-Chassis Tune"])
local rate=0
local prate=rate
for i,v in pairs(script:GetChildren()) do
	v.Parent=car.DriveSeat
end

local Burst1=car.Body.OutBurst.E1
local Burst2=car.Body.OutBurst.E2
local Burst3=car.Body.OutBurst.E3
local Burst4=car.Body.OutBurst.E4

function backfire(key)
	if key == "b" then
		rate = 1000
		car.DriveSeat.Burst:Play()
		_Tune.Horsepower		= 200000
	if prate~=rate then
		Burst1.Afterburn.Rate = rate
		Burst1.L.Range = (3+(math.random(-10,10)/10))*rate/100
		Burst2.Afterburn.Rate = rate
		Burst2.L.Range = (3+(math.random(-10,10)/10))*rate/100
		Burst3.Afterburn.Rate = rate
		Burst3.L.Range = (3+(math.random(-10,10)/10))*rate/100
		Burst4.Afterburn.Rate = rate
		Burst4.L.Range = (3+(math.random(-10,10)/10))*rate/100
	end
	elseif rate>0 then
		rate = math.max(rate-25,0)
	end
	prate=rate
end
function stopbackfire(key)
	if key == "b" then
		rate = 0
		car.DriveSeat.Burst:Stop()
		_Tune.Horsepower		= 4500
	if not prate~=rate then
		Burst1.Afterburn.Rate=0
		Burst1.L.Range = 0
		Burst2.Afterburn.Rate=0
		Burst2.L.Range = 0
		Burst3.Afterburn.Rate=0
		Burst3.L.Range = 0
		Burst4.Afterburn.Rate=0
		Burst4.L.Range = 0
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