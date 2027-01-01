// Whiteout: jump from a ship, dive past the mountains, hook onto an armoured train, blow a hole in it and rob the vault.
import { THREE, v3, U, scene, wind, Kit, clamp, lerp, rnd, damp, angDiff, sparks, burst, puff, boom, tracer, ring, marker, flash, audio, touch } from './engine.js';
import { makeFighter, poseFighter, makeGunship, makeBike } from './models.js';
import { G, kick, after, missile, Fighter, Gunship } from './actors.js';
import { X, Cine, finisher, label, STORYLINES } from './story.js';
import { snowTrain, VAULT } from './snow.js';

const PI = Math.PI, P = () => G.player, ez = k => k * k * (3 - 2 * k), t1 = v3(), t2 = v3(), t3 = v3(), IN = VAULT.floor, L = (who, text, o) => ({ who, text, ...o });
const ICE = { armor: 0x3b4552, trim: 0xf08a1e, suit: 0x1b2026 }, alive = () => G.foes.filter(f => !f.dead && !f.ally && !f.boss).length;
const troop = (k, x, y, z) => new Fighter(k, v3(x, y, z), { look: { style: 'raider', ...ICE }, quiet: true });
const put = (x, y, z, yaw) => { const p = P(); p.pos.set(x, y, z); p.vel.set(0, 0, 0); p.yaw = p.face = yaw; p.pitch = 0; p.ground = true; p.camP = null; p.slash = -1; p.glide = false; p.fall = null; p.held = false; p.kneel = 0; };
const near = (x, y, z, r) => Math.hypot(P().pos.x - x, P().pos.z - z) < r && Math.abs(P().pos.y - y) < 2.4;
const air = on => { document.body.classList.toggle('falling', on); if (!on) label(); };
const some = (n, w) => n === 1 ? `1 ${w}` : `${n} ${w}s`;
// point at the closest raider, so nobody has to search for the last one
const closest = () => { let b = null, d = 1e9; for (const f of G.foes) if (!f.dead && !f.boss && !f.ally && f.pos) { const q = f.pos.distanceTo(P().pos); if (q < d) { d = q; b = f; } } return b; };
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// ---------- flying things ----------
export function shipAt(o, x, y, z) { const m = makeGunship(o); m.g.position.set(x, y, z); G.root.add(m.g); m.tick = dt => { m.pods.forEach(p => p.rot.rotation.y += dt * 34); if (!m.g.visible) return; for (const s of [2.4, -2.4]) { m.g.localToWorld(t1.set(s, -.35, 1.3)); sparks.add(t1.x, t1.y, t1.z, 0, -2, 8, .8, 1.6, 2, .7, .16, 1, .2, 1, 0); } }; return m; }
function jets(s, dt) { // two jets cross the sky now and then
  if (!s.jet) { const K = new Kit().box(1.1, .9, 9, 0x59636f, { panel: 1, bev: .3 }).box(9, .16, 3, 0x4a535e, { panel: 1, p: [0, 0, 1.6], bev: .05 }).box(3.4, .14, 1.6, 0x4a535e, { p: [0, 0, 4.4], bev: .04 }).cyl(.32, .32, .2, 0xffa040, { glow: 5, m: 0, p: [0, 0, 4.6], r: [PI / 2, 0, 0] }); K.mirror(q => K.box(.12, 1.7, 1.5, 0x59636f, { p: [.8 * q, .9, 3.9], r: [-.4, 0, -.25 * q], bev: .03 })); const a = K.mesh(null, false), b = a.clone(); s.jet = [a, b]; G.root.add(a, b); s.jt = 4; s.jk = 1; a.visible = b.visible = false; }
  if ((s.jt -= dt) < 0) { s.jt = rnd(11, 17); s.jk = 0; s.jd = s.jd === 1 ? -1 : 1; s.js = 0; } if (s.jk < 1) { s.jk += dt * .3; if (!s.js && s.jk > .42) { s.js = 1; audio.hiss(3000, 160, 1.6, .3); } s.jet.forEach((j, i) => { const k = s.jk, y = P().pos.y; j.visible = k < 1 && !G.map.inside; j.position.set(s.jd * (-260 + 520 * k) + i * 16, y + 34 + i * 6 + Math.abs(k - .5) * 60, P().pos.z - 330 + 460 * k + i * 22); j.rotation.set(0, Math.atan2(-s.jd * 520, -460), s.jd * .5, 'YXZ'); if (j.visible) puff(j.position, 0xf2f7ff, 1, 1.2, 1.5, .4, .3); }); }
}
function escort(s, dt) { // the train's own gunships: they fly ahead, and one by one they sweep the roof with rockets
  if (!s.esc) s.esc = [1, -1, 0].slice(0, touch ? 2 : 3).map((q, i) => ({ m: shipAt({}, q * 20, 24, -90), q, i, run: 0, n: 0 })); const p = P(), M = G.map, hide = M.inside && !M.open || s.stage === 3; s.sw = (s.sw ?? 13) - dt;
  if (s.sw < 0 && s.stage === 1 && !G.passive && p.pos.y < 6 && Math.abs(M.tz) > 420) { s.sw = 12; const e = s.esc[s.sn = ((s.sn || 0) + 1) % s.esc.length]; e.run = .001; e.n = 0; e.x = clamp(p.pos.x, -2, 2); e.z = p.pos.z; audio.play('swarm'); if (!s.st) { s.st = 1; X.say('Ines', 'Gunship coming over! Stay out of the red circles!', 3); } }
  for (const e of s.esc) {
    const g = e.m.g; g.visible = !hide; if (hide) continue; let x = e.q * 21 + Math.sin(U.time.value * .5 + e.i) * 3, y = 15 + e.i * 5 + Math.sin(U.time.value * .8 + e.i * 2) * 2, z = p.pos.z - 62 - e.i * 13, yw = 0, bank = Math.cos(U.time.value * .5 + e.i) * .1; if (p.pos.y > 14) { y = 20 + e.i * 5; z = -16 - e.i * 24; } if (Math.abs(M.tz) < 330) y = 70;
    if (e.run) { e.run += dt; const k = e.run / 3.4; z = e.z - 75 + 170 * k; x = e.x; y = 13 + Math.abs(k - .5) * 14; yw = PI; bank = 0; if (e.n < 3 && e.run > .55 + e.n * .3) { const m = v3(clamp(e.x + (e.n - 1) * 1.9, -3.2, 3.2), 0, clamp(e.z + 5 - e.n * 5, -50, 66)); e.n++; marker(m, 2.6, 1.25); missile(g.localToWorld(v3(0, -1, -2)), v3(0, 2, 8), { to: m, speed: 30, dmg: 14 * G.diff, size: .7, s: 1.5, life: 4 }); audio.play('swarm'); } if (k > 1) { e.run = 0; g.position.set(e.q * 26, 30, p.pos.z + 40); } g.position.set(x, y, z); }
    else g.position.lerp(t1.set(x, y, z), 1 - Math.exp(-1.6 * dt)); g.rotation.set(.1, angDiff(0, damp(g.rotation.y, yw, 7, dt)), bank, 'YXZ'); e.m.tick(dt);
  }
}
// a raider on a hover bike: catches up beside the train and leaps onto the roof
function rider(s, type, side, z, wait = 0) {
  const rig = makeFighter({ style: 'raider', ...ICE, light: type === 'blade' }), bike = makeBike(0xf08a1e); G.root.add(rig.g, bike); rig.g.visible = bike.visible = false; const r = { t: -wait, wait: true, x: side * 30, z: z + 46, y: -5.4 }; s.riders.push(r);
  r.tick = dt => {
    r.t += dt; if (r.t < 0) return; if (!bike.visible && !r.off) { bike.visible = rig.g.visible = true; audio.play('dash'); } const k = clamp(r.t / 2.3, 0, 1), e = ez(k);
    if (!r.off) { r.x = side * lerp(30, 7, e); r.z = z + 46 * (1 - e); r.y = lerp(-5.4, -.9, ez(clamp(k * 1.6 - .6, 0, 1))) + Math.sin(r.t * 6) * .08; bike.position.set(r.x, r.y, r.z); bike.rotation.set(0, side * (1 - e) * .5, side * (1 - e) * .5, 'YXZ'); rig.g.position.copy(bike.position).y += .4; rig.g.rotation.y = bike.rotation.y; poseFighter(rig, { speed: 0, fwd: 0, side: 0, air: false, aim: false, pitch: 0, slash: -1, swing: 0, crouch: .2, bike: true, vy: 0 }, dt); if (Math.random() < .7) puff(t1.set(r.x, r.y, r.z + 1), 0xe8f1fc, 1, 1, .9, 1.2, .45); if (k >= 1) { r.off = r.t; audio.play('jump'); } return; }
    const j = r.t - r.off; bike.position.x += side * dt * (4 + j * 14); bike.position.y -= dt * j * 14; bike.position.z += dt * j * 26; bike.rotation.z += side * dt * 4; if (j > .7 && !r.bang) { r.bang = 1; boom(bike.position, 1.6); bike.visible = false; }
    if (r.wait) { const q = clamp(j / .55, 0, 1); rig.g.position.set(lerp(side * 7, side * 1.7, q), lerp(-.5, 0, q) + Math.sin(q * PI) * 2.6, z); rig.g.rotation.y = side * PI / 2; poseFighter(rig, { speed: 0, fwd: 1, side: 0, air: true, aim: false, pitch: 0, slash: -1, swing: 0, crouch: 0, vy: 3 - q * 8 }, dt); if (q >= 1) { r.wait = false; G.root.remove(rig.g); const f = troop(type, side * 1.7, 0, z); f.yaw = side * PI / 2; ring(f.pos, 0xffa080, 2.6, .35, true); puff(f.pos, 0xe8f1fc, 6, .8, .8, 2.4, .5); kick(.15); audio.play('foot'); } }
    if (j > 1.4) { G.root.remove(bike); r.done = true; }
  };
}

