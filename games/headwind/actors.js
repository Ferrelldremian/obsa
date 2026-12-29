// Shared game state, shots, enemies and the four big machines.
import { THREE, fx, V3, v3, U, scene, camera, clamp, lerp, rnd, pick, damp, angDiff, sparks, burst, puff, boom, tracer, ring, marker, flash, audio, wind, Kit, touch } from './engine.js';
import { makeFighter, poseFighter, makeGun, makeBlade, makeShield, makeHammer, makeTank, makeDrone, makeGunship, makeMech, makeCarrier, Cape, GUNCOL } from './models.js';

export const G = { map: null, player: null, foes: [], root: null, shake: 0, diff: 1, passive: true, stats: null, cb: {}, slow: 1, raid: null, shooter: null };
const t1 = v3(), t2 = v3(), t3 = v3(), t4 = v3(), UP = v3(0, 1, 0);
export const kick = a => { G.shake = Math.min(fx.calm ? .7 : 1.6, G.shake + a * (fx.calm ? .4 : 1)); };
const near = (p, r) => clamp(1 - p.distanceTo(G.player.pos) / r, 0, 1);

// ---------- world queries ----------
export function groundAt(x, z, y, r = .3) {
  let g = G.map.height(x, z);
  for (const b of G.map.boxes) if (x > b.min.x - r && x < b.max.x + r && z > b.min.z - r && z < b.max.z + r && b.max.y <= y + .72 && b.max.y > g) g = b.max.y;
  return g;
}
export function rayWorld(o, d, max) {
  let best = max;
  for (const b of G.map.boxes) {
    let a = 0, z = best;
    for (const k of ['x', 'y', 'z']) { const i = 1 / (d[k] || 1e-9), p = (b.min[k] - o[k]) * i, q = (b.max[k] - o[k]) * i; a = Math.max(a, Math.min(p, q)); z = Math.min(z, Math.max(p, q)); }
    if (a < z && a < best && a > 0) best = a;
  }
  if (G.map.height(o.x, o.z) > -1e6) for (let t = 1.5; t < Math.min(best, 170); t += 1.5) if (o.y + d.y * t < G.map.height(o.x + d.x * t, o.z + d.z * t)) { best = t; break; }
  return best;
}
const lo = v3(), ld = v3();
export function rayFoes(o0, d0, max, grow = 0, team) {
  let best = max, hit = null, foe = null;
  for (const f of G.foes) if (!f.dead && !(f.team !== undefined && f.team === team)) for (const h of f.hits) {
    if (h.off) continue; let t, o = o0, d = d0;
    if (h.yaw) { const c = Math.cos(h.yaw), s = Math.sin(h.yaw), x = o.x - h.p.x, z = o.z - h.p.z; o = lo.set(h.p.x + c * x - s * z, o.y, h.p.z + s * x + c * z); d = ld.set(c * d0.x - s * d0.z, d0.y, s * d0.x + c * d0.z); }
    if (h.h) { let a = 0, z = best; for (const k of ['x', 'y', 'z']) { const i = 1 / (d[k] || 1e-9), p = (h.p[k] - h.h[k] - o[k]) * i, q = (h.p[k] + h.h[k] - o[k]) * i; a = Math.max(a, Math.min(p, q)); z = Math.min(z, Math.max(p, q)); } if (a >= z) continue; t = a; }
    else { t1.subVectors(h.p, o); const b = t1.dot(d), r = h.r + grow, q = t1.lengthSq() - b * b; if (b < 0 || q > r * r) continue; t = b - Math.sqrt(r * r - q); }
    if (t < best) { best = Math.max(t, 0); hit = h; foe = f; }
  }
  return { t: best, hit, foe };
}
// ---------- big machines are solid from every side ----------
// A block is a turned box: middle x z, half sizes hx hz, bottom y0, top y1. Feet are round: r.
const blk = [];
function machines(not) {
  blk.length = 0;
  for (const f of G.foes) {
    if (f === not || f.gone) continue;
    if (f.cr) { const low = f.dead || f.H < 6; blk.push({ x: f.pos.x, z: f.pos.z, hx: f.k.w / 2 + .15, hz: f.k.l / 2 + .15, yaw: f.yaw, y0: low ? f.pos.y - 9 : f.pos.y - 3.4, y1: f.pos.y - (f.dead ? 0 : .95), top: f.dead }); for (const l of f.m.legs) blk.push({ x: l.foot.x, z: l.foot.z, r: .95, y0: l.foot.y - 1, y1: l.foot.y + 2.2 }); }
    else if (f.legs && f.body) { blk.push({ x: f.x, z: f.z, hx: 6.6, hz: 8.4, yaw: 0, y0: f.hgt < 7 ? f.y - 9 : f.y - 2.4, y1: f.y + 3.4, top: true }); for (const l of f.legs) { blk.push({ x: l.foot.x, z: l.foot.z, r: 2.3, y0: l.foot.y - 1, y1: l.foot.y + 3 }); } }
  }
  return blk;
}
function pushOut(a, dt) { // returns the height of a machine to stand on, if any
  let top = -Infinity; if (G.map.deckOf || !G.foes.length) return top;
  for (const b of machines(a.on)) {
    let dx = a.pos.x - b.x, dz = a.pos.z - b.z; const R = a.r; if (Math.abs(dx) + Math.abs(dz) < .05) dx = .05; if (dx * dx + dz * dz > 700) continue; if (a.pos.y >= b.y1 - .6) { if (b.top) { const c = Math.cos(b.yaw), s = Math.sin(b.yaw); if (Math.abs(c * dx - s * dz) < b.hx && Math.abs(s * dx + c * dz) < b.hz) top = Math.max(top, b.y1); } continue; }
    if (a.pos.y + a.h <= b.y0) continue; const go = d => d < 1.2 ? d : Math.min(d, 17 * dt);
    if (b.r) { const d = Math.hypot(dx, dz) || .01, o = b.r + R - d; if (o > 0) { const m = go(o); a.pos.x += dx / d * m; a.pos.z += dz / d * m; } continue; }
    const c = Math.cos(b.yaw), s = Math.sin(b.yaw), x = c * dx - s * dz, z = s * dx + c * dz, ox = b.hx + R - Math.abs(x), oz = b.hz + R - Math.abs(z); if (ox <= 0 || oz <= 0) continue;
    if (a.pos.y < b.y0 && G.map.height(a.pos.x, a.pos.z) + a.h < b.y0) { a.pos.y = b.y0 - a.h; a.vel.y = Math.min(0, a.vel.y); continue; } // bumped the belly from below
    const mx = ox < oz ? go(ox) * (x < 0 ? -1 : 1) : 0, mz = ox < oz ? 0 : go(oz) * (z < 0 ? -1 : 1); a.pos.x += c * mx + s * mz; a.pos.z += -s * mx + c * mz;
  }
  return top;
}
export function rayMachines(o, d, max, not) { // keeps the camera out of the hulls
  let best = max; for (const b of machines(not)) {
    if (b.r) continue; const c = Math.cos(b.yaw), s = Math.sin(b.yaw), px = o.x - b.x, pz = o.z - b.z, O = [c * px - s * pz, o.y, s * px + c * pz], D = [c * d.x - s * d.z, d.y, s * d.x + c * d.z], lo = [-b.hx, b.y0, -b.hz], hi = [b.hx, b.y1, b.hz]; let a = 0, z = best;
    for (let i = 0; i < 3; i++) { const k = 1 / (D[i] || 1e-9), p = (lo[i] - O[i]) * k, q = (hi[i] - O[i]) * k; a = Math.max(a, Math.min(p, q)); z = Math.min(z, Math.max(p, q)); } if (a < z && a > 0) best = Math.min(best, a);
  } return best;
}
export { walkBody as moveBody };
function walkBody(a, dt) { // walking on boxes and hills
  a.pos.x += a.vel.x * dt; a.pos.z += a.vel.z * dt;
  for (const b of G.map.boxes) {
    if (a.pos.y + .72 >= b.max.y || a.pos.y + a.h <= b.min.y) continue;
    const x0 = b.min.x - a.r, x1 = b.max.x + a.r, z0 = b.min.z - a.r, z1 = b.max.z + a.r;
    if (a.pos.x > x0 && a.pos.x < x1 && a.pos.z > z0 && a.pos.z < z1) {
      const l = a.pos.x - x0, r = x1 - a.pos.x, n = a.pos.z - z0, f = z1 - a.pos.z, m = Math.min(l, r, n, f);
      if (m === l) a.pos.x = x0; else if (m === r) a.pos.x = x1; else if (m === n) a.pos.z = z0; else a.pos.z = z1;
    }
  }
  const top = pushOut(a, dt), g = Math.max(top, groundAt(a.pos.x, a.pos.z, a.pos.y, a.r * .5)); a.pos.y += a.vel.y * dt;
  if (a.pos.y <= g || (a.ground && a.vel.y <= 0 && a.pos.y - g < .5 && g > -1e6)) { a.pos.y = g; if (!a.ground && a.vel.y < -6) a.landed = -a.vel.y; a.vel.y = 0; a.ground = true; } else a.ground = false;
}

