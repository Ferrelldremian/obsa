wait()
local car = script.Parent.Parent.Car.Value
local _Tune = require(car["A-Chassis Tune"])	
local ac = game.Players.LocalPlayer.PlayerGui:FindFirstChild("A-Chassis Interface")
local rpm = ac.Values.RPM
local b = script.Parent
local Backfire = script.Parent.Parent:WaitForChild("Backfire [FE+]")

b.MouseButton1Click:connect(function()
	if b.Text == "Backfire: Off" then
		_Tune.Redline = 7000
		Backfire.Disabled = false
		b.Text = "Backfire: 7000"
	elseif b.Text == "Backfire: 7000" then
		b.Text = "Backfire: 9500"
		_Tune.Redline = 9500
	elseif b.Text == "Backfire: 9500" then
		_Tune.Redline = 10000
		b.Text = "Backfire: Off"
		Backfire.Disabled = true
	end
end)
