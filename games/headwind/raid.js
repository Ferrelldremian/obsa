// The Glass Waste: a big desert with crawlers, loot, raiders, big battles and the new story chapters.
import { THREE, terrain, v3, U, scene, camera, setSky, wind, windRibbons, drift, Kit, clamp, lerp, rnd, pick, damp, angDiff, sparks, burst, puff, boom, tracer, ring, flash, audio, touch, quality } from './engine.js';
import { crest, grass, sandMaterial, updraft, banner, sign, canyon, stones } from './maps.js';
import { LOOKS, dress, makeCrawler, makeBike, makeCrate, makeFighter, poseFighter, makeGun, makeBlade, Cape, KINDS, GUNCOL, DARK, STEEL, GUN } from './models.js';
import { Ally, G, kick, groundAt, rayWorld, rayMachines, rayFoes, moveBody, bolt, missile, after, Foe, Fighter, Drone } from './actors.js';
import { LOOK, finisher, bikeChase, Cine } from './story.js';
import { net } from './net.js';

const t1 = v3(), t2 = v3(), t3 = v3(), t4 = v3(), PI = Math.PI;
export const PAINT = [0xb5382a, 0x2a8c84, 0xd89a2a, 0x6a4ab0, 0xd8d2c4];
export const MAIN = { coil: { name: 'Coil cannon', rate: 1.5, col: 0x8dffe4 }, rack: { name: 'Rocket rack', rate: 3.4, col: 0xff5a4d }, arc: { name: 'Arc lance', rate: .09, col: 0xc58bff } };
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const r1 = n => Math.round(n * 10) / 10, r2 = n => Math.round(n * 100) / 100, num = (n, d = 0) => Number.isFinite(+n) ? +n : d;
export const toL = (c, p, o) => { const x = p.x - c.pos.x, z = p.z - c.pos.z, k = Math.cos(c.yaw), s = Math.sin(c.yaw); return o.set(k * x - s * z, p.y - c.pos.y, s * x + k * z); };
export const toW = (c, p, o) => { const x = p.x, z = p.z, k = Math.cos(c.yaw), s = Math.sin(c.yaw); return o.set(c.pos.x + k * x + s * z, c.pos.y + p.y, c.pos.z - s * x + k * z); };
const turn = (v, a) => { const k = Math.cos(a), s = Math.sin(a), x = v.x, z = v.z; v.x = k * x + s * z; v.z = -s * x + k * z; return v; };

// ---------- the map ----------
const R = 370;
export const wasteH = (x, z) => crest(z * .027 + x * .012 + Math.sin(x * .016) * 1.1) * 7 + crest(x * .021 - z * .008 + 2) * 4.5 + Math.sin(x * .061 + z * .047) * .35 - 4;
export const wasteGL = 'float cr(float a){float s=.5+.5*sin(a);return s*s*(1.6-.6*s);}float ph(vec2 p){return cr(p.y*.027+p.x*.012+sin(p.x*.016)*1.1)*7.+cr(p.x*.021-p.y*.008+2.)*4.5+sin(p.x*.061+p.y*.047)*.35-4.;}';
export function wastes(seed) {
  setSky({ dir: [-.55, .34, -.75], top: 0x3f7383, mid: 0xc99478, low: 0xf3bf90, sun: 0xffd6a0, sunPow: .8, cloud: 0x9a6a62, amount: .4, dust: .75, rays: 1, rayPow: .5, cool: [-.035, .014, .07], tint: [.96, 1, 1.1], moons: true, wind: [.9, .5], windSpeed: 15, light: 0xffca92, lightPow: 5.6, hemi: [0xb4c2be, 0x9a6238, 1.25], fog: 0xd6a488, fogD: .0025, exp: .92, bloom: .38, env: .6 });
  const root = new THREE.Group(), boxes = [], ups = [], sites = [], crates = [], blocks = [], rng = mulberry(seed), rr = (a, b) => a + rng() * (b - a);
  const g = terrain(1500, 1500, touch ? 6 : 5, 390, 390, wasteH);
  const ground = new THREE.Mesh(g, sandMaterial()); ground.receiveShadow = true; root.add(ground, grass(Math.round(quality.grass * .7), wasteGL));
  // sites on a loose ring grid, so nothing overlaps
  const spots = []; for (let i = 0; i < 9; i++) { const a = i / 8 * 2 * PI + rr(-.14, .14), d = i === 8 ? 0 : i % 2 ? rr(245, 290) : rr(140, 175); spots.push([Math.cos(a) * d, Math.sin(a) * d]); }
  const types = ['tower', 'ship', 'rig', 'market', 'tower', 'rig', 'ship', 'market', 'rig'], NAMES = ['Halden spire', 'Long hull', 'Pump nine', 'Glass market', 'Mirror tower', 'Old derrick', 'The ribcage', 'Copper row', 'Centre rig'];
  spots.forEach(([x, z], n) => {
    const K = new Kit(), y0 = wasteH(x, z), type = types[n], S = { id: n, x, z, y: y0, type, name: NAMES[n], r: 34, owner: 0, cap: 0, woke: false }; sites.push(S); const P = { panel: .5, ro: .6, m: .45 };
    const solid = (dx, y, dz, w, h, d, c, o = {}) => { K.box(w, h, d, c, { ...P, p: [x + dx, y0 + y + h / 2, z + dz], bev: Math.min(.3, h * .1), ...o }); boxes.push({ min: v3(x + dx - w / 2, y0 + y, z + dz - d / 2), max: v3(x + dx + w / 2, y0 + y + h, z + dz + d / 2) }); };
    const crate = (dx, y, dz, rare) => { const id = n * 10 + crates.filter(c => c.site === n).length; const px = x + dx, pz = z + dz, py = Math.max(y0 + y, wasteH(px, pz)); crates.push({ id, site: n, pos: v3(px, py, pz), val: rare ? 60 : 25, rare }); };
    const glow = (dx, y, dz, w, h, d, c, k = 2.6) => K.box(w, h, d, c, { glow: k, m: 0, p: [x + dx, y0 + y, z + dz], bev: 0 }), neon = n % 2 ? 0x7dffe0 : 0xff7a4a;
    if (type === 'tower') {
      solid(0, -8, 0, 17, 52, 17, 0x4b4a52, { panel: .3 }); solid(3, 44, -2, 9, 12, 10, 0x5b5862); solid(-14, -4, 6, 8, 11, 12, 0x6a645e); solid(13, -4, -8, 7, 8, 9, 0x57525a); solid(-4, -4, 17, 12, 6, 6, 0x6a645e); solid(18, -3, 10, 5, 4.4, 5, 0x7a4a34); blocks.push({ x, z, r: 17 });
      for (let i = 0; i < 6; i++) for (const s of [1, -1]) { glow(0, 6 + i * 6.4, s * 8.56, 12 - (i * 5 % 7), .3, .1, i % 3 ? 0xffb870 : neon, 1.6); glow(s * 8.56, 4 + i * 6.4, 0, .1, .3, 13 - (i * 3 % 8), i % 2 ? 0xffb870 : neon, 1.6); }
      for (let f = 0; f < 7; f++) { const fy = 2.5 + f * 6.2; K.box(18, .5, 18, 0x3c3b42, { ...P, panel: .9, p: [x, y0 + fy, z], bev: .08 }); for (let i = 0; i < 4; i++) { const o = (i - 1.5) * 4, bz = rng(); for (const q of [1, -1]) { if (rng() < .8) K.box(2.9, 3.5, .5, bz < .5 ? 0x14181c : 0x2a2c32, { m: .8, ro: .18, p: [x + o, y0 + fy + 3.2, z + q * 8.45], bev: .05 }).box(3.2, .22, .8, 0x55525a, { ...P, panel: 0, p: [x + o, y0 + fy + 1.35, z + q * 8.6], bev: .03 }); if (rng() < .8) K.box(.5, 3.5, 2.9, 0x14181c, { m: .8, ro: .18, p: [x + q * 8.45, y0 + fy + 3.2, z + o], bev: .05 }); if (rng() < .22) K.box(2.6, .25, 1.7, 0x5b5862, { ...P, panel: 1.5, p: [x + o, y0 + fy + 1.2, z + q * 9.2] }).box(2.6, .9, .08, 0x6b4a34, { ...P, panel: 2, p: [x + o, y0 + fy + 1.75, z + q * 10] }); } } }
      for (let i = 0; i < 10; i++) K.cyl(.09, .09, rr(3, 8), 0x5a3a26, { m: .5, ro: .8, p: [x + rr(-8, 8), y0 + 45.5, z + rr(-8, 8)], r: [rr(-.4, .4), 0, rr(-.4, .4)], seg: 5 }); for (let i = 0; i < 6; i++) K.cyl(.22, .22, 40, i % 2 ? 0x6b4a34 : 0x3c4148, { p: [x + (i < 3 ? 8.8 : -8.8), y0 + 20, z - 6 + i % 3 * .7], seg: 8 }); for (let i = 0; i < 22; i++) { const a = rng() * 6.28, d = rr(11, 27), s = rr(.4, 2.4); K.box(s * 1.4, s * .7, s, 0x55525a, { ...P, panel: .6, p: [x + Math.cos(a) * d, wasteH(x + Math.cos(a) * d, z + Math.sin(a) * d) + .1, z + Math.sin(a) * d], r: [rr(-.6, .6), a, rr(-.6, .6)], bev: .1 }); }
      const s = sign(n, 6, 17, true); s.position.set(x - 9.6, y0 + 26, z + 8.8); s.rotation.y = -.4; root.add(s); ups.push(updraft(x + 11, wasteH(x + 11, z + 16) - .4, z + 16));
      crate(-14, 7, 6, 1); crate(13, 4, -8); crate(-4, 2, 17); crate(0, 0, -13); crate(18, 1.4, 10); crate(-20, 0, -4);
    } else if (type === 'ship') {
      solid(-8, -3, 0, 1.4, 13, 56, 0x6a4a3c); solid(8, -3, 4, 1.4, 11, 44, 0x6a4a3c); solid(0, -3, 28, 17, 14, 1.4, 0x5a4038); solid(0, 9.6, 14, 17, 1, 27, 0x4a3a36); solid(0, -3, -26, 7, 5, 6, 0x57525a); solid(3, -2, -4, 5, 4, 4, 0x7a4a34); solid(-3, -2, 10, 4, 3.4, 6, 0x50606a); blocks.push({ x, z: z + 14, r: 17 }, { x, z: z - 14, r: 15 });
      for (let i = 0; i < 7; i++) K.mirror(q => K.box(.8, 15 - Math.abs(i - 2), .9, 0x3a3f48, { ...P, p: [x + q * 9.2, y0 + 3.5, z - 26 + i * 8], r: [0, 0, q * .12], bev: .1 })); glow(0, 8.9, 14, .3, .2, 24, neon); glow(-7.2, 4, 0, .1, .25, 40, 0xffb870, 1.4);
      crate(0, .6, 24, 1); crate(3, 2, -4); crate(-3, 1.4, 10); crate(0, 2, -26); crate(0, 10.6, 8, 1); crate(5, 0, 18);
    } else if (type === 'rig') {
      for (const a of [-1, 1]) for (const b of [-1, 1]) solid(a * 9, -4, b * 9, 2.2, 13, 2.2, 0x50565f); solid(0, 9, 0, 23, 1, 23, 0x59606c); solid(-5, 10, 5, 7, 5, 6, 0xa79f8e); solid(6, 10, -5, 5, 2.6, 5, 0x7a4a34); solid(-14, -3, -6, 6, 5.6, 5, 0x50606a); solid(-15, -3, 1, 5, 9, 5, 0x7a4a34); blocks.push({ x, z, r: 16 });
      for (const q of [-1, 1]) for (let i = 0; i < 5; i++) K.cyl(.07, .07, 13.5, 0x5a3a26, { m: .6, ro: .7, p: [x - 9 + i * 4.5, y0 + 3.6, z + q * 9], r: [0, 0, i % 2 ? .75 : -.75], seg: 5 }); for (let i = 0; i < 12; i++) K.cyl(.05, .05, 1.1, STEEL, { p: [x - 11.3 + i * 2.05, y0 + 10.5, z + 11.3], seg: 5 }).cyl(.05, .05, 1.1, STEEL, { p: [x - 11.3 + i * 2.05, y0 + 10.5, z - 11.3], seg: 5 }); for (const q of [-1, 1]) K.cyl(.05, .05, 22.6, STEEL, { p: [x, y0 + 11, z + q * 11.3], r: [0, 0, PI / 2], seg: 5 }); for (let i = 0; i < 8; i++) K.cyl(.45, .45, 1.2, [0x7a5a3a, 0x4a5a5c, 0x6e5a34][i % 3], { ...P, panel: 1, p: [x + rr(-9, 9), y0 + 10.6, z + rr(5, 10)] }); for (let i = 0; i < 5; i++) K.cyl(.05, .05, 7 + i, 0x1c1a18, { m: 0, ro: .8, p: [x - 8 + i * 4, y0 + 5.6 - i * .4, z - 10.6], r: [0, 0, rr(-.1, .1)], seg: 5 });
      K.cyl(.5, 1.2, 24, STEEL, { p: [x + 6, y0 + 22, z + 6] }).box(17, .8, .8, 0xd89a2a, { p: [x - 1, y0 + 32, z + 6] }).ball(.5, 0xff3a20, { glow: 6, m: 0, p: [x + 6, y0 + 35, z + 6] }); for (const q of [-1, 1]) { glow(0, 9.5, q * 11.56, 22, .22, .1, neon); glow(q * 11.56, 9.5, 0, .1, .22, 22, neon); }
      ups.push(updraft(x + 14, wasteH(x + 14, z + 10) - .4, z + 10)); crate(-5, 15, 5, 1); crate(6, 12.6, -5); crate(0, 10, -9); crate(-14, 2.6, -6); crate(3, 0, 3); crate(-15, 6, 1);
    } else {
      [[-10, -8, 8, 5], [2, -12, 9, 6], [12, -4, 6, 8], [-13, 6, 7, 7], [0, 10, 10, 5], [12, 10, 6, 5]].forEach(([dx, dz, w, d], i) => { solid(dx, -2, dz, w, 5.4 + i % 3, d, [0x8d7a66, 0x6a645e, 0x7a4a34][i % 3]); K.box(1.5, 2.6, .12, 0x1a1512, { m: .2, ro: .9, p: [x + dx - w * .2, y0 + 1.5, z + dz + d / 2 + .04], bev: .02 }).box(1.8, .18, .3, 0x5a3f28, { m: 0, ro: .9, p: [x + dx - w * .2, y0 + 2.9, z + dz + d / 2 + .1], bev: .03 }).cyl(.4, .4, 1, 0x4a5a5c, { ...P, panel: 1, p: [x + dx + w * .5 + .6, y0 + .6, z + dz] }).box(.9, .7, .7, 0x6b4a34, { ...P, panel: 1.4, p: [x + dx + w * .4, y0 + .5, z + dz + d / 2 + .8] }).box(1.3, .8, .9, 0x565a58, { ...P, panel: 1.6, p: [x + dx, y0 + 3.9 + i % 3, z + dz], bev: .06 }).cyl(.05, .05, 4, STEEL, { p: [x + dx - w * .3, y0 + 5 + i % 3, z + dz], seg: 5 }); K.box(w + 1.4, .2, d + 1.4, i % 2 ? 0x9c3424 : 0x2a6a68, { ro: .95, m: 0, panel: -1.4, p: [x + dx, y0 + 3.6 + i % 3, z + dz], r: [.05, 0, .04] }); glow(dx, 2.4, dz + d / 2 + .05, w * .6, .3, .1, i % 2 ? neon : 0xffc070, 2); });
      const s = sign(n + 3, 9, 3.6, false); s.position.set(x, y0 + 9, z - 9); root.add(s); K.cyl(.15, .15, 9, DARK, { p: [x, y0 + 4.5, z - 9.2] }); blocks.push({ x, z, r: 19 }); ups.push(updraft(x - 3, wasteH(x - 3, z + 1) - .4, z + 1));
      crate(-10, 3.4, -8); crate(2, 4.4, -12, 1); crate(5, 0, 2); crate(-13, 3.4, 6); crate(12, 5.4, 10); crate(-4, 0, -3);
    }
    const b = banner(2, 7, n % 2 ? '#23424a' : '#a3301f', S.name.toUpperCase()); const bx = x + 20, bz = z + 19, by = wasteH(bx, bz); b.position.set(bx, by + 10, bz); root.add(b, new Kit().cyl(.09, .14, 11, DARK, { p: [bx - 1.1, by + 5, bz] }).box(2.4, .1, .1, DARK, { p: [bx, by + 10.05, bz] }).mesh());
    root.add(K.mesh());
  });
  ups.forEach(u => root.add(u.mesh));
  // far cliffs close the horizon
  const { rg, rm } = canyon(), cl = new THREE.InstancedMesh(rg, rm, 74), cm = new THREE.Matrix4(), cq = new THREE.Quaternion(), up = v3(0, 1, 0); for (let i = 0; i < 74; i++) { const near = i > 51, a = i / (near ? 22 : 52) * 2 * PI + rr(-.06, .06), d = near ? rr(405, 450) : rr(500, 640), h = near ? rr(14, 46) : rr(40, 120), w = near ? rr(12, 26) : rr(38, 78); cl.setMatrixAt(i, cm.compose(v3(Math.cos(a) * d, wasteH(Math.cos(a) * d, Math.sin(a) * d) + h / 2 - 6, Math.sin(a) * d), cq.setFromAxisAngle(up, rr(0, 6)), v3(w, h, w * rr(.7, 1.2)))); } cl.frustumCulled = false; root.add(cl, stones(wasteH, 340, touch ? 260 : 620, (x, z) => sites.every(s => Math.hypot(s.x - x, s.z - z) > 30)));
  // two lift beacons
  const beacons = [[-300, 120], [250, -240]].map(([x, z], i) => { const y = wasteH(x, z), m = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 160, 40, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: U.time, uOn: { value: .25 } }, vertexShader: 'varying vec2 u;varying float vD;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec2 u;varying float vD;uniform float uT,uOn;void main(){float b=smoothstep(.8,1.,fract(u.y*14.-uT*.8));gl_FragColor=vec4(vec3(1.,.72,.3)*(pow(max(1.-u.y,0.),2.)*.5+b*.3*max(1.-u.y,0.))*uOn*(.06+.94*smoothstep(14.,70.,vD)),1.);}' })); m.position.set(x, y + 78, z); root.add(m, new Kit().ring(22, .3, 0xffb84a, { glow: 2, m: 0, p: [x, y + .6, z], r: [PI / 2, 0, 0], seg: 60 }).cyl(2.4, 3, 1.4, DARK, { p: [x, y + .4, z] }).mesh()); return { id: i, x, z, y, m }; });
  root.add(windRibbons(touch ? 34 : 64, { color: 0xffe2b8, alpha: .5, box: [90, 16, 90], y: .4, width: .06 }), windRibbons(touch ? 26 : 50, { color: 0xffcf95, alpha: .2, box: [70, 2, 70], y: -.6, width: .22, loop: 0 }), drift(touch ? 320 : 800, { color: 0xffd09a, size: .07, box: [56, 14, 56], fall: .3, alpha: .7 }));
  return { root, boxes, ups, sites, crates, blocks, beacons, height: wasteH, kill: -400, start: v3(0, 0, 60), yaw: 0, bounds: { x: R, z0: -R, z1: R }, update() { } };
}

