--MADE BY SPACEK531
b = script.Parent.Parent.Base
l = script.Parent.Parent.Left
r = script.Parent.Parent.Right

for _,i in pairs (script.Parent.Parent:GetChildren()) do
	if i:IsA("Motor") then
		i:Destroy()
	end
end

left = Instance.new("Motor", script.Parent.Parent)
right = Instance.new("Motor", script.Parent.Parent)
left.Name = "LeftMotor"
right.Name = "RightMotor"

left.Part0 = l
right.Part0 = r
left.Part1 = b
right.Part1 = b
right.C0 = CFrame.new(-1.5-r.Size.x/2,0,0)*CFrame.Angles(math.pi/2,0,math.pi/2)
right.C1 = CFrame.new(-b.Size.x/2-2.5,0,0)*CFrame.Angles(math.pi/2,0,math.pi/2)
left.C0 = CFrame.new(-1.5-l.Size.x/2,0,0)*CFrame.Angles(math.pi/2,0,-math.pi/2)
left.C1 = CFrame.new(b.Size.x/2+2.5,0,0)*CFrame.Angles(math.pi/2,0,math.pi/2)
right.MaxVelocity = 0.1
left.MaxVelocity = 0.1