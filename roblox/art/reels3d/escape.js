// Reel: Vaultbreakers — "grab the gold. get out alive."
import { THREE, makeWorld, fixEnv, mat, glow, rbox, mesh, rnd, setSeed, clamp, lerp, ease, easeOut, seg, character, walk, Debris,
  caption, popIn, show, bar, hudText, endCard, vignette, flash, loadImg, harness, OW, OH } from './lib.js';

setSeed(9);
const W = makeWorld({ bg: 0x06050a, fog: 0.024, fogColor: 0x08060c, exposure: 1.05, bloom: [0.45, 0.5, 0.9] });
const { scene, cam } = W;
const img = await loadImg('vb.png');

const Z0 = 14, Z1 = -40, PORTAL_Z = -34;
const stoneCols = [0x3a3644, 0x423d4d, 0x34303d, 0x48434f, 0x3d3846];
for (let x = -4; x <= 4; x += 2) for (let z = Z1; z <= Z0; z += 2)
  mesh(rbox(1.94, 0.5, 1.94, 0.06), mat(new THREE.Color(stoneCols[Math.floor(rnd() * 5)]).multiplyScalar(0.8), { roughness: 0.9 }), x, -0.25 - rnd() * 0.05, z, scene);
const brick = [0x5a3a30, 0x4e3229, 0x63423a, 0x553630];
for (const side of [-1, 1]) for (let y = 0; y < 7; y++) for (let z = Z1; z < Z0; z += 2.2) {
  const off = (y % 2) * 1.1;
  const b = mesh(rbox(1.2, 1.06, 2.12, 0.07), mat(new THREE.Color(brick[Math.floor(rnd() * 4)]).multiplyScalar(0.7 + rnd() * 0.35), { roughness: 0.92 }), side * 5.6, y * 1.1 + 0.55, z + off, scene);
  b.castShadow = false;
}
function torch(x, y, z) {
  mesh(rbox(0.22, 1.1, 0.22, 0.05), mat(0x3b2414), x, y, z, scene);
  const fl = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 10), glow(4, 1.6, 0.35)); fl.position.set(x, y + 0.9, z); scene.add(fl);
  const l = new THREE.PointLight(0xff8a2a, 22, 12, 1.7); l.position.set(x - Math.sign(x) * 0.8, y + 1.2, z); scene.add(l);
  return l;
}
const torches = [];
for (let z = 10; z > Z1; z -= 9) { torches.push(torch(-4.85, 3.2, z)); torches.push(torch(4.85, 3.2, z - 4.5)); }
// banners
for (let z = 6; z > Z1; z -= 13) for (const s of [-1, 1]) {
  const b = mesh(rbox(0.1, 3.2, 1.6, 0.03), mat(0x8c1a1a, { roughness: 0.95 }), s * 4.95, 5.0, z, scene);
  mesh(rbox(0.12, 0.6, 0.6, 0.03), mat(0xd9a63a, { metalness: 0.8, roughness: 0.3 }), s * 4.9, 5.4, z, scene);
}

// portal at the end
const archM = mat(0x5a5466, { roughness: 0.8 });
for (let y = 0; y < 5.2; y += 1.1) for (const s of [-1, 1]) mesh(rbox(1.0, 1.04, 1.4, 0.1), archM, s * 2.2, y + 0.55, PORTAL_Z, scene);
for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; const b = mesh(rbox(1.0, 0.95, 1.4, 0.1), archM, Math.cos(a) * 2.2, 5.4 + Math.sin(a) * 2, PORTAL_Z, scene); b.rotation.z = a - Math.PI / 2; }
const portalMat = new THREE.ShaderMaterial({
  uniforms: { t: { value: 0 } }, transparent: true,
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `varying vec2 vUv; uniform float t;
    void main(){ vec2 p=(vUv-.5)*vec2(1.,1.3); float r=length(p); float a=atan(p.y,p.x);
      float s=sin(a*5.+r*18.-t*3.)*.5+.5; float g=smoothstep(.62,.0,r);
      vec3 c=mix(vec3(.05,.35,1.),vec3(.55,.95,1.),s*g); c+=vec3(.8,1.,1.)*pow(g,3.)*1.4;
      gl_FragColor=vec4(c*1.15, smoothstep(.66,.5,r)); }`,
});
const portal = new THREE.Mesh(new THREE.CircleGeometry(1, 64), portalMat);
portal.scale.set(1.75, 3.6, 1); portal.position.set(0, 3.6, PORTAL_Z + 0.1); scene.add(portal);
const pl = new THREE.PointLight(0x4fb8ff, 60, 22, 1.5); pl.position.set(0, 3.5, PORTAL_Z + 2); scene.add(pl);

