--AC6 0-60 Timer by SW_TK

local RunService = game:GetService("RunService")

local Car = script.Parent.Parent.Car.Value
local Velocity = script.Parent.Parent.Values.Velocity
local ReadyReset = script.Parent.ReadyReset
local Timer = script.Parent.Timer
local BotColor = script.Parent.Bot

script.Parent.Active = true
script.Parent.Draggable = true

local TReady = false
local Started = false
local StartTime = nil

local function updateTimer()
	Timer.Text = math.floor((os.clock() - StartTime) * 1000) / 1000
	if (10/12) * (60/88) * Velocity.Value.Magnitude >= 60 then
		RunService:UnbindFromRenderStep("60Timer")
		ReadyReset.Text = "RESET"
		BotColor.ImageColor3 = Color3.fromRGB(100,100,0)
	end
end

Velocity.Changed:Connect(function(value)
	if Started == false and TReady == true and value.Magnitude * (10/12) * (60/88) > 1 then
		Started = true
		StartTime = os.clock()
		RunService:BindToRenderStep("60Timer",100,updateTimer)
	end
end)

ReadyReset.MouseButton1Click:Connect(function()
	if TReady == true then
		RunService:UnbindFromRenderStep("60Timer")
		ReadyReset.Text = "READY"
		BotColor.ImageColor3 = Color3.fromRGB(0,100,0)
		Started = false
		Timer.Text = "0.000"
		TReady = not TReady
	elseif TReady == false and (10/12) * (60/88) * Velocity.Value.Magnitude < 1 then
		ReadyReset.Text = "CANCEL"
		BotColor.ImageColor3 = Color3.fromRGB(100,0,0)
		TReady = not TReady
	elseif TReady == false and (10/12) * (60/88) * Velocity.Value.Magnitude >= 1 then
		ReadyReset.Text = "SLOW DOWN"
		BotColor.ImageColor3 = Color3.fromRGB(150,50,0)
		
		spawn(function()
			repeat wait() until (10/12) * (60/88) * Velocity.Value.Magnitude < 1
			ReadyReset.Text = "READY"
			BotColor.ImageColor3 = Color3.fromRGB(0,100,0)
		end)
	end
end)

ReadyReset.MouseButton1Click:Connect(function()
	RunService:UnbindFromRenderStep("60Timer")
	Started = false
	Timer.Text = "0.000"
end)

Car.DriveSeat.ChildRemoved:Connect(function()
	RunService:UnbindFromRenderStep("60Timer")
end)