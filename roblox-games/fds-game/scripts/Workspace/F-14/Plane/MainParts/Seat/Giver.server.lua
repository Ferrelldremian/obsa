local Seat = script.Parent
local PlaneTool = Seat.Plane
local PlaneMain = Seat.Parent.Parent
local Customize = PlaneMain.Customize
local Crashed = PlaneMain.Crashed
local Origin = PlaneMain.Origin
local Player = nil

function CheckPlayer(Player)
	if Customize.GroupSpecific.Value then
		if (not Player:IsInGroup(Customize.GroupSpecific.GroupID.Value)) then
			return false
		end
	end
	return true
end

function CreateWarning(Player)
	local RbxGui = assert(LoadLibrary("RbxGui"))
	local Screen = Instance.new("ScreenGui")
	Screen.Name = "NotInGroupGui"
	local Gui = RbxGui.CreateStyledMessageDialog(
		"You are not in this plane's group!",
		Player.Name..", you are not a part of the group that this plane is in! Please exit the plane!",
		"Confirm",
		{
			{
				Text = "OK";
				Function = function()
					if Screen.Parent then
						local MessageDialog = Screen:findFirstChild("MessageDialog")
						if MessageDialog then
							MessageDialog:TweenPosition(UDim2.new(0.25,0,0,-165),"In","Back",0.7,true)
						end
						wait(0.7)
						Screen:Destroy()
					end
				end
			}
		}
	)
	Gui.Parent = Screen
	Screen.Parent = Player.PlayerGui
	return Screen
end

function GivePlaneTool(Child)
		if Child.Name == "SeatWeld" then
		Player = game.Players:GetPlayerFromCharacter(Child.Part1.Parent)
		if Player then
			local Check = CheckPlayer(Player)
			if Check then
				PlaneMain.Parent = Player.Character
				Plane = PlaneTool:clone()
				Plane.Parent = Player.Backpack
				Plane.Main.Disabled = false
			else
				if Customize.GroupSpecific.KillOnEnter.Value then
					wait(0.1)
					if Player.Character then
						Player.Character.Humanoid.Health = 0
					end
				else
					local Gui = CreateWarning(Player)
					delay(7,function()
						if Gui.Parent then
							local MessageDialog = Gui:findFirstChild("MessageDialog")
							if MessageDialog then
								MessageDialog:TweenPosition(UDim2.new(0.25,0,0,-165),"In","Back",0.7,true)
							end
							wait(0.7)
							Gui:Destroy()
						end
					end)
				end
			end
		end
	end
end

function RemovePlaneTool(Child)
	if Child.Name == "SeatWeld" then
		if Player and Player.PlayerGui:findFirstChild("NotInGroupGui") then
			Player.PlayerGui["NotInGroupGui"]:Destroy()
		end
		if Plane then
			Plane.Deselect0.Value = Plane.ToolSelect.Value
			wait(0.01)
			Plane:remove()
			if Player.Character.Humanoid.Health <= 0 then
				PlaneMain:BreakJoints()
				Crashed.Value = true
				delay(5,function() PlaneMain:Destroy() end)
			elseif Player.Character.Humanoid.Health > 0 then
				PlaneMain.Parent = Origin.Value
			end
		end
	end
end
Seat.ChildAdded:connect(GivePlaneTool)
Seat.ChildRemoved:connect(RemovePlaneTool)