// Barcode Beasts: builds a 3D beast from what core.js worked out. All shapes are made here, nothing is downloaded.
import * as THREE from "../../vendor/three.module.min.js";
const GEO = new Map(), geo = (k, f) => { if (!GEO.has(k)) GEO.set(k, f()); return GEO.get(k); }, V = THREE.Vector3, INK = "#15161c";
// a soft body: a box pushed out to an egg (r = 0) or to a box with round corners. Each side keeps its own 0..1 picture space, so patterns sit well on every shape
export function mass(w, h, d, r = 0, n = 14) {
  return geo(`m${w},${h},${d},${r},${n}`, () => {
    const g = new THREE.BoxGeometry(2, 2, 2, n, n, n), p = g.attributes.position, m = g.attributes.normal, a = w / 2, b = h / 2, c = d / 2, v = new V(), q = new V();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      if (!r) { const x = v.x * v.x, y = v.y * v.y, z = v.z * v.z; q.set(v.x * Math.sqrt(1 - y / 2 - z / 2 + y * z / 3), v.y * Math.sqrt(1 - z / 2 - x / 2 + z * x / 3), v.z * Math.sqrt(1 - x / 2 - y / 2 + x * y / 3)); p.setXYZ(i, q.x * a, q.y * b, q.z * c); q.set(q.x / a, q.y / b, q.z / c).normalize(); }
      else { v.set(v.x * a, v.y * b, v.z * c); q.set(Math.max(-(a - r), Math.min(a - r, v.x)), Math.max(-(b - r), Math.min(b - r, v.y)), Math.max(-(c - r), Math.min(c - r, v.z))); v.sub(q).normalize(); p.setXYZ(i, q.x + v.x * r, q.y + v.y * r, q.z + v.z * r); q.copy(v); }
      m.setXYZ(i, q.x, q.y, q.z);
    }
    return g;
  });
}
// how far out the front of that body is at (x, y)
const surf = (w, h, d, r) => (x, y) => { const a = w / 2, b = h / 2, c = d / 2; if (!r) return c * Math.sqrt(Math.max(.02, 1 - (x / a) ** 2 - (y / b) ** 2)); const dx = Math.max(0, Math.abs(x) - (a - r)), dy = Math.max(0, Math.abs(y) - (b - r)); return c - r + Math.sqrt(Math.max(0, r * r - dx * dx - dy * dy)); };
const cone = (r, h, n = 14) => geo(`k${r},${h},${n}`, () => new THREE.ConeGeometry(r, h, n)), cyl = (a, b, h, n = 14) => geo(`c${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n)), tor = (R, r, arc = 6.2832) => geo(`t${R},${r},${arc}`, () => new THREE.TorusGeometry(R, r, 10, 26, arc)), half = r => geo(`h${r}`, () => new THREE.SphereGeometry(r, 22, 12, 0, 6.2832, 0, 1.5708));
// a horn: a bent tube that gets thinner to a point
const horn = () => geo("horn", () => { const c = new THREE.QuadraticBezierCurve3(new V(0, 0, 0), new V(.2, .26, 0), new V(.06, .62, 0)), g = new THREE.TubeGeometry(c, 14, .13, 12, false), p = g.attributes.position, q = new V(), m = new V(); for (let i = 0; i <= 14; i++) { c.getPointAt(i / 14, m); const k = Math.max(.04, 1 - (i / 14) ** 1.4); for (let j = 0; j <= 12; j++) { const n = i * 13 + j; q.fromBufferAttribute(p, n).sub(m).multiplyScalar(k).add(m); p.setXYZ(n, q.x, q.y, q.z); } } g.computeVertexNormals(); return g; });
const star = () => geo("star", () => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .45 : 1; s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }); });
const roof = () => geo("roof", () => { const s = new THREE.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(0, .5); const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -.5); g.rotateY(Math.PI / 2); return g; });

export const hsl = (h, s, l) => { const c = new THREE.Color(); c.setHSL(((h % 360) + 360) % 360 / 360, s, l, THREE.SRGBColorSpace); return c; };
const css = c => "#" + c.getHexString(THREE.SRGBColorSpace);
function canvas(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
// the real stripes, on a soft patch
export function stripes(bars, paper, ink, digits) {
  return canvas(512, 300, (x, w, h) => { x.fillStyle = paper; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 34); x.fill(); x.fillStyle = ink; const n = bars.length, m = (w - 72) / n, H = digits ? h - 92 : h - 64; for (let i = 0; i < n; i++) if (bars[i] === "1") x.fillRect(36 + i * m, 32, m + .6, H); if (digits) { x.font = "700 42px ui-monospace,Menlo,Consolas,monospace"; x.textAlign = "center"; x.fillText(digits, w / 2, h - 22); } });
}
// the little square of a QR beast
export function square(id, paper, ink) { return canvas(300, 300, (x, w) => { x.fillStyle = paper; x.beginPath(); x.roundRect(4, 4, w - 8, w - 8, 26); x.fill(); x.fillStyle = ink; const u = (w - 48) / 11; BB.grid(id).forEach((v, i) => v && x.fillRect(24 + i % 11 * u, 24 + (i / 11 | 0) * u, u + .5, u + .5)); }); }
function pattern(b, c1, c2) {
  const R = BB.rng(BB.hash("pattern:" + b.id));
  return canvas(256, 256, (x, w, h) => {
    x.fillStyle = c1; x.fillRect(0, 0, w, h); x.fillStyle = c2;
    if (b.pat === "spots") for (let i = 0; i < 7; i++) { x.beginPath(); x.arc(30 + R() * 196, 30 + R() * 196, 12 + R() * 22, 0, 7); x.fill(); }
    if (b.pat === "freckles") for (let i = 0; i < 38; i++) { x.beginPath(); x.arc(10 + R() * 236, 10 + R() * 236, 3 + R() * 6, 0, 7); x.fill(); }
    if (b.pat === "bands") { const n = 3 + Math.floor(R() * 3); for (let i = 0; i < n; i++) x.fillRect(0, (i + .3) * h / n, w, h / n * .42); }
    if (b.pat === "barcode") { const n = 48, s = b.bars.slice(3, 3 + n); for (let i = 0; i < n; i++) if (s[i] === "1") x.fillRect(i * w / n, 0, w / n + .5, h); }
    if (b.pat === "pixels") for (let y = 0; y < 8; y++) for (let i = 0; i < 8; i++) if (R() < .3) x.fillRect(i * 32, y * 32, 32.5, 32.5);
    if (b.pat === "grid") for (let i = 0; i < 5; i++) { x.fillRect(i * 56 + 12, 0, 8, h); x.fillRect(0, i * 56 + 12, w, 8); }
    if (b.pat === "corner") for (const [a, c] of [[22, 22], [150, 22], [22, 150]]) { x.fillRect(a, c, 84, 84); x.fillStyle = c1; x.fillRect(a + 13, c + 13, 58, 58); x.fillStyle = c2; x.fillRect(a + 26, c + 26, 32, 32); }
    if (b.pat === "dip") { x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * .58); for (let i = 0; i <= 8; i++) x.lineTo(i * w / 8, h * (.58 + (i % 2 ? .1 : 0))); x.lineTo(w, h); x.fill(); }
  });
}

export function build(id, lv = 1) {
  const b = BB.make(id), stage = BB.stage(lv), own = [], g = new THREE.Group(), root = new THREE.Group(); g.add(root);
  const L1 = b.dark < .22 ? .3 : b.dark > .82 ? .7 : .5, S1 = b.dark > .82 ? .62 : .66, c1 = b.col ? new THREE.Color(b.col[0]) : hsl(b.hue, S1, L1), c2 = b.col ? new THREE.Color(b.col[1]) : hsl(b.hue2, .72, b.dark < .22 ? .56 : b.dark > .82 ? .5 : .62), c3 = b.col ? c1.clone().multiplyScalar(.45) : hsl(b.hue, .5, Math.max(.16, L1 - .22)), pale = hsl(b.hue, .42, .9);
  const mat = (color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: .62, metalness: 0, ...o }); own.push(m); return m; };
  const gold = () => mat("#ffc21f", { roughness: .28, metalness: .35, emissive: "#8a4b00", emissiveIntensity: .55 }), M1 = mat(c1), Mt = b.col ? mat(c2, { emissive: c2, emissiveIntensity: .35, roughness: .3 }) : b.rar >= 3 ? gold() : mat(c2), M3 = mat(c3), Mk = mat(INK, { roughness: .35 }), Mw = mat("#ffffff", { roughness: .3 }), Mp = mat(pale), Mpink = mat("#ff7f96");
  let skin = M1; if (b.pat !== "plain") { const t = pattern(b, css(c1), css(c2)); own.push(t); const S = mat("#ffffff", { map: t }); const cap = ["bands", "dip", "barcode"].includes(b.pat); skin = cap ? [S, S, M1, b.pat === "dip" ? mat(c2) : M1, S, S] : S; }
  if (b.rar === 4) for (const m of [M1, Mt, ...[].concat(skin)]) { m.roughness = .22; m.metalness = .3; }
  const put = (ge, m, x = 0, y = 0, z = 0, to = root, rx = 0, ry = 0, rz = 0, s = 1) => { const o = new THREE.Mesh(ge, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); if (s !== 1) Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s); o.castShadow = true; o.receiveShadow = true; to.add(o); return o; };
  const grp = (x = 0, y = 0, z = 0, to = root) => { const o = new THREE.Group(); o.position.set(x, y, z); to.add(o); return o; };
  const A = { eyes: [], arms: [], wings: [], legs: [], tail: null, float: [], tent: [], orb: [], hover: 0 };

  // ---------- body: gives back where the face, top, back, tail and stripes go ----------
  let F, head = root, T, K, N, P, armY = 0, armX = 0, side = false, beak = false, stalks = false;
  const feet = (x, z, h, r, list = [[-1, 1], [1, 1]]) => list.forEach(([i, k], n) => { const l = grp(i * x, h, k * z); put(cyl(r * .85, r, h, 12), M3, 0, -h / 2, 0, l); put(mass(r * 2.7, r * 1.5, r * 3.4), Mt, 0, -h + r * .62, r * .5, l); A.legs.push(l); });
  const B = b.body;
  if (B === "blob") { const s = [1.75, 1.5, 1.5, .55]; put(mass(...s), skin, 0, .86); feet(.42, .1, .2, .17); F = { f: surf(...s), y: 1.12, o: .86, w: 1.2 }; P = { ...F, y: .52, h: .42 }; T = [0, 1.58, 0, 1.0]; K = [0, .95, -.72]; N = [0, .45, -.7]; armX = .85; armY = .8; }
  if (B === "quad") { const s = [1.15, .98, 1.75, .4], hs = [1.2, 1.02, 1.0, .38]; put(mass(...s), skin, 0, 1.02, -.25); feet(.38, .62, .62, .16, [[-1, .55], [1, .55], [-1, -1.35], [1, -1.35]]); head = grp(0, 1.55, .78); put(mass(...hs), M1, 0, 0, 0, head); F = { f: surf(...hs), y: .1, o: 0, w: .95 }; side = { f: surf(1.75, .98, 1.15, .4), y: 1.04, z: -.25 }; T = [0, .47, 0, .8]; K = [0, 1.42, -.35]; N = [0, 1.15, -1.1]; }
  if (B === "biped") { const s = [1.12, 1.15, .9, .36], hs = [1.4, 1.1, 1.15, .42]; put(mass(...s), skin, 0, 1.02); feet(.3, 0, .5, .17, [[-1, 1], [1, 1]]); head = grp(0, 2.02, .06); put(mass(...hs), M1, 0, 0, 0, head); F = { f: surf(...hs), y: .08, o: 0, w: 1.1 }; P = { f: surf(...s), y: 1.0, o: 1.02, h: .5, w: .82 }; T = [0, .5, 0, .95]; K = [0, 1.2, -.44]; N = [0, .7, -.42]; armX = .6; armY = 1.35; }
  if (B === "snake") { const s = [1.35, 1.35, .62, .28], hs = [1.12, .86, 1.0]; put(tor(.62, .3), M1, 0, .3, -.1, root, Math.PI / 2); put(tor(.4, .26), M3, 0, .66, -.1, root, Math.PI / 2); put(mass(...s), skin, 0, 1.28, .05); head = grp(0, 2.12, .22); put(mass(...hs), M1, 0, 0, 0, head); F = { f: surf(...hs), y: .04, o: 0, w: .85 }; P = { f: surf(...s), y: 1.18, o: 1.28, h: .56, w: .95, z: .05 }; T = [0, .38, 0, .7]; K = [0, 1.45, -.26]; N = [.35, .32, -.75]; }
  if (B === "bird") { const s = [1.4, 1.62, 1.32]; put(mass(...s), skin, 0, 1.28); feet(.28, .06, .5, .08); F = { f: surf(...s), y: 1.58, o: 1.28, w: .95 }; P = { ...F, y: .98, h: .42, w: .84 }; T = [0, 2.03, 0, .55]; K = [0, 1.35, -.62]; N = [0, .95, -.6]; beak = true; }
  if (B === "crab") { const s = [2.05, 1.05, 1.35, .46]; put(mass(...s), skin, 0, .92); for (const i of [-1, 1]) for (const k of [-.45, 0, .45]) { const l = grp(i * .9, .72, k); put(cyl(.09, .07, .6, 10), M3, i * .2, -.02, 0, l, 0, 0, i * 1.0); put(cone(.09, .62, 10), Mt, i * .5, -.4, 0, l, 0, 0, Math.PI - i * .12); A.legs.push(l); } F = { f: surf(...s), y: 1.12, o: .92, w: 1.1 }; P = { ...F, y: .74, h: .38, w: 1.05 }; T = [0, 1.44, -.2, 1.1]; K = [0, 1.1, -.62]; N = [0, .7, -.62]; armX = 1.0; armY = 1.05; stalks = true; }
  if (B === "ghost") { const s = [1.45, 1.6, 1.3, .6]; A.hover = .35; put(mass(...s), skin, 0, 1.2); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .5, t = grp(Math.cos(a) * .42, .62, Math.sin(a) * .36); put(cone(.21, .72, 12), i % 2 ? M1 : Mt, 0, -.3, 0, t, Math.PI); A.tent.push(t); } F = { f: surf(...s), y: 1.42, o: 1.2, w: 1.05 }; P = { ...F, y: .86, h: .42, w: .9 }; T = [0, 1.98, 0, .8]; K = [0, 1.3, -.6]; N = [0, .8, -.6]; armX = .72; armY = 1.15; }
  if (B === "carton") { const s = [1.25, 1.5, 1.1, .09]; put(mass(...s), skin, 0, 1.2); put(roof(), M1, 0, 1.92, 0, root, 0, 0, 0, [1.2, .95, 1.05]); put(mass(1.22, .26, .1, .03, 4), Mt, 0, 2.48); feet(.32, .04, .46, .15); F = { f: surf(...s), y: 1.52, o: 1.2, w: 1.0 }; P = { ...F, y: .82, h: .5, w: .98 }; T = [0, 2.56, 0, .8]; K = [0, 1.3, -.54]; N = [0, .75, -.52]; armX = .64; armY = 1.2; }

  // the blocky ones, from QR codes
  if (B === "bot") { const s = [1.15, 1.0, .95, .1], hs = [1.45, 1.05, 1.05, .12]; put(mass(...s), skin, 0, 1.05); feet(.3, .02, .55, .16, [[-1, 1], [1, 1]]); put(cyl(.16, .16, .3, 8), M3, 0, 1.66); head = grp(0, 2.25, .04); put(mass(...hs), M1, 0, 0, 0, head); for (const i of [-1, 1]) put(mass(.16, .5, .5, .06, 4), Mt, i * .78, 0, 0, head); F = { f: surf(...hs), y: .06, o: 0, w: 1.15 }; P = { f: surf(...s), y: 1.02, o: 1.05, h: .56, w: .6 }; T = [0, .52, 0, .95]; K = [0, 1.2, -.46]; N = [0, .7, -.45]; armX = .62; armY = 1.4; }
  if (B === "cube") { const s = [1.65, 1.65, 1.5, .1]; A.hover = .42; put(mass(...s), skin, 0, 1.25); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + .78, q = put(mass(.34, .34, .34, .05, 4), i % 2 ? Mt : M3, Math.cos(a) * .55, .14, Math.sin(a) * .5); A.float.push([q, .07, .14, i]); } F = { f: surf(...s), y: 1.5, o: 1.25, w: 1.2 }; P = { ...F, y: .84, h: .56, w: .56 }; T = [0, 2.06, 0, .95]; K = [0, 1.3, -.74]; N = [0, .8, -.7]; armX = .84; armY = 1.2; }
  if (B === "worm") { const hs = [1.25, 1.15, 1.0, .12]; for (const [y, z, w] of [[.42, -.95, .72], [.52, -.35, .86], [.98, .06, .98]]) { const q = put(mass(w, w, w, .1), z < -.5 ? M1 : skin, 0, y, z); q.rotation.y = z * .3; } put(mass(.4, .4, .4, .06, 5), Mt, 0, .3, -1.45); head = grp(0, 1.95, .24); put(mass(...hs), M1, 0, 0, 0, head); F = { f: surf(...hs), y: .06, o: 0, w: 1.0 }; P = { f: surf(.98, .98, .98, .1), y: .92, o: .98, h: .54, w: .54, z: .06 }; T = [0, .56, 0, .85]; K = [0, 1.15, -.55]; N = [0, .5, -1.5]; }
  if (B === "spider") { const s = [1.6, 1.05, 1.35, .12]; put(mass(...s), skin, 0, 1.2); for (const i of [-1, 1]) for (const k of [-.5, -.17, .17, .5]) { const l = grp(i * .78, 1.15, k); put(mass(.62, .14, .14, .03, 3), M3, i * .28, .12, k * .3, l, 0, 0, i * .5); put(mass(.14, 1.15, .14, .03, 3), Mt, i * .56, -.42, k * .6, l); A.legs.push(l); } F = { f: surf(...s), y: 1.34, o: 1.2, w: 1.15 }; P = { ...F, y: .92, h: .4, w: .4 }; T = [0, 1.72, -.1, 1.0]; K = [0, 1.35, -.66]; N = [0, .95, -.6]; }
  if (B === "golem") { const s = [1.75, 1.35, 1.1, .12], hs = [1.05, .85, .9, .1]; put(mass(...s), skin, 0, 1.35); feet(.46, .02, .72, .22, [[-1, 1], [1, 1]]); head = grp(0, 2.38, .14); put(mass(...hs), M1, 0, 0, 0, head); for (const i of [-1, 1]) { const a = grp(i * 1.02, 1.8, .06); put(mass(.5, .5, .56, .08, 5), Mt, i * .1, .05, 0, a); put(mass(.36, .7, .4, .06, 5), M1, i * .2, -.5, .06, a); put(mass(.56, .5, .56, .08, 5), M3, i * .22, -1.02, .12, a); A.arms.push([a, i * .4]); } F = { f: surf(...hs), y: .06, o: 0, w: .85 }; P = { f: surf(...s), y: 1.36, o: 1.35, h: .74, w: .74 }; T = [0, .42, 0, .75]; K = [0, 1.6, -.54]; N = [0, .8, -.5]; }
  if (B === "jelly") { const s = [1.7, 1.05, 1.45, .14]; A.hover = .5; put(mass(...s), skin, 0, 1.5); put(mass(1.9, .22, 1.65, .06, 6), Mt, 0, 1.0); for (let i = 0; i < 6; i++) { const t = grp(-.6 + i % 3 * .6, .95, i < 3 ? .4 : -.4); put(mass(.2, .42, .2, .04, 3), M1, 0, -.22, 0, t); put(mass(.16, .36, .16, .04, 3), i % 2 ? Mt : M3, 0, -.6, 0, t); A.tent.push(t); } F = { f: surf(...s), y: 1.62, o: 1.5, w: 1.2 }; P = { ...F, y: 1.26, h: .3, w: .3 }; T = [0, 2.02, 0, 1.0]; K = [0, 1.6, -.7]; N = [0, 1.1, -.66]; armX = 0; }

  // ---------- stripes: the product's own barcode, wrapped on the belly (or on both flanks) ----------
  const lab = b.qr ? square(b.code, css(pale), css(hsl(b.hue, .55, .14))) : stripes(b.bars, css(pale), css(hsl(b.hue, .55, .16))); own.push(lab); const Ml = mat("#ffffff", { map: lab, transparent: true, alphaTest: .4 });
  const patch = (f, w, h, y, o) => { const G = new THREE.PlaneGeometry(w, h, 16, 8), p = G.attributes.position; own.push(G); for (let i = 0; i < p.count; i++) p.setZ(i, f(p.getX(i), p.getY(i) + y - o) + .012); G.computeVertexNormals(); return G; };
  if (side) for (const i of [-1, 1]) { const q = grp(0, side.y, side.z); q.rotation.y = i * Math.PI / 2; put(patch(side.f, b.qr ? .62 : 1.02, b.qr ? .62 : .56, 0, 0), Ml, 0, 0, 0, q); } else { const m = put(patch(P.f, b.qr ? P.h : P.w || P.h * 1.9, P.h, P.y, P.o), Ml, 0, P.y, P.z || 0); m.castShadow = false; }

  // ---------- face ----------
  const face = grp(0, 0, 0, head), E = .17 * b.eyeS, z = (x, y) => F.f(x, y - F.o), eye = (x, y, r, k = 0) => {
    let zz = z(x, y) - r * .25, yy = y; if (stalks && !k) { yy = 1.44 + r * 1.3; zz = .3; put(cyl(.07, .09, .42, 10), M3, x, 1.38 + r * .3, .28, face); }
    const e = grp(x, yy, zz, face), kind = b.eye, big = kind === "wide" ? 1.22 : 1; put(mass(r * 2 * big, r * 2.15 * big, r * 1.5), Mw, 0, 0, 0, e);
    if (kind === "star") put(star(), gold(), 0, 0, r * .62, e, 0, 0, 0, r * .66); else { const pr = kind === "wide" ? .42 : .6; put(mass(r * 2 * pr, r * 2.2 * pr, r * .8), Mk, -Math.sign(x) * r * .14, 0, r * .52 * big, e); put(mass(r * .4, r * .42, r * .2), Mw, r * .2, r * .32, r * .9 * big, e); }
    if (kind === "sleepy") put(half(r * 1.16), M3, 0, r * .12, 0, e, .35, 0, 0, [1, 1, .86]); if (kind === "angry" && Math.abs(x) + k >= 0) put(mass(r * 2.3, r * .55, r * .7, r * .12, 4), M3, 0, r * 1.02, r * .5, e, 0, 0, x ? Math.sign(x) * .42 : 0);
    A.eyes.push(e); };
  const sp = F.w * .25, ey = F.y + (b.eyes === 3 ? -.02 : .03); if (b.eyes === 1) eye(0, ey, E * 1.65); else { eye(-sp, ey, E * (b.eyes > 2 ? .95 : 1.15)); eye(sp, ey, E * (b.eyes > 2 ? .95 : 1.15)); if (b.eyes === 3) eye(0, ey + E * 1.9, E * .85, 1); if (b.eyes === 4) { eye(-sp * 1.75, ey + E * 1.15, E * .55, 1); eye(sp * 1.75, ey + E * 1.15, E * .55, 1); } }
  const my = stalks ? 1.2 : F.y - E * 1.35 - (b.eyes === 1 ? E * .9 : .1), mz = z(0, my), mw = F.w * .2, mo = b.mouth;
  if (beak) { put(cone(.2, .5, 4), Mt, 0, my + .1, mz + .16, face, Math.PI / 2, Math.PI / 4, 0, [1.15, 1, .8]); }
  else if (mo === "open") { put(mass(mw * 2, .26, .16), Mk, 0, my, mz, face); put(mass(mw * 1.1, .12, .1), Mpink, 0, my - .06, mz + .05, face); for (const i of [-1, 1]) put(mass(.09, .08, .06, .015, 3), Mw, i * .07, my + .09, mz + .07, face); }
  else if (mo === "zigzag") { put(mass(mw * 2.5, .17, .12, .05, 5), Mk, 0, my, mz, face); for (let i = 0; i < 6; i++) put(cone(.05, .12, 4), Mw, (i - 2.5) * mw * .4, my + (i % 2 ? -.03 : .03), mz + .06, face, 0, .78, i % 2 ? 0 : Math.PI); }
  else { put(tor(mw * .9, .032, Math.PI), Mk, 0, my + .1, mz + .012, face, 0, 0, Math.PI, [1, .72, 1]); if (mo === "fangs") for (const i of [-1, 1]) put(cone(.05, .16, 8), Mw, i * mw * .5, my - .01, mz + .03, face, Math.PI); if (mo === "tusks") for (const i of [-1, 1]) put(cone(.065, .22, 10), Mw, i * mw * .95, my + .1, mz + .07, face, .15, 0, i * -.2); if (mo === "tongue") put(mass(.15, .24, .07, .034, 5), Mpink, mw * .25, my - .1, mz + .04, face, -.12); }

  // ---------- something it wears ----------
  const wr = BB.wear(id); if (wr === "cheeks") for (const i of [-1, 1]) put(mass(.2, .13, .06), Mpink, i * F.w * .42, my + .12, z(F.w * .42, my + .12), face); if (wr === "whiskers" && !beak) for (const i of [-1, 1]) for (const k of [-1, 0, 1]) put(cyl(.013, .013, .46, 5), Mk, i * (F.w * .3 + .2), my + .12 + k * .07, z(F.w * .3, my) + .04, face, 0, i * -.3, Math.PI / 2 + i * k * .16); if (wr === "bow" && !stalks) { const y = my - .24, q = grp(0, y, z(0, y) + .06, face), m = mat("#e3002b"); for (const i of [-1, 1]) put(cone(.15, .26, 4), m, i * .13, 0, 0, q, 0, 0, i * Math.PI / 2, [1, 1, .5]); put(mass(.1, .1, .1), m, 0, 0, .02, q); } if (wr === "gem" && b.eyes < 3 && !stalks) put(geo("gem", () => new THREE.OctahedronGeometry(.13)), mat("#27e0ff", { roughness: .08, emissive: "#0a7fae", emissiveIntensity: .7 }), 0, ey + E * 1.9, z(0, ey + E * 1.9) + .03, face); if (wr === "glasses" && b.eyes === 2 && !stalks) { for (const i of [-1, 1]) put(tor(E * 1.62, .032), Mk, i * sp, ey, z(sp, ey) + E * .95, face); put(cyl(.025, .025, Math.max(.05, sp * 2 - E * 3.1), 6), Mk, 0, ey, z(sp, ey) + E * .95, face, 0, 0, Math.PI / 2); } if (wr === "moustache" && !beak) for (const i of [-1, 1]) put(mass(.34, .11, .1), M3, i * .15, my + .16, z(.15, my + .16) + .07, face, 0, 0, i * -.28); if (wr === "patch" && b.eyes === 2 && !stalks) { put(mass(E * 2.9, E * 2.7, .1, .04, 5), Mk, sp, ey, z(sp, ey) + E * 1.05, face); put(cyl(.018, .018, F.w * 1.0, 5), Mk, 0, ey + E * 1.2, z(0, ey) + .03, face, 0, 0, Math.PI / 2 - .3); }

  // ---------- on top, on the back, behind, arms ----------
  const [tx, ty, tz, tw] = T, top = grp(tx, ty, tz, head), tp = b.top === "none" && stage === 2 ? "crown" : b.top;
  if (tp === "horns") for (const i of [-1, 1]) { put(horn(), Mt, i * tw * .36, -.08, 0, top, 0, i < 0 ? Math.PI : 0, 0); }
  if (tp === "ears") for (const i of [-1, 1]) { const h = grp(i * tw * .42, 0, 0, top); h.rotation.z = -i * .32; put(mass(.34, .8, .2), M1, 0, .28, 0, h); put(mass(.2, .56, .12), Mpink, 0, .28, .07, h); A.float.push([h, i * .08]); }
  if (tp === "antenna") for (const i of [-1, 1]) { const h = grp(i * tw * .26, 0, 0, top); h.rotation.z = -i * .3; put(cyl(.03, .04, .5, 8), M3, 0, .22, 0, h); put(mass(.2, .2, .2), Mt, 0, .52, 0, h); A.float.push([h, i * .12]); }
  if (tp === "mohawk") for (let i = 0; i < 5; i++) put(mass(.12, .46 - Math.abs(i - 1.500) * .07, .2, .05, 4), Mt, 0, .1 - i * i * .018, .28 - i * .19, top, -.14 * i + .1);
  if (tp === "crown") { const c = gold(); put(cyl(.3, .27, .18, 20), c, 0, .06, 0, top); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; put(cone(.08, .22, 4), c, Math.cos(a) * .24, .24, Math.sin(a) * .24, top); } put(mass(.11, .11, .08), mat("#e3002b", { roughness: .2 }), 0, .07, .29, top); }
  if (tp === "sprout") { const gr = mat("#4fb83f"); put(cyl(.03, .045, .34, 8), gr, 0, .14, 0, top); for (const i of [-1, 1]) put(mass(.44, .09, .24), gr, i * .2, .34, 0, top, 0, 0, i * .42); }
  if (tp === "hat") { const r = mat("#e3002b"); put(half(.4), r, 0, -.03, 0, top, 0, 0, 0, [1, .8, 1]); put(mass(.62, .07, .5, .03, 5), r, 0, .0, .38, top, .12); put(mass(.1, .08, .1), mat("#ffd60a"), 0, .3, 0, top); }
  const [kx, ky, kz] = K, back = grp(kx, ky, kz), flat = B === "quad", bk = b.back === "none" && stage >= 1 ? "spikes" : b.back;
  if (bk === "spikes") for (let i = 0; i < 4; i++) flat ? put(cone(.15, .38 - i * .04, 8), Mt, 0, .16, .42 - i * .36, back, -.25) : put(cone(.15, .38 - i * .04, 8), Mt, 0, .5 - i * .3, i === 0 || i === 3 ? .1 : 0, back, -Math.PI / 2 + .3);
  if (bk === "wings" || beak) for (const i of [-1, 1]) { const w = grp(beak ? i * .62 : i * .22, beak ? .1 : .1, beak ? .5 : 0, back); if (beak) { put(mass(.24, .86, .62), bk === "wings" ? Mt : M3, i * .06, -.16, 0, w, 0, 0, i * .2); } else { put(mass(.95, .5, .1), Mt, i * .52, .2, 0, w, 0, 0, i * .5); put(mass(.7, .34, .1), M3, i * .42, -.1, .01, w, 0, 0, i * .1); } A.wings.push([w, i]); }
  if (bk === "shell") { put(mass(1.05, 1.05, .8), M3, 0, flat ? .02 : -.1, flat ? -.05 : .1, back, flat ? Math.PI / 2 : 0); for (const [x, y] of [[0, .1], [-.28, -.2], [.28, -.2]]) put(mass(.26, .26, .16), Mt, x, flat ? .4 : y - .1, flat ? y : -.24, back, flat ? Math.PI / 2 : 0); }
  if (bk === "bubbles") { const m = mat(c2, { transparent: true, opacity: .55, roughness: .1 }); for (let i = 0; i < 5; i++) { const q = put(mass(.22 + i % 3 * .08, .22 + i % 3 * .08, .22 + i % 3 * .08), m, Math.cos(i * 2.4) * 1.05, ty * .0 + .2 + i * .22, Math.sin(i * 2.4) * .6 + .5, back); q.castShadow = false; A.float.push([q, .1, q.position.y, i]); } }
  const [nx, ny, nz] = N; if (b.tail !== "none") { const t = A.tail = grp(nx, ny, nz); if (b.tail === "stub") put(mass(.4, .36, .5), Mt, 0, .05, -.12, t); if (b.tail === "curl") put(tor(.2, .075, 4.9), Mt, 0, .16, -.22, t, 0, Math.PI / 2, 1.2); if (b.tail === "club" || b.tail === "arrow") { put(cyl(.09, .13, .62, 10), M1, 0, .18, -.26, t, -1.0); if (b.tail === "club") { put(mass(.42, .42, .42), Mt, 0, .42, -.6, t); for (const [x, y] of [[-.22, 0], [.22, 0], [0, .24]]) put(cone(.07, .18, 7), M3, x, .42 + y, -.62, t, 0, 0, x ? -Math.sign(x) * 1.57 : 0); } else put(cone(.2, .36, 4), Mt, 0, .46, -.62, t, -.9); } }
  if (armX) for (const i of [-1, 1]) { const a = grp(i * armX, armY, .08); if (B === "crab") { put(cyl(.11, .11, .42, 10), M3, i * .14, .02, .16, a, 1.1, 0, -i * .6); const c = grp(i * .32, .16, .42, a); put(mass(.5, .5, .36), M1, 0, 0, 0, c); put(cone(.13, .42, 10), Mt, -.13, .32, 0, c, 0, 0, .14); put(cone(.13, .42, 10), Mt, .13, .32, 0, c, 0, 0, -.14); } else { put(cyl(.09, .11, .46, 10), M1, i * .1, -.18, .04, a, 0, 0, i * .45); put(mass(.28, .28, .28), Mt, i * .22, -.42, .06, a); } A.arms.push([a, i]); }
  // the named ones have things flying round them
  if (b.orb) { const G2 = { flame: [cone(.13, .4, 7), "#ff7a1f"], ice: [geo("ice", () => new THREE.OctahedronGeometry(.17)), "#bdf1ff"], leaf: [mass(.34, .07, .18), "#8be04e"], bubble: [mass(.28, .28, .28), "#ffc4f0"], crumb: [mass(.2, .16, .18, .05, 4), "#ffd977"], note: [star(), "#ffe14d"], corner: [null, b.col[1]], pixel: [mass(.2, .2, .2, .02, 3), b.col[1]] }[b.orb], m = mat(G2[1], { emissive: G2[1], emissiveIntensity: .6, roughness: .25 }), n = b.rar === 4 ? 9 : 6; for (let i = 0; i < n; i++) { const q = grp(0, 0, 0, g); if (G2[0]) put(G2[0], m, 0, 0, 0, q, 0, 0, 0, b.orb === "note" ? .17 : 1); else { for (const [x, y, w, h] of [[0, .16, .4, .08], [0, -.16, .4, .08], [.16, 0, .08, .4], [-.16, 0, .08, .4], [0, 0, .14, .14]]) put(mass(w, h, .08, .01, 2), m, x, y, 0, q); } A.orb.push([q, i / n * 6.283, .55 + (i * 7 % 5) * .36]); } }
  if (b.rar === 4 || stage === 2) { const h = put(tor(1.25, .025), mat(b.rar === 4 ? "#ff4d6d" : "#ffd60a", { emissive: b.rar === 4 ? "#ff1f4b" : "#ffb300", emissiveIntensity: 1 }), 0, .06, 0, g, Math.PI / 2); h.castShadow = false; A.ring = h; }

  if (head !== root) head.scale.setScalar(b.head); const big = [1, 1.1, 1.2][stage] * (b.star ? 1.16 : 1); root.scale.set(b.w * big, b.h * big, (b.w * .5 + .5) * big);
  const box = new THREE.Box3().setFromObject(root), H = box.max.y + A.hover, base = root.scale.clone(), hues = b.rar === 4 && !b.star ? [M1, ...[].concat(skin)].map(m => [m, m.map ? hsl(0, 0, 1) : m.color.clone()]) : [];
  // ---------- moving ----------
  const R = Math.random, ph = R() * 9; let blink = 1 + R() * 3, act = null, at = 0, dead = 0;
  const S = {
    id, b, g, h: H, w: box.max.x - box.min.x, do(k) { act = k; at = 0; if (k === "faint") dead = 1; if (k === "up") { dead = 0; act = null; } },
    tick(t, dt) {
      const k = t * 2.4 + ph, br = Math.sin(k) * .022; at += dt; let sx = 1 - br, sy = 1 + br, y = A.hover ? A.hover + Math.sin(k * .8) * .09 : 0, fz = 0, rx = 0, rz = 0;
      if (act === "hop") { const u = at / .5; if (u >= 1) act = null; else { y += Math.sin(u * Math.PI) * .55; const q = Math.cos(u * Math.PI * 2) * .1; sy += q * -.8; sx += q * .5; } }
      if (act === "hit") { const u = at / .42; if (u >= 1) act = null; else { rz = Math.sin(u * 22) * .16 * (1 - u); sx += .16 * (1 - u); sy -= .2 * (1 - u); fz = -.4 * Math.sin(u * Math.PI); } }
      if (act === "go") { const u = at / .55; if (u >= 1) act = null; else { fz = u < .3 ? -u * 1.2 : u < .55 ? -.36 + (u - .3) * 7.4 : 1.49 * (1 - (u - .55) / .45); rx = u < .3 ? -.25 * u / .3 : .32 * (1 - u); } }
      if (act === "win") { y += Math.abs(Math.sin(at * 6)) * .4; if (at > 2.6) act = null; }
      if (dead) { const u = Math.min(1, at / .6); rz = u * u * 1.5; y += .25 * u; sy = 1 - .12 * u; }
      root.scale.set(base.x * sx, base.y * sy, base.z * sx); root.position.set(0, y, fz); root.rotation.set(rx, 0, rz);
      blink -= dt; if (blink < 0) blink = 2 + R() * 4; const bl = dead ? .12 : blink < .13 ? .1 : 1; A.eyes.forEach(e => e.scale.y = bl);
      A.arms.forEach(([a, i]) => a.rotation.z = i * (Math.sin(k + i) * .12 + (act === "win" ? 2.2 : act === "go" ? .9 : 0))); A.wings.forEach(([w, i]) => beak ? w.rotation.z = i * (.08 + Math.abs(Math.sin(k * (act ? 6 : 1))) * (act ? 1 : .12)) : w.rotation.y = i * (Math.sin(k * (act ? 6 : 2)) * .35 - .2));
      if (A.tail) A.tail.rotation.y = Math.sin(k * 1.6) * .35; A.tent.forEach((q, i) => { q.rotation.x = Math.sin(k + i) * .22; q.rotation.z = Math.cos(k * .9 + i * 2) * .22; }); A.legs.forEach((l, i) => l.rotation.x = act === "go" || act === "win" ? Math.sin(at * 26 + i * 3) * .5 : 0);
      A.float.forEach(([o, s, y0, i]) => { if (y0 != null) o.position.y = y0 + Math.sin(k + i * 2) * s; else o.rotation.x = Math.sin(k * 1.3 + s * 20) * Math.abs(s); });
      A.orb.forEach(([o, a, h], i) => { const q = a + t * (i % 2 ? .7 : .5), rr = Math.max(1.35, (box.max.x - box.min.x) * .62) + (i % 3) * .12; o.position.set(Math.cos(q) * rr, h * (S.h / 2.4) + Math.sin(k + i * 2) * .14 + .2, Math.sin(q) * rr * .8); o.rotation.y = -q + 1.57; o.scale.setScalar(dead ? .001 : 1); });
      if (A.ring) { A.ring.scale.setScalar(1 + Math.sin(k) * .04); } if (hues.length) { const q = hsl(b.hue + t * 40, .75, .56); hues.forEach(([m]) => m.map ? m.color.copy(hsl(b.hue + t * 40, .55, .8)) : m.color.copy(q)); }
    },
    free() { g.removeFromParent(); own.forEach(o => o.dispose()); },
  };
  return S;
}
