--Credit to original Script maker--  --Edits done by fredcrowlcers AKA ON3 MADDOG--

local car = script.Parent.Parent.Car.Value
local GBrake = script.Parent.Parent.Values.Brake
local GGear = script.Parent.Parent.Values.Gear
local light=0


function Light(on)
	for i,v in pairs(car.Body.Lights:GetChildren()) do
		if v:FindFirstChild("Light")~=nil then
			v.Light.Enabled=on
		end
		if on and v.BrickColor~=BrickColor.new("White") then
			v.Material=Enum.Material.Neon
		else
			v.Material=Enum.Material.SmoothPlastic
		end
		if v.Name=="FF" then
			if on then
				v.Transparency=.4
				v.BrickColor=BrickColor.new("Pearl")
				v.D.Transparency=.5
			else
				v.Transparency=.7
				v.BrickColor=BrickColor.new("Smoky grey")
				v.D.Transparency=1
			end
		end
	end
end

function SurfaceGui(on)
	for i,v in pairs(car.Body.Lights:GetChildren()) do
		if v:FindFirstChild("SurfaceGui")~=nil then
			v.SurfaceGui.Enabled=on
		end
		if v.Name=="FF" then
			if on then
				v.SurfaceGui.Enabled = true
			else
				v.SurfaceGui.Enabled = false
			end
		end
	end
end

function BillboardGui(on)
	for i,v in pairs(car.Body.Lights:GetChildren()) do
		if v:FindFirstChild("BillboardGui")~=nil then
			v.BillboardGui.Enabled=on
		end
		if v.Name=="FF" then
			if on then
				v.BillboardGui.Enabled = true
			else
				v.BillboardGui.Enabled = false
			end
		end
	end
end

function AutoLight()
	if light==0 then
		if (game.Lighting:GetMinutesAfterMidnight()<390 or game.Lighting:GetMinutesAfterMidnight()>1050) then
			Light(true)
			SurfaceGui(true)
			BillboardGui(true)
		else
			Light(false)
			SurfaceGui(false)
			BillboardGui(false)
		end
	end
end

script.Parent.MouseButton1Click:connect(function()
	if light==1 then
		light=-1
	else
		light=light+1
	end
	if light==0 then
		script.Parent.Text="Lights: Auto"
		if game.Lighting:GetMinutesAfterMidnight()<390 or game.Lighting:GetMinutesAfterMidnight()>1050 then
			Light(true)
			SurfaceGui(true)
			BillboardGui(true)
		else
			Light(false)
			SurfaceGui(false)
			BillboardGui(false)
		end
	elseif light==1 then
		script.Parent.Text="Lights: On"
		Light(true)
		SurfaceGui(true)
		BillboardGui(true)
	else
		script.Parent.Text="Lights: Off"
		Light(false)
		SurfaceGui(false)
		BillboardGui(false)
	end
end)

script.Parent.Parent.Values.Brake.Changed:connect(function()
	for i,v in pairs(car.Body.Lights:GetChildren()) do
		if v.Name=="R" then
			if v.Light.Enabled then
				if GBrake.Value>0 then
					v.Transparency=1
					v.Light.Brightness=12
					v.Light.Range=15
				else
					v.Transparency=1
					v.Light.Brightness=8
					v.Light.Range=10
				end
			else
				v.Transparency=1
				if GBrake.Value>0 then
					v.Material=Enum.Material.Neon
				else
					v.Material=Enum.Material.SmoothPlastic
				end
			end
		elseif v.Name=="RR" then
			if GBrake.Value>0 then
				v.Material=Enum.Material.Neon
				if v.Light.Enabled then
					v.Transparency=1
				else
					v.Transparency=1
				end
			else
				v.Transparency=1
				if v.Light.Enabled then
					v.Material=Enum.Material.Neon
				else
					v.Material=Enum.Material.SmoothPlastic
				end
			end
		end
	end
end)

script.Parent.Parent.Values.Brake.Changed:connect(function()
	for i,v in pairs(car.Body.BL:GetChildren()) do
		if v.Name=="RF" then
			if GBrake.Value>0 then
				v.SurfaceGui.Enabled = true
			else
				v.SurfaceGui.Enabled = false
			end
		end
	end
end)

script.Parent.Parent.Values.Brake.Changed:connect(function()
	for i,v in pairs(car.Body.BL:GetChildren()) do
		if v.Name=="RL" then
			if GBrake.Value>0 then
				v.BillboardGui.Enabled = true
			else
				v.BillboardGui.Enabled = false
			end
		end
	end
end)

script.Parent.Parent.Values.Gear.Changed:connect(function()
	for i,v in pairs(car.Body.REVERSE:GetChildren()) do --DON'T CHANGE REVERSE, It's its own model
		if v.Name=="Rev" then
			if GGear.Value==-1 then
				v.Material=Enum.Material.Neon
				v.Light.Enabled = true
			else
				v.Material=Enum.Material.SmoothPlastic
				v.Light.Enabled = false
			end
		end
	end
	for i,v in pairs(car.Body.REVERSE:GetChildren()) do
		if v.Name=="RLight" then
			if GGear.Value==-1 then
				v.BillboardGui.Enabled = true
				v.Light.Enabled = true
				v.Trail1.Enabled = true
			else
				v.BillboardGui.Enabled = false
				v.Light.Enabled = false
				v.Trail1.Enabled = false
			end
		end
	end
end)

script.Parent.Parent.Values.Brake.Changed:connect(function()
	for i,v in pairs(car.Body.Lights:GetChildren()) do --MAKE SURE THAT THE TRAIL MATCHES THE ATTACHMENT FIRST, Also check to see if it's under R as the parent
		if v.Name=="R" then
			if GBrake.Value>0 then
				v.Trail1.Enabled = true
			else
				v.Trail1.Enabled = false
			end
		end
	end
end)

script.Parent.Parent.Values.Gear.Changed:connect(function()
	for i,v in pairs(car.Body.REVERSE:GetChildren()) do --SIMILAR TO THE LAST SCRIPT ABOVE, MATCH THE ATTACHMENT TO THE TRAIL FIRST, DO check to see if it's under Rev as the parent
		if v.Name=="Rev" then
			if GGear.Value==-1 then
				v.Trail1.Enabled = true
				v.Trail2.Enabled = true
			else
				v.Trail1.Enabled = false
				v.Trail2.Enabled = false
			end
		end
	end
end)

game.Lighting.Changed:connect(AutoLight)
AutoLight()
