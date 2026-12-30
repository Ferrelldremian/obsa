// Barcode Beasts: the shop. One aisle with full shelves, a checkout belt down the middle where beasts hatch, pose and fight, and a freezer at the back.
import * as THREE from "../../vendor/three.module.min.js";
import { mass, stripes, square } from "./beasts.js";
const V = THREE.Vector3, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export function world(cv) {
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const s = new THREE.Scene(), AIR = "#cfe8df"; s.background = new THREE.Color(AIR); s.fog = new THREE.Fog(AIR, 15, 34);
  const cam = new THREE.PerspectiveCamera(38, 1, .1, 60), hemi = new THREE.HemisphereLight("#ffffff", "#c7b79a", 2), sun = new THREE.DirectionalLight("#fffaf0", 2.3); s.add(hemi, sun, sun.target);
  sun.position.set(3.5, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 6, bottom: -6, near: 1, far: 22 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .75, ...o }), put = (g, m, x, y, z, to = s) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); to.add(o); return o; }, box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const tex = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const Y0 = -1.5;
  // floor: shop lino in two greens
  const lino = tex(128, 128, x => { x.fillStyle = "#e9efe4"; x.fillRect(0, 0, 128, 128); x.fillStyle = "#a9cdb9"; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }); lino.repeat.set(9, 16); const fl = put(new THREE.PlaneGeometry(22, 40), M("#fff", { map: lino, roughness: .45 }), 0, Y0, -8); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  // checkout belt: its top is y = 0, where every beast stands
  const rub = tex(64, 128, x => { x.fillStyle = "#23262d"; x.fillRect(0, 0, 64, 128); x.fillStyle = "#30343d"; x.fillRect(0, 0, 64, 10); x.fillRect(0, 64, 64, 10); }); rub.repeat.set(1, 14);
  const belt = put(new THREE.PlaneGeometry(3.5, 19), M("#fff", { map: rub, roughness: .85 }), 0, 0, -4); belt.rotation.x = -Math.PI / 2; belt.receiveShadow = true;
  put(box(4.1, 1.5, 19), M("#0b7a4b"), 0, Y0 + .74, -4); put(box(4.14, .22, 19.02), M("#ffd60a"), 0, -.62, -4); for (const i of [-1, 1]) { const q = put(box(.32, .16, 19.04), M("#c9d3d8", { roughness: .3, metalness: .35 }), i * 1.92, .02, -4); q.receiveShadow = true; }
  // shelves with packets and tins
  const H = [-1.2, -.1, 1.0, 2.1], COL = ["#e3002b", "#ffd60a", "#1f74d6", "#0b7a4b", "#ff7a1f", "#8b3dcc", "#f6f1e4", "#18a7a0", "#ff6fa5", "#7a4a22"].map(c => new THREE.Color(c)), R = BB.rng(955);
  const boxes = [], tins = []; for (const side of [-1, 1]) { const x = side * 3.75; put(box(.12, 6, 21), M("#8fb7a5"), x + side * .65, 1.4, -5.5); H.forEach(h => { put(box(1.3, .09, 21), M("#eef3f0"), x, h, -5.5); const rail = put(box(.05, .2, 21), M("#ffd60a"), x - side * .66, h - .02, -5.5); rail.receiveShadow = false; for (let z = 4.6; z > -15.6;) { const tin = R() < .35, w = tin ? .42 : .34 + R() * .4, ht = tin ? .5 + R() * .12 : .5 + R() * .42, c = COL[Math.floor(R() * COL.length)], n = 1 + Math.floor(R() * 3); for (let k = 0; k < n && z > -15.6; k++) { (tin ? tins : boxes).push([x - side * (.28 + R() * .06), h + ht / 2 + .05, z - w / 2, w * .94, ht, c]); z -= w; } z -= R() < .12 ? .5 : .03; } }); }
  const m4 = new THREE.Matrix4(), band = tex(64, 64, x => { x.fillStyle = "#fff"; x.fillRect(0, 0, 64, 64); x.fillStyle = "#ffffff"; x.fillRect(0, 0, 64, 64); x.fillStyle = "#0003"; x.fillRect(0, 40, 64, 10); x.fillStyle = "#0000001c"; x.fillRect(12, 12, 40, 18); });
  for (const [L, g] of [[boxes, box(1, 1, 1)], [tins, new THREE.CylinderGeometry(.5, .5, 1, 14)]]) { const I = new THREE.InstancedMesh(g, M("#fff", { map: band, roughness: .55 }), L.length); L.forEach(([x, y, z, w, h, c], i) => { m4.makeScale(L === tins ? w : .5, h, w).setPosition(x, y, z); I.setMatrixAt(i, m4); I.setColorAt(i, c); }); s.add(I); }
  // the freezer at the end and strip lights
  put(box(14, 8, .3), M("#bfe0ea"), 0, 2.2, -16.4); for (let i = -2; i < 3; i++) { put(box(1.75, 3.6, .1), new THREE.MeshBasicMaterial({ color: "#eafaff" }), i * 1.95, .9, -16.2); put(box(.09, 1.1, .16), M("#8fa3ad"), i * 1.95 + .72, .9, -16.08); }
  for (let i = 0; i < 4; i++) put(box(2.4, .08, .5), new THREE.MeshBasicMaterial({ color: "#ffffff" }), 0, 6.4, -i * 4.4 - 1);
  // the sign over the aisle
  const sg = document.createElement("canvas"); sg.width = 768; sg.height = 256; const sgT = new THREE.CanvasTexture(sg); sgT.colorSpace = THREE.SRGBColorSpace; const sign = put(box(4.4, 1.46, .1), [M("#075e39"), M("#075e39"), M("#075e39"), M("#075e39"), new THREE.MeshBasicMaterial({ map: sgT }), M("#075e39")], 0, 2.2, -7.5); for (const i of [-1, 1]) put(box(.04, 3, .04), M("#89979d"), i * 1.7, 4.4, -7.5);
  function label(a, b) { const x = sg.getContext("2d"); x.fillStyle = "#0b7a4b"; x.fillRect(0, 0, 768, 256); x.strokeStyle = "#fff"; x.lineWidth = 8; x.strokeRect(16, 16, 736, 224); x.fillStyle = "#fff"; x.textAlign = "center"; x.font = '800 116px "Barlow Condensed","Arial Narrow",sans-serif'; x.fillText(a, 384, b ? 128 : 166, 690); if (b) { x.fillStyle = "#ffd60a"; x.font = '700 72px "Barlow Condensed","Arial Narrow",sans-serif'; x.fillText(b, 384, 210, 690); } sgT.needsUpdate = true; }
  // the cardboard box a beast comes in
  function parcel(b) {
    const g = new THREE.Group(), card = M("#c8955a", { roughness: .9 }), dark = M("#a87842", { roughness: .9 }), tape = M("#f1d9a6"); const body = put(mass(2, 1.7, 1.8, .06, 6), card, 0, .85, 0, g); body.castShadow = true; put(box(.34, .02, 1.82), tape, 0, 1.705, 0, g); put(box(.34, .5, .02), tape, 0, 1.46, .905, g);
    const t = b.qr ? square(b.code, "#ffffff", "#15161c") : stripes(b.bars, "#ffffff", "#15161c", b.code), l = put(new THREE.PlaneGeometry(b.qr ? 1.05 : 1.35, b.qr ? 1.05 : .79), new THREE.MeshStandardMaterial({ map: t, transparent: true }), 0, .74, .915, g); const flaps = [-1, 1].map(i => { const h = new THREE.Group(); h.position.set(i, 1.7, 0); const f = put(box(1, .05, 1.8), dark, -i * .5, 0, 0, h); f.castShadow = true; h.visible = false; g.add(h); return [h, i]; });
    return { g, open(u) { flaps.forEach(([h, i]) => { h.visible = u > 0; h.rotation.z = -i * u * 2.3; }); }, free() { g.removeFromParent(); t.dispose(); l.material.dispose(); } };
  }
  // a shopping basket to catch them with
  function basket() { const g = new THREE.Group(), red = M("#e3002b", { roughness: .5, side: THREE.DoubleSide }), st = M("#c9d3d8", { roughness: .3, metalness: .4 }), b = new THREE.Group(); g.add(b); put(box(1.5, .07, 1.05), red, 0, -.42, 0, b); for (const i of [-1, 1]) { const f = put(box(1.62, .86, .06), red, 0, 0, i * .56, b), s = put(box(.06, .86, 1.12), red, i * .8, 0, 0, b); f.rotation.x = i * .1; s.rotation.z = -i * .1; for (let k = -3; k < 4; k++) put(box(.07, .5, .02), M("#97001d"), k * .2, -.02, i * .6, b); } put(box(1.78, .1, 1.3), red, 0, .43, 0, b); put(box(1.5, .11, 1.04), M("#5c0011"), 0, .43, 0, b); const h = put(new THREE.TorusGeometry(.62, .045, 8, 24, Math.PI), st, 0, .44, 0, b); b.traverse(o => { o.castShadow = true; }); return { g, b, h, free() { g.removeFromParent(); } }; }
  // bits that fly: crumbs, sparks, stars
  const N = 130, bits = new THREE.InstancedMesh(box(.13, .13, .13), M("#fff", { roughness: .5 }), N), P = Array.from({ length: N }, () => ({ t: 0 })); bits.frustumCulled = false; s.add(bits); let next = 0; const q4 = new THREE.Quaternion(), eu = new THREE.Euler(), sc = new V(), po = new V();
  for (let i = 0; i < N; i++) { m4.makeScale(0, 0, 0); bits.setMatrixAt(i, m4); bits.setColorAt(i, COL[0]); }
  function burst(x, y, z, cols, n = 40, pow = 5) { for (let i = 0; i < n; i++) { const p = P[next], a = Math.random() * 6.283, u = Math.random(); p.x = x; p.y = y; p.z = z; p.vx = Math.cos(a) * pow * (.3 + u * .7); p.vz = Math.sin(a) * pow * (.3 + u * .7); p.vy = pow * (.6 + Math.random() * 1.1); p.t = p.T = .8 + Math.random() * .8; p.s = .6 + Math.random() * 1.1; p.r = Math.random() * 6; bits.setColorAt(next, new THREE.Color(cols[i % cols.length])); next = (next + 1) % N; } bits.instanceColor.needsUpdate = true; }
  // camera: glides to wherever it's sent
  const at = { p: new V(0, 2.3, 8), l: new V(0, 1.2, 0) }, to = { p: at.p.clone(), l: at.l.clone() }; let shake = 0, run = 0, W = 1, Hh = 1;
  const look = (p, l, now) => { to.p.set(...p); to.l.set(...l); if (now || calm) { at.p.copy(to.p); at.l.copy(to.l); } };
  function size() { W = innerWidth; Hh = innerHeight; r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); r.setSize(W, Hh, false); cam.aspect = W / Hh; cam.fov = W / Hh > 1 ? 30 : 38; cam.updateProjectionMatrix(); }
  addEventListener("resize", size); size();
  function tick(t, dt) {
    const k = 1 - Math.exp(-dt * 5); at.p.lerp(to.p, k); at.l.lerp(to.l, k); cam.position.copy(at.p); if (shake > 0 && !calm) { shake -= dt; cam.position.x += Math.sin(t * 90) * shake * .3; cam.position.y += Math.cos(t * 77) * shake * .22; } cam.lookAt(at.l); if (run) rub.offset.y += dt * run;
    let any = false; for (let i = 0; i < N; i++) { const p = P[i]; if (p.t <= 0) continue; any = true; p.t -= dt; p.vy -= 13 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < .06 && Math.abs(p.x) < 1.9 && p.vy < 0) { p.y = .06; p.vy *= -.4; p.vx *= .6; p.vz *= .6; } const z = p.t > 0 ? p.s * Math.min(1, p.t * 3) : 0; eu.set(p.r + p.t * 7, p.r * 2 + p.t * 5, 0); m4.compose(po.set(p.x, p.y, p.z), q4.setFromEuler(eu), sc.set(z, z, z)); bits.setMatrixAt(i, m4); } if (any) bits.instanceMatrix.needsUpdate = true;
  }
  const v = new V(), spot = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * Hh]; };
  return { s, r, cam, look, tick, burst, basket, parcel, label, spot, shake: n => { shake = n; }, belt: n => { run = calm ? 0 : n; }, draw: () => r.render(s, cam), get tall() { return Hh / W; }, sun };
}
// small pictures of beasts for the shelf, the team and the share picture: drawn by a second, small 3D view, a few per frame
export function studio(build) {
  let r, s, cam; const got = new Map(), q = [];
  function set() { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); s = new THREE.Scene(); s.add(new THREE.HemisphereLight("#ffffff", "#c7b79a", 2.1)); const d = new THREE.DirectionalLight("#fffaf0", 2.4); d.position.set(3, 7, 6); s.add(d); cam = new THREE.PerspectiveCamera(24, 1, .1, 60); }
  function shot(id, lv, px) { if (!r) set(); r.setSize(px, px, false); const b = build(id, lv); b.tick(1, 0); b.tick(1.2, .016); b.g.rotation.y = -.42; s.add(b.g); const m = Math.max(b.h, b.w * 1.02, 1.9) * 1.1; cam.position.set(0, b.h * .5 + m * .3, m * 2.42); cam.lookAt(0, b.h * .49, 0); r.render(s, cam); b.free(); return r.domElement; }
  const key = (id, lv) => id + ":" + BB.stage(lv);
  function pic(img, id, lv) { const k = key(id, lv); img.alt = BB.make(id).name; if (got.has(k)) img.src = got.get(k); else q.push([img, id, lv, k]); }
  function step() { let n = 0; while (q.length && n < 2) { const [img, id, lv, k] = q.shift(); if (!img.isConnected) continue; if (!got.has(k)) { got.set(k, shot(id, lv, 240).toDataURL("image/webp", .9)); n++; } img.src = got.get(k); } }
  return { pic, step, shot, get busy() { return q.length; } };
}
