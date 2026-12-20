import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
export { THREE };

// render size (3D) and output size (2D composite, crisp text)
export const RW = 720, RH = 1280, OW = 1080, OH = 1920;

let seed = 11;
export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const setSeed = s => { seed = s; };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => { k = clamp(k); return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
export const easeOut = k => 1 - Math.pow(1 - clamp(k), 3);
export const seg = (t, a, b) => clamp((t - a) / (b - a));

export const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0, ...o });
export const glow = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) });
const geoCache = new Map();
export const rbox = (w, h, d, r = 0.08) => {
  const k = [w, h, d, r].join(',');
  if (!geoCache.has(k)) geoCache.set(k, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)));
  return geoCache.get(k);
};
export function mesh(geo, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  parent.add(o);
  return o;
}

export function makeWorld({ bg = 0x07060c, fog = 0.03, fogColor = 0x0a0812, exposure = 1.15, bloom = [0.6, 0.5, 0.9] } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(RW, RH);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(bg);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  if (fog) scene.fog = new THREE.FogExp2(fogColor, fog);
  const cam = new THREE.PerspectiveCamera(50, RW / RH, 0.1, 200);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, cam));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(RW, RH), ...bloom));
  composer.addPass(new OutputPass());
  const out = document.createElement('canvas');
  out.width = OW; out.height = OH;
  const ctx = out.getContext('2d');
  return { renderer, scene, cam, composer, out, ctx };
}
export function fixEnv(scene) {
  scene.traverse(o => { if (o.material && o.material.isMeshStandardMaterial) o.material.envMapIntensity = o.material.metalness > 0.5 ? 0.9 : 0.25; });
}