// ---------- crawlers ----------
let uid = 1;
export class Crawler extends Foe {
  constructor(o) {
    const k = KINDS[o.kind]; super((k.hp * (1 + (o.armor || 0) * .2) * (o.scale || 1)) | 0); Object.assign(this, { cr: true, own: true, ai: false, gun: 'coil', yaw: 0, team: 9, armor: 0, engine: 0, name: k.name, score: 800 }, o); this.id = o.id || 'c' + uid++; this.k = k;
    const m = this.m = makeCrawler(o.kind, o.paint ?? 0x9c3424, this.gun, o.foe ? 0xffb870 : 0x7dffe0, !!o.foe && !o.player); G.root.add(m.g); this.x = 0; this.H = k.H; this.pos = v3(o.x, wasteH(o.x, o.z) + this.H, o.z); this.vel = v3(); this.spd = 0; this.thr = 0; this.ste = 0; this.dyaw = 0; this.aim = v3(0, 0, -1); this.cool = rnd(1, 3); this.hold = 0; this.deck = { boxes: m.boxes, height: () => -Infinity, ups: [], deckOf: this };
    this.hull = { p: v3(), h: v3(k.w / 2, 1.7, k.l / 2), yaw: 0 }; this.core = { p: v3(), r: 1.25, mul: 2.2, label: !!o.foe }; this.cabin = { p: v3(), h: v3(k.w * .26, 1.4, k.l * .12), yaw: 0 }; this.hits = [this.core, this.cabin, this.hull]; this.goal = null; this.crew = [];
    m.legs.forEach(l => { const h = this.home(l); l.foot.copy(h); l.from.copy(h); l.to.copy(h); });
  }
  home(l, lead = 0) { t1.set(l.x * (this.k.w / 2 + this.k.sp), 0, l.z * (this.k.l / 2 + 1.5)); toW(this, t1, t2); const x = t2.x + this.vel.x * lead, z = t2.z + this.vel.z * lead; return v3(x, wasteH(x, z), z); }
  die() { if (this.dead) return; this.deadT = 0; boom(this.pos, 3.5); audio.play('boom'); kick(this.pos.distanceTo(G.player.pos) < 80 ? .9 : .2); super.die(); G.raid.crawlerDown(this); }
  fire(dir, mine, real = true) {
    const o = this.m.barrel.localToWorld(v3(0, 0, -5.2)), g = this.gun; this.recoil = 1; if (o.distanceTo(G.player.pos) < 140) audio.play(g === 'coil' ? 'rail' : g === 'rack' ? 'swarm' : 'enemy'); flash(o, MAIN[g].col, 240, .1);
    if (g === 'coil') { puff(o, 0x9a7a5a, 3, 1.4, .8, 4, .4); bolt(o, dir, 135, real ? (mine ? 210 : 95 * G.diff) : 0, mine || !this.foe ? 0x8dffe4 : 0xffa648, 6, mine, 5); }
    else if (g === 'rack') { const h = mine ? G.raid.lock(dir) : null; for (let i = 0; i < 6; i++) after(i * .09, () => { const q = this.m.barrel.localToWorld(v3((i % 3 - 1) * .62, .4, -3)); missile(q, t3.copy(dir).multiplyScalar(40).add(t4.set(rnd(-9, 9), rnd(8, 18), rnd(-9, 9))), { mine: true, foe: h?.f, hit: h?.h, to: v3().copy(q).addScaledVector(dir, 220), speed: 85, dmg: real && mine ? 62 : 0, size: 1, s: 3, life: 3.4 }); }); }
    else { let e = v3().copy(o).addScaledVector(dir, 85); const h = rayFoes(o, dir, rayWorld(o, dir, 85), .4, this.team); e = v3().copy(o).addScaledVector(dir, h.t); if (h.foe && mine && real) h.foe.damage(17, h.hit, e, 'arc'); let a = o.clone(); for (let i = 1; i <= 6; i++) { const b = v3().lerpVectors(o, e, i / 6); if (i < 6) b.add(t3.set(rnd(-1.4, 1.4), rnd(-1.4, 1.4), rnd(-1.4, 1.4))); tracer(a, b, 0xc58bff, .14, .1); a = b; } burst(e, 0xc58bff, 4, 10, .3, .3); }
  }
  think(dt) { // computer captains: walk to a goal, circle and trade shots when they meet someone
    this.look = (this.look || 0) - dt; if (this.look < 0) { this.look = rnd(.6, 1.1); this.tgt = G.raid.enemyFor(this, G.raid.war ? 210 : 150); }
    const T = this.tgt && !this.tgt.dead ? this.tgt : null, turnTo = (x, z) => { const d = angDiff(this.yaw, Math.atan2(this.pos.x - x, this.pos.z - z)); this.ste = clamp(-d * -1.6, -1, 1); return Math.abs(d); };
    if (T && !(G.raid.war && this.goal && this.pos.distanceTo(t1.set(this.goal.x, this.pos.y, this.goal.z)) > 70)) {
      const dx = T.pos.x - this.pos.x, dz = T.pos.z - this.pos.z, d = Math.hypot(dx, dz) || 1, s = this.side || (this.side = pick([1, -1])), w = d > 85 ? 1 : d < 40 ? -1 : 0; turnTo(this.pos.x + dx / d * w * 30 - dz / d * s * 30, this.pos.z + dz / d * w * 30 + dx / d * s * 30); this.thr = this.still ? 0 : .75;
    } else if (this.goal) { const d = Math.hypot(this.goal.x - this.pos.x, this.goal.z - this.pos.z), a = turnTo(this.goal.x, this.goal.z); this.thr = this.still || d < 22 ? 0 : a > 1.2 ? .35 : .85; if (d < 24) { this.ste = 0; G.raid.arrived?.(this); } } else { this.thr = 0; this.ste = 0; }
    if (T) { const o = this.m.turret.getWorldPosition(t3), d = o.distanceTo(T.pos); t2.copy(T.pos).addScaledVector(T.vel, d / 135); if (!T.cr) t2.y += 1; t2.sub(o).normalize(); this.aim.lerp(t2, 1 - Math.exp(-3 * dt)).normalize(); this.cool -= dt; if (this.cool < 0 && d < 190 && this.aim.dot(t2) > .995) { this.cool = rnd(2.6, 4.4) * (this.boss ? .7 : 1); const e = T.cr ? .035 : .02, D = this.aim.clone().add(t1.set(rnd(-e, e), rnd(-e, e) * .5, rnd(-e, e))).normalize(); G.shooter = this; this.fire(D, false); G.shooter = null; } }
    else { t2.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); this.aim.lerp(t2, 1 - Math.exp(-1.5 * dt)).normalize(); }
  }
  update(dt) {
    const m = this.m, k = this.k; this.t += dt; this.glow(m.mat, dt); this.recoil = damp(this.recoil || 0, 0, 7, dt);
    if (this.dead) { this.deadT += dt; this.thr = 0; this.H = damp(this.H, 2.2, 1.5, dt); m.rm.userData.u.uGlow.value = .3 + Math.random(); if (Math.random() < dt * 7) { boom(toW(this, t1.set(rnd(-4, 4), rnd(-2, 3), rnd(-7, 7)), t4), rnd(1, 2.4)); audio.play('boom'); } if (Math.random() < .3) puff(toW(this, t1.set(rnd(-3, 3), 1, rnd(-6, 6)), t4), 0x221c20, 1, 4, 3, 4, .7); if (this.deadT > 4) { for (let i = 0; i < 4; i++) boom(toW(this, t1.set(rnd(-4, 4), rnd(-1, 2), rnd(-7, 7)), t4), 4); this.gone = true; } }
    else if (this.ai && !G.passive) this.think(dt);
    const max = k.max * (1 + this.engine * .09), oy = this.yaw, ox = this.pos.x, oz = this.pos.z; this.spd = damp(this.spd, this.thr * max * (this.thr < 0 ? .5 : 1), 1.3, dt); this.dyaw = this.ste * k.turn * (1 + this.engine * .06) * (.45 + .55 * Math.min(1, Math.abs(this.spd) / max)) * dt * (this.dead ? 0 : 1); this.yaw += this.dyaw;
    this.pos.x -= Math.sin(this.yaw) * this.spd * dt; this.pos.z -= Math.cos(this.yaw) * this.spd * dt;
    if (this.net) { const n = this.net, q = 1 - Math.exp(-5 * dt); this.pos.x = lerp(this.pos.x, n.x, q); this.pos.z = lerp(this.pos.z, n.z, q); const d = angDiff(this.yaw, n.yaw) * q; this.yaw += d; this.dyaw += d; }
    else { const e = R - 12; this.pos.x = clamp(this.pos.x, -e, e); this.pos.z = clamp(this.pos.z, -e, e); const r = k.l * .5; for (const b of G.map.blocks) this.push(b.x, b.z, b.r + r); for (const f of G.foes) if (f.cr && f !== this && !f.gone) this.push(f.pos.x, f.pos.z, (k.l + f.k.l) * .5 + 5); }
    this.vel.set((this.pos.x - ox) / Math.max(dt, .001), 0, (this.pos.z - oz) / Math.max(dt, .001)).clampLength(0, 20); this.dyaw = angDiff(oy, this.yaw);
    // legs step one alternating group at a time
    const sp = Math.max(this.spd < 0 ? -this.spd : this.spd, Math.abs(this.ste) * 3), T = clamp(4.2 / (sp + 3), .26, .9), busy = [0, 0]; m.legs.forEach(l => { if (l.t < 1) busy[(l.i + (l.i >> 1)) % 2]++; }); let gy = 0;
    for (const l of m.legs) {
      const grp = (l.i + (l.i >> 1)) % 2; if (l.t < 1) { l.t = Math.min(1, l.t + dt / T); const q = l.t, e = q * q * (3 - 2 * q); l.foot.lerpVectors(l.from, l.to, e); l.foot.y += Math.sin(q * PI) * 2.2; if (l.t >= 1) { const d = l.foot.distanceTo(G.player.pos); if (d < 90) { puff(l.foot, 0xc08a50, d < 50 ? 3 : 1, 1.6, 1.2, 2.5, .4); if (d < 45) { kick(.05 + (1 - d / 45) * .07); audio.hiss(320, 50, .2, .2 * (1 - d / 45)); } } } }
      else { const h = this.home(l); if (!this.dead && Math.hypot(h.x - l.foot.x, h.z - l.foot.z) > 2.6 && !busy[1 - grp]) { l.from.copy(l.foot); l.to.copy(this.home(l, T * 1.2)); l.t = 0; busy[grp]++; } else if (Math.hypot(h.x - l.foot.x, h.z - l.foot.z) > 13) l.foot.copy(h); } gy += l.t < 1 ? l.to.y : l.foot.y;
    }
    this.pos.y = damp(this.pos.y, gy / m.legs.length + this.H + Math.sin(this.t * 2) * .05, 3.5, dt); const c = m.g; c.position.copy(this.pos); c.rotation.y = this.yaw; c.updateMatrixWorld(true);
    for (const l of m.legs) { const A = k.A, B = k.B, hz = l.z * (k.l / 2 - 1.6), H = toW(this, t1.set(l.x * (k.w / 2 - .2), -1.9, hz), v3()); t2.copy(l.foot).y += .5; t3.subVectors(t2, H); let d = clamp(t3.length(), 2, A + B - .06); t3.normalize(); const a = Math.acos(clamp((A * A + d * d - B * B) / (2 * A * d), -1, 1)); turn(t4.set(l.x * .8, 1, l.z * .3), this.yaw); t4.addScaledVector(t3, -t4.dot(t3)).normalize(); const kn = H.clone().addScaledVector(t3, Math.cos(a) * A).addScaledVector(t4, Math.sin(a) * A); this.set(l.up, H, kn); this.set(l.lo, kn, t2); l.ft.position.copy(l.foot); }
    turn(t1.copy(this.aim), -this.yaw); m.turret.rotation.y += angDiff(m.turret.rotation.y, Math.atan2(-t1.x, -t1.z)) * Math.min(1, dt * 9); m.barrel.rotation.x = damp(m.barrel.rotation.x, Math.asin(clamp(t1.y, -.5, .8)), 9, dt); m.barrel.position.z = this.recoil * .9;
    this.hull.p.set(this.pos.x, this.pos.y - 1.4, this.pos.z); this.hull.yaw = this.cabin.yaw = this.yaw; toW(this, t1.set(0, 1.4, k.l * .16), this.cabin.p); toW(this, t1.set(0, 1.5, k.l * .39), this.core.p); if (!this.dead) m.rm.userData.u.uGlow.value = this.shielded ? .2 : .8 + Math.sin(this.t * 3) * .25; this.core.armor = !!this.shielded; this.hull.armor = !!this.shielded; this.cabin.armor = !!this.shielded;
    if (this.hp < this.max * .35 && Math.random() < .25) puff(this.core.p, 0x2a2428, 1, 2, 2, 2, .6);
  }
  set(o, a, b) { o.position.copy(a); o.lookAt(b); }
  push(x, z, r) { const dx = this.pos.x - x, dz = this.pos.z - z, d = Math.hypot(dx, dz) || 1; if (d < r) { this.pos.x = x + dx / d * r; this.pos.z = z + dz / d * r; } }
  on(p) { toL(this, p, t1); return Math.abs(t1.x) < this.k.w / 2 && Math.abs(t1.z) < this.k.l / 2 ? t1.y : null; }
  dispose() { G.root.remove(this.m.g); this.m.legs.forEach(l => G.root.remove(l.up, l.lo, l.ft)); }
}
const legRoot = Crawler.prototype.update; // legs live in world space, so they join the scene on first use
Crawler.prototype.update = function (dt) { if (!this.legsIn) { this.legsIn = true; this.m.legs.forEach(l => G.root.add(l.up, l.lo, l.ft)); } legRoot.call(this, dt); };

