// Reel: Dig to the Vault — "the whole server vs 1 vault"
import { THREE, makeWorld, fixEnv, mat, glow, rbox, mesh, rnd, setSeed, clamp, lerp, ease, easeOut, seg, character, pickaxe, Debris,
  caption, popIn, show, bar, hudText, endCard, vignette, flash, loadImg, harness, OW, OH } from './lib.js';

setSeed(21);
const W = makeWorld({ bg: 0x0b0710, fog: 0.022, fogColor: 0x120a18, exposure: 1.05, bloom: [0.45, 0.5, 0.92] });
const { scene, cam } = W;
const img = await loadImg('dig.jpg');

// floor of vault-layer rock with glowing gold veins
const rockCols = [0x2a2238, 0x332a44, 0x241d30, 0x3a3050];
for (let x = -30; x <= 30; x += 2) for (let z = -30; z <= 30; z += 2) {
  const r = Math.hypot(x, z); if (r > 31) continue;
  const vein = rnd() < 0.07;
  const m = vein ? new THREE.MeshStandardMaterial({ color: 0xf2b632, emissive: 0xffa000, emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.3 })
    : mat(rockCols[Math.floor(rnd() * 4)], { roughness: 0.92 });
  mesh(rbox(1.96, 1, 1.96, 0.08), m, x, -0.5 - rnd() * 0.1, z, scene);
}
// cavern walls: ring of stacked blocks
for (let a = 0; a < Math.PI * 2; a += 0.12) for (let y = 0; y < 9; y++) {
  const r = 30 + rnd() * 2;
  const ore = rnd();
  const m = ore < 0.06 ? new THREE.MeshStandardMaterial({ color: 0xb04bff, emissive: 0x7a20ff, emissiveIntensity: 1.4 })
    : ore < 0.12 ? new THREE.MeshStandardMaterial({ color: 0xf2b632, emissive: 0xff9000, emissiveIntensity: 0.8 })
    : mat(rockCols[Math.floor(rnd() * 4)], { roughness: 0.95 });
  const b = mesh(rbox(2.9, 2.2, 2.6, 0.12), m, Math.cos(a) * r, y * 2.2 + 1.1, Math.sin(a) * r, scene);
  b.rotation.y = -a; b.castShadow = false;
}

// the vault
const vault = new THREE.Group(); scene.add(vault);
const goldM = new THREE.MeshStandardMaterial({ color: 0xf2b632, metalness: 0.95, roughness: 0.22, emissive: 0x3a2400 });
const darkGold = new THREE.MeshStandardMaterial({ color: 0xa8741a, metalness: 0.9, roughness: 0.35 });
mesh(rbox(8, 8, 8, 0.5), goldM, 0, 4, 0, vault);
for (const y of [0.5, 7.5]) mesh(rbox(8.4, 0.7, 8.4, 0.2), darkGold, 0, y, 0, vault);
for (const x of [-3.9, 3.9]) for (const z of [-3.9, 3.9]) mesh(rbox(0.8, 8.2, 0.8, 0.2), darkGold, x, 4, z, vault);
// door wheel on all four sides
for (let s = 0; s < 4; s++) {
  const side = new THREE.Group(); side.rotation.y = s * Math.PI / 2; vault.add(side);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.3, 12, 40), darkGold); ring.position.set(0, 4, 4.05); ring.castShadow = true; side.add(ring);
  const wheel = new THREE.Group(); wheel.position.set(0, 4, 4.35); side.add(wheel);
  for (let i = 0; i < 3; i++) { const sp = mesh(rbox(3.2, 0.28, 0.28, 0.1), darkGold, 0, 0, 0, wheel); sp.rotation.z = i * Math.PI / 3; }
  mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 24).rotateX(Math.PI / 2), goldM, 0, 0, 0.1, wheel);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; mesh(new THREE.SphereGeometry(0.16, 10, 8), darkGold, Math.cos(a) * 3.3, 4 + Math.sin(a) * 3.3, 4.02, side); }
  side.userData.wheel = wheel;
}
// cracks that appear as HP drops
const cracks = [];
for (let i = 0; i < 26; i++) {
  const s = Math.floor(rnd() * 4), side = new THREE.Group(); side.rotation.y = s * Math.PI / 2; vault.add(side);
  const len = 1 + rnd() * 2.4;
  const c = mesh(new THREE.BoxGeometry(len, 0.12, 0.05), glow(6, 4, 1.2), (rnd() - 0.5) * 6, 1 + rnd() * 6, 4.04, side);
  c.rotation.z = (rnd() - 0.5) * 2.4; c.castShadow = false; c.visible = false;
  cracks.push({ c, at: i / 26 });
}
const vaultLight = new THREE.PointLight(0xffb030, 25, 30, 1.6); vaultLight.position.set(0, 9, 0); scene.add(vaultLight);

