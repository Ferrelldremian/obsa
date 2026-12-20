--[[                                              _______     
		___      _______                _        [________)   
	   / _ |____/ ___/ /  ___ ____ ___ (_)__  __   /  /         
	  / __ /___/ /__/ _ \/ _ `(_-<(_-</ (_-< /__/ /  /
	 /_/ |_|   \___/_//_/\_,_/___/___/_/___/     /__/ 
                       TougeZila @ HomeDepot
]]
local RllyLag = false
local FE = workspace.FilteringEnabled
local car = script.Parent.Car.Value
local handler = car:WaitForChild("AC6_FE_Sounds")
local _Tune = require(car["A-Chassis Tune"])
----TUNING OPTIONS--YOU REALLY DON'T NEED TO PLAY HERE BUT ITS OKAY--
local Reducer = 0.5 ---- How much Lag you gain from a single turbo lag 
local Missfireboost = 0.6 ----- How much lag when it misfires 
local DefaultTurboLag = _Tune.BoostLag ---- you already wrote that in the main tune
local Missfireboostwait = 10 ----- how long you wait before each misfireboost
----------------------------------------------------------------
while wait() do 
if script.Parent.Values.Boost.Value > _Tune.TurboPSI - 3 and script.Parent.Values.RPM.Value > _Tune.PeakRPM - 2000 then 
 Lag = math.random(1,40)
end
if script.Parent.Values.Boost.Value > _Tune.TurboPSI - 3 and script.Parent.Values.RPM.Value > _Tune.PeakRPM - 2000 then 
 Lag2 = math.random(1,40)
if Lag == Lag2 and _Tune.MisFire == false  then 
Tlag = true 
script.Parent.Values.TLA.Value = DefaultTurboLag + Reducer 
wait (1)
Tlag = false
script.Parent.Values.TLA.Value = DefaultTurboLag
elseif Lag == Lag2 and _Tune.MisFire == true and RllyLag == true  then 
Tlag = true 
script.Parent.Values.TLA.Value = DefaultTurboLag + Reducer 
car.Body.Exhaust.E1.Afterburn.Rate = 100
car.Body.Exhaust.E1.Afterburn.Size = NumberSequence.new(2)
car.Body.Exhaust.E1.L.Range = 9
wait (0.5)
Tlag = false
script.Parent.Values.TLA.Value = DefaultTurboLag - Reducer 
wait (0.5)
script.Parent.Values.TLA.Value = Missfireboost
wait (1)
script.Parent.Values.TLA.Value = DefaultTurboLag
car.Body.Exhaust.E1.Afterburn.Rate = 0
car.Body.Exhaust.E1.Afterburn.Size = NumberSequence.new(0.5)
car.Body.Exhaust.E1.L.Range = 0 
wait (1)
RllyLag = false 
wait (Missfireboostwait)
RllyLag = true 
end
end
end
