veh = script.Parent
while true do
wait(0)
if script.Parent.on.Value == true then
	
	veh.One.Transparency = 0
	veh.Two.Transparency = 1
	wait(0.3)
	
	veh.One.Transparency = 1
	veh.Two.Transparency = 0
	wait(0.3)
	
else
	veh.One.Transparency = 0
	veh.Two.Transparency = 0
end
end