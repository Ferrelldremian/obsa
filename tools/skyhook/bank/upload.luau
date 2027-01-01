-- Run in Studio (Edit) while one of the owner's own published games is open (only there uploading is allowed). Nothing in that game changes.
-- First: _G.BankFile = StudioService:PromptImportFileAsync({"rbxmx"}) (choose BankUp.rbxmx), then _G.BankData[name] = value and _G.BankId = {}
local LIMIT = 45
local A, E = game:GetService("AssetService"), game:GetService("EncodingService")
local t0, out, bad = os.clock(), {}, 0
local V, r32, u8, i8, u32 = Vector3.new, buffer.readf32, buffer.readu8, buffer.readi8, buffer.readu32
for name, value in pairs(_G.BankData) do
	if _G.BankId[name] then continue end
	if os.clock() - t0 > LIMIT then break end
	local b = E:Base64Decode(buffer.fromstring(value)) -- a buffer
	local obj, kind
	if string.match(name, "_[cn]$") then
		obj, kind = A:CreateEditableImage({ Size = Vector2.new(512, 512) }), Enum.AssetType.Image
		local px = buffer.create(512 * 512 * 4)
		local pal = u8(b, 0) == 80
		for i = 0, 512 * 512 - 1 do
			if pal then local c = 1 + u8(b, 769 + i) * 3 buffer.writeu32(px, i * 4, 0xff000000 + u8(b, c) + u8(b, c + 1) * 256 + u8(b, c + 2) * 65536)
			else local x, y = u8(b, 1 + i * 2), u8(b, 2 + i * 2) local nx, ny = x / 127.5 - 1, y / 127.5 - 1 buffer.writeu32(px, i * 4, 0xff000000 + x + y * 256 + math.floor((math.sqrt(math.max(0.02, 1 - nx * nx - ny * ny)) * 0.5 + 0.5) * 255) * 65536) end
		end
		obj:WritePixelsBuffer(Vector2.zero, Vector2.new(512, 512), px)
	else
		obj, kind = A:CreateEditableMesh(), Enum.AssetType.Mesh
		local nv, nf = u32(b, 0), u32(b, 4)
		local vi, ni, ci, seen = table.create(nv), table.create(nv), table.create(nv), {}
		local p, n, c = 8, 8 + nv * 12, 8 + nv * 15
		local f = c + nv * 3 f += -f % 4
		for i = 0, nv - 1 do
			vi[i] = obj:AddVertex(V(r32(b, p + i * 12), r32(b, p + i * 12 + 4), r32(b, p + i * 12 + 8)))
			ni[i] = obj:AddNormal(V(i8(b, n + i * 3), i8(b, n + i * 3 + 1), i8(b, n + i * 3 + 2)).Unit)
			ci[i] = obj:AddColor(Color3.fromRGB(u8(b, c + i * 3), u8(b, c + i * 3 + 1), u8(b, c + i * 3 + 2)), 1)
		end
		for i = 0, nf - 1 do
			local x, y, z = u32(b, f + i * 12), u32(b, f + i * 12 + 4), u32(b, f + i * 12 + 8)
			if x ~= y and y ~= z and x ~= z then
				local id = obj:AddTriangle(vi[x], vi[y], vi[z])
				obj:SetFaceNormals(id, { ni[x], ni[y], ni[z] }) obj:SetFaceColors(id, { ci[x], ci[y], ci[z] })
			end
		end
		for _, id in ipairs(obj:GetUVs()) do obj:SetUV(id, Vector2.zero) end
	end
	local ok, res, id = pcall(function() return A:CreateAssetAsync(obj, kind, { Name = "bank " .. name, Description = "Skyhook, The Flying Bank" }) end)
	if ok and id then _G.BankId[name] = tostring(id) else table.insert(out, name .. " FAILED " .. tostring(res) .. " " .. tostring(id)) bad += 1 if bad > 2 then break end end
	obj:Destroy()
	task.wait()
end
local left = 0
for name in pairs(_G.BankData) do local i = _G.BankId[name] if i then table.insert(out, name .. "=" .. i) else left += 1 end end
return "left " .. left .. "\n" .. table.concat(out, "\n")
