// Plays the solo modes of FD's Game outside Roblox with one player. node run.mjs <folder with luau-web and API-Dump.json>
// Borrows the stand-in for Roblox from ../../cats-vs-dogs/tools/tests.
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const dep = path.resolve(process.argv[2]), here = path.dirname(new URL(import.meta.url).pathname), S0 = path.join(here, "../scripts"), cd = path.join(here, "../../cats-vs-dogs/tools/tests");
const { LuauState } = await import(pathToFileURL(path.join(dep, "node_modules/luau-web/src/index.js")).href);
const run = fs.readFileSync(path.join(cd, "run.mjs"), "utf8"), JSONLUA = run.slice(run.indexOf("const JSONLUA = `") + 17, run.indexOf("return val() end`") + 16).replace(/\\\\/g, "\\"), q = JSON.stringify, L = [];
const d = JSON.parse(fs.readFileSync(path.join(dep, "API-Dump.json"), "utf8"));
for (const c of d.Classes) L.push(`[${q(c.Name)}]={s=${q(c.Superclass)},no=${!!(c.Tags || []).includes("NotCreatable")},m={${c.Members.map(m => { const t = m.Tags || [], sec = m.Security || {}, w = typeof sec === "string" ? sec : sec.Write; return `[${q(m.Name)}]={t=${q(m.MemberType)},v=${q(m.ValueType ? m.ValueType.Name : "")},k=${q(m.ValueType ? m.ValueType.Category : "")},ro=${t.includes("ReadOnly") || t.includes("NotScriptable") || (w && w !== "None" ? true : false)}}`; }).join(",")}}}`);
const E = d.Enums.map(e => `[${q(e.Name)}]={${e.Items.map(i => `[${q(i.Name)}]=true`).join(",")}}`), files = {};
const all = fs.readFileSync(path.join(S0, "ServerScriptService/DestroyHelperUI.server.lua"), "utf8"), at = all.indexOf("-- GAME MODES"), a = all.indexOf("task.spawn(function()", at), z = all.indexOf("-- ADMIN POWERS", at);
files.Modes = "local FDShared = FD\n" + all.slice(a, all.lastIndexOf("end)", z) + 4);
const S = await LuauState.createAsync({ print: (...a) => console.log(...a.map(String)) });
const code = `VIEW={851,393} API={enums={${E.join(",")}},classes={${L.join(",")}}} ${JSONLUA}\nSERVER={}\n${Object.entries(files).map(([k, v]) => `SERVER[${q(k)}]=function()\n${v}\nend`).join("\n")}\nMOCK=(function()\n${fs.readFileSync(path.join(cd, "mock.lua"), "utf8")}\nend)()\nreturn (function()\n${fs.readFileSync(path.join(here, "tests.lua"), "utf8")}\nend)()`;
const r = await (S.loadstring(code, "run", true))(); if (r && r[0] === false) process.exit(1);
