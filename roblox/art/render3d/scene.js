import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const P = new URLSearchParams(location.search);
const W = +P.get('w') || 1920, H = +P.get('h') || 1080, MODE = P.get('mode') || 'thumb';

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.getElementById('stage').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07060c);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.fog = new THREE.FogExp2(0x0a0812, 0.028);

// seeded rng so renders are repeatable
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0, ...o });
const rbox = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.2, h / 2.2, d / 2.2));
function mesh(geo, m, x = 0, y = 0, z = 0, parent = scene) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  parent.add(o);
  return o;
}

// ---------- dungeon: stone floor, block walls, arch with portal
const stoneCols = [0x3a3644, 0x423d4d, 0x34303d, 0x48434f, 0x3d3846];
for (let x = -14; x <= 14; x += 2) for (let z = -12; z <= 8; z += 2) {
  const c = new THREE.Color(stoneCols[Math.floor(rnd() * 5)]).multiplyScalar(0.8);
  mesh(rbox(1.94, 0.5, 1.94, 0.06), mat(c, { roughness: 0.9 }), x, -0.25 - rnd() * 0.06, z);
}
function wall(z, x0, x1, h) {
  for (let y = 0; y < h; y++) {
    const off = (y % 2) * 1.1;
    for (let x = x0 - off; x < x1; x += 2.2) {
      const c = new THREE.Color(stoneCols[Math.floor(rnd() * 5)]).multiplyScalar(0.75 + rnd() * 0.3);
      mesh(rbox(2.12, 1.06, 1.2, 0.07), mat(c, { roughness: 0.92 }), x, y * 1.1 + 0.55, z + rnd() * 0.12);
    }
  }
}
// back wall with arch opening between x=-4.2..0.2
wall(-9, -16, -4.4, 12);
wall(-9, 2.4, 18, 12);
for (let y = 7; y < 12; y++) {
  for (let x = -4.4; x < 2.4; x += 2.2) {
    const c = new THREE.Color(stoneCols[Math.floor(rnd() * 5)]).multiplyScalar(0.8);
    mesh(rbox(2.12, 1.06, 1.2, 0.07), mat(c), x + 1.1, y * 1.1 + 0.55, -9);
  }
}
// side pillars
for (const x of [-15, 11]) for (let y = 0; y < 10; y++) mesh(rbox(1.6, 1.06, 1.6, 0.1), mat(0x2c2833), x, y * 1.1 + 0.55, -4);

// arch frame (dressed stone blocks around portal)
const archM = mat(0x5a5466, { roughness: 0.8 });
const ax = -1, ay = 0, aw = 3.4, ah = 5.2;
for (let y = 0; y < ah; y += 1.1) {
  mesh(rbox(1.0, 1.04, 1.4, 0.1), archM, ax - aw / 2 - 0.5, y + 0.55, -8.7);
  mesh(rbox(1.0, 1.04, 1.4, 0.1), archM, ax + aw / 2 + 0.5, y + 0.55, -8.7);
}
for (let i = 0; i <= 8; i++) {
  const a = Math.PI * (i / 8);
  const r = aw / 2 + 0.5;
  const b = mesh(rbox(1.0, 0.95, 1.4, 0.1), archM, ax + Math.cos(a) * r, ah + Math.sin(a) * r * 0.9 + 0.2, -8.7);
  b.rotation.z = a - Math.PI / 2;
}
// portal surface: swirling shader
const portalMat = new THREE.ShaderMaterial({
  uniforms: { t: { value: 2.0 } },
  transparent: true,
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `varying vec2 vUv; uniform float t;
    void main(){ vec2 p=(vUv-.5)*vec2(1.,1.3); float r=length(p); float a=atan(p.y,p.x);
      float s=sin(a*5.+r*18.-t*2.)*.5+.5; float g=smoothstep(.62,.0,r);
      vec3 c=mix(vec3(.05,.35,1.),vec3(.55,.95,1.),s*g); c+=vec3(.8,1.,1.)*pow(g,3.)*1.4;
      gl_FragColor=vec4(c*1.15, smoothstep(.66,.5,r)); }`,
});
const portal = new THREE.Mesh(new THREE.CircleGeometry(1, 64), portalMat);
portal.scale.set(aw / 2 + 0.05, ah / 2 + 1.4, 1);
portal.position.set(ax, ah / 2 + 0.9, -8.6);
scene.add(portal);
const pl = new THREE.PointLight(0x4fb8ff, 70, 22, 1.6);
pl.position.set(ax, 3, -7.2);
pl.castShadow = true;
scene.add(pl);