// miners around the vault
const shirts = [0xe53935, 0x1e88e5, 0x43a047, 0x8e24aa, 0xfb8c00, 0x00acc1, 0xfdd835];
const hats = [0xffc107, 0xff7043, 0xffc107, 0x90caf9, 0xffc107, 0xe0e0e0, 0xff7043];
const tiers = ['vaultium', 'gold', 'iron', 'gold', 'vaultium', 'iron', 'gold'];
const miners = [];
const debris = new Debris(scene);
for (let i = 0; i < 7; i++) {
  const a = i / 7 * Math.PI * 2 + 0.3, r = 7.2;
  const m = character({ torso: shirts[i], legs: 0x2b3550, straps: 0x5a3a1c, hardhat: hats[i], skin: [0xf2c69c, 0xc68e5e, 0x8d5a3a, 0xf2c69c, 0xe0ac7e, 0xa86b45, 0xf2c69c][i] }, scene);
  m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
  m.rotation.y = Math.atan2(-m.position.x, -m.position.z);
  const p = pickaxe(tiers[i]); p.position.set(0, -1.85, 0.1); p.rotation.set(Math.PI / 2, 0, 0); m.userData.arms[1].add(p);
  const period = 0.5 + rnd() * 0.15, off = rnd();
  miners.push({ m, period, off });
  // impact sparks at each hit
  const hitP = new THREE.Vector3(Math.cos(a) * 4.2, 3.2 + rnd(), Math.sin(a) * 4.2);
  for (let t = 1.0 + off * period; t < 8.1; t += period) debris.burst(hitP, rnd() < 0.5 ? 0xf2b632 : 0xffe08a, 4, { t0: t + period * 0.55, speed: 3, up: 4, size: 0.22, life: 0.9, emissive: 0xff9a00 });
}
// big explosion
const EXP = 8.2;
debris.burst(new THREE.Vector3(0, 4, 0), 0xf2b632, 90, { t0: EXP, speed: 14, up: 16, size: 0.9, life: 3, emissive: 0x4a2c00 });
debris.burst(new THREE.Vector3(0, 4, 0), 0xffd24a, 120, { t0: EXP + 0.05, speed: 10, up: 20, size: 0.35, life: 3.2, emissive: 0xff9a00 });
debris.burst(new THREE.Vector3(0, 4, 0), 0xb04bff, 30, { t0: EXP + 0.05, speed: 12, up: 14, size: 0.4, life: 3, emissive: 0x7a20ff });

scene.add(new THREE.HemisphereLight(0x8a6ac8, 0x1a1008, 0.7));
const key = new THREE.DirectionalLight(0xffe0b0, 1.6);
key.position.set(10, 20, 12); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); scene.add(key);
fixEnv(scene);

const hpAt = t => { const k = seg(t, 1.0, EXP); return t >= EXP ? 0 : 1 - (k * 0.55 + Math.pow(k, 3) * 0.45); };

