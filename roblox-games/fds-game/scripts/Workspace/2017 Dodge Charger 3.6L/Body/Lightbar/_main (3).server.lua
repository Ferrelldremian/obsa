veh = script.Parent
while true do
wait(0)
if script.Parent.on.Value == true then
	
	veh.Bone.Transparency = 0
	veh.BTwo.Transparency = 1
	wait(0.3)
	
	veh.Bone.Transparency = 1
	veh.BTwo.Transparency = 0
	wait(0.3)
	
else
	veh.Bone.Transparency = 1
	veh.BTwo.Transparency = 1
end
end