// torches
function torch(x, y, z) {
  mesh(rbox(0.22, 1.1, 0.22, 0.05), mat(0x3b2414), x, y, z);
  mesh(rbox(0.4, 0.2, 0.4, 0.05), mat(0x6b6b74, { metalness: 0.7, roughness: 0.4 }), x, y + 0.55, z);
  const fl = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1.6, 0.35) }));
  fl.position.set(x, y + 0.98, z);
  scene.add(fl);
  const core = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.4, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4.5, 1.6) }));
  core.position.set(x, y + 0.86, z);
  scene.add(core);
  const l = new THREE.PointLight(0xff8a2a, 38, 14, 1.7);
  l.position.set(x, y + 1.2, z + 0.6);
  l.castShadow = true;
  l.shadow.mapSize.set(1024, 1024);
  scene.add(l);
}
torch(-6.4, 3.2, -8.1);
torch(4.4, 3.2, -8.1);
torch(10.2, 3.4, -3.1);

// ---------- characters (Roblox style blocky)
function character(o) {
  const g = new THREE.Group();
  const skin = mat(o.skin ?? 0xf2c69c, { roughness: 0.6 });
  const legs = [-0.5, 0.5].map((dx, i) => {
    const lg = new THREE.Group(); lg.position.set(dx, 2, 0); g.add(lg);
    mesh(rbox(0.98, 2, 1, 0.1), mat(o.legs), 0, -1, 0, lg);
    mesh(rbox(1.02, 0.45, 1.12, 0.08), mat(o.boots ?? 0x3a2418), 0, -1.8, 0.04, lg);
    lg.rotation.x = o.legRot?.[i] ?? 0;
    return lg;
  });
  const torso = mesh(rbox(2, 2, 1, 0.12), mat(o.torso, o.torsoOpt), 0, 3, 0, g);
  if (o.belt) mesh(rbox(2.06, 0.3, 1.06, 0.06), mat(o.belt), 0, 2.2, 0, g);
  if (o.trim) mesh(rbox(0.36, 1.9, 1.04, 0.05), mat(o.trim), 0, 3, 0.01, g);
  const arms = [-1.5, 1.5].map((dx, i) => {
    const ag = new THREE.Group(); ag.position.set(dx, 3.8, 0); g.add(ag);
    mesh(rbox(0.98, 2, 1, 0.1), mat(o.arms ?? o.torso, o.torsoOpt), 0, -0.85, 0, ag);
    mesh(rbox(0.9, 0.5, 0.9, 0.12), skin, 0, -1.8, 0, ag);
    if (o.pauldron) mesh(rbox(1.2, 0.5, 1.2, 0.12), mat(o.pauldron, { metalness: 0.6, roughness: 0.35 }), 0, 0.05, 0, ag);
    const r = o.armRot?.[i] ?? [0, 0, 0];
    ag.rotation.set(r[0], r[1], r[2]);
    return ag;
  });
  const head = new THREE.Group(); head.position.set(0, 4.65, 0); g.add(head);
  mesh(rbox(1.25, 1.25, 1.25, 0.28), skin, 0, 0, 0, head);
  if (o.face !== false) {
    const fm = new THREE.MeshBasicMaterial({ color: o.eyeColor ?? 0x111111 });
    for (const dx of [-0.24, 0.24]) mesh(new THREE.BoxGeometry(0.14, o.eyeH ?? 0.24, 0.04), fm, dx, 0.1, 0.63, head);
    if (o.mouth !== false) mesh(new THREE.BoxGeometry(0.5, 0.07, 0.04), new THREE.MeshBasicMaterial({ color: 0x2a1410 }), 0, -0.25, 0.63, head);
  }
  if (o.helmet) {
    const hm = mat(o.helmet, { metalness: 0.75, roughness: 0.32 });
    mesh(rbox(1.42, 0.62, 1.42, 0.12), hm, 0, 0.42, 0, head);
    mesh(rbox(1.42, 1.0, 0.36, 0.08), hm, 0, 0.05, -0.55, head);
    for (const dx of [-0.62, 0.62]) mesh(rbox(0.2, 1.0, 1.42, 0.06), hm, dx, 0.02, 0, head);
    mesh(rbox(0.16, 0.9, 0.24, 0.05), mat(0xc81e2c), 0, 0.85, 0, head);
    mesh(rbox(0.14, 0.75, 0.2, 0.05), mat(0xc81e2c), 0, 0.95, -0.35, head);
  }
  if (o.hat) {
    const hm = mat(o.hat, { roughness: 0.85 });
    mesh(rbox(2.4, 0.14, 2.2, 0.06), hm, 0, 0.62, 0, head);
    mesh(rbox(1.3, 0.75, 1.3, 0.1), hm, 0, 1.0, 0, head);
    mesh(rbox(1.34, 0.16, 1.34, 0.04), mat(0x7a1010), 0, 0.74, 0, head);
  }
  if (o.bandana) mesh(rbox(1.3, 0.52, 1.3, 0.08), mat(o.bandana), 0, -0.36, 0.02, head);
  if (o.cape) {
    const c = mesh(rbox(2.0, 3.6, 0.12, 0.05), mat(o.cape, { roughness: 0.95 }), 0, 2.3, -0.62, g);
    c.rotation.x = 0.12;
  }
  g.userData = { arms, legs, head, torso };
  return g;
}

