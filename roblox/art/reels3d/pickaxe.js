// Reel: Dig to the Vault — "Lv 1 pickaxe vs Lv MAX"
import { THREE, makeWorld, fixEnv, mat, glow, rbox, mesh, rnd, setSeed, clamp, lerp, ease, easeOut, seg, character, pickaxe, Debris,
  caption, popIn, show, hudText, endCard, vignette, flash, loadImg, harness, OW } from './lib.js';

setSeed(5);
const W = makeWorld({ bg: 0x0a0910, fog: 0.03, fogColor: 0x0c0a14, exposure: 1.1, bloom: [0.5, 0.5, 0.9] });
const { scene, cam } = W;
const img = await loadImg('dig.jpg');

// floor
for (let x = -16; x <= 16; x += 2) for (let z = -14; z <= 14; z += 2)
  mesh(rbox(1.96, 1, 1.96, 0.08), mat([0x55504a, 0x4a4540, 0x5e5852][Math.floor(rnd() * 3)], { roughness: 0.95 }), x, -0.5 - rnd() * 0.08, z, scene);

// wall of stone with ores: 7 cols x 7 rows x 2 deep, block 1.6
const B = 1.6, blocks = [];
const ORES = [
  { c: 0xf2b632, e: 0xff9000, ei: 0.5, p: 0.08 },
  { c: 0x4fe3ff, e: 0x00b8ff, ei: 0.7, p: 0.05 },
  { c: 0xb04bff, e: 0x7a20ff, ei: 1.2, p: 0.04 },
];
const stone = [0x7a746c, 0x6c665f, 0x857f76, 0x625d57];
for (let d = 0; d < 2; d++) for (let r = 0; r < 7; r++) for (let c = -3; c <= 3; c++) {
  let m, color; const q = rnd(); let acc = 0, ore = null;
  for (const o of ORES) { acc += o.p; if (q < acc) { ore = o; break; } }
  if (ore) { color = ore.c; m = new THREE.MeshStandardMaterial({ color, emissive: ore.e, emissiveIntensity: ore.ei, roughness: 0.35, metalness: 0.4 }); }
  else { color = stone[Math.floor(rnd() * 4)]; m = mat(color, { roughness: 0.92 }); }
  const o = mesh(rbox(B * 0.98, B * 0.98, B * 0.98, 0.1), m, c * B, r * B + B / 2, -d * B - 1, scene);
  blocks.push({ o, c, r, d, color, ore: !!ore, breakAt: Infinity, crack: null });
}
// glowing vault layer far behind the wall (revealed at the end)
const backLayer = [];
for (let x = -6; x <= 6; x++) for (let y = 0; y < 8; y++) {
  const gm = new THREE.MeshStandardMaterial({ color: 0xf2b632, emissive: 0xffa000, emissiveIntensity: 0.35 + rnd() * 0.4, metalness: 0.8, roughness: 0.3 });
  backLayer.push(mesh(rbox(1.9, 1.9, 1.9, 0.12), gm, x * 2, y * 2 + 1, -12, scene)); backLayer.at(-1).castShadow = false;
}
const backLight = new THREE.PointLight(0xffa030, 0, 30, 1.4); backLight.position.set(0, 6, -9); scene.add(backLight);

const get = (c, r, d = 0) => blocks.find(b => b.c === c && b.r === r && b.d === d);
const debris = new Debris(scene);
const schedule = (b, t, big = false) => { if (!b || b.breakAt < Infinity) return; b.breakAt = t; debris.burst(b.o.position, b.color, big ? 3 : 6, { t0: t, speed: big ? 14 : 4, up: big ? 9 : 5, size: big ? 0.8 : 0.4, life: big ? 2.2 : 1.3, emissive: b.ore ? b.color : undefined }); };

// stage timings
const S1 = 0.2, S2 = 3.0, S3 = 5.6, S4 = 8.2, SMASH = 9.0, END = 10.6;
// S1: one block (crack builds, breaks at 2.6)
const first = get(0, 1); schedule(first, 2.55);
// S2: 3x3 ring around it, one every ~0.27s
const s2 = [[-1, 1], [1, 1], [0, 2], [0, 0], [-1, 2], [1, 2], [-1, 0], [1, 0], [0, 3]];
s2.forEach(([c, r], i) => schedule(get(c, r), S2 + 0.35 + i * 0.25));
// S3: drones + fast pick clear most of the front layer and some of the back
const front = blocks.filter(b => b.d === 0 && b.breakAt === Infinity).sort((a, b) => Math.hypot(a.c, a.r - 2) - Math.hypot(b.c, b.r - 2));
front.slice(0, 26).forEach((b, i) => schedule(b, S3 + 0.25 + i * 0.085));
const backL = blocks.filter(b => b.d === 1 && Math.abs(b.c) <= 1 && b.r <= 3);
backL.forEach((b, i) => schedule(b, S3 + 1.5 + i * 0.09));
// S4: everything left explodes
blocks.filter(b => b.breakAt === Infinity).forEach(b => schedule(b, SMASH + rnd() * 0.12, true));

