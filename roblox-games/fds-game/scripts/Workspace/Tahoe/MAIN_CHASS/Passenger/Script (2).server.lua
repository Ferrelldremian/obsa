--MADE BY SPACEK531
wait(0.1)
Check = {"Spacek531","RobloxRacingCorp","Player1"}
GroupID = 193585
seat = script.Parent
cur = nil
script.Parent.ChildAdded:connect(function(it)--when a guy sits give him the gui and un-disable the LocalScript
	if it:IsA("Weld") then
		done = false
		cur = it.Part1.Parent
		local Player = game.Players:GetPlayerFromCharacter(cur)
		
		for _,i in pairs (Check) do
			if done == false and i == Player.Name or Player:IsInGroup(GroupID) and done == false then
				done = true
			end
		end
		
		if done == false then
			cur.Humanoid.Sit = false
			cur = nil
			Player = nil
			script.Parent.Parent.Parent = workspace
		end
	elseif it:IsA("IntValue") then
		print("Bye Bye user!")
		cur = nil
		Player = nil
		script.Parent.Parent.Parent = workspace
	end
end)
