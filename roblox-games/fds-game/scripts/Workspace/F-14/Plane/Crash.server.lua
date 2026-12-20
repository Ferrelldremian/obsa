repeat wait() until script.Parent.Welded.Value
wait(0.1)
local Plane = script.Parent
local AutoCrash = Plane.AutoCrash
local Ejected = Plane.Ejected
local Engine = Plane.MainParts.Engine
local CanCrash = Plane.Customize.CanCrash
local Force = CanCrash.Force
local Crashed = Plane.Crashed
local Parts = {}

function Explode()
	if (not Crashed.Value) then
		Crashed.Value = true
		Plane:BreakJoints()
		local Explosion = Instance.new("Explosion")
		Explosion.Parent = game.Workspace
		Explosion.Position = Engine.Position
		Explosion.BlastRadius = Plane:GetModelSize().magnitude
		Explosion.BlastPressure = 200000
		if Engine:findFirstChild("Thrust") then Engine.Thrust:remove() end
		if Engine:findFirstChild("Direction") then Engine.Direction:remove() end
		delay(5,function() Plane:Destroy() end)
	end
end

function GetPlaneParts(Model)
	for _,v in pairs(Model:GetChildren()) do
		if (v:IsA("BasePart")) then
			table.insert(Parts,v)
		end
		GetPlaneParts(v)
	end
end

function onAutoCrash()
	if AutoCrash.Value then
		Explode()
	end
end

function DetectExplosions(Object)
	if Object.ClassName == "Explosion" then
		if Object.BlastPressure > 0 then
			local Dist = (Object.Position - Engine.Position).magnitude
			if Dist <= (Object.BlastRadius + 2) then
				if (not Crashed.Value) then
					Explode()
				end
			end
		end
	end
end

function IsObstacle(Obj)
	if (not Obj:IsDescendantOf(Plane)) then
		if Obj.CanCollide and Obj.Transparency ~= 1 then
			local PlaneTag = Obj:findFirstChild("PlaneTag")
			if (PlaneTag and PlaneTag.Value ~= Plane) or (not PlaneTag) then
				return true
			end
		end
	end
	return false
end

GetPlaneParts(Plane)
for _,v in pairs(Parts) do
	v.Touched:connect(function(Object)
		if (not Ejected.Value) then
			if CanCrash.Value and (not Crashed.Value) then
				if IsObstacle(Object) then
					if (v.Velocity.magnitude >= Force.Value) then
						local Player = game.Players:GetPlayerFromCharacter(Plane.Parent)
						if Player then
							local PlaneTool = Player.Backpack:findFirstChild("Plane")
							if PlaneTool then
								PlaneTool.Deselect0.Value = true
							end
						end
						wait(0.01)
						Explode()
					end
				end
			end
		elseif Ejected.Value then
			if (not Crashed.Value) then
				if IsObstacle(Object) then
					if Object.Parent.Name ~= "EjectorSeat" then
						if (not game.Players:GetPlayerFromCharacter(Object.Parent)) then
							Explode()
						end
					end
				end
			end
		end
	end)
end

game.Workspace.DescendantAdded:connect(DetectExplosions)
AutoCrash.Changed:connect(onAutoCrash)