// Shared 3D engine for the blocky "In this town" Shorts.
// Each episode defines window.EPISODE = { build(E), render(E, t), title, cta }.
const W = 720, H = 1280;
const E = {};
window.E = E;
E.W = W; E.H = H;
E.TL = window.TIMELINE;
E.T = {}; E.TL.forEach(l => E.T[l.id] = l);
E.S = id => E.T[id].start;
E.END = id => E.T[id].start + E.T[id].dur + 0.35;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
E.renderer = renderer;

const out = document.getElementById('out');
const ctx = out.getContext('2d');
E.ctx = ctx;

const scene = new THREE.Scene();
E.scene = scene;
const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 3000);
E.camera = camera;
E.hemi = new THREE.HemisphereLight(0xdff2ff, 0x5a4530, 1.1); scene.add(E.hemi);
const sun = new THREE.DirectionalLight(0xfff4e0, 2.2);
sun.position.set(40, 80, 60);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -60; sun.shadow.camera.right = 60;
sun.shadow.camera.top = 60; sun.shadow.camera.bottom = -60;
sun.shadow.camera.far = 300; sun.shadow.bias = -0.0008;
scene.add(sun); scene.add(sun.target);
E.sun = sun;
// keep the shadow box around wherever the camera looks
E.sunFollow = (p) => { sun.position.set(p.x + 40, p.y + 80, p.z + 60); sun.target.position.copy(p); };

// ---------- random / math ----------
let seed = 11;
E.seed = s => seed = s;
E.rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
E.ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
E.easeOut = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3);
E.lerp = (a, b, t) => a + (b - a) * t;
E.V = (x, y, z) => new THREE.Vector3(x, y, z);
E.lerpV = (a, b, t) => new THREE.Vector3(E.lerp(a[0], b[0], t), E.lerp(a[1], b[1], t), E.lerp(a[2], b[2], t));
E.clamp01 = t => Math.max(0, Math.min(1, t));

// ---------- materials / boxes ----------
E.mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85, metalness: 0 }, o));
E.glow = (c, k = 1) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: 0.6 });
E.box = (w, h, d, m, x = 0, y = 0, z = 0, parent = scene, shadow = true) => {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  b.position.set(x, y, z); b.castShadow = shadow; b.receiveShadow = true; parent.add(b); return b;
};
E.cyl = (r, h, m, x = 0, y = 0, z = 0, parent = scene, seg = 16) => {
  const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
  c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; parent.add(c); return c;
};
E.pixelTex = (base, vary, px = 16, extra) => {
  const c = document.createElement('canvas'); c.width = c.height = px;
  const g = c.getContext('2d'); const col = new THREE.Color(base);
  for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) {
    const k = 1 + (E.rnd() - 0.5) * vary;
    g.fillStyle = `rgb(${Math.min(255, col.r * 255 * k) | 0},${Math.min(255, col.g * 255 * k) | 0},${Math.min(255, col.b * 255 * k) | 0})`;
    g.fillRect(x, y, 1, 1);
  }
  if (extra) extra(g, px);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
E.texMat = (base, vary, rx, ry, extra) => {
  const t = E.pixelTex(base, vary, 16, extra); t.repeat.set(rx, ry);
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 });
};