// ---------- bolts ----------
const BN = 170, boltMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), new THREE.MeshBasicMaterial({ fog: false }), BN); boltMesh.frustumCulled = false; scene.add(boltMesh);
const bolts = Array.from({ length: BN }, () => ({ life: 0, p: v3(), v: v3(), dmg: 0, mine: false, c: new THREE.Color(), s: 1 })); let bI = 0;
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = v3(), Zero = new THREE.Matrix4().makeScale(0, 0, 0), Zax = v3(0, 0, 1), C = new THREE.Color();
for (let i = 0; i < BN; i++) { boltMesh.setMatrixAt(i, Zero); boltMesh.setColorAt(i, C); }
export function bolt(p, dir, speed, dmg, color = 0xffa648, s = 1, mine = false, splash = 0) { const b = bolts[bI = (bI + 1) % BN]; b.p.copy(p); b.v.copy(dir).multiplyScalar(speed); b.dmg = dmg; b.c.set(color).multiplyScalar(fx.calm ? 2 : 4); b.s = s; b.mine = mine; b.splash = splash; b.src = mine ? null : G.shooter; b.ally = !mine && !!G.shooter?.ally; b.team = mine ? G.player.team : G.shooter?.team; b.life = G.map.fly ? 6 : 4; flash(p, color, 14 * s, .07); }
export function reflect(center, dir, range) {
  let n = 0; for (const b of bolts) if (b.life > 0 && !b.mine) { t1.subVectors(b.p, center); if (t1.length() < range && t1.normalize().dot(dir) > -.2) { b.mine = true; b.team = G.player.team; b.dmg *= 3.2; b.v.copy(dir).multiplyScalar(55); b.c.set(0x7dffe0).multiplyScalar(fx.calm ? 2 : 4); burst(b.p, 0x7dffe0, 8, 8, .2, .3); n++; } } return n;
}
function updateBolts(dt) {
  const P = G.player, fly = G.map.fly;
  let live = 0; bolts.forEach(b => {
    if (b.life <= 0) return; const i = live++;
    b.life -= dt; const sp = b.v.length(); t2.copy(b.v).divideScalar(sp);
    const end = () => { b.life = 0; if (b.splash) { boom(b.p, b.splash * .42, b.mine ? 0x8dffe4 : 0xff7a38); audio.play('boom'); kick(near(b.p, 60) * .4); if (!b.mine && b.team !== P.team) blast(b.p, b.splash, b.dmg * .45); } };
    if (b.mine) { const h = rayFoes(b.p, t2, sp * dt + .2, .4, P.team); if (h.foe) { h.foe.damage(b.dmg, h.hit, b.p, 'bolt'); end(); } }
    else if ((G.raid || b.ally) && (h => h.foe && h.foe !== b.src && (h.foe.own && h.foe.take(b.dmg * (h.hit.mul || 1), b.src), b.p.addScaledVector(t2, h.t), end(), true))(rayFoes(b.p, t2, sp * dt + .1, .1, b.team))) { }
    else if (!P.dead && !P.inside && !b.ally && !(G.raid && b.team === P.team)) { t3.copy(P.pos); if (!fly) t3.y += .95; const r = (fly ? 2.6 : .62) + b.s * .1; t1.subVectors(t3, b.p); const k = clamp(t1.dot(t2), 0, sp * dt); if (t4.copy(b.p).addScaledVector(t2, k).distanceToSquared(t3) < r * r) { G.cb.hurt(b.dmg, b.p); burst(b.p, 0xff6040, 8, 7, .2, .3); b.life = 0; } }
    if (rayWorld(b.p, t2, sp * dt + .05) < sp * dt) { burst(b.p, b.mine ? 0x7dffe0 : 0xff6a40, 6, 6, .16, .3); end(); }
    b.p.addScaledVector(b.v, dt); S.set(.085 * b.s, .085 * b.s, .42 * b.s + sp * .006); boltMesh.setMatrixAt(i, M.compose(b.p, Q.setFromUnitVectors(Zax, t2), S)); boltMesh.setColorAt(i, b.c);
  });
  boltMesh.count = live; boltMesh.visible = live > 0; if (live) { boltMesh.instanceMatrix.needsUpdate = true; boltMesh.instanceColor.needsUpdate = true; }
}

// ---------- missiles ----------
const miGeo = new Kit().cyl(.07, .07, .5, 0xc9c4b8, { r: [Math.PI / 2, 0, 0] }).add(new THREE.ConeGeometry(.07, .18, 10), 0xb5382a, { p: [0, 0, .33], r: [Math.PI / 2, 0, 0] }).mesh().geometry, miMat = new THREE.MeshStandardMaterial({ vertexColors: true });
const missiles = Array.from({ length: 34 }, () => { const m = new THREE.Mesh(miGeo, miMat); m.visible = false; m.life = 0; m.v = v3(); m.to = v3(); scene.add(m); return m; });
export function missile(p, v, o) { const m = missiles.find(a => a.life <= 0); if (!m) return; m.position.copy(p); m.v.copy(v); m.scale.setScalar(o.s || 1); m.life = o.life || 4; m.o = o; m.age = 0; m.visible = true; if (o.to) m.to.copy(o.to); return m; }
function updateMissiles(dt) {
  for (const m of missiles) {
    if (m.life <= 0) continue; m.life -= dt; m.age += dt; const o = m.o, sp = o.speed; let done = m.life <= 0;
    if (o.mine) { if (o.foe && !o.foe.dead && !o.hit.off) m.to.copy(o.hit.p); else o.foe = null; if (o.foe) { t1.subVectors(m.to, m.position); const d = t1.length(); if (m.age > .12) { t1.divideScalar(d).multiplyScalar(sp); m.v.lerp(t1, 1 - Math.exp(-(5 + m.age * 7) * dt)); } } m.v.setLength(lerp(m.v.length(), sp, dt * 4)); const h = rayFoes(m.position, t2.copy(m.v).normalize(), sp * dt + .3, .5, G.player.team); if (h.foe) { h.foe.damage(o.dmg, h.hit, m.position, 'missile'); done = true; } else if (rayWorld(m.position, t2, sp * dt) < sp * dt) done = true; }
    else { t1.subVectors(m.to, m.position); if (t1.length() < sp * dt * 1.4) { done = true; m.position.copy(m.to); } else { t1.setLength(sp); m.v.lerp(t1, 1 - Math.exp(-(1 + m.age * m.age * 9) * dt)); } }
    if (done) { m.life = 0; m.visible = false; boom(m.position, o.size || .6, o.mine ? 0xff8a40 : 0xff5a30); audio.play('boom'); if (!o.mine) blast(m.position, o.size * 3.2 + 1, o.dmg); kick(near(m.position, 30) * .4); continue; }
    m.position.addScaledVector(m.v, dt); m.quaternion.setFromUnitVectors(Zax, t2.copy(m.v).normalize()); const q = m.position, s = o.s || 1; sparks.add(q.x, q.y, q.z, 0, 0, 0, 4, 1.8, .7, 1, .22, .5 * s, .1, 1, 0); if (Math.random() < .6) puff(q, 0x6d6870, 1, .35 * s, .7, .3, .35);
  }
}
export function blast(p, r, dmg) { const P = G.player; if (P.dead || P.inside) return; t1.copy(P.pos); if (!G.map.fly) t1.y += .9; const d = t1.distanceTo(p); if (d < r) { G.cb.hurt(dmg * (1 - d / r * .5), p); if (!G.map.fly) { P.vel.addScaledVector(t1.sub(p).setY(0).normalize(), 9); P.vel.y = Math.max(P.vel.y, 5); P.ground = false; } } }
export function clearShots() { bolts.forEach(b => b.life = 0); missiles.forEach(m => { m.life = 0; m.visible = false; }); delays.length = 0; }
const delays = []; export const after = (t, f) => delays.push({ t, f, who: G.shooter });
export function updateShots(dt) { updateBolts(dt); updateMissiles(dt); for (let i = delays.length - 1; i >= 0; i--) if ((delays[i].t -= dt) <= 0) { const { f, who } = delays[i]; delays.splice(i, 1); G.shooter = who; f(); G.shooter = null; } }