// miner
const miner = character({ torso: 0xe53935, legs: 0x2b3550, straps: 0x5a3a1c, hardhat: 0xffc107 }, scene);
miner.position.set(-2.2, 0, 2.6); miner.rotation.y = Math.PI - 0.45;
const picks = {};
for (const k of ['wood', 'iron', 'gold', 'vaultium']) {
  const p = pickaxe(k); p.position.set(0, -1.85, 0.1); p.rotation.set(Math.PI / 2, 0, 0); p.visible = false; miner.userData.arms[1].add(p); picks[k] = p;
}
const pickGlow = new THREE.PointLight(0xb04bff, 0, 12, 1.4); miner.add(pickGlow); pickGlow.position.set(0, 6, -1);

// drones
function drone() {
  const g = new THREE.Group(); scene.add(g);
  mesh(rbox(1.2, 0.5, 1.2, 0.15), mat(0x2b2f3a, { metalness: 0.6, roughness: 0.4 }), 0, 0, 0, g);
  mesh(rbox(0.5, 0.25, 0.1, 0.05), glow(0.5, 3, 4), 0, 0, -0.62, g);
  const rot = [];
  for (const [x, z] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) {
    mesh(rbox(0.12, 0.3, 0.12, 0.03), mat(0x2b2f3a), x, 0.25, z, g);
    const r = mesh(rbox(0.9, 0.04, 0.14, 0.02), mat(0xaab3c2, { metalness: 0.6 }), x, 0.42, z, g); rot.push(r);
  }
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 8), glow(0.6, 3.5, 5)); beam.visible = false; scene.add(beam);
  g.visible = false;
  return { g, rot, beam };
}
const drones = [drone(), drone()];

scene.add(new THREE.HemisphereLight(0xa8b4d8, 0x1a1410, 0.75));
const key = new THREE.DirectionalLight(0xffe2c0, 1.7);
key.position.set(9, 16, 14); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); scene.add(key);
const lamp = new THREE.PointLight(0xffd8a0, 18, 14, 1.6); lamp.position.set(2, 7, 4); scene.add(lamp);
fixEnv(scene);

const tierAt = t => t < S2 ? 'wood' : t < S3 ? 'iron' : t < S4 ? 'gold' : 'vaultium';
const periodAt = t => t < S2 ? 0.85 : t < S3 ? 0.42 : 0.22;
const minedAt = t => blocks.filter(b => b.breakAt <= t).length;
const tmp = new THREE.Vector3();