// ---------- faces ----------
function faceTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#f5d34a'; g.fillRect(0, 0, 32, 32);
  g.fillStyle = '#151515';
  const eyes = (h = 5) => { g.fillRect(9, 11, 4, h); g.fillRect(19, 11, 4, h); };
  if (kind === 'shock') { g.fillRect(8, 9, 5, 7); g.fillRect(19, 9, 5, 7); g.fillRect(13, 20, 6, 7); }
  else if (kind === 'angry') { eyes(4); g.fillRect(7, 8, 7, 2); g.fillRect(18, 8, 7, 2); g.fillRect(11, 23, 10, 2); }
  else if (kind === 'smirk') { eyes(); g.fillRect(12, 22, 10, 2); g.fillRect(21, 20, 2, 2); }
  else if (kind === 'laugh') { g.fillRect(8, 12, 6, 2); g.fillRect(18, 12, 6, 2); g.fillRect(10, 19, 12, 6); g.fillStyle = '#c33'; g.fillRect(12, 22, 8, 3); }
  else if (kind === 'cool') { g.fillRect(6, 10, 20, 5); g.fillRect(12, 22, 8, 2); }
  else { eyes(); g.fillRect(10, 21, 12, 2); g.fillRect(8, 19, 2, 2); g.fillRect(22, 19, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const FACES = {}; ['happy', 'shock', 'angry', 'smirk', 'laugh', 'cool'].forEach(k => FACES[k] = faceTex(k));
function skullTex() {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#e8e4d8'; g.fillRect(0, 0, 32, 32);
  g.fillStyle = '#111'; g.fillRect(7, 10, 7, 7); g.fillRect(18, 10, 7, 7); g.fillRect(14, 18, 4, 3);
  for (let i = 0; i < 5; i++) g.fillRect(9 + i * 3, 24, 2, 4);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
FACES.skull = skullTex();

// ---------- blocky characters ----------
// o: { shirt, pants, skin, hair, hat:'top'|'wizard'|'crown'|'hood'|'helmet', tool:'pick'|'sword'|'bow'|'staff'|'dagger'|'hammer'|'sniper'|'flame'|'none', scale, skeleton }
E.makeChar = (o = {}) => {
  const g = new THREE.Group();
  const skinC = o.skeleton ? 0xe8e4d8 : (o.skin || 0xf5d34a);
  const shirt = E.mat(o.shirt ?? 0x3a6fd0), pants = E.mat(o.pants ?? 0x26304a), skin = E.mat(skinC);
  const legL = new THREE.Group(), legR = new THREE.Group(), armL = new THREE.Group(), armR = new THREE.Group();
  const limbW = o.skeleton ? 0.5 : 1;
  E.box(limbW, 2, limbW, o.skeleton ? skin : pants, 0, -1, 0, legL); E.box(limbW, 2, limbW, o.skeleton ? skin : pants, 0, -1, 0, legR);
  legL.position.set(-0.5, 2, 0); legR.position.set(0.5, 2, 0); g.add(legL, legR);
  const torso = E.box(2, 2, 1, o.skeleton ? E.mat(0xd8d2c2) : shirt, 0, 3, 0, g);
  if (o.skeleton) for (let i = 0; i < 3; i++) E.box(2.05, 0.25, 1.05, E.mat(0x2a2a2a), 0, 2.4 + i * 0.5, 0, g);
  E.box(limbW, 2, limbW, (o.skinArms || o.skeleton) ? skin : shirt, 0, -0.9, 0, armL);
  E.box(limbW, 2, limbW, (o.skinArms || o.skeleton) ? skin : shirt, 0, -0.9, 0, armR);
  armL.position.set(-1.5, 3.9, 0); armR.position.set(1.5, 3.9, 0); g.add(armL, armR);
  const faceMat = new THREE.MeshStandardMaterial({ map: o.skeleton ? FACES.skull : FACES.happy, roughness: 0.8 });
  const headMats = [skin, skin, skin, skin, faceMat, skin];
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.25, 1.25), headMats);
  head.castShadow = true; head.position.set(0, 4.65, 0); g.add(head);
  if (o.hair) E.box(1.35, 0.45, 1.35, E.mat(o.hair), 0, 5.35, -0.05, g);
  if (o.hat === 'top') { E.box(1.6, 0.15, 1.6, E.mat(0x111111), 0, 5.35, 0, g); E.box(1, 1.2, 1, E.mat(0x111111), 0, 6, 0, g); }
  if (o.hat === 'wizard') { E.box(1.7, 0.2, 1.7, E.mat(0x2a3aa0), 0, 5.35, 0, g); E.box(1.1, 0.9, 1.1, E.mat(0x2a3aa0), 0, 5.9, 0, g); E.box(0.6, 0.8, 0.6, E.mat(0x2a3aa0), 0.15, 6.6, 0, g).rotation.z = -0.3; }
  if (o.hat === 'crown') { const gm = E.glow(0xf2c230, 0.5); E.box(1.45, 0.35, 1.45, gm, 0, 5.45, 0, g); for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6], [0, 0.6]]) E.box(0.3, 0.5, 0.3, gm, x, 5.85, z, g); }
  if (o.hat === 'hood') { E.box(1.45, 1.1, 0.4, E.mat(o.hoodColor ?? 0x222222), 0, 4.75, -0.6, g); E.box(1.45, 0.4, 1.45, E.mat(o.hoodColor ?? 0x222222), 0, 5.45, 0, g); }
  if (o.hat === 'helmet') { E.box(1.45, 0.6, 1.45, E.mat(0x9aa0aa, { metalness: 0.6, roughness: 0.4 }), 0, 5.3, 0, g); E.box(0.2, 0.6, 0.3, E.mat(0xd03030), 0, 5.8, 0, g); }
  if (o.sash) E.box(2.05, 0.4, 1.05, E.mat(0xd02030), 0, 3.3, 0, g).rotation.z = 0.5;
  if (o.cape) { const cp = E.box(2, 3.2, 0.15, E.mat(o.cape), 0, 2.7, -0.6, g); cp.rotation.x = 0.12; }
  if (o.eyesGlow) { const eg = E.glow(o.eyesGlow, 3); E.box(0.25, 0.25, 0.05, eg, -0.3, 4.75, 0.64, g); E.box(0.25, 0.25, 0.05, eg, 0.3, 4.75, 0.64, g); }

  const tool = new THREE.Group(); armR.add(tool); tool.position.set(0, -1.85, 0.3);
  const metal = E.mat(0xc8ccd4, { metalness: 0.7, roughness: 0.35 });
  const wood = E.mat(0x7a5230);
  switch (o.tool) {
    case 'pick': E.box(0.25, 0.25, 2.6, wood, 0, 0, 0.9, tool); E.box(0.3, 2.2, 0.3, E.mat(o.toolColor ?? 0x9aa0aa, { metalness: 0.5, roughness: 0.4 }), 0, 0, 2.1, tool); break;
    case 'sword': E.box(0.25, 0.25, 0.7, wood, 0, 0, 0.3, tool); E.box(1, 0.2, 0.2, E.mat(0xb08a20), 0, 0, 0.7, tool); E.box(0.2, 0.35, 3, o.toolColor ? E.glow(o.toolColor, 0.6) : metal, 0, 0, 2.2, tool); break;
    case 'dagger': E.box(0.2, 0.3, 1.4, metal, 0, 0, 0.8, tool); break;
    case 'bow': { const bw = E.mat(0x8a5a2b); E.box(0.2, 3.4, 0.2, bw, 0, 0, 0.6, tool); E.box(0.05, 3.2, 0.05, E.mat(0xeeeeee), 0, 0, 0.2, tool); break; }
    case 'staff': E.box(0.25, 0.25, 4, wood, 0, 0, 1, tool); E.box(0.6, 0.6, 0.6, E.glow(o.toolColor ?? 0x60c0ff, 2), 0, 0, 3.1, tool); break;
    case 'hammer': E.box(0.3, 0.3, 3, wood, 0, 0, 1, tool); E.box(1.6, 1, 1, E.mat(0x7a7a85, { metalness: 0.6, roughness: 0.4 }), 0, 0, 2.6, tool); break;
    case 'sniper': E.box(0.3, 0.5, 3.4, E.mat(0x2a2a30, { metalness: 0.4 }), 0, 0, 1.3, tool); E.box(0.3, 0.3, 1, E.mat(0x111111), 0, 0.4, 1.4, tool); break;
    case 'flame': E.box(0.6, 0.6, 2.4, E.mat(0xc03a20), 0, 0, 1, tool); E.box(0.3, 0.3, 0.8, metal, 0, 0, 2.5, tool); break;
    case 'dynamite': E.box(0.55, 0.55, 1.5, E.glow(0xd02020, 0.4), 0, 0, 0.6, tool); break;
    default: break;
  }
  g.userData = { legL, legR, armL, armR, head, faceMat, tool, torso, base: o };
  if (o.scale) g.scale.setScalar(o.scale);
  scene.add(g);
  return g;
};
E.face = (c, kind) => { c.userData.faceMat.map = FACES[kind]; c.userData.faceMat.needsUpdate = true; };
E.pose = (c, t, mode, phase = 0) => {
  const u = c.userData;
  u.armL.rotation.set(0, 0, 0); u.armR.rotation.set(0, 0, 0); u.legL.rotation.set(0, 0, 0); u.legR.rotation.set(0, 0, 0);
  u.head.rotation.set(0, 0, 0); u.head.position.y = 4.65; u.tool.rotation.set(0, 0, 0);
  const s = Math.sin(t * 9 + phase);
  if (mode === 'dig' || mode === 'swing') { u.armR.rotation.x = -1.3 + s * 1.2; u.armL.rotation.x = -0.6 + s * 0.6; }
  else if (mode === 'walk' || mode === 'run') {
    const sp = mode === 'run' ? 14 : 8, a = mode === 'run' ? 0.9 : 0.6;
    const w = Math.sin(t * sp + phase);
    u.legL.rotation.x = w * a; u.legR.rotation.x = -w * a; u.armL.rotation.x = -w * a; u.armR.rotation.x = w * a;
  } else if (mode === 'cheer') { u.armL.rotation.x = Math.PI + s * 0.25; u.armR.rotation.x = Math.PI - s * 0.25; u.armL.rotation.z = -0.3; u.armR.rotation.z = 0.3; }
  else if (mode === 'aim') { u.armR.rotation.x = -Math.PI / 2; u.armL.rotation.x = -Math.PI / 2; u.armL.rotation.z = 0.4; u.tool.rotation.x = Math.PI / 2; }
  else if (mode === 'hold') { u.armR.rotation.x = -0.9; }
  else if (mode === 'raise') { u.armR.rotation.x = -Math.PI + 0.2; }
  else if (mode === 'laugh') { u.head.rotation.x = -0.25 + Math.abs(Math.sin(t * 12)) * 0.2; u.armL.rotation.z = -0.5; u.armR.rotation.z = 0.5; }
  else { u.head.position.y = 4.65 + Math.sin(t * 2 + phase) * 0.04; u.armL.rotation.z = -0.05; u.armR.rotation.z = 0.05; }
};