// hero knight
const hero = character({ torso: 0xaab3c2, torsoOpt: { metalness: 0.7, roughness: 0.32 }, arms: 0x8f98a8, legs: 0x2b3550, boots: 0x3b2416,
  helmet: 0xb9c2d0, pauldron: 0xc9d2de, belt: 0x5a3a1c, trim: 0x2848a8, cape: 0x1d3a8c }, scene);
const sword = new THREE.Group();
mesh(rbox(0.36, 3.6, 0.1, 0.04), mat(0xd9e2ee, { metalness: 0.95, roughness: 0.18 }), 0, 2.5, 0, sword);
mesh(new THREE.BoxGeometry(0.07, 3.4, 0.12), glow(0.6, 2.6, 4.5), 0, 2.5, 0, sword).castShadow = false;
mesh(rbox(1.3, 0.22, 0.3, 0.06), mat(0xd9a63a, { metalness: 0.9, roughness: 0.3 }), 0, 0.62, 0, sword);
mesh(rbox(0.2, 0.75, 0.2, 0.05), mat(0x4a2a16), 0, 0.15, 0, sword);
sword.position.set(0, -1.9, 0.1); sword.rotation.set(Math.PI / 2 - 0.2, 0, 0); hero.userData.arms[1].add(sword);
const bag = mesh(rbox(1.4, 1.5, 0.8, 0.3), mat(0x8a5a2a, { roughness: 0.9 }), 0, 3.2, -0.9, hero);
bag.scale.setScalar(0.01);
mesh(rbox(0.5, 0.25, 0.5, 0.1), mat(0xf2b632, { metalness: 0.9, roughness: 0.3 }), 0, 0.8, 0, bag);

// chest
const chest = new THREE.Group(); scene.add(chest); chest.position.set(0, 0, -3);
const wood = mat(0x7a4a22, { roughness: 0.8 }), gold = new THREE.MeshStandardMaterial({ color: 0xf2b632, metalness: 0.95, roughness: 0.25, emissive: 0x3a2400 });
mesh(rbox(2.4, 1.3, 1.5, 0.08), wood, 0, 0.65, 0, chest);
for (const dx of [-1, 1]) mesh(rbox(0.22, 1.36, 1.56, 0.04), gold, dx, 0.65, 0, chest);
const lid = new THREE.Group(); lid.position.set(0, 1.3, -0.75); chest.add(lid);
mesh(rbox(2.4, 0.5, 1.5, 0.1), wood, 0, 0.25, 0.75, lid);
for (const dx of [-1, 1]) mesh(rbox(0.22, 0.56, 1.56, 0.04), gold, dx, 0.25, 0.75, lid);
for (let i = 0; i < 20; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 16), gold); c.position.set((rnd() - 0.5) * 1.9, 1.2 + rnd() * 0.2, (rnd() - 0.5) * 1.1); chest.add(c); }
const chestLight = new THREE.PointLight(0xffb040, 0, 7, 1.6); chestLight.position.set(0, 2.4, 0.5); chest.add(chestLight);

// hunter
const hunter = character({ skin: 0x8a8a8a, torso: 0x3a2618, arms: 0x2e1e12, legs: 0x1c1a20, boots: 0x22140c, hat: 0x3b2616, bandana: 0x6a0c10, belt: 0x22140c,
  eyeColor: 0xff2010, eyeH: 0.16, mouth: false, cape: 0x1a120c }, scene);
for (const dx of [-0.24, 0.24]) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.05), glow(9, 0.3, 0.2)); e.position.set(dx, 0.1, 0.64); hunter.userData.head.add(e); }
const eyeL = new THREE.PointLight(0xff2010, 6, 6, 1.5); eyeL.position.set(0, 0.2, 1.2); hunter.userData.head.add(eyeL);
const gun = new THREE.Group();
mesh(rbox(0.22, 1.3, 0.26, 0.05), mat(0x55575f, { metalness: 0.9, roughness: 0.3 }), 0, -0.6, 0, gun);
mesh(rbox(0.3, 0.45, 0.42, 0.08), mat(0x3a2414), 0, 0.15, -0.1, gun);
const muzzle = mesh(new THREE.SphereGeometry(0.45, 10, 8), glow(8, 5, 1.5), 0, -1.5, 0, gun); muzzle.castShadow = false;
const muzzleL = new THREE.PointLight(0xffb040, 0, 10, 1.5); muzzleL.position.set(0, -1.6, 0); gun.add(muzzleL);
gun.position.set(0, -1.95, 0.15); gun.rotation.x = -Math.PI / 2; hunter.userData.arms[0].add(gun);
const SHOTS = [6.7, 7.6, 8.5, 9.3];

