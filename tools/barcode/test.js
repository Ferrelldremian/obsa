// node tools/barcode/test.js : rules, names, chances, balance and the barcode reader, without a phone
const BB = global.BB = require("../../games/barcode/core.js"), Scan = require("../../games/barcode/scan.js"), assert = require("assert");
const R = BB.rng(7), code = () => { let d = String(Math.floor(R() * 1e6)).padStart(6, "0") + String(Math.floor(R() * 1e6)).padStart(6, "0"); return d + BB.check(d); };
// numbers everyone can check: printed examples
assert(BB.good("4006381333931")); assert(BB.good("96385074")); assert(!BB.good("4006381333932")); assert.equal(BB.clean("036000291452"), "0036000291452"); assert.equal(BB.clean("04252614", "upc_e"), "0042100005264"); assert.equal(BB.from("9556001234567"), "Malaysia"); assert.equal(BB.clean("0000000000000"), null);
// frozen: these must never change (see THE PROMISE in core.js)
const F = require("fs"), P = __dirname + "/frozen.json", ids = ["4006381333931", "96385074", "0036000291452", "9556001234567".slice(0, 12) + BB.check("955600123456"), "4006381333931+96385074"], now = JSON.stringify(ids.map(i => BB.make(i)));
if (F.existsSync(P)) assert.equal(now, F.readFileSync(P, "utf8"), "a beast changed! The same barcode must always give the same beast"); else if (process.argv[2] === "freeze") F.writeFileSync(P, now);
{ const Q = __dirname + "/frozen2.json", q = ["https://ferrelldremian.github.io/obsa/", "hello", "WIFI:T:WPA;S:a;;"].map(BB.qrId), star = []; for (let i = 0; star.length < 16; i++) { const d = i % 2 ? BB.qrId("s" + i) : (d => d + BB.check(d))(String(i * 7919).padStart(12, "0")); const s = BB.make(d).star; if (s && !star.some(x => BB.make(x).star === s)) star.push(d); } const n2 = JSON.stringify([...q, ...star].map(i => [i, BB.make(i), BB.title(i, 12), BB.title(i, 30), BB.wear(i), BB.grid(i).join("")])); if (F.existsSync(Q)) assert.equal(n2, F.readFileSync(Q, "utf8"), "a QR beast or a named one changed!"); else if (process.argv[2] === "freeze") F.writeFileSync(Q, n2); assert(q.every(BB.known) && !BB.known("Q12") && !BB.isQr("4006381333931")); }
const N = 200000, rar = [0, 0, 0, 0, 0], typ = [0, 0, 0, 0, 0, 0], names = new Set(); for (let i = 0; i < N; i++) { const b = BB.make(code()); rar[b.rar]++; typ[b.type]++; names.add(b.name); }
console.log("rarity %", rar.map(x => (x / N * 100).toFixed(2)).join(" "), "| kinds", typ.map(x => (x / N * 100).toFixed(1)).join(" "), "| names", names.size);
const BAD = /fuck|shit|cunt|dick|cock|nig|fag|rape|tit|bum|ass|poo|wank|slut|whor|piss|crap|puki|babi|sial|butoh|pantat|bodoh|jew|gook|spic|coon|homo|nazi|sex|anus|dumb/i;
console.log("names to look at:", [...names].filter(n => BAD.test(n)).join(", ") || "none");
// balance: a player who aims so-so, with a team that is as strong as the aisle
function fight(n, skill) {
  const s = BB.shopper(n), foe = s.team.map(t => BB.fighter(t.id, t.lv)), me = Array.from({ length: Math.min(3, foe.length) }, () => { let c; do c = code(); while (BB.make(c).rar > 2); return BB.fighter(c, Math.max(1, Math.round(n * .85))); }); let a = 0, b = 0, t = 0;
  const aim = () => { const x = R(); return x < skill * .4 ? 2 : x < skill ? 1 : 0; };
  while (a < me.length && b < foe.length && t++ < 200) { const big = R() < .5; foe[b].hp -= BB.hit(me[a], foe[b], big, aim()).dmg; if (foe[b].hp <= 0) { b++; continue; } me[a].hp -= BB.hit(foe[b], me[a], R() < .35, 1, aim(), .8 + R() * .25).dmg; if (me[a].hp <= 0) a++; }
  return [b >= foe.length, t];
}
for (const n of [1, 3, 5, 10, 18, 25, 40]) console.log("aisle", n, [.5, .75, .95].map(k => { let w = 0, t = 0; for (let i = 0; i < 400; i++) { const [x, y] = fight(n, k); w += x; t += y; } return `skill ${k}: wins ${(w / 4).toFixed(0)}% in ${(t / 400).toFixed(1)} turns`; }).join(" | "));
// the reader: draw real stripes, then blur, light, noise, tilt, small size
function draw(d, { W = 900, H = 500, mod = 4, blur = 0, noise = 0, tilt = 0, grad = 0, con = 1, up = 0 }) {
  const b = BB.bars(d), w = b.length * mod, data = new Uint8ClampedArray(W * H * 4), c = Math.cos(tilt * Math.PI / 180), s = Math.sin(tilt * Math.PI / 180), k = Math.max(1, Math.round(blur * 2));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let sum = 0; for (let j = -k; j <= k; j++) { const X = x - W / 2 + (blur ? j / k * blur : 0) * mod, Y = y - H / 2, u = X * c + Y * s + w / 2, v = -X * s + Y * c; const q = u >= 0 && u < w && Math.abs(v) < H * .32 ? +b[Math.floor(u / mod)] : 0; const paper = Math.abs(u - w / 2) < w / 2 + 11 * mod && Math.abs(v) < H * .4; sum += paper ? (q ? 30 : 230) : 120 + 40 * Math.sin(x / 23) * Math.cos(y / 31); }
    let l = sum / (2 * k + 1); l = 128 + (l - 128) * con; l += grad * (x / W - .5) * 160 + (R() - .5) * noise; const p = ((up ? H - 1 - y : y) * W + (up ? W - 1 - x : x)) * 4; data[p] = data[p + 1] = data[p + 2] = l; data[p + 3] = 255; }
  return { data, width: W, height: H };
}
const cases = { clear: {}, "upside down": { up: 1 }, "far away": { mod: 2 }, "a bit blurred": { blur: .5 }, blurred: { blur: .8 }, "very blurred": { blur: 1.05, mod: 5 }, "blurred, noisy": { blur: .7, noise: 25 }, noisy: { noise: 70 }, "tilted 15": { tilt: 15 }, "tilted 30": { tilt: 30 }, sideways: { tilt: 90, H: 900 }, "bad light": { grad: 1, con: .5, noise: 20 }, "small, dim, noisy": { mod: 2.4, con: .5, noise: 25, blur: .4 } };
for (const [k, o] of Object.entries(cases)) { let ok = 0, wrong = 0, n = 30, t = Date.now(); for (let i = 0; i < n; i++) { let d = code(); if (i % 4 === 3) { d = d.slice(0, 7); d += BB.check(d); if (!BB.good(d)) d = "96385074"; } const r = Scan.read(draw(d, o)); if (r === d) ok++; else if (r) wrong++; } console.log("read", k.padEnd(18), ok + "/" + n, wrong ? "WRONG " + wrong : ""); }
let ghost = 0; for (let i = 0; i < 60; i++) { const W = 700, H = 400, data = new Uint8ClampedArray(W * H * 4), a = R() * 9; for (let p = 0; p < W * H; p++) { const x = p % W, y = p / W | 0, l = 128 + 90 * Math.sin(x / (3 + a) + Math.sin(y / 40)) + (R() - .5) * 120; data[p * 4] = data[p * 4 + 1] = data[p * 4 + 2] = l; } if (Scan.read({ data, width: W, height: H })) ghost++; } console.log("barcodes seen where there are none:", ghost, "of 60");