// ---------- enemies ----------
export class Foe {
  constructor(hp) { this.own = true; this.hp = this.max = hp; this.hits = []; this.dead = false; this.flashT = 0; this.t = rnd(9); G.foes.push(this); }
  damage(n, h, p, kind) {
    if (this.dead || G.passive || n <= 0) return; if (h?.armor) { G.cb.hit(0, p, 'armor'); burst(p, 0xffc890, 3, 6, .14, .25); return; }
    const m = h?.mul || 1; n *= m; this.flashT = .08; if (!this.own) { G.cb.hit(n, p, m > 1 ? 'weak' : 'hit'); burst(p, 0xffb060, 5, 7, .16, .3); G.raid?.sendHit(this, n); return; } this.hp -= n; this.byMe = true; G.cb.hit(n, p, m > 1 ? 'weak' : 'hit'); burst(p, 0xffb060, 5, 7, .16, .3); this.onHit?.(n, h, kind);
    if (this.hp <= 0) this.die(kind);
  }
  take(n, src) { if (this.dead || !this.own) return; this.hp -= n; this.flashT = .08; this.byMe = false; if (this.hp <= 0) this.die(); }
  die() { this.dead = true; G.cb.kill(this); }
  glow(mat, dt) { this.flashT -= dt; mat.userData.u.uFlash.value.setScalar(this.flashT > 0 ? (fx.calm ? .16 : .7) : 0); }
}
// gunner and blade are the basic raiders. shield: only a slash, a Longwave shot or a shot from behind gets past it.
// lobber: throws grenades, his fuel tank blows up. rail: long red laser, then one hard shot. heavy: a hammer slam you jump or dash.
export const STY = { gunner: { style: 'raider', scale: 1.12 }, blade: { style: 'raider', light: true, scale: 1.08 }, shield: { style: 'raider', scale: 1.18, v: 2, armor: 0x54584f }, lobber: { style: 'raider', scale: 1.12, v: 1, trim: 0xd06a2c }, rail: { style: 'raider', light: true, scale: 1.1, v: 0, armor: 0x3a3436, trim: 0x8a2c24 }, heavy: { style: 'raider', scale: 1.62, v: 2, armor: 0x6e3c26, trim: 0xb98a3a } };
const HP = { gunner: 110, blade: 85, shield: 130, lobber: 100, rail: 75, heavy: 460 }, SHOOT = { gunner: [19, 9, 42], lobber: [25, 14, 40], rail: [44, 24, 75] }, MEL = { blade: [7.6, 2.6, .34, 13], shield: [4.8, 2.5, .42, 15], heavy: [4.6, 4, .8, 26] };
export class Fighter extends Foe {
  constructor(type, pos, o = {}) {
    super(HP[type] * (G.easy ? .75 : 1)); Object.assign(this, o); this.type = type; this.pos = pos.clone(); this.vel = v3(); const big = type === 'heavy', st = { ...STY[type], ...o.look }; if (type !== 'gunner' && type !== 'blade') st.scale = STY[type].scale; this.k = big ? 1.45 : 1; this.r = big ? .6 : .4; this.h = big ? 2.6 : 1.8; this.yaw = rnd(6); this.rig = makeFighter(st); G.root.add(this.rig.g);
    this.hits = [{ p: v3(), r: big ? 1.05 : .72, mul: 1 }, { p: v3(), r: big ? .46 : .36, mul: 2 }]; this.cool = rnd(1, 2.4); this.side = pick([1, -1]); this.slash = -1; this.swing = 0; this.ground = false; this.wind = 0; this.stun = 0; this.score = big ? 400 : HP[type] === 110 || type === 'blade' ? 100 : 160;
    if (SHOOT[type]) { this.gun = makeGun({ gunner: 0, lobber: 3, rail: 2 }[type], 1.1); this.rig.hand.add(this.gun); } else { this.blade = big ? makeHammer() : makeBlade(0xffc880, .9); this.rig.off.add(this.blade); }
    if (type === 'shield') { this.guard = this.shield = makeShield(); this.shield.castShadow = true; this.shield.position.set(-.1, 1.02, -.66); this.rig.g.add(this.shield); }
    if (type === 'lobber') { this.rig.torso.add(makeTank()); this.hits.push(this.tank = { p: v3(), r: .34, mul: 4 }); }
    this.idle = { pos: this.pos.clone(), vel: v3(), dead: true }; if (!o.quiet) this.spawn();
  }
  spawn() { this.pos.y += 9; this.vel.y = -10; tracer(t1.copy(this.pos).setY(this.pos.y + 26), t2.copy(this.pos).setY(this.pos.y - 9), 0x8a8070, .03, .7); }
  damage(n, h, p, kind) {
    if (this.guard && !this.dead && !G.passive && kind !== 'rail') {
      const P = G.player.pos, dx = P.x - this.pos.x, dz = P.z - this.pos.z, l = Math.hypot(dx, dz) || 1, front = (-Math.sin(this.yaw) * dx - Math.cos(this.yaw) * dz) / l;
      if (kind === 'slash') { this.breakGuard(); n *= .5; } else if (front > .25 && this.stun <= 0) { G.cb.hit(0, p, 'armor'); burst(p, 0xffd9a0, 5, 8, .16, .25); this.sk = .12; return; }
    }
    const tank = h && h === this.tank; super.damage(n, h, p, kind); if (tank && this.own && !this.dead && !G.passive) { this.hp = 0; this.die('tank'); }
  }
  breakGuard() { this.guard = null; this.shield.visible = false; const q = v3().copy(this.pos); q.y += 1.1; burst(q, 0xffc070, 34, 12, .3, .6); flash(q, 0xffc070, 90, .15); audio.play('clang'); kick(.35); G.cb.note?.('Guard broken', q); this.stun = 1.7; this.wind = 0; this.slash = -1; }
  onHit(n, h, kind) { this.flinch = Math.min(1, (this.flinch || 0) + (.35 + n / 90) / this.k / this.k); if (this.type === 'heavy') return; if (kind === 'slash' || n > 60 || this.type === 'rail' && n > 20) { this.stun = Math.max(this.stun, .35); this.wind = 0; this.slash = -1; if (this.type === 'rail') this.cool = Math.max(this.cool, .9); } }
  die(kind) {
    this.deadT = 0; const d = t1.subVectors(this.pos, G.player.pos).setY(0).normalize(); this.vel.copy(d).multiplyScalar((kind === 'slash' ? 7 : 5) / this.k); this.vel.y = 4; audio.play('kill'); if (this.shield) this.shield.visible = false;
    if (kind === 'tank') { const q = v3().copy(this.pos); q.y += 1; boom(q, 2, 0xff8a40); audio.play('boom'); kick(.6); this.vel.y = 9; const me = this.byMe; after(.06, () => { for (const f of [...G.foes]) if (f !== this && !f.dead && !f.ally && !f.cr && f.rig && f.pos?.distanceTo(q) < 6 && (f.team === this.team)) { if (f.guard) f.breakGuard(); f.damage(90, f.hits[0], f.hits[0].p, 'boom'); } }); }
    super.die();
  }
  update(dt) {
    const P = G.raid ? this.tgt || this.idle : G.player, rig = this.rig, moveBody = G.raid ? G.raid.move : walkBody, type = this.type; this.t += dt; this.glow(rig.mat, dt);
    this.kick = damp(this.kick || 0, 0, 13, dt); this.flinch = damp(this.flinch || 0, 0, 7, dt);
    if (this.dead) { this.deadT += dt; poseFighter(rig, { dead: this.deadT }, dt); moveBody(this, dt); this.vel.x *= .94; this.vel.z *= .94; this.vel.y -= 20 * dt; rig.g.position.copy(this.pos); rig.g.rotation.x = damp(rig.g.rotation.x, 1.45, 7 / this.k, dt); rig.g.position.y += .15; if (this.deadT > 2.4) { puff(t1.copy(this.pos).setY(this.pos.y + .3), U.dust.value ? 0xc08a50 : 0x4a4c55, 8, 1.1, 1.3, 1.2, .5); this.gone = true; } return; }
    t3.subVectors(P.pos, this.pos); const dist = Math.hypot(t3.x, t3.z), dy = t3.y, want = Math.atan2(-t3.x, -t3.z), aiming = type === 'rail' && this.wind > 0; this.yaw += angDiff(this.yaw, want) * Math.min(1, dt * (type === 'shield' ? 3.2 : type === 'heavy' ? (this.slash >= 0 || this.wind > .5 ? .6 : 3.5) : 7)); this.stun -= dt; this.cool -= dt;
    let fx = 0, fz = 0, sp = 0; const dx = t3.x / (dist || 1), dz = t3.z / (dist || 1); if (P.march && dist > 5) { fx = dx; fz = dz; sp = 5.5; } const R = SHOOT[type], gunner = !!R;
    if (this.stun <= 0 && !G.passive && !P.dead) {
      if (dist < 32 && this.own && type !== 'gunner' && type !== 'blade' && P === G.player) G.cb.meet?.(type);
      if (gunner) {
        const w = dist > R[0] ? 1 : dist < R[1] ? -1 : 0; if (Math.sin(this.t * .7) > .93) this.side *= -1; fx = dx * w - dz * this.side * .7; fz = dz * w + dx * this.side * .7; sp = 4.2;
        if (this.cool < 0 && dist < R[2]) {
          if (type === 'gunner') { this.wind += dt; sp = 1; if (this.wind > .5) { for (let i = 0; i < 3; i++) after(i * .13, () => { if (this.dead) return; const m = this.gun.localToWorld(t1.copy(this.gun.userData.muzzle)); t2.copy(P.pos).addScaledVector(P.vel, .25 * dist / 28); t2.y += 1.1; t2.sub(m).normalize(); t2.x += rnd(-.035, .035); t2.y += rnd(-.02, .02); t2.z += rnd(-.035, .035); bolt(m, t2.normalize(), 27, 7 * G.diff); this.kick = 1; audio.play('enemy'); }); this.wind = 0; this.cool = rnd(1.7, 3); } }
          else if (type === 'lobber') { this.wind += dt; sp = 1; if (this.wind > .55) { this.wind = 0; this.cool = rnd(2.8, 4.2); this.kick = 1.6; const m = this.gun.localToWorld(v3().copy(this.gun.userData.muzzle)), to = v3().copy(P.pos).addScaledVector(P.vel, .45); to.y = P.ground === false ? Math.max(groundAt(to.x, to.z, P.pos.y), P.pos.y - 6) : P.pos.y; const d = to.clone().sub(m).setY(0).multiplyScalar(.5); d.y = 13; missile(m, d, { to, speed: 17, size: .85, dmg: 21 * G.diff, life: 5, s: 1.5 }); marker(to, 3.6, clamp(dist / 13, 1.1, 2)); audio.play('swarm'); } }
          else { // rail
            const m = this.gun.localToWorld(t1.copy(this.gun.userData.muzzle)), to = t2.copy(P.pos); to.y += 1.05; this.los = (this.los || 0) - dt; if (this.los < 0) { this.los = .2; const d = t4.subVectors(to, m), l = d.length(); this.see = rayWorld(m, d.divideScalar(l), l) > l - 1; }
            if (this.see || this.wind > 1.15) { sp = 0; if (!this.wind) { this.lock = v3().copy(to); audio.play('charge'); } this.wind += dt; if (this.wind < 1.15) this.lock.lerp(to, 1 - Math.exp(-14 * dt)); const d = v3().subVectors(this.lock, m).normalize(), l = Math.min(90, rayWorld(m, d, 90)); tracer(m, t4.copy(m).addScaledVector(d, l), this.wind > 1.15 ? 0xffd0c0 : 0xff2a18, this.wind > 1.15 ? .07 : .032, .035); const gl = this.wind > 1.15; sparks.add(m.x, m.y, m.z, 0, 0, 0, gl ? 9 : 7, gl ? 6 : 1, gl ? 5 : .4, 1, .07, (.5 + this.wind * 1.3) * clamp(dist / 18, 1, 2.4), .3, 0, 0); if (this.wind > 1.42) { this.wind = 0; this.cool = rnd(2.6, 4); this.kick = 2; bolt(m, d, 150, 27 * G.diff, 0xff5030, 1.5); audio.play('rail'); } } else { this.wind = 0; sp = 4.2; }
          }
        }
      } else {
        const Z = MEL[type];
        if (this.slash < 0) { fx = dx; fz = dz; sp = dist > Z[1] - .3 ? Z[0] : 0; if (dist < Z[1] && this.cool < 0 && Math.abs(dy) < 2.2) { this.wind += dt; sp = 0; if (type === 'heavy' && !this.mk) this.mk = marker(t1.set(this.pos.x + dx * 2.2, this.pos.y, this.pos.z + dz * 2.2), 4.6, 1); if (this.wind > Z[2]) { this.wind = 0; this.slash = 0; this.swing++; this.struck = false; const u = type === 'blade' ? 7 : 4; this.vel.x += dx * u; this.vel.z += dz * u; audio.play('slash'); } } else { this.wind = 0; this.mk = null; } }
        else {
          this.slash += dt * (type === 'heavy' ? 1.6 : 2); if (this.slash > .3 && !this.struck) {
            this.struck = true; this.mk = null;
            if (type === 'heavy') { const q = v3(this.pos.x + dx * 2.2, this.pos.y, this.pos.z + dz * 2.2); ring(q, 0xffb060, 7, .45, true); puff(q, U.dust.value ? 0xc08a50 : 0x6a6c74, 12, 1.6, 1.4, 6, .5); burst(q, 0xffa050, 20, 10, .24, .4); audio.play('step'); kick(near(q, 26)); if (P.pos.distanceTo(q) < 4.9 && Math.abs(dy) < 1) { if (P === G.player) { if (!G.cb.melee(Z[3] * G.diff, this) && !P.dead && P.safe <= 0) { P.vel.set(dx * 11, 6, dz * 11); P.ground = false; } } else P.own && P.take?.(Z[3]); } }
            else if (dist < 3) { if (P === G.player) G.cb.melee(Z[3] * G.diff, this); else P.own && P.take?.(Z[3]); }
          } if (this.slash > 1) { this.slash = -1; this.cool = type === 'heavy' ? rnd(1, 1.8) : rnd(.7, 1.4); }
        }
      }
      for (const f of G.foes) if (f !== this && f.pos && !f.dead) { const ax = this.pos.x - f.pos.x, az = this.pos.z - f.pos.z, d2 = ax * ax + az * az; if (d2 < 3 && d2 > .001) { fx += ax / d2; fz += az / d2; } }
      if (!this.on && this.ground && groundAt(this.pos.x + fx * 1.3, this.pos.z + fz * 1.3, this.pos.y + .3) < this.pos.y - 2.5) { fx = fz = 0; this.side *= -1; }
    }
    const l = Math.hypot(fx, fz) || 1; this.vel.x = damp(this.vel.x, fx / l * sp, 7, dt); this.vel.z = damp(this.vel.z, fz / l * sp, 7, dt); { const gap = .95 * this.k; if (P === G.player && dist < gap && Math.abs(dy) < 1.6 && !P.dead) { const m = Math.min(gap - dist, 6 * dt), ux = dist > .05 ? dx : Math.sin(this.yaw), uz = dist > .05 ? dz : Math.cos(this.yaw); this.pos.x -= ux * m; this.pos.z -= uz * m; } } this.vel.y -= 24 * dt; moveBody(this, dt);
    if (this.landed) { this.landed = 0; ring(this.pos, 0xffa080, 2.5 * this.k, .35, true); puff(this.pos, 0x55505a, 4, .8, .8, 2, .4); }
    if (this.pos.y < G.map.kill - 6) { this.hp = 0; this.die(); this.gone = true; }
    if (this.wind > 0 && Math.random() < .5) { const m = (gunner ? this.gun : this.blade).localToWorld(t1.set(0, 0, type === 'heavy' ? -1.2 : -.6)); sparks.add(m.x, m.y, m.z, 0, 0, 0, 4, 1.2, .6, 1, .1, (.5 + this.wind) * this.k, .1); }
    const v = Math.hypot(this.vel.x, this.vel.z), c = Math.cos(this.yaw), s = Math.sin(this.yaw); rig.g.position.copy(this.pos); rig.g.rotation.y = this.yaw; if (type === 'heavy') rig.g.rotation.x = damp(rig.g.rotation.x, this.wind > 0 ? .16 : this.slash >= 0 ? -.3 : 0, 9, dt);
    if (this.guard) { this.sk = Math.max(0, (this.sk || 0) - dt); const w = this.wind > 0 || this.slash >= 0; this.shield.position.x = damp(this.shield.position.x, w ? -.5 : -.1, 12, dt); this.shield.position.z = -.66 + this.sk * .8; this.shield.rotation.y = damp(this.shield.rotation.y, w ? .5 : 0, 12, dt); }
    poseFighter(rig, { speed: v / this.k, fwd: (-this.vel.x * s - this.vel.z * c) / this.k, side: (this.vel.x * c - this.vel.z * s) / 7, air: !this.ground, aim: gunner && dist < R[2] + 3 && !P.dead, pitch: clamp(Math.atan2(dy, dist), -.7, .7), slash: this.slash, swing: type === 'heavy' ? 2 : this.swing, vy: this.vel.y, kick: this.kick, flinch: this.stun > .5 ? .8 : this.flinch, guard: !gunner && dist < 6 && !P.dead }, dt);
    this.hits[0].p.copy(this.pos).y += 1.05 * this.k; this.hits[1].p.copy(this.pos).y += 2.08 * this.k; if (this.tank) this.tank.p.set(this.pos.x + s * .5, this.pos.y + 1.45, this.pos.z + c * .5);
  }
  dispose() { G.root.remove(this.rig.g); }
}
// is something about to hit the player? used for the perfect dodge
export function threat() {
  const p = t1.copy(G.player.pos); p.y += 1; const T = G.player.team;
  for (const b of bolts) if (b.life > 0 && !b.mine && !b.ally && !(G.raid && b.team === T)) { t2.subVectors(p, b.p); const d = t2.length(), sp = b.v.length(); if (d < Math.max(5, sp * .16) && t2.dot(b.v) > d * sp * .85) return true; }
  for (const m of missiles) if (m.life > 0 && !m.o.mine && m.to.distanceTo(p) < 4.5 && m.position.distanceTo(m.to) < m.o.speed * .3) return true;
  for (const f of G.foes) if (!f.dead && f.type && !(f.team !== undefined && f.team === T)) { const d = f.pos.distanceTo(G.player.pos); if (f.type === 'rail' ? f.wind > 1.1 : MEL[f.type] && d < MEL[f.type][1] + 1.6 && (f.wind > MEL[f.type][2] * .35 || f.slash >= 0 && !f.struck)) return true; }
  return false;
}
// a friend who runs with the player, shoots, and rides along on crawlers. Nothing can hurt her.
export class Ally extends Fighter {
  constructor(look, pos) { super('gunner', pos, { quiet: true, look }); this.ally = true; this.type = 'ally'; this.team = G.player.team ??= 1; this.hits.forEach(h => h.off = true); this.shot = 0; this.wait = 1; }
  damage() { } take() { } die() { }
  update(dt) {
    const P = G.player, rig = this.rig; this.t += dt; this.glow(rig.mat, dt); this.kick = damp(this.kick || 0, 0, 13, dt); this.wait -= dt; this.find = (this.find || 0) - dt;
    if (this.find < 0 || this.foe?.dead) { this.find = .4; this.foe = null; let bd = this.on ? 60 : 38; for (const f of G.foes) if (!f.dead && !f.ally && !f.cr && !f.boss && f.pos && !(f.team !== undefined && f.team === this.team && G.raid)) { const d = f.pos.distanceTo(this.pos); if (d < bd) { bd = d; this.foe = f; } } }
    const f = G.passive || this.busy ? null : this.foe; let fx = 0, fz = 0, sp = 0, want = P.face;
    if (this.on) { this.pos.copy(this.on.m.g.localToWorld(t1.copy(this.lp))); this.vel.copy(this.on.vel); this.ground = true; want = this.on.yaw; }
    else {
      const s = Math.sin(P.yaw), c = Math.cos(P.yaw), k = -3.4; t1.set(P.pos.x - c * 2.7 + s * k, 0, P.pos.z + s * 2.7 + c * k); let dx = t1.x - this.pos.x, dz = t1.z - this.pos.z; const d = Math.hypot(dx, dz) || 1;
      if (d > 34 || this.pos.y < P.pos.y - 9 && P.ground) { if (P.ground || d > 60) { this.pos.set(P.pos.x + c * 2, P.pos.y + .4, P.pos.z - s * 2); this.vel.set(0, 0, 0); puff(this.pos, U.dust.value ? 0xc08a50 : 0x55505a, 5, 1, 1, 2, .4); } }
      else if (!G.passive && d > (f ? 6 : 1.2)) { fx = dx / d; fz = dz / d; sp = Math.min(10.5, 2 + d * 1.5); want = Math.atan2(-fx, -fz); } else if (f && !G.passive) { fx = Math.cos(this.t * .9) * c; fz = -Math.cos(this.t * .9) * s; sp = 2.6; }
      this.vel.x = damp(this.vel.x, fx * sp, 7, dt); this.vel.z = damp(this.vel.z, fz * sp, 7, dt); this.vel.y -= 24 * dt; const ox = this.pos.x, oz = this.pos.z; (G.raid ? G.raid.move : walkBody)(this, dt); if (sp > 4 && this.ground && Math.hypot(this.pos.x - ox, this.pos.z - oz) < sp * dt * .3) this.vel.y = 9.5;
    }
    let pit = 0; if (f) { t3.subVectors(f.pos, this.pos); want = Math.atan2(-t3.x, -t3.z); pit = clamp(Math.atan2(t3.y, Math.hypot(t3.x, t3.z)), -.7, .7); if (this.wait < 0 && (this.shotT = (this.shotT || 0) - dt) < 0) { this.shotT = .13; const m = this.gun.localToWorld(v3().copy(this.gun.userData.muzzle)), q = v3().copy(f.pos); q.y += f.rig ? 1.1 : 0; q.sub(m).normalize(); q.x += rnd(-.02, .02); q.y += rnd(-.02, .02); q.z += rnd(-.02, .02); const was = G.shooter; G.shooter = this; bolt(m, q.normalize(), 85, 9, 0x8dffe4, 1); G.shooter = was; this.kick = 1; audio.play('enemy'); if (++this.shot > 3) { this.shot = 0; this.wait = rnd(.6, 1.2); } } }
    this.yaw += angDiff(this.yaw, want) * Math.min(1, dt * 9); const v = this.on ? 0 : Math.hypot(this.vel.x, this.vel.z), c = Math.cos(this.yaw), s = Math.sin(this.yaw); rig.g.position.copy(this.pos); rig.g.rotation.y = this.yaw;
    poseFighter(rig, { speed: v, fwd: -this.vel.x * s - this.vel.z * c, side: (this.vel.x * c - this.vel.z * s) / 7, air: !this.ground, aim: !!f, pitch: pit, slash: -1, swing: 0, vy: this.vel.y, kick: this.kick }, dt);
  }
}
export class Drone extends Foe {
  constructor(pos, big) { super(big ? 170 : 55); this.big = big; this.idle = { pos: pos.clone(), vel: v3(), dead: true }; const d = makeDrone(0xffb060, big ? 3 : 1); this.m = d; this.pos = pos.clone(); this.vel = v3(); G.root.add(d.g); this.hits = [{ p: this.pos, r: big ? 3 : .8, mul: 1 }]; this.a = rnd(6.28); this.cool = rnd(1.2, 3); this.dir = pick([1, -1]); this.score = big ? 150 : 80; this.hgt = big ? rnd(-8, 14) : rnd(2.6, 5.2); this.rad = big ? rnd(34, 60) : rnd(8, 15); }
  die() { boom(this.pos, this.big ? 1.6 : .7, 0xff7a38); audio.play('boom'); super.die(); this.gone = true; }
  update(dt) {
    const P = G.raid ? this.tgt || this.idle : G.player, g = this.m.g, b = this.big; this.t += dt; this.glow(this.m.mat, dt); this.a += this.dir * dt * (b ? .45 : .55); this.m.rot.forEach((r, i) => r.rotation.y += dt * 40 * (i ? 1 : -1));
    t1.set(P.pos.x + Math.cos(this.a) * this.rad, P.pos.y + this.hgt + Math.sin(this.t * 1.7) * (b ? 4 : .7), P.pos.z + Math.sin(this.a) * this.rad); if (!b) t1.y = Math.max(t1.y, groundAt(t1.x, t1.z, 99) + 2);
    t2.subVectors(t1, this.pos).multiplyScalar(b ? .9 : 1.6).clampLength(0, b ? 46 : 13); t2.addScaledVector(U.wind.value, .06 * wind.gust); this.vel.lerp(t2, 1 - Math.exp(-3 * dt)); this.pos.addScaledVector(this.vel, dt);
    if (b) for (const q of G.map.boxes) if (this.pos.x > q.min.x - 4 && this.pos.x < q.max.x + 4 && this.pos.z > q.min.z - 4 && this.pos.z < q.max.z + 4 && this.pos.y < q.max.y + 5 && this.pos.y > q.min.y - 5) this.pos.y = damp(this.pos.y, q.max.y + 6, 6, dt);
    t3.subVectors(P.pos, this.pos); if (!b) t3.y += 1; const d = t3.length(); g.position.copy(this.pos); const yaw = Math.atan2(-t3.x, -t3.z); g.rotation.set(0, 0, 0); g.rotation.order = 'YXZ'; const c = Math.cos(yaw), s = Math.sin(yaw); g.rotation.set(clamp(Math.asin(t3.y / d), -.8, .8), yaw, -clamp((this.vel.x * c - this.vel.z * s) * .05, -.6, .6));
    this.cool -= dt; if (this.cool < 0 && !G.passive && !P.dead && d < (b ? 150 : 40)) { this.cool = rnd(1.8, 3.4); const n = b ? 4 : 2; for (let i = 0; i < n; i++) after(i * .16, () => { if (this.dead) return; const sp = b ? 95 : 24; t2.copy(P.pos).addScaledVector(P.vel, .7 * d / sp).sub(this.pos); if (!b) t2.y += 1; t2.normalize(); t2.x += rnd(-.03, .03); t2.y += rnd(-.03, .03); bolt(t1.copy(this.pos).addScaledVector(t2, b ? 3 : .7), t2.normalize(), sp, (b ? 7 : 5) * G.diff, 0xff6a38, b ? 4 : .9); audio.play('enemy'); }); }
  }
  dispose() { G.root.remove(this.m.g); }
}

