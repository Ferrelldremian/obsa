wait()
local carSeat = script.Parent.CarSeat.Value
local cam = game.Workspace.CurrentCamera

while wait() do
	local speed = carSeat.Velocity.Magnitude
	cam.FieldOfView = ((-100000/((20*speed)+3500))+90)
end