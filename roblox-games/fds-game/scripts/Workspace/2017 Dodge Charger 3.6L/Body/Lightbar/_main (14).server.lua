veh = script.Parent
while true do
wait(0)
if script.Parent.on.Value == true then
	
	veh.S1.Lighto.Enabled = true
	veh.S2.Lighto.Enabled = false
	veh.S3.Lighto.Enabled = true
	veh.S4.Lighto.Enabled = false
	wait(0.001)
	
	veh.S1.Lighto.Enabled = false
	veh.S2.Lighto.Enabled = false
	veh.S3.Lighto.Enabled = false
	veh.S4.Lighto.Enabled = false
	wait(0.001)
	
	veh.S1.Lighto.Enabled = true
	veh.S2.Lighto.Enabled = false
	veh.S3.Lighto.Enabled = true
	veh.S4.Lighto.Enabled = false
	wait(0.001)
	
	veh.S1.Lighto.Enabled = false
	veh.S2.Lighto.Enabled = false
	veh.S3.Lighto.Enabled = false
	veh.S4.Lighto.Enabled = false
	wait(0.001)
	
	veh.S1.Lighto.Enabled = false
	veh.S2.Lighto.Enabled = true
	veh.S3.Lighto.Enabled = false
	veh.S4.Lighto.Enabled = true
	wait(0.001)
	
	veh.S1.Lighto.Enabled = false
	veh.S2.Lighto.Enabled = false
	veh.S3.Lighto.Enabled = false
	veh.S4.Lighto.Enabled = false
	wait(0.001)
	
	veh.S1.Lighto.Enabled = false
	veh.S2.Lighto.Enabled = true
	veh.S3.Lighto.Enabled = false
	veh.S4.Lighto.Enabled = true
	wait(0.001)
	
	veh.S1.Lighto.Enabled = false
	veh.S2.Lighto.Enabled = false
	veh.S3.Lighto.Enabled = false
	veh.S4.Lighto.Enabled = false
	wait(0.001)
	
else
	veh.S1.Lighto.Enabled = false
	veh.S2.Lighto.Enabled = false
	veh.S3.Lighto.Enabled = false
	veh.S4.Lighto.Enabled = false
end
end