function update(t) {
  const tier = tierAt(t);
  for (const k in picks) picks[k].visible = k === tier;
  const arm = miner.userData.arms[1];
  if (t < S4) {
    const p = periodAt(t), ph = (t % p) / p;
    arm.rotation.x = ph < 0.6 ? lerp(-0.5, -2.9, easeOut(ph / 0.6)) : lerp(-2.9, -0.5, Math.sqrt((ph - 0.6) / 0.4));
    miner.userData.arms[0].rotation.x = -0.3;
  } else if (t < SMASH) {
    const k = seg(t, S4, SMASH - 0.12);
    arm.rotation.x = lerp(-0.5, -3.3, easeOut(k)); miner.userData.arms[0].rotation.x = lerp(-0.3, -3.1, easeOut(k));
    miner.position.y = Math.sin(k * Math.PI) * 0.9;
  } else {
    const k = seg(t, SMASH - 0.12, SMASH + 0.05);
    arm.rotation.x = lerp(-3.3, -0.6, k); miner.userData.arms[0].rotation.x = lerp(-3.1, -0.6, k); miner.position.y = 0;
  }
  pickGlow.intensity = t >= S4 ? (t < SMASH ? lerp(5, 70, seg(t, S4, SMASH)) : lerp(70, 10, seg(t, SMASH, SMASH + 1))) : 0;
  for (const m of backLayer) m.visible = t > SMASH - 0.05;
  backLight.intensity = t > SMASH ? lerp(0, 120, seg(t, SMASH, SMASH + 0.8)) : 0;

  // first block: crack (darken) before it breaks
  for (const b of blocks) {
    b.o.visible = t < b.breakAt;
    if (b === first && t < b.breakAt) { const k = seg(t, S1 + 0.4, b.breakAt); b.o.material.color.setHex(b.color).multiplyScalar(1 - 0.45 * k); b.o.scale.setScalar(1 - 0.06 * Math.sin(t * 40) * k); }
    if (t >= SMASH - 0.4 && t < b.breakAt) b.o.position.x = b.c * B + (rnd() - 0.5) * 0.08;
  }
  debris.update(t, 0);

  // drones in stage 3+
  drones.forEach((d, i) => {
    const on = t >= S3 - 0.2 && t < S4 + 0.3;
    d.g.visible = on;
    const s = i ? 1 : -1;
    const k = easeOut(seg(t, S3 - 0.2, S3 + 0.4));
    d.g.position.set(s * lerp(9, 3.4, k), 6.5 + Math.sin(t * 3 + i) * 0.3, 1.6);
    d.rot.forEach(r => (r.rotation.y = t * 40));
    const targets = blocks.filter(b => b.breakAt > t && b.breakAt < t + 0.6 && b.d === 0);
    const tgt = targets[i % Math.max(1, targets.length)];
    d.beam.visible = on && t > S3 + 0.2 && !!tgt && Math.sin(t * 60 + i) > -0.3;
    if (d.beam.visible) {
      const a = d.g.position, bpos = tgt.o.position; tmp.subVectors(bpos, a);
      d.beam.position.copy(a).addScaledVector(tmp, 0.5); d.beam.scale.set(1, tmp.length(), 1);
      d.beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tmp.clone().normalize());
    }
  });

  // camera: over-the-shoulder, pushes in each stage, shake on smash
  const push = t < S2 ? seg(t, 0, S2) : t < S3 ? seg(t, S2, S3) : t < S4 ? seg(t, S3, S4) : seg(t, S4, SMASH);
  const e2 = easeOut(seg(t, SMASH, SMASH + 1.5));
  const base = t < SMASH ? [lerp(5.5, 4.6, push), lerp(8.6, 7.8, push), lerp(19, 16.5, push)] : [lerp(4.6, 6, e2), lerp(7.8, 8.4, e2), lerp(16.5, 21, e2)];
  const sh = (t > SMASH && t < SMASH + 0.6 ? (1 - seg(t, SMASH, SMASH + 0.6)) * 0.9 : 0) + (t > S4 && t < SMASH ? 0.08 * seg(t, S4, SMASH) : 0);
  cam.position.set(base[0] + (rnd() - 0.5) * sh, base[1] + (rnd() - 0.5) * sh, base[2]);
  cam.lookAt(-0.3, 4.6, -2);
}

const LABEL = { wood: ['Lv 1', 'WOODEN PICKAXE', '#d9a066'], iron: ['Lv 10', 'IRON PICKAXE', '#cfd8e3'], gold: ['Lv 25', 'GOLD PICKAXE + DRONES', '#ffd23f'], vaultium: ['Lv MAX', 'VAULTIUM PICKAXE', '#d08bff'] };
const STAGES = [S1, S2, S3, S4];
function overlay(ctx, t) {
  vignette(ctx, 0.5);
  flash(ctx, t >= SMASH ? 0.9 * (1 - seg(t, SMASH, SMASH + 0.4)) : 0, '230,190,255');
  if (t < END) {
    const tier = tierAt(t), [lv, name, col] = LABEL[tier];
    const st = STAGES[['wood', 'iron', 'gold', 'vaultium'].indexOf(tier)];
    caption(ctx, lv, 170, { size: 150, color: col, pop: popIn(t, st), sw: 20 });
    caption(ctx, name, 285, { size: 54, pop: popIn(t, st + 0.08), sw: 10 });
    hudText(ctx, `blocks: ${minedAt(t)}`, OW - 60, 400, { size: 46, align: 'right', color: '#ffd23f' });
    caption(ctx, 'Lv 1 pickaxe\nvs Lv MAX', 900, { size: 118, pop: popIn(t, 0.05), alpha: show(t, 0, 1.9), sw: 18 });
    caption(ctx, '...1 block', 900, { size: 96, color: '#ffffff', pop: popIn(t, 2.6), alpha: show(t, 2.6, S2 + 0.1), sw: 14 });
    caption(ctx, 'ok better', 900, { size: 96, pop: popIn(t, S2 + 1.6), alpha: show(t, S2 + 1.6, S3), sw: 14 });
    caption(ctx, 'add DRONES', 900, { size: 104, color: '#5fe3ff', pop: popIn(t, S3 + 0.1), alpha: show(t, S3 + 0.1, S3 + 1.9), sw: 16 });
    caption(ctx, 'ONE HIT.', 900, { size: 150, color: '#f0d0ff', fill2: '#b04bff', pop: popIn(t, SMASH + 0.1, 0.3), alpha: show(t, SMASH + 0.1, END), sw: 22, rot: -0.04 });
  }
  endCard(ctx, seg(t, END, END + 3), { img, title: 'DIG TO\nTHE VAULT', sub: 'FREE ON ROBLOX', line3: 'Code: DIG = free gold' });
}

harness({ world: W, update, overlay, duration: END + 3 });