// ---------- the duellist ----------
export class Kestrel extends Foe {
  constructor(pos) {
    super(G.easy ? 1700 : 3300); this.name = 'Kestrel'; this.boss = true; this.score = 2500; this.pos = pos.clone(); this.vel = v3(); this.r = .5; this.h = 2.4; this.yaw = 0; this.ground = false;
    this.rig = makeFighter({ armor: 0x2c3038, suit: 0x17181c, trim: 0xb99a5a, accent: 0xe8dcc0, glow: 0xffd9a0, style: 'boss', scale: 1.25 }); G.root.add(this.rig.g); this.blade = makeBlade(0xffd9a0, 1.6); this.rig.off.add(this.blade); this.gun = makeGun(0, 1.2); this.rig.hand.add(this.gun); this.scarf = new Cape(0xd8ccb0, 0x3a3226, 1.3);
    this.hits = [{ p: v3(), r: .8, mul: 1 }, { p: v3(), r: .36, mul: 1.8 }]; this.state = 'enter'; this.st = 0; this.slash = -1; this.swing = 0; this.pos.y += 26; this.vel.y = -18;
  }
  onHit(n, h, kind) { if (this.state === 'stagger') { this.hp -= n * .6; } }
  stagger() { this.state = 'stagger'; this.st = 0; this.slash = -1; this.vel.multiplyScalar(-.3); burst(this.hits[0].p, 0xfff0c0, 30, 16, .3, .6); }
  die(k) { super.die(k); this.deadT = 0; }
  update(dt) {
    const P = G.player, rig = this.rig; this.t += dt; this.st += dt; this.glow(rig.mat, dt); t3.subVectors(P.pos, this.pos); const dist = Math.hypot(t3.x, t3.z), dx = t3.x / (dist || 1), dz = t3.z / (dist || 1), rage = this.hp < this.max * .5;
    if (this.dead) { this.deadT += dt; if (Math.random() < dt * 9) burst(this.hits[0].p, 0xffb060, 10, 9, .25, .5); rig.g.rotation.x = damp(rig.g.rotation.x, 1.4, 2, dt); if (this.deadT > 1.7) { boom(this.hits[0].p, 1.6); audio.play('boom'); this.gone = true; } return; }
    this.yaw += angDiff(this.yaw, Math.atan2(-t3.x, -t3.z)) * Math.min(1, dt * (this.slash >= 0 ? 3 : 9)); let sp = 0, fx = 0, fz = 0, aim = false, dash = false; const go = (s) => { this.state = s; this.st = 0; this.n = 0; };
    if (!G.passive) switch (this.state) {
      case 'enter': if (this.ground && this.st > 1.2) go('stalk'); break;
      case 'stalk': fx = dx * .5 - dz * Math.sin(this.t * .8); fz = dz * .5 + dx * Math.sin(this.t * .8); sp = 4; if (this.st > (rage ? .7 : 1.25)) go(dist > 13 ? pick(['volley', 'rush', 'wave']) : pick(['rush', 'rush', 'wave', 'volley'])); break;
      case 'rush': if (this.st < .3) { sparks.add(this.pos.x, this.pos.y + 1.3, this.pos.z, 0, 0, 0, 4, .8, .4, 1, .1, 2.4, .4); } else if (dist > 3 && this.st < 1.3) { fx = dx; fz = dz; sp = 27; dash = true; puff(this.pos, 0x55505a, 1, .7, .6, 1, .4); } else go('combo'); break;
      case 'combo': if (this.slash < 0) { if (this.n >= (rage ? 4 : 3)) { go('stalk'); break; } this.slash = 0; this.swing = this.n++; this.struck = false; audio.play('slash'); this.vel.x += dx * 9; this.vel.z += dz * 9; }
        else { this.slash += dt * (rage ? 2 : 1.6); if (this.slash > .32 && !this.struck) { this.struck = true; if (dist < 3.9) { if (G.cb.melee(16 * G.diff, this)) { this.stagger(); break; } } ring(t1.copy(this.pos).addScaledVector(t2.set(dx, 0, dz), 1.6).setY(this.pos.y + 1.4), 0xff6040, 2.4, .2); } if (this.slash > 1) this.slash = -1; } break;
      case 'volley': aim = true; fx = -dz; fz = dx; sp = 5; if (this.st > .5 + this.n * .11) { this.n++; const m = this.gun.localToWorld(t1.copy(this.gun.userData.muzzle)); t2.copy(P.pos).addScaledVector(P.vel, .2).setY(P.pos.y + 1).sub(m).normalize(); t2.applyAxisAngle(UP, Math.sin(this.n * .9) * .13); bolt(m, t2, 31, 6 * G.diff, 0xffa050, 1.2); this.kick = 1; audio.play('enemy'); if (this.n > (rage ? 20 : 13)) go('stalk'); } break;
      case 'wave': if (this.n === 0 && this.st > .35) { this.n = 1; this.vel.y = 13; this.ground = false; audio.play('jump'); } if (this.n === 1 && this.st > .6 && this.ground) { this.n = 2; audio.play('boom'); kick(.6); ring(this.pos, 0xff7a40, 12, .7, true); boom(t1.copy(this.pos).setY(this.pos.y + .4), .7); for (let i = 0; i < (rage ? 22 : 15); i++) { const a = i / (rage ? 22 : 15) * 6.283; bolt(t1.copy(this.pos).setY(this.pos.y + .8), t2.set(Math.cos(a), 0, Math.sin(a)), 15, 9 * G.diff, 0xff5030, 1.8); } if (dist < 5) G.cb.hurt(16 * G.diff, this.pos); } if (this.st > 1.9) go('stalk'); break;
      case 'stagger': if (Math.random() < .3) burst(this.hits[1].p, 0xfff0c0, 2, 5, .15, .3); if (this.st > 1.9) go('stalk'); break;
    }
    const l = Math.hypot(fx, fz) || 1; this.vel.x = damp(this.vel.x, fx / l * sp, 8, dt); this.vel.z = damp(this.vel.z, fz / l * sp, 8, dt); this.vel.y -= 26 * dt; const e = 21.5; walkBody(this, dt); if (this.state !== 'enter') { this.pos.x = clamp(this.pos.x, -e, e); this.pos.z = clamp(this.pos.z, -e, e); }
    if (this.landed) { if (this.state === 'enter') { boom(this.pos, 1); audio.play('boom'); kick(.9); ring(this.pos, 0xffb060, 14, .8, true); } this.landed = 0; }
    const v = Math.hypot(this.vel.x, this.vel.z), c = Math.cos(this.yaw), s = Math.sin(this.yaw); rig.g.position.copy(this.pos); rig.g.rotation.y = this.yaw; this.kick = damp(this.kick || 0, 0, 13, dt); poseFighter(rig, { vy: this.vel.y, kick: this.kick, speed: v, fwd: -this.vel.x * s - this.vel.z * c, side: (this.vel.x * c - this.vel.z * s) / 7, air: !this.ground, aim, pitch: 0, slash: this.slash, swing: this.swing, dash, crouch: this.state === 'stagger' ? .3 : 0 }, dt);
    this.hits[0].p.copy(this.pos).y += 1.25; this.hits[1].p.copy(this.pos).y += 2.35; rig.g.updateMatrixWorld(true); this.scarf.update(rig, dt);
  }
  dispose() { G.root.remove(this.rig.g); scene.remove(this.scarf.mesh); }
}

