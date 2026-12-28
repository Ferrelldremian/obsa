// Getaway: the rules. Everything lives on the road: s = metres along it, x = metres from the middle (left is minus). We drive on the left, oncoming traffic is on the right.
// No drawing in here, so it can be tested without a screen
export const HALF = 8.4, HOUSE = 1400, EXIT = 13.2, LANES = [-5.700, -1.900, 1.900, 5.700];
export const UP = { engine: "Engine", armour: "Armour", tyres: "Tyres", nitro: "Nitro", bag: "Bag zip" }, UPD = { engine: "Faster", armour: "Take more hits", tyres: "Turn quicker", nitro: "Bigger tank", bag: "Drop less cash" }, PRICE = [2500, 7000, 18000, 45000, 100000];
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sgn = Math.sign, abs = Math.abs;
// ---------- the road: a bendy mountain highway that never ends ----------
export class Road {
  constructor(seed) { this.r = rng(seed); this.D = 4; this.p = [{ x: 0, y: 0, z: 0, a: 0, k: 0, g: 0 }]; this.k = 0; this.kt = 0; this.g = 0; this.gt = 0; this.n = 0; this.m = 0; }
  need(s) { const D = this.D, r = this.r; while (this.p.length * D < s + 40) { const q = this.p[this.p.length - 1], at = this.p.length * D; if (--this.n <= 0) { this.n = 18 + r() * 40 | 0; const st = r() < .3 || at < 160; this.kt = st ? 0 : (r() < .5 ? -1 : 1) * (.002 + r() * .0068); } if (--this.m <= 0) { this.m = 25 + r() * 40 | 0; this.gt = (r() - .5) * .11; } this.k += (this.kt - this.k) * .09; this.g += (this.gt - this.g) * .06; const a = q.a + this.k * D; this.p.push({ x: q.x + Math.cos(a) * D, z: q.z + Math.sin(a) * D, y: q.y + this.g * D, a, k: this.k, g: this.g }); } }
  at(s, o = {}) { s = Math.max(0, s); this.need(s); const f = s / this.D, i = f | 0, t = f - i, a = this.p[i], b = this.p[i + 1]; o.x = a.x + (b.x - a.x) * t; o.y = a.y + (b.y - a.y) * t; o.z = a.z + (b.z - a.z) * t; o.a = a.a + (b.a - a.a) * t; o.k = a.k + (b.k - a.k) * t; o.g = a.g + (b.g - a.g) * t; return o; }
}
export const tunnel = s => { const k = Math.floor(s / 1400), a = k * 1400 + 560; return k >= 0 && s > a && s < a + 240; };
const KIND = { car: [2.200, .95, 1], hatch: [1.950, .92, .9], lorry: [4.300, 1.250, 4], van: [2.900, 1.150, 2.600], cop: [2.300, .97, 1.050], suv: [2.500, 1.080, 1.900], block: [2.300, .97, 1.300] };   // half length, half width, weight

