-- Last Slice: buttons, the camera view of the pizza, sounds and effects
local Players, RS, Run, UIS = game:GetService("Players"), game:GetService("ReplicatedStorage"), game:GetService("RunService"), game:GetService("UserInputService")
local Shared = RS:WaitForChild("Shared")
local D, Kit, UI = require(Shared:WaitForChild("Data")), require(Shared:WaitForChild("Kit")), require(Shared:WaitForChild("UI"))
local me, hex = Players.LocalPlayer, Kit.hex
UI.start(D.CFG)
local alive, total, kickV, kickT, slideV, slideT, second = 0, 0, Vector3.zero, 0, Vector3.zero, 0, false
local function body() local c = me.Character local r, h = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid") if r and h and h.Health > 0 then return r, h end end
local function inside() return me:GetAttribute("In") == true end
local shove = UI.action("SHOVE", -24, -150, 116, "e0483f", Enum.KeyCode.F, function(o)
	local r = body()
	if not r or not inside() then return end
	o.wait(0.7)
	UI.send("shove", r.CFrame.LookVector)
end)
local slide = UI.action("SLIDE", -152, -112, 92, "ffb52e", Enum.KeyCode.Q, function(o)
	local r, h = body()
	if not r or not inside() then return end
	local d = h.MoveDirection.Magnitude > 0.1 and h.MoveDirection or r.CFrame.LookVector
	slideV, slideT = Vector3.new(d.X, 0, d.Z).Unit * 74, os.clock() + 0.2
	o.wait(4 - (UI.me and UI.me.up.dash or 0) * 0.22)
	UI.snd("whoosh", 1.4, 0.4)
	UI.burst(r.Position - Vector3.new(0, 2, 0), 6, { "ffe45c", "ffffff" }, 8, 0.8, 0.4)
end)
UIS.InputBegan:Connect(function(i, busy) if not busy and i.UserInputType == Enum.UserInputType.MouseButton1 and not UI.isOpen() then shove.go() end end)
UIS.JumpRequest:Connect(function() -- soda: one more jump in the air
	local r, h = body()
	if r and me:GetAttribute("Power") == "soda" and h.FloorMaterial == Enum.Material.Air and second and r.AssemblyLinearVelocity.Y < 22 then second = false r.AssemblyLinearVelocity = Vector3.new(r.AssemblyLinearVelocity.X, 62, r.AssemblyLinearVelocity.Z) UI.burst(r.Position, 8, { "4bb3ff", "ffffff" }, 10, 0.7, 0.5) end
end)
function UI.on.wait(n) if not inside() then UI.tip("Next pizza in " .. n) end if n <= 3 and n > 0 then UI.snd("ping", 0.8, 0.25) end end
function UI.on.round(n, d, k) UI.tip() UI.big(n, d, "ffd23f", 3.2) UI.tune({ 1, 1.33, 1.66 }) end
function UI.on.go() UI.big("SHOVE!", nil, "ff6f6f", 1) UI.snd("ping", 1.6, 0.5) end
function UI.on.left(n, t) alive, total = n, t end
function UI.on.warn(i, t) UI.snd("ping", 0.6, 0.4) UI.snd("ping", 0.6, 0.4, 0.3) UI.say("The red slice is going!", "ff6f6f", 2) end
function UI.on.eat(i) UI.snd("snap", 0.6, 0.7) UI.snd("thud", 0.5, 0.6) end
function UI.on.shove(id, at, dir) UI.snd("whoosh", 1.1, id == me.UserId and 0.5 or 0.15) UI.burst(at + dir * 4, 5, { "ffffff", "ffe45c" }, 14, 0.6, 0.3) end
function UI.on.bonk(at) UI.snd("thud", 1.3, 0.5) UI.burst(at, 10, { "ffe45c", "ff8f3a", "ffffff" }, 20, 0.8, 0.5) end
function UI.on.kick(v) kickV, kickT = v, os.clock() + 0.34 local r = body() if r then r.AssemblyLinearVelocity = v end end
function UI.on.ko(n) UI.big("SPLAT!", "You pushed " .. n .. " off", "ff8f3a", 1.6) UI.tune({ 1.3, 1.7 }) end
function UI.on.off(n, by) if by ~= me.DisplayName then UI.say(by and by .. " pushed " .. n .. " off" or n .. " fell off", "ffd9b8", 1.8) end end
function UI.on.out(place, of, pay) UI.big("#" .. place .. " of " .. of, "+" .. UI.nice(pay) .. " coins", "ffb3a0", 3) UI.tune({ 0.9, 0.7 }) end
function UI.on.won(pay) UI.big("LAST SLICE!", "You win! +" .. UI.nice(pay) .. " coins", "8dff7a", 4) UI.tune({ 1, 1.25, 1.5, 2, 2.5 }) local r = body() if r then for i = 0, 3 do task.delay(i * 0.35, function() UI.burst(r.Position + Vector3.new(0, 5, 0), 22, { "ff8ac4", "ffd23f", "8dff7a", "4bb3ff" }, 34, 1, 1.4) end) end end end
function UI.on.over(n, id) if id ~= me.UserId then UI.big(n .. " wins!", "The next pizza is in the oven", nil, 3) end end
function UI.on.grab(at) UI.snd("button", 1.2, 0.4) UI.burst(at, 10, { "ffffff", "ffe45c" }, 18, 0.6, 0.5) end
function UI.on.shake(n) if n == 1 then UI.big("SUDDEN DEATH", "He's shaking the table!", "ff6f6f", 2) end UI.snd("thud", 0.45, 0.8) end
function UI.on.hot(at, t)
	local m = Kit.static({ { "c", 0, 0.3, 0, 16, 0.3, 16, "ff3b2f", 0, 0, 0, "n" } }, CFrame.new(at), 1, UI.fx, false)
	task.delay(t, function() m:Destroy() end)
end
function UI.on.bang(at) UI.snd("thud", 0.7, 0.6) UI.burst(at, 26, { "ff3b2f", "ff8f1f", "ffd23f" }, 44, 1.6, 0.9) end
function UI.changed(s) UI.chipL.Text = ("🏆 %s wins"):format(UI.nice(s.st.Wins or 0)) end
Run.RenderStepped:Connect(function(dt)
	local r, h = body()
	local on = inside() and r ~= nil
	shove.b.Visible, slide.b.Visible = on, on
	if on then UI.chipL.Text = ("🍕 %d of %d left"):format(alive, total) elseif UI.me then UI.chipL.Text = ("🏆 %s wins"):format(UI.nice(UI.me.st.Wins or 0)) end
	local t = os.clock()
	local st = workspace:FindFirstChild("Stuff")
	if st then for _, m in ipairs(st:GetChildren()) do if m.Name == "Power" then for _, p in ipairs(m:GetChildren()) do if not p:GetAttribute("Y") then p:SetAttribute("Y", p.Position.Y) end p.Position = Vector3.new(p.Position.X, p:GetAttribute("Y") + math.sin(t * 3) * 0.6, p.Position.Z) end end end end
	if not on then return end
	if h.FloorMaterial ~= Enum.Material.Air then second = true end
	local v = r.AssemblyLinearVelocity
	if t < kickT then local k = (kickT - t) / 0.34 r.AssemblyLinearVelocity = Vector3.new(kickV.X * (0.45 + k * 0.55), v.Y, kickV.Z * (0.45 + k * 0.55))
	elseif t < slideT then r.AssemblyLinearVelocity = Vector3.new(slideV.X, math.max(v.Y, 0), slideV.Z) end
end)