// ---------- other people ----------
class Avatar extends Foe {
  constructor(peer, look) {
    super(100); look = clamp(num(look) | 0, 0, LOOKS.length - 1); this.peer = peer; this.id = 'p' + peer; this.own = false; this.avatar = true; this.pos = v3(0, -200, 0); this.vel = v3(); this.to = v3(0, -200, 0); this.yaw = 0; this.pitch = 0; this.rig = makeFighter({ ...(look ? dress(look) : { armor: 0x4a5450, trim: 0xb8a67e, glow: 0xffc15a }), scale: 1.18 }); G.root.add(this.rig.g); this.guns = [0, 1, 2, 3].map(i => { const g = makeGun(i); this.rig.hand.add(g); g.visible = false; return g; }); this.blade = makeBlade(); this.rig.off.add(this.blade); this.bike = makeBike(0x2a8c84); G.root.add(this.bike); this.scarf = look ? new Cape(LOOKS[look].cape, LOOKS[look].mark) : new Cape(0x3c5a56, 0xe0c88a); this.hits = [{ p: v3(), r: .62 }, { p: v3(), r: .3, mul: 1.6 }]; this.fireT = 0; this.g = 0;
  }
  read(s) { if (!Array.isArray(s)) return; const [x, y, z, yaw, pitch, hp, f, on, gun] = s; this.to.set(clamp(num(x), -900, 900), clamp(num(y), -100, 300), clamp(num(z), -900, 900)); this.nyaw = num(yaw); this.pitch = clamp(num(pitch), -1.3, 1.3); this.hp = num(hp, 100); this.f = num(f); this.onId = typeof on === 'string' ? on : ''; this.g = clamp(num(gun) | 0, 0, 3); const d = !!(this.f & 1); if (d !== this.dead) { this.dead = d; if (d) boom(this.pos, .8, 0x7dffe0); } }
  damage(n, h, p, kind) { if (this.dead || this.f & 2) return; super.damage(n, h, p, kind); }
  update(dt) {
    const c = this.onId && G.raid.byId(this.onId); if (c) { this.lp = this.lp || v3().copy(this.to); this.lp.lerp(this.to, 1 - Math.exp(-10 * dt)); toW(c, this.lp, t2); this.vel.copy(c.vel); this.pos.copy(t2); } else { this.lp = null; t2.copy(this.to); if (this.pos.distanceTo(t2) > 25) this.pos.copy(t2); t3.copy(this.pos); this.pos.lerp(t2, 1 - Math.exp(-9 * dt)); this.vel.subVectors(this.pos, t3).divideScalar(Math.max(dt, .001)).clampLength(0, 26); }
    this.yaw += angDiff(this.yaw, (this.nyaw || 0)) * Math.min(1, dt * 12); const show = !this.dead && !(this.f & 2), g = this.rig.g; g.visible = this.scarf.mesh.visible = show; this.bike.visible = show && !!(this.f & 8); const y = this.f & 8 ? .5 : 0; g.position.copy(this.pos); g.position.y += y; g.rotation.y = this.yaw; if (this.bike.visible) { this.bike.position.copy(this.pos); this.bike.rotation.y = this.yaw; }
    this.guns.forEach((q, i) => q.visible = i === this.g); const sl = !!(this.f & 16); this.sl = sl ? (this.sl ?? 0) + dt * 2.7 : -1; if (this.sl > 1) this.sl = 0; this.blade.visible = sl;
    if (show) { const s = Math.hypot(this.vel.x, this.vel.z) * (c || this.f & 8 ? 0 : 1); const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw); this.kick = damp(this.kick || 0, 0, 14, dt); poseFighter(this.rig, { kick: this.kick, heavy: [.6, 1.5, 1.8, 1.3][this.g], bike: !!(this.f & 8), speed: s, fwd: s ? -this.vel.x * sy - this.vel.z * cy : 1, side: s ? (this.vel.x * cy - this.vel.z * sy) / 7 : 0, air: !!(this.f & 32), aim: !!(this.f & 4), pitch: this.pitch, slash: this.sl, swing: 0, crouch: this.f & 8 ? .2 : 0 }, dt); g.updateMatrixWorld(true); this.scarf.update(this.rig, dt); }
    this.hits[0].p.copy(this.pos).y += 1.1; this.hits[1].p.copy(this.pos).y += 2.18; this.hits[0].off = this.hits[1].off = !show;
    this.fireT -= dt; if (show && this.f & 4 && this.fireT < 0) { this.fireT = [.1, .6, .95, 1][this.g]; this.kick = 1; const m = this.guns[this.g].localToWorld(t1.copy(this.guns[this.g].userData.muzzle)).clone(), d = t2.set(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)).clone(); if (this.g === 3) return; const L = Math.min(rayWorld(m, d, 140), rayFoes(m, d, 140, 0, this.team).t); for (let i = 0; i < (this.g === 1 ? 6 : 1); i++) tracer(m, v3().copy(m).addScaledVector(d, L).add(t3.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(this.g === 1 ? L * .05 : .1)), GUNCOL[this.g], this.g === 2 ? .16 : .035, this.g === 2 ? .3 : .08); flash(m, GUNCOL[this.g], 30, .07); if (m.distanceTo(G.player.pos) < 60) audio.play(['rifle', 'scatter', 'rail'][this.g]); }
  }
  die() { }
  dispose() { G.root.remove(this.rig.g, this.bike); scene.remove(this.scarf.mesh); }
}

