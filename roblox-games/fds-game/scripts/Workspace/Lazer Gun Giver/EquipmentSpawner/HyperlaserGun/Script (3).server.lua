sphere = script.Parent
a = 0
repeat
	sphere.Rotation = Vector3.new( 0, a, 0)
	wait(0.05)
	a = a+10
until piggs == 10