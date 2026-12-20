--rbxsig%aWeWjDcnUWuEawKZnKj8IE+W+M1mugHn+gRySxa8TL6GaW8r6fthIlHeynURCjXVsNwUUswqpF67I2imu2HGrUMKdCy6QCxZtPdFNbWctd7DvFC9yANl2KMWcVZhDmbB5Gom+1kFiVjgT5rMogPmHR6tL0QGPfjPHgQkxhvpXsg=%
--rbxassetid%1014653%
local Tool = script.Parent;

enabled = true
function onButton1Down(mouse)
	if not enabled then
		return
	end

	enabled = false
	mouse.Icon = "rbxasset://textures\\GunWaitCursor.png"

	wait(1)
	mouse.Icon = "rbxasset://textures\\GunCursor.png"
	enabled = true

end

function onEquippedLocal(mouse)

	if mouse == nil then
		print("Mouse not found")
		return 
	end

	mouse.Icon = "rbxasset://textures\\GunCursor.png"
	mouse.Button1Down:connect(function() onButton1Down(mouse) end)
end


Tool.Equipped:connect(onEquippedLocal)