// ---------- the dive ----------
const WAY = [v3(-70, 330, 330), v3(-66, 205, 215), v3(-44, 24, 128), v3(-23, -13, 60)], AIMS = [[0, v3(-10, 262, -170)], [.22, v3(0, 60, 40)], [.62, v3(0, 0, 10)], [.86, v3(-6, 3, -40)], [1, v3(-2, 3, -16)]];
const bez = (k, o) => { const a = 1 - k; o.set(0, 0, 0); [a * a * a, 3 * a * a * k, 3 * a * k * k, k * k * k].forEach((w, i) => o.addScaledVector(WAY[i], w)); return o; };
class Dive {
  constructor(done) {
    this.done = done; this.k = 0; this.t = 0; this.ox = this.oy = 0; this.v = 60; this.shells = []; this.flak = 1.8; const p = P(), M = G.map; p.held = false; p.kneel = 0; p.fall = this; p.ground = false; p.seat = null; p.vel.set(0, 0, 0); air(true); label('Hook', 'Dive'); p.pos.copy(WAY[0]); p.camP = null; p.look = AIMS[0][1].clone(); this.T = 10.4; M.at = 3000 - 52 * (this.T + 1) + 55; M.fogD = .0009;
    this.rings = [.17, .31, .45, .59, .72].map((k, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(4.8, .17, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb84a).multiplyScalar(2.2), transparent: true, fog: false })); bez(k, m.position); m.position.x += [4, -7, 7, -5, 3][i]; m.position.y += [1, 3, -2, 3, 0][i]; m.lookAt(bez(k - .05, t1)); m.k = k; G.root.add(m); return m; });
  }
  update(dt) {
    const p = P(), I = X.inp, M = G.map; this.t += dt; p.dash -= dt; this.boost = Math.max(0, (this.boost || 0) - dt); const k0 = this.k, late = this.k > .87, rate = (p.dash > 0 || this.boost > 0 ? 1.45 : 1) * (late ? .62 : 1); this.k = Math.min(1, this.k + dt / this.T * rate); const k = this.k; bez(k, t2);
    const free = 1 - ez(clamp((k - .72) / .2, 0, 1)); this.vx = damp(this.vx || 0, I.x * 17, 3, dt); this.vy = damp(this.vy || 0, I.y * 11, 3, dt); this.ox = clamp(this.ox + this.vx * dt, -15, 15); this.oy = clamp(this.oy + this.vy * dt, -9, 9); t3.copy(p.pos); const s = Math.sin(p.yaw), c = Math.cos(p.yaw); p.pos.copy(t2); p.pos.x += c * this.ox * free; p.pos.z -= s * this.ox * free; p.pos.y += this.oy * free + Math.sin(this.t * 1.7) * .4; p.vel.subVectors(p.pos, t3).divideScalar(Math.max(dt, .001));
    let i = 0; while (i < AIMS.length - 2 && AIMS[i + 1][0] < k) i++; const [ka, a] = AIMS[i], [kb, b] = AIMS[i + 1]; p.look.lerp(t1.lerpVectors(a, b, ez(clamp((k - ka) / (kb - ka), 0, 1))), 1 - Math.exp(-7 * dt)); t1.subVectors(p.look, p.pos); p.yaw = p.face = Math.atan2(-t1.x, -t1.z); p.pitch = clamp(Math.atan2(t1.y, Math.hypot(t1.x, t1.z)), -1.1, .5);
    this.v = damp(this.v, p.vel.length() + M.speed, 3, dt); wind.speed = 40; M.fogD = lerp(.0009, .00155, k);
    for (let j = 0; j < 3; j++) { t2.copy(p.pos).add(t1.set(rnd(-10, 10), rnd(-7, 9), rnd(-10, 6))).addScaledVector(p.vel, .35); t1.copy(p.vel).setLength(rnd(3, 7)); tracer(t2, t1.add(t2), 0xffffff, .012, .13); } if (Math.random() < .3) puff(t1.copy(p.pos).addScaledVector(p.vel, 1).add(t2.set(rnd(-26, 26), rnd(-14, 14), 0)), 0xf0f6ff, 1, 7, 1.5, 1, .2);
    for (const r of this.rings) { r.scale.setScalar(1 + Math.sin(this.t * 5 + r.k * 40) * .05); if (!r.hit && k0 < r.k && k >= r.k) { r.hit = true; if (r.position.distanceTo(p.pos) < 6.6) { r.material.color.setRGB(3, 3, 3); this.boost = .4; audio.play('over'); p.charge = Math.min(1, p.charge + .22); G.stats.score += 100; ring(p.pos, 0xffb84a, 8, .45); } } if (r.hit) r.material.opacity = Math.max(0, r.material.opacity - dt * 2.4); }
    this.flak -= dt; if (this.flak < 0 && k > .16 && k < .74) { this.flak = rnd(.5, .95); this.shells.push({ t: 1.1, p: p.pos.clone().addScaledVector(p.vel, 1.1).add(t1.set(rnd(-11, 11), rnd(-6, 8), rnd(-9, 9))) }); }
    for (const q of this.shells) { q.t -= dt; tracer(t2.set(rnd(-2, 2), 1, rnd(-20, 50)), q.p, 0xffa040, .05, .05); if (q.t <= 0) { boom(q.p, 1.8, 0xff9a40); puff(q.p, 0x2a2c33, 5, 3, 1.8, 3, .6); audio.play('boom'); const d = q.p.distanceTo(p.pos); kick(clamp(1 - d / 34, 0, 1) * .6); if (d < 6 && p.hp > 40) G.cb.hurt(8, q.p); } } this.shells = this.shells.filter(q => q.t > 0);
    X.obj(k > .8 ? 'Hook the train' : 'Dive', k > .87 ? (touch ? 'Press Hook now!' : 'Press Space now!') : touch ? 'Steer through the rings' : 'Steer with W A S D', `${Math.round(this.v * 3.6)} km/h`, k); if (k > .87 && !this.sl) { this.sl = 1; G.slow = .4; G.slowT = .75; audio.play('charge'); }
    if (k > .87 && I.jump || k >= 1) { if (k < 1) { G.stats.score += 250; G.cb.note('Perfect hook', p.pos.clone().setY(p.pos.y + 2)); p.charge = Math.min(1, p.charge + .3); } G.slowT = 0; this.end(); }
  }
  end() { this.rings.forEach(m => G.root.remove(m)); G.map.fogD = undefined; new Hook(v3(0, 0, 50), { up: 9, t: 1.05, yaw: 0, done: this.done }); }
  body(rig, dt) { const p = P(), k = this.k; this.tip = damp(this.tip ?? -.2, k > .84 ? -.75 : -1.25, 3, dt); this.rl = damp(this.rl ?? 0, clamp(-(this.vx || 0) * .05, -.8, .8), 5, dt); rig.g.rotation.set(this.tip, p.face, this.rl, 'YXZ'); rig.g.position.y += Math.sin(this.tip) * -1.05; }
}
// a line shoots out and pulls you to a spot
export class Hook {
  constructor(to, o) { Object.assign(this, { to, k: 0, t: .7, up: 2.5 }, o); const p = P(); this.from = p.pos.clone(); this.y0 = p.yaw; this.p0 = p.pitch; p.fall = this; p.ground = false; p.vel.set(0, 0, 0); air(true); audio.play('swap'); audio.play('dash'); this.at = o.at || v3(to.x, to.y + .5, to.z - 3); burst(this.at, 0xffd9a0, 18, 9, .2, .4); }
  update(dt) {
    const p = P(); this.k = Math.min(1, this.k + dt / this.t); const e = ez(this.k); t3.copy(p.pos); p.pos.lerpVectors(this.from, this.to, e); p.pos.y += Math.sin(e * PI) * this.up; p.vel.subVectors(p.pos, t3).divideScalar(Math.max(dt, .001)); if (this.k < .8) { p.rig.g.localToWorld(t1.set(.3, 1.6, -.3)); tracer(t1, this.at, 0xffe2b0, .03, .05); }
    if (this.yaw !== undefined) { p.yaw = this.y0 + angDiff(this.y0, this.yaw) * e; p.face = p.yaw; p.pitch = lerp(this.p0, -.08, e); }
    if (this.k >= 1) { p.fall = null; air(false); p.pos.copy(this.to); p.vel.set(0, -6, 0); p.ground = true; p.safe = 1.2; p.rig.m && (p.rig.m.hv = -3.2); ring(p.pos, 0xffd9a0, 7, .5, true); puff(p.pos, 0xeaf2fd, 12, 1.2, 1.1, 5, .55); kick(.6); audio.play('step'); wind.speed = 30; this.done?.(); }
  }
  body(rig, dt) { const p = P(); this.tip = damp(this.tip ?? -.6, this.k > .7 ? .1 : -.55, 8, dt); rig.g.rotation.set(this.tip, p.face, Math.sin(this.k * PI) * .3, 'YXZ'); }
}