// ---------- particles ----------
const PARTS = [];
for (let i = 0; i < 120; i++) { const p = E.box(0.5, 0.5, 0.5, E.glow(0xffffff, 0.3), 0, 0, 0, scene, false); p.visible = false; PARTS.push(p); }
let partCursor = 0;
E.burst = (t, t0, pos, color, count, speed, life, gravity = 20, size = 0.5) => {
  const dt = t - t0;
  if (dt < 0 || dt > life) return;
  for (let i = 0; i < count; i++) {
    const p = PARTS[(partCursor + i) % PARTS.length];
    p.visible = true; p.material.color.setHex(color); p.material.emissive.setHex(color);
    const a = i * 2.399, el = ((i * 0.618) % 1) * Math.PI - Math.PI / 2;
    const v = speed * (0.4 + ((i * 37) % 10) / 15);
    p.position.set(pos.x + Math.cos(a) * Math.cos(el) * v * dt, pos.y + (Math.sin(el) * 0.5 + 0.6) * v * dt - gravity * dt * dt, pos.z + Math.sin(a) * Math.cos(el) * v * dt * 0.6);
    const sc = size * (1 - dt / life * 0.6); p.scale.setScalar(sc / 0.5);
    p.rotation.set(dt * 5 + i, dt * 3, 0);
  }
  partCursor = (partCursor + count) % PARTS.length;
};

