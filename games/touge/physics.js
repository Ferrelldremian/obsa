// Car physics. Two axles, tyres with a real grip limit shared between turning and
// driving, weight that moves under braking, an engine with gears, and rear-wheel drive.
import { clamp, smooth, locate, lateral } from './track.js';

// m kg, L wheelbase, wf share of weight on the front, h height of the weight, tq torque in Nm, fin final gear, R wheel, mu grip
export const CARS = {
  kitsune: { name: 'Kitsune 16', jp: '狐', type: 'Old coupe', snd: 'four', about: 'Light and low on power. Easy to throw around.', m: 960, L: 2.4, wf: 0.53, h: 0.46, len: 4.1, wid: 1.63,
    tq: 172, red: 7800, gears: [3.59, 2.02, 1.38, 1.0, 0.86], fin: 4.6, R: 0.29, mu: 1.0, rear: 0.94, turbo: 0, hp: 165, colors: ['#e9e7e0', '#b3261e', '#2f4a3a', '#1d1f24'] },
  tsubame: { name: 'Tsubame S', jp: '燕', type: 'Turbo coupe', snd: 'four', about: 'The balanced one. A good first car.', m: 1240, L: 2.53, wf: 0.54, h: 0.47, len: 4.45, wid: 1.73,
    tq: 330, red: 7200, gears: [3.32, 1.9, 1.31, 1.0, 0.76], fin: 4.08, R: 0.31, mu: 1.06, rear: 0.95, turbo: 1, hp: 290, colors: ['#1f5fae', '#d9dadc', '#6c1f7a', '#c6521a'] },
  hayate: { name: 'Hayate R', jp: '疾風', type: 'Rotary sports car', snd: 'rotary', about: 'High-revving. Sharp and nervous.', m: 1230, L: 2.42, wf: 0.5, h: 0.44, len: 4.29, wid: 1.76,
    tq: 345, red: 8400, gears: [3.48, 2.02, 1.39, 1.0, 0.72], fin: 4.3, R: 0.31, mu: 1.1, rear: 0.94, turbo: 1, hp: 350, colors: ['#e0b400', '#8c1518', '#e6e7ea', '#14233f'] },
  oni: { name: 'Oni GT', jp: '鬼', type: 'Grand tourer', snd: 'six', about: 'Big straight-six. Heavy, wild, endless smoke.', m: 1480, L: 2.6, wf: 0.54, h: 0.49, len: 4.62, wid: 1.84,
    tq: 560, red: 7000, gears: [3.1, 1.85, 1.3, 1.0, 0.79], fin: 3.6, R: 0.33, mu: 1.12, rear: 0.94, turbo: 1, hp: 510, colors: ['#c9ccd1', '#33363c', '#0f3d2e', '#d8d2c4'] },
  umi: { name: 'Umi Roadster', jp: '海', type: 'Open two-seater', snd: 'four', about: 'Roof off. Small, light and very friendly.', m: 990, L: 2.27, wf: 0.51, h: 0.43, len: 3.97, wid: 1.68,
    tq: 205, red: 7400, gears: [3.14, 1.89, 1.33, 1.0, 0.81], fin: 4.7, R: 0.29, mu: 1.02, rear: 0.93, turbo: 0, hp: 185, colors: ['#1c6f73', '#a51d23', '#e9e7e0', '#274069'] },
  suzume: { name: 'Suzume K', jp: '雀', type: 'Tiny kei sports car', snd: 'kei', about: 'Smaller than anything else here. Tuned far past its limit.', m: 740, L: 2.28, wf: 0.47, h: 0.42, len: 3.4, wid: 1.48,
    tq: 158, red: 9000, gears: [3.4, 2.1, 1.5, 1.15, 0.92], fin: 5.4, R: 0.27, mu: 1.0, rear: 0.93, turbo: 1, hp: 140, colors: ['#d8432b', '#e3c21f', '#e8e8e6', '#3b7d4a'] },
  daiku: { name: 'Daiku Truck', jp: '大工', type: 'Kei truck', snd: 'kei', about: 'A carpenter\'s truck with a silly engine and tools rolling round the back.', m: 860, L: 2.05, wf: 0.56, h: 0.52, len: 3.4, wid: 1.48,
    tq: 190, red: 8200, gears: [3.5, 2.05, 1.42, 1.08, 0.88], fin: 5.0, R: 0.27, mu: 0.98, rear: 0.95, turbo: 1, hp: 160, colors: ['#e6e6e1', '#5d86a8', '#7a8f5a', '#d9a520'] },
  okami: { name: 'Okami 4', jp: '狼', type: 'Four-door sedan', snd: 'six', about: 'Long wheelbase. Slow to swing, easy to hold.', m: 1390, L: 2.68, wf: 0.54, h: 0.5, len: 4.72, wid: 1.76,
    tq: 420, red: 7200, gears: [3.25, 1.95, 1.31, 1.0, 0.76], fin: 3.9, R: 0.32, mu: 1.07, rear: 0.94, turbo: 1, hp: 380, colors: ['#5a2d82', '#f0efea', '#8d9298', '#16181c'] },
  taka: { name: 'Taka Wagon', jp: '鷹', type: 'Estate', snd: 'six', about: 'Room for spare tyres. The tail swings wide.', m: 1520, L: 2.72, wf: 0.52, h: 0.53, len: 4.8, wid: 1.76,
    tq: 430, red: 6900, gears: [3.25, 1.95, 1.31, 1.0, 0.76], fin: 3.9, R: 0.32, mu: 1.06, rear: 0.93, turbo: 1, hp: 360, colors: ['#23503f', '#b9bdc2', '#7b2430', '#e9e7e0'] },
  hibana: { name: 'Hibana MR', jp: '火花', type: 'Mid-engine wedge', snd: 'four', about: 'Engine behind you. Turns in fast and bites back.', m: 1210, L: 2.42, wf: 0.44, h: 0.42, len: 4.2, wid: 1.72,
    tq: 340, red: 7600, gears: [3.23, 1.91, 1.32, 1.0, 0.78], fin: 4.2, R: 0.31, mu: 1.1, rear: 0.98, turbo: 1, hp: 320, colors: ['#c4161c', '#111317', '#e5e6e8', '#e07b12'] },
  kuma: { name: 'Kuma V8', jp: '熊', type: 'Luxury saloon', snd: 'v8', about: 'Two tonnes of leather and torque. Slides like a boat.', m: 1780, L: 2.85, wf: 0.54, h: 0.54, len: 5.02, wid: 1.85,
    tq: 590, red: 6400, gears: [3.0, 1.8, 1.27, 1.0, 0.74], fin: 3.7, R: 0.34, mu: 1.08, rear: 0.93, turbo: 0, hp: 450, colors: ['#15171b', '#e9e8e3', '#4b1c24', '#34495e'] },
  ryujin: { name: 'Ryujin W', jp: '龍神', type: 'Widebody', snd: 'six', about: 'The monster. Huge grip until you ask for smoke.', m: 1420, L: 2.62, wf: 0.52, h: 0.45, len: 4.56, wid: 1.96,
    tq: 690, red: 7600, gears: [2.9, 1.78, 1.28, 1.0, 0.8], fin: 3.7, R: 0.34, mu: 1.22, rear: 0.93, turbo: 1, hp: 680, colors: ['#e7e8ea', '#d1206a', '#1b1d22', '#2196a8'] },
};
export const HELP = { easy: { cs: 0.96, hold: 1, lim: 0.72 }, sport: { cs: 0.95, hold: 0.82, lim: 0.84 }, real: { cs: 0.86, hold: 0.3, lim: 1.0 } };