// ---------- the game master ----------
const CR = { rare: null, plain: null };
export class World {
  constructor(o) { // o: mode raid|war|story, fit, save hooks, say, banner, obj, win, lose
    Object.assign(this, { mode: 'raid', t: 0, left: 600, carry: 0, carryN: 0, team: 1, crawlers: [], crates: [], avatars: new Map(), marks: [], charges: [], nid: 1, lootT: 0, down: 0, storm: 0, taken: new Set() }, o); this.war = this.mode === 'war'; const P = G.player, m = G.map; G.raid = this; P.team = this.team; P.own = true; P.id = 'p' + (net.me || 'me'); this.diff();
    CR.plain = makeCrate(false); CR.rare = makeCrate(true); if (this.mode === 'raid') for (const c of m.crates) this.addCrate(c); this.bike = makeBike(PAINT[o.fit.paint]); this.bike.visible = false; G.root.add(this.bike);
    if (net.on) { net.handlers = { d: (peer, id, n) => this.gotHit(peer, id, n), g: (peer, id, x, y, z) => { const c = this.byId(id); if (c && !c.own) { c.aim.set(num(x), num(y), num(z)).normalize(); G.shooter = c; c.fire(c.aim.clone(), false, false); G.shooter = null; } }, t: (peer, id) => this.takeCrate(id, true), x: (peer, id) => { const c = this.byId(id); if (c && !c.own && !c.dead) { c.die(); } } }; }
  }
  diff() { G.diff = this.mode === 'story' ? .65 : .75; }
  byId(id) { return this.crawlers.find(c => c.id === id); }
  addCrawler(o) { const c = new Crawler(o); this.crawlers.push(c); return c; }
  mine(x, z, yaw = 0) { const f = this.fit; this.me = this.addCrawler({ id: 'k' + (net.me || 'me'), kind: f.kind, gun: f.gun, paint: PAINT[f.paint], armor: f.armor, engine: f.engine, team: this.team, x, z, yaw, player: true }); this.me.cap = KINDS[f.kind].hold + f.hold * 4; return this.me; }
  enemy(o) { const c = this.addCrawler({ kind: 'jackal', gun: 'coil', paint: 0x6b5038, ai: true, foe: true, team: 2, name: 'Raider', ...o }); const n = o.crew ?? (touch ? 1 : 2); for (let i = 0; i < n; i++) this.crewman(c, o.types?.[i] || (i % 2 ? 'blade' : 'gunner'), i); return c; }
  crewman(c, type, i) { const f = new Fighter(type, v3(c.pos.x, c.pos.y, c.pos.z), { quiet: true, team: c.team, id: 'f' + this.nid++, look: c.foe ? {} : { armor: 0x3f625e, trim: 0xb8a67e } }); f.on = c; f.lp = v3((i % 2 ? 1 : -1) * c.k.w * .3, 0, (i % 3 - 1) * c.k.l * .22 - 1); f.post = f.lp.clone(); c.crew.push(f); toW(c, f.lp, f.pos); return f; }
  addCrate(c) { if (this.crates.some(q => q.id === c.id)) return; const m = new THREE.Mesh((c.rare ? CR.rare : CR.plain).geometry, (c.rare ? CR.rare : CR.plain).material); m.castShadow = true; m.position.copy(c.pos); m.rotation.y = c.id * 1.7; G.root.add(m); this.crates.push({ ...c, m }); }
  dropCrates(p, n, base) { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + 1, x = clamp(p.x + Math.cos(a) * 9, -R, R), z = clamp(p.z + Math.sin(a) * 9, -R, R); this.addCrate({ id: base + i, pos: v3(x, wasteH(x, z), z), val: i ? 40 : 90, rare: !i, drop: true }); } }
  takeCrate(id, other) { const i = this.crates.findIndex(c => c.id === id); this.taken.add(id); if (i < 0) return; const c = this.crates[i]; G.root.remove(c.m); this.crates.splice(i, 1); burst(c.pos, c.rare ? 0xffb84a : 0x7dffe0, 14, 6, .2, .5); if (!other) { net.send('t', id); audio.play('swap'); } return c; }
  // who may shoot whom
  enemyFor(f, range) {
    let best = null, bd = range; const P = G.player, at = (o, w = 1) => { const d = o.pos.distanceTo(f.pos) * w; if (d < bd) { bd = d; best = o; } };
    if (P.team !== f.team && !P.dead && !P.inside) at(P, f.cr ? 1.5 : 1); for (const o of G.foes) { if (o === f || o.dead || o.team === f.team) continue; if (o.avatar) { if (!(o.f & 2)) at(o, f.cr ? 1.5 : 1); } else if (o.cr) { if (f.cr) at(o, o.player ? .8 : 1); } else if (this.war && !f.cr && o.rig) at(o, 1.1); } return best;
  }
  lock(dir) { let b = null, bc = .95; for (const f of G.foes) if (!f.dead && f.team !== this.team) for (const h of f.hits) { if (h.off || h.armor) continue; t1.subVectors(h.p, camera.position); const c = t1.normalize().dot(dir) + (f.cr ? .015 : 0); if (c > bc) { bc = c; b = { f, h }; } } return b; }
  sendHit(f, n) { this.dmg = this.dmg || {}; this.dmg[f.id] = (this.dmg[f.id] || 0) + n; }
  gotHit(peer, id, n) { n = clamp(num(n), 0, 900); if (id === G.player.id) { if (this.peerTeam(peer) !== this.team) G.cb.hurt(n * .55, this.avatars.get(peer)?.pos || G.player.pos); return; } const f = G.foes.find(q => q.id === id); if (f && f.own) { f.take(n); if (f === this.me) kick(.2); } }
  peerTeam(p) { return this.avatars.get(p)?.team; }
  crawlerDown(c) {
    c.crew.forEach(f => { if (!f.dead && f.own) f.take(999); }); const P = G.player; if (P.on === c) { P.on = null; P.seat = null; P.inside = false; P.vel.y = 13; P.ground = false; G.cb.hurt(25, c.pos); } if (c === this.me) { this.say('Ines', this.war ? 'Your crawler is gone. A new one is on the way.' : 'We lost the crawler! Carry what you can to a beacon on foot.', 6); this.newMe = 9; if (net.on) net.send('x', c.id); }
    if (this.mode === 'raid') this.dropCrates(c.pos, 4, 1000 + (parseInt(c.id.slice(1), 36) % 800) * 10); if (c.foe && c.byMe) { this.kills = (this.kills || 0) + 1; G.stats.scrap = (G.stats.scrap || 0) + 80; } if (this.war) this.score[c.team === 1 ? 1 : 0] += 6;
  }
  // walking, on sand or on a moving deck
  move = (a, dt) => {
    if (a.on && (a.on.gone || a.on.dead && a.on.deadT > .5)) { a.on = null; a.ground = false; }
    if (!a.on) { moveBody(a, dt); if (a.vel.y <= .5) for (const c of this.crawlers) { const y = c.on(a.pos); if (y !== null && y > -1.1 && y < 1.4 && !c.dead) { a.on = c; a.lp = t1.clone(); a.lp.y = Math.max(0, y); break; } } return; }
    const c = a.on, w = G.map, b = a.lb || (a.lb = { pos: v3(), vel: v3() }); b.pos.copy(a.lp); b.vel.copy(a.vel); turn(b.vel, -c.yaw); Object.assign(b, { r: a.r, h: a.h, ground: a.ground, landed: 0 }); G.map = c.deck; moveBody(b, dt); G.map = w; a.lp.copy(b.pos);
    if (a.post) { const e = .7; a.lp.x = clamp(a.lp.x, -c.k.w / 2 + e, c.k.w / 2 - e); a.lp.z = clamp(a.lp.z, -c.k.l / 2 + e, c.k.l / 2 - e); if (a.lp.y < 0) a.lp.y = 0; }
    a.vel.copy(turn(b.vel, c.yaw)); a.ground = b.ground; a.landed = b.landed; toW(c, a.lp, a.pos); if (a === G.player) { a.yaw += c.dyaw; a.face += c.dyaw; }
    if (Math.abs(a.lp.x) > c.k.w / 2 + .4 || Math.abs(a.lp.z) > c.k.l / 2 + .4 || a.lp.y < -1.5) { a.on = null; a.ground = false; a.vel.x += c.vel.x * .6; a.vel.z += c.vel.z * .6; }
  };
  camRay(o, d, max) { let L = rayMachines(o, d, rayWorld(o, d, max), G.player.on); const c = G.player.on; if (c) { const w = G.map; G.map = c.deck; const p = toL(c, o, v3()), q = turn(v3().copy(d), -c.yaw); L = Math.min(L, rayWorld(p, q, max)); G.map = w; } return L; }

  // ---------- what the Use button does right now ----------
  prompt() {
    const P = G.player; if (P.dead || P.board || P.drop) return null; const ac = this.across(); if (ac) return ac; if (P.seat) return { text: P.seat === 'helm' ? 'Leave the helm' : 'Leave the gun', act: () => this.leave() };
    const c = P.on, near = (q, r = 2) => Math.hypot(P.lp.x - q.x, P.lp.z - q.z) < r;
    if (c) {
      const s = c.m.st; if (c.team === this.team) { if (c === this.me && near(s.helm, 2.1)) return { text: 'Drive', act: () => { P.seat = 'helm'; P.inside = true; P.camP = null; P.pitch = -.12; } }; if (near(s.gun, 1.9)) return { text: 'Deck gun', act: () => { P.seat = 'gun'; P.camP = null; } }; if (near(s.core, 2.2) && c.hp < c.max && c.own && !(this.fixT > 0)) return { text: 'Repair', act: () => { c.hp = Math.min(c.max, c.hp + c.max * .12); this.fixT = 3; audio.play('clang'); burst(c.core.p, 0x7dffe0, 20, 8, .2, .6); } }; }
      else if (near(s.core, 2.4) && !c.charged && !c.shielded) return { text: 'Plant charge', act: () => { c.charged = true; this.charges.push({ c, t: 4 }); audio.play('charge'); this.say('Ines', 'Charge set. Jump clear!', 3); } };
      const e = this.extra?.(P, c); if (e) return e;
    }
    for (const q of this.crates) if (Math.abs(q.pos.y - P.pos.y) < 2.4 && Math.hypot(q.pos.x - P.pos.x, q.pos.z - P.pos.z) < 2.7) return this.carryN >= 5 ? { text: 'Hands full, stow it on your crawler', act() { } } : { text: q.label || (q.rare ? `Take relic, ${q.val}` : `Take crate, ${q.val}`), act: () => { const k = this.takeCrate(q.id); if (k) { this.carry += k.val; this.carryN++; this.onTake?.(k); } } };
    if (this.mode === 'raid' && !this.call) for (const b of G.map.beacons) if (Math.hypot(b.x - P.pos.x, b.z - P.pos.z) < 24) return { text: 'Call the lift', act: () => this.callLift(b) };
    if (!c) { const e = this.extra?.(P, null); if (e) return e; let b = null, bd = 13; for (const k of this.crawlers) { if (k.dead || this.noBoard || k.boss && this.guarded()) continue; toL(k, P.pos, t1); const d = Math.hypot(Math.max(0, Math.abs(t1.x) - k.k.w / 2), Math.max(0, Math.abs(t1.z) - k.k.l / 2)); if (d < bd) { bd = d; b = k; } } if (b) return { text: b.team === this.team ? 'Climb aboard' : 'Board the enemy', act: () => this.board(b) }; }
    return null;
  }
  use() { this.prompt()?.act(); }
  // Ines: drives when the player is not at the helm, fights beside the player everywhere else
  pal() { const c = this.me; if (this.chapter !== CHAPTERS.engine) c.take = function (n, s) { this.hp = Math.max(this.max * .25, this.hp - n * .5); }; this.ines = new Ally(LOOK.ines, G.player.pos); }
  gun(yaw) { const P = G.player, c = this.me; P.on = c; P.board = null; P.bike = false; P.seat = 'gun'; P.lp = c.m.st.gun.clone(); toW(c, P.lp, P.pos); P.yaw = P.face = yaw; P.pitch = 0; P.camP = null; }
  crew() {
    const a = this.ines, c = this.me, P = G.player; if (!a) return; if (this.solo) { if (!c.net) c.thr = c.ste = 0; a.on = c; a.lp = c.m.st.helm; a.busy = true; return; } if (!c || c.dead) { a.on = null; a.busy = false; return; } const home = P.on === c && !this.hop;
    if (home) { a.on = c; a.lp = P.seat === 'helm' ? c.m.st.gun : c.m.st.helm; a.busy = P.seat !== 'helm'; } else { a.busy = false; const o = P.on && P.on !== c ? P.on : null; if (o) { if (a.on !== o) { a.on = o; a.lp = o.m.st.land.clone(); a.lp.x *= .4; } } else if (a.on) { a.on = null; if (!this.hop) a.pos.set(P.pos.x + 2, P.pos.y + 1, P.pos.z); } }
    if (P.seat === 'helm') return; const g = this.go; if (!home || !g || g.dead) { c.thr = c.ste = 0; return; } const q = g.pos || g, dx = q.x - c.pos.x, dz = q.z - c.pos.z, d = Math.hypot(dx, dz) || 1; let x = dx, z = dz, th = this.pace ?? .85; if (this.orbit) { const w = d > 75 ? 1 : d < 50 ? -1 : 0; x = dx / d * w - dz / d; z = dz / d * w + dx / d; } else if (d < (this.near || 24)) th = 0;
    c.ste = clamp(angDiff(c.yaw, Math.atan2(-x, -z)) * 1.6, -1, 1); c.thr = Math.abs(c.ste) > .95 && !this.orbit ? th * .5 : th;
  }
  guarded() { return !!this.guardsC?.some(f => !f.dead); }
  across() { const P = G.player; if (this.finish && !P.board) return this.finish; if (this.mode !== 'story' || P.on !== this.me || P.board || P.seat === 'helm') return null; const k = this.crawlers.find(k => k.team !== this.team && !k.dead && (k.still || k.boss && !this.guarded()) && k.pos.distanceTo(this.me.pos) < 34 + k.k.l / 2); return k ? { text: 'Grapple across', act: () => { this.leave(); this.board(k); } } : null; }
  leave() { const P = G.player; if (!P.seat) return; P.seat = null; P.inside = false; P.camP = null; if (this.me) this.me.thr = this.me.ste = 0; }
  board(c) { const P = G.player; P.board = { c, t: 0, from: P.pos.clone() }; P.bike = false; P.on = null; audio.play('dash'); this.boarded = c; }
  // returns true when it moved the player itself (seats and the grapple)
  special(dt, inp) {
    const P = G.player; if (P.drop) {
      const d = P.drop; d.t += dt / 1.25; if (d.c) toW(d.c, d.c.m.st.land, t1); else t1.set(d.x, groundAt(d.x, d.z, wasteH(d.x, d.z) + 1), d.z); const k = Math.min(1, d.t); P.pos.copy(t1); P.pos.y += 95 * (1 - k); P.ground = false; for (let i = 0; i < 3; i++) sparks.add(P.pos.x + rnd(-.4, .4), P.pos.y + rnd(0, 3), P.pos.z + rnd(-.4, .4), 0, 22, 0, 3.4, 1.7, .7, 1, .3, 1.5, .2, 1, 0); puff(t2.copy(P.pos).setY(P.pos.y + 3), 0x8a7a68, 1, 1.2, .8, 2, .4);
      if (k >= 1) { P.drop = null; P.pos.copy(t1); if (d.c) { P.on = d.c; P.lp = d.c.m.st.land.clone(); } P.pitch = 0; ring(t1, 0xffc070, 11, .7, true); boom(t2.copy(t1).setY(t1.y + .3), .8, 0xffb060); puff(t1, 0xc08a50, 12, 1.8, 1.6, 6, .55); audio.play('boom'); kick(.9); P.camP = null; } return true; }
    if (P.board) { const b = P.board, c = b.c; b.t += dt * (b.rate || 1.7); toW(c, c.m.st.land, t1); if (b.t >= 1 || c.dead) { P.board = null; P.on = c.dead ? null : c; P.lp = c.m.st.land.clone(); P.vel.set(0, 0, 0); P.pos.copy(t1); return true; } const k = b.t, e = k * k * (3 - 2 * k); P.pos.lerpVectors(b.from, t1, e); P.pos.y += Math.sin(k * PI) * (b.up || 4); P.ground = false; P.face = P.yaw; tracer(t2.copy(P.pos).setY(P.pos.y + 1.4), t1, 0x7dffe0, .04, .04); return true; }
    if (!P.seat) return false; const c = P.on; if (!c || c.dead) { this.leave(); return false; } this.seatT = P.seat === 'gun' && Math.hypot(inp.x, inp.y) > .6 ? (this.seatT || 0) + dt : 0; if (inp.jump && !this.jumpWas && P.seat === 'gun' || this.seatT > .45) { this.jumpWas = inp.jump; this.seatT = 0; this.leave(); P.pitch = 0; return false; } this.jumpWas = inp.jump; const s = c.m.st[P.seat]; P.lp.copy(s); toW(c, P.lp, P.pos); P.vel.copy(c.vel); P.ground = true; P.yaw += P.seat === 'gun' ? c.dyaw : 0; P.face = P.seat === 'helm' ? c.yaw : P.yaw;
    if (P.seat === 'helm') { c.thr = damp(c.thr, inp.y, 4, dt); c.ste = damp(c.ste, -inp.x * (inp.y < -.1 ? -1 : 1), 5, dt); }
    return true;
  }
  aimFrom(eye, dir, range = 260) { const d = rayWorld(eye, dir, range), h = rayFoes(eye, dir, d, .3, this.team); return v3().copy(eye).addScaledVector(dir, Math.max(h.t, 34)); }
  fireSeat(eye, dir) {
    const P = G.player, c = P.on, a = this.aimFrom(eye, dir); if (P.seat === 'helm') { P.cool = MAIN[c.gun].rate; const o = c.m.barrel.getWorldPosition(v3()), d = a.sub(o).normalize(); c.aim.copy(d); c.fire(d, true); kick(c.gun === 'arc' ? .04 : .5); if (c.gun === 'arc') { P.heat += .03; P.hd = .4; if (P.heat >= 1) { P.heat = 1; P.locked = true; } this.arcN = (this.arcN || 0) + 1; if (this.arcN % 5) return; } net.send('g', c.id, r2(d.x), r2(d.y), r2(d.z)); }
    else { P.cool = .14; P.heat += .035; P.hd = .4; if (P.heat >= 1) { P.heat = 1; P.locked = true; } const o = c.m.side.localToWorld(v3((P.side = -P.side) * .12, 0, -2)), d = a.sub(o).normalize(); bolt(o, d, 170, 40, 0xffb84a, 3, true); audio.play('rifle'); kick(.08); }
  }
  callLift(b) { this.call = { b, t: 25 }; b.m.material.uniforms.uOn.value = 1.3; audio.play('over'); this.say('Ines', 'Lift is on its way. Hold the beacon, they will see that light for miles.', 6); this.banner('Hold the beacon', 'Bring your crawler inside the ring'); if (net.isHost()) for (let i = 0; i < 2; i++) { const a = rnd(6.28); this.enemy({ x: clamp(b.x + Math.cos(a) * 130, -R + 20, R - 20), z: clamp(b.z + Math.sin(a) * 130, -R + 20, R - 20), team: 2, id: 'c' + (80 + this.nid++) }).goal = b; } }
  gear() { const P = G.player, k = this.fit.gear; if (this.gearT > 0 || P.dead) return; if (k === 'medgel') { if (P.hp >= 100) return; P.hp = Math.min(100, P.hp + 60); this.gearT = 18; burst(t1.copy(P.pos).setY(P.pos.y + 1), 0x8dffa8, 24, 5, .2, .7); audio.play('over'); } else if (k === 'dome') { P.safe = 4; this.dome = 4; this.gearT = 24; ring(P.pos, 0x7dffe0, 5, .5); audio.play('over'); } else { this.gearT = 22; ring(P.pos, 0xc58bff, 34, .8, true); audio.play('charge'); audio.play('boom'); for (const f of G.foes) if (f.team !== this.team && !f.dead && f.pos.distanceTo(P.pos) < 34) { f.stun = 3; if (f.big !== undefined) f.damage(70, f.hits[0], f.pos, 'emp'); if (f.cr) f.damage(120, f.hull, f.core.p, 'emp'); } } }
  toggleBike() { const P = G.player; if (P.on || P.seat || P.dead || P.board) return; P.bike = !P.bike; audio.play(P.bike ? 'dash' : 'swap'); ring(P.pos, 0x7dffe0, 2.4, .3, true); }

  // ---------- set-up for each mode ----------
  startRaid(h) {
    const a = net.on ? (parseInt(net.me.slice(-4), 36) % 628) / 100 || 1 : 1.9, x = Math.cos(a) * 325, z = Math.sin(a) * 325; if (h) { this.left = num(h.l, 600); (Array.isArray(h.k) ? h.k : []).forEach(i => this.takeCrate(i, true)); }
    this.angle = a; this.mine(x, z, Math.atan2(x, z)); if (net.isHost()) { const n = touch ? 3 : 4; for (let i = 0; i < n; i++) { const b = a + 1.4 + i * 1.25; this.enemy({ id: 'c' + (i + 1), x: Math.cos(b) * 230, z: Math.sin(b) * 230, kind: ['jackal', 'drover', 'jackal', 'monolith'][i], gun: 'coil', paint: [0x6b4a34, 0x3f4f5c, 0x7a6a3e, 0x4a4450][i], team: 20 + i, name: ['Rust Wolves', 'Blue Tariff', 'Goldtooth', 'The Notary'][i] }).goal = pick(G.map.sites); } }
    this.arrived = c => { if (rnd() < .01) c.goal = pick(G.map.sites); }; this.stand(); this.say('Ines', 'Hit the ruins, fill the hold, then call the lift at a beacon. The storm lands in ten minutes.', 7);
  }
  startWar(h) {
    this.score = h && Array.isArray(h.s) ? h.s.map(n => num(n)) : [0, 0]; if (net.on) { const o = net.others().map(p => +p.presence?.t); this.team = o.filter(t => t === 1).length <= o.filter(t => t === 2).length ? 1 : 2; G.player.team = this.team; } this.points = [G.map.sites[8], G.map.sites[0], G.map.sites[4]]; const d = this.team === 1 ? 1 : -1; this.mine(d * -30, d * 300, d > 0 ? 0 : PI);
    if (net.isHost()) for (const t of [1, 2]) { const s = t === 1 ? 1 : -1, n = (touch ? 2 : 3) + (t !== this.team && !net.on ? 1 : 0); for (let i = 0; i < n; i++) this.warCrawler(t, i, s); }
    this.stand(); this.say('Ines', 'Take the three rigs and hold them. First side to 100 owns the Waste.', 6);
  }
  warCrawler(t, i, s = t === 1 ? 1 : -1) { const c = this.enemy({ id: 'c' + this.nid++, team: t, foe: t !== this.team, ai: true, kind: ['jackal', 'drover', 'monolith', 'jackal'][i % 4], paint: t === 1 ? 0x3a6a66 : 0x7a5638, x: s * (30 + i * 45 - 40), z: s * (320 - i * 12), yaw: s > 0 ? 0 : PI, crew: 1, name: t === this.team ? 'Ally' : 'Enemy' }); c.goal = this.points[i % 3]; c.slot = i; return c; }
  // places you can drop at right now
  spots(first) {
    if (this.mode === 'raid') { const a = this.angle ?? 1.9; return ['North ridge', 'Salt flats', 'Broken road', 'Wind gap', 'Red shelf'].map((t, i) => { const b = a + i * 2 * PI / 5; return { t, x: Math.cos(b) * 325, z: Math.sin(b) * 325, pad: true }; }); }
    const d = this.team === 1 ? 1 : -1, out = [{ t: 'Base', x: d * -30, z: d * 300, pad: first }]; if (!first && this.me && !this.me.dead) out.unshift({ t: 'Your crawler', c: this.me, x: this.me.pos.x, z: this.me.pos.z }); else if (first) out.push({ t: 'West flank', x: -170, z: d * 285, pad: true }, { t: 'East flank', x: 170, z: d * 285, pad: true });
    this.points.forEach((p, i) => { if (!first) out.push({ t: 'Rig ' + 'ABC'[i], x: p.x + 27, z: p.z + 30, off: p.owner !== this.team, p }); }); for (const [id, a] of this.avatars) { const c = this.byId('k' + id); if (!first && a.team === this.team && c && !c.dead) out.push({ t: net.nameOf(id), c, x: c.pos.x, z: c.pos.z }); } return out;
  }
  land(s) { // fall from orbit onto the chosen spot
    const P = G.player, c = this.me; this.hold = false; this.down = 9; if (s.pad && c && !c.dead) { c.pos.set(s.x, wasteH(s.x, s.z) + c.H, s.z); c.yaw = Math.atan2(s.x, s.z); c.m.legs.forEach(l => { const h = c.home(l); l.foot.copy(h); l.t = 1; }); }
    const on = s.c || (s.pad ? c : null); Object.assign(P, { dead: false, hp: 100, seat: null, inside: false, bike: false, board: null, on: null, slash: -1, safe: 4, camP: null }); P.body.visible = true; P.vel.set(0, 0, 0); P.yaw = P.face = on ? on.yaw : Math.atan2(s.x, s.z); P.pitch = -.25; P.drop = { t: 0, c: on && !on.dead ? on : null, x: s.x, z: s.z }; audio.play('dash');
  }
  stand() { const P = G.player, c = this.me; P.on = c; P.lp = c.m.st.land.clone(); toW(c, P.lp, P.pos); P.yaw = P.face = c.yaw; P.camP = null; }

  // ---------- every frame ----------
  update(dt) {
    const P = G.player, m = G.map; this.t += dt; for (const k of ['fixT', 'gearT', 'dome', 'newMe']) if (this[k] > 0) this[k] -= dt; const host = net.isHost();
    for (let i = this.crawlers.length - 1; i >= 0; i--) if (this.crawlers[i].gone) this.crawlers.splice(i, 1);
    // targets for soldiers and drones
    for (const f of G.foes) { if (f.cr || f.avatar || f.ally || f.dead) continue; f.lookT = (f.lookT || 0) - dt; if (f.lookT < 0) { f.lookT = rnd(.4, .8); f.tgt = this.enemyFor(f, f.big ? 160 : f.on ? 55 : 60); } if (f.idle && f.on) toW(f.on, f.post, f.idle.pos); if (f.net) { const n = f.net, q = 1 - Math.exp(-4 * dt); if (f.on) f.lp.lerp(n, q); else if (f.pos.distanceTo(n) > 14) f.pos.copy(n); else f.pos.lerp(n, q); } }
    for (const q of this.charges) { q.t -= dt; if (Math.random() < .3) burst(q.c.core.p, 0xff4030, 3, 5, .2, .3); if (q.t <= 0) { q.c.shieldedWas = 0; q.c.damage(q.c.max * .62, null, q.c.core.p, 'charge'); boom(q.c.core.p, 3); audio.play('boom'); q.c.charged = false; q.done = 1; } } this.charges = this.charges.filter(q => !q.done && !q.c.dead);
    if (P.on && P.on.team === this.team && this.carryN && P.on === this.me) { const room = this.me.cap - this.me.hold; if (room > 0) { const n = Math.min(room, this.carryN); this.me.hold += n; this.me.value = (this.me.value || 0) + this.carry * n / this.carryN; this.carry -= this.carry * n / this.carryN; this.carryN -= n; audio.play('kill'); this.note = `${n} stowed`; this.onStow?.(); } }
    if (this.dome > 0) { t1.copy(P.pos).setY(P.pos.y + 1); for (let i = 0; i < 3; i++) { const a = rnd(6.28), u = rnd(-1, 1), s = Math.sqrt(1 - u * u); sparks.add(t1.x + Math.cos(a) * s * 1.8, t1.y + u * 1.8, t1.z + Math.sin(a) * s * 1.8, 0, 0, 0, .8, 2.6, 2.2, 1, .25, .3, 0); } }
    this.bike.visible = !!P.bike && !P.dead; if (P.bike) { this.bike.position.copy(P.pos); this.bike.position.y += .1 + Math.sin(this.t * 5) * .04; this.bike.rotation.set(0, P.face, clamp(-(P.vel.x * Math.cos(P.face) - P.vel.z * Math.sin(P.face)) * .03, -.5, .5), 'YXZ'); if (Math.random() < .7) puff(P.pos, 0xc89055, 1, .9, 1, 1.4, .35); }
    if (P.dead && !this.hold && (this.down -= dt) < 0 && this.askDeploy && (this.war || !this.me || this.me.dead === false) && this.war) { this.hold = true; this.askDeploy(); }
    else if (P.dead && !this.hold && this.down < 0) { const c = this.me && !this.me.dead ? this.me : null; if (c) { P.dead = false; P.hp = 100; P.body.visible = true; this.stand(); P.safe = 2; } else if (this.mode === 'story') this.lose('You went down and the crawler is gone.'); else if (this.war) this.down = .5; else this.lose('Nothing left to come back to.'); }
    if (this.war && this.me?.dead && this.newMe <= 0 && this.me.gone) { const d = this.team === 1 ? 1 : -1; this.mine(d * -30, d * 300, d > 0 ? 0 : PI); if (P.dead) this.down = Math.min(this.down, 0); else this.say('Ines', 'New crawler at your base.', 4); }
    if (this.mode === 'raid') this.raidTick(dt, host); else if (this.war) this.warTick(dt, host); else { this.chapter.tick(this, dt); if (!G.over) this.crew(); } if (net.on) this.sync(dt, host);
  }
  playerDown() { this.down = 4; const P = G.player; P.seat = null; P.inside = false; P.bike = false; P.on = null; if (this.carryN && this.mode === 'raid') this.dropCrates(P.pos, Math.min(3, this.carryN), 9000 + (this.nid++) * 10); this.carry = this.carryN = 0; this.say('Ines', 'You are down. Printing you a new body on the crawler.', 4); }
  wakeSites() { // guards appear when somebody gets close
    for (const s of G.map.sites) { if (s.woke) continue; const near = [G.player, ...this.avatars.values()].some(p => Math.hypot(p.pos.x - s.x, p.pos.z - s.z) < 85); if (!near || G.foes.filter(f => !f.cr && !f.avatar && !f.dead).length > (touch ? 9 : 13)) continue; s.woke = true; this.guards(s, touch ? 3 : 4); }
  }
  guards(s, n, types = ['gunner', 'shield', 'blade', 'drone', 'rail', 'lobber', 'gunner']) { const out = []; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + s.id, d = 24 + i % 2 * 4, x = s.x + Math.cos(a) * d, z = s.z + Math.sin(a) * d, y = groundAt(x, z, wasteH(x, z) + 1), k = types[i % types.length], f = k === 'drone' ? new Drone(v3(x, y + 6, z)) : new Fighter(k, v3(x, y, z), { quiet: true }); f.team = 0; f.id = 'f' + this.nid++; out.push(f); } return out; }
  raidTick(dt, host) {
    this.left -= dt; if (host) this.wakeSites(); this.storm = clamp((150 - this.left) / 150, 0, 1); scene.fog.density = .0029 + this.storm * .011; wind.speed = 15 + this.storm * 22;
    if (host && G.foes.filter(f => f.cr && f.ai && !f.dead).length < 2 && (this.moreT = (this.moreT ?? 45) - dt) < 0) { this.moreT = 70; const a = rnd(6.28); this.enemy({ id: 'c' + (20 + this.nid++), x: Math.cos(a) * 330, z: Math.sin(a) * 330, team: 30 + this.nid, kind: pick(['jackal', 'drover']), name: 'Raider' }).goal = pick(G.map.sites); }
    const c = this.me, mm = Math.max(0, this.left), clock = `Storm in ${Math.floor(mm / 60)}:${String(Math.floor(mm % 60)).padStart(2, '0')}`;
    if (this.call) { const b = this.call.b, P = G.player, inC = c && !c.dead && Math.hypot(c.pos.x - b.x, c.pos.z - b.z) < 30, inP = !P.dead && Math.hypot(P.pos.x - b.x, P.pos.z - b.z) < 26, ok = inP && (inC || !c || c.dead || c.gone || !P.on); if (inP) this.call.t -= dt; this.obj('Hold the beacon', ok ? `Lift in ${Math.ceil(this.call.t)} s${inC ? '' : ', crawler outside the ring'}` : 'Get back in the ring', clock, 1 - this.call.t / 25); if (this.call.t <= 0) { const v = Math.round((inC ? c.value || 0 : 0) + this.carry); G.stats.scrap = (G.stats.scrap || 0) + v; this.win(v ? `You got out with ${v} scrap of loot.` : 'You got out, but with empty hands.'); } }
    else this.obj('Raid the ruins', c && !c.gone && !c.dead ? `Hold ${c.hold} of ${c.cap}, worth ${Math.round(c.value || 0)}` : 'No crawler. Reach a beacon on foot', clock, 1 - this.left / 600);
    if (this.left < 150 && !this.warned) { this.warned = 1; this.banner('Storm wall', 'Get to a beacon'); this.say('Ines', 'The storm is here. Get to a beacon now!', 5); } if (this.left <= 0) this.lose('The storm took everything.');
  }
  warTick(dt, host) {
    const S = this.score, tm = this.team - 1; for (const p of this.points) { let a = 0; const cnt = o => { if (!o.dead && Math.hypot(o.pos.x - p.x, o.pos.z - p.z) < 48) a += (o.team === 1 ? 1 : o.team === 2 ? -1 : 0) * (o.cr ? 2 : 1); }; cnt(G.player); G.foes.forEach(cnt); if (host) p.cap = clamp(p.cap + clamp(a, -3, 3) * dt * .07, -1, 1); p.owner = p.cap > .5 ? 1 : p.cap < -.5 ? 2 : 0; if (host && p.owner) S[p.owner - 1] += dt * .22; }
    if (host) {
      this.wT = (this.wT || 0) - dt; if (this.wT < 0) { this.wT = 5; for (const t of [1, 2]) { const n = G.foes.filter(f => f.cr && f.ai && f.team === t && !f.dead).length, want = (touch ? 2 : 3) + (t !== this.team && !net.on ? 1 : 0); if (n < want) this.warCrawler(t, this.nid); const inf = G.foes.filter(f => f.rig && !f.cr && !f.on && !f.avatar && f.team === t && !f.dead).length; if (inf < (touch ? 3 : 5)) { const p = pick(this.points), a = rnd(6.28), x = p.x + Math.cos(a) * 40, z = p.z + Math.sin(a) * 40, f = new Fighter(pick(['gunner', 'gunner', 'blade']), v3(x, wasteH(x, z), z), { team: t, id: 'f' + this.nid++, look: t === 1 ? { armor: 0x3f625e, trim: 0xb8a67e } : {} }); f.idle = { pos: v3(p.x + rnd(-20, 20), 0, p.z + 24), vel: v3(), dead: true, march: true }; } } }
      for (const c of G.foes) if (c.cr && c.ai && !c.dead) { const me = c.goal; if (me && me.owner === c.team) { const o = this.points.find(p => p.owner !== c.team && (p.id + (c.slot || 0)) % 2 === 0) || this.points.find(p => p.owner !== c.team); if (o && rnd() < dt * .2) c.goal = o; } }
    }
    const a = Math.floor(S[tm]), b = Math.floor(S[1 - tm]), mine = this.points.filter(p => p.owner === this.team).length; this.obj('Hold the rigs', `You ${a}, them ${b}. First to 100`, `${mine} of 3 rigs yours`, Math.min(1, S[tm] / 100)); if (S[tm] >= 100) { G.stats.scrap = (G.stats.scrap || 0) + 250; this.win(`Your side took the Waste, ${a} to ${b}.`); } else if (S[1 - tm] >= 100) { G.stats.scrap = (G.stats.scrap || 0) + 60; this.lose(`They held out, ${b} to ${a}.`); }
  }

  // ---------- online: send mine, apply theirs ----------
  sync(dt, host) {
    for (const [id, n] of Object.entries(this.dmg || {})) if ((this.sendT || 0) <= 0) { net.send('d', id, Math.round(n)); delete this.dmg[id]; } this.sendT = (this.sendT || 0) <= 0 ? .15 : this.sendT - dt;
    net.tick(dt, () => {
      const P = G.player, on = P.on && !P.board ? P.on : null, q = on ? P.lp : P.pos, c = this.me, o = { t: this.team, l: this.fit.look | 0, s: [r1(q.x), r1(q.y), r1(q.z), r2(P.seat === 'helm' ? P.yaw : P.slash >= 0 || P.cool > 0 ? P.yaw : P.face), r2(P.pitch), Math.round(P.hp), (P.dead ? 1 : 0) | (P.inside ? 2 : 0) | (P.cool > 0 && P.slash < 0 && !P.seat ? 4 : 0) | (P.bike ? 8 : 0) | (P.slash >= 0 ? 16 : 0) | (P.ground ? 0 : 32), on ? on.id : '', P.gun], c: c && !c.gone && !c.dead ? [r1(c.pos.x), r1(c.pos.z), r2(c.yaw), Math.round(c.hp), c.kind, c.gun, this.fit.paint, r2(c.aim.x), r2(c.aim.y), r2(c.aim.z)] : null, h: null };
      if (host) o.h = { m: this.mode, r: this.seed, l: r1(this.left), s: this.score?.map(r1), p: this.points?.map(p => r2(p.cap)), k: [...this.taken].filter(i => i < 100), c: G.foes.filter(f => f.cr && f.ai && f.own && !f.dead).slice(0, 9).map(f => [f.id, r1(f.pos.x), r1(f.pos.z), r2(f.yaw), Math.round(f.hp), f.kind, f.team, f.m.mat.id && f.paint, f.name]), f: G.foes.filter(f => !f.cr && !f.avatar && f.own && !f.dead).slice(0, 24).map(f => { const q = f.on ? f.lp : f.pos; return [f.id, f.type ? f.type[0] : 'd', r1(q.x), r1(q.y), r1(q.z), Math.round(f.hp), f.team, f.on ? f.on.id : '']; }) }; return o;
    });
    const here = new Set(); for (const p of net.others()) {
      const s = p.presence || {}; if (!s.s) continue; here.add(p.peer); let a = this.avatars.get(p.peer); if (!a) { a = new Avatar(p.peer, s.l); this.avatars.set(p.peer, a); this.say('Ines', `${net.nameOf(p.peer).replace(/[<>&]/g, '')} is here.`, 3); } a.team = this.coop ? 1 : this.war ? (s.t === 2 ? 2 : 1) : 100 + [...net.peers.keys()].sort().indexOf(p.peer); a.read(s.s);
      const id = 'k' + p.peer; let c = this.byId(id); if (Array.isArray(s.c)) { const [x, z, yaw, hp, kind, gun, paint, ax, ay, az] = s.c; if (!c && KINDS[kind] && MAIN[gun]) c = this.addCrawler({ id, kind, gun, paint: PAINT[paint | 0] ?? PAINT[0], own: false, team: a.team, foe: a.team !== this.team, x: num(x), z: num(z), yaw: num(yaw), name: net.nameOf(p.peer) }); if (c && !c.dead) { c.net = { x: clamp(num(x), -R, R), z: clamp(num(z), -R, R), yaw: num(yaw) }; if (Math.hypot(c.pos.x - c.net.x, c.pos.z - c.net.z) > 45) { c.pos.x = c.net.x; c.pos.z = c.net.z; } c.hp = num(hp, c.max); c.aim.lerp(t1.set(num(ax), num(ay), num(az, -1)), .3).normalize(); c.spd = 6; } } else if (c && !c.dead) c.die();
    }
    if (!this.coop && !this.war) { const t = 100 + [...net.peers.keys()].sort().indexOf(net.me); if (t !== this.team) { this.team = G.player.team = t; if (this.me) this.me.team = t; } }
    for (const [id, a] of this.avatars) if (!here.has(id)) { a.gone = a.dead = true; this.avatars.delete(id); const c = this.byId('k' + id); if (c) { c.gone = c.dead = true; } }
    const h = !host && net.peers.get(net.host)?.presence?.h; if (!h) { if (host) for (const f of G.foes) if (!f.avatar && !(f.id || '').startsWith?.('k')) { f.own = true; f.net = null; if (f.cr) f.ai = true; } return; }
    if (Number.isFinite(h.l)) this.left = Math.abs(this.left - h.l) > 1.5 ? h.l : this.left; if (Array.isArray(h.k)) for (const i of h.k) if (!this.taken.has(i)) this.takeCrate(i, true); if (this.war && Array.isArray(h.s)) { this.score = [num(h.s[0]), num(h.s[1])]; if (Array.isArray(h.p)) this.points.forEach((p, i) => p.cap = num(h.p[i])); }
    const seen = new Set(); for (const q of Array.isArray(h.c) ? h.c : []) { if (!Array.isArray(q)) continue; const [id, x, z, yaw, hp, kind, team, paint, name] = q; seen.add(id); let c = this.byId(id); if (!c && KINDS[kind]) c = this.addCrawler({ id, kind, paint: num(paint, 0x5a2a24) & 0xffffff, own: false, ai: true, team: num(team), foe: num(team) !== this.team, x: num(x), z: num(z), yaw: num(yaw), name: net.clean(name) }); if (c) { c.own = false; c.net = { x: num(x), z: num(z), yaw: num(yaw) }; c.hp = num(hp); } }
    for (const q of Array.isArray(h.f) ? h.f : []) { if (!Array.isArray(q)) continue; const [id, k, x, y, z, hp, team, on] = q; seen.add(id); let f = G.foes.find(e => e.id === id); const c = on && this.byId(on), p = v3(num(x), num(y), num(z)); if (!f) { f = k === 'd' ? new Drone(p) : new Fighter({ b: 'blade', s: 'shield', l: 'lobber', r: 'rail', h: 'heavy' }[k] || 'gunner', p, { quiet: true, look: num(team) === 1 && this.war ? { armor: 0x3f625e, trim: 0xb8a67e } : {} }); f.id = id; f.team = num(team); if (c) { f.on = c; f.lp = p.clone(); f.post = p.clone(); } } f.own = false; f.hp = num(hp); f.net = p; if (!c) f.on = null; }
    for (const f of G.foes) if (!f.dead && !f.avatar && f.own === false && f.id && !seen.has(f.id) && !String(f.id).startsWith('k')) { f.missT = (f.missT || 0) + dt; if (f.missT > .5) { f.byMe = false; f.die(); } } else f.missT = 0;
  }
}

