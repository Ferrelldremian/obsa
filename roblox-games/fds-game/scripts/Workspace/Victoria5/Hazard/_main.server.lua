grp1 = script.Parent.lights:GetChildren()
while true do
wait(0)
if script.Parent.on.Value == true then
	for i = 1,#grp1 do
	grp1[i].Lighto.Enabled = true
	grp1[i].Point.Enabled = true
	end
	
	wait (0.5)
	
	for i = 1,#grp1 do
	grp1[i].Lighto.Enabled = false
	grp1[i].Point.Enabled = false
	end
	
	wait (0.5)
else
	for i = 1,#grp1 do
	grp1[i].Lighto.Enabled = false
	grp1[i].Point.Enabled = false
	end

end
end