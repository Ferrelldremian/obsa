seat = script.Parent.Seat.Value--the car's vehicle seat. Currently can be any part
red = {}
blue = {}
white = {}
lighty = script.Parent.lighty
flashy = script.Parent.flasher
lightbar = seat.Parent.lightbar
redlight = {lightbar.RedLight1.RedLight}
bluelight = {lightbar.BlueLight1.BlueLight}
whitelight = {lightbar.RedLight1.WhiteLight,lightbar.BlueLight1.WhiteLight}
seg1 = lightbar.seg1
seg2 = lightbar.seg2
seg3 = lightbar.seg3
seg4 = lightbar.seg4
seg5 = lightbar.seg5
seg6 = lightbar.seg6
segs = {seg1,seg2,seg3,seg4,seg5,seg6}
timer = 0.05
ylo1 = lightbar.ylo1.YloLight
ylo2 = lightbar.ylo2.YloLight
ylo3 = lightbar.ylo3.YloLight

function check()
	if lighty.Value ~= me then
		print("ending now")
		return
	end
	print("continue")
end

function change(i,on)
	if on then
		i.Transparency = 0
		i.Reflectance = 0
		if i.Name == "blue" then
			i.BrickColor = BrickColor.new("Really red")
		elseif i.Name == "red" then
			i.BrickColor = BrickColor.new("Really red")
		elseif string.match(i.Name,"%l+") == "seg" then
			i.BrickColor = BrickColor.new("Bright orange")
			if seg1.Transparency == 0 or seg2.Transparency == 0 then
				ylo1.Enabled = true
			else
				ylo1.Enabled = false
			end
			if seg3.Transparency == 0 or seg4.Transparency == 0 then
				ylo2.Enabled = true
			else
				ylo2.Enabled = false
			end
			if seg5.Transparency == 0 or seg6.Transparency == 0 then
				ylo3.Enabled = true
			else
				ylo3.Enabled = false
			end
		end
	else
		i.Transparency = 0.1
		i.Reflectance = 0.6
		if i.Name == "blue" then
			i.BrickColor = BrickColor.new("Really black")
		elseif i.Name == "red" then
			i.BrickColor = BrickColor.new("Really black")
		elseif string.match(i.Name,"%l+") == "seg" then
			i.BrickColor = BrickColor.new("Really black")
			if seg1.Transparency == 0 or seg2.Transparency == 0 then
				ylo1.Enabled = true
			else
				ylo1.Enabled = false
			end
			if seg3.Transparency == 0 or seg4.Transparency == 0 then
				ylo2.Enabled = true
			else
				ylo2.Enabled = false
			end
			if seg5.Transparency == 0 or seg6.Transparency == 0 then
				ylo3.Enabled = true
			else
				ylo3.Enabled = false
			end
		end
	end
end

function allflash()
	repeat
		for _,i in pairs (segs) do
			change(i,true)
		end
		wait(0.4)
		if lighty.Value ~= 1 then return end
		for _,i in pairs (segs) do
			change(i,false)
		end
		wait(0.4)
	until 1 ~= lighty.Value
end

function left()
	repeat
		if lighty.Value ~= 2 then return end
		change(seg6,true)
		wait(timer)
		if lighty.Value ~= 2 then return end
		change(seg5,true)
		wait(timer)
		if lighty.Value ~= 2 then return end
		change(seg4,true)
		wait(timer)
		if lighty.Value ~= 2 then return end
		change(seg3,true)
		wait(timer)
		if lighty.Value ~= 2 then return end
		change(seg2,true)
		wait(timer)
		if lighty.Value ~= 2 then return end
		change(seg1,true)
		wait(timer)
		if lighty.Value ~= 2 then return end
		for _,i in pairs (segs) do
			change(i,false)
		end
		wait(timer)
	until 2 ~= lighty.Value
end

