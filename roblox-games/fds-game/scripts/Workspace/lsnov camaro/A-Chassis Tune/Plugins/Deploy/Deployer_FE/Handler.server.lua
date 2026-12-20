local car = script.Parent.Parent
local F = {}

F.Deploy1 = function()
	car.Body.chutes.Val.Value = 1
end

	

F.Deploy2 = function()
	car.Body.chutes.Val.Value = 0
end

	
	
script.Parent.OnServerEvent:connect(function(pl,Fnc,...)
	F[Fnc](...)
end)

car.DriveSeat.ChildRemoved:connect(function(child)
	if child.Name=="SeatWeld" then
		car.Body.chutes.Val.Value = 0
	end
	
end)

