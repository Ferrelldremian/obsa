seat = script.Parent.Seat.Value--the car's vehicle seat. Currently can be any part

function siren()
	if script.Parent.siren.Value == 0 then
		seat.Parent.Sound.Siren:Stop()
	elseif script.Parent.siren.Value == 1 then
		seat.Parent.Sound.Siren:Play()
	end
end

script.Parent.siren.Changed:connect(siren)