function sword(len = 4.2, glow = true) {
  const s = new THREE.Group();
  const steel = mat(0xd9e2ee, { metalness: 0.95, roughness: 0.18 });
  mesh(rbox(0.36, len, 0.1, 0.04), steel, 0, len / 2 + 0.7, 0, s);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.255, 0.5, 4), steel);
  tip.rotation.y = Math.PI / 4; tip.scale.z = 0.3; tip.position.y = len + 0.95; s.add(tip);
  if (glow) {
    const e = new THREE.Mesh(new THREE.BoxGeometry(0.07, len - 0.2, 0.12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.6, 4.5) }));
    e.position.y = len / 2 + 0.7; s.add(e);
  }
  mesh(rbox(1.3, 0.22, 0.3, 0.06), mat(0xd9a63a, { metalness: 0.9, roughness: 0.3 }), 0, 0.62, 0, s);
  mesh(rbox(0.2, 0.75, 0.2, 0.05), mat(0x4a2a16), 0, 0.15, 0, s);
  mesh(rbox(0.3, 0.3, 0.3, 0.1), mat(0xd9a63a, { metalness: 0.9, roughness: 0.3 }), 0, -0.27, 0, s);
  return s;
}

// hero knight
const hero = character({
  torso: 0xaab3c2, torsoOpt: { metalness: 0.7, roughness: 0.32 }, arms: 0x8f98a8, legs: 0x2b3550, boots: 0x3b2416,
  helmet: 0xb9c2d0, pauldron: 0xc9d2de, belt: 0x5a3a1c, trim: 0x2848a8, cape: 0x1d3a8c,
  armRot: [[-0.6, 0.3, 0.2], [-2.15, 0.1, -0.15]], legRot: [0.35, -0.3],
});
const hs = sword();
hs.position.set(0, -1.9, 0.1);
hs.rotation.set(Math.PI / 2 - 0.2, 0, 0);
hero.userData.arms[1].add(hs);
// shield on left arm
const shield = new THREE.Group();
mesh(rbox(1.5, 1.9, 0.22, 0.12), mat(0x1d3a8c, { roughness: 0.6 }), 0, 0, 0, shield);
mesh(rbox(1.66, 2.06, 0.16, 0.14), mat(0xd9a63a, { metalness: 0.85, roughness: 0.3 }), 0, 0, -0.06, shield);
{ const b = mesh(rbox(0.6, 0.6, 0.16, 0.06), mat(0xd9a63a, { metalness: 0.85, roughness: 0.3 }), 0, 0.05, 0.16, shield); b.rotation.z = Math.PI / 4; }
mesh(rbox(1.5, 0.14, 0.06, 0.03), mat(0xd9a63a, { metalness: 0.85, roughness: 0.3 }), 0, -0.6, 0.13, shield);
shield.position.set(-0.6, -1.0, 0.45);
shield.rotation.y = -0.5;
hero.userData.arms[0].add(shield);
hero.userData.head.rotation.y = 0.35;
scene.add(hero);

