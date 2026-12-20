--[[Instructions:
   Put this script IN A BRICK! Then in the same brick insert a ClickDetector, Follow the instructions below]]


function onClicked()

script.Parent.BodyGyro.maxTorque = Vector3.new(4e+009, 0, 4e+009)
wait(5)
script.Parent.BodyGyro.maxTorque = Vector3.new(0, 0, 0)

end 
  script.Parent.ClickDetector.MouseClick:connect(onClicked)
