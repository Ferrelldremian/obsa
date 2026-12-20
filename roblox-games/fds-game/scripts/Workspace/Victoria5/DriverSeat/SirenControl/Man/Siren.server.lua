veh = game.Workspace:FindFirstChild(script.Parent.Parent.CarName.Value, true)
airhorn = veh.middle.Manual
function Click(mouse)
airhorn:Play()
end
function Unclick(mouse)
airhorn:Stop()
end
script.Parent.MouseButton1Down:connect(Click)
script.Parent.MouseButton1Up:connect(Unclick)