// skeleton
const bone = 0xe9e3cf;
const skel = character({
  skin: bone, torso: 0x1a1720, arms: bone, legs: bone, boots: 0xcfc8b0, face: true, eyeColor: 0xff2a1a, eyeH: 0.2, mouth: false,
  armRot: [[-1.5, 0.3, 0.1], [-2.3, -0.2, 0.4]], legRot: [-0.4, 0.3],
});
// ribs
for (let i = 0; i < 4; i++) mesh(rbox(1.7, 0.18, 1.04, 0.05), mat(bone), 0, 3.6 - i * 0.42, 0.02, skel);
mesh(rbox(0.3, 1.9, 1.06, 0.05), mat(bone), 0, 3, 0.01, skel);
// glowing eye cores
for (const dx of [-0.24, 0.24]) {
  const e = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 0.4, 0.2) }));
  e.position.set(dx, 0.1, 0.64); skel.userData.head.add(e);
}
mesh(new THREE.BoxGeometry(0.7, 0.12, 0.04), new THREE.MeshBasicMaterial({ color: 0x1a1410 }), 0, -0.3, 0.63, skel.userData.head);
const axe = new THREE.Group();
mesh(rbox(0.2, 3.2, 0.2, 0.05), mat(0x4a2a16), 0, 1.0, 0, axe);
mesh(rbox(1.2, 1.1, 0.14, 0.06), mat(0x6c6f78, { metalness: 0.85, roughness: 0.4 }), 0.55, 2.3, 0, axe);
axe.position.set(0, -1.9, 0.1); axe.rotation.x = Math.PI / 2 - 0.3;
skel.userData.arms[1].add(axe);
const sl = new THREE.PointLight(0xff3020, 3, 3);
sl.position.set(0, 0.2, 1.2); skel.userData.head.add(sl);
scene.add(skel);

// hunter (gunslinger) lurking in the dark
const hunter = character({
  skin: 0x8a8a8a, torso: 0x3a2618, arms: 0x2e1e12, legs: 0x1c1a20, boots: 0x22140c, hat: 0x3b2616, bandana: 0x6a0c10, belt: 0x22140c,
  eyeColor: 0xff2010, eyeH: 0.16, mouth: false, cape: 0x1a120c,
  armRot: [[-1.45, -0.35, 0], [0, 0, 0.1]],
});
for (const dx of [-0.24, 0.24]) {
  const e = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 0.3, 0.2) }));
  e.position.set(dx, 0.1, 0.64); hunter.userData.head.add(e);
}
const gun = new THREE.Group();
mesh(rbox(0.22, 1.3, 0.26, 0.05), mat(0x55575f, { metalness: 0.9, roughness: 0.3 }), 0, -0.6, 0, gun);
mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.4, 6), mat(0x55575f, { metalness: 0.9, roughness: 0.3 }), 0, 0.0, 0, gun);
mesh(rbox(0.3, 0.45, 0.42, 0.08), mat(0x3a2414), 0, 0.15, -0.1, gun);
gun.position.set(0, -1.95, 0.15); gun.rotation.x = -Math.PI / 2;
hunter.userData.arms[0].add(gun);
scene.add(hunter);

// treasure chest + coins
const chest = new THREE.Group();
const wood = mat(0x7a4a22, { roughness: 0.8 }), gold = mat(0xf2b632, { metalness: 0.95, roughness: 0.25, emissive: 0x3a2400 });
mesh(rbox(2.4, 1.3, 1.5, 0.08), wood, 0, 0.65, 0, chest);
for (const dx of [-1.0, 1.0]) mesh(rbox(0.22, 1.36, 1.56, 0.04), gold, dx, 0.65, 0, chest);
const lid = new THREE.Group(); lid.position.set(0, 1.3, -0.75); chest.add(lid);
mesh(rbox(2.4, 0.5, 1.5, 0.1), wood, 0, 0.25, 0.75, lid);
for (const dx of [-1.0, 1.0]) mesh(rbox(0.22, 0.56, 1.56, 0.04), gold, dx, 0.25, 0.75, lid);
lid.rotation.x = -1.15;
for (let i = 0; i < 26; i++) {
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 18), gold);
  c.position.set((rnd() - 0.5) * 1.9, 1.15 + rnd() * 0.3, (rnd() - 0.5) * 1.1);
  c.rotation.set(rnd() * 0.8, 0, rnd() * 0.8); c.castShadow = true; chest.add(c);
}
const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.32), new THREE.MeshStandardMaterial({ color: 0xb04bff, emissive: 0x7a20ff, emissiveIntensity: 2.2, metalness: 0.3, roughness: 0.1 }));
gem.position.set(0.3, 1.65, 0); chest.add(gem);
const cl = new THREE.PointLight(0xffb040, 14, 6, 1.6); cl.position.set(0, 2.4, 0.8); chest.add(cl);
scene.add(chest);
for (let i = 0; i < 40; i++) {
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 18), gold);
  const a = rnd() * 6.28, r = 1.2 + rnd() * 2.6;
  c.position.set(Math.cos(a) * r, 0.04, Math.sin(a) * r * 0.6);
  c.rotation.set(rnd() * 0.3, 0, rnd() * 0.3); c.receiveShadow = true;
  chest.add(c);
}