// blocky Roblox-style character
export function character(o, parent) {
  const g = new THREE.Group();
  const skin = mat(o.skin ?? 0xf2c69c, { roughness: 0.6 });
  const legs = [-0.5, 0.5].map(dx => {
    const lg = new THREE.Group(); lg.position.set(dx, 2, 0); g.add(lg);
    mesh(rbox(0.98, 2, 1, 0.1), mat(o.legs), 0, -1, 0, lg);
    mesh(rbox(1.02, 0.45, 1.12, 0.08), mat(o.boots ?? 0x3a2418), 0, -1.8, 0.04, lg);
    return lg;
  });
  mesh(rbox(2, 2, 1, 0.12), mat(o.torso, o.torsoOpt), 0, 3, 0, g);
  if (o.belt) mesh(rbox(2.06, 0.3, 1.06, 0.06), mat(o.belt), 0, 2.2, 0, g);
  if (o.straps) for (const dx of [-0.55, 0.55]) mesh(rbox(0.3, 1.95, 1.06, 0.04), mat(o.straps), dx, 3, 0, g);
  if (o.trim) mesh(rbox(0.36, 1.9, 1.04, 0.05), mat(o.trim), 0, 3, 0.01, g);
  const arms = [-1.5, 1.5].map(dx => {
    const ag = new THREE.Group(); ag.position.set(dx, 3.8, 0); g.add(ag);
    mesh(rbox(0.98, 2, 1, 0.1), mat(o.arms ?? o.torso, o.torsoOpt), 0, -0.85, 0, ag);
    mesh(rbox(0.9, 0.5, 0.9, 0.12), skin, 0, -1.8, 0, ag);
    if (o.pauldron) mesh(rbox(1.2, 0.5, 1.2, 0.12), mat(o.pauldron, { metalness: 0.6, roughness: 0.35 }), 0, 0.05, 0, ag);
    return ag;
  });
  const head = new THREE.Group(); head.position.set(0, 4.65, 0); g.add(head);
  mesh(rbox(1.25, 1.25, 1.25, 0.28), skin, 0, 0, 0, head);
  if (o.face !== false) {
    const fm = new THREE.MeshBasicMaterial({ color: o.eyeColor ?? 0x111111 });
    for (const dx of [-0.24, 0.24]) mesh(new THREE.BoxGeometry(0.14, o.eyeH ?? 0.24, 0.04), fm, dx, 0.1, 0.63, head);
    if (o.mouth !== false) mesh(new THREE.BoxGeometry(0.5, 0.07, 0.04), new THREE.MeshBasicMaterial({ color: 0x2a1410 }), 0, -0.25, 0.63, head);
  }
  if (o.hardhat) {
    const hm = mat(o.hardhat, { roughness: 0.4 });
    mesh(rbox(1.45, 0.5, 1.45, 0.2), hm, 0, 0.62, 0, head);
    mesh(rbox(1.7, 0.1, 1.7, 0.04), hm, 0, 0.42, 0.1, head);
    mesh(rbox(0.36, 0.3, 0.1, 0.05), glow(5, 4.6, 2.6), 0, 0.62, 0.74, head);
  }
  if (o.helmet) {
    const hm = mat(o.helmet, { metalness: 0.75, roughness: 0.32 });
    mesh(rbox(1.42, 0.62, 1.42, 0.12), hm, 0, 0.42, 0, head);
    mesh(rbox(1.42, 1.0, 0.36, 0.08), hm, 0, 0.05, -0.55, head);
    for (const dx of [-0.62, 0.62]) mesh(rbox(0.2, 1.0, 1.42, 0.06), hm, dx, 0.02, 0, head);
    mesh(rbox(0.16, 0.9, 0.24, 0.05), mat(0xc81e2c), 0, 0.85, 0, head);
  }
  if (o.hat) {
    const hm = mat(o.hat, { roughness: 0.85 });
    mesh(rbox(2.4, 0.14, 2.2, 0.06), hm, 0, 0.62, 0, head);
    mesh(rbox(1.3, 0.75, 1.3, 0.1), hm, 0, 1.0, 0, head);
    mesh(rbox(1.34, 0.16, 1.34, 0.04), mat(0x7a1010), 0, 0.74, 0, head);
  }
  if (o.bandana) mesh(rbox(1.3, 0.52, 1.3, 0.08), mat(o.bandana), 0, -0.36, 0.02, head);
  if (o.cape) { const c = mesh(rbox(2.0, 3.6, 0.12, 0.05), mat(o.cape, { roughness: 0.95 }), 0, 2.3, -0.62, g); c.rotation.x = 0.12; }
  g.userData = { arms, legs, head };
  parent.add(g);
  return g;
}
export function walk(ch, phase, amt = 0.7) {
  const s = Math.sin(phase) * amt;
  ch.userData.legs[0].rotation.x = s; ch.userData.legs[1].rotation.x = -s;
  ch.userData.arms[0].rotation.x = -s * 0.8; ch.userData.arms[1].rotation.x = s * 0.8;
}

export const TIERS = {
  wood: { handle: 0x6b4423, head: 0x9b6a3a, glow: null },
  iron: { handle: 0x4a2f18, head: 0xb8c0cc, metal: true, glow: null },
  gold: { handle: 0x3a2412, head: 0xf2b632, metal: true, glow: null },
  vaultium: { handle: 0x24123a, head: 0xb04bff, metal: true, glow: [3.2, 1.2, 6] },
};
export function pickaxe(tier) {
  const T = TIERS[tier];
  const p = new THREE.Group();
  mesh(rbox(0.26, 3.0, 0.26, 0.08), mat(T.handle), 0, 1.2, 0, p);
  const hm = T.glow ? new THREE.MeshStandardMaterial({ color: T.head, emissive: new THREE.Color(...T.glow).multiplyScalar(0.25), metalness: 0.5, roughness: 0.25 })
    : mat(T.head, T.metal ? { metalness: 0.9, roughness: 0.3 } : { roughness: 0.7 });
  const head = new THREE.Group(); head.position.y = 2.7; p.add(head);
  mesh(rbox(0.5, 0.5, 0.5, 0.08), hm, 0, 0, 0, head);
  for (const s of [-1, 1]) {
    const b = mesh(rbox(1.25, 0.34, 0.34, 0.1), hm, s * 0.75, -0.1, 0, head); b.rotation.z = s * -0.28;
    const tip = mesh(rbox(0.42, 0.24, 0.24, 0.06), hm, s * 1.38, -0.42, 0, head); tip.rotation.z = s * -0.7;
  }
  if (T.glow) {
    const l = new THREE.PointLight(0xb04bff, 10, 7, 1.6); head.add(l);
    mesh(rbox(1.5, 0.08, 0.38, 0.02), glow(...T.glow), 0, 0.05, 0, head).castShadow = false;
  }
  return p;
}

