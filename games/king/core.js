// King of the Mountain: the rules. 30 cars on a mountain top made of hexagon columns that drop away. No drawing in here, so it can be tested without a screen
export const CD = 1.900, HR = 1.5, DX = HR * Math.sqrt(3), DZ = HR * 1.5, CARS = 30, CR = .95;
export const PEAKS = [
  { id: "grass", n: "Green Peak", tip: "Bump them off and stay off the edge", N: 9 },
  { id: "ice", n: "Ice Cap", tip: "It's slippery. Brake early", N: 9 },
  { id: "lava", n: "Lava Crown", tip: "Glowing tiles are about to blow", N: 9 },
  { id: "wind", n: "Windy Ridge", tip: "Drive against the wind", N: 9 },
  { id: "stone", n: "Boulder Top", tip: "Watch out for the rolling rocks", N: 9 },
];
const NAMES = "Rusty,Biscuit,Turbo Tim,Dizzy,Pickle,Crash Kay,Noodle,Bolt,Miss Bump,Wobbles,Sprocket,Tango,Gravy,Zip,Mudpie,Clonk,Pepper,Big Lou,Scoot,Waffle,Jinx,Rocket Ruth,Dent,Mango,Squeaky,Boomer,Tofu,Sparky,Captain Oops,Honk,Marbles,Doughnut,Fizz,Potato,Slick,Beans".split(",");
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const height = (x, z) => { const d = hyp(x, z); return 2 * Math.exp(-d * d / 34) + 2 * (1 - d / 25); };
export function crew(r) { const n = NAMES.slice(); for (let i = n.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[n[i], n[j]] = [n[j], n[i]]; } return Array.from({ length: CARS }, (_, i) => ({ id: i, name: i ? n[i] : "You", you: !i, hue: i ? (i * 137.500 + 40) % 360 : 0, skill: i ? .25 + .75 * r() : 1, pts: 0, kos: 0 })); }