// bones / rubble on floor
for (let i = 0; i < 16; i++) {
  const b = mesh(rbox(0.9, 0.16, 0.16, 0.06), mat(0xcfc8b0), (rnd() - 0.5) * 20, 0.08, -2 + (rnd() - 0.5) * 12);
  b.rotation.y = rnd() * 3;
}
for (let i = 0; i < 12; i++) {
  const s = 0.4 + rnd() * 0.7;
  const rx = (rnd() - 0.5) * 22, rz = -6 + rnd() * 10; if (rx < -3 && rz > -1) continue;
  const b = mesh(rbox(s, s * 0.7, s, 0.08), mat(0x3a3644), rx, s * 0.3, rz);
  b.rotation.y = rnd() * 3;
}

// floating dust / embers
const pg = new THREE.BufferGeometry(), pts = [];
for (let i = 0; i < 260; i++) pts.push((rnd() - 0.5) * 22, rnd() * 9, -8 + rnd() * 12);
pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: new THREE.Color(2.2, 1.4, 0.7), size: 0.06, transparent: true, opacity: 0.8 })));

// lights: cool moon fill + warm key + rim
scene.add(new THREE.HemisphereLight(0x5a6aa0, 0x120c08, 0.55));
const key = new THREE.DirectionalLight(0xffd2a0, 1.4);
key.position.set(8, 14, 10); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 });
scene.add(key);
const rim = new THREE.DirectionalLight(0x6ab8ff, 1.2);
rim.position.set(-2, 6, -12); scene.add(rim);
const redRim = new THREE.PointLight(0xff2a2a, 14, 9, 1.6);
scene.add(redRim);

// ---------- poses per mode
const cam = new THREE.PerspectiveCamera(MODE === 'icon' ? 34 : 38, W / H, 0.1, 100);
if (MODE === 'icon') {
  hero.position.set(-1.0, 0, -1.2); hero.rotation.y = 0.55;
  skel.position.set(3.4, 0, -5.2); skel.rotation.y = -0.6;
  hunter.position.set(-6, 0, -6.5); hunter.rotation.y = 0.6; hunter.visible = false;
  chest.position.set(-3.6, 0, 1.2); chest.rotation.y = 0.5;
  redRim.position.set(4.5, 4, -2);
  cam.position.set(0.8, 4.4, 13.5); cam.lookAt(0.6, 3.9, -2);
} else {
  hero.position.set(-3.0, 0, -1.0); hero.rotation.y = 0.35;
  skel.position.set(2.2, 0, -2.6); skel.rotation.y = -0.75;
  hunter.position.set(6.4, 0, -6.2); hunter.rotation.y = -0.55;
  chest.position.set(-7.0, 0, 1.4); chest.rotation.y = 0.45;
  redRim.position.set(7.5, 5, -8.2);
  cam.position.set(0.3, 5.4, 18.5); cam.lookAt(0.3, 5.6, -3); if (H > W) { cam.fov = 52; cam.position.set(-0.3, 4.6, 19); cam.lookAt(-0.3, 4.4, -3); cam.updateProjectionMatrix(); }
}

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, cam));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.6, 0.5, 0.9));
composer.addPass(new OutputPass());
scene.traverse(o => { if (o.material && o.material.isMeshStandardMaterial) o.material.envMapIntensity = o.material.metalness > 0.5 ? 0.9 : 0.25; });
composer.render();
window.DONE = true;
