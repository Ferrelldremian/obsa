veh = script.Parent
while true do
wait(0)
if script.Parent.on.Value == true then
	
	veh.Back1.Lighto.Enabled = true
	veh.Back2.Lighto.Enabled = false
	veh.Back3.Lighto.Enabled = true
	veh.Back4.Lighto.Enabled = false
	wait(0.001)
	
	veh.Back1.Lighto.Enabled = false
	veh.Back2.Lighto.Enabled = false
	veh.Back3.Lighto.Enabled = false
	veh.Back4.Lighto.Enabled = false
	wait(0.001)
	
	veh.Back1.Lighto.Enabled = true
	veh.Back2.Lighto.Enabled = false
	veh.Back3.Lighto.Enabled = true
	veh.Back4.Lighto.Enabled = false
	wait(0.001)
	
	veh.Back1.Lighto.Enabled = false
	veh.Back2.Lighto.Enabled = false
	veh.Back3.Lighto.Enabled = false
	veh.Back4.Lighto.Enabled = false
	wait(0.001)
	
	veh.Back1.Lighto.Enabled = false
	veh.Back2.Lighto.Enabled = true
	veh.Back3.Lighto.Enabled = false
	veh.Back4.Lighto.Enabled = true
	wait(0.001)
	
	veh.Back1.Lighto.Enabled = false
	veh.Back2.Lighto.Enabled = false
	veh.Back3.Lighto.Enabled = false
	veh.Back4.Lighto.Enabled = false
	wait(0.001)
	
	veh.Back1.Lighto.Enabled = false
	veh.Back2.Lighto.Enabled = true
	veh.Back3.Lighto.Enabled = false
	veh.Back4.Lighto.Enabled = true
	wait(0.001)
	
	veh.Back1.Lighto.Enabled = false
	veh.Back2.Lighto.Enabled = false
	veh.Back3.Lighto.Enabled = false
	veh.Back4.Lighto.Enabled = false
	wait(0.001)
	
else
	veh.Back1.Lighto.Enabled = false
	veh.Back2.Lighto.Enabled = false
	veh.Back3.Lighto.Enabled = false
	veh.Back4.Lighto.Enabled = false
end
end