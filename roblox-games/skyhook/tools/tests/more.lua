-- what Skyhook uses that Magnet didn't
function Methods.WorldToViewportPoint(o, p) local c = raw[o].p.CFrame:Inverse() * p local f = math.tan(math.rad(raw[o].p.FieldOfView or 70) / 2) local z = -c.Z local w, h = VIEW[1], VIEW[2] if math.abs(z) < 1e-6 then z = 1e-6 end local x, y = c.X / (z * f * w / h), c.Y / (z * f) return v3((x + 1) / 2 * w, (1 - y) / 2 * h, z), z > 0 and math.abs(x) <= 1 and math.abs(y) <= 1 end
function Methods.RegisterCollisionGroup() end
function Methods.CollisionGroupSetCollidable() end
function Methods.SetCoreGuiEnabled(_, t, v) assert(typeof2(t) == "EnumItem" and realtype(v) == "boolean") end
function Methods.Pause() end
function Methods.Stop() end
M.free = true
raw[get("UserInputService")].p.TouchEnabled, raw[get("UserInputService")].p.KeyboardEnabled, raw[get("UserInputService")].p.MouseEnabled = TOUCHY, not TOUCHY, not TOUCHY
M.free = false
M.env.NumberSequence, M.env.ColorSequence, M.env.NumberRange = M.env.NumberSequence or { new = NS }, M.env.ColorSequence or { new = CS }, M.env.NumberRange or { new = NR }
