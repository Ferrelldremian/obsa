// parse a (pre-transformed) Lua file and list the global names it reads or writes
const luaparse = require('luaparse'), fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const globals = {};
let ast;
try { ast = luaparse.parse(src, { luaVersion: '5.3', scope: true, locations: true, comments: false }); }
catch (e) { console.log(JSON.stringify({ error: String(e.message) })); process.exit(0); }
const skip = new Set();   // identifiers that are member names or table keys, not variables
(function walk(n, parent, key) {
  if (!n || typeof n !== 'object') return;
  if (Array.isArray(n)) { n.forEach(x => walk(x, parent, key)); return; }
  if (n.type === 'MemberExpression') { skip.add(n.identifier); }
  if (n.type === 'TableKeyString') { skip.add(n.key); }
  if (n.type === 'Identifier' && !skip.has(n) && n.isLocal === false) { (globals[n.name] = globals[n.name] || []).push(n.loc.start.line); }
  for (const k in n) if (k !== 'loc' && k !== 'range') walk(n[k], n, k);
})(ast);
console.log(JSON.stringify({ globals }));