function update(t) {
  // swings
  for (const { m, period, off } of miners) {
    const active = t > 0.8 && t < EXP + 0.1;
    const ph = ((t + off * period) / period) % 1;
    const arm = m.userData.arms[1];
    if (active) arm.rotation.x = ph < 0.55 ? lerp(-0.4, -2.9, easeOut(ph / 0.55)) : lerp(-2.9, -0.4, Math.pow((ph - 0.55) / 0.45, 0.5));
    else if (t >= EXP + 0.1) { arm.rotation.x = -2.8; m.userData.arms[0].rotation.x = -2.8; m.position.y = Math.abs(Math.sin((t - EXP) * 7)) * 0.8 * clamp(t - EXP - 0.3); }
    else arm.rotation.x = -0.4;
  }
  const hp = hpAt(t);
  for (const c of cracks) c.c.visible = 1 - hp > c.at * 0.95;
  const shake = t > EXP - 0.6 && t < EXP ? (rnd() - 0.5) * 0.25 : 0;
  vault.visible = t < EXP;
  vault.position.x = shake;
  vault.scale.setScalar(t < EXP ? 1 + 0.06 * Math.pow(seg(t, EXP - 0.6, EXP), 2) : 1);
  vaultLight.intensity = t < EXP ? 25 + (1 - hp) * 35 : lerp(260, 40, seg(t, EXP, EXP + 1.4));
  debris.update(t, 0);
  // camera
  const ang = lerp(0.2, 1.6, ease(seg(t, 0, 10.5))) + (t < 1.6 ? 0 : 0);
  const rad = t < 1.6 ? lerp(26, 20, easeOut(seg(t, 0, 1.6))) : t < EXP ? lerp(20, 16.5, seg(t, 1.6, EXP)) : lerp(16.5, 24, easeOut(seg(t, EXP, EXP + 2)));
  const hgt = t < 1.6 ? lerp(30, 13, easeOut(seg(t, 0, 1.6))) : t < EXP ? lerp(13, 10, seg(t, 1.6, EXP)) : lerp(10, 15, easeOut(seg(t, EXP, EXP + 2)));
  const sh = t > EXP && t < EXP + 0.7 ? (1 - seg(t, EXP, EXP + 0.7)) * 0.9 : (t > EXP - 0.6 && t < EXP ? 0.12 : 0);
  cam.position.set(Math.cos(ang) * rad + (rnd() - 0.5) * sh, hgt + (rnd() - 0.5) * sh, Math.sin(ang) * rad);
  cam.lookAt(0, t < EXP ? 3.2 : lerp(3.2, 5, seg(t, EXP, EXP + 2)), 0);
}

function overlay(ctx, t) {
  vignette(ctx, 0.55);
  flash(ctx, t >= EXP ? 0.85 * (1 - seg(t, EXP, EXP + 0.45)) : 0, '255,236,180');
  const endK = seg(t, 10.5, 13.5);
  if (t < 10.5) {
    caption(ctx, '500m', 150, { size: 120, sw: 16 });
    caption(ctx, 'THE VAULT', 245, { size: 52, color: '#ffd23f', sw: 10 });
    if (t < EXP + 0.4) bar(ctx, 140, 320, OW - 280, 62, hpAt(t), { fg: '#ffb300', label: `VAULT HP  ${Math.ceil(hpAt(t) * 100)}%`, size: 38 });
    caption(ctx, 'THE WHOLE\nSERVER\nvs 1 VAULT', 820, { size: 118, color: '#ffffff', pop: popIn(t, 0.05), alpha: show(t, 0, 2.3), sw: 18 });
    caption(ctx, 'everyone hits\nat the same time', 760, { size: 84, pop: popIn(t, 2.8), alpha: show(t, 2.8, 4.9), sw: 14 });
    caption(ctx, 'ALMOST...', 760, { size: 120, color: '#ff5a3c', pop: popIn(t, 6.2), alpha: show(t, 6.2, EXP), sw: 18, rot: Math.sin(t * 30) * 0.02 });
    const gk = seg(t, EXP + 0.2, EXP + 1.6);
    caption(ctx, `+${Math.round(easeOut(gk) * 50000).toLocaleString('en-US')}\nGOLD`, 800, { size: 150, color: '#fff3a0', fill2: '#ffb300', pop: popIn(t, EXP + 0.15, 0.3), alpha: show(t, EXP + 0.15, 10.5), sw: 20 });
  }
  endCard(ctx, endK, { img, title: 'DIG TO\nTHE VAULT', sub: 'FREE ON ROBLOX', line3: 'Code: DIG = free gold' });
}

harness({ world: W, update, overlay, duration: 13.5 });
