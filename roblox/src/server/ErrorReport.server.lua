-- Vaultbreakers: collects script errors on the server and shows them to players, so bugs can be reported with a screenshot.
-- Kept in its own script so it still works if the main game script fails.
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ScriptContext = game:GetService("ScriptContext")
local Players = game:GetService("Players")

local ev = Instance.new("RemoteEvent")
ev.Name = "VB_Errors"
ev.Parent = ReplicatedStorage

local recent, seen = {}, {}
ScriptContext.Error:Connect(function(message, trace, scr)
	local where = tostring(trace):match("[^\n]+") or ""
	local line = "[server] " .. tostring(message):sub(1, 200) .. "  @ " .. where:sub(1, 120)
	if seen[line] then
		return
	end
	seen[line] = true
	table.insert(recent, line)
	if #recent > 12 then
		table.remove(recent, 1)
	end
	ev:FireAllClients(line)
end)
Players.PlayerAdded:Connect(function(plr)
	task.wait(5)
	for _, line in ipairs(recent) do
		ev:FireClient(plr, line)
	end
end)