function right()
	repeat
		change(seg1,true)
		wait(timer)
		if lighty.Value ~= 3 then return end
		change(seg2,true)
		wait(timer)
		if lighty.Value ~= 3 then return end
		change(seg3,true)
		wait(timer)
		if lighty.Value ~= 3 then return end
		change(seg4,true)
		wait(timer)
		if lighty.Value ~= 3 then return end
		change(seg5,true)
		wait(timer)
		if lighty.Value ~= 3 then return end
		change(seg6,true)
		wait(timer)
		if lighty.Value ~= 3 then return end
		for _,i in pairs (segs) do
			change(i,false)
		end
		wait(timer)
	until 3 ~= lighty.Value
end

function out()
	repeat
		change(seg3,true)
		change(seg4,true)
		wait(timer)
		if lighty.Value ~= 4 then return end
		change(seg2,true)
		change(seg5,true)
		wait(timer)
		if lighty.Value ~= 4 then return end
		change(seg1,true)
		change(seg6,true)
		wait(timer)
		if lighty.Value ~= 4 then return end
		for _,i in pairs (segs) do
			change(i,false)
		end
		wait(timer)
	until 4 ~= lighty.Value
end

function lighty2()
	print("got change")
	me = lighty.Value
	for _,i in pairs (segs) do
		change(i,false)
	end	
	if lighty.Value == 1 then
		print("is one")
		allflash()
	elseif lighty.Value == 2 then
		print("is two")
		left()
	elseif lighty.Value == 3 then
		print("is three")
		right()
	elseif lighty.Value == 4 then
		print("is four")
		out()
	end
end

function slowflash()
	repeat
		for _,i in pairs (blue) do
			change(i,true)
		end
		for _,i in pairs (bluelight) do
			i.Enabled = true
		end
		for _, i in pairs (white) do
			change(i, true)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = true
		end
		wait(0.4)
		if flashy.Value ~= 1 then return end
		for _, i in pairs (white) do
			change(i, false)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = false
		end
		wait(0.4)
		if flashy.Value ~= 1 then return end
		for _,i in pairs (blue) do
			change(i,false)
		end
		for _,i in pairs (bluelight) do
			i.Enabled = false
		end
		for _,i in pairs (red) do
			change(i,true)
		end
		for _,i in pairs (redlight) do
			i.Enabled = true
		end
		for _, i in pairs (white) do
			change(i, true)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = true
		end
		wait(0.4)
		if flashy.Value ~= 1 then return end
		for _, i in pairs (white) do
			change(i, false)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = false
		end
		wait(0.4)
		if flashy.Value ~= 1 then return end	
		for _,i in pairs (red) do
			change(i,false)
		end
		for _,i in pairs (redlight) do
			i.Enabled = false
		end	
	until flashy.Value ~= 1
end

function fastflash()repeat
		for _,i in pairs (blue) do
			change(i,true)
		end
		for _,i in pairs (bluelight) do
			i.Enabled = true
		end
		for _, i in pairs (white) do
			change(i, true)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = true
		end
		wait(0.2)
		if flashy.Value ~= 2 then return end
		for _, i in pairs (white) do
			change(i, false)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = false
		end
		wait(0.2)
		if flashy.Value ~= 2 then return end
		for _,i in pairs (blue) do
			change(i,false)
		end
		for _,i in pairs (bluelight) do
			i.Enabled = false
		end
		for _,i in pairs (red) do
			change(i,true)
		end
		for _,i in pairs (redlight) do
			i.Enabled = true
		end
		for _, i in pairs (white) do
			change(i, true)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = true
		end
		wait(0.2)
		if flashy.Value ~= 2 then return end
		for _, i in pairs (white) do
			change(i, false)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = false
		end
		wait(0.2)
		if flashy.Value ~= 2 then return end	
		for _,i in pairs (red) do
			change(i,false)
		end
		for _,i in pairs (redlight) do
			i.Enabled = false
		end	
	until flashy.Value ~= 2
end

