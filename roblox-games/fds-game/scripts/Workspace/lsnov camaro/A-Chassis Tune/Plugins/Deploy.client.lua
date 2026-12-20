local FE = workspace.FilteringEnabled
local car = script.Parent.Car.Value
local handler = car:WaitForChild("Deployer_FE")
local _Tune = require(car["A-Chassis Tune"])
local UserInputService = game:GetService("UserInputService")


game:GetService("UserInputService").InputBegan:connect(function(inputObject, gameProcessedEvent)
    if inputObject.KeyCode == Enum.KeyCode.LeftBracket then
	if FE then
		handler:FireServer("Deploy1")
	else
		car.Body.chutes.Val.Value = 1
		
		
	end
       
    end 
end)

game:GetService("UserInputService").InputBegan:connect(function(inputObject, gameProcessedEvent)
    if inputObject.KeyCode == Enum.KeyCode.RightBracket then
	if FE then
		handler:FireServer("Deploy2")
	else
		car.Body.chutes.Val.Value = 0
		
		
	end
       
    end 
end)