// ---------- walking mech ----------
export class Mech extends Foe {
  constructor(z) {
    super(G.easy ? 2200 : 4200); this.name = 'Bastion walker'; this.boss = true; this.score = 5000; this.m = makeMech(); G.root.add(this.m.g); this.z = z; this.x = 0; this.hgt = 17; this.y = G.map.height(0, z) + 17; this.pos = v3(0, 0, z);
    this.legs = this.m.legs; this.legs.forEach((l, i) => { l.hp = l.max = G.easy ? 800 : 950; l.hit = { p: l.knee, r: 2.5, leg: l, label: 1 }; const f = this.home(l); l.foot.copy(f); l.from.copy(f); l.to.copy(f); });
    this.core = { p: v3(), r: 2.7, mul: 1, off: true, label: 1 }; this.body = { p: v3(), h: v3(6.4, 2.4, 8), armor: true }; this.top = { p: v3(), h: v3(5, 2, 5), armor: true }; this.hits = [...this.legs.map(l => l.hit), this.core, this.body, this.top];
    this.cool = 4; this.atk = 0; this.speed = 2.1; this.sway = 0; this.beam = -1;
  }
  get broken() { return this.legs.filter(l => l.broken).length; }
  home(l, lead = 0) { const x = this.x + l.x * 12, z = this.z + l.z * 11.5 - lead; return v3(x, G.map.height(x, z), z); }
  damage(n, h, p, kind) {
    if (G.passive || this.dead) return; if (h.leg) { const l = h.leg; if (l.broken) return; l.hp -= n; l.flashT = .08; G.cb.hit(n, p, 'weak'); burst(p, 0xffb060, 5, 8, .22, .3);
      if (l.hp <= 0) { l.broken = true; h.off = true; boom(l.knee, 2.2); audio.play('boom'); kick(.8); l.km.userData.u.uGlow.value = 0; this.stun = 1.2; G.cb.kill({ score: 500 }); if (this.broken === 4) { this.core.off = false; this.stun = 3; G.cb.event('core'); } else G.cb.event('leg'); } return; }
    super.damage(n, h, p, kind);
  }
  die() { super.die(); this.deadT = 0; }
  update(dt) {
    const P = G.player, m = this.m; this.t += dt; const br = this.broken, down = br === 4; this.stun = (this.stun || 0) - dt; this.glow(m.coreMat, dt); this.legs.forEach(l => { l.flashT = (l.flashT || 0) - dt; l.km.userData.u.uFlash.value.setScalar(l.flashT > 0 ? (fx.calm ? .18 : .8) : 0); });
    const v = this.dead || this.stun > 0 ? 0 : this.speed * [1, .9, .78, .66, .5][br]; this.vNow = damp(this.vNow || 0, v, 2, dt); this.z -= this.vNow * dt; this.x = Math.sin(this.z * .02) * 5; this.pos.set(this.x, G.map.height(this.x, this.z), this.z);
    if (this.dead) { this.deadT += dt; this.hgt = damp(this.hgt, 3.2, 1.6, dt); if (Math.random() < dt * 7) { t1.set(this.x + rnd(-8, 8), this.y + rnd(-3, 6), this.z + rnd(-9, 9)); boom(t1, rnd(1, 2.4)); audio.play('boom'); kick(.35); } m.coreMat.userData.u.uGlow.value = 1 + Math.sin(this.t * 40); if (this.deadT > 2.6 && !this.fin) { this.fin = true; for (let i = 0; i < 6; i++) boom(t1.set(this.x + rnd(-7, 7), this.y + rnd(-1, 6), this.z + rnd(-8, 8)), 4); kick(1.5); m.coreMat.userData.u.uGlow.value = 0; m.mat.userData.u.uGlow.value = .05; } }
    else this.hgt = damp(this.hgt, down ? 9.5 : 17 - br * .7, 1.5, dt);
    // feet: one diagonal pair at a time
    const other = i => (i === 0 || i === 3 ? [1, 2] : [0, 3]).some(k => this.legs[k].t < 1);
    this.legs.forEach((l, i) => {
      if (l.t < 1) { l.t = Math.min(1, l.t + dt / (1 + br * .12)); const k = l.t, e = k * k * (3 - 2 * k); l.foot.lerpVectors(l.from, l.to, e); l.foot.y += Math.sin(k * Math.PI) * (l.broken ? 1.2 : 4.6); if (l.t >= 1) { l.foot.copy(l.to); audio.play('step'); kick(near(l.foot, 60) * .55); puff(l.foot, 0xa8763f, 7, 3, 2.2, 5, .5); ring(l.foot, 0xffc080, 9, .6, true); if (!G.passive && P.ground && !(P.shoved > this.t) && l.foot.distanceTo(P.pos) < 5) { P.shoved = this.t + 2.5; G.cb.hurt(12 * G.diff, l.foot); t4.subVectors(P.pos, l.foot).setY(0); if (t4.lengthSq() < .01) t4.set(0, 0, 1); t4.normalize(); P.vel.set(t4.x * 13, 7, t4.z * 13); P.ground = false; } } }
      else if (!this.dead) { const h = this.home(l, 1.5); if (Math.hypot(h.x - l.foot.x, h.z - l.foot.z) > 4.6 && !other(i)) { l.from.copy(l.foot); l.to.copy(this.home(l, 5)); l.t = 0; } }
    });
    const fy = this.legs.reduce((a, l) => a + (l.t < 1 ? l.to.y : l.foot.y), 0) / 4; this.y = damp(this.y, fy + this.hgt + Math.sin(this.t * 1.6) * .25, 3, dt); m.body.position.set(this.x, this.y, this.z); const lift = i => this.legs[i].t < 1 ? Math.sin(this.legs[i].t * Math.PI) : 0;
    m.body.rotation.z = damp(m.body.rotation.z, (lift(0) + lift(2) - lift(1) - lift(3)) * .035 + (this.legs[0].broken - this.legs[1].broken + this.legs[2].broken - this.legs[3].broken) * -.06, 3, dt); m.body.rotation.x = damp(m.body.rotation.x, (this.legs[0].broken + this.legs[1].broken - this.legs[2].broken - this.legs[3].broken) * -.06, 2, dt);
    m.body.updateMatrixWorld(true);
    for (const l of this.legs) { // two-bone reach from hip to foot
      const H = m.body.localToWorld(t1.set(l.x * 6.6, -.4, l.z * 5.6)), F = t2.copy(l.foot); F.y += .8; t3.subVectors(F, H); let d = t3.length(); const A = 13, B = 15; d = clamp(d, 4, A + B - .1); t3.normalize(); const a = Math.acos(clamp((A * A + d * d - B * B) / (2 * A * d), -1, 1)); t4.set(l.x * .55, 1, l.z * .35); t4.addScaledVector(t3, -t4.dot(t3)).normalize(); l.knee.copy(H).addScaledVector(t3, Math.cos(a) * A).addScaledVector(t4, Math.sin(a) * A);
      l.up.position.copy(H); l.up.lookAt(l.knee); l.lo.position.copy(l.knee); l.lo.lookAt(F); l.kn.position.copy(l.knee); l.kn.quaternion.copy(l.up.quaternion); l.ft.position.copy(l.foot); if (l.broken && Math.random() < .12) { puff(l.knee, 0x2a262c, 1, 2.4, 2.4, 1.5, .6); burst(l.knee, 0xffa050, 2, 6, .2, .4); }
    }
    m.core.getWorldPosition(this.core.p); this.body.p.set(this.x, this.y + .8, this.z); this.top.p.set(this.x, this.y + 6, this.z + 2); if (!this.dead) m.coreMat.userData.u.uGlow.value = down ? 1.3 + Math.sin(this.t * 9) * .5 : .25;
    if (G.passive || this.dead) return;
    // guns
    t3.subVectors(P.pos, m.turret.getWorldPosition(t1)); const yaw = Math.atan2(-t3.x, -t3.z); m.turret.rotation.y += clamp(angDiff(m.turret.rotation.y, yaw), -dt * 1.3, dt * 1.3); this.cool -= dt;
    if (this.beam >= 0) {
      this.beam += dt; const o = m.turret.localToWorld(v3(0, .1, -10)); if (this.beam < 1.05) { this.aimP.lerp(t2.copy(P.pos).setY(P.pos.y + .8), 1 - Math.exp(-6 * dt)); tracer(o, this.aimP, 0xff4030, .05, .05); if (Math.random() < .5) sparks.add(o.x, o.y, o.z, 0, 0, 0, 5, 1, .4, 1, .12, 2 + this.beam * 3, .3); }
      else if (this.beam > 1.35 && !this.fired) { this.fired = true; t2.subVectors(this.aimP, o).normalize(); const L = rayWorld(o, t2, 220), e = t1.copy(o).addScaledVector(t2, L).clone(); tracer(o, e, 0xff6a40, .75, .4); boom(e, 1.7); audio.play('rail'); audio.play('boom'); kick(.6); blast(e, 6, 30 * G.diff); }
      if (this.beam > 2) { this.beam = -1; this.cool = rnd(2, 3.4); }
    } else if (this.cool < 0) {
      const a = this.atk++ % 3; if (a === 0) { this.beam = 0; this.fired = false; this.aimP = P.pos.clone(); audio.play('charge'); }
      else if (a === 1) { for (let i = 0; i < 7; i++) after(i * .16, () => { const x = P.pos.x + (i ? rnd(-8, 8) : 0) + P.vel.x * .7, z = P.pos.z + (i ? rnd(-8, 8) : 0) + P.vel.z * .7, to = v3(x, groundAt(x, z, 99), z); marker(to, 3.6, 1.5); const s = i % 2 ? 1 : -1, o = m.body.localToWorld(v3(6.8 * s, 5, -2.4)); missile(o, v3(rnd(-6, 6), 30, -6), { to, speed: Math.max(26, o.distanceTo(to) / 1.15), dmg: 17 * G.diff, size: .9, s: 2.6, life: 6 }); audio.play('swarm'); }); this.cool = 4.2; }
      else { for (let i = 0; i < 14; i++) after(i * .1, () => { if (this.dead) return; const o = m.body.localToWorld(v3(i % 2 ? 2.2 : -2.2, -2, -13)); t2.copy(P.pos).addScaledVector(P.vel, .5).setY(P.pos.y + .8).sub(o).normalize(); t2.x += rnd(-.05, .05); t2.y += rnd(-.02, .03); t2.z += rnd(-.05, .05); bolt(o, t2.normalize(), 46, 6 * G.diff, 0xff7040, 2); audio.play('enemy'); }); this.cool = 3.4; }
    }
  }
  dispose() { G.root.remove(this.m.g); }
}

