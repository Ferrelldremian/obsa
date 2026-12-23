// Turns games/skyhook/core.js and story.js into Luau, so the Roblox game and the DREX game always play by the same rules.
// node roblox-games/skyhook/tools/translate.mjs <folder with node_modules/acorn>     (npm i acorn)
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const here = path.dirname(new URL(import.meta.url).pathname), root = path.join(here, "../../.."), acorn = createRequire(path.resolve(process.argv[2]) + "/x.js")("acorn");
const RES = new Set("and break do else elseif end false for function if in local nil not or repeat return then true until while continue export type".split(" ")), LIST = new Set("push filter find findIndex sort map reduce some every includes indexOf slice concat forEach".split(" "));
let src = "", tmp = 0; const id = n => n === "undefined" ? "nil" : RES.has(n) ? n + "_" : n.replace(/\$/g, "_S"), bad = (n, m) => { throw Error(`${m || n.type} at line ${src.slice(0, n.start).split("\n").length}: ${src.slice(n.start, n.end).slice(0, 90)}`); };
const isBool = n => n.type === "Literal" ? typeof n.value === "boolean" : n.type === "UnaryExpression" ? n.operator === "!" : n.type === "BinaryExpression" ? ["===", "!==", "<", ">", "<=", ">="].includes(n.operator) : n.type === "LogicalExpression" ? n.operator !== "??" && isBool(n.left) && isBool(n.right) : n.type === "CallExpression" && n.callee.type === "MemberExpression" ? ["includes", "some", "every"].includes(n.callee.property.name) : n.type === "CallExpression" && ["see", "overlaps", "ground"].includes(n.callee.name);
const cond = n => n.type === "LogicalExpression" && n.operator !== "??" ? `(${cond(n.left)} ${n.operator === "&&" ? "and" : "or"} ${cond(n.right)})` : n.type === "UnaryExpression" && n.operator === "!" ? `not ${cond(n.argument)}` : isBool(n) ? E(n) : `_T(${E(n)})`;
const isStr = n => n.type === "Literal" && typeof n.value === "string" || n.type === "TemplateLiteral" || n.type === "BinaryExpression" && n.operator === "+" && (isStr(n.left) || isStr(n.right));
const key = k => /^[A-Za-z_]\w*$/.test(k) && !RES.has(k) ? k : null, mem = n => { const o = E(n.object), O = /^[A-Za-z_][\w.]*(\[[^\]]*\])*$/.test(o) || o.endsWith(")") && !o.startsWith("(if") && !o.startsWith("{") ? o : `(${o})`; if (n.computed) return `${O}[${E(n.property)}]`; const k = n.property.name; if (k === "length") return `${O}.n`; return key(k) ? `${O}.${k}` : `${O}["${k}"]`; };
const MATH = { hypot: "_hypot", abs: "math.abs", min: "math.min", max: "math.max", floor: "math.floor", round: "_round", sin: "math.sin", cos: "math.cos", atan2: "math.atan2", sqrt: "math.sqrt", PI: "math.pi", sign: "math.sign" };
const arr = els => { if (els.some(e => e.type === "SpreadElement")) return `_join(${els.map(e => e.type === "SpreadElement" ? E(e.argument) : `{ n = 1, [0] = ${E(e)} }`).join(", ")})`; return els.length ? `{ [0] = ${els.map(E).join(", ")}, n = ${els.length} }` : "{ n = 0 }"; };
function fn(n) { const P = [], pre = []; for (const p of n.params) { if (p.type === "Identifier") P.push(id(p.name)); else if (p.type === "AssignmentPattern") { P.push(id(p.left.name)); pre.push(`if ${id(p.left.name)} == nil then ${id(p.left.name)} = ${E(p.right)} end`); } else { const t = "_p" + ++tmp; P.push(t); pre.push(...pattern(p, t, true)); } } let b; if (n.body.type === "BlockStatement") b = block(n.body); else if (n.body.type === "AssignmentExpression" || n.body.type === "UpdateExpression") b = stmt({ type: "ExpressionStatement", expression: n.body }); else b = [`return ${E(n.body)}`]; return `function(${P.join(", ")})\n${pre.concat(b).join("\n")}\nend`; }
function pattern(p, from, loc) { const L = loc ? "local " : ""; if (p.type === "ObjectPattern") return p.properties.map(q => `${L}${id(q.value.name)} = ${from}.${q.key.name}`); return p.elements.flatMap((q, i) => !q ? [] : q.type === "Identifier" ? [`${L}${id(q.name)} = ${from}[${i}]`] : pattern(q, `${from}[${i}]`, loc)); }
function E(n) {
  switch (n.type) {
    case "Literal": return n.value === null ? "nil" : typeof n.value === "string" ? JSON.stringify(n.value) : String(n.value);
    case "Identifier": return id(n.name); case "ParenthesizedExpression": return E(n.expression);
    case "TemplateLiteral": return "(" + n.quasis.flatMap((q, i) => [JSON.stringify(q.value.cooked), ...(n.expressions[i] ? [`_S(${E(n.expressions[i])})`] : [])]).join(" .. ") + ")";
    case "ArrayExpression": return arr(n.elements);
    case "ObjectExpression": { const out = [], sp = []; for (const p of n.properties) { if (p.type === "SpreadElement") { sp.push(E(p.argument)); continue; } const k = p.key.name ?? p.key.value; out.push(`${key(k) ? k : `["${k}"]`} = ${p.shorthand ? id(k) : E(p.value)}`); } const t = `{ ${out.join(", ")} }`; return sp.length ? `_merge(${sp.join(", ")}, ${t})` : t; }
    case "ArrowFunctionExpression": case "FunctionExpression": return fn(n);
    case "MemberExpression": if (n.object.name === "Math") return MATH[n.property.name] || bad(n); if (n.optional) return `(if ${E(n.object)} ~= nil then ${mem(n)} else nil)`; return mem(n); case "ChainExpression": return E(n.expression);
    case "UnaryExpression": return n.operator === "!" ? `(not ${cond(n.argument)})` : n.operator === "-" ? `-${E(n.argument)}` : n.operator === "typeof" ? `type(${E(n.argument)})` : n.operator === "+" ? E(n.argument) : bad(n);
    case "BinaryExpression": { const o = n.operator; if (o === "|") return `_trunc(${E(n.left)})`; if (o === "**") return `(${E(n.left)} ^ ${E(n.right)})`; if (o === "+" && (isStr(n.left) || isStr(n.right))) return `(_S(${E(n.left)}) .. _S(${E(n.right)}))`; const m = { "===": "==", "!==": "~=" }[o] || o; if (!["==", "~=", "<", ">", "<=", ">=", "+", "-", "*", "/", "%"].includes(m)) bad(n); return `(${E(n.left)} ${m} ${E(n.right)})`; }
    case "LogicalExpression": if (n.operator === "??") return `(if ${E(n.left)} ~= nil then ${E(n.left)} else ${E(n.right)})`; if (isBool(n.left)) return n.operator === "&&" ? `(${E(n.left)} and ${E(n.right)})` : `(${E(n.left)} or ${E(n.right)})`; return n.operator === "&&" ? `(if ${cond(n.left)} then ${E(n.right)} else ${E(n.left)})` : `(if ${cond(n.left)} then ${E(n.left)} else ${E(n.right)})`;
    case "ConditionalExpression": return `(if ${cond(n.test)} then ${E(n.consequent)} else ${E(n.alternate)})`;
    case "CallExpression": { const c = n.callee, a = n.arguments.map(E); if (c.type === "MemberExpression" && !c.computed && c.object.name !== "Math" && c.object.name !== "C" && LIST.has(c.property.name)) return `_${c.property.name}(${[E(c.object), ...a].join(", ")})`; return `${E(c)}(${a.join(", ")})`; }
    case "UpdateExpression": { const m = E(n.argument), d = n.operator === "++" ? "+ 1" : "- 1"; return n.prefix ? `(function() ${m} = ${m} ${d}; return ${m} end)()` : `(function() local v = ${m}; ${m} = v ${d}; return v end)()`; }
    case "AssignmentExpression": return `(function() ${stmt({ type: "ExpressionStatement", expression: n })[0]} return ${E(n.left)} end)()`;
    default: return bad(n);
  }
}
const mutates = (n, name) => { let r = false; const w = x => { if (!x || typeof x !== "object" || r) return; if (Array.isArray(x)) return x.forEach(w); if (x.type === "AssignmentExpression" && x.left.name === name || x.type === "UpdateExpression" && x.argument.name === name) { r = true; return; } for (const k in x) if (k !== "type") w(x[k]); }; w(n); return r; };
function names(d) { return d.id.type === "Identifier" ? [id(d.id.name)] : (d.id.type === "ObjectPattern" ? d.id.properties.map(p => id(p.value.name)) : d.id.elements.filter(Boolean).map(p => id(p.name))); }
function decl(n, loc = "local ") { return n.declarations.flatMap(d => { if (d.id.type === "Identifier") return [`${loc}${id(d.id.name)}${d.init ? " = " + E(d.init) : loc ? "" : " = nil"}`]; if (d.init.type === "Identifier") return pattern(d.id, E(d.init), !!loc); const t = "_d" + ++tmp; return [`local ${t} = ${E(d.init)}`, ...pattern(d.id, t, !!loc)]; }); }
function block(n) { const b = n.type === "BlockStatement" || n.type === "Program" ? n.body : [n], hoist = b.filter(s => s.type === "FunctionDeclaration").map(s => id(s.id.name)); return [...(hoist.length ? [`local ${hoist.join(", ")}`] : []), ...b.filter(s => s.type === "FunctionDeclaration").flatMap(stmt), ...b.filter(s => s.type !== "FunctionDeclaration").flatMap(stmt)]; }
const inner = n => block(n).join("\n");
function stmt(n) {
  switch (n.type) {
    case "EmptyStatement": return []; case "BlockStatement": return ["do", inner(n), "end"]; case "VariableDeclaration": return decl(n); case "FunctionDeclaration": return [`${id(n.id.name)} = ${fn(n)}`];
    case "ReturnStatement": return [`do return ${n.argument ? E(n.argument) : ""} end`]; case "BreakStatement": return ["break"]; case "ContinueStatement": return ["continue"];
    case "IfStatement": return [`if ${cond(n.test)} then`, inner(n.consequent), ...(n.alternate ? ["else", inner(n.alternate)] : []), "end"];
    case "WhileStatement": return [`while ${cond(n.test)} do`, inner(n.body), "end"]; case "DoWhileStatement": return ["repeat", inner(n.body), `until not ${cond(n.test)}`];
    case "ForInStatement": return [`for ${id(n.left.declarations[0].id.name)} in pairs(${E(n.right)}) do`, inner(n.body), "end"];
    case "ForOfStatement": { const t = ++tmp, d = n.left.declarations[0].id, head = d.type === "Identifier" ? [`local ${id(d.name)} = _a${t}[_i${t}]`] : pattern(d, `_a${t}[_i${t}]`, true); return [`do local _a${t}, _i${t} = ${E(n.right)}, -1`, `while true do _i${t} += 1 if _i${t} >= _a${t}.n then break end`, ...head, inner(n.body), "end end"]; }
    case "ForStatement": { const d = n.init && n.init.declarations; if (d && d.length === 1 && n.test.type === "BinaryExpression" && n.test.left.name === d[0].id.name && ["<", "<="].includes(n.test.operator) && n.update.type === "UpdateExpression" && !mutates(n.body, d[0].id.name)) return [`for ${id(d[0].id.name)} = ${E(d[0].init)}, ${n.test.operator === "<" ? `_ceil1(${E(n.test.right)})` : E(n.test.right)} do`, inner(n.body), "end"]; const t = "_f" + ++tmp; return ["do", ...(n.init ? stmt(n.init) : []), `local ${t} = false`, "while true do", `if ${t} then ${n.update ? stmt({ type: "ExpressionStatement", expression: n.update }).join(" ") : ""} end ${t} = true`, ...(n.test ? [`if not ${cond(n.test)} then break end`] : []), inner(n.body), "end", "end"]; }
    case "ExpressionStatement": { const e = n.expression; if (e.type === "AssignmentExpression") { if (e.right.type === "AssignmentExpression") bad(e, "chained ="); const o = e.operator, l = E(e.left); return [o === "=" ? `${l} = ${E(e.right)}` : o === "+=" && isStr(e.right) ? `${l} ..= ${E(e.right)}` : `${l} ${o} ${E(e.right)}`]; } if (e.type === "UpdateExpression") return [`${E(e.argument)} ${e.operator === "++" ? "+=" : "-="} 1`]; if (e.type === "ConditionalExpression") return [`if ${cond(e.test)} then`, ...stmt({ type: "ExpressionStatement", expression: e.consequent }), "else", ...stmt({ type: "ExpressionStatement", expression: e.alternate }), "end"]; if (e.type === "LogicalExpression") return [`if ${e.operator === "&&" ? "" : "not "}${cond(e.left)} then`, ...stmt({ type: "ExpressionStatement", expression: e.right }), "end"]; if (e.type === "SequenceExpression") return e.expressions.flatMap(x => stmt({ type: "ExpressionStatement", expression: x })); if (e.type === "CallExpression") return [E(e)]; return bad(e); }
    default: return bad(n);
  }
}
const HELP = `--!strict-off
-- Made by tools/translate.mjs from games/skyhook/. Don't edit this file: change the JavaScript and run it again.
local function _T(v) return v ~= nil and v ~= false and v ~= 0 and v ~= "" end
local function _S(v) if v == 0 then return "0" end return tostring(v) end
local function _trunc(v) return if v < 0 then math.ceil(v) else math.floor(v) end
local function _round(v) return math.floor(v + 0.5) end
local function _ceil1(v) return math.ceil(v) - 1 end
local function _hypot(a, b, c) if c then return math.sqrt(a * a + b * b + c * c) end return math.sqrt(a * a + b * b) end
local function _merge(a, b) local o = {} if a then for k, v in pairs(a) do o[k] = v end end for k, v in pairs(b) do o[k] = v end return o end
local function _push(a, v) a[a.n] = v a.n += 1 end
local function _join(...) local o = { n = 0 } for _, a in ipairs({ ... }) do for i = 0, a.n - 1 do _push(o, a[i]) end end return o end
local _concat = _join
local function _filter(a, f) local o = { n = 0 } for i = 0, a.n - 1 do if _T(f(a[i], i)) then _push(o, a[i]) end end return o end
local function _map(a, f) local o = { n = 0 } for i = 0, a.n - 1 do _push(o, f(a[i], i)) end return o end
local function _find(a, f) for i = 0, a.n - 1 do if _T(f(a[i], i)) then return a[i] end end return nil end
local function _findIndex(a, f) for i = 0, a.n - 1 do if _T(f(a[i], i)) then return i end end return -1 end
local function _some(a, f) for i = 0, a.n - 1 do if _T(f(a[i], i)) then return true end end return false end
local function _every(a, f) for i = 0, a.n - 1 do if not _T(f(a[i], i)) then return false end end return true end
local function _includes(a, v) for i = 0, a.n - 1 do if a[i] == v then return true end end return false end
local function _indexOf(a, v) for i = 0, a.n - 1 do if a[i] == v then return i end end return -1 end
local function _reduce(a, f, v) local i = 0 if v == nil then v = a[0] i = 1 end while i < a.n do v = f(v, a[i], i) i += 1 end return v end
local function _forEach(a, f) for i = 0, a.n - 1 do f(a[i], i) end end
local function _slice(a) return _join(a) end
local function _sort(a, f) for i = 1, a.n - 1 do local v, j = a[i], i - 1 while j >= 0 and f(a[j], v) > 0 do a[j + 1] = a[j] j -= 1 end a[j + 1] = v end return a end
`;
function file(name, exp) { src = fs.readFileSync(path.join(root, "games/skyhook", name), "utf8"); const ast = acorn.parse(src, { ecmaVersion: 2022 }), f = ast.body[0].expression.callee, body = f.body.body.filter(s => !(s.type === "IfStatement" && src.slice(s.start, s.end).startsWith("if (typeof module")) && !(s.type === "ExpressionStatement" && s.directive));
  // everything at the top is named first, because the functions use each other
  const N = body.flatMap(s => s.type === "VariableDeclaration" ? s.declarations.flatMap(names) : s.type === "FunctionDeclaration" ? [id(s.id.name)] : []); console.log(name, N.length, "names at the top"); const L = []; for (let i = 0; i < N.length; i += 20) L.push("local " + N.slice(i, i + 20).join(", "));
  const fnFirst = [...body.filter(s => s.type === "FunctionDeclaration"), ...body.filter(s => s.type !== "FunctionDeclaration")]; for (const s of fnFirst) L.push(...(s.type === "VariableDeclaration" ? decl(s, "") : stmt(s))); return HELP + L.join("\n") + `\nreturn ${exp}\n`; }
const out = path.join(here, "../src/shared"); fs.writeFileSync(path.join(out, "Core.lua"), file("core.js", "C")); fs.writeFileSync(path.join(out, "Story.lua"), file("story.js", "API")); console.log("wrote", fs.statSync(path.join(out, "Core.lua")).size, "bytes");