// simple debris system (boxes that fly with gravity)
export class Debris {
  constructor(scene) { this.scene = scene; this.items = []; }
  burst(pos, color, n, { speed = 6, up = 6, size = 0.35, t0, life = 2.2, emissive } = {}) {
    for (let i = 0; i < n; i++) {
      const s = size * (0.5 + rnd());
      const m = emissive ? new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 1.5 }) : mat(color);
      const o = new THREE.Mesh(rbox(s, s, s, 0.04), m);
      o.castShadow = true; o.visible = false; this.scene.add(o);
      const a = rnd() * 6.283, sp = speed * (0.3 + rnd());
      this.items.push({ o, t0, life, p: pos.clone(), v: new THREE.Vector3(Math.cos(a) * sp, up * (0.4 + rnd()), Math.sin(a) * sp), r: new THREE.Vector3(rnd() * 8, rnd() * 8, rnd() * 8) });
    }
  }
  update(t, floor = 0) {
    for (const d of this.items) {
      const k = t - d.t0;
      d.o.visible = k >= 0 && k < d.life;
      if (!d.o.visible) continue;
      d.o.position.set(d.p.x + d.v.x * k, Math.max(floor + 0.15, d.p.y + d.v.y * k - 9.8 * k * k), d.p.z + d.v.z * k);
      d.o.rotation.set(d.r.x * k, d.r.y * k, d.r.z * k);
      const fade = clamp((d.life - k) / 0.4); d.o.scale.setScalar(fade);
    }
  }
}