// ---------- enemy gunship ----------
export class Gunship extends Foe {
  constructor() {
    super(G.easy ? 1100 : 2200); this.name = 'Shrike gunship'; this.boss = true; this.score = 5000; this.m = makeGunship(); G.root.add(this.m.g); this.pos = v3(30, 14, -70); this.vel = v3(); this.yaw = 0; this.pods = this.m.pods.map(p => ({ ...p, dead: false, hp: G.easy ? 560 : 1100, max: G.easy ? 560 : 1100, hit: { p: v3(), r: 2.1, label: 1 } })); this.pods.forEach(p => p.hit.pod = p);
    this.core = { p: v3(), r: 1.9, mul: 1.2, off: true, label: 1 }; this.body = { p: this.pos, r: 1.7, armor: true }; this.hits = [...this.pods.map(p => p.hit), this.core, this.body]; this.state = 'orbit'; this.st = 0; this.a = .6; this.n = 0; this.drops = 0;
  }
  damage(n, h, p, kind) { if (h.pod) { const q = h.pod; if (q.dead || G.passive) return; q.hp -= n; q.flashT = .08; this.flashT = .05; G.cb.hit(n, p, 'weak'); burst(p, 0xffb060, 5, 8, .22, .3); if (q.hp <= 0) { q.dead = true; h.off = true; boom(h.p, 2.2); audio.play('boom'); kick(.8); G.cb.kill({ score: 700 }); this.state = 'reel'; this.st = 0; if (this.pods.every(k => k.dead)) { this.core.off = false; this.body.off = true; G.cb.event('core'); } else G.cb.event('engine'); } return; } super.damage(n, h, p, kind); }
  die() { super.die(); this.deadT = 0; }
  update(dt) {
    const P = G.player, g = this.m.g; this.t += dt; this.st += dt; this.glow(this.m.mat, dt); const lost = this.pods.filter(p => p.dead).length;
    if (this.dead) { this.deadT += dt; this.vel.lerp(t1.set(14, -9 - this.deadT * 7, 26), dt); this.pos.addScaledVector(this.vel, dt); g.position.copy(this.pos); g.rotation.z += dt * 2.6; g.rotation.x += dt * .5; if (Math.random() < .5) puff(this.pos, 0x1e1a20, 2, 3, 2.4, 2, .8); if (Math.random() < dt * 8) boom(t1.copy(this.pos).add(t2.set(rnd(-4, 4), rnd(-1, 2), rnd(-5, 5))), 1.6); if (this.pos.y < -5 && !this.fin) { this.fin = true; for (let i = 0; i < 6; i++) boom(t1.copy(this.pos).add(t2.set(rnd(-6, 6), rnd(0, 7), rnd(-6, 6))), 4); audio.play('boom'); kick(1.4); g.visible = false; } return; }
    let to = t1, face = null; const go = s => { this.state = s; this.st = 0; this.n = 0; };
    if (G.passive) { to.set(4 + Math.sin(this.t * .6) * 1.5, 8 + Math.sin(this.t) * .5, -14 + Math.sin(this.t * .4) * 2); face = v3(0, 1, 12); }
    else switch (this.state) {
      case 'orbit': this.a += dt * .34; to.set(Math.cos(this.a) * 25, 7 + Math.sin(this.t * .9) * 2, P.pos.z + Math.sin(this.a) * 21 - 4); if (this.st > 1.2 && this.st % 2.1 < 1.15) { if (this.st > 1.2 + this.n * .11) { this.n = Math.floor((this.st - 1.2) / .11) + 1; this.gun(); } } if (this.st > 8.5) go(pick(['salvo', 'rake'])); break;
      case 'salvo': to.set(P.pos.x + 20 * Math.sign(this.pos.x || 1), 11, P.pos.z - 6); if (this.st > 1 + this.n * .22 && this.n < 8) { const i = this.n++, x = clamp(P.pos.x + (i ? rnd(-4, 4) : 0), -3.5, 3.5), z = P.pos.z + (i ? rnd(-9, 9) : 0), m = v3(x, 0, z); marker(m, 3, 1.35); missile(g.localToWorld(v3(i % 2 ? 2.4 : -2.4, -.4, -1.5)), t2.set(rnd(-8, 8), 14, rnd(-8, 8)), { to: m, speed: 26, dmg: 15 * G.diff, size: .8, s: 1.8, life: 5 }); audio.play('swarm'); } if (this.st > 4.4) go(lost && this.drops < 2 ? 'drop' : 'orbit'); break;
      case 'rake': { const k = clamp((this.st - 1.5) / 3, 0, 1); to.set(3 * Math.sin(this.t), 13, P.pos.z - 44 + k * 88); if (this.st < 1.5) to.z = P.pos.z - 46; else if (k < 1 && this.st > 1.5 + this.n * .11) { this.n++; const z = this.pos.z + 5, x = Math.sin(this.n * .55) * 2.6; if (Math.abs(z) < 70) { const e = v3(x, 0, z); tracer(g.localToWorld(v3(.28, -1.35, -6.4)), e, 0xffa050, .1, .12); burst(e, 0xffa050, 6, 9, .2, .35); puff(e, 0x8a6a50, 1, .8, .7, 2, .5); blast(e, 1.9, 9 * G.diff); audio.play('rifle'); } } if (this.st > 5) go('orbit'); break; }
      case 'drop': to.set(6.5, 6.5, P.pos.z - 17); if (this.st > 1.8 && this.n < 3) { this.n++; this.st = 1.3; const f = new Fighter(this.n % 2 ? 'blade' : 'gunner', v3(rnd(-2, 2), 0, P.pos.z - 14 - this.n * 2)); if (Math.abs(f.pos.z) > 66) f.pos.z = P.pos.z + 12; } if (this.n >= 3) { this.drops++; go('orbit'); } break;
      case 'reel': to.copy(this.pos).add(t2.set(8, 3, -6)); g.rotation.z += dt * 2 * Math.sin(this.st * 6); if (this.st > 1.8) go(lost === 1 ? 'drop' : 'orbit'); break;
    }
    t2.subVectors(to, this.pos).multiplyScalar(1.5).clampLength(0, this.state === 'rake' ? 34 : 22); this.vel.lerp(t2, 1 - Math.exp(-2.4 * dt)); this.pos.addScaledVector(this.vel, dt); face = face || P.pos; t3.subVectors(face, this.pos); this.yaw += angDiff(this.yaw, Math.atan2(-t3.x, -t3.z)) * Math.min(1, dt * 3); const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    g.position.copy(this.pos); g.rotation.order = 'YXZ'; g.rotation.y = this.yaw; g.rotation.x = damp(g.rotation.x, clamp(Math.atan2(t3.y, Math.hypot(t3.x, t3.z)) * .55, -.6, .3), 4, dt); g.rotation.z = damp(g.rotation.z, -clamp((this.vel.x * c - this.vel.z * s) * .035, -.6, .6) + (this.pods[0].dead - this.pods[1].dead) * -.2, 4, dt); g.updateMatrixWorld(true);
    this.pods.forEach(p => { if (!p.dead) p.rot.rotation.y += dt * 30; p.p.getWorldPosition(p.hit.p); if (p.dead && Math.random() < .35) { puff(p.hit.p, 0x211d22, 1, 1.8, 1.5, 1.5, .7); if (Math.random() < .3) burst(p.hit.p, 0xffa050, 3, 7, .2, .4); } }); g.localToWorld(this.core.p.set(0, .4, -3.8));
  }
  gun() { const P = G.player, o = this.m.g.localToWorld(v3(this.n % 2 ? .28 : -.28, -1.35, -6.4)); t2.copy(P.pos).addScaledVector(P.vel, .45).setY(P.pos.y + .8).sub(o).normalize(); t2.x += rnd(-.05, .05); t2.y += rnd(-.03, .03); t2.z += rnd(-.05, .05); bolt(o, t2.normalize(), 40, 3.6 * G.diff, 0xff7a40, 1.6); audio.play('enemy'); }
  dispose() { G.root.remove(this.m.g); }
}

