local car = script.Parent.Parent.Car.Value
local _Tune = require(car["A-Chassis Tune"])
local FE = workspace.FilteringEnabled
local handler = car:WaitForChild("ActiveAero_FE")

local c = .33

local Mode=0
local SpoilerPerc
local BrakePerc
local pSPerc=SpoilerPerc
local pBPerc=BrakePerc
local SPup=false
local dySpeed = 200

c = c*_Tune.WeightScaling

car.DriveSeat.ChildRemoved:connect(function(child)
	for i,v in pairs(car.Misc.Downforce:GetChildren()) do
		v.Force = Vector3.new()
	end
end)

function Downforce()
	local sp = script.Parent.Parent.Values.Velocity.Value.Magnitude
	local BrakePerc = script.Parent.Parent.Values.Brake.Value
	if sp>=200 then
		dySpeed = 150
	elseif sp<=150 then
		dySpeed = 200
	end
	
	if sp>120 then
		SPup=true
	elseif sp<60 then
		SPup=false
	end
	
	if (SPup and Mode~=2) or Mode == 1 then
		if sp>200 and Mode == 0 and BrakePerc <= .3 then
			SpoilerPerc=.7
		else
			SpoilerPerc=1
		end
	else
		SpoilerPerc=0
	end
	BrakePerc = math.ceil(BrakePerc)*SpoilerPerc
	
	if SpoilerPerc~=pSPerc or BrakePerc~=pBPerc then
		if FE then
			car.Misc.Spoiler.A1.W.DesiredAngle=-math.pi*SpoilerPerc/2
			car.Misc.Spoiler.A2.W.DesiredAngle=math.pi*SpoilerPerc
			car.Misc.Spoiler.A3.W.DesiredAngle=-math.pi*SpoilerPerc/2
			car.Misc.Spoiler.A3.P.DesiredAngle=-math.pi*SpoilerPerc/2
			car.Misc.Spoiler.A4.W.DesiredAngle=-math.rad(25)*BrakePerc
			car.Misc.Spoiler.B1.W.DesiredAngle=math.rad(25)*BrakePerc
		else
			handler:FireServer("UpdateAA",SpoilerPerc,BrakePerc)
		end
		pSPerc=SpoilerPerc
		pBPerc=BrakePerc
	end
end

script.Parent.MouseButton1Click:connect(function()
	if Mode==2 then
		Mode=0
	else
		Mode=Mode+1
	end
	if Mode==0 then
		script.Parent.Text="Aero: Dynamic"
	elseif Mode==1 then
		script.Parent.Text="Aero: Always On"
	elseif Mode==2 then
		script.Parent.Text="Aero: Off"
	end
end)

script.Parent.Parent.Values.Velocity.Changed:connect(function()
	Downforce()
	local sp = script.Parent.Parent.Values.Velocity.Value.Magnitude
	local sPerc = car.Misc.Spoiler.A1.W.CurrentAngle/-math.pi
	local bPerc = car.Misc.Spoiler.B1.W.CurrentAngle/math.rad(25)
	car.Misc.Downforce.Body.Force = Vector3.new(0, c*-sp^2, c*-sp^2*2)
	car.Misc.Downforce.Splitter.Force = Vector3.new(0, c*-sp^2, 0)
	car.Misc.Downforce.Diffuser.Force = Vector3.new(0, c*-sp^2, 0)
	car.Misc.Downforce.Spoiler.Force = Vector3.new(0, c*-sp^2*sPerc^2, -c*sp^2*(1.3+bPerc*2.7)*sPerc^2)
end)
