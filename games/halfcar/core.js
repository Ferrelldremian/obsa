// Half a Car: one car, shared. The road and the rules, without drawing. The driver's phone runs step(), the others send their pedals and buttons
// s: metres along the road, x: metres right of the middle, y: how far the nose points away from the road
export const HALF = 5.2, { min, max, abs, sin, cos, floor, hypot, PI } = Math, clamp = (v, a, b) => max(a, min(b, v));
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// slow: under this speed (km/h) the bomb's fuse burns
export const STAGES = [
  { n: "Farm road", len: 1700, slow: 40, bend: .55, cows: 5, mud: 2, dark: 0, rock: 2, gate: 0, seed: 3, sky: "day" },
  { n: "Muddy valley", len: 2100, slow: 45, bend: .7, cows: 4, mud: 6, dark: 0, rock: 4, gate: 0, seed: 14, sky: "rain" },
  { n: "Old mines", len: 2300, slow: 50, bend: .75, cows: 3, mud: 3, dark: 3, rock: 5, gate: 2, seed: 23, sky: "dusk" },
  { n: "Ice pass", len: 2500, slow: 50, bend: .8, cows: 5, mud: 5, dark: 2, rock: 6, gate: 2, seed: 35, sky: "snow", ice: 1 },
  { n: "Night run", len: 2800, slow: 55, bend: .9, cows: 6, mud: 5, dark: 4, rock: 7, gate: 3, seed: 41, sky: "night" },
  { n: "The dam", len: 3300, slow: 60, bend: 1, cows: 7, mud: 7, dark: 4, rock: 9, gate: 4, seed: 52, sky: "dusk" },
];
export const ENDLESS = { n: "No end", len: 1e9, slow: 50, bend: .85, cows: 0, seed: 77, sky: "day", endless: 1 };
export const STEP = 5;
export class Road {
  constructor(st, seed = st.seed) { this.st = st; this.r = rng(seed * 7919 + 13); this.P = [{ x: 0, y: 0, z: 0, a: 0, k: 0 }]; this.T = []; this.bends = []; this.k = 0; this.left = 60; this.want = 0; this.gone = 0; this.nx = 130; this.last = ""; this.grow(st.endless ? 1500 : st.len + 260); }
  grow(to) { const r = this.r, st = this.st; while (this.P.length * STEP < to) { const p = this.P[this.P.length - 1], s = this.P.length * STEP; if ((this.left -= STEP) <= 0) { if (this.want) { this.want = 0; this.left = 35 + r() * 75; } else { const h = .35 + r() * .65 * (st.endless ? min(1.25, .7 + s / 9000) : 1), dir = r() < .5 ? -1 : 1, len = 45 + r() * 65; this.want = dir * h * st.bend * .021; this.left = len; this.bends.push({ s, e: s + len, d: dir, h: h * st.bend }); } } this.k += clamp(this.want - this.k, -.0016, .0016); const a = p.a + this.k * STEP; this.P.push({ x: p.x + sin(a) * STEP, z: p.z - cos(a) * STEP, y: 5 * sin(s / 210) + 3 * sin(s / 97 + 1) - 5 * 0 - 3 * sin(1), a, k: this.k }); this.put(s); } }
  // things on the road, spaced so two never ask for the same moment
  put(s) { const st = this.st, r = this.r; if (s < this.nx || !st.endless && s > st.len - 90) return; let bag; if (st.endless) { bag = ["cow", "mud", "rock", "rock", "cow", "mud"]; if (s > 700) bag.push("dark"); if (s > 1300) bag.push("gate", "rock"); } else { if (!this.bag) { this.bag = []; for (const [k, n] of [["cow", st.cows], ["mud", st.mud], ["dark", st.dark], ["rock", st.rock], ["gate", st.gate]]) for (let i = 0; i < n; i++) this.bag.push(k); this.bag.sort(() => r() - .5); this.gap = (st.len - 240) / max(1, this.bag.length); } bag = this.bag; if (!bag.length) return; } let i = floor(r() * bag.length); if (bag[i] === this.last && r() < .75) i = floor(r() * bag.length); const k = bag[i]; if (!st.endless) bag.splice(i, 1); this.last = k; const t = { k, s, i: this.T.length }; if (k === "rock") { t.side = r() < .5 ? -1 : 1; t.x = t.side * (1.2 + r() * 1.6); } else if (k === "cow") t.x = (r() - .5) * 3; else if (k === "dark") t.len = 110 + r() * 70; else if (k === "gate") t.x = (r() < .5 ? -1 : 1) * 2.3; this.T.push(t); this.nx = s + (k === "dark" ? t.len + 30 : 0) + (st.endless ? max(48, 95 - s / 160) : this.gap * (.7 + r() * .5) - (k === "dark" ? 90 : 0)); }
  at(s) { const f = clamp(s / STEP, 0, this.P.length - 1.001), i = floor(f), t = f - i, a = this.P[i], b = this.P[i + 1]; return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, a: a.a + (b.a - a.a) * t, k: a.k + (b.k - a.k) * t }; }
  pos(s, x) { const p = this.at(s); return [p.x + cos(p.a) * x, p.y, p.z + sin(p.a) * x, p.a]; }
}
export const start = road => ({ s: 8, x: 0, v: 0, y: 0, hp: 100, fuse: 100, mud: 0, lamp: 0, dark: 0, t: 0, go: 3, over: 0, ev: [], es: 0, hit: {}, cow: {}, wipe: 0, air: 0, steer: 0, nitro: 1, boost: 0, top: 0, done: new Set() });
const say = (S, ...a) => { S.ev.push([++S.es, ...a]); if (S.ev.length > 10) S.ev.shift(); };
// inp: { w: wheel -1..1, g: gas 0..1, b: brake 0..1 }
export function step(R, S, inp, dt) {
  if (S.over) return; if (S.go > 0) { const a = Math.ceil(S.go); S.go -= dt; if (Math.ceil(S.go) !== a) say(S, "count", max(0, Math.ceil(S.go))); return; } S.t += dt; const st = R.st, p = R.at(S.s), grip = st.ice ? .72 : 1, off = abs(S.x) > HALF; S.boost = max(0, S.boost - dt); S.nitro = min(1, S.nitro + dt / 16);
  const top = (S.boost ? 47 : 36) * (off ? .55 : 1), acc = inp.g * (S.boost ? 17 : 9.5) * (1 - S.v / top) - inp.b * 19 * grip - .5 - (off ? S.v * .35 : 0) - R.at(S.s + 6).y * 0; S.v = clamp(S.v + acc * dt, 0, 60); S.steer += clamp(inp.w - S.steer, -dt * 5.5, dt * 5.5);
  // the nose turns with the wheel and the car follows, later on ice
  const rate = S.steer * (.95 - min(.42, S.v / 95)) * min(1, S.v / 7); S.y += (rate - p.k * S.v) * dt; S.y = clamp(S.y, -1.1, 1.1); S.sl = (S.sl || 0) + (sin(S.y) * S.v - (S.sl || 0)) * min(1, dt * (st.ice ? 3.2 : 9)); S.x += S.sl * dt; S.s += cos(S.y) * S.v * dt; S.y *= 1 - min(1, dt * .55);
  if (abs(S.x) > HALF + 1.7) { S.x = Math.sign(S.x) * (HALF + 1.7); const n = abs(S.sl); S.sl *= -.35; S.y *= -.3; if (n > 2.2 && !(S.bang > 0)) { crash(S, clamp(n * 2.1, 5, 16), "wall"); } } S.bang = max(0, (S.bang || 0) - dt);
  // the bomb
  const kmh = S.v * 3.6; if (S.t > 5 && kmh < st.slow) S.fuse = max(0, S.fuse - dt * (11 + (st.slow - kmh) * .3)); else S.fuse = min(100, S.fuse + dt * 5); if (S.fuse <= 0) { S.over = 3; say(S, "boom"); return; }
  S.mud = max(0, S.mud - dt * .012); S.dark = 0;
  for (const t of R.T) { const d = t.s - S.s; if (d > 60) break; if (t.k === "dark") { if (d < 4 && d > -t.len) S.dark = 1; if (d < 0 && !S.done.has(t.i)) { S.done.add(t.i); say(S, "tunnel"); } continue; } if (d < -6 || S.done.has(t.i)) continue; if (t.k === "cow" && S.cow[t.i]) { S.cow[t.i] = min(1, S.cow[t.i] + dt * 1.5); } if (d < 2 && d > -3) { if (t.k === "mud") { S.done.add(t.i); S.mud = 1; say(S, "mud"); } else if (t.k === "rock" && abs(S.x - t.x) < 2.0) { S.done.add(t.i); crash(S, 22, "rock"); S.v *= .5; } else if (t.k === "cow" && !(S.cow[t.i] > .5) && abs(S.x - t.x) < 2.6) { S.done.add(t.i); crash(S, 16, "cow"); S.v *= .4; } else if (t.k === "gate") { S.done.add(t.i); if (abs(S.x - t.x) < 2.15) { S.boost = max(S.boost, 1.2); say(S, "gate"); } else { crash(S, 18, "gate"); S.v *= .6; } } } }
  S.top = max(S.top, kmh); if (S.hp <= 0) { S.hp = 0; S.over = 2; say(S, "wreck"); } else if (!st.endless && S.s >= st.len) { S.over = 1; say(S, "won"); } if (st.endless) R.grow(S.s + 900);
}
function crash(S, n, k) { S.hp -= n; S.bang = .7; say(S, "crash", k); }
// buttons: horn, wiper, lamp, nitro
export function press(R, S, k) { if (S.over || S.go > 0) return; if (k === "horn") { say(S, "horn"); for (const t of R.T) if (t.k === "cow" && t.s > S.s && t.s - S.s < 75 && !S.cow[t.i]) S.cow[t.i] = .01; } if (k === "wiper") { S.mud = max(0, S.mud - .36); S.wipe++; say(S, "wiper"); } if (k === "lamp") { S.lamp = S.lamp ? 0 : 1; say(S, "lamp"); } if (k === "nitro" && S.nitro >= 1) { S.nitro = 0; S.boost = 2.6; say(S, "nitro"); } }
export const pack = S => [S.s, S.x, S.v, S.y, S.hp, S.fuse, S.mud, S.lamp, S.dark, S.t, S.go, S.over, S.nitro, S.boost].map(v => Math.round(v * 100) / 100).concat([S.ev, Object.keys(S.cow).map(Number)]);
export const stars = S => 1 + (S.hp >= 60 ? 1 : 0) + (S.hp >= 90 ? 1 : 0);