// ---------- new story chapters ----------
export const CHAPTERS = {
  engine: { // the heist: vault deck, pull the key, leap clear, shoot the chasers, end Goldtooth
    start(w) {
      const x = 322, z = 288, a = PI / 2; Object.assign(w, { chapter: this, step: 0, k: 0, solo: true, noBoard: true, blows: [] }); const c = w.mine(x, z + 27, a); c.take = function (n) { this.hp = Math.max(this.max * .3, this.hp - n * .4); }; w.pal();
      const v = w.vault = w.enemy({ x, z, yaw: a, kind: 'monolith', paint: 0xd8d2c4, name: 'The vault', id: 'cv', crew: 0, team: 2 }); v.ai = false; v.damage = function (n, h, p) { G.cb.hit(0, p, 'armor'); }; v.core.label = v.boss = false; v.noaim = true; v.thr = .8; v.spd = 6.4; c.spd = 6.4; this.ride(w);
      w.key = new Kit().box(.2, .2, .95, 0x7dffe0, { glow: 6, m: 0 }).ring(.3, .06, 0xffc070, { glow: 4, m: 0, p: [0, 0, .6] }).mesh(); G.root.add(w.key); w.guards = this.crewUp(w, v, [['gunner', -4, -10]]); w.guards[0].cool = 5;
      const P = G.player; P.on = v; P.lp = v.m.st.land.clone(); toW(v, P.lp, P.pos); P.yaw = P.face = a; P.camP = null;
    },
    ride(w) { const v = w.vault, c = w.me; c.net = { x: v.pos.x, z: v.pos.z + 27, yaw: v.yaw }; c.spd = v.spd; },
    crewUp(w, c, list) { return list.map(([t, x, z]) => { const f = new Fighter(t, c.pos, { quiet: true, team: 2, id: 'f' + w.nid++ }); f.on = c; f.lp = v3(x, 0, z); f.post = f.lp.clone(); c.crew.push(f); toW(c, f.lp, f.pos); f.cool = rnd(1.6, 3); return f; }); },
    drop(w, list) { const c = w.me; list.forEach(([k, x, z]) => { t1.set(x, 0, z); toW(c, t1, t2); const f = new Fighter(k, v3(t2.x, wasteH(t2.x, t2.z), t2.z)); f.team = 0; f.id = 'f' + w.nid++; }); },
    catch(w, c, dt) { const P = G.player; if (P.on || P.board || G.over) { w.lost = 0; return; } if ((w.lost = (w.lost || 0) + dt) > .5) { w.lost = 0; P.board = { c, t: 0, from: P.pos.clone(), rate: 1.3 }; audio.play('dash'); if (!w.fell) { w.fell = 1; w.say('Ines', 'Got you! My line, my rules. Stay on the deck!', 3); } } },
    cover(w, dt) { // Ines shoots from her own deck
      if ((w.cov = (w.cov ?? 3) - dt) > 0) return; const f = w.guards.filter(f => !f.dead && f.own); if (!f.length) return; w.cov = 1.5; const q = pick(f), o = w.me.m.side.getWorldPosition(v3()); for (let i = 0; i < 4; i++) after(i * .09, () => { const d = v3().copy(q.pos).setY(q.pos.y + 1.1).sub(o).normalize(); d.x += rnd(-.015, .015); d.y += rnd(-.012, .012); const was = G.shooter; G.shooter = w.ines; bolt(o, d.normalize(), 120, 13, 0x8dffe4, 1.6); G.shooter = was; }); audio.play('rifle');
    },
    tick(w, dt) {
      const P = G.player, c = w.me, v = w.vault, left = w.guards.filter(f => !f.dead); w.k += dt; w.finish = null;
      if (w.step < 3) {
        v.thr = v.pos.x < -40 ? 0 : v.pos.x < 60 ? .45 : .8; v.ste = clamp(angDiff(v.yaw, PI / 2) * 1.6, -1, 1); this.ride(w); this.catch(w, v, dt); if (w.key.visible) { w.key.position.copy(toW(v, t1.set(0, 3.9 + Math.sin(w.t * 2.4) * .14, v.k.l * .39), t2)); w.key.rotation.y += dt * 2; if (Math.random() < .25) burst(w.key.position, 0x7dffe0, 1, 2.4, .12, .5); }
      }
      if (w.step === 0) {
        this.cover(w, dt); w.obj('Clear the vault deck', `${left.length} left`); w.marks = left.map(f => ({ p: f.pos, t: 'Guard' })); if (w.k > 5 && !w.a) { w.a = 1; w.say('Ines', 'I am right beside you. Shoot them, slash them, throw them off!', 4); }
        if (!left.length && !w.wave2) { w.wave2 = 1; w.guards.push(...this.crewUp(w, v, [['blade', -3.6, -8], ['gunner', 3, -11]])); w.guards.slice(-2).forEach(f => ring(f.pos, 0xffc080, 3, .4)); w.say('Ines', 'Two more! Slash with your blade when they come close.', 4); return; }
        if (!left.length || w.k > 45) { left.forEach(f => f.take(999)); w.step = 1; w.k = 0; audio.play('over'); w.say('Ines', 'Deck is yours! The key is in the reactor, at the back. Pull it!', 4); }
      } else if (w.step === 1) {
        w.keyP = toW(v, t1.set(P.lp && P.lp.x > 0 && P.on === v ? 4.4 : -4.4, 0, v.k.l * .3), w.keyP || v3()); w.marks = [{ p: w.keyP, t: 'The wind key', y: 2 }]; w.obj('Pull the wind key', 'It sits in the reactor'); if (P.on === v && P.lp.z > v.k.l * .24) w.finish = { text: 'Pull the key', act: () => this.steal(w) };
      } else if (w.step === 2) {
        w.boomT = (w.boomT ?? .3) - dt; if (w.boomT < 0) { w.boomT = Math.max(.35, 1.1 - w.k * .05); const q = toW(v, t1.set(rnd(-5, 5), rnd(-1, 2), rnd(-2, 11)), v3()); boom(q, rnd(.8, 1.7)); audio.play('boom'); kick(.18); } v.m.rm.userData.u.uGlow.value = 2 + Math.sin(w.t * 24) * 1.5;
        const n = Math.max(0, Math.ceil(16 - w.k)); w.obj('Jump to Ines', `It blows in ${n}`, null, 1 - w.k / 16); w.marks = [{ p: toW(v, t1.set(-v.k.w / 2 + .6, 0, -1.5), w.railP ||= v3()), t: 'Jump from here', y: 1.6 }]; if (P.on === v && P.lp.x < -v.k.w / 2 + 3.6 && P.lp.z < 2.4) w.finish = { text: 'Jump!', act: () => this.leap(w) }; else if (w.k > 16 && !P.board) this.leap(w);
      } else if (w.step === 3) {
        this.catch(w, c, dt); const F = w.foes.filter(f => !f.dead); w.pace = .62; w.obj('Shoot the chasers', `${F.length} left`); w.marks = F.map(f => ({ p: f.pos, t: 'Scavenger' })); if (w.k > 3 && !w.b) { w.b = 1; w.say('Ines', 'Aim for the glowing reactors!', 3); } if (F.length < 2 && !w.e) { w.e = 1; w.say('Ines', 'That key can stop every storm on this planet. The King sells shelter from storms. See his problem?', 6); }
        if (!F.length && (w.gap = (w.gap ?? 1) - dt) < 0 || w.k > 40) { F.forEach(f => f.take(9999)); this.gold(w); }
      } else {
        const g = w.g, d = g.pos.distanceTo(c.pos), hurt = g.hp < g.max * .55 || w.k > 26; this.catch(w, c, dt); w.pace = .5; g.goal = c.pos; w.obj(hurt ? 'Finish Goldtooth' : 'Break Goldtooth', hurt ? 'His reactor is open' : 'Shoot his reactor', null, clamp(g.hp / g.max, 0, 1)); w.marks = [{ p: g.pos, t: 'Goldtooth' }, ...left.map(f => ({ p: f.pos, t: 'Boarder' }))]; if (g.dead) w.marks = [];
        if (g.dead) { if (g.deadT > 1.5) w.win('You stole the wind key, and the best crew in the desert could not take it back.'); return; } 
        if (hurt && !P.board) { if (!w.f) { w.f = 1; w.say('Ines', 'He is wide open! I will pass close. Leap in and finish him!', 4); } w.finish = { text: 'Leap at his reactor', act: () => this.end(w) }; }
      }
    },
    steal(w) {
      const v = w.vault, P = G.player, y = v.yaw; w.step = 2; w.k = 0; w.finish = null; w.marks = [];
      new Cine([
        { t: 1.7, text: 'Come on. Come on!', who: 'You', at: () => P.pos, follow: true, act: () => { P.slash = -1; P.yaw = P.face = y + PI; audio.play('charge'); kick(.5); }, each: k => { w.key.position.copy(toW(v, t1.set(0, 3.9 - k * 1.4, v.k.l * .39 - k * 1.6), t2)); if (Math.random() < .5) burst(w.key.position, 0x7dffe0, 3, 6, .16, .4); }, cam: [turn(v3(2.6, 1.5, 3), y), turn(v3(1.9, 1.7, 2.3), y)], look: [[0, 1.7, 0]], fov: 50 },
        { t: 2.7, who: 'Ines', text: 'That key was holding the reactor together! Get off, it is going to blow!', at: () => v.pos, follow: true, act: () => { w.key.visible = false; boom(v.core.p, 3); boom(toW(v, t1.set(4, -1, 6), v3()), 3.4); audio.play('boom'); kick(1.2); }, cam: [turn(v3(-26, 9, 22), y), turn(v3(-20, 7, 27), y)], look: [[0, 0, 0]], fov: 52 }
      ], () => { P.yaw = P.face = y; w.key.visible = false; w.guards = this.crewUp(w, v, [['blade', 0, -9]]); w.banner('Get off', 'Run to the left rail and jump'); }, { yaw: y, pitch: 0 });
    },
    leap(w) {
      const v = w.vault, c = w.me, P = G.player, y = v.yaw; w.step = 3; w.k = 0; w.finish = null; w.marks = []; w.guards.forEach(f => !f.dead && f.take(999)); P.safe = 6; P.on = null; P.seat = null; P.board = { c, t: 0, from: P.pos.clone(), rate: .42, up: 7 }; P.yaw = P.face = y + PI / 2; audio.play('dash');
      new Cine([
        { t: 3, dof: 0, at: () => P.pos, follow: true, each: k => { P.face = P.yaw = y + PI / 2; if (k > .22 && !w.blown) { w.blown = 1; for (let i = 0; i < 5; i++) after(i * .16, () => { boom(toW(v, t1.set(rnd(-5, 5), rnd(-1, 3), rnd(-10, 10)), v3()), 4.4); audio.play('boom'); kick(.8); }); delete v.damage; v.hp = 0; const q = G.passive; G.passive = false; if (!v.dead) v.die(); G.passive = q; } }, cam: [turn(v3(-6.5, 1.2, -3.4), y), turn(v3(-7.5, 3.2, -2), y)], look: [turn(v3(2, .8, 0), y), turn(v3(1, .9, 0), y)], fov: 62 }
      ], () => this.chase(w), { yaw: y + PI, pitch: 0 });
    },
    chase(w) {
      const c = w.me, P = G.player, y = c.yaw; w.solo = false; c.net = null; P.board = null; P.on = c; P.lp = c.m.st.gun.clone(); w.go = { x: -330, z: c.pos.z - 10, pos: null }; w.go.pos = v3(-330, 0, 292); w.pace = .62; w.gun(y + PI); w.banner('They saw that', 'Hold the deck gun'); w.say('Ines', 'You are insane! Get on the gun, we have company!', 3); const F = [[66, -16], [80, 14]];
      w.foes = F.map(([d, l], i) => { const e = w.enemy({ x: Math.min(R - 14, c.pos.x + d), z: clamp(c.pos.z + l, -R + 14, R - 14), yaw: y, kind: 'jackal', gun: 'coil', name: 'Scavenger', id: 'cs' + i, crew: 0, scale: .4 }); e.goal = c.pos; e.thr = .8; e.spd = 9; e.cool = 4 + i * 2.5; return e; });
    },
    gold(w) {
      const c = w.me, y = c.yaw; w.step = 4; w.k = 0; const e = w.g = w.enemy({ x: clamp(c.pos.x + 46, -R + 14, R - 14), z: clamp(c.pos.z - 46, -R + 14, R - 14), yaw: y, kind: 'drover', gun: 'rack', paint: 0xd8a23a, name: 'Goldtooth', id: 'cg', crew: 1, scale: .6 }); e.goal = c.pos; e.spd = 9; e.boss = true; e.take = function (n, h) { Foe.prototype.take.call(this, Math.max(0, Math.min(n, this.hp - this.max * .12)), h); }; boom(v3().copy(e.pos).setY(e.pos.y - 6), 3); audio.play('boom'); kick(.7); w.banner('Goldtooth', 'The richest thief in the Waste'); w.say('Goldtooth', 'That key is worth more than you, courier. Boys, go and fetch it!', 4);
      after(2.2, () => { if (w.g === e && !e.dead && !G.over) { w.guards = this.crewUp(w, c, [['blade', -1.5, -4.4]]); w.guards.forEach(f => { ring(f.pos, 0xffc080, 3, .4); f.pos.y += 5; }); if (G.player.seat) w.leave(); w.say('Ines', 'Boarder! Blade out!', 2); } });
    },
    end(w) {
      const g = w.g, c = w.me, P = G.player; w.finish = null; w.leave(); P.on = null; const a = Math.atan2(P.pos.x - g.pos.x, P.pos.z - g.pos.z), land = v3(g.pos.x + Math.sin(a) * 26, 0, g.pos.z + Math.cos(a) * 26); land.y = wasteH(land.x, land.z) + .1; w.solo = true; w.guards.forEach(f => !f.dead && f.take(999));
      finisher({ at: () => g.core.p.clone(), h: 9, r: 22, gap: 1.2, lift: 4, land, kill: () => { delete g.take; g.damage(99999, g.hull, g.core.p, 'slash'); if (!g.dead) { g.hp = 0; g.die(); } }, done: () => { P.on = c; P.lp = c.m.st.land.clone(); toW(c, P.lp, P.pos); P.camP = null; } });
    }
  },
  toll: {
    start(w) { const s = G.map.sites[3]; w.chapter = this; w.step = 0; const mx = s.x + 70, mz = s.z - 60, ya = Math.atan2(mx, mz); w.mine(mx, mz, ya); w.pal(); w.gun(ya); w.orbit = true; w.foes = [0, 1].map(i => { const e = w.enemy({ x: mx - Math.sin(ya) * 95 + (i ? 28 : -28), z: mz - Math.cos(ya) * 95 + (i ? 28 : -28), kind: i ? 'drover' : 'jackal', name: 'Tollman', id: 'ct' + i, scale: .65, crew: 1 }); e.goal = G.map.sites[8]; return e; }); },
    tick(w, dt) {
      const P = G.player, c = w.me; if (c.dead && c.deadT > 2) return w.lose('The crawler was destroyed.'); if (w.step === 0) { const n = w.foes.filter(f => !f.dead).length; w.go = w.foes.find(f => !f.dead); w.obj('Break the Tollmen', `${n} crawlers left`); w.marks = w.foes.filter(f => !f.dead).map(f => ({ p: f.pos, t: 'Tollman' })); if (!n) { w.step = 1; w.orbit = false; w.near = 27; const a = Math.atan2(-c.pos.x, -c.pos.z), e = w.go = w.cap = w.enemy({ x: c.pos.x + Math.sin(a) * 88, z: c.pos.z + Math.cos(a) * 88, kind: 'monolith', name: 'The captain', id: 'ctc', crew: 3, types: ['gunner', 'shield', 'blade'], still: true }); e.take = () => { }; e.damage = function (n, h, p, k) { if (k !== 'charge') G.cb.hit(0, p, 'armor'); }; w.banner('Board the captain', 'Do not sink it, the key is aboard'); w.say('Ines', 'That big one has the key. I will pull up beside him, and we jump across together!', 5); w.extra = (q, on) => on === e && w.step === 1 && Math.hypot(q.lp.x - e.m.st.helm.x, q.lp.z - e.m.st.helm.z) < 3.8 ? { text: 'Grab the captain', act: () => { w.step = 2; w.extra = null; delete e.damage; delete e.take; bikeChase(w, e); } } : null; } }
      else if (w.step === 1) { const e = w.cap; e.hp = e.max; e.noaim = true; const on = P.on === e; w.marks = [{ p: on ? toW(e, e.m.st.helm, w.spot ||= v3()) : e.pos, t: 'The captain', y: on ? 2.2 : 5 }]; w.obj(on ? 'Grab the captain' : 'Board the captain', on ? 'Go to the front of the cabin' : 'Jump across when you are close'); }
      else { const r = w.runner; w.marks = r && !r.dead ? [{ p: r.pos, t: 'The key', y: 2.6 }] : []; if (!r) return; const d = r.pos.distanceTo(P.pos); w.obj('Catch the captain', P.bike ? d < 13 ? 'Tackle him!' : `${Math.round(d)} m ahead` : 'Get on your bike'); w.finish = !r.dead && d < 13 ? { text: 'Tackle him', act: () => { w.finish = null; finisher({ at: () => v3().copy(r.pos).setY(r.pos.y + .4), h: 1.6, gap: 1.3, kill: () => r.damage(9999, r.hits[0], r.hits[0].p, 'slash') }); } } : null; if (r.dead && (w.k = (w.k || 0) + dt) > 1.6) { P.bike = false; w.win('You ran the captain down and took the wind key back.'); } }
    }
  },
  king: {
    start(w) { w.chapter = this; w.step = 0; w.mine(-20, 170, 0); w.pal(); w.gun(0); w.orbit = true; const k = w.king = w.enemy({ x: 0, z: 40, kind: 'monolith', name: 'The Salt King', id: 'cking', paint: 0xe8dcc0, crew: 3, types: ['gunner', 'heavy', 'shield'], scale: 1.1 }); k.boss = true; k.shielded = true; k.score = 9000; k.goal = G.map.sites[8]; w.guardsC = (w.ally ? [1] : [0, 1]).map(i => { const e = w.enemy({ x: -70 + i * 140, z: 60, kind: 'jackal', name: 'Royal guard', id: 'cg' + i, scale: .8, crew: 1 }); e.goal = { x: -60 + i * 120, z: 90 }; return e; }); w.say('The Salt King', 'You carry my wind in your pocket, courier. Bring it here and I will let you keep the hand.', 8); w.extra = (p, on) => on === k && k.shielded && Math.hypot(p.lp.x - k.m.st.gun.x, p.lp.z - k.m.st.gun.z) < 3.6 ? { text: 'Cut the shield', act: () => { k.shielded = false; ring(k.pos, 0x9df0ff, 40, .9); audio.play('boom'); w.banner('Shield down', 'Hit the reactor'); w.say('Ines', 'His shield is down! Blow the reactor or shell him to pieces.', 6); } } : null; },
    tick(w, dt) {
      const P = G.player, k = w.king, c = w.me, g = w.guardsC.filter(f => !f.dead).length; w.go = w.guardsC.find(f => !f.dead) || k; w.orbit = w.go !== k || !k.shielded; w.near = 28; if (c.dead && c.deadT > 2 && !w.newMine) { w.newMine = 1; w.say('Ines', 'She is gone. Finish this on foot!', 5); } if (k.shielded) { const on = P.on === k; w.obj(g ? 'Break the royal guards' : on ? 'Cut his shield' : 'Board the Salt King', g ? `${g} left` : on ? 'At the gun on the right side' : 'Jump across when you are close'); } else { w.obj('End the Salt King', 'His reactor is open'); w.finish = k.dead ? null : { text: 'Leap at the reactor', act: () => { w.finish = null; const P = G.player; w.leave(); P.on = null; P.bike = false; const a = Math.atan2(P.pos.x - k.pos.x, P.pos.z - k.pos.z), land = v3(k.pos.x + Math.sin(a) * 30, 0, k.pos.z + Math.cos(a) * 30); land.y = wasteH(land.x, land.z) + .1; finisher({ at: () => k.core.p.clone(), h: 7, r: 26, gap: 2, land, kill: () => { k.shielded = false; k.take = Foe.prototype.take; k.damage(99999, k.hull, k.core.p, 'slash'); if (!k.dead) { k.hp = 0; k.die(); } } }); } }; } k.noaim = k.shielded; w.marks = [...(g ? [] : k.shielded && P.on === k ? [{ p: toW(k, k.m.st.gun, w.spot ||= v3()), t: 'Shield switch', y: 2.2 }] : [{ p: k.pos, t: 'The Salt King' }]), ...w.guardsC.filter(f => !f.dead).map(f => ({ p: f.pos, t: 'Guard' }))]; if (k.dead) { w.marks = []; if (k.deadT > 3) w.win('The Salt King is down. Ines turns the key, and the wind belongs to everyone.'); }
    }
  }
};