export class Run {
  constructor(seed, up = {}) {
    this.up = { engine: 0, armour: 0, tyres: 0, nitro: 0, bag: 0, ...up }; this.road = new Road(seed); this.r = rng(seed + 5); this.ev = []; this.t = 0; this.cars = []; this.id = 1; this.over = false; this.houses = 0; this.total = 0; this.bestBank = 0; this.stats = { ko: 0, vans: 0, near: 0 };
    this.p = { s: 30, x: -1.900, v: 30, vx: 0, yaw: 0, hp: 100, nitro: 60, boost: false, flat: 0, L: 2.150, W: .95, m: 1.250, inv: 0 }; this.in = { steer: 0, nitro: false, brake: false }; this.bag = 0; this.mult = 1; this.next = HOUSE; this.since = 0; this.tT = 0; this.cT = 5; this.vT = 280; this.bT = 700; this.spikes = []; this.slowT = 0; this.stuck = 0; for (let i = 0; i < 9; i++) this.traffic(70 + i * 28);
  }
  get heat() { return clamp(1 + Math.floor(this.since / 750), 1, 6); }
  get top() { const p = this.p; return (53 + this.up.engine * 2.600 + (p.boost ? 17 : 0)) * (p.flat > 0 ? .72 : 1); }
  get tank() { return 100 + this.up.nitro * 25; }
  add(k, s, x, v, o = {}) { const [L, W, m] = KIND[k], c = { id: this.id++, k, s, x, v, vx: 0, yaw: 0, L, W, m, hp: 1, tx: x, dead: 0, spin: 0, y: 0, vy: 0, hue: this.r(), ...o }; this.cars.push(c); return c; }
  traffic(d) { const r = this.r, i = r() * 4 | 0, own = i < 2, s = this.p.s + d; if (this.cars.some(c => abs(c.s - s) < 15 && abs(c.x - LANES[i]) < 3)) return; const k = r(); this.add(k < .16 ? "lorry" : k < .5 ? "hatch" : "car", s, LANES[i], own ? 21 + r() * 7 + (i ? 4 : 0) : -(22 + r() * 6)); }
  earn(n, why, x, s) { n = Math.round(n * this.mult); this.bag += n; this.ev.push({ e: "cash", n, why, x, s }); }
  hurt(d, f = 1, why = "") { const p = this.p; if (p.inv > 0) return; p.hp -= d * (1 - this.up.armour * .11); const n = Math.min(this.bag, Math.round(this.bag * (.035 + d * .0032) * f * (1 - this.up.bag * .14))); this.bag -= n; if (n > 0) this.ev.push({ e: "drop", n }); this.ev.push({ e: "hurt", d }); p.inv = .25; if (p.hp <= 0 && !this.over) { this.over = true; this.why = why || "Your car is wrecked"; this.ev.push({ e: "busted", lost: this.bag }); } }
  wreck(c, by, dir = 0) { if (c.dead) return; const p0 = this.p; c.dead = .01; c.spin = (this.r() - .5) * 9 + dir * 4; c.vy = 4.500 + this.r() * 3; c.y = .1; c.vx += dir * 5; this.ev.push({ e: "wreck", c, by }); if (by) { const cop = c.k === "cop" || c.k === "suv" || c.k === "block"; if (cop) { this.stats.ko++; p0.hp = Math.min(100, p0.hp + 6); this.earn(c.k === "suv" ? 700 : 450, "TAKEDOWN", c.x, c.s); this.p.nitro = Math.min(this.tank, this.p.nitro + 30); this.slowT = .4; } else if (c.k === "van") { this.stats.vans++; this.earn(1500, "VAN CRACKED", c.x, c.s); this.slowT = .4; this.p.nitro = Math.min(this.tank, this.p.nitro + 25); } } }
  bank() { const n = Math.floor(this.bag); this.total += n; const best = n > this.bestBank; if (best) this.bestBank = n; this.houses++; this.ev.push({ e: "bank", n, best, mult: this.mult }); this.bag = 0; this.mult = 1; this.since = 0; this.p.hp = 100; this.p.flat = 0; this.p.nitro = Math.max(this.p.nitro, 60); this.next += HOUSE; this.parked = true; this.cars = this.cars.filter(c => !["cop", "suv", "block"].includes(c.k)); this.spikes = []; }
  leave() { const p = this.p; this.parked = false; p.x = -5.700; p.vx = 0; p.v = 26; p.inv = 2; this.cT = 5; this.bT = 700; this.cars = this.cars.filter(c => abs(c.s - p.s) > 45); }
  step(dt) {
    if (this.parked) return; this.t += dt; const { p, r, up } = this, I = this.in, q = this._q = this.road.at(p.s, this._q || {}), ds0 = p.s;
    // your car
    p.inv -= dt; p.flat -= dt; p.boost = !this.over && I.nitro && p.nitro > 0 && !(p.lock > 0); p.lock = (p.lock || 0) - dt; if (p.boost) { p.nitro -= 34 * dt; if (p.nitro <= 0) { p.nitro = 0; p.lock = 1; } } else p.nitro = Math.min(this.tank, p.nitro + 3.500 * dt);
    if (this.over) { p.v *= Math.exp(-1.300 * dt); p.vx *= Math.exp(-2 * dt); p.yaw += dt * (p.v > 4 ? 2.600 : 0); }
    else { const T = this.top; if (I.brake) p.v = Math.max(9, p.v - 30 * dt); else p.v += (p.v < T ? Math.min(p.boost ? 30 : 13 + up.engine, (T - p.v) * 1.600 + 1) : Math.max(-12, (T - p.v) * 1.200)) * dt; const g = clamp(p.v / 42, .45, 1.120) * (p.flat > 0 ? .6 : 1); p.vx += (clamp(I.steer, -1, 1) * (11 + up.tyres * 1.100) * g - p.vx) * Math.min(1, (6 + up.tyres) * dt); p.vx -= q.k * p.v * p.v * .55 * dt; p.yaw += (p.vx / Math.max(14, p.v) * 1.500 - p.yaw) * Math.min(1, 12 * dt); }
    p.s += p.v * dt; p.x += p.vx * dt; this.since += p.v * dt;
    // the way into the safe house opens on the left
    const S = this.next, open = p.s > S - 130 && p.s < S + 14, wl = open ? -EXIT : -HALF;
    for (const [w, d] of [[wl + p.W, -1], [HALF - p.W, 1]]) if (d < 0 ? p.x < w : p.x > w) { const h = abs(p.vx); p.x = w; if (h > 7.500) this.hurt(4 + h * .4); if (h > 1.500) this.ev.push({ e: "scrape", d, h }); p.vx = -p.vx * .25; p.v -= (h > 3 ? 14 : 7) * dt; }
    if (!this.over && p.s > S - 45 && p.s < S + 10 && p.x < -HALF - .4) return this.bank();
    if (p.s > S + 14) { this.next += HOUSE; this.mult++; this.ev.push({ e: "missed", mult: this.mult }); if (p.x < -HALF + p.W) p.x = -HALF + p.W; }
    if (!this.over) this.bag += p.v * dt * 1 * this.mult;
    this.spawn(dt, p.s - ds0);
    for (const c of this.cars) this.drive(c, dt);
    this.bumps(dt);
    for (const k of this.spikes) if (!k.hit && abs(p.s - k.s) < 2.500 && p.x + p.W > k.a && p.x - p.W < k.b) { k.hit = 1; p.flat = 5; this.hurt(8); this.ev.push({ e: "spikes" }); }
    this.spikes = this.spikes.filter(k => k.s > p.s - 40);
    this.cars = this.cars.filter(c => c.s > p.s - 75 && c.s < p.s + 420 && c.dead < 3.500);
  }
  spawn(dt, ds) {
    const { p, r } = this, H = this.heat; if (this.over) return;
    if ((this.tT -= ds) <= 0) { this.tT = 24 + r() * 30; this.traffic(255 + r() * 40); }
    if ((this.vT -= ds) <= 0) { this.vT = 480 + r() * 320; this.add("van", p.s + 210, LANES[r() * 2 | 0], 27, { hp: 2 }); this.ev.push({ e: "van" }); }
    const cops = this.cars.filter(c => (c.k === "cop" || c.k === "suv") && !c.dead).length, want = [1, 2, 2, 3, 3, 4][H - 1];
    if ((this.cT -= dt) <= 0 && cops < want && this.t > 6) { this.cT = [5, 4, 3.500, 3, 2.500, 2][H - 1]; const suv = H >= 3 && r() < .2 + H * .05, x = LANES[r() * 3 | 0]; this.add(suv ? "suv" : "cop", p.s - 48, x, p.v + 8, { hp: suv ? 3 : 2, mode: 0, think: 0, side: r() < .5 ? -1 : 1, bold: .4 + r() * .4 + H * .05 }); this.ev.push({ e: "cop", suv }); }
    if (H >= 3 && (this.bT -= ds) <= 0) { const s = p.s + 330, clear = abs(s - this.next) > 170 && !tunnel(s); if (!clear) this.bT = 60; else { this.bT = 620 + r() * 500 - H * 30; if (H >= 4 && r() < .5) { const w = 7.500 + r() * 2, a = r() < .5 ? -HALF : HALF - w; this.spikes.push({ s, a, b: a + w }); this.ev.push({ e: "warn", t: "SPIKES AHEAD", d: a < -HALF + .1 ? 1 : -1 }); } else { const gap = r() * 4 | 0; LANES.forEach((x, i) => { if (i !== gap) this.add("block", s + (i % 2) * 1.500, x, 0, { yaw: (r() < .5 ? 1 : -1) * 1.250, W: 1.550, L: 1.500 }); }); this.cars = this.cars.filter(c => c.k === "block" || abs(c.s - s) > 30 || c.dead); this.ev.push({ e: "warn", t: "ROADBLOCK", d: LANES[gap] < 0 ? -1 : 1 }); } } }
  }
  drive(c, dt) {
    const { p, r } = this; if (c.dead) { c.dead += dt; c.s += c.v * dt; c.v *= Math.exp(-1.100 * dt); c.x = clamp(c.x + c.vx * dt, -HALF + .8, HALF - .8); c.vx *= Math.exp(-1.500 * dt); c.yaw += c.spin * dt; c.spin *= Math.exp(-.9 * dt); c.vy -= 22 * dt; c.y += c.vy * dt; if (c.y < 0) { c.y = 0; c.vy = -c.vy * .35; } return; }
    if (c.k === "block") return;
    if (c.k === "cop" || c.k === "suv") {
      const ds = p.s - c.s, dx = p.x - c.x; c.think -= dt; if (c.think <= 0) { c.think = .8 + r() * 1.200; c.mode = this.over ? 3 : abs(ds) < 9 && r() < c.bold ? 1 : r() < .25 ? 2 : 0; if (r() < .3) c.side *= -1; }
      // 0 pull up next to you, 1 ram sideways, 2 get in front and brake, 3 hang back
      const off = c.mode === 1 ? 0 : c.mode === 2 ? -9 : c.mode === 3 ? 14 : .5; let tv = p.v + clamp((ds - off) * 1.500, -16, c.k === "suv" ? 13 : 16); tv = Math.min(tv, 82); c.v += clamp(tv - c.v, -26 * dt, 17 * dt); let tx = c.mode === 1 && abs(ds) < 4.500 ? p.x : p.x + c.side * 3.300; if (c.mode === 2 && ds < -4) tx = p.x; if (abs(tx) > HALF - 1.200) { tx = p.x - c.side * 3.300; }
      if (ds > 7) for (const o of this.cars) if (o !== c && !o.dead && o.s > c.s && o.s - c.s < 34 && abs(o.x - c.x) < 2.200) { tx = o.x + (o.x > c.x ? -3.600 : 3.600); if (abs(tx) > HALF - 1) tx = o.x - sgn(tx) * 3.600; break; }
      const w = c.mode === 1 && abs(ds) < 4.500 ? 7.500 + this.heat * .4 : 5; c.vx += (clamp((tx - c.x) * 2.200, -w, w) - c.vx) * Math.min(1, 5 * dt); if (c.stun > 0) { c.stun -= dt; c.v -= 8 * dt; }
      c.x += c.vx * dt; c.s += c.v * dt; c.yaw += (c.vx / Math.max(14, c.v) * 1.500 - c.yaw) * Math.min(1, 10 * dt); if (abs(c.x) > HALF - c.W) { const h = abs(c.vx); c.x = sgn(c.x) * (HALF - c.W); if (c.shoved > 0 && h > 3.200) this.wreck(c, true, -sgn(c.x)); c.vx *= -.3; } c.shoved = (c.shoved || 0) - dt; return;
    }
    // everybody else keeps their lane and slows for the car in front
    let tv = c.v0 = c.v0 || c.v; for (const o of this.cars) if (o !== c && !o.dead && abs(o.x - c.x) < 2 && sgn(o.v || c.v) === sgn(c.v)) { const d = (o.s - c.s) * sgn(c.v); if (d > 0 && d < 16) tv = Math.min(abs(tv), abs(o.v)) * sgn(c.v); } c.v += (tv - c.v) * Math.min(1, 2.500 * dt); c.vx *= Math.exp(-4 * dt); c.vx += (c.tx - c.x) * 2 * dt; c.x = clamp(c.x + c.vx * dt, -HALF + c.W, HALF - c.W); c.s += c.v * dt; c.yaw = c.v < 0 ? Math.PI : c.vx * .03;
  }
  bumps(dt) {
    const { p } = this, L = this.cars;
    for (const c of L) {
      const ds = c.s - p.s, dx = c.x - p.x, hl = p.L + c.L, hw = p.W + c.W; if (c.dead || this.over) continue;
      const cop = c.k === "cop" || c.k === "suv";
      if (abs(ds) < hl && abs(dx) < hw) {
        const ox = hw - abs(dx), os = hl - abs(ds), rel = p.v - c.v;
        if (os < 1.300 + abs(rel) * dt * 1.500 && os * .8 < ox) {   // nose to tail
          const fr = ds > 0, h = fr ? rel : -rel; if (h > 0) { if (fr) { const J = h * (cop || c.k === "van" ? .9 : 1.100); if (c.v < 0) { this.hurt(24, 1.200, "Head-on crash"); p.v *= .35; this.wreck(c, false, sgn(dx) || 1); } else if (c.k === "block") { this.hurt(20, 1, "You hit a roadblock"); p.v *= .55; this.wreck(c, true, sgn(dx) || 1); } else { const hard = h > (p.boost ? 8 : 14); if (c.k === "van" || cop) { c.hp -= hard || p.boost ? 2 : h > 5 ? 1 : 0; this.hurt(h > 16 && !p.boost ? 6 : 1.500, .5); p.v = Math.max(c.v - 1, p.v - J * .45); c.v += J * .5; if (c.hp <= 0) this.wreck(c, true, sgn(dx) || 1); } else { this.hurt(h > 14 ? 5 + h * .2 : 2, 1, "You hit the traffic"); p.v = Math.max(c.v - 2, p.v - J * .75); c.v += J * .5; if (h > 12) this.wreck(c, false, sgn(dx) || 1); } } this.ev.push({ e: "hit", h, x: (p.x + c.x) / 2, s: p.s + p.L }); } else { if (cop) { this.hurt(2 + h * .2); p.v += h * .3; c.v -= h * .8; c.think = Math.min(c.think, .2); } else p.v += h * .2, c.v -= h * .8; this.ev.push({ e: "hit", h, x: (p.x + c.x) / 2, s: p.s - p.L }); } }
          if (!c.dead) c.s = p.s + (fr ? 1 : -1) * (hl + .02);
        } else {   // side by side
          const d = sgn(dx) || 1, vn = (p.vx - c.vx) * d; const T = p.m + c.m; p.x -= d * ox * c.m / T; c.x += d * ox * p.m / T; if (vn > 0) { const mine = p.vx * d, his = -c.vx * d, J = vn * 1.500 * p.m * c.m / T; p.vx -= d * J / p.m; c.vx += d * J / c.m; const h = vn; if (c.v < 0) { this.hurt(10, 1, "Head-on crash"); p.v *= .8; this.wreck(c, false, d); } else if (cop) { if (mine > his * .8 && mine > 2.200) { c.vx += d * (2.500 + mine * .5) * (p.boost ? 1.500 : 1); c.shoved = .9; c.stun = .5; c.hp -= p.boost ? 1.500 : h > 6 ? 1 : .5; if (c.hp <= 0) this.wreck(c, true, d); } else if (his > 2.500) { this.hurt(1.500 + his * .5 * (c.k === "suv" ? 1.500 : 1)); p.vx -= d * 2.500; } } else if (c.k === "van") { c.hp -= h > 5 ? 1 : .5; this.hurt(1, .3); if (c.hp <= 0) this.wreck(c, true, d); } else if (c.k === "block") { this.hurt(12); this.wreck(c, true, d); } else { this.hurt(h > 5 ? 4 : 1.500, .8); c.vx += d * 2; if (h > 7) this.wreck(c, false, d); } if (h > 1.500) this.ev.push({ e: "hit", h: h * 2, x: (p.x + c.x) / 2, s: (p.s + c.s) / 2 }); }
        }
      } else if (!cop && c.k !== "block" && !c.near && ds < 0 && ds > -6 && abs(dx) < hw + 1.250 && p.v > 38) { c.near = 1; const on = c.v < 0; this.stats.near++; this.earn(on ? 120 : 50, on ? "ONCOMING" : "CLOSE", c.x, c.s); p.nitro = Math.min(this.tank, p.nitro + (on ? 16 : 9)); }
    }
    // police and traffic get in each other's way
    for (let i = 0; i < L.length; i++) { const a = L[i]; if (a.dead) continue; const ca = a.k === "cop" || a.k === "suv"; for (let j = i + 1; j < L.length; j++) { const b = L[j]; if (b.dead) continue; const cb = b.k === "cop" || b.k === "suv"; if (!ca && !cb) continue; const ds = b.s - a.s, dx = b.x - a.x; if (abs(ds) > a.L + b.L || abs(dx) > a.W + b.W) continue; if (ca && cb) { const d = sgn(dx) || 1, o = (a.W + b.W - abs(dx)) / 2; a.x -= d * o; b.x += d * o; a.vx -= d; b.vx += d; continue; } const c = ca ? a : b, o = ca ? b : a, h = abs(c.v - o.v); const near = abs(c.s - p.s) < 45; if (h > 10) { this.wreck(c, near && c.shoved > 0, sgn(c.x - o.x) || 1); if (o.k !== "block") this.wreck(o, false, sgn(o.x - c.x) || -1); } else { c.v = Math.min(c.v, o.v - 1); c.x += (sgn(c.x - o.x) || 1) * .1; } } }
  }
}
