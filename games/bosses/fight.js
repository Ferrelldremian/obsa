// Showdown, the rules only (no drawing, so bots can test it with node: tools/bosses/bot.mjs).
// A long fight against one big boss. Every form of the boss runs several attacks at the same time, each on its own clock.
// You fly by dragging and shoot by yourself. A new touch is a dash (nothing hurts you for a moment). Pink things are good: five of them fill the super.
const TAU = Math.PI * 2, cl = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
// one form of a boss: n name, body/hue/ex how it looks (see art.js), r size, mv how it moves, hp, a: [attack, every so many seconds, first after, options]
const F = (n, body, hue, ex, r, mv, hp, a) => ({ n, body, hue, ex, r, mv, hp, a });
export const FIGHTS = {
  10: [
    F("KING TURNIP", "egg", 310, "cu", 78, "sway", 190, [["rain", 2.6, .6, { n: 6, s: "carrot", v: 250 }], ["fan", 2.3, 1.6, { n: 5, s: "seed", v: 235 }]]),
    F("THE ROOT WORM", "worm", 330, "uf", 74, "hop", 200, [["hand", 2.6, .6, { s: "root" }], ["bounce", 5, 1.4, { n: 2, s: "onion" }], ["rain", 3, 2.4, { n: 5, s: "leaf", v: 170, wob: 40 }]]),
    F("TURNIP TITAN", "blob", 300, "cuhf", 100, "sway", 240, [["slam", 6.5, 2.2, { s: "seed" }], ["wave", 4.2, .6, { n: 11, s: "seed" }], ["mine", 5, 3.6, { n: 2, s: "onion" }], ["rain", 3.4, 1.6, { n: 5, s: "carrot", v: 280 }]]),
  ],
  20: [
    F("THE GREAT BURGER", "burger", 32, "cf", 80, "sway", 200, [["fan", 2, .6, { n: 6, s: "fry", v: 250 }], ["bounce", 5.2, 1.4, { n: 2, s: "tomato" }]]),
    F("DOUBLE TROUBLE", "burger", 12, "cfh", 88, "slow", 210, [["wall", 5.4, .5, { rows: 3, s: "pickle", v: 185 }], ["beam", 3.6, 3, { n: 2, s: "ketchup" }], ["fan", 3.4, 4.4, { n: 3, s: "fry", v: 290, sp: .5 }]]),
    F("THE HANGRY BEAST", "pumpkin", 22, "chf", 100, "eight", 250, [["spiral", 5, .5, { arms: 3, d: 2.2, s: "fry", v: 165 }], ["row", 4, 2.6, { n: 1, s: "mustard" }], ["chase", 6, 1.6, { n: 2, s: "bun" }], ["rain", 3.6, 3.2, { n: 5, s: "tomato", v: 260 }]]),
  ],
  30: [
    F("KRAKEN'S NEPHEW", "ghost", 265, "c1", 82, "sway", 200, [["hand", 2.3, .6, { s: "tentacle" }], ["rise", 2.6, 1.4, { n: 4, s: "bubble", v: 170 }]]),
    F("INK STORM", "ghost", 240, "c1f", 84, "hop", 210, [["dark", 8, .5, { d: 4 }], ["cross", 2.5, 1, { n: 4, s: "fishbone" }], ["fan", 2.4, 2, { n: 5, s: "ink", v: 230 }]]),
    F("UNCLE KRAKEN", "blob", 275, "c1hs", 104, "slow", 250, [["floor", 8, .6, { s: "sea" }], ["hand", 3.4, 2, { s: "tentacle", both: 1 }], ["spiral", 5.4, 1.4, { arms: 2, d: 2.4, s: "ink", v: 170 }], ["bounce", 7, 4, { n: 1, s: "shell" }]]),
  ],
  40: [
    F("PHARAOH PHIL", "tri", 46, "cm", 82, "sway", 200, [["cross", 2.4, .6, { n: 4, s: "scarab" }], ["fan", 2.2, 1.4, { n: 7, s: "sand", v: 225, sp: 1.3 }]]),
    F("PHIL, UNWRAPPED", "box", 48, "cz", 80, "hop", 215, [["hand", 2.4, .6, { s: "wrap" }], ["wall", 6, 2.4, { rows: 2, s: "sand", v: 180 }], ["chase", 6.4, 1.2, { n: 3, s: "scarab" }]]),
    F("PHIL THE SUN", "planet", 42, "c3", 98, "eight", 250, [["beam", 3.2, 1, { n: 3, s: "sun" }], ["ring", 3.4, .6, { n: 20, s: "sand", v: 160 }], ["spiral", 6.4, 3.6, { arms: 2, d: 1.8, s: "sand", v: 180 }], ["cross", 5, 2.4, { n: 3, s: "scarab" }]]),
  ],
  50: [
    F("QUEEN ICEBERG", "tri", 188, "c3", 84, "sway", 200, [["rain", 2.2, .6, { n: 7, s: "ice", v: 290 }], ["wind", 6, 2, { v: 105, d: 2.6 }], ["fan", 2.8, 1.4, { n: 4, s: "snow", v: 220 }]]),
    F("SNOWBALL FIGHT", "snow", 200, "cr", 84, "hop", 215, [["bounce", 4.4, .5, { n: 3, s: "snowball" }], ["cross", 3.4, 1.6, { n: 3, s: "ice" }], ["fan", 2.4, 1, { n: 5, s: "snow", v: 245 }]]),
    F("THE LAST ICE AGE", "star", 192, "c3f", 102, "eight", 255, [["ring", 3, .5, { n: 20, s: "snow", v: 165 }], ["row", 3.8, 1.6, { n: 2, s: "frost" }], ["mine", 5.4, 2.6, { n: 2, s: "snowball" }], ["wind", 7, 4, { v: 90, d: 2.4 }]]),
  ],
  60: [
    F("BARON BONES", "egg", 60, "cm", 80, "sway", 205, [["boom", 2.6, .6, { n: 3, s: "bone" }], ["chase", 5, 1.4, { n: 3, s: "bat" }]]),
    F("LIGHTS OUT", "ghost", 60, "cf", 82, "hop", 215, [["dark", 7.4, .4, { d: 4.4 }], ["row", 3.4, 1.4, { n: 1, s: "ghostfire" }], ["rain", 2.4, 1, { n: 6, s: "bone", v: 240 }], ["fan", 3.4, 2.6, { n: 3, s: "skull", v: 240 }]]),
    F("THE BONE DRAGON", "worm", 50, "chw", 96, "eight", 260, [["orbit", 9, .5, { n: 4, s: "skull" }], ["slam", 6.8, 3.6, { s: "bone" }], ["wave", 3.8, 1, { n: 11, s: "bone" }], ["boom", 4.4, 2.4, { n: 2, s: "bone" }]]),
  ],
  70: [
    F("MEGA TOASTER", "robot", 195, "cf", 84, "sway", 210, [["rise", 2.2, .5, { n: 4, s: "toast", v: 270 }], ["beam", 2.8, 1.4, { n: 2, s: "laser" }], ["fan", 3, 2, { n: 3, s: "spark", v: 270 }]]),
    F("LASER GRILL", "robot", 350, "caf", 86, "slow", 220, [["beam", 3.4, .6, { n: 3, s: "laser" }], ["row", 3.4, 2.2, { n: 2, s: "laser" }], ["fan", 2, 1.2, { n: 5, s: "spark", v: 225 }]]),
    F("THE TOASTERNATOR", "robot", 15, "chas", 102, "eight", 265, [["orbit", 9, .5, { n: 4, s: "bolt" }], ["spiral", 5, 1.4, { arms: 3, d: 2, s: "spark", v: 170 }], ["mine", 5, 2.6, { n: 3, s: "bolt" }], ["bounce", 6.4, 4, { n: 2, s: "toast" }]]),
  ],
  80: [
    F("DRAGON'S GRANDMA", "blob", 355, "whg", 86, "sway", 215, [["bounce", 4.6, .5, { n: 3, s: "yarn" }], ["rain", 2.2, 1.2, { n: 6, s: "needle", v: 310 }]]),
    F("COOKIE TIME", "blob", 20, "whgk", 90, "hop", 225, [["mine", 4, .5, { n: 3, s: "cookie" }], ["fan", 2.2, 1.2, { n: 5, s: "fire", v: 245 }], ["floor", 8, 2.4, { s: "lava" }]]),
    F("GRANDMA IS ANGRY", "flame", 8, "whf3", 106, "eight", 270, [["spiral", 5, .5, { arms: 3, d: 2.4, s: "fire", v: 170 }], ["slam", 7, 3.4, { s: "fire" }], ["floor", 9, 1.6, { s: "lava" }], ["chase", 6, 2.4, { n: 2, s: "yarn" }]]),
  ],
  90: [
    F("EMPEROR NEBULA", "planet", 300, "c3", 86, "sway", 215, [["ring", 2.6, .5, { n: 18, s: "star", v: 175 }], ["cross", 3, 1.4, { n: 4, s: "comet" }]]),
    F("THE BLACK HOLE", "planet", 260, "c1", 90, "slow", 230, [["wind", 6, .6, { v: 95, d: 3, y: 1 }], ["spiral", 4.6, 1, { arms: 4, d: 2.2, s: "star", v: 160 }], ["orbit", 9, .4, { n: 5, s: "moon" }], ["beam", 4, 2.6, { n: 1, s: "sun" }]]),
    F("SUPERNOVA", "star", 45, "c3f", 106, "eight", 280, [["beam", 3.6, 1, { n: 2, s: "sun" }], ["ring", 3.4, .5, { n: 20, s: "star", v: 165 }], ["chase", 6, 2, { n: 3, s: "moon" }], ["wall", 8, 5, { rows: 2, s: "comet", v: 180 }]]),
  ],
  100: [
    F("THE FINAL BOSS", "blob", 350, "chfw", 90, "sway", 220, [["fan", 2.2, .5, { n: 7, s: "fire", v: 240, sp: 1.2 }], ["hand", 3, 1.4, { s: "claw" }], ["rain", 3, 2, { n: 5, s: "skull", v: 260 }]]),
    F("THE FINALER BOSS", "robot", 280, "chf3", 94, "hop", 230, [["dark", 9, 3, { d: 3.6 }], ["beam", 3.4, .6, { n: 2, s: "laser" }], ["row", 4.2, 2.2, { n: 1, s: "laser" }], ["bounce", 5, 1.2, { n: 2, s: "bolt" }], ["fan", 3, 1.8, { n: 3, s: "spark", v: 250 }]]),
    F("THE FINALEST BOSS", "flame", 340, "chfw", 110, "eight", 270, [["spiral", 5.4, .5, { arms: 3, d: 2.2, s: "star", v: 165 }], ["slam", 7, 3, { s: "skull" }], ["mine", 6, 1.6, { n: 2, s: "skull" }], ["chase", 7, 4, { n: 2, s: "bat" }], ["cross", 5, 2.4, { n: 3, s: "comet" }]]),
    F("STEVE", "egg", 200, "", 52, "fast", 130, [["ring", 1.9, .5, { n: 18, s: "crown", v: 190 }], ["fan", 1.6, 1, { n: 5, s: "crown", v: 270 }], ["beam", 3, 2, { n: 3, s: "sun" }]]),
  ],
};
// mid: two short forms, inside the normal run. hard: every form, everything faster.
// the hard fights that bots found too easy: everything comes this much sooner (and a little faster)
const PUSH = { 20: .8, 30: .62, 40: .66, 50: .62, 70: .7, 90: .8 };
export const LV = { mid: { e: 1.45, v: .82, n: .8, hp: .42, me: 4, warn: 1.25 }, hard: { e: 1, v: 1, n: 1, hp: 1, me: 3, warn: 1 }, gold: { e: .88, v: 1.1, n: 1.1, hp: .9, me: 3, warn: .92 } };

