while true do
	wait()
	speed = script.Parent.Parent.Velocity.magnitude
	script.Parent.force = Vector3.new(0, script.Parent.Parent.CFrame.lookVector.Y*(30*speed), 0)
end