// ---------- camera ----------
// soft fill light that rides with the camera so faces never go black
E.fill = new THREE.PointLight(0xffffff, 0, 80, 1.2); scene.add(E.fill);
E.fillAmount = 0;
E.shot = (pos, look, shake = 0, t = 0) => {
  camera.position.set(pos.x + Math.sin(t * 53) * shake, pos.y + Math.cos(t * 47) * shake, pos.z);
  E.fill.position.set(pos.x, pos.y + 2, pos.z); E.fill.intensity = E.fillAmount;
  camera.lookAt(look);
  E.sunFollow(look);
};

// ---------- overlay ----------
E.hud = null;          // { text } small pill at the top
E.title = 0;           // 0..1 title card amount
E.popups = [];         // [{text,x,y,size,color}]
function chunksOf(text) {
  const words = text.split(' '); const out = []; let cur = [];
  for (const w of words) { cur.push(w); if (cur.length >= 3 || /[.,?!]$/.test(w)) { out.push(cur.join(' ')); cur = []; } }
  if (cur.length) out.push(cur.join(' '));
  return out;
}
E.drawText = (txt, x, y, size, fill, stroke = 10, align = 'center') => {
  ctx.font = `${size}px Anton`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = stroke; ctx.strokeStyle = '#000';
  ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y);
};
function drawCaption(t) {
  const line = E.TL.find(l => t >= l.start && t < l.start + l.dur + 0.3);
  if (!line || E.title > 0.5 || line.noCaption) return;
  const ch = chunksOf(line.text);
  const lens = ch.map(c => c.length + 4); const tot = lens.reduce((a, b) => a + b, 0);
  let acc = line.start, idx = 0, st = line.start;
  for (let i = 0; i < ch.length; i++) { const d = line.dur * lens[i] / tot; if (t >= acc) { idx = i; st = acc; } acc += d; }
  const txt = ch[idx].toUpperCase().replace(/[.,]$/, '');
  const age = t - st;
  const pop = 1 + Math.max(0, 0.16 - age) * 1.6;
  const rot = Math.max(0, 0.16 - age) * 0.25 * (idx % 2 ? 1 : -1);
  ctx.save(); ctx.translate(W / 2, H * 0.68); ctx.rotate(rot); ctx.scale(pop, pop);
  const size = txt.length > 17 ? 62 : txt.length > 12 ? 72 : 84;
  ctx.font = `${size}px Anton`;
  const words = txt.split(' ');
  const full = ctx.measureText(txt).width;
  let x = -full / 2;
  words.forEach((w, i) => {
    const ww = ctx.measureText(w + (i < words.length - 1 ? ' ' : '')).width;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = 14; ctx.strokeStyle = '#000'; ctx.strokeText(w, x, 4);
    ctx.lineWidth = 12; ctx.strokeText(w, x, 0);
    ctx.fillStyle = i === words.length - 1 ? (line.accent || '#ffd400') : '#fff'; ctx.fillText(w, x, 0);
    x += ww;
  });
  ctx.restore();
}
function drawOverlay(t) {
  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  // scene-cut flash
  for (const l of E.TL) {
    const d = t - l.start;
    if (l.cut && d >= 0 && d < 0.12) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - d / 0.12)})`; ctx.fillRect(0, 0, W, H); }
  }
  if (E.flash > 0) { ctx.fillStyle = `rgba(255,240,190,${E.flash})`; ctx.fillRect(0, 0, W, H); }
  drawCaption(t);
  if (E.hud) {
    ctx.font = '50px Anton'; const w = ctx.measureText(E.hud).width + 60;
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, 70, w, 74, 20); ctx.fill();
    E.drawText(E.hud, W / 2, 108, 50, '#fff', 6);
  }
  for (const p of E.popups) E.drawText(p.text, p.x * W, p.y * H, p.size || 56, p.color || '#ffd400', 9);
  if (E.title > 0) {
    const ep = window.EPISODE;
    ctx.save(); ctx.globalAlpha = E.clamp01(E.title * 1.5);
    const s = 0.6 + E.easeOut(E.title) * 0.4;
    ctx.translate(W / 2, H * 0.23); ctx.scale(s, s);
    E.drawText(ep.title[0], 0, -64, 100, '#fff', 14);
    E.drawText(ep.title[1], 0, 58, 128, ep.titleColor || '#ffd400', 16);
    ctx.restore();
    ctx.globalAlpha = E.clamp01((E.title - 0.4) * 2);
    ctx.fillStyle = '#00b06b';
    ctx.beginPath(); ctx.roundRect(W / 2 - 175, H * 0.81 - 46, 350, 92, 26); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(W / 2 - 175, H * 0.81 + 34, 350, 12, 6); ctx.fill();
    E.drawText('PLAY ON ROBLOX', W / 2, H * 0.81, 52, '#fff', 6);
    ctx.globalAlpha = 1;
  }
}

window.renderAt = (t) => {
  E.hud = null; E.title = 0; E.popups = []; E.flash = 0; E.fillAmount = 0;
  PARTS.forEach(p => p.visible = false);
  window.EPISODE.render(E, t);
  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0);
  drawOverlay(t);
};
window.frameJPEG = () => out.toDataURL('image/jpeg', 0.9);
window.startEngine = () => { window.EPISODE.build(E); window.READY = true; };