export function make(no, o = {}) {
  const l0 = LV[o.lv || "hard"], x = o.lv === "mid" ? 1 : PUSH[no] || 1, lv = { ...l0, e: l0.e * x, v: l0.v * (1 + (1 - x) * .45), n: l0.n * (1 + (1 - x) * .6) }, all = FIGHTS[no], ph = o.lv === "mid" ? [all[0], all[2]] : all, H = o.H || 800;
  const f = { no, W: 400, H, top: o.top || 60, lv, ph, k: 0, t: 0, hits: 0, pinks: 0, ev: [], rnd: o.rnd || Math.random, over: null, bul: [], shots: [], foes: [], haz: [], marks: [], q: [], tr: [], pk: 0, dark: 0, wind: null, calm: 0, fire: 0,
    p: { x: 200, y: H * .8, hp: lv.me, max: lv.me, inv: 1, dash: 0, cd: 0, sup: 0, beam: 0, vx: 0 }, b: { x: 200, y: -120, r: 80, hp: 1, max: 1, slam: null, hop: 200, hc: 0, hit: 0 } };
  f.total = ph.reduce((a, p) => a + p.hp, 0); enter(f, cl(o.from || 0, 0, ph.length - 1)); return f;
}
export const progress = f => { let a = 0; for (let i = 0; i < f.k; i++) a += f.ph[i].hp; return cl((a + f.ph[f.k].hp * (1 - Math.max(0, f.b.hp) / f.b.max)) / f.total, 0, 1); };
function enter(f, k) { const P = f.form = f.ph[k]; f.k = k; f.pt = 0; f.calm = k ? .9 : .7; f.b.r = P.r; f.b.max = f.b.hp = P.hp * f.lv.hp; f.b.slam = null; f.bul = []; f.haz = []; f.marks = []; f.q = []; f.foes = []; f.dark = 0; f.wind = null; f.tr = P.a.map(([a, every, first, o]) => ({ a, every: every * f.lv.e, next: first * f.lv.e + .2, o })); f.ev.push(["form", k]); }
const rr = (f, a, b) => a + f.rnd() * (b - a), later = (f, t, fn) => f.q.push({ t, fn });
const yLo = f => f.H * .43, yHi = f => f.H - 34;
function bul(f, x, y, a, v, o = {}) { const m = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, ax: 0, ay: 0, r: 10, t: 0, rot: f.rnd() * 6, ...o }; if (!o.nopk && ++f.pk % 8 === 0) m.pink = 1; f.bul.push(m); return m; }
const N = (f, n) => Math.max(1, Math.round(n * f.lv.n)), aim = (f, x, y) => Math.atan2(f.p.y - y, f.p.x - x);
const A = {
  rain(f, o) { const n = N(f, o.n); for (let i = 0; i < n; i++) later(f, i * 1.3 / n, () => { const x = i % 3 === 1 ? f.p.x + rr(f, -14, 14) : rr(f, 18, 382); bul(f, x, -22, Math.PI / 2, o.v * f.lv.v * rr(f, .9, 1.1), { s: o.s, r: 12, up: 1, x0: x, wob: o.wob }); }); },
  rise(f, o) { const n = N(f, o.n); for (let i = 0; i < n; i++) later(f, i * .3, () => { const x = i % 2 ? rr(f, 24, 376) : f.p.x; f.marks.push({ x, y: f.H - 26, a: -Math.PI / 2, t: .75 * f.lv.warn }); later(f, .75 * f.lv.warn, () => bul(f, x, f.H + 20, -Math.PI / 2, o.v * f.lv.v, { s: o.s, r: 15 })); }); },
  cross(f, o) { const n = N(f, o.n); for (let i = 0; i < n; i++) later(f, i * .34, () => { const d = i % 2 ? 1 : -1, y = i ? rr(f, yLo(f), yHi(f)) : f.p.y; f.marks.push({ x: d > 0 ? 20 : 380, y, a: d > 0 ? 0 : Math.PI, t: .75 * f.lv.warn }); later(f, .75 * f.lv.warn, () => bul(f, d > 0 ? -22 : 422, y, d > 0 ? 0 : Math.PI, 225 * f.lv.v, { s: o.s, r: 13, face: 1 })); }); },
  fan(f, o) { const n = N(f, o.n), a = aim(f, f.b.x, f.b.y), sp = o.sp || .85; f.ev.push(["spit"]); for (let i = 0; i < n; i++) bul(f, f.b.x, f.b.y + f.b.r * .4, a + (n > 1 ? (i / (n - 1) - .5) * sp : 0), o.v * f.lv.v, { s: o.s, r: 10, face: 1 }); },
  ring(f, o) { const n = N(f, o.n), g = aim(f, f.b.x, f.b.y) + rr(f, -.5, .5), t0 = rr(f, 0, 1); f.ev.push(["spit"]); for (let i = 0; i < n; i++) { const a = (i + t0) / n * TAU; if (Math.abs(Math.atan2(Math.sin(a - g), Math.cos(a - g))) < .3) continue; bul(f, f.b.x, f.b.y, a, o.v * f.lv.v, { s: o.s, r: 11 }); } },
  spiral(f, o) { const st = .13, n = Math.round(o.d / st), a0 = rr(f, 0, 6), w = f.rnd() < .5 ? 1.9 : -1.9; for (let i = 0; i < n; i++) later(f, i * st, () => { for (let k = 0; k < o.arms; k++) bul(f, f.b.x, f.b.y, a0 + w * i * st + k / o.arms * TAU, o.v * f.lv.v, { s: o.s, r: 9 }); }); },
  wave(f, o) { const x0 = cl(f.b.x, 120, 280); for (let i = 0; i < N(f, o.n); i++) later(f, i * .15, () => { for (const d of [-1, 1]) bul(f, x0, f.b.y + 20, Math.PI / 2, 190 * f.lv.v, { s: o.s, r: 10, x0, wob: 96 * d, ww: 2.7 }); }); },
  wall(f, o) { let g = cl(f.p.x, 80, 320); for (let k = 0; k < o.rows; k++) { const gx = g; later(f, k * 1.15 / f.lv.v, () => { for (let i = 0; i < 12; i++) { const x = 11 + i * 34.4; if (Math.abs(x - gx) > 60) bul(f, x, -20, Math.PI / 2, o.v * f.lv.v, { s: o.s, r: 13, nopk: 1 }); } }); g = cl(g + rr(f, 70, 130) * (f.rnd() < .5 ? -1 : 1), 70, 330); if (g === 70 || g === 330) g = 200 + rr(f, -40, 40); } },
  beam(f, o) { const xs = [f.p.x]; for (let i = 1; i < o.n; i++) { let x, c = 0; do x = rr(f, 30, 370); while (xs.some(q => Math.abs(q - x) < 90) && ++c < 20); xs.push(x); } xs.forEach((x, i) => f.haz.push({ k: "beam", x, w: 46, t: -i * .16, warn: .9 * f.lv.warn, on: .4, s: o.s })); f.ev.push(["warn"]); },
  row(f, o) { const ys = [f.p.y]; for (let i = 1; i < o.n; i++) ys.push(ys[0] > (yLo(f) + yHi(f)) / 2 ? rr(f, yLo(f), ys[0] - 100) : rr(f, ys[0] + 100, yHi(f))); ys.forEach((y, i) => f.haz.push({ k: "row", y, w: 42, t: -i * .16, warn: .9 * f.lv.warn, on: .4, s: o.s })); f.ev.push(["warn"]); },
  hand(f, o) { const d = f.rnd() < .5 ? -1 : 1, one = (d, y, t) => f.haz.push({ k: "hand", d, y, w: 40, len: 270, t, warn: .8 * f.lv.warn, on: .75, s: o.s }); one(d, f.p.y, 0); if (o.both) one(-d, f.p.y > f.H * .68 ? f.p.y - 130 : f.p.y + 130, -.25); f.ev.push(["warn"]); },
  floor(f, o) { f.haz.push({ k: "floor", h: f.H * .17, t: 0, warn: 1.2 * f.lv.warn, on: 3.4, s: o.s }); f.ev.push(["warn"]); },
  slam(f, o) { if (!f.b.slam) { f.b.slam = { t: 0, x: f.p.x, s: o.s }; f.ev.push(["warn"]); } },
  bounce(f, o) { const n = N(f, o.n); for (let i = 0; i < n; i++) later(f, i * .35, () => { const m = bul(f, f.b.x, f.b.y, 0, 0, { s: o.s, r: 19, ay: 620, life: 6, nopk: 1, bnc: 1 }); m.vx = (i % 2 ? 1 : -1) * rr(f, 80, 140); m.vy = -160; }); },
  boom(f, o) { const n = N(f, o.n); for (let i = 0; i < n; i++) later(f, i * .4, () => { const m = bul(f, f.b.x, f.b.y, 0, 0, { s: o.s, r: 15, spin: 11 }); const T = 1.45, far = cl(f.p.y - f.b.y + 30, 260, f.H); m.vy = 2 * far / T; m.ay = -m.vy / T; m.vx = (f.p.x - f.b.x) / T + rr(f, -40, 40); }); },
  mine(f, o) { const n = N(f, o.n); for (let i = 0; i < n; i++) f.foes.push({ k: "mine", x: f.b.x, y: f.b.y, x0: f.b.x, y0: f.b.y, tx: i ? rr(f, 40, 360) : f.p.x, ty: rr(f, yLo(f) - 40, yHi(f) - 60), r: 19, hp: 5, t: 0, s: o.s, fuse: 1.9 * f.lv.warn }); },
  chase(f, o) { const n = N(f, o.n); if (f.foes.filter(e => e.k === "chase").length > 4) return; for (let i = 0; i < n; i++) f.foes.push({ k: "chase", x: f.b.x + (i - (n - 1) / 2) * 90, y: f.b.y + 20, r: 17, hp: 4, t: 0, s: o.s, w: rr(f, 0, 6) }); },
  orbit(f, o) { if (f.foes.some(e => e.k === "orb")) return; const n = N(f, o.n); for (let i = 0; i < n; i++) f.foes.push({ k: "orb", x: f.b.x, y: f.b.y, r: 18, hp: 6, t: 0, s: o.s, a: i / n * TAU, c: 1.5 + i * .5 }); },
  dark(f, o) { f.dark = o.d; f.ev.push(["dark"]); },
  wind(f, o) { const d = f.p.x > 200 ? -1 : 1; f.wind = { x: o.y ? 0 : o.v * d * f.lv.v, y: o.y ? -o.v * f.lv.v : 0, t: o.d }; f.ev.push(["wind"]); },
};
export const ATTACKS = Object.keys(A);
function hurt(f, why) { const p = f.p; if (p.inv > 0 || p.dash > 0 || p.beam > 0 || f.over) return false; p.hp--; f.hits++; p.inv = 1.7; f.why = why; f.ev.push(["hurt", p.x, p.y, why]); f.bul = f.bul.filter(m => m.pink || Math.hypot(m.x - p.x, m.y - p.y) > 100); if (p.hp <= 0) f.over = "lose"; return true; }
export function dash(f) { const p = f.p; if (p.cd > 0 || f.over) return false; p.dash = .32; p.cd = 1.05; f.ev.push(["dash", p.x, p.y]); return true; }
export function zap(f) { const p = f.p; if (p.sup < 5 || f.over || f.calm > 0) return false; p.sup = 0; p.beam = 1.1; f.ev.push(["super"]); return true; }
function dmg(f, d) { const b = f.b; if (f.calm > 0 || f.over) return; b.hp -= d; b.hit = 1; if (b.hp > 0) return; if (f.k < f.ph.length - 1) { f.ev.push(["break", b.x, b.y]); enter(f, f.k + 1); } else { f.over = "win"; f.bul = []; f.haz = []; f.foes = []; f.marks = []; f.dark = 0; f.ev.push(["win", b.x, b.y]); } }
// one step. mx, my: how far the finger moved since the last step
export function step(f, dt, mx = 0, my = 0) {
  const p = f.p, b = f.b; f.t += f.over ? 0 : dt; f.pt += dt; if (f.over) return;
  // you
  p.cd -= dt; p.dash = Math.max(0, p.dash - dt); p.inv = Math.max(0, p.inv - dt); const g = p.dash > 0 ? 1.5 : 1, ox = p.x;
  if (f.wind) { p.x += f.wind.x * dt; p.y += f.wind.y * dt; if ((f.wind.t -= dt) <= 0) f.wind = null; }
  p.x = cl(p.x + mx * g, 16, 384); p.y = cl(p.y + my * g, f.H * .36, f.H - 26); p.vx = lerp(p.vx, (p.x - ox) / Math.max(dt, .001), .25);
  if (p.beam > 0) { p.beam -= dt; dmg(f, Math.abs(b.x - p.x) < b.r + 26 ? 62 * dt : 12 * dt); if (f.over) return; for (const e of f.foes) if (Math.abs(e.x - p.x) < 40 && e.y < p.y) e.hp -= 60 * dt; f.bul = f.bul.filter(m => m.pink || m.y > p.y || Math.abs(m.x - p.x) > 44); }
  else if ((f.fire -= dt) <= 0) { f.fire = .1; f.shots.push({ x: p.x, y: p.y - 22 }); }
  // the boss
  f.calm = Math.max(0, f.calm - dt); b.hit = Math.max(0, b.hit - dt * 9); const home = f.top + 58 + b.r, t = f.pt;
  let tx = 200, ty = home; const mv = f.form.mv;
  if (mv === "sway") tx = 200 + Math.sin(t * .95) * 95; if (mv === "slow") tx = 200 + Math.sin(t * .6) * 60; if (mv === "fast") { tx = 200 + Math.sin(t * 2.3) * 135; ty = home + 20 + Math.sin(t * 3.7) * 34; } if (mv === "eight") { tx = 200 + Math.sin(t * 1.05) * 88; ty = home + Math.sin(t * 2.1) * 18; } if (mv === "hop") { if ((b.hc -= dt) <= 0) { b.hc = 1.5; b.hop = b.hop < 200 ? rr(f, 215, 310) : rr(f, 90, 185); } tx = b.hop; }
  const S = b.slam;
  if (S) { S.t += dt; const a = .75 * f.lv.warn, down = f.H - b.r * .7; if (S.t < a) { if (S.t < a - .25) S.x = lerp(S.x, cl(f.p.x, 60, 340), Math.min(1, dt * 7)); b.x = lerp(b.x, S.x, Math.min(1, dt * 12)); b.y = lerp(b.y, home - 26, dt * 8); } else if (S.t < a + .2) { b.y = lerp(home - 26, down, Math.pow((S.t - a) / .2, 2)); } else if (S.t < a + .55) { b.y = down; if (!S.hit) { S.hit = 1; f.ev.push(["slam", b.x, f.H - 20]); for (const d of [-1, 1]) for (let i = 0; i < N(f, 3); i++) { const m = bul(f, b.x + d * 40, f.H - 40, 0, 0, { s: S.s, r: 11, ay: 520 }); m.vx = d * (90 + i * 75); m.vy = -330 - i * 40; } } } else if (S.t < a + 1.15) b.y = lerp(b.y, home, Math.min(1, dt * 7)); else b.slam = null; if (S.t > a && S.t < a + .7 && Math.hypot(b.x - p.x, b.y - p.y) < b.r * .82 + 8) hurt(f, "slam"); }
  else { const k = Math.min(1, dt * 5); b.x = lerp(b.x, tx, k); b.y = lerp(b.y, ty, k); }
  // its attacks, all on their own clocks
  if (f.calm <= 0) for (const c of f.tr) if ((c.next -= dt) <= 0) { if (c.a !== "slam" && f.b.slam && c.a !== "wind") { c.next = .2; continue; } c.next = c.every * rr(f, .92, 1.08); A[c.a](f, c.o); }
  for (const q of f.q) q.t -= dt; const due = f.q.filter(q => q.t <= 0); if (due.length) { f.q = f.q.filter(q => q.t > 0); for (const q of due) q.fn(); }
  // your shots
  for (const s of f.shots) { s.y -= 950 * dt; for (const e of f.foes) if (!s.d && Math.hypot(e.x - s.x, e.y - s.y) < e.r + 9) { s.d = 1; e.hp--; e.hit = 1; } if (!s.d && Math.hypot(b.x - s.x, (b.y - s.y) * .95) < b.r * .92) { s.d = 1; if (f.calm <= 0) f.ev.push(["ding", s.x, s.y]); dmg(f, 1); if (f.over) return; } } f.shots = f.shots.filter(s => !s.d && s.y > -20);
  // things it throws
  for (const m of f.bul) { m.t += dt; m.vx += m.ax * dt; m.vy += m.ay * dt; if (m.wob) { m.x = m.x0 + Math.sin(m.t * (m.ww || 2.4)) * m.wob; } else m.x += m.vx * dt; m.y += m.vy * dt; if (m.spin) m.rot += m.spin * dt; if (m.bnc) { if (m.x < 19 || m.x > 381) { m.vx *= -1; m.x = cl(m.x, 19, 381); } if (m.y > f.H - 26 && m.vy > 0) { m.vy = -rr(f, 560, 700); m.y = f.H - 26; f.ev.push(["bop"]); } m.rot += m.vx * dt * .05; if (m.t > m.life) m.d = 1; }
    const d = Math.hypot(m.x - p.x, m.y - p.y); if (m.pink ? d < m.r + 24 : d < m.r * .78 + 7) { if (m.pink) { m.d = 1; f.pinks++; p.sup = Math.min(5, p.sup + 1); f.ev.push(["pink", m.x, m.y, p.sup]); } else if (hurt(f, m.bnc ? "bounce" : m.spin ? "boom" : m.s)) break; }
    if (m.x < -60 || m.x > 460 || m.y < -90 || m.y > f.H + 60) m.d = 1; } f.bul = f.bul.filter(m => !m.d); if (f.over) return;
  for (const e of f.foes) { e.t += dt; e.hit = Math.max(0, (e.hit || 0) - dt * 8);
    if (e.k === "mine") { const k = cl(e.t / .6, 0, 1); e.x = lerp(e.x0, e.tx, k); e.y = lerp(e.y0, e.ty, k) - Math.sin(k * Math.PI) * 60; if (e.t > e.fuse && e.hp > 0) { e.d = 1; f.ev.push(["pop", e.x, e.y]); const n = N(f, 8), a0 = rr(f, 0, 1); for (let i = 0; i < n; i++) bul(f, e.x, e.y, (i + a0) / n * TAU, 185 * f.lv.v, { s: e.s, r: 9 }); } }
    if (e.k === "chase") { const a = aim(f, e.x, e.y), v = Math.min(155, 75 + e.t * 16) * f.lv.v; e.x += (Math.cos(a) * v + Math.sin(e.t * 4 + e.w) * 45) * dt; e.y += Math.sin(a) * v * dt; if (e.t > 9) e.d = 1; }
    if (e.k === "orb") { e.a += dt * 1.5; const R = b.r + 36, k = Math.min(1, e.t * 2); e.x = b.x + Math.cos(e.a) * R * k; e.y = b.y + Math.sin(e.a) * R * k * .9; if ((e.c -= dt) <= 0 && !b.slam) { e.c = 2.6 * f.lv.e; bul(f, e.x, e.y, aim(f, e.x, e.y), 235 * f.lv.v, { s: e.s, r: 9 }); } }
    if (e.hp <= 0) { e.d = 1; f.ev.push(["pop", e.x, e.y]); if (e.k !== "orb" && f.rnd() < .5) bul(f, e.x, e.y, Math.PI / 2, 90, { s: e.s, r: 11, nopk: 1, pink: 1 }); }
    else if (!e.d && (e.k !== "mine" || e.t > .6) && Math.hypot(e.x - p.x, e.y - p.y) < e.r * .8 + 8 && hurt(f, e.k)) e.hp -= 3; } f.foes = f.foes.filter(e => !e.d); if (f.over) return;
  for (const m of f.marks) m.t -= dt; f.marks = f.marks.filter(m => m.t > 0); f.dark = Math.max(0, f.dark - dt);
  for (const h of f.haz) { const was = h.t < h.warn; h.t += dt; const u = h.t - h.warn, on = u >= 0 && u < h.on; if (was && on) f.ev.push([h.k === "hand" ? "grab" : h.k === "floor" ? "flood" : "zap"]); h.out = h.k === "hand" ? (u < 0 ? cl((h.t + .2) * .4, 0, 1) * .1 : u < .12 ? lerp(.1, 1, u / .12) : u < .45 ? 1 : Math.max(0, 1 - (u - .45) / .3)) : h.k === "floor" ? (u < 0 ? 0 : cl(Math.min(u * 2.5, (h.on - u) * 2.5), 0, 1)) : on ? 1 : 0;
    if (!on) continue; if (h.k === "beam" && Math.abs(p.x - h.x) < h.w / 2 + 5 || h.k === "row" && Math.abs(p.y - h.y) < h.w / 2 + 5 || h.k === "hand" && Math.abs(p.y - h.y) < h.w / 2 + 6 && (h.d < 0 ? p.x < h.len * h.out + 6 : p.x > 400 - h.len * h.out - 6) || h.k === "floor" && p.y > f.H - h.h * h.out + 4) hurt(f, h.k); } f.haz = f.haz.filter(h => h.t < h.warn + h.on);
}
export function grade(f) { const par = f.ph.reduce((a, p) => a + p.hp * f.lv.hp, 0) / 10 * 2, slow = Math.max(0, (f.t - par) / par) * 40; return !f.hits && slow < 12 ? "S" : f.hits * 12 + slow < 14 ? "A" : f.hits * 12 + slow < 34 ? "B" : "C"; }