const debris = new Debris(scene);
debris.burst(new THREE.Vector3(0, 1.6, -3), 0xf2b632, 40, { t0: 1.0, speed: 3, up: 8, size: 0.28, life: 1.6, emissive: 0x6a4000 });
// collapsing ceiling rocks
const rocks = [];
const RUN0 = 5.8, ESC = 10.2;
for (let i = 0; i < 26; i++) {
  const t0 = 3.4 + rnd() * 6.2, x = (rnd() - 0.5) * 8, z = 6 - rnd() * 38, s = 0.7 + rnd() * 1.0;
  const r = mesh(rbox(s, s, s, 0.12), mat(stoneCols[Math.floor(rnd() * 5)]), x, 14, z, scene); r.visible = false;
  const fall = Math.sqrt(2 * 13 / 14);
  rocks.push({ r, t0, x, z, fall, spin: rnd() * 5 });
  debris.burst(new THREE.Vector3(x, 0.5, z), 0x48434f, 6, { t0: t0 + fall, speed: 4, up: 4, size: 0.4, life: 1.2 });
}
const redL = new THREE.PointLight(0xff2020, 0, 40, 1.2); scene.add(redL);

scene.add(new THREE.HemisphereLight(0x5a6aa0, 0x120c08, 0.5));
const key = new THREE.DirectionalLight(0xffd2a0, 0.9);
key.position.set(6, 18, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -10, right: 10, top: 30, bottom: -30, near: 1, far: 70 }); scene.add(key);
fixEnv(scene);

const heroZ = t => t < RUN0 ? 0 : t < ESC ? lerp(0, PORTAL_Z + 0.5, ease(seg(t, RUN0, ESC)) * 0.25 + seg(t, RUN0, ESC) * 0.75) : PORTAL_Z;
const hunterZ = t => t < 4.2 ? 15 : t < RUN0 ? lerp(15, 10, seg(t, 4.2, RUN0)) : lerp(10, PORTAL_Z + 6, Math.pow(seg(t, RUN0, ESC), 0.85));
const goldAt = t => Math.round(easeOut(seg(t, 1.2, 3.2)) * 482);
const timerAt = t => Math.max(0, Math.ceil(10 - seg(t, 3.4, ESC) * 10));
const tmp = new THREE.Vector3();

function update(t) {
  portalMat.uniforms.t.value = t;
  // hero
  const hz = heroZ(t);
  hero.visible = t < ESC + 0.15;
  hero.position.set(0.3, t > ESC - 0.4 && t < ESC + 0.2 ? Math.sin(seg(t, ESC - 0.4, ESC + 0.2) * Math.PI) * 1.6 : 0, hz + 3.2);
  hero.scale.setScalar(t > ESC ? 1 - seg(t, ESC, ESC + 0.15) : 1);
  if (t < 1.6) { hero.rotation.y = Math.PI; walk(hero, 0, 0); hero.userData.arms[0].rotation.x = lerp(0, -1.4, seg(t, 0.4, 0.9)); }
  else if (t < RUN0) { hero.rotation.y = lerp(Math.PI, 0.25, ease(seg(t, 4.3, 5.2))); walk(hero, 0, 0); hero.userData.arms[0].rotation.x = lerp(-1.4, 0, seg(t, 1.6, 2)); hero.userData.head.rotation.y = 0; }
  else { hero.rotation.y = Math.PI; walk(hero, (t - RUN0) * 16, 0.95); hero.userData.arms[1].rotation.x = -0.6 + Math.sin((t - RUN0) * 16) * 0.5; }
  bag.scale.setScalar(lerp(0.01, 1, easeOut(seg(t, 1.3, 2.6))));
  lid.rotation.x = -1.2 * easeOut(seg(t, 0.5, 1.0));
  chestLight.intensity = 9 * easeOut(seg(t, 0.5, 1.0));
  chest.visible = t < RUN0;
  // hunter
  const uz = hunterZ(t);
  hunter.position.set(t < RUN0 ? -0.6 : lerp(-0.6, -2.3, seg(t, RUN0, RUN0 + 0.6)), 0, uz); hunter.rotation.y = Math.PI;
  if (t > RUN0) walk(hunter, (t - RUN0) * 14, 0.8); else walk(hunter, t * 6, 0.35);
  hunter.userData.arms[0].rotation.x = -1.5;
  const shot = SHOTS.some(s => t >= s && t < s + 0.08);
  muzzle.visible = shot; muzzleL.intensity = shot ? 120 : 0;
  // rocks
  for (const k of rocks) { const d = t - k.t0; k.r.visible = d > 0 && d < k.fall; if (k.r.visible) { k.r.position.set(k.x, 14 - 7 * d * d, k.z); k.r.rotation.set(d * k.spin, d * 2, 0); } }
  debris.update(t, 0);
  const alarm = t > 3.4 && t < ESC ? 0.5 + 0.5 * Math.sin((t - 3.4) * 9) : 0;
  redL.intensity = alarm * 40; redL.position.set(0, 9, hz - 2);
  torches.forEach((l, i) => (l.intensity = 22 * (0.85 + 0.15 * Math.sin(t * 13 + i * 2))));

  // camera
  if (t < 4.2) {           // over chest, slow push
    const k = ease(seg(t, 0, 4.2));
    cam.position.set(lerp(3.4, 2.8, k), lerp(11.5, 10, k), lerp(12, 10.5, k)); cam.lookAt(0, 1.4, -1);
  } else if (t < RUN0) {   // whip to the hunter in the dark
    const k = ease(seg(t, 4.2, 4.7));
    cam.position.set(lerp(2.8, 3.0, k), lerp(10, 7.8, k), lerp(10.5, 0.5, k));
    tmp.set(lerp(0, -0.6, k), lerp(1.4, 3.2, k), lerp(-1, uz, k)); cam.lookAt(tmp);
  } else if (t < ESC - 0.9) { // front-facing chase: hero runs at camera, hunter behind
    const z = hz + 3.2 - 13;
    cam.position.set(3.2, 6.2, z); cam.lookAt(-0.6, 2.8, hz + 6.5);
  } else {                 // behind hero into the portal
    const k = ease(seg(t, ESC - 0.9, ESC - 0.6));
    cam.position.set(lerp(3.2, 1.5, k), lerp(6.2, 6.8, k), lerp(hz + 3.2 - 13, hz + 16, k) + (t > ESC ? -seg(t, ESC, ESC + 1.4) * 6 : 0));
    cam.lookAt(0, 3.6, PORTAL_Z);
  }
  if (alarm) cam.position.x += (rnd() - 0.5) * 0.06;
}