// ---------- 2D overlay
const FONT = '"Archivo Black", "Fira Sans Black", sans-serif';
export function caption(ctx, text, y, { size = 120, color = '#ffffff', fill2 = null, stroke = '#000000', sw = 16, pop = 1, alpha = 1, rot = 0, font = FONT, shadow = true } = {}) {
  if (alpha <= 0 || pop <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(OW / 2, y);
  ctx.rotate(rot);
  ctx.scale(pop, pop);
  ctx.font = `${size}px ${font}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const lines = String(text).split('\n');
  lines.forEach((ln, i) => {
    const yy = (i - (lines.length - 1) / 2) * size * 1.08;
    if (shadow) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillText(ln, 6, yy + 10); }
    ctx.lineJoin = 'round'; ctx.lineWidth = sw; ctx.strokeStyle = stroke; ctx.strokeText(ln, 0, yy);
    if (fill2) { const g = ctx.createLinearGradient(0, yy - size / 2, 0, yy + size / 2); g.addColorStop(0, color); g.addColorStop(1, fill2); ctx.fillStyle = g; }
    else ctx.fillStyle = color;
    ctx.fillText(ln, 0, yy);
  });
  ctx.restore();
}
// pop-in scale: overshoot then settle
export const popIn = (t, t0, d = 0.25) => { const k = clamp((t - t0) / d); return k <= 0 ? 0 : k < 1 ? 1.25 * Math.sin(k * Math.PI / 2) - 0.25 * k * k + 0.0 * k : 1; };
export const show = (t, a, b, fade = 0.15) => clamp(Math.min((t - a) / fade + 1, (b - t) / fade));

export function bar(ctx, x, y, w, h, frac, { fg = '#e53935', bg = 'rgba(0,0,0,0.55)', label = '', size = 40 } = {}) {
  ctx.save();
  const r = h / 2;
  const rr = (X, Y, W, H) => { ctx.beginPath(); ctx.roundRect(X, Y, W, H, r); };
  rr(x - 6, y - 6, w + 12, h + 12); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill();
  rr(x, y, w, h); ctx.fillStyle = bg; ctx.fill();
  if (frac > 0.002) { rr(x, y, Math.max(h, w * clamp(frac)), h); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, fg); g.addColorStop(1, shade(fg)); ctx.fillStyle = g; ctx.fill(); }
  if (label) { ctx.font = `${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeText(label, x + w / 2, y + h / 2 + 2); ctx.fillStyle = '#fff'; ctx.fillText(label, x + w / 2, y + h / 2 + 2); }
  ctx.restore();
}
function shade(hex) { const c = new THREE.Color(hex).multiplyScalar(0.6); return '#' + c.getHexString(); }

export function hudText(ctx, text, x, y, { size = 44, color = '#fff', align = 'left' } = {}) {
  ctx.save(); ctx.font = `${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.strokeStyle = '#000'; ctx.strokeText(text, x, y);
  ctx.fillStyle = color; ctx.fillText(text, x, y); ctx.restore();
}

export function loadImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; }); }

// end card: 3D frame dimmed behind, icon + title + call to action
export function endCard(ctx, k, { img, title, sub, line3, line3Color = '#5fe3ff', accent = '#ffd23f', accent2 = '#ff9d00' }) {
  if (k <= 0) return;
  ctx.save();
  ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = 'rgba(8,6,16,0.82)'; ctx.fillRect(0, 0, OW, OH);
  // rays
  ctx.translate(OW / 2, 700);
  ctx.rotate(k * 0.6);
  ctx.fillStyle = 'rgba(255,210,63,0.06)';
  for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, -1400); ctx.lineTo(120, -1400); ctx.fill(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 3);
  const s = 520 * (0.85 + 0.15 * easeOut(k * 3));
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50;
  ctx.beginPath(); ctx.roundRect(OW / 2 - s / 2, 700 - s / 2, s, s, 60); ctx.clip();
  ctx.drawImage(img, OW / 2 - s / 2, 700 - s / 2, s, s); ctx.restore();
  ctx.restore();
  caption(ctx, title, 1180, { size: 118, color: accent, fill2: accent2, pop: popIn(k * 3.2, 0.25), sw: 18 });
  caption(ctx, sub, 1380, { size: 72, pop: popIn(k * 3.2, 0.45), sw: 12 });
  caption(ctx, line3, 1505, { size: 64, color: line3Color, pop: popIn(k * 3.2, 0.6), sw: 12 });
  caption(ctx, 'link in bio  ·  search the name', 1680, { size: 44, alpha: clamp(k * 3.2 - 0.8), sw: 8, shadow: false });
}

export function vignette(ctx, strength = 0.5, color = '0,0,0') {
  const g = ctx.createRadialGradient(OW / 2, OH / 2, OH * 0.25, OW / 2, OH / 2, OH * 0.75);
  g.addColorStop(0, `rgba(${color},0)`); g.addColorStop(1, `rgba(${color},${strength})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, OW, OH);
}
export function flash(ctx, a, color = '255,255,255') { if (a <= 0) return; ctx.fillStyle = `rgba(${color},${clamp(a)})`; ctx.fillRect(0, 0, OW, OH); }

// run harness: page calls setup(), driver calls window.frame(t)
export function harness({ world, update, overlay, duration }) {
  window.DURATION = duration;
  window.frame = (t) => {
    update(t);
    world.composer.render();
    const { ctx } = world;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(world.renderer.domElement, 0, 0, OW, OH);
    overlay(ctx, t);
    return world.out.toDataURL('image/jpeg', 0.92);
  };
  window.READY = true;
}
