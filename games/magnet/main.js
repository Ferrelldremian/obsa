// Magnet for Robots: the canyon, the shot, the tug of war, the workshop and the menus. Rules are in core.js, shapes in models.js.
import * as THREE from "../../vendor/three.module.min.js";
import { PARTS, PROPS, HERO, build, robot, walk, materials, shimmer } from "./models.js";
const C = window.MagnetCore, $ = id => document.getElementById(id), KEY = "drex-magnet", rnd = Math.random, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
let S; try { S = C.load(JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) { S = C.fresh(); }
const save = () => { S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); localStorage.setItem("drex-arcade-magnet", Object.keys(S.found).length || ""); } catch (e) {} };
// ---------- sound ----------
let ac, quiet = false; try { quiet = localStorage.getItem("drex-magnet-mute") === "1"; } catch (e) {}
function snd(f, d = .1, type = "triangle", v = .09, to, at = 0) {
  if (quiet) return; try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02);
  } catch (e) {}
}
const tune = (n, v = .08, gap = .09) => n.forEach((f, i) => snd(f, .24, "triangle", v, 0, i * gap)), buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const ICO = {
  hunt: '<path d="M4 3h5v9a3 3 0 006 0V3h5v9a8 8 0 01-16 0z"/><path d="M4 3h5v3H4zM15 3h5v3h-5z" fill="#fff"/>', work: '<path d="M3 21V10l6 4v-4l6 4V4h6v17z"/>', up: '<path d="M12 2l9 10h-5v9H8v-9H3z"/>', mix: '<path d="M9 2h6v2h-1v5l6 10a2 2 0 01-2 3H6a2 2 0 01-2-3l6-10V4H9z"/>', book: '<path d="M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2z"/>',
  reach: '<path d="M2 10h12V5l8 7-8 7v-5H2z"/>', grip: '<path d="M6 11V6a2 2 0 014 0V4a2 2 0 014 0v2a2 2 0 014 0v8a7 7 0 01-14 1l-2-4c0-2 2-2 4 0z"/>', size: '<path d="M4 3h5v9a3 3 0 006 0V3h5v9a8 8 0 01-16 0z"/>', luck: '<path d="M12 2l3 7h7l-5.500 4.500 2 7.500-6.500-4.500L5.500 21l2-7.500L2 9h7z"/>', slots: '<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>',
  lock: '<path d="M7 10V7a5 5 0 0110 0v3h2v12H5V10zm3 0h4V7a2 2 0 00-4 0z"/>', on: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8c2 2 2 6 0 8M18.500 5c4 4 4 10 0 14" fill="none" stroke="currentColor" stroke-width="2"/>', off: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2"/>',
}, ico = k => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICO[k]}</svg>`;
// ---------- the scene ----------
const cv = $("cv"); let R;
try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" }); } catch (e) { $("stP").textContent = "This phone or browser can't show 3D games."; $("go").textContent = "NO 3D HERE"; throw e; }
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(66, 1, .3, 520), hemi = new THREE.HemisphereLight("#ffe9d2", "#6a4a8c", 1.7), sun = new THREE.DirectionalLight("#ffd9a8", 2.7);
scene.add(hemi, sun, sun.target); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 130 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
scene.fog = new THREE.Fog("#e98b6a", 60, 210);
const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 24, 12), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color("#3d2a86") }, b: { value: new THREE.Color("#ff9d6b") }, s: { value: new THREE.Vector3(.25, .16, -1).normalize() } },
  vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 a,b,s;varying vec3 d;void main(){vec3 n=normalize(d);float h=clamp(n.y*1.7+.06,0.,1.);vec3 c=mix(b,a,pow(h,.7));float k=max(0.,dot(n,s));c+=vec3(1.,.75,.4)*pow(k,14.)*.35;c=mix(c,vec3(1.,.93,.7),smoothstep(.9925,.9945,k));gl_FragColor=vec4(c,1.);}" }));
scene.add(sky);
const HALF = 22, FL = ["#c98a5b", "#f7c9b4", "#8fd694", "#4aa5b8", "#5c3540", "#4a3b94"], FL2 = ["#bb7b4c", "#e98fa3", "#ffe08a", "#3b8fa6", "#4c2a35", "#3d2f80"], WL = [["#b5653a", "#8f4a2c", "#d0824a"], ["#ff8aa5", "#fff0e0", "#5fc7c2"], ["#ff5b5b", "#4b8dff", "#ffd23f"], ["#2f8fae", "#ff8f70", "#79d7c4"], ["#5a2f36", "#3b2530", "#8d3a2a"], ["#5b3fc0", "#8a5cf0", "#2f2470"]], AIR = [["#3d2a86", "#ff9d6b"], ["#5a3aa8", "#ff9fb8"], ["#2f7fe0", "#bfeaff"], ["#0d4f86", "#5fd6d8"], ["#2a0f26", "#ff6a35"], ["#0f0a3a", "#a06bff"]];
const canvasTex = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const canyon = new THREE.Group(), shop = new THREE.Group(); scene.add(canyon, shop); shop.position.set(900, 0, 0);
const stripes = canvasTex(128, 64, (g, w, h) => { g.fillStyle = "#2b2f3d"; g.fillRect(0, 0, w, h); g.fillStyle = "#3a4052"; for (let i = 0; i < 4; i++) g.fillRect(i * 32, 0, 15, h); g.fillStyle = "#ffcf3f"; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4); }); stripes.wrapS = THREE.RepeatWrapping;
const gates = [], lanes = [];
{
  const end = z => -(10 + z * 60);
  C.ZONES.forEach((z, i) => {
    const t = canvasTex(128, 128, g => { g.fillStyle = FL[i]; g.fillRect(0, 0, 128, 128); g.fillStyle = FL2[i]; g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64); g.fillStyle = "#ffffff12"; for (const [x, y] of [[0, 0], [64, 0], [0, 64], [64, 64]]) g.fillRect(x + 4, y + 4, 56, 5); }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    const first = i ? 0 : 40, len = 60 + first + (i === 5 ? 60 : 0); t.repeat.set(HALF * 2 / 8, len / 8); const f = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2 + 8, len), new THREE.MeshLambertMaterial({ map: t })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0, end(i) + first - len / 2); f.receiveShadow = true; canyon.add(f);
    // a gate over the start of every area
    const sg = canvasTex(1024, 192, (g, w, h) => { g.fillStyle = "#241a3d"; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 40); g.fill(); g.lineWidth = 12; g.strokeStyle = z.c; g.stroke(); g.fillStyle = z.c; g.font = '110px "Lilita One",Arial Black,sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(z.name.toUpperCase(), w / 2, h / 2 + 8); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(22, 4.1), new THREE.MeshBasicMaterial({ map: sg, transparent: true, fog: false })); m.position.set(0, 13.6, end(i) - .5);
    const post = new THREE.Mesh(build([["b", -17, 7, 0, 2, 14, 2, WL[i][0]], ["b", 17, 7, 0, 2, 14, 2, WL[i][0]], ["b", 0, 13.6, -.8, 34, 2.4, 1.2, WL[i][2]], ["s", -17, 14.8, 0, 2.6, 2.6, 2.6, z.c], ["s", 17, 14.8, 0, 2.6, 2.6, 2.6, z.c]]), materials[0]); post.position.z = m.position.z - .3; post.castShadow = true; if (i) { canyon.add(m, post); gates.push([m, post]); }
    PROPS[i].forEach((p, k) => { const g = build(p); for (const [x, dz] of [[-15.500, 12], [15.500, 32], [-15.500, 52]].map((q, n) => k ? [-q[0], q[1] + 2] : q)) { const q = new THREE.Mesh(g, materials[0]); q.position.set(x + (rnd() - .5) * 2, 0, end(i) - dz + 1.5); q.rotation.y = rnd() * .8 - .4; q.scale.setScalar(1 + rnd() * .3); q.castShadow = true; canyon.add(q); } });
  });
  // canyon walls: soft-edged crates, all drawn at once
  const box = build([["b", 0, 0, 0, 1, 1, 1, "#ffffff"]]), list = []; for (let z = 28; z > -430; z -= 5.4) for (const s of [-1, 1]) for (let y = 0; y < 4; y++) { const zone = clamp(Math.floor((-z - 10) / 60), 0, 5), j = rnd(); list.push([s * (HALF + 3 + y * 1.1 + j * 1.6), y * 4.9 + 2.3, z, 5.300, 4.7, 5.200, WL[zone][(rnd() * 3) | 0], y]); }
  const im = new THREE.InstancedMesh(box, new THREE.MeshLambertMaterial({ vertexColors: true }), list.length), M = new THREE.Matrix4(), col = new THREE.Color(); im.frustumCulled = false; im.receiveShadow = true;
  list.forEach((q, i) => { im.setMatrixAt(i, M.compose(new THREE.Vector3(q[0], q[1], q[2]), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, (rnd() - .5) * .16, (rnd() - .5) * .05)), new THREE.Vector3(q[3], q[4], q[5]))); im.setColorAt(i, col.set(q[6]).multiplyScalar(.82 + q[7] * .07 + rnd() * .1)); }); canyon.add(im);
  const hole = build([["b", 0, 2.7, 0, 1.6, 5.4, 6.4, "#241a3d"], ["b", 0, 5.6, 0, 2, .9, 7.4, "#ffd23f"], ["b", 0, 2.7, 3.4, 2, 5.6, .8, "#ffd23f"], ["b", 0, 2.7, -3.4, 2, 5.6, .8, "#ffd23f"]]);
  for (let i = 0; i < C.LANES; i++) {
    const z = -C.laneZ(i), dir = i % 2 ? 1 : -1, tx = stripes.clone(); tx.repeat.set(11, 1); const b = new THREE.Mesh(new THREE.BoxGeometry(HALF * 2 + 2, .5, 4.6), new THREE.MeshLambertMaterial({ map: tx })); b.position.set(0, .1, z); b.receiveShadow = true; canyon.add(b);
    for (const s of [-1, 1]) { const h = new THREE.Mesh(hole, materials[0]); h.position.set(s * (HALF + .3), 0, z); canyon.add(h); }
    const zone = C.zoneOfLane(i); lanes.push({ i, z, dir, zone, tx, sp: 3.4 + (i % 3) * 1.1 + zone * .35, bots: [], wait: 0 });
  }
}
// the ledge you stand on, and you
const hero = new THREE.Group(), heroGun = new THREE.Group(); {
  const pad = new THREE.Mesh(build([["b", 0, .5, 0, 9, 1, 6, "#6b4fa8"], ["b", 0, 1.02, 0, 8.2, .2, 5.2, "#8d70cc"], ["b", -4.2, 1.5, -2.6, .4, 1.6, .4, "#ffd23f"], ["b", 4.2, 1.5, -2.6, .4, 1.6, .4, "#ffd23f"]]), materials[0]); pad.position.z = 1; pad.receiveShadow = pad.castShadow = true; canyon.add(pad);
  const add = (p, x, y, z, o = hero) => { const m = new THREE.Mesh(build(p), materials[0]); m.castShadow = true; m.position.set(x, y, z); o.add(m); return m; };
  add(HERO.leg, -.24, .72, 0); add(HERO.leg, .24, .72, 0); add(HERO.body, 0, .4, 0); hero.userData.head = add(HERO.head, 0, 1.68, 0); heroGun.position.set(.72, 1.75, .1); add(HERO.gun, 0, 0, 0, heroGun); hero.add(heroGun); hero.position.set(0, 1.1, .4); hero.rotation.y = Math.PI; hero.scale.setScalar(1.25); canyon.add(hero);
}
const magnet = new THREE.Mesh(build(HERO.magnet), materials[0]); magnet.castShadow = true; canyon.add(magnet);
const ropeG = new THREE.CylinderGeometry(.09, .09, 1, 6), rope = new THREE.Mesh(ropeG, new THREE.MeshBasicMaterial({ color: "#fff2c4" })); canyon.add(rope);
const ring = new THREE.Group(), ringM = new THREE.MeshBasicMaterial({ color: "#fff", transparent: true, opacity: .95, depthTest: false, fog: false }); { const a = new THREE.Mesh(new THREE.RingGeometry(.88, 1, 40), ringM), b = new THREE.Mesh(new THREE.CircleGeometry(.13, 16), ringM), c = new THREE.Mesh(new THREE.CircleGeometry(.88, 40), new THREE.MeshBasicMaterial({ color: "#fff", transparent: true, opacity: .16, depthTest: false, fog: false })); ring.add(a, b, c); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 5; ring.children.forEach(q => q.renderOrder = 5); canyon.add(ring); ring.userData.fill = c.material; }
const wallM = new THREE.MeshBasicMaterial({ color: "#ff4b5f", transparent: true, opacity: .26, side: THREE.DoubleSide, depthWrite: false, fog: false }), limit = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, 3), wallM); limit.position.y = 1.5; canyon.add(limit);
// the workshop
const spots = []; {
  const f = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshLambertMaterial({ map: canvasTex(256, 256, g => { g.fillStyle = "#5e4596"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#6a50a6"; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); }) })); f.material.map.wrapS = f.material.map.wrapT = THREE.RepeatWrapping; f.material.map.repeat.set(10, 10); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; shop.add(f);
  const wall = new THREE.Mesh(build([["b", 0, 7, -13, 46, 15, 1, "#3f2d73"], ...Array.from({ length: 9 }, (_, i) => ["b", -20 + i * 5, 7, -12.4, .5, 15, .4, "#5a43a0"]), ["b", 0, 2.4, -12.2, 46, .5, .6, "#ffb52e"], ["b", -9, 9, -12.2, 5, 4, .3, "#ffcf7a"], ["b", 0, 9, -12.2, 5, 4, .3, "#ffcf7a"], ["b", 9, 9, -12.2, 5, 4, .3, "#ffcf7a"], ["t", -4.500, 5.4, -12, 2.4, 2.4, 2, "#ff7a1f"], ["t", 4.500, 5.4, -12, 3, 3, 2, "#51d0ff"]]), materials[0]); shop.add(wall);
  const g = build([["c", 0, .3, 0, 3.6, .6, 3.6, "#2b1f52"], ["c", 0, .62, 0, 3.1, .14, 3.1, "#ffb52e"], ["c", 0, .7, 0, 2.8, .1, 2.8, "#8d70cc"]]);
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(g, materials[0].clone()); m.position.set((i % 3 - 1) * 4.5, 0, 4 - (i / 3 | 0) * 4.7); m.receiveShadow = true; shop.add(m); spots.push({ pad: m, bot: null, g: null, pop: 0 }); }
}
// sparks
const PMAX = 160, pg = new THREE.InstancedMesh(new THREE.BoxGeometry(.3, .3, .3), new THREE.MeshBasicMaterial({ fog: false }), PMAX), ps = []; pg.frustumCulled = false; scene.add(pg); { const c = new THREE.Color("#fff"); for (let i = 0; i < PMAX; i++) { pg.setColorAt(i, c); pg.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); } }
const burst = (p, cols, n = 26, v = 9) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.283, u = rnd(); if (ps.length >= PMAX) ps.shift(); ps.push({ x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * v * u, vy: v * (.4 + rnd() * .9), vz: Math.sin(a) * v * u, t: .7 + rnd() * .6, c: cols[i % cols.length], s: .5 + rnd() }); } };
// ---------- state ----------
let mode = "start", view = "hunt", aimX = 0, aimD = 22, dragging = null, shot = null, tug = null, prize = null, T = 0, event = 0, eventNext = 150, shake = 0, held = false, shadowLow = false, tab = "", sel = [], lateral = 0;
const reach = () => C.reachOf(S.up.reach), radius = () => C.radiusOf(S.up.size), camP = new THREE.Vector3(0, 9, 13), camL = new THREE.Vector3(0, 2, -20), v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TIP = { aim: "Drag to aim. Let go to fire your magnet", lead: "Robots keep walking, so aim just in front of one", tug: "Hold to pull. Let go when it turns red!" };
function flash(t, small = "", c = "#fff") { const f = $("flash"); f.innerHTML = `${t}${small ? `<small>${small}</small>` : ""}`; f.style.color = c; f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); }
let hintT = 0; const hint = (t, secs = 0) => { if ($("hint").textContent !== t) $("hint").textContent = t; hintT = secs; };
// ---------- robots on the belts ----------
function addBot(L, x) {
  const id = C.spawn(L.zone, rnd), f = event > 0 ? 2 : 0, g = robot({ a: id, f }, 1.12); g.position.set(x == null ? -L.dir * (HALF + 2) : x, .34, L.z); g.rotation.y = L.dir * .95; canyon.add(g); L.bots.push({ id, g, f, stun: 0 });
}
const near = L => -L.z < aimD + 78 && -L.z > aimD - 52;
function belt(dt) {
  for (const L of lanes) {
    const on = near(L) && mode !== "shop"; for (const b of L.bots) b.g.visible = on; if (!on && L.bots.length) continue;
    L.tx.offset.x -= L.dir * L.sp * dt / 4;
    if (!L.bots.length && L.wait <= 0 && on) { const n = 3; for (let i = 0; i < n; i++) addBot(L, (-HALF + (i + rnd() * .7) * HALF * 2 / n) * 1); L.wait = 3; }
    L.wait -= dt; if (L.wait <= 0 && L.bots.length < 4) { if (!L.bots.some(b => Math.abs(b.g.position.x + L.dir * (HALF + 2)) < 6)) addBot(L); L.wait = 2.4 + rnd() * 3.4; }
    for (let i = L.bots.length - 1; i >= 0; i--) { const b = L.bots[i]; if (tug && tug.b === b) continue; b.stun -= dt; const sp = b.stun > 0 ? 0 : L.sp; b.g.position.x += L.dir * sp * dt; walk(b.g, T, sp ? 1 : 0); b.g.position.y = .34 + (b.stun > 0 ? Math.abs(Math.sin(b.stun * 12)) * .7 : 0); if (Math.abs(b.g.position.x) > HALF + 3) { canyon.remove(b.g); L.bots.splice(i, 1); } }
  }
}
// ---------- firing ----------
const muzzle = () => v3(hero.position.x - .9, 3.4, -1.3);
function fire() {
  if (mode !== "play" || view !== "hunt" || shot || tug) return; const d = Math.min(aimD, reach()); shot = { t: 0, dur: C.flight(d), from: muzzle(), to: v3(aimX, 1.3, -d), d, back: 0 }; hint("");
  snd(150, .22, "sawtooth", .1, 700); snd(90, .25, "square", .06, 40); buzz(20); shake = .25; burst(shot.from, ["#fff", "#ffd23f"], 8, 4);
}
function land() {
  let best = null, bd = 1e9; const p = shot.to, r = radius();
  for (const L of lanes) if (Math.abs(L.z - p.z) < r + 1.6) for (const b of L.bots) { const d = Math.hypot(b.g.position.x - p.x, (L.z - p.z) * .85); if (d < r + .55 && d < bd) { bd = d; best = { b, L, d }; } }
  if (!best) { S.missed++; shot.back = .001; burst(p, ["#c9b6a0", "#fff"], 10, 5); snd(180, .16, "square", .06, 70); let close = 1e9; for (const L of lanes) if (Math.abs(L.z - p.z) < 6) for (const b of L.bots) { const k = Math.abs(b.g.position.x - p.x); if (k < close) close = k; if (k < 8) b.stun = .5; } flash(close < r + 2.4 ? "SO CLOSE!" : "MISS", "", "#ffd9b0"); if (S.caught < 2) hint(TIP.lead, 6); return; }
  const perfect = best.d < r * .33, zone = best.L.zone; shot = null;
  tug = { b: best.b, L: best.L, perfect, zone, x0: best.b.g.position.x, z0: best.L.z, st: C.tug(C.weight(zone) / C.gripOf(S.up.grip), rnd), hold: false };
  flash(perfect ? "PERFECT!" : "GOT IT!", perfect ? "Double luck" : "", perfect ? "#ffe45c" : "#9dffb0"); snd(520, .1, "square", .08); snd(perfect ? 1040 : 780, .2, "square", .07, 0, .07); buzz(perfect ? [20, 40, 40] : 30); burst(best.b.g.position.clone().setY(2.4), ["#ffd23f", "#fff", "#ff4b4b"], 22, 8);
  $("tug").hidden = false; ui(); if (S.caught < 3) hint(""); const pb = $("pull"); pb.classList.remove("stop", "dn"); pb.textContent = "HOLD TO PULL";
}
function endTug(r) {
  const { b, L } = tug, at = b.g.position.clone(); $("tug").hidden = true; held = false; L.bots.splice(L.bots.indexOf(b), 1);
  if (r === "won") {
    const luck = C.luckOf(S.up.luck) * (tug.perfect ? 2 : 1) * (event > 0 ? 2 : 1), got = C.roll(b.id, luck, rnd); if (event > 0) got.f = Math.max(2, got.f); canyon.remove(b.g); S.caught++; S.best = Math.max(S.best, Math.round(-L.z)); show(got);
  } else { flash(r === "snap" ? "ROPE SNAPPED!" : "IT GOT AWAY!", r === "snap" ? "Let go when it turns red" : "Hold longer to pull it in", "#ff9aa5"); snd(300, .35, "sawtooth", .1, 60); buzz([60, 40, 60]); S.missed++; burst(at.setY(2), ["#fff2c4", "#ff4b4b"], 18, 8); b.run = 1.4; gone.push(b); shot = null; }
  tug = null; magnet.visible = true; ui(); save();
}
const gone = [];   // robots running away after they win
// ---------- what you caught ----------
const stage = new THREE.Group(); scene.add(stage); stage.position.set(-900, 0, 0); { const f = new THREE.Mesh(new THREE.CircleGeometry(4.4, 48), new THREE.MeshLambertMaterial({ color: "#6b4fa8" })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; stage.add(f); }
const rays = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { t: { value: 0 }, c: { value: new THREE.Color("#fff") } }, vertexShader: "varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform float t;uniform vec3 c;varying vec2 u;void main(){float a=atan(u.y,u.x),r=length(u);float s=smoothstep(.35,.65,sin(a*12.+t)*.5+.5);vec3 k=mix(c*.35,c*.75,s)*(1.-r*1.1);gl_FragColor=vec4(k,1.);}" })); rays.position.set(0, 3, -7); stage.add(rays);
function show(b, mixed) {
  $("flash").classList.remove("on");
  prize = { b, g: robot(b, 1.15), t: 0 }; prize.isNew = !S.found[C.key(b)]; S.found[C.key(b)] = 1; if (b.f > 0) burstAt = 1; stage.add(prize.g); prize.mixed = !!mixed; const rare = b.b ? { n: "NEW MIX", c: "#7dffcf" } : C.RAR[C.BY[b.a].rar], top = b.f >= 2 ? ["", "", "#ffcf3f", "#2dffab", "#ff6bf2"][b.f] : rare.c; rays.material.uniforms.c.value.set(top);
  mode = "got"; const full = S.work.length >= C.slots(S), low = full ? S.work.reduce((a, x) => C.income(x) < C.income(a) ? x : a) : null, swap = full && C.income(b) > C.income(low), bagOk = S.bag.length < C.BAG;
  $("got").innerHTML = `${prize.isNew ? '<div class="newb">NEW ROBOT!</div>' : ""}<div class="rar" style="color:${rare.c}">${rare.n}</div><h2>${C.name(b)}</h2><p>Earns ${C.short(C.income(b) * C.mult(S))} a second</p><div class="bt">${!full ? '<button class="buy" data-k="work">PUT TO WORK</button>' : swap ? `<button class="buy" data-k="swap">SWAP IN<small>for ${C.name(low)}</small></button>` : bagOk ? '<button class="buy" data-k="bag">KEEP<small>for mixing</small></button>' : ""}${full && swap && bagOk ? '<button class="buy" data-k="bag" style="background:#7ad7ff">KEEP<small>for mixing</small></button>' : ""}<button class="buy alt" data-k="sell">SELL<small>+${C.short(C.price(S, b))}</small></button></div>`;
  $("got").hidden = false; ui(); const good = b.f + b.s + (b.b ? 2 : C.BY[b.a].rar); tune(good > 3 ? [523, 659, 784, 1047, 1319, 1568] : good > 1 ? [523, 659, 784, 1047] : [523, 659, 784]); if (good > 3) buzz([40, 30, 40, 30, 90]);
  $("got").querySelectorAll("button").forEach(q => q.onclick = () => { const k = q.dataset.k, p = v3(0, 0, 0);
    if (k === "work") S.work.push(b); else if (k === "swap") { const i = S.work.indexOf(low); S.work[i] = b; if (S.bag.length < C.BAG) S.bag.push(low); else C.earn(S, C.price(S, low)); } else if (k === "bag") S.bag.push(b); else { C.earn(S, C.price(S, b)); snd(900, .1, "square", .07, 1500); }
    if (k !== "sell") snd(440, .14, "triangle", .1, 880); stage.remove(prize.g); const was = prize.mixed; prize = null; $("got").hidden = true; mode = "play"; shot = null; score(); goals(); save(); ui(); if (was) open("mix"); void p; });
}
let burstAt = 0;
const score = () => { try { const c = window.parent !== window && window.parent.Cloud, n = Object.keys(S.found).length; if (c && c.sb && c.user && n) c.sb.rpc("submit_score", { g: "magnet", s: n }).then(() => {}, () => {}); } catch (e) {} };
function goals() { const g = C.GOALS[S.goal]; if (!g || g.n(S) < g.to) return; C.earn(S, g.pay); S.goal++; flash("GOAL DONE!", `${g.t} · +${C.short(g.pay)} coins`, "#ffe45c"); tune([659, 784, 988, 1319]); save(); ui(); }
// ---------- pictures of robots for the menus ----------
const pics = new Map(); let picR;
function pic(b) {
  const k = `${b.a}|${b.b || ""}|${b.f}`; if (pics.has(k)) return pics.get(k);
  if (!picR) { const rt = new THREE.WebGLRenderTarget(144, 144, { samples: 4, colorSpace: THREE.SRGBColorSpace }), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, 1, .1, 50), d = new THREE.DirectionalLight("#fff3dd", 2.6); d.position.set(3, 5, 7); d.intensity = 1.9; s.add(new THREE.HemisphereLight("#fff", "#8d6fae", 1.25), d); picR = { rt, s, c, buf: new Uint8Array(144 * 144 * 4) }; }
  const g = robot({ ...b, s: 0 }), h = g.userData.tall; g.rotation.y = .4; picR.s.add(g); picR.c.position.set(0, h * .56, h * 2.05 + 1.1); picR.c.lookAt(0, h * .5, 0);
  const a = R.getClearAlpha(), t = R.getRenderTarget(), sh = R.shadowMap.enabled; R.setClearAlpha(0); R.shadowMap.enabled = false; R.setRenderTarget(picR.rt); R.clear(); R.render(picR.s, picR.c); R.readRenderTargetPixels(picR.rt, 0, 0, 144, 144, picR.buf); R.setRenderTarget(t); R.setClearAlpha(a); R.shadowMap.enabled = sh; picR.s.remove(g);
  const c = document.createElement("canvas"); c.width = c.height = 144; const x = c.getContext("2d"), im = x.createImageData(144, 144), lut = pic.lut || (pic.lut = Array.from({ length: 256 }, (_, i) => Math.min(255, Math.round(255 * Math.pow(i / 255, 1 / 2.2)))));
  for (let y = 0; y < 144; y++) for (let q = 0; q < 144; q++) { const i = ((143 - y) * 144 + q) * 4, j = (y * 144 + q) * 4; im.data[j] = lut[picR.buf[i]]; im.data[j + 1] = lut[picR.buf[i + 1]]; im.data[j + 2] = lut[picR.buf[i + 2]]; im.data[j + 3] = picR.buf[i + 3]; }
  x.putImageData(im, 0, 0); const url = c.toDataURL(); pics.set(k, url); return url;
}
const cell = (b, attr = "", cls = "") => `<button class="cell ${cls}" ${attr}>${b.f ? `<i style="background:${["", "#cfe0f5", "#ffcf3f", "#2dffab", "linear-gradient(90deg,#f55,#ff5,#5f5,#5ff,#f5f)"][b.f]}"></i>` : ""}<img src="${pic(b)}" alt="">${C.name(b)}<small>${C.short(C.income(b) * C.mult(S))}/s</small></button>`;
// ---------- menus ----------
const TABS = [["hunt", "HUNT", "#ff6b6b"], ["work", "WORK", "#ffb52e"], ["up", "BOOST", "#45e07b"], ["mix", "MIX", "#5ad1ff"], ["book", "BOOK", "#c79bff"]];
$("tabs").innerHTML = TABS.map(t => `<button data-t="${t[0]}" style="--c:${t[2]}">${ico(t[0])}${t[1]}<em></em></button>`).join("");
$("tabs").querySelectorAll("button").forEach(b => b.onclick = () => { snd(620, .06, "square", .05); if (mode !== "play" || shot || tug) return; b.dataset.t === tab || b.dataset.t === "hunt" ? close() : open(b.dataset.t); });
$("shX").onclick = () => { snd(500, .06, "square", .05); close(); };
function close() { tab = ""; view = "hunt"; sel = []; $("sheet").hidden = true; ui(); }
function open(t) { $("flash").classList.remove("on"); tab = t; view = t === "work" ? "shop" : "hunt"; $("sheet").hidden = false; $("body").scrollTop = 0; hint(""); draw(); ui(); }
function draw() {
  const B = $("body"), keep = B.scrollTop; $("shT").textContent = { work: "Workshop", up: "Boosts", mix: "Robot mixer", book: "Robot book" }[tab]; $("sheet").style.maxHeight = tab === "work" ? "min(38vh,340px)" : "";
  if (tab === "up") {
    const over = C.canOver(S);
    B.innerHTML = (over ? `<div class="row" style="background:#7a1fd0"><div class="ic" style="background:#ff6bf2">${ico("luck")}</div><div class="x"><b>OVERDRIVE</b><small>Start again with +100% coins forever. You keep your robot book. Your coins, upgrades and robots go.</small></div><button class="buy alt" id="ovr">GO</button></div>` : "") +
      Object.entries(C.UP).map(([k, u], i) => { const c = C.upCost(S, k), l = S.up[k], top = c === Infinity; return `<div class="row"><div class="ic" style="background:${["#ff8f5a", "#ffd23f", "#ff6b6b", "#c79bff", "#5ad1ff"][i]}">${ico(k)}</div><div class="x"><b>${u.n}</b><small>${u.d}<br>${u.show(l)}${top ? "" : ` → ${u.show(l + 1)}`}</small></div><button class="buy" data-u="${k}" ${top || S.coins < c ? "disabled" : ""}>${top ? "MAX" : C.short(c)}</button></div>`; }).join("");
    B.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { if (!C.buy(S, b.dataset.u)) return; snd(500, .12, "square", .08, 1000); snd(1000, .16, "triangle", .08, 0, .08); buzz(15); if (b.dataset.u === "reach") aimD = Math.max(aimD, Math.min(reach() - 2, aimD + 10)); goals(); save(); draw(); ui(); });
    const o = $("ovr"); if (o) o.onclick = () => { if (!o.dataset.s) { o.dataset.s = 1; o.textContent = "SURE?"; return; } C.overdrive(S); shown = 0; aimD = 22; clearLanes(); close(); flash("OVERDRIVE!", `Coins x${C.mult(S)} from now on`, "#ff9bf6"); tune([392, 523, 659, 784, 1047, 1319, 1568, 2093]); goals(); save(); ui(); };
  } else if (tab === "work") {
    const n = C.slots(S);
    B.innerHTML = `<div class="grid">${S.work.map((b, i) => cell(b, `data-w="${i}"`)).join("")}${Array.from({ length: Math.max(0, n - S.work.length) }, () => '<div class="cell empty">Empty spot</div>').join("")}</div>${S.bag.length ? `<p><b class="t">In your bag (${S.bag.length}/${C.BAG})</b></p><div class="grid">${S.bag.map((b, i) => cell(b, `data-b="${i}"`)).join("")}</div>` : ""}<p>Tap a robot to move it or sell it.</p>`;
    B.querySelectorAll("[data-w],[data-b]").forEach(q => q.onclick = () => one(q.dataset.w != null ? "work" : "bag", +(q.dataset.w ?? q.dataset.b)));
  } else if (tab === "mix") {
    const all = [...S.bag.map((b, i) => ["bag", i, b]), ...S.work.map((b, i) => ["work", i, b])].filter(x => !x[2].b), [x, y] = sel, ok = C.canMix(x, y), out = ok && C.mix(x, y), cost = ok ? C.mixCost(x, y) * C.mult(S) : 0;
    B.innerHTML = `<div class="mixr">${x ? cell(x) : '<div class="cell empty">Head</div>'}+${y ? cell(y) : '<div class="cell empty">Body</div>'}=${out ? cell(out) : '<div class="cell empty">?</div>'}</div>${ok ? `<button class="buy wide" id="doMix" ${S.coins < cost ? "disabled" : ""}>MIX FOR ${C.short(cost)}</button><p style="margin-top:8px">A mix earns more than both robots together, and takes one spot instead of two.</p>` : `<p>${all.length < 2 ? "Catch at least two different robots, then mix them here." : "Pick two different robots. The first gives the head, the second gives the body."}</p>`}<div class="grid">${all.map((q, i) => cell(q[2], `data-m="${i}"`, sel.includes(q[2]) ? "sel" : "")).join("")}</div>`;
    B.querySelectorAll("[data-m]").forEach(q => q.onclick = () => { const b = all[+q.dataset.m][2]; snd(560, .05, "square", .05); if (sel.includes(b)) sel = sel.filter(z => z !== b); else { if (sel.length > 1) sel = [sel[1]]; if (sel[0] && sel[0].a === b.a) sel = []; sel.push(b); } draw(); });
    const m = $("doMix"); if (m) m.onclick = () => { if (S.coins < cost) return; S.coins -= cost; S.work = S.work.filter(b => b !== x && b !== y); S.bag = S.bag.filter(b => b !== x && b !== y); S.mixes++; sel = []; close(); snd(120, .5, "sawtooth", .1, 900); show(out, true); };
  } else if (tab === "book") {
    const n = Object.keys(S.found).length, mixes = Object.keys(S.found).filter(k => k.includes("+"));
    B.innerHTML = `<p><b class="t">${n} of ${C.TOTAL} discovered</b><br>24 robots to catch, and every pair makes two mixes. Best catch: ${S.best} m.</p>` + C.ZONES.map((z, i) => `<p><b class="t" style="color:${z.c}">${z.name}</b></p><div class="grid">${C.BOTS.filter(b => b.zone === i).map(b => S.found[b.id] ? cell({ a: b.id, s: 0, f: 0 }) : `<div class="cell no"><img src="${pic({ a: b.id, s: 0, f: 0 })}" alt="">???<small style="color:${C.RAR[b.rar].c}">${C.RAR[b.rar].n}</small></div>`).join("")}</div>`).join("") + (mixes.length ? `<p><b class="t" style="color:#7dffcf">Your mixes</b></p><div class="grid">${mixes.slice(-60).reverse().map(k => { const [a, b] = k.split("+"); return cell({ a, b, s: 0, f: 0 }); }).join("")}</div>` : "");
  }
  B.scrollTop = tab === "mix" && sel.length > 1 ? 0 : keep;
}
function one(from, i) {
  const b = S[from][i]; if (!b) return draw(); const room = from === "bag" ? S.work.length < C.slots(S) : S.bag.length < C.BAG, B = $("body");
  B.innerHTML = `<div style="display:flex;gap:14px;align-items:center;margin-bottom:10px"><img src="${pic(b)}" alt="" style="width:120px"><div><h2 style="font-size:24px">${C.name(b)}</h2><p style="margin:4px 0 0">Earns ${C.short(C.income(b) * C.mult(S))} a second${b.b ? `<br>${C.BY[b.a].name} + ${C.BY[b.b].name}` : ""}</p></div></div><div style="display:flex;gap:8px"><button class="buy" style="flex:1" id="mv" ${room ? "" : "disabled"}>${from === "bag" ? (room ? "PUT TO WORK" : "SPOTS FULL") : room ? "PUT IN BAG" : "BAG FULL"}</button><button class="buy alt" style="flex:1" id="sl">SELL +${C.short(C.price(S, b))}</button></div><button class="buy wide" style="background:#ffffff24;color:#fff;margin-top:8px" id="bk">BACK</button>`;
  $("mv").onclick = () => { S[from].splice(i, 1); S[from === "bag" ? "work" : "bag"].push(b); snd(440, .12, "triangle", .09, 800); save(); draw(); ui(); }; $("sl").onclick = () => { S[from].splice(i, 1); C.earn(S, C.price(S, b)); snd(900, .1, "square", .07, 1500); save(); draw(); ui(); }; $("bk").onclick = () => draw();
}
// ---------- the numbers on screen ----------
const Z = $("depth"); Z.innerHTML = C.ZONES.map((z, i) => `<button data-z="${i}" style="background:${z.c}" aria-label="${z.name}">${i + 1}</button>`).join("") + '<div id="mark"></div>';
Z.querySelectorAll("button").forEach(b => b.onclick = () => { const d = C.laneZ(+b.dataset.z * 3); if (d > reach()) { const need = Math.ceil((d - 40) / 10); flash(C.ZONES[+b.dataset.z].name, `Boost Reach to ${C.reachOf(need)} m to get here`, C.ZONES[+b.dataset.z].c); snd(200, .14, "square", .06, 120); return; } aimD = d; snd(700, .06, "square", .05); });
function ui() {
  const hunt = mode === "play" && view === "hunt" && !tug; $("tabs").hidden = mode !== "play" || !!tug; Z.hidden = !hunt || !!tab; $("goal").hidden = mode !== "play" || !!tab || !!tug;
  $("tabs").querySelectorAll("button").forEach(b => { const t = b.dataset.t; b.classList.toggle("on", t === (tab || "hunt")); const n = t === "up" ? Object.keys(C.UP).filter(k => C.upCost(S, k) <= S.coins).length : t === "work" ? Math.min(S.bag.length, C.slots(S) - S.work.length) : 0; b.querySelector("em").textContent = n > 0 ? n : ""; });
  Z.querySelectorAll("button").forEach(b => { const no = C.laneZ(+b.dataset.z * 3) > reach(); b.classList.toggle("no", no); b.innerHTML = no ? ico("lock") : +b.dataset.z + 1; });
  const g = C.GOALS[S.goal]; if (g) $("goal").innerHTML = `${g.t} <span>+${C.short(g.pay)}</span><div><i style="width:${clamp(g.n(S) / g.to * 100, 0, 100)}%"></i></div>`; else $("goal").hidden = true;
  $("mute").innerHTML = ico(quiet ? "off" : "on"); spotsNow(); nums();
}
let shown = 0; const nums = () => { $("cN").textContent = C.short(shown); $("cR").textContent = `${C.short(C.rate(S))} a second${S.over ? ` · x${C.mult(S)}` : ""}`; };
$("mute").onclick = () => { quiet = !quiet; try { localStorage.setItem("drex-magnet-mute", quiet ? "1" : "0"); } catch (e) {} $("mute").innerHTML = ico(quiet ? "off" : "on"); snd(660, .08); };
function spotsNow() { spots.forEach((s, i) => { const b = S.work[i]; s.pad.visible = i < C.slots(S); if (s.bot === b) return; if (s.g) shop.remove(s.g); s.bot = b; s.g = null; if (b) { s.g = robot(b, .82); s.g.position.copy(s.pad.position).setY(.76); shop.add(s.g); } }); }
const clearLanes = () => lanes.forEach(L => { L.bots.forEach(b => canyon.remove(b.g)); L.bots = []; L.wait = 0; });
// ---------- fingers, mouse and keys ----------
cv.addEventListener("pointerdown", e => { if (mode !== "play") return; if (tug) { held = true; return; } if (tab) { close(); return; } if (shot || dragging) return; dragging = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} if (S.caught < 2) hint(TIP.aim); });
cv.addEventListener("pointermove", e => { if (!dragging || e.pointerId !== dragging.id) return; const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y, k = Math.min(innerWidth, 520); dragging.x = e.clientX; dragging.y = e.clientY; aimX = clamp(aimX + dx * 30 / k, -HALF + 2, HALF - 2); aimD = clamp(aimD * Math.exp(-dy * .0042) - dy * .02, 14, Math.min(C.laneZ(C.LANES - 1) + 6, reach() + 24)); });
const up = e => { if (tug) held = false; if (dragging && (!e || e.pointerId === dragging.id)) { const c = e && e.type === "pointercancel"; dragging = null; if (!c) fire(); } }; cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
const pb = $("pull"); pb.addEventListener("pointerdown", e => { e.preventDefault(); held = true; try { pb.setPointerCapture(e.pointerId); } catch (x) {} }); for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) pb.addEventListener(k, () => held = false);
const keys = {}; addEventListener("keydown", e => { if (e.target.closest && e.target.closest("button") && /Enter| /.test(e.key) && !tug) return; keys[e.key] = 1; if (/Arrow| /.test(e.key)) e.preventDefault(); if (e.key === " " && !e.repeat) tug ? held = true : fire(); if (e.key === "Escape" && tab) close(); }); addEventListener("keyup", e => { delete keys[e.key]; if (e.key === " ") held = false; });
document.addEventListener("contextmenu", e => e.preventDefault()); addEventListener("blur", () => { held = false; for (const k in keys) delete keys[k]; });
// ---------- labels over robots ----------
const labs = Array.from({ length: 5 }, () => { const d = document.createElement("div"); d.className = "lab"; $("labs").appendChild(d); return d; }), tmp = v3(0, 0, 0);
function label(d, p, html, c) { tmp.copy(p).project(cam); if (tmp.z > 1 || Math.abs(tmp.x) > 1.05 || Math.abs(tmp.y) > 1.05) { d.style.opacity = 0; return; } if (d.dataset.h !== html) { d.innerHTML = html; d.dataset.h = html; } d.style.color = c; d.style.opacity = 1; d.style.transform = `translate(${((tmp.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - tmp.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%)`; }
// ---------- every frame ----------
const Q = new THREE.Quaternion(), UPV = v3(0, 1, 0), dv = v3(0, 0, 0); let slow = 0, frames = 0, last = 0, uiT = 0, saveT = 0;
function ropeTo(a, b) { dv.subVectors(b, a); const l = dv.length(); rope.visible = l > .5; rope.position.copy(a).addScaledVector(dv, .5); rope.scale.set(1, l, 1); rope.quaternion.setFromUnitVectors(UPV, dv.normalize()); }
function step(dt) {
  T += dt; shimmer(T); sky.position.copy(cam.position);
  const r = C.rate(S) * dt; if (mode !== "start") C.earn(S, r); shown = Math.abs(S.coins - shown) < 1 ? S.coins : lerp(shown, S.coins, Math.min(1, dt * 9)); if (shown < 0) shown = 0;
  if (mode === "play" || mode === "start") { const k = 26 * dt; if (keys.ArrowLeft) aimX = clamp(aimX - k, -20, 20); if (keys.ArrowRight) aimX = clamp(aimX + k, -20, 20); if (keys.ArrowUp) aimD = Math.min(reach() + 24, 366, aimD * (1 + dt)); if (keys.ArrowDown) aimD = Math.max(14, aimD * (1 - dt)); if (view === "hunt" || tug) belt(dt); }
  if (hintT > 0 && (hintT -= dt) <= 0) hint("");
  // gold rush: for 25 seconds every robot walking in is gold
  if (mode === "play" && S.caught > 4 && !tab) { if (event > 0) { if ((event -= dt) <= 0) { hint("Gold Rush over", 2); eventNext = 170 + rnd() * 90; } else if (hintT <= 0) hint(`GOLD RUSH! ${Math.ceil(event)}s`); } else if ((eventNext -= dt) <= 0) { event = 25; hint(""); flash("GOLD RUSH!", "Every robot is gold for 25 seconds", "#ffd23f"); tune([784, 988, 1175, 1568, 1175, 1568], .08, .1); clearLanes(); } }
  // the shot
  const lead = hero.position; if (dragging || mode === "start") lead.x = lerp(lead.x, aimX * .16, dt * 5); hero.rotation.y = Math.PI + Math.atan2(-(aimX - lead.x), Math.min(aimD, 60)) * 1; heroGun.rotation.x = -.12 - Math.min(aimD, 200) * .0016; hero.userData.head.rotation.z = Math.sin(T * 2) * .04;
  const M = muzzle(); limit.position.z = -reach() - 3.4; limit.visible = aimD > reach() - 34 && mode === "play" && S.up.reach < 32;
  const far = aimD > reach(), rr = radius(); ring.position.set(aimX, .5, -Math.min(aimD, reach())); ring.scale.setScalar(rr * (1 + Math.sin(T * 6) * .02)); ring.visible = mode === "play" && view === "hunt" && !tug && !shot && !tab; ringM.color.set(far ? "#ff5b6b" : "#fff"); ring.userData.fill.color.set(far ? "#ff5b6b" : "#ffe45c");
  if (shot) {
    if (!shot.back) { shot.t += dt; const k = Math.min(1, shot.t / shot.dur); magnet.position.lerpVectors(shot.from, shot.to, k); magnet.position.y += Math.sin(k * Math.PI) * (2.4 + shot.d * .075); magnet.rotation.set(-1.571 - .7 * (1 - 2 * k) * -1, 0, Math.sin(k * 14) * .15); magnet.scale.setScalar(rr * .62 * clamp(magnet.position.distanceTo(cam.position) / 17, .22, 1)); if (k >= 1) land(); }
    else { shot.back += dt / .32; magnet.position.lerpVectors(shot.to, M, Math.min(1, shot.back)); if (shot.back >= 1) { shot = null; ui(); } }
    if (shot) { rope.visible = true; ropeTo(M, magnet.position); }
  } else if (tug) {
    const g = tug.st, b = tug.b.g, was = g.yank > 0, res = C.tugStep(g, held, dt, rnd), k = clamp((g.p - .14) / .86, 0, 1), y = g.yank > 0; tug.k = lerp(tug.k ?? 0, k, Math.min(1, dt * 10));
    if (y && !was) { snd(240, .16, "sawtooth", .09, 420); buzz(35); } if (held && rnd() < dt * 9) snd(110 + g.p * 260, .05, "square", .035);
    b.position.x = lerp(tug.x0, M.x, tug.k) + Math.sin(T * (y ? 44 : 14)) * (y ? .32 : .07); b.position.z = lerp(tug.z0, -7, tug.k); b.position.y = .34 + (y ? Math.abs(Math.sin(T * 24)) * .5 : 0); walk(b, T, y ? 2.4 : 1.4); b.rotation.y = Math.sin(T * 9) * .25 + (y ? Math.PI * .85 : 0); b.rotation.x = held ? .16 : -.05;
    magnet.position.set(b.position.x, b.position.y + b.userData.tall + .5, b.position.z + .2); magnet.rotation.set(Math.PI, 0, Math.sin(T * 20) * .1); magnet.scale.setScalar(rr * .5); ropeTo(M, magnet.position); rope.material.color.set(g.s > .75 ? "#ff4b4b" : g.s > .45 ? "#ffb52e" : "#fff2c4");
    $("pb").firstElementChild.style.width = clamp(g.p * 100, 0, 100) + "%"; $("sb").firstElementChild.style.cssText = `width:100%;clip-path:inset(0 ${100 - clamp(g.s * 100, 0, 100)}% 0 0)`; const stop = y || g.s > .72; pb.classList.toggle("stop", stop); pb.classList.toggle("dn", held); const tx = y ? "LET GO!" : g.s > .72 ? "EASE OFF!" : "HOLD TO PULL"; if (pb.textContent !== tx) pb.textContent = tx; if (g.s > .72) shake = Math.max(shake, .12);
    if (res) { b.rotation.x = 0; endTug(res); }
  } else { rope.visible = false; magnet.position.copy(M).add(v3(0, .15, -.9)); magnet.rotation.set(-1.571, 0, 0); magnet.scale.setScalar(1.05 + S.up.size * .05); }
  for (let i = gone.length - 1; i >= 0; i--) { const b = gone[i]; b.run -= dt; b.g.position.z -= 26 * dt; b.g.rotation.y = Math.PI; walk(b.g, T, 2.4); if (b.run <= 0) { canyon.remove(b.g); gone.splice(i, 1); } }
  // sparks
  for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.t -= dt; p.vy -= 20 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.t <= 0) ps.splice(i, 1); }
  for (let i = 0; i < PMAX; i++) { const p = ps[i]; mt.makeRotationY(T * 6 + i); if (p) { mt.scale(dv.setScalar(p.s * Math.min(1, p.t * 2.4))); mt.setPosition(p.x, p.y, p.z); pg.setColorAt(i, cc.set(p.c)); } else mt.makeScale(0, 0, 0); pg.setMatrixAt(i, mt); } pg.instanceMatrix.needsUpdate = true; if (pg.instanceColor) pg.instanceColor.needsUpdate = true;
  camera(dt); labels(dt); if (!Z.hidden) $("mark").style.bottom = clamp((aimD - 10) / 360 * 100, 0, 99) + "%";
  if ((uiT -= dt) <= 0) { uiT = .25; nums(); if (mode === "play") { goals(); const n = Object.keys(C.UP).filter(k => C.upCost(S, k) <= S.coins).length; if (n !== uiN) { uiN = n; ui(); if (tab === "up") draw(); } } } else if (Math.abs(shown - S.coins) > 1 || r > 5) $("cN").textContent = C.short(shown);
  if ((saveT -= dt) <= 0) { saveT = 5; if (mode !== "start") save(); }
}
const mt = new THREE.Matrix4(), cc = new THREE.Color(); let uiN = -1;
function camera(dt) {
  const tall = innerHeight > innerWidth, f = tall ? 66 : 50; let P, L, k = Math.min(1, dt * 7), air = 0;
  if (mode === "got" && prize) {
    prize.t += dt; const h = prize.g.userData.tall, w = tall ? 1 : .8; walk(prize.g, T, 0); prize.g.rotation.y = .35 + Math.sin(T * .8) * .5; const s = prize.g.userData.s * (prize.t < .45 ? Math.min(1, prize.t / .3) * (1 + Math.sin(prize.t * 9) * .18) : 1); prize.g.scale.setScalar(s); prize.g.position.y = Math.abs(Math.sin(T * 3)) * .12; rays.material.uniforms.t.value = T * .8;
    P = v3(-900, h * .62 + .5, h * 1.55 * w + 4.2); L = v3(-900, h * (tall ? .3 : .2), 0); k = 1; air = -1; if (burstAt) { burstAt = 0; burst(v3(-900, 2, 1), ["#ffd23f", "#fff", "#ff6bf2", "#51f0ff"], 60, 11); }
  } else if (view === "shop") { P = v3(900 + Math.sin(T * .3) * 1.5, tall ? 13 : 9, tall ? 21 : 15); L = v3(900, tall ? -3.5 : -1.5, tall ? 0 : -1); k = Math.abs(cam.position.x - 900) > 200 ? 1 : k; air = -2; }
  else {
    let d = Math.min(aimD, reach() + 6), x = aimX; if (mode === "start") { d = 24 + Math.sin(T * .25) * 3; x = Math.sin(T * .4) * 5; } if (tug) { d = Math.max(16, lerp(-tug.z0, 12, tug.k ?? 0)); x = tug.b.g.position.x; } else if (shot) { const m = magnet.position; if (!shot.back) { d = lerp(Math.min(20, d), d, clamp(-m.z / shot.d, 0, 1)) ; d = Math.max(d, aimD * .98); } x = lerp(aimX, m.x, .2); }
    const b = 19 + d * .008; P = v3(x * .82, 8.8 + Math.min(d, 200) * .005, -d + b); L = v3(x * .94, 2, -d - 4); if (d < 34) { P.z = Math.max(P.z, 8.6 - (d - 18) * .3); } if (Math.abs(cam.position.x) > 200) k = 1; air = C.zoneAt(d);
  }
  camP.lerp(P, k); camL.lerp(L, k); if (k === 1) { camP.copy(P); camL.copy(L); } cam.position.copy(camP); if (shake > 0) { shake -= dt; cam.position.x += (rnd() - .5) * shake * 1.6; cam.position.y += (rnd() - .5) * shake * 1.6; } cam.lookAt(camL); if (cam.fov !== f) { cam.fov = f; cam.updateProjectionMatrix(); }
  sun.target.position.set(camL.x, 0, camL.z + 4); sun.position.set(camL.x - 26, 46, camL.z + 30); const a = AIR[Math.max(0, air)], u = sky.material.uniforms, q = Math.min(1, dt * 3); u.a.value.lerp(cc.set(a[0]), q); u.b.value.lerp(cc.set(a[1]), q); scene.fog.color.copy(u.b.value); sky.visible = air >= 0; scene.fog.near = air < 0 ? 400 : 60; scene.fog.far = air < 0 ? 800 : 210;
  for (const [m, q] of gates) m.visible = q.visible = m.position.z < cam.position.z - 44;   // a gate you have reached gets out of the way
  canyon.visible = air >= 0; shop.visible = view === "shop"; stage.visible = mode === "got"; if (view === "shop") spots.forEach((s, i) => { if (!s.g) return; walk(s.g, T, 0); s.g.position.y = .76 + Math.max(0, Math.sin(T * 5 + i * 1.7)) * .28; s.g.rotation.y = .2 + Math.sin(T + i) * .4; });
}
function labels() {
  let n = 0; if (mode === "play" && view === "hunt" && !tab && !shot && !tug) { const near = []; for (const L of lanes) if (Math.abs(-L.z - aimD) < 15) for (const b of L.bots) near.push([Math.hypot(b.g.position.x - aimX, L.z + aimD), b]); near.sort((a, b) => a[0] - b[0]); for (const [, b] of near.slice(0, 4)) { const q = C.BY[b.id], c = C.RAR[q.rar]; label(labs[n++], dv.copy(b.g.position).setY(b.g.userData.tall + .9), `${b.f ? "GOLD " : ""}${S.found[b.id] ? q.name : "???"}<small>${c.n}</small>`, b.f ? "#ffd23f" : c.c); } }
  if (mode === "play" && view === "hunt" && !tab && !tug && aimD > reach()) label(labs[n++], dv.copy(ring.position).setY(3.6), "TOO FAR<small>Boost your Reach</small>", "#ff8a95");
  for (; n < labs.length; n++) labs[n].style.opacity = 0;
}
function size() { const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio || 1, shadowLow ? 1.25 : 2)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener("resize", size);
function loop(t) {
  requestAnimationFrame(loop); if (document.hidden || window.__stop) { last = t; return; } const dt = Math.min(.05, (t - last) / 1000 || .016); if (t - last > 34) slow++; last = t; step(dt); R.render(scene, cam);
  if (++frames === 150) { if (slow > 95 && !shadowLow) { shadowLow = true; R.shadowMap.enabled = false; sun.castShadow = false; Object.values(materials).forEach(m => m.needsUpdate = true); scene.traverse(o => { if (o.material && !Array.isArray(o.material)) o.material.needsUpdate = true; }); size(); } slow = frames = 0; }   // slower phones: no shadows, fewer dots
}
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (mode !== "start") save(); hid = Date.now(); held = false; dragging = null; } else if (hid && mode !== "start") { const n = C.away(S, (Date.now() - hid) / 1000); hid = 0; if (n > 1) C.earn(S, n); } }); let hid = 0; addEventListener("pagehide", () => { if (mode !== "start") save(); });
$("go").onclick = () => {
  $("start").hidden = true; $("top").hidden = false; mode = "play"; snd(520, .1, "square", .07); snd(780, .16, "square", .07, 0, .08); const n = S.at ? C.away(S, (Date.now() - S.at) / 1000) : 0; if (n >= 5) { C.earn(S, n); flash("WELCOME BACK!", `Your robots made ${C.short(n)} coins`, "#ffe45c"); } if (S.caught < 2) hint(TIP.aim); S.at = Date.now(); ui();
};
// for tests: tools/magnet/play.py
window.MG = { C, get S() { return S; }, set S(x) { S = C.load(x); clearLanes(); ui(); }, get mode() { return mode; }, get tug() { return tug; }, get shot() { return shot; }, lanes, step, draw: () => R.render(scene, cam), aim: (x, d) => { aimX = x; aimD = d; }, fire, hold: x => held = x, open, close, show, info: () => R.info.render, reach, event: () => { eventNext = 0; S.caught = Math.max(5, S.caught); }, pic, ui };
size(); ui(); const fonts = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('40px "Lilita One"'), new Promise(r => setTimeout(r, 1500))]).catch(() => {}) : Promise.resolve();
fonts.then(() => { step(.016); $("go").disabled = false; $("go").textContent = S.caught ? "KEEP PLAYING" : "PLAY"; requestAnimationFrame(loop); });
