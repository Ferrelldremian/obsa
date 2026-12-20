local car = script.Parent.Parent
local F = {}

F.UpdateAA = function(SpoilerPerc,BrakePerc)
	car.Misc.Spoiler.A1.W.DesiredAngle=-math.pi*SpoilerPerc/2
	car.Misc.Spoiler.A2.W.DesiredAngle=math.pi*SpoilerPerc
	car.Misc.Spoiler.A3.W.DesiredAngle=-math.pi*SpoilerPerc/2
	car.Misc.Spoiler.A3.P.DesiredAngle=-math.pi*SpoilerPerc/2
	car.Misc.Spoiler.A4.W.DesiredAngle=-math.rad(25)*BrakePerc
	car.Misc.Spoiler.B1.W.DesiredAngle=math.rad(25)*BrakePerc
end


script.Parent.OnServerEvent:connect(function(pl,Fnc,...)
	F[Fnc](...)
end)