function dblflash()
	repeat
		for i = 1, 2 do
			if i == 1 then 
				for _, i in pairs (white) do
					change(i, true)
				end
				for _,i in pairs (whitelight) do
					i.Enabled = true
				end
			end
			for i = 1, 2 do
				wait(0.05)
				if flashy.Value ~= 3 then return end
				for _,i in pairs (blue) do
					change(i,true)
				end
				for _,i in pairs (bluelight) do
					i.Enabled = true
				end
				wait(0.05)
				if flashy.Value ~= 3 then return end
				for _,i in pairs (blue) do
					change(i,false)
				end
				for _,i in pairs (bluelight) do
					i.Enabled = false
				end
			end
			wait(0.1)
			if flashy.Value ~= 3 then return end
			for i = 1, 2 do
				wait(0.05)
				if flashy.Value ~= 3 then return end
				for _,i in pairs (red) do
					change(i,true)
				end
				for _,i in pairs (redlight) do
					i.Enabled = true
				end
				wait(0.05)
				if flashy.Value ~= 3 then return end
				for _,i in pairs (red) do
					change(i,false)
				end
				for _,i in pairs (redlight) do
					i.Enabled = false
				end
			end
			if flashy.Value ~= 3 then return end
			if i == 1 then 
				for _, i in pairs (white) do
					change(i, false)
				end
				for _,i in pairs (whitelight) do
					i.Enabled = false
				end
			end
		wait(0.1)
		end
		if flashy.Value ~= 3 then return end
	until flashy.Value ~= 3
end

function qflash()
	repeat
		for _, i in pairs (white) do
			change(i, false)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = false
		end
		for i = 1, 4 do
			wait(0.05)
			if flashy.Value ~= 4 then return end
			for _,i in pairs (blue) do
				change(i,true)
			end
			for _,i in pairs (bluelight) do
				i.Enabled = true
			end
			wait(0.05)
			if flashy.Value ~= 4 then return end
			for _,i in pairs (blue) do
				change(i,false)
			end
			for _,i in pairs (bluelight) do
				i.Enabled = false
			end
		end
		if flashy.Value ~= 4 then return end
		for _, i in pairs (white) do
			change(i, true)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = true
		end
		wait(0.05)
		if flashy.Value ~= 4 then return end
		for _, i in pairs (white) do
			change(i, false)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = false
		end
		if flashy.Value ~= 4 then return end
		for i = 1, 4 do
			wait(0.05)
			if flashy.Value ~= 4 then return end
			for _,i in pairs (red) do
				change(i,true)
			end
			for _,i in pairs (redlight) do
				i.Enabled = true
			end
			wait(0.05)
			if flashy.Value ~= 4 then return end
			for _,i in pairs (red) do
				change(i,false)
			end
			for _,i in pairs (redlight) do
				i.Enabled = false
			end
		end
		if flashy.Value ~= 4 then return end
		for _, i in pairs (white) do
			change(i, true)
		end
		for _,i in pairs (whitelight) do
			i.Enabled = true
		end
		wait(0.05)
	until flashy.Value ~= 4
end
function flashy2()
	for _,i in pairs(red) do
		change(i,false)
	end
	for _,i in pairs(blue) do
		change(i,false)
	end
	for _,i in pairs(white) do
		change(i,false)
	end
	for _,i in pairs(whitelight) do
		i.Enabled = false
	end
	for _,i in pairs(bluelight) do
		i.Enabled = false
	end
	for _,i in pairs(redlight) do
		i.Enabled = false
	end
	if flashy.Value == 1 then
		slowflash()
	elseif flashy.Value == 2 then
		fastflash()
	elseif flashy.Value == 3 then
		dblflash()
	elseif flashy.Value == 4 then
		qflash()
	end
end

for _, i in pairs (lightbar:GetChildren()) do
	if i.Name == "red" then
		table.insert(red,i)
	end
	if i.Name == "blue" then
		table.insert(blue,i)
	end
	if i.Name == "white" then
		table.insert(white,i)
	end
	if i.Name == "WhiteLight" then
		table.insert(whitelight,i.WhiteLight)
	end
	if i.Name == "BlueLight" then
		table.insert(bluelight,i.BlueLight)
	end
	if i.Name == "RedLight" then
		table.insert(redlight,i.RedLight)
	end
end

lighty.Changed:connect(lighty2)
flashy.Changed:connect(flashy2)