const G = 9.81, C = 1.35, B = 2.32, IDLE = 950;
const grip = s => Math.sin(C * Math.atan(B * s));   // rises to 1 at the limit, falls off when sliding

export class Car {
  constructor(id, track) {
    this.id = id; this.s = CARS[id]; this.T = track; const s = this.s;
    this.a = s.L * (1 - s.wf); this.b = s.L * s.wf; this.Iz = s.m * this.a * this.b * 1.12;
    this.place(track.start - 8);
  }
  place(i, lat = 0) {
    const T = this.T; i = clamp(Math.round(i), 3, T.n - 4); this.i = i; this.yaw = T.h[i];
    this.x = T.x[i] + Math.cos(T.h[i]) * lat; this.z = T.z[i] - Math.sin(T.h[i]) * lat;
    this.vx = this.vy = this.r = this.w = 0; this.gear = 0; this.rpm = IDLE; this.steer = 0; this.ax = this.ay = 0; this.shift = 0; this.lim = 0;
    this.slipF = this.slipR = this.spin = 0; this.hit = 0; this.hitX = this.hitZ = 0; this.boost = 0; this.beta = 0; this.wind = this.kick = 0; this.lat = lat; this.rev = false; this.off = 0; this.load = 0;
  }
  get speed() { return Math.hypot(this.vx, this.vy); }
  step(dt, inp, env) {
    const s = this.s, H = env.help, T = this.T, m = s.m, sp = this.speed;
    const vlat = this.vy + this.a * this.r, dirF = this.vx > 0.5 || sp > 3 ? Math.atan2(vlat, Math.max(Math.abs(this.vx), 2)) : 0;
    this.beta = sp > 2 ? Math.atan2(this.vy, this.vx) : 0;
    // front wheels like to follow the direction of travel (caster), the driver turns against that
    const want = clamp(inp.steer * (0.13 + 0.5 / (1 + sp / 9)) + (this.vx > 0 ? H.cs * dirF * smooth(3, 9, sp) : 0), -0.84, 0.84);
    this.steer += clamp(want - this.steer, -dt * 7.5, dt * 7.5);
    // load on each axle
    const tr = clamp(this.ax * s.h / s.L, -3.2, 3.2), Ff = m * (G * s.wf - tr), Fr = m * (G * (1 - s.wf) + tr);
    const mu = s.mu * env.grip * (1 - 0.3 * this.off), muR = mu * s.rear;
    // front axle
    const cs = Math.cos(this.steer), sn = Math.sin(this.steer), fx = this.vx * cs + vlat * sn, fy = -this.vx * sn + vlat * cs;
    const brake = this.rev ? 0 : inp.brake; let sx = -brake * 0.92 * clamp(fx * 1.5, -1, 1), sy = -fy / Math.max(Math.abs(fx), 3.5) / 0.125, q = Math.hypot(sx, sy) || 1e-6;
    const F1 = mu * Ff * grip(q) / q; const Fwx = F1 * sx, Fwy = F1 * sy; this.slipF = q;
    // engine, clutch and gearbox: the engine spins on its own, the clutch rubs it up to the speed of the wheels
    const ratio = s.gears[this.gear] * s.fin * (this.rev ? -0.9 : 1), ar = Math.abs(ratio), RAD = 9.549, Ie = 0.1 + s.tq * 0.00022; this.shift = Math.max(0, this.shift - dt);
    const gas = this.rev ? inp.brake * 0.6 : inp.gas, foot = inp.clutch || 0, open = inp.hand > 0.3 || this.shift > 0;
    if (this.rpm > s.red) this.lim = 0.045; this.lim = Math.max(0, this.lim - dt); const cut = this.lim > 0;
    const u = this.rpm / s.red; this.boost += ((s.turbo && gas > 0.5 && u > 0.35 ? 1 : 0) - this.boost) * dt * (gas > 0.5 ? 2.6 : 9);
    const curve = Math.max(0.25, 1 - 1.5 * (u - 0.68) ** 2 - (u < 0.4 ? (0.4 - u) * 0.9 : 0)) * (s.turbo ? 0.72 + 0.28 * this.boost : 1); this.load = cut ? 0 : gas;
    const idle = clamp((IDLE - this.rpm) / 160, 0, 1) * s.tq * 0.4, Tg = (cut ? 0 : gas * s.tq * curve) + idle - (1 - gas) * s.tq * (0.1 + 0.1 * u);
    // it never stalls: the clutch slips by itself when the engine would drop too low
    const wr = this.w * Math.sign(ratio), biteAt = IDLE + 150 + gas * 1500, bite = (open ? 0 : 1 - foot) * smooth(IDLE * 0.96, biteAt, Math.max(this.rpm, wr * ar * RAD));
    let e = this.rpm / RAD; const Iw = 2.6, slip = e - wr * ar, lock = (slip / dt + Tg / Ie) / (1 / Ie + ar * ar / Iw), cap = s.tq * 2.3 * bite, Tc = clamp(lock, -cap, cap);
    e += dt * (Tg - Tc) / Ie; if (e < 0) e = 0; this.rpm = Math.min(e * RAD, s.red * 1.04);
    if (foot > 0.5 && sp > 6) this.wind = Math.max(0, slip * RAD); else if (this.wind > 0) { if (this.wind > 900) this.kick = 0.7; this.wind = 0; } this.kick = Math.max(0, (this.kick || 0) - dt);
    // rear axle: wheel speed, spin and slide
    const vr = this.vy - this.b * this.r, D = Math.max(Math.abs(this.vx), 4), slipV = this.w * s.R - this.vx;
    sx = slipV / D / 0.115; sy = -vr / D / 0.135; q = Math.hypot(sx, sy) || 1e-6; const F2 = muR * Fr * grip(q) / q; this.slipR = q;
    const S = F2 / (D * 0.115), Ilock = Iw + (Math.abs(lock) < cap ? Ie * ar * ar : 0);
    // when the clutch holds, engine and wheels turn as one heavy flywheel
    const drive = Math.abs(lock) < cap ? Tg * ar * 0.92 : Tc * ar * 0.92; let w = (this.w + dt / Ilock * (drive * Math.sign(ratio) + S * s.R * this.vx)) / (1 + dt / Ilock * S * s.R * s.R);
    const bt = dt / Ilock * (brake * m * 1.5 + inp.hand * 5200 + 14); w = Math.abs(w) < bt ? 0 : w - Math.sign(w) * bt;
    if (Math.abs(lock) < cap && bite > 0.99) this.rpm = Math.min(Math.max(0, w * Math.sign(ratio)) * ar * RAD, s.red * 1.04);
    this.w = w; const Frx = S * (w * s.R - this.vx), Fry = F2 * sy; this.spin = (w * s.R - this.vx);
    // sum up
    const drag = 0.44 * sp + 9 + this.off * 95;
    let X = Fwx * cs - Fwy * sn + Frx - drag * this.vx, Y = Fwx * sn + Fwy * cs + Fry - drag * this.vy;
    let M = this.a * (Fwx * sn + Fwy * cs) - this.b * Fry;
    if (H.hold && this.vx > 2) { // driving help: catches the car before it spins
      const over = Math.abs(this.beta) - H.lim; if (over > 0) M += this.Iz * Math.sign(this.beta) * over * 26 * H.hold - this.Iz * this.r * 2.2 * H.hold * Math.min(1, over * 5);
      M -= this.Iz * this.r * 0.55 * H.hold;
    }
    const ax = X / m, ay = Y / m; this.ax += (ax - this.ax) * dt * 9; this.ay += (ay - this.ay) * dt * 9;
    const sl = -G * T.grade[this.i], da = T.h[this.i] - this.yaw;  // gravity pulls down the slope
    const vx = this.vx + dt * (ax + this.r * this.vy + sl * Math.cos(da)), vy = this.vy + dt * (ay - this.r * this.vx + sl * Math.sin(da));
    this.vx = vx; this.vy = vy; this.r += dt * M / this.Iz;
    if (sp < 0.6 && inp.gas < 0.05 && (brake > 0.1 || inp.hand > 0.1)) { this.vx *= 0.9; this.vy *= 0.9; this.r *= 0.9; }
    this.rev = inp.brake > 0.2 && inp.gas < 0.1 && (this.rev || this.vx < 0.4);
    this.yaw += this.r * dt; const c = Math.cos(this.yaw), n = Math.sin(this.yaw);
    this.x += (this.vx * n + this.vy * c) * dt; this.z += (this.vx * c - this.vy * n) * dt;
    this.i = locate(T, this.x, this.z, this.i, 6); this.lat = lateral(T, this.i, this.x, this.z);
    this.off = smooth(T.hw[this.i] - 0.1, T.hw[this.i] + 0.5, Math.abs(this.lat) + 0.6);
    this.gears(dt); this.walls();
  }
  gears(dt) { // the automatic gearbox; with manual gears only the change itself is timed here
    if (this.rev) { this.gear = 0; return; } const s = this.s, rps = v => Math.abs(this.vx) / s.R * s.gears[v] * s.fin * 9.549;
    this.hold = this.rpm > s.red * 0.97 ? (this.hold || 0) + dt : 0;
    if (this.manual || this.shift > 0 || (this.wait = Math.max(0, (this.wait || 0) - dt)) > 0 || this.wind > 0) return;
    const slide = Math.abs(this.beta) > 0.2;
    if (this.gear < s.gears.length - 1 && (rps(this.gear) > s.red * 0.93 || (this.hold > 0.55 && !slide) || (this.hold > 0.35 && this.gear === 0))) { this.gear++; this.shift = 0.13; this.wait = 0.5; this.hold = 0; }
    else if (this.gear > 0 && rps(this.gear - 1) < s.red * (this.gear === 1 ? 0.4 : slide ? 0.6 : 0.7)) { this.gear--; this.shift = 0.09; this.wait = 0.45; }
  }
  change(to, foot, needClutch) { // returns 'ok', 'clutch' when the clutch was not pressed, or 'over' when it would over-rev
    const s = this.s; to = clamp(to, 0, s.gears.length - 1); if (to === this.gear) return ''; if (needClutch && foot < 0.5) return 'clutch';
    if (Math.abs(this.vx) / s.R * s.gears[to] * s.fin * 9.549 > s.red * 1.12) return 'over'; this.gear = to; if (foot < 0.5) this.shift = 0.12; return 'ok';
  }
  push(px, pz, nx, nz, pen, e = 0.18, f = 0.22) { // solid contact at a point; n points out of the obstacle
    this.x += nx * pen; this.z += nz * pen; const c = Math.cos(this.yaw), n = Math.sin(this.yaw); let wx = this.vx * n + this.vy * c, wz = this.vx * c - this.vy * n;
    const rx = px - this.x, rz = pz - this.z, vx = wx + this.r * rz, vz = wz - this.r * rx, vn = vx * nx + vz * nz; if (vn >= 0) return 0;
    const im = 1 / this.s.m, rn = rz * nx - rx * nz, j = -(1 + e) * vn / (im + rn * rn / this.Iz);
    const tx = -nz, tz = nx, vt = vx * tx + vz * tz, rt = rz * tx - rx * tz, jt = clamp(-vt / (im + rt * rt / this.Iz), -f * j, f * j);
    wx += (nx * j + tx * jt) * im; wz += (nz * j + tz * jt) * im; this.r += (rn * j * 0.6 + rt * jt) / this.Iz;
    this.vx = wx * n + wz * c; this.vy = wx * c - wz * n; return -vn;
  }
  shove(dx, dz, dr) { const c = Math.cos(this.yaw), n = Math.sin(this.yaw); this.vx += dx * n + dz * c; this.vy += dx * c - dz * n; this.r += dr; }
  walls() {
    const T = this.T, s = this.s, c = Math.cos(this.yaw), n = Math.sin(this.yaw); let worst = 0; this.touch = 0;
    for (const [f, l] of [[0.47, 0.46], [0.47, -0.46], [-0.47, 0.46], [-0.47, -0.46]]) {
      const px = this.x + n * f * s.len + c * l * s.wid, pz = this.z + c * f * s.len - n * l * s.wid;
      const i = locate(T, px, pz, this.i, 6), d = lateral(T, i, px, pz), lim = T.hw[i] + 0.78;
      if (Math.abs(d) > lim) { const g = Math.sign(d), v = this.push(px, pz, -g * Math.cos(T.h[i]), g * Math.sin(T.h[i]), Math.abs(d) - lim); this.touch = g; if (v > worst) { worst = v; this.hitX = px; this.hitZ = pz; } }
    }
    for (const e of [2, T.n - 3]) { const t = T.h[e], f = (this.x - T.x[e]) * Math.sin(t) + (this.z - T.z[e]) * Math.cos(t), g = e === 2 ? 1 : -1;
      if (Math.abs(this.i - e) < 8 && f * g < s.len / 2) worst = Math.max(worst, this.push(this.x, this.z, Math.sin(t) * g, Math.cos(t) * g, s.len / 2 - f * g)); }
    this.hit = Math.max(this.hit, worst);
  }
}