// ---------- sky carrier ----------
export class Carrier extends Foe {
  constructor() {
    super(G.easy ? 2200 : 4200); this.name = 'Carrier Oberon'; this.boss = true; this.score = 6000; this.pos = v3(); const m = this.m = makeCarrier(); G.root.add(m.g); m.g.updateMatrixWorld(true); const b = (x, y, z, w, h, d) => ({ min: v3(x - w / 2, y - h / 2, z - d / 2), max: v3(x + w / 2, y + h / 2, z + d / 2) });
    G.map.boxes.push(b(0, 0, 0, 34, 15, 92), b(0, -.5, -58, 20, 9, 34), b(10, 14, 18, 11, 15, 16), b(0, -8, 4, 24, 5, 60), b(-7, 8.6, 34, 5, 3, 5)); for (const s of [1, -1]) for (const z of [-26, 28]) G.map.boxes.push(b(20 * s, 0, z, 8, 2.4, 7));
    this.eng = m.engines.map(e => { const q = { ...e, hp: G.easy ? 480 : 900, hit: { p: e.p.getWorldPosition(v3()), r: 4.4, label: 1 } }; q.hit.part = q; return q; }); this.tur = m.turrets.map(e => { const q = { ...e, hp: 320, small: true, cool: rnd(1, 4), hit: { p: e.p.getWorldPosition(v3()), r: 2.7 } }; q.hit.p.y += Math.sign(q.hit.p.y); q.hit.part = q; return q; });
    this.core = { p: m.core.getWorldPosition(v3()), r: 4, mul: 1, off: true, label: 1 }; this.shield = { p: this.core.p, r: 6.2, armor: true, shield: true }; this.hits = [...this.eng.map(e => e.hit), ...this.tur.map(e => e.hit), this.shield, this.core];
  }
  damage(n, h, p, kind) {
    if (h.shield) this.m.shield.material.uniforms.uHit.value = .5; if (h.part) { const q = h.part; if (q.dead || G.passive) return; q.hp -= n; q.flashT = .08; G.cb.hit(n, p, q.small ? 'hit' : 'weak'); burst(p, 0xffb060, 5, 16, .5, .35); if (q.hp <= 0) { q.dead = true; h.off = true; boom(h.p, q.small ? 2.4 : 5.5); audio.play('boom'); kick(.7); q.mat.userData.u.uGlow.value = 0; G.cb.kill({ score: q.small ? 200 : 700 }); if (!q.small) { if (this.eng.every(e => e.dead)) { this.core.off = false; this.shield.off = true; this.m.shield.visible = false; ring(this.core.p, 0x9df0ff, 40, .9); G.cb.event('core'); } else G.cb.event('engine'); } } return; }
    super.damage(n, h, p, kind);
  }
  die() { super.die(); this.deadT = 0; }
  update(dt) {
    const P = G.player, m = this.m; this.t += dt; this.glow(m.coreMat, dt); const sh = m.shield.material.uniforms.uHit; sh.value *= Math.exp(-8 * dt);
    for (const e of this.eng) { e.flashT = (e.flashT || 0) - dt; e.mat.userData.u.uFlash.value.setScalar(e.flashT > 0 ? (fx.calm ? .18 : .8) : 0); if (!e.dead) e.rot.rotation.y += dt * 16; else if (Math.random() < .5) { puff(t1.copy(e.hit.p).add(t2.set(rnd(-3, 3), 0, rnd(-3, 3))), 0x1c1a20, 1, 7, 3, 4, .7); if (Math.random() < .2) burst(e.hit.p, 0xffa050, 5, 16, .6, .5); } }
    if (this.dead) { this.deadT += dt; m.g.position.y -= dt * this.deadT * 4; m.g.rotation.x = damp(m.g.rotation.x, -.3, .5, dt); m.g.rotation.z = damp(m.g.rotation.z, .2, .5, dt); if (Math.random() < dt * 11) { boom(t1.set(rnd(-15, 15), rnd(-4, 9) + m.g.position.y, rnd(-55, 42)), rnd(3, 7)); audio.play('boom'); kick(.3); } return; }
    if (G.passive || P.dead) return;
    for (const q of this.tur) { if (q.dead) continue; q.flashT = (q.flashT || 0) - dt; q.mat.userData.u.uFlash.value.setScalar(q.flashT > 0 ? (fx.calm ? .18 : .8) : 0); t3.subVectors(P.pos, q.hit.p); const d = t3.length(); q.p.rotation.y = Math.atan2(-t3.x, -t3.z); q.cool -= dt; const up = q.hit.p.y > 0 ? t3.y > -4 : t3.y < 4; if (q.cool < 0 && d < 170 && up) { q.cool = rnd(2.4, 4.4); for (let i = 0; i < 4; i++) after(i * .15, () => { if (q.dead) return; t2.copy(P.pos).addScaledVector(P.vel, .75 * d / 90).sub(q.hit.p).normalize(); t2.x += rnd(-.03, .03); t2.y += rnd(-.03, .03); t2.z += rnd(-.03, .03); bolt(t1.copy(q.hit.p).addScaledVector(t2, 4.5), t2.normalize(), 90, 6 * G.diff, 0xffa040, 4.5); }); } }
  }
  dispose() { G.root.remove(this.m.g); }
}