export class Round {
  // peak: which mountain (0-4), who: the crew, seed; auto: the player's car drives itself too (for tests, and for finishing a round after you're out)
  constructor(peak, who, seed, o = {}) {
    this.k = peak; this.P = PEAKS[peak]; this.r = rng(seed); this.t = 0; this.ev = []; this.auto = !!o.auto; this.N = this.P.N; const N = this.N, S = this.S = 2 * N + 1; this.tiles = []; this.map = new Int16Array(S * S).fill(-1); const r = this.r;
    for (let q = -N; q <= N; q++) for (let k = Math.max(-N, -q - N); k <= Math.min(N, -q + N); k++) {
      const ring = (Math.abs(q) + Math.abs(k) + Math.abs(q + k)) / 2, x = DX * (q + k / 2), z = DZ * k; let at = 7 + (N - ring) / N * 46 + (r() - .5) * 8; if (ring > 1 && ring < N && r() < .13) at = Math.min(at, 9 + r() * 30); if (ring === 1) at = 56 + r() * 4; if (!ring) at = 70;
      this.map[(q + N) * S + k + N] = this.tiles.length; this.tiles.push({ i: this.tiles.length, q, k, ring, x, z, at, st: 0, y: 0, vy: 0 });   // st: 0 standing, 1 shaking, 2 falling, 3 gone
    }
    const R0 = (N - 1.700) * DX * .93; this.cars = who.map((w, i) => { const out = i < 18, n = out ? 18 : 12, a = (i - (out ? 0 : 18)) / n * Math.PI * 2 + Math.PI / 2 + (out ? 0 : .15), R = out ? R0 : R0 * .62, x = Math.cos(a) * R, z = Math.sin(a) * R; return { ...w, x, z, y: height(x, z), vx: 0, vz: 0, vy: 0, a: Math.atan2(-z, -x), in: { x: 0, z: 0, ram: false }, cd: 0, ram: 0, stun: 0, dent: 0, big: 0, turbo: 0, alive: true, fall: false, hitBy: -1, hitAt: -9, ko: 0, king: 0, place: 0, think: r() * .3, tx: 0, tz: 0, tilt: 0, roll: 0 }; });
    this.left = CARS; this.items = []; this.nextItem = 4; this.king = -1; this.lava = 5; this.wind = { x: 0, z: 0, on: 0, t: 5 }; this.rocks = peak === 4 ? [0, 1, 2].map(i => { const a = i * 2.100; return { x: Math.cos(a) * 9, z: Math.sin(a) * 9, y: 0, vx: -Math.sin(a) * 4, vz: Math.cos(a) * 4, r: 1.500, dead: false, vy: 0 }; }) : [];
    this.grip = peak === 1 ? 1.150 : 5.500; this.over = false;
  }
  tileAt(x, z) { const k = z / DZ, q = x / DX - k / 2; let a = Math.round(q), b = Math.round(-q - k), c = Math.round(k); const da = Math.abs(a - q), db = Math.abs(b + q + k), dc = Math.abs(c - k); if (da > db && da > dc) a = -b - c; else if (dc >= db) c = -a - b; const N = this.N; if (Math.abs(a) > N || Math.abs(c) > N || Math.abs(a + c) > N) return null; const i = this.map[(a + N) * this.S + c + N]; return i < 0 ? null : this.tiles[i]; }
  solid(x, z) { const t = this.tileAt(x, z); return !!t && t.st < 2; }
  safe(x, z) { const t = this.tileAt(x, z); return !!t && !t.st && t.at - this.t > 2.500; }
  shake(t, d = 1.500) { if (!t || t.st) return; t.st = 1; t.warn = d; this.ev.push({ e: "shake", t }); }
  push(c, x, z, f, by, up = 0) { const k = f * (1 + c.dent * .09) / (c.big > 0 ? 2.300 : 1) * (c.you ? .66 : by === 0 ? 1.300 : 1); c.vx += x * k;   // your car is a bit tougher and hits a bit harder than the other 29
    c.vz += z * k; c.stun = Math.max(c.stun, .38); c.dent = Math.min(9, c.dent + 1); if (up) { c.vy = Math.max(c.vy, up); c.y += .1; } if (by >= 0) { c.hitBy = by; c.hitAt = this.t; } }
  step(dt) {
    this.t += dt; const { t, cars, r } = this, P = this.k;
    // the mountain falls apart
    for (const h of this.tiles) { if (!h.st && t > h.at) this.shake(h); if (h.st === 1) { h.warn -= dt; if (h.warn <= 0) { h.st = 2; h.vy = 0; this.ev.push({ e: "drop", t: h }); } } else if (h.st === 2) { h.vy -= 26 * dt; h.y += h.vy * dt; if (h.y < -26) h.st = 3; } }
    // each mountain's own trouble
    if (P === 2 && (this.lava -= dt) <= 0) { this.lava = 1.500 + r() * 1.300; const c = cars[r() * CARS | 0], h = this.tileAt(c.x + (r() - .5) * 7, c.z + (r() - .5) * 7); if (h && !h.st && h.ring) { this.shake(h, 1.300); h.lava = 1; } }
    if (P === 2) for (const e of this.ev) if (e.e === "drop" && e.t.lava && !e.done) { e.done = 1; this.ev.push({ e: "blow", x: e.t.x, z: e.t.z }); for (const c of cars) if (c.alive && !c.fall) { const dx = c.x - e.t.x, dz = c.z - e.t.z, d = hyp(dx, dz); if (d < 4) this.push(c, dx / (d + .1), dz / (d + .1), 9 * (1.250 - d / 4), -1, 6); } }
    if (P === 3) { const w = this.wind; if ((w.t -= dt) <= 0) { if (w.on) { w.on = 0; w.t = 2 + r() * 2; } else { const a = r() * Math.PI * 2; w.x = Math.cos(a); w.z = Math.sin(a); w.on = 1; w.t = 2.600 + r() * 1.500; this.ev.push({ e: "wind", x: w.x, z: w.z }); } } }
    for (const b of this.rocks) { if (b.dead) continue; const h = this.solid(b.x, b.z), d = hyp(b.x, b.z); if (!h && d > 1) { b.vy -= 24 * dt; b.y += b.vy * dt; b.x += b.vx * dt; b.z += b.vz * dt; if (b.y < -22) { b.dead = true; } continue; } b.y = height(b.x, b.z); const sp = hyp(b.vx, b.vz) || 1, want = 5 + t * .035; b.vx += (b.vx / sp * want - b.vx) * dt; b.vz += (b.vz / sp * want - b.vz) * dt; const nx = b.x + b.vx * .7, nz = b.z + b.vz * .7; if (!this.safe(nx, nz)) { const a = Math.atan2(-b.z, -b.x) + (r() - .5) * 1.300; b.vx += Math.cos(a) * 20 * dt; b.vz += Math.sin(a) * 20 * dt; } b.x += b.vx * dt; b.z += b.vz * dt; for (const c of cars) if (c.alive && !c.fall) { const dx = c.x - b.x, dz = c.z - b.z, dd = hyp(dx, dz) || 1; if (dd < b.r + CR && Math.abs(c.y - b.y) < 2) { this.push(c, dx / dd, dz / dd, 9.500, -1, 3); c.x = b.x + dx / dd * (b.r + CR + .05); c.z = b.z + dz / dd * (b.r + CR + .05); this.ev.push({ e: "hit", x: c.x, z: c.z, y: c.y, f: 10, a: -1, b: c.id }); } } }
    // boxes to pick up
    if ((this.nextItem -= dt) <= 0 && this.items.length < 4 && t < 48) { this.nextItem = 3.500 + r() * 2.500; for (let k = 0; k < 8; k++) { const h = this.tiles[r() * this.tiles.length | 0]; if (!h.st && h.at - t > 9 && hyp(h.x, h.z) > 3) { this.items.push({ x: h.x, z: h.z, k: ["jump", "big", "turbo", "bang"][r() * 4 | 0], h }); this.ev.push({ e: "box", x: h.x, z: h.z }); break; } } }
    this.items = this.items.filter(b => b.h.st < 2 && !b.got);
    for (const c of cars) if (c.alive) this.car(c, dt);
    // bumps
    for (let i = 0; i < CARS; i++) { const a = cars[i]; if (!a.alive || a.fall) continue; for (let j = i + 1; j < CARS; j++) { const b = cars[j]; if (!b.alive || b.fall) continue; const dx = b.x - a.x, dz = b.z - a.z, ra = a.big > 0 ? 1.350 : CR, rb = b.big > 0 ? 1.350 : CR, R = ra + rb; if (Math.abs(dx) > R || Math.abs(dz) > R || Math.abs(a.y - b.y) > 1.300) continue; const d = hyp(dx, dz) || .01; if (d >= R) continue; const nx = dx / d, nz = dz / d, ma = a.big > 0 ? 2.600 : 1, mb = b.big > 0 ? 2.600 : 1, ov = (R - d) / (ma + mb); a.x -= nx * ov * mb; a.z -= nz * ov * mb; b.x += nx * ov * ma; b.z += nz * ov * ma; const vn = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz; if (vn <= 0) continue; const J = 1.450 * vn * ma * mb / (ma + mb); a.vx -= nx * J / ma; a.vz -= nz * J / ma; b.vx += nx * J / mb; b.vz += nz * J / mb; if (vn > 2) { a.hitBy = b.id; a.hitAt = t; b.hitBy = a.id; b.hitAt = t; } const fa = Math.cos(a.a) * nx + Math.sin(a.a) * nz, fb = -(Math.cos(b.a) * nx + Math.sin(b.a) * nz); let f = vn; if (a.ram > 0 && fa > .5) { this.push(b, nx, nz, 6.500 * ma, a.id, 1); a.vx *= .4; a.vz *= .4; a.ram = 0; f += 8; } if (b.ram > 0 && fb > .5) { this.push(a, -nx, -nz, 6.500 * mb, b.id, 1); b.vx *= .4; b.vz *= .4; b.ram = 0; f += 8; } if (f > 3) this.ev.push({ e: "hit", x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, y: a.y, f, a: a.id, b: b.id }); } }
    // who is king: the car on the very top
    let k = -1, bd = 2.700; for (const c of cars) if (c.alive && !c.fall) { const d = hyp(c.x, c.z); if (d < bd) { bd = d; k = c.id; } } if (k >= 0) cars[k].king += dt; if (k !== this.king) { this.king = k; if (k >= 0) this.ev.push({ e: "king", id: k }); }
    if (this.left <= 1 && !this.over) { const w = cars.find(c => c.alive && !c.fall); if (w) { w.place = 1; } this.over = true; this.ev.push({ e: "win", id: w ? w.id : -1 }); }
  }
  car(c, dt) {
    const { t, r } = this; if (c.fall) { c.vy -= 24 * dt; c.y += c.vy * dt; c.x += c.vx * dt; c.z += c.vz * dt; c.tilt += dt * 2.500; if (c.y < -20) { c.alive = false; this.ev.push({ e: "gone", id: c.id, x: c.x, z: c.z }); } return; }
    if ((!c.you || this.auto) && (c.think -= dt) <= 0) this.ai(c);
    c.cd -= dt * (c.turbo > 0 ? 4 : 1); c.ram -= dt; c.stun -= dt; c.big -= dt; c.turbo -= dt; const I = c.in; let m = Math.min(1, hyp(I.x, I.z)); const ctl = c.stun > 0 ? .25 : 1;
    if (m > .1) { let d = Math.atan2(I.z, I.x) - c.a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; const w = clamp(d * 12, -7.500, 7.500) * ctl; c.a += w * dt; c.roll += (w * .03 - c.roll) * Math.min(1, dt * 10); if (Math.abs(d) > 1.200) m *= .45; } else { m = 0; c.roll *= .9; }
    const fx = Math.cos(c.a), fz = Math.sin(c.a), air = c.y > height(c.x, c.z) + .15; let vf = c.vx * fx + c.vz * fz, vs = -c.vx * fz + c.vz * fx;
    if (!air) { const G = c.stun > 0 ? Math.min(1.300, this.grip) : this.grip; vf += 16.500 * m * ctl * dt; vf *= Math.exp(-(m > .05 ? 1.700 : this.k === 1 ? .8 : 2.600) * dt * (c.stun > 0 ? .5 : c.ram > 0 ? .4 : 1)); vs *= Math.exp(-G * dt); }
    c.vx = vf * fx - vs * fz; c.vz = vf * fz + vs * fx;
    if (I.ram && c.cd <= 0 && c.stun <= 0) { c.cd = c.you ? CD : 2.400; c.ram = .5; c.vx += fx * 9.500; c.vz += fz * 9.500; if (c.jump) { c.vy = 9.500; c.y += .2; c.jump = 0; } this.ev.push({ e: "ram", id: c.id }); } I.ram = false;
    if (this.wind.on && !air) { c.vx += this.wind.x * 7.500 * dt; c.vz += this.wind.z * 7.500 * dt; }
    const e = .4, sx = (height(c.x + e, c.z) - height(c.x - e, c.z)) / (2 * e), sz = (height(c.x, c.z + e) - height(c.x, c.z - e)) / (2 * e); if (!air) { c.vx -= sx * 5 * dt; c.vz -= sz * 5 * dt; } c.sx = sx; c.sz = sz;
    c.x += c.vx * dt; c.z += c.vz * dt; c.vy -= 24 * dt; c.y += c.vy * dt; const h = height(c.x, c.z), on = this.solid(c.x, c.z);
    if (on && c.y <= h && c.y > h - .95) { if (c.vy < -5) this.ev.push({ e: "land", x: c.x, z: c.z, y: h }); c.y = h; c.vy = 0; } else if (c.y < h - .95) return this.out(c);
    for (const b of this.items) if (!b.got && hyp(b.x - c.x, b.z - c.z) < 1.600 && c.y < h + 1.500) { b.got = 1; this.ev.push({ e: "got", k: b.k, id: c.id, x: b.x, z: b.z }); if (b.k === "big") c.big = 8; if (b.k === "turbo") { c.turbo = 6; c.cd = 0; } if (b.k === "jump") { c.jump = 1; c.cd = 0; } if (b.k === "bang") for (const o of this.cars) if (o !== c && o.alive && !o.fall) { const dx = o.x - c.x, dz = o.z - c.z, d = hyp(dx, dz) || 1; if (d < 7) this.push(o, dx / d, dz / d, 13 * (1.200 - d / 7), c.id, 3); } }
  }
  out(c) { c.fall = true; c.place = this.left--; const by = t => t >= 0 && this.t - c.hitAt < 4 ? t : -1, k = by(c.hitBy); if (k >= 0 && k !== c.id) this.cars[k].ko++; this.ev.push({ e: "out", id: c.id, by: k, place: c.place }); }
  ai(c) {
    const { r, cars, t } = this, s = c.skill; c.think = .32 - s * .2 + r() * .1; const d0 = hyp(c.x, c.z), I = c.in; let tx = 0, tz = 0, hunt = null;
    const here = this.tileAt(c.x, c.z), hot = !here || here.st || here.at - t < 2.500 + s * 2;
    if (hot) { let b = 1e9; for (const h of this.tiles) if (!h.st && h.at - t > 6) { const d = hyp(h.x - c.x, h.z - c.z) + h.ring * .25; if (d < b) { b = d; tx = h.x; tz = h.z; } } }
    else { let b = 1e9; for (const it of this.items) { const d = hyp(it.x - c.x, it.z - c.z); if (d < 7 && d * 1.100 < b) { b = d * 1.100; tx = it.x; tz = it.z; } } for (const o of cars) if (o !== c && o.alive && !o.fall) { const d = hyp(o.x - c.x, o.z - c.z), ed = hyp(o.x, o.z); const v = d - (ed > d0 ? 2.500 * s : 0) - (o.id === this.king ? 3 : 0) + (o.big > 0 ? 5 : 0) + (o.you ? 1.200 : 0); if (v < b) { b = v; hunt = o; tx = o.x + o.vx * .25 * s; tz = o.z + o.vz * .25 * s; } } if (b > 9 + s * 3) { tx = tz = 0; hunt = null; } if (hunt) { if (t > (c.mt || 0)) { c.mt = t + 1.500 + r() * 3; c.mood = r() < .55 ? 1 : 0; const q = r() * Math.PI * 2, R = r() * r() * Math.max(2, 13 - t * .22); c.wx = Math.cos(q) * R; c.wz = Math.sin(q) * R; } if (c.mood) { const near = hyp(hunt.x - c.x, hunt.z - c.z) < 2.800; if (!near) { hunt = null; tx = c.wx; tz = c.wz; } } } }
    let a = Math.atan2(tz - c.z, tx - c.x) + (r() - .5) * (1 - s) * .8; const sp = hyp(c.vx, c.vz), look = 2.200 + sp * .3, ok = q => { const x = Math.cos(q), z = Math.sin(q), e = this.k === 1 ? .55 : .28; return this.solid(c.x + x * look, c.z + z * look) && this.solid(c.x + x * 1.300 + c.vx * e, c.z + z * 1.300 + c.vz * e); };
    let slow = 1; if (r() < .55 + s * .45 && !ok(a)) { let f = null; for (const q of [.5, -.5, 1, -1, 1.500, -1.500, 2.200, -2.200, 3.100]) if (ok(a + q)) { f = a + q; break; } if (f != null) a = f; else a = Math.atan2(-c.z, -c.x); hunt = null; if (sp > 7) slow = .3; }
    if (this.wind.on && s > .5) { const x = Math.cos(a) - this.wind.x * .4, z = Math.sin(a) - this.wind.z * .4; a = Math.atan2(z, x); }
    I.x = Math.cos(a) * slow; I.z = Math.sin(a) * slow;
    if (hunt && c.cd <= 0) { const dx = hunt.x - c.x, dz = hunt.z - c.z, d = hyp(dx, dz) || 1, al = (Math.cos(c.a) * dx + Math.sin(c.a) * dz) / d; if (d < 5.500 && al > .95 - (1 - s) * .1 && r() < .12 + s * .3) { const q = this.solid(c.x + Math.cos(c.a) * 4, c.z + Math.sin(c.a) * 4) || r() < (1 - s) * .5; if (q) I.ram = true; } }
  }
  // finish without drawing (you're out and want the result)
  finish() { this.auto = true; let n = 0; while (!this.over && n++ < 60 * 120) { this.step(1 / 60); this.ev.length = 0; } for (const c of this.cars) if (!c.place) c.place = 1; }
  points(c) { return (c.place === 1 ? 40 : c.place === 2 ? 34 : c.place === 3 ? 30 : Math.max(0, 31 - c.place)) + c.ko * 6 + Math.floor(c.king * 2); }
}
