local car = script.Parent.Car.Value
script.Parent.Values.SteerC.Changed:connect(function()
	local ex = 1
	if script.Parent.Values.SteerC.Value<0 then ex=-1 end
	car.Misc.Wheel.A.W.DesiredAngle = script.Parent.Values.SteerC.Value^2*math.rad(270)*ex
end)