function overlay(ctx, t) {
  const alarm = t > 3.4 && t < ESC ? 0.5 + 0.5 * Math.sin((t - 3.4) * 9) : 0;
  vignette(ctx, 0.45 + alarm * 0.25, alarm ? '120,0,0' : '0,0,0');
  flash(ctx, t >= ESC ? 0.95 * (1 - seg(t, ESC, ESC + 0.5)) : 0, '200,235,255');
  const END = 11.6;
  if (t < END) {
    bar(ctx, 60, 70, 330, 34, t > 7.7 ? 0.55 : 0.9, { fg: '#e53935' });
    hudText(ctx, 'Fighter  Lv 12', 60, 150, { size: 40 });
    hudText(ctx, `${goldAt(t)} gold`, OW - 60, 88, { size: 46, align: 'right', color: '#ffd23f' });
    hudText(ctx, `bag ${Math.round(easeOut(seg(t, 1.2, 3.2)) * 5)}/12`, OW - 60, 150, { size: 40, align: 'right' });
    if (t > 3.4 && t < ESC) {
      ctx.save(); ctx.globalAlpha = clamp((t - 3.4) * 4);
      ctx.beginPath(); ctx.roundRect(OW / 2 - 330, 230, 660, 110, 30); ctx.fillStyle = `rgba(${150 + alarm * 80},20,20,0.85)`; ctx.fill(); ctx.restore();
      caption(ctx, `VAULT COLLAPSING  0:${String(timerAt(t)).padStart(2, '0')}`, 287, { size: 50, sw: 9, pop: popIn(t, 3.4), shadow: false });
    }
    caption(ctx, 'grab the gold.\nget out alive.', 820, { size: 110, pop: popIn(t, 0.05), alpha: show(t, 0, 2.2), sw: 18 });
    caption(ctx, "...he's here", 820, { size: 112, color: '#ff4a3a', pop: popIn(t, 4.75), alpha: show(t, 4.75, RUN0 + 0.1), sw: 18 });
    caption(ctx, 'RUN', 760, { size: 210, color: '#ffffff', fill2: '#ff7a5a', pop: popIn(t, RUN0 + 0.05, 0.2), alpha: show(t, RUN0 + 0.05, 7.6), sw: 26, rot: Math.sin(t * 25) * 0.03 });
    caption(ctx, 'ESCAPED\n+482 GOLD', 820, { size: 136, color: '#fff3a0', fill2: '#ffb300', pop: popIn(t, ESC + 0.2, 0.3), alpha: show(t, ESC + 0.2, END), sw: 20 });
  }
  endCard(ctx, seg(t, END, END + 3), { img, title: 'VAULT\nBREAKERS', sub: 'FREE ON ROBLOX', line3: 'Code: RELEASE = 250 gold' });
}

harness({ world: W, update, overlay, duration: 14.6 });