// ---------- the mission ----------
const save1 = n => X.checkpoint('heist', n), go = (s, n) => { s.stage = n; s.k = 0; };
export const HEIST = {
  map: snowTrain,
  menu(s) { const M = G.map; M.at = 2700; M.speed = 40; s.stage = 0; s.riders = []; P().pos.set(innerWidth < innerHeight * .9 ? -1.5 : 1.1, 0, 41); s.sw = 1e9; M.extra = dt => escort(s, dt); M.update(0); },
  init(s, st) {
    const M = G.map; s.riders = []; s.T = [240, 240, 165, 100][st]; M.extra = dt => { s.ship?.tick(dt); jets(s, dt); if (s.stage) escort(s, dt); for (const r of s.riders) r.tick(dt); s.riders = s.riders.filter(r => !r.done); }; s.stage = 0; s.k = 0;
    if (!st) { const p = P(); s.ship = shipAt({ hull: 0x2f3b42, plate: 0xd8d2c4, trim: 0x2a7d78, glow: 0x7dffe0 }, -70, 334, 337); s.ship.g.rotation.y = .1; p.pos.set(-72.4, 333.9, 337); p.yaw = p.face = PI * .35; p.held = true; M.fogD = .0009; M.at = 2250; M.update(0); }
    else if (st === 1) { put(0, 0, 50, 0); M.at = 60; this.roof(s); } else if (st === 2) { M.hatch.visible = false; M.drop(M.hb); put(0, IN, -21, 0); this.cargo(s); } else { M.hatch.visible = false; M.drop(M.hb); this.open(1); M.core.visible = false; put(0, 0, -44, PI); this.torn(s); this.boss(s); }
  },
  intro(s) {
    const g = s.ship.g.position, p = P(), sit = () => { p.held = true; p.kneel = .5; p.pos.set(g.x - 1.75, g.y + .5, g.z - .4); p.yaw = p.face = PI * .42; };
    return [L('Ines', 'There it is. The Salt King\'s vault train. It never stops, and it never slows down.', { t: 4.4, dof: 0, at: () => g, follow: true, act: sit, cam: [[-26, 7, 22], [-15, 4, 15]], look: [[4, -3, -14], [0, 0, -3]], fov: 56 }),
      L('You', 'Good. I hate waiting at stations.', { t: 2.2, at: () => g, follow: true, act: sit, cam: [[-5.4, 1.7, -4.4], [-4.8, 1.8, -3.6]], look: [[-1.7, 1.7, -.4]] }),
      { t: 1.9, dof: 0, act: () => { p.kneel = 0; audio.play('jump'); }, each: k => { p.held = true; p.pos.set(-71.75 - k * 5, 334.5 + Math.sin(k * 2.2) * 2.2 - k * k * 14, 336.6 - k * 9); p.yaw = p.face = lerp(PI * .42, 0, k); }, cam: [[-81, 337, 340], [-79, 333, 345]], look: [[-72, 335, 335], [-76, 322, 326]], fov: 60 }];
  },
  roof(s) { go(s, 1); s.g = 0; s.ship && (s.ship.g.visible = false); X.banner('On board', 'Get to the roof hatch'); X.say('Ines', 'You are on! Get to the hatch and blow it open!', 4); troop('gunner', -1.5, 0, 33); troop('gunner', 1.6, 0, 29); },
  cargo(s) { const M = G.map; go(s, 2); s.g = 0; M.inside = true; M.alarm = 1; wind.speed = 3; X.banner('Alarm', 'Fight through to the vault'); audio.play('charge'); troop('gunner', -.6, IN, -39.6); troop('blade', .4, IN, -41); },
  open(k) { const v = G.map.vault, M = G.map; v.door.rotation.y = -1.5 * k; v.gold.material.uniforms.k.value = k * .5; if (k >= 1) M.drop(M.db); },
  torn() { const M = G.map; M.open = true; M.drop(M.rb); M.roofB.visible = false; M.inside = false; M.alarm = .5; },
  boss(s) { const M = G.map; go(s, 3); s.up = 0; s.add = 15; s.boom = 0; M.hatch.visible = true; if (!M.boxes.includes(M.hb)) M.boxes.push(M.hb); s.boss = new Gunship(); s.boss.pods.forEach(q => q.hp = q.max = 470); s.boss.pos.set(6, 11, -30); s.boss.name = 'Shrike gunship'; G.map.respawn.set(0, 3, -36); save1(3); X.banner('Shrike gunship', 'Break both engines'); },
  charge(s) { // stick it on the hatch, get back, boom
    const M = G.map, z = VAULT.hatch, b = new Kit().box(.7, .3, .5, 0xb5382a, { p: [0, .25, z], bev: .06 }).box(.3, .34, .2, 0x15171a, { p: [0, .27, z] }).ball(.09, 0xff4020, { glow: 8, m: 0, p: [0, .5, z] }).mesh(); G.root.add(b); s.fuse = 2.3; s.bomb = b; audio.play('charge'); X.say('Ines', 'Charge is on. Step back!', 2);
  },
  tick(s, dt) {
    const p = P(), M = G.map; s.k += dt; s.use = null; s.marks = []; if (s.stage) s.T = Math.max(0, s.T - dt); const c = s.T > 0 ? `Bonus ${clock(s.T)}` : '', cl = s.T / 240;
    if (s.stage === 0) { if (!p.fall) { X.say('Ines', 'Fly low, through the rings. They have guns on that train!', 4); p.safe = .5; new Dive(() => { this.roof(s); save1(1); }); } s.ship.g.position.y += dt * 9; s.ship.g.position.z -= dt * 20; return; }
    if (s.stage === 1) {
      const z = p.pos.z, n = alive() + s.riders.filter(r => r.wait).length, H = VAULT.hatch; M.respawn.set(0, 3, clamp(z + 3, -8, 58)); if (s.g > 0 && z > -4 && !M.tun) STORYLINES.train.wires.call({}, s, dt);
      if (!s.g && z < 41) { s.g = 1; s.wt = 9; rider(s, 'blade', -1, z - 10); rider(s, 'blade', 1, z - 15, .7); X.say('Ines', 'Bikes on both sides! They are jumping on!', 3); } if (s.g === 1 && z < 24) { s.g = 2; troop('shield', 0, 0, 5); troop('lobber', 1.6, 0, -7); } if (s.g === 2 && z < 7) { s.g = 3; rider(s, 'gunner', 1, z - 12); rider(s, 'blade', -1, z - 7, .5); }
      if (s.fuse > 0) { s.fuse -= dt; X.obj('Step back!', `${Math.ceil(s.fuse)}`, c, cl); if ((s.bt = (s.bt || 0) - dt) < 0) { s.bt = Math.max(.07, s.fuse * .16); audio.play('swap'); flash(t1.set(0, 1, H), 0xff5030, 40, .06); } if (s.fuse <= 0) { G.root.remove(s.bomb); M.hatch.visible = false; M.drop(M.hb); s.hole = 1; t1.set(0, .4, H); boom(t1.clone(), 2.4); puff(t1.clone(), 0xe8f1fc, 14, 2, 1.6, 8, .5); audio.play('boom'); kick(1); if (Math.hypot(p.pos.x, p.pos.z - H) < 3.4) { G.cb.hurt(6, t1); p.vel.set(0, 6, 9); p.ground = false; } } return; }
      const m = v3(0, 0, H); s.marks = [{ p: m, t: s.hole ? 'Drop in' : 'Hatch', y: 2 }]; if (s.hole) { X.obj('Drop into the train', 'Jump into the hole', c, cl); if (p.pos.y < -2.6 && p.pos.z < -15.5) { this.cargo(s); M.eye = null; save1(2); X.say('Ines', 'Now they know you are here. The vault is at the far end!', 4); } return; }
      const f = closest(); if (f && z < H + 16) s.marks = [{ p: f.pos, t: 'Raider', y: 2.6 }]; X.obj('Get to the roof hatch', n ? `${some(n, 'raider')} in the way` : 'Plant the charge', c, cl); if (!n && near(0, 0, H, 3.4)) s.use = { text: 'Plant the charge', act: () => { s.use = null; this.charge(s); } }; return;
    }
    if (s.stage === 2) {
      const z = p.pos.z, n = alive(); M.respawn.set(0, IN + 1, -24); if (!s.g && (z < -31 || !n)) { s.g = 1; troop('shield', 0, IN, -50); troop('gunner', 1.2, IN, -51); troop('blade', -1, IN, -49); } if (s.g === 1 && (n < 2 && s.k > 4) && z < -30) { s.g = 2; troop('heavy', 0, IN, -51.4); X.say('Ines', 'Big one at the vault! Jump when he swings!', 3); }
      if (s.vault) { s.marks = [{ p: v3(0, IN, -63), t: 'The core', y: 2.6 }]; X.obj('Take the core', 'It powers half his army', c, cl); if (near(0, IN, -64, 3.2)) s.use = { text: 'Take the core', act: () => this.take(s) }; return; }
      s.marks = [{ p: v3(.5, IN, VAULT.door + 2), t: 'Vault', y: 2.4 }]; const all = s.g === 2 && !n, f = closest(); if (f && (z < -40 || f.pos.z > z)) s.marks = [{ p: f.pos, t: 'Guard', y: 2.6 }]; X.obj(all ? 'Open the vault' : 'Fight to the vault', all ? 'The door is yours' : `${some(Math.max(1, n), 'guard')} left`, c, cl); if (all && z < -48.5 && z > -54) s.use = { text: 'Open the vault', act: () => this.unlock(s) }; return;
    }
    const b = s.boss, e = b.pods.filter(q => !q.dead).length; if (p.pos.y < -2 && p.pos.y > -5) { M.inside = false; s.marks = [{ p: v3(0, 0, clamp(p.pos.z + 8, -50, -30)), t: 'Roof', y: 1.4 }]; X.obj('Get out', 'Hook to the roof', c, cl); s.use = p.fall ? null : { text: 'Hook to the roof', act: () => { s.use = null; new Hook(v3(0, 0, -44), { up: 3.4, t: .8, yaw: s.up ? undefined : PI, at: v3(0, .3, -50) }); s.up = 1; s.k = 0; } }; if (!s.up) { b.st = 0; return; } } else if (!p.fall) s.up = 1;
    if (!s.up) return; s.bk = (s.bk || 0) + dt; [1, 3.2, 5.4].forEach((t, i) => { if (s.boom === i && s.bk > t) { s.boom++; const q = M.cars[i]; q.gone = .01; q.b.forEach(a => M.drop(a)); if (!i) X.say('Ines', 'They are blowing up the cars behind you!', 3.5); for (let j = 0; j < 4; j++) after(j * .11, () => { const at = v3(rnd(-3, 3), rnd(-3, 1), q.g.position.z + rnd(-11, 11)); boom(at, 3); audio.play('boom'); }); kick(.9); after(1.1, () => boom(q.g.position.clone(), 3)); } });
    s.add -= dt; if (s.add < 0 && !b.dead && alive() < 3) { s.add = 24; const z = clamp(p.pos.z, -46, -22); rider(s, 'blade', 1, z - 4); rider(s, 'gunner', -1, z + 5, .5); }
    X.obj(e ? 'Break the engines' : 'Finish the gunship', e ? `${e} left` : 'It is wide open', c, cl); if (!e && !b.dead && p.pos.y > -2) s.use = { text: 'Leap onto it', act: () => { s.use = null; const a = v3(0, 0, clamp(p.pos.z, -48, -20)); finisher({ at: () => b.core.p.clone(), h: 5, r: 15, gap: 1.5, land: a, kill: () => b.damage(99999, b.core, b.core.p, 'slash') }); } }; if (b.dead && b.deadT > 2) { if (s.T > 0) G.stats.scrap = (G.stats.scrap || 0) + 150; X.win(s.T > 0 ? 'The core is ours, and you beat the clock. Bonus: 150 scrap.' : 'The core is ours. The Salt King will feel this one.'); }
  },
  unlock(s) { // the wheel spins, the bolts pull back, gold light pours out
    s.use = null; s.marks = []; put(1.55, IN, -49.7, .2); const v = G.map.vault, F = IN; new Cine([
      { t: 2, dof: .6, act: () => audio.play('charge'), cam: [[-1.5, F + 1.75, -49.4], [-1.25, F + 1.8, -50]], look: [[.1, F + 2, -54]], fov: 64, each: (k, dt) => { v.door.wheel.rotation.z -= dt * (2 + k * 9); } },
      { t: 2.9, dof: 0, act: () => { audio.play('clang'); kick(.4); puff(v3(0, F + .4, -53.4), 0xdfe8f2, 10, 1.4, 1.4, 2, .4); }, cam: [[-1, F + 1.9, -46.9], [-.35, F + 1.9, -48.2]], look: [[0, F + 2, -56]], fov: 60, each: k => { this.open(ez(k)); flash(t1.set(0, F + 2.4, -55.5), 0xffb84a, 330 * k, .1); } }
    ], () => { this.open(1); s.vault = 1; G.map.alarm = .35; X.banner('Vault open', 'Take the core'); }, { yaw: 0, pitch: 0 });
  },
  take(s) {
    s.use = null; s.marks = []; const M = G.map, p = P(), F = IN; put(0, F, -61.6, 0); M.core.visible = false; const c = M.core.clone(); c.visible = true; c.scale.setScalar(.27); c.position.set(0, .5, .3); p.rig.torso.add(c); audio.play('win'); ring(v3(0, F + 1.6, -63), 0xffb84a, 4, .5); G.stats.score += 1500; new Cine([
      L('You', 'Got it. That was almost too easy.', { t: 2.1, cam: [[1.9, F + 1.9, -64.4], [1.6, F + 1.85, -64]], look: [[0, F + 1.7, -61.6]] }),
      L('Ines', 'They are tearing the roof off! Hook out of there!', { t: 3.2, dof: 0, act: () => { M.open = true; M.rip = .01; M.drop(M.rb); M.at = 2350; kick(1.2); audio.play('boom'); for (let i = 0; i < 4; i++) boom(v3(rnd(-3, 3), .3, rnd(-67, -56)), 1.7); puff(v3(0, 0, -61), 0xe8f1fc, 16, 2.5, 1.8, 8, .5); this.boss(s); }, each: k => { s.boss.pos.set(lerp(11, 3, ez(k)), lerp(1, 8.4, ez(k)), -43); s.boss.vel.set(0, 0, 0); }, cam: [[2, F + 1.1, -67.8], [1.7, F + 1.2, -67.4]], look: [[0, F + 2.6, -61.6], [2.4, 5.4, -44]], fov: 66 })
    ], () => { M.inside = false; wind.speed = 30; }, { yaw: 0, pitch: .1 });
  },
  outro(s) {
    const p = P(), sh = shipAt({ hull: 0x2f3b42, plate: 0xd8d2c4, trim: 0x2a7d78, glow: 0x7dffe0 }, 24, -5, -30), g = sh.g.position, M = G.map, zs = [-22, -34, -46, -84]; s.ship = sh; put(0, 0, -36, -.6); M.inside = false; let hop = 0;
    return [L('Ines', 'Taxi for one very loud courier!', { t: 2.8, dof: 0, each: k => { g.set(lerp(24, 7.2, ez(k)), lerp(-5, -.1, ez(k)), lerp(-30, -38, k)); sh.g.rotation.z = (1 - k) * .3; }, cam: [[-4.6, 2.4, -29], [-4, 2.3, -30.5]], look: [[4, .8, -39]], fov: 56 }),
      { t: 1.9, dof: 0, act: () => audio.play('jump'), each: k => { p.held = true; const e = ez(k); p.pos.set(lerp(0, 5.4, e), lerp(0, .75, e) + Math.sin(e * PI) * 2.4, lerp(-36, -38, e)); p.yaw = p.face = -PI / 2; }, cam: [[-1.5, 3, -29], [-.5, 3.4, -30]], look: [[3, 1.4, -37], [6, 1.2, -38]], fov: 58 },
      L('You', 'Send the Salt King a bill for the roof.', { t: 4.6, dof: 0, at: () => g, follow: true, act: () => { hop = 0; }, each: (k, dt) => { g.x += dt * (6 + k * 16); g.y += dt * (4 + k * 14); g.z += dt * 4; sh.g.rotation.z = -.25 * k; p.held = true; p.kneel = .5; p.pos.set(g.x - 1.75, g.y + .5, g.z); p.yaw = p.face = PI * .4; while (hop < 4 && k > .3 + hop * .16) { const z = zs[hop++]; for (let i = 0; i < 3; i++) boom(v3(rnd(-3, 3), rnd(-3, 1), z + rnd(-6, 6)), 3.2); audio.play('boom'); kick(.6); } }, cam: [[6, 3.4, 8], [10, 4, 13]], look: [[-3, .6, -1], [-8, -2, -2]], fov: 58 })];
  }
};
