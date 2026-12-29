// The cars. Own designs: a smooth body shell with real wheel arches, a glass cabin,
// and panel lines painted from above. Each car is a row of numbers in SHAPE.
import * as THREE from 'three';
import { clamp, lerp, smooth, rng } from './track.js';
import { canvas, tex } from './textures.js';
import { Builder, col } from './builder.js';
import { shaded } from './fast.js';

// deck: side profile as [position from tail 0 to nose 1, height]
// cab: where the rear glass starts, the roof starts, the roof ends, the windscreen ends. H: roof height. box: how square the corners are.
export const SHAPE = {
  kitsune: { deck: [[0, .72], [.05, .9], [.2, .93], [.62, .86], [.9, .74], [1, .58]], cab: [.1, .33, .55, .69], H: 1.31, box: .7, wing: 'lip', lights: 'square', two: 1 },
  tsubame: { deck: [[0, .66], [.05, .93], [.2, .95], [.62, .84], [.92, .68], [1, .5]], cab: [.19, .36, .53, .69], H: 1.27, box: .9, wing: 'gt', lights: 'slim', vents: 1 },
  hayate: { deck: [[0, .62], [.06, .9], [.2, .96], [.6, .8], [.88, .66], [1, .46]], cab: [.13, .37, .5, .65], H: 1.21, box: 1.25, wing: 'low', lights: 'pop', vents: 2 },
  oni: { deck: [[0, .74], [.04, 1.0], [.2, 1.03], [.62, .93], [.92, .8], [1, .58]], cab: [.17, .34, .53, .69], H: 1.35, box: .75, wing: 'gt', lights: 'wide', vents: 3 },
  umi: { deck: [[0, .56], [.06, .84], [.22, .88], [.62, .8], [.88, .68], [1, .44]], cab: [.3, .36, .55, .64], H: 1.2, box: 1.5, lights: 'pop', open: 1 },
  suzume: { deck: [[0, .62], [.05, .86], [.25, .9], [.66, .76], [.9, .64], [1, .46]], cab: [.17, .36, .56, .78], H: 1.16, box: 1.1, wing: 'lip', lights: 'round', vents: 4, mid: 1 },
  daiku: { deck: [[0, .7], [.02, .72], [.6, .72], [.62, .98], [.95, .92], [1, .62]], cab: [.6, .63, .85, .985], H: 1.74, box: .1, lights: 'square', truck: 1 },
  okami: { deck: [[0, .72], [.04, 1.0], [.18, 1.03], [.64, .92], [.93, .78], [1, .56]], cab: [.15, .29, .54, .7], H: 1.38, box: .65, wing: 'gt', lights: 'slim', vents: 3, doors: 4, bonnet: '#17181b' },
  taka: { deck: [[0, .74], [.03, .98], [.2, 1.0], [.64, .93], [.93, .78], [1, .56]], cab: [.02, .07, .55, .7], H: 1.42, box: .5, lights: 'wide', doors: 4, rack: 1 },
  hibana: { deck: [[0, .74], [.05, 1.0], [.26, 1.02], [.58, .84], [.86, .6], [1, .36]], cab: [.27, .42, .55, .75], H: 1.2, box: .45, wing: 'low', lights: 'pop', vents: 5, mid: 1 },
  kuma: { deck: [[0, .78], [.04, 1.02], [.18, 1.04], [.66, .95], [.94, .82], [1, .58]], cab: [.13, .28, .55, .71], H: 1.4, box: .8, lights: 'wide', doors: 4, sunroof: 1, chrome: 1 },
  ryujin: { deck: [[0, .64], [.05, .98], [.22, 1.03], [.62, .84], [.9, .7], [1, .44]], cab: [.14, .36, .52, .68], H: 1.25, box: 1.0, wing: 'big', lights: 'slim', vents: 6, flare: .13, bonnet: '#1a1b1e', roof: '#151618' },
};
const curve = (pts, t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return lerp(a[1], b[1], smooth(a[0], b[0], t) * 0.5 + 0.5 * (t - a[0]) / (b[0] - a[0])); } return pts[pts.length - 1][1]; };

function shell(rows) { // rows of points -> smooth surface
  const p = [], ix = [], u = [], m = rows[0].length; rows.forEach(r => r.forEach(q => { p.push(q[0], q[1], q[2]); u.push(q[3], q[4]); }));
  for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < m - 1; i++) { const s = j * m + i; ix.push(s, s + m, s + 1, s + 1, s + m, s + m + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

function livery(id, color, S) { // the car seen from above, nose at the top
  const w = 512, h = 1024, c = canvas(w, h), g = c.getContext('2d'), R = rng(id.length + 4), X = v => w / 2 + v * w / 2, Y = t => h * (1 - t), cab = S.cab;
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  const poly = (pts, fill) => { g.fillStyle = fill; g.beginPath(); [...pts, ...pts.slice().reverse().map(([x, t]) => [-x, t])].forEach(([x, t], i) => i ? g.lineTo(X(x), Y(t)) : g.moveTo(X(x), Y(t))); g.fill(); };
  if (S.two) { g.fillStyle = '#17181a'; g.fillRect(0, 0, w * 0.075, h); g.fillRect(w * 0.925, 0, w, h); g.fillRect(0, 0, w, 26); g.fillRect(0, h - 26, w, 26); }
  if (S.bonnet) poly([[.6, .935], [.72, .9], [.74, cab[3] + .01]], S.bonnet);
  const line = (pts, lw = 3, st = 'rgba(8,8,10,.8)') => { g.strokeStyle = st; g.lineWidth = lw; g.lineJoin = 'round'; for (const s of [1, -1]) { g.beginPath(); pts.forEach(([x, t], i) => i ? g.lineTo(X(x * s), Y(t)) : g.moveTo(X(x * s), Y(t))); g.stroke(); } };
  if (!S.truck) { line([[0, .945], [.6, .935], [.72, .9], [.74, cab[3] + .01], [0, cab[3] - .004]]); line([[0, .945], [.6, .935], [.72, .9], [.74, cab[3] + .01]], 1.5, 'rgba(255,255,255,.18)'); }
  if (!S.truck && cab[0] > .08) line([[0, .03], [.74, .035], [.76, cab[0] + .01], [0, cab[0]]]); // boot
  line([[.93, .42], [.98, .42]], 3); line([[.9, .64], [1, .64]], 3); line([[.9, .36], [1, .36]], 3); if (S.doors === 4) line([[.88, .5], [1, .5]], 4);
  if (!S.truck) { line([[.3, .92], [.22, cab[3] + .03]], 6, 'rgba(0,0,0,.13)'); line([[.27, .92], [.19, cab[3] + .03]], 3, 'rgba(255,255,255,.12)'); }
  g.fillStyle = 'rgba(6,6,8,.9)'; const slot = (x, t, a, b, r = 0) => { for (const s of x ? [1, -1] : [1]) { g.save(); g.translate(X(x * s), Y(t)); g.rotate(r * s); g.fillRect(-a / 2, -b / 2, a, b); g.restore(); } };
  if (S.vents === 1) { slot(.42, .8, 74, 12, .12); slot(.42, .785, 74, 8, .12); } if (S.vents === 2) { slot(.3, .82, 86, 26, .25); slot(0, .78, 90, 16); } if (S.vents === 3) { slot(.46, .83, 60, 14, .1); slot(.46, .805, 60, 14, .1); slot(.46, .78, 60, 14, .1); slot(0, .86, 120, 14); }
  if (S.vents === 6) { slot(.38, .85, 110, 22, .3); slot(.38, .82, 110, 12, .3); slot(.52, .75, 70, 12, .1); slot(.52, .73, 70, 12, .1); slot(0, .765, 110, 18); }
  if (S.mid) for (let k = 0; k < 6; k++) slot(0, .085 + k * (cab[0] - .1) / 6, 210 - k * 8, 9); if (S.vents === 5) { slot(.62, .9, 60, 10, .2); slot(.8, .33, 26, 90); } if (S.vents === 4) slot(.4, .9, 60, 10);
  if (!S.truck) { g.fillStyle = 'rgba(10,10,12,.92)'; g.fillRect(X(-.66), Y(cab[3] + .012), X(.66) - X(-.66), 11); } // cowl under the windscreen
  g.fillStyle = 'rgba(16,16,18,.95)'; g.fillRect(X(-.5), 0, X(.5) - X(-.5), 13); g.fillStyle = '#e8e8e4'; g.fillRect(X(-.17), h - 11, X(.17) - X(-.17), 11);
  if (id === 'oni' || id === 'hayate' || id === 'umi') { g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(X(-.2), 0, 40, h); g.fillRect(X(.2) - 40, 0, 40, h); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${R() < .5 ? '60,50,40' : '255,255,255'},${R() * .05})`; g.fillRect(R() * w, R() * h, 1 + R() * 3, 1 + R() * 5); } // road dust
  const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(0,0,0,.2)'); q.addColorStop(.07, 'rgba(0,0,0,0)'); q.addColorStop(.93, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  return tex(c, { repeat: false, aniso: 8 });
}

export function makeCar(id, spec, color, { hi = true, rims = '#b9bdc2', shade = false } = {}) {
  const S = SHAPE[id], W = spec.wid, L = spec.len, G = new THREE.Group(), body = new THREE.Group(); G.add(body); const z = t => (t - 0.5) * L;
  const gloss = hi ? p => new THREE.MeshPhysicalMaterial({ ...p, clearcoat: 1, clearcoatRoughness: 0.06 }) : p => new THREE.MeshStandardMaterial(p), sun = m => shade ? shaded(m) : m;
  const paint = sun(gloss({ map: livery(id, color, S), roughness: hi ? 0.34 : 0.22, metalness: 0.25, envMapIntensity: 1.15, side: THREE.DoubleSide }));
  const glass = gloss({ color: '#07090b', roughness: 0.05, metalness: 0.2, envMapIntensity: 1.6, side: THREE.DoubleSide }), trim = sun(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.2 }));
  const add = (g, m, sh = true) => { const o = new THREE.Mesh(g, m); o.castShadow = sh; body.add(o); return o; };
  const za = spec.L * (1 - spec.wf), zb = -spec.L * spec.wf, fa = 0.5 + za / L, ra = 0.5 + zb / L, fl = S.flare || .045;
  const plan = t => { const n = Math.abs(t - 0.5) * 2, w = 1 - Math.pow(n, 5 + S.box * 3) * (S.truck ? .08 : .3), f = v => Math.exp(-(((t - v) / 0.085) ** 2)); return w * (1 - fl + fl * Math.max(f(fa), f(ra))) * W / 2; };
  const arch = t => { let y = lerp(0.42, 0.19, smooth(0, 0.08, t) * smooth(1, 0.92, t)); for (const c of [za, zb]) { const d = z(t) - c, r = spec.R + .055; if (Math.abs(d) < r) y = Math.max(y, spec.R + Math.sqrt(r * r - d * d) * .98); } return y; };
  // body: extra slices round the wheels, so the arches are round
  const ts = new Set(); for (let j = 0; j <= 44; j++) { const a = j / 44; ts.add(+clamp(0.5 - Math.cos(a * Math.PI) * 0.275 + (a - 0.5) * 0.45, 0, 1).toFixed(4)); } for (const c of [fa, ra]) for (let k = -8; k <= 8; k++) ts.add(+clamp(c + Math.sin(k / 8 * 1.5708) * (spec.R + .056) / L, 0, 1).toFixed(4)); if (S.truck) for (const t of [.601, .619]) ts.add(t);
  const NX = 24, rows = [...ts].sort((a, b) => a - b).map(t => { const hw = plan(t), top = curve(S.deck, t), low = Math.min(arch(t), top - .06), row = []; for (let i = 0; i <= NX; i++) { const u = i / NX * 2 - 1, an = u * Math.PI / 2, sx = Math.sign(u) * Math.pow(Math.abs(Math.sin(an)), S.truck ? .3 : .5), cy = Math.pow(Math.max(0, Math.cos(an)), S.truck ? .25 : .42), x = -sx * hw * (1 - Math.pow(Math.abs(t - 0.5) * 2, 16) * 0.06); row.push([x, low + (top - low) * cy, z(t), 0.5 - x / W, t]); } return row; });
  add(shell(rows), paint).receiveShadow = hi;
  const B = new Builder(), dark = col('#141518'), paintC = col(color), chrome = col('#d5d8da'), roofC = S.roof ? col(S.roof) : paintC;
  for (const [r, s] of [[rows[0], -1], [rows[rows.length - 1], 1]]) for (let i = 0; i < NX; i++) { const a = r[i], b = r[i + 1], A = [a[0], a[1], a[2]], E = [b[0], b[1], b[2]], A0 = [a[0], .19, a[2]], E0 = [b[0], .19, b[2]]; s > 0 ? B.quad(E0, A0, A, E, dark) : B.quad(A0, E0, E, A, dark); }
  B.box(0, .3, 0, W * .8, .24, L * .82, 0, dark); // underbody, so the arches are not see-through
  const [c0, c1, c2, c3] = S.cab, dk = t => curve(S.deck, t);
  if (S.open) { // roadster: seats, driver, windscreen
    const y = t => dk(t) + .014, leather = col('#6b3d24'), floor = col('#141214'); B.quad([-W * .37, y(c0), z(c0)], [-W * .36, y(c3), z(c3)], [W * .36, y(c3), z(c3)], [W * .37, y(c0), z(c0)], floor);
    for (const s of [1, -1]) { B.box(s * W * .19, y(.42) - .02, z(.44), .44, .14, .46, 0, leather); B.box(s * W * .19, y(.36) + .1, z(.365), .46, .34, .16, 0, leather, -.25); B.box(s * W * .19, y(.33) + .3, z(.345), .24, .14, .1, 0, leather, -.2); B.box(s * W * .2, y(.31) + .2, z(.315), .34, .05, .05, 0, chrome); for (const e of [1, -1]) B.box(s * W * .2 + e * .15, y(.31) + .08, z(.315), .05, .26, .05, 0, chrome); }
    B.box(0, y(.46), z(.47), .2, .1, .9, 0, dark); B.box(0, y(.58), z(.585), W * .7, .12, .26, 0, dark); const g = new Builder(), h = .34; g.quad([-W * .35, y(c3) - .02, z(c3)], [W * .35, y(c3) - .02, z(c3)], [W * .31, y(c3) + h, z(c2)], [-W * .31, y(c3) + h, z(c2)], dark); const gm = glass.clone(); gm.color.set('#6d7f88'); gm.transparent = true; gm.opacity = .45; add(g.geo(), gm, false);
    B.box(0, y(c3) + h, z(c2), W * .64, .045, .05, 0, dark); for (const s of [1, -1]) B.quad(...(s > 0 ? [[W * .35, y(c3), z(c3)], [W * .32, y(c3), z(c3)], [W * .29, y(c3) + h, z(c2)], [W * .32, y(c3) + h, z(c2)]] : [[-W * .32, y(c3), z(c3)], [-W * .35, y(c3), z(c3)], [-W * .32, y(c3) + h, z(c2)], [-W * .29, y(c3) + h, z(c2)]]), dark);
    B.pole(-W * .19, y(.42) - .05, z(.42), .2, .42, col('#23262b'), 10); B.pole(-W * .19, y(.42) + .36, z(.425), .13, .2, col('#e9e6dd'), 12); B.box(-W * .19, y(.42) + .47, z(.425) + .1, .2, .08, .08, 0, dark); for (const e of [1, -1]) B.box(-W * .19 + e * .2, y(.46) + .16, z(.5), .09, .09, .42, e * -.25, col('#23262b')); B.box(-W * .19, y(.5) + .14, z(.545), .34, .34, .04, 0, dark, .9);
  } else {
    const cabin = (grow, from, to, gl) => { const rs = []; for (let j = 0; j <= 22; j++) { const t = lerp(from, to, j / 22), base = dk(t) - 0.05, rise = t < c1 ? smooth(c0, c1, t) * .45 + .55 * (t - c0) / (c1 - c0) : t > c2 ? smooth(c3, c2, t) * .3 + .7 * (c3 - t) / (c3 - c2) : 1, top = lerp(base, S.H, clamp(rise, 0, 1)) + grow, bw = W / 2 * (S.truck ? .95 : .84), tw = W / 2 * lerp(S.truck ? .92 : 0.8, S.truck ? .8 : 0.62, clamp(rise, 0, 1)), row = [];
        for (let i = 0; i <= 16; i++) { const u = i / 16 * 2 - 1, a = Math.abs(u), x = -Math.sign(u) * (gl ? lerp(tw * a / .72, lerp(tw, bw, (a - .72) / .28), a > .72 ? 1 : 0) : tw * a * .985), y = a > .72 && gl ? lerp(top - .03, base, (a - .72) / .28) : top - .03 * (a / .72) ** 2; row.push([x, y, z(t), 0.5 - x / W, t]); } rs.push(row); } return shell(rs); };
    add(cabin(0, c0, c3, true), glass); const roofMat = sun(gloss({ color: new THREE.Color(S.roof || color).multiplyScalar(0.96), roughness: hi ? 0.34 : 0.22, metalness: 0.25, envMapIntensity: 1.15, side: THREE.DoubleSide })); add(cabin(0.012, c1 - .012, c2 + .012, false), roofMat, false);
    for (const s of [1, -1]) { // pillars
      const bw = S.truck ? .93 : .82, tw = S.truck ? .81 : .635, P = (t, k, up) => { const r = t < c1 ? (t - c0) / (c1 - c0) : (c3 - t) / (c3 - c2); return [s * W / 2 * lerp(bw, tw, clamp(r, 0, 1)) * k, lerp(dk(t) - .02, S.H, clamp(r * .9 + smooth(0, 1, r) * .1, 0, 1)) + up, z(t)]; };
      for (const [a, b] of [[c0 + .02, c1], [c3 - .012, c2]]) { const A = P(a, 1, .015), E = P(b, 1, .012), A2 = P(a, .9, .03), E2 = P(b, .9, .022); ((a < b) === (s > 0)) ? B.quad(A, A2, E2, E, paintC) : B.quad(A, E, E2, A2, paintC); }
      const post = (t, w, c) => { const y0 = dk(t) - .03, x0 = s * (W / 2 * (S.truck ? .95 : .84) + .008), x1 = s * (W / 2 * (S.truck ? .8 : .62) + .012), a = z(t) - w / 2, b = z(t) + w / 2, q = [[x0, y0, a], [x1, S.H - .02, a], [x1, S.H - .02, b], [x0, y0, b]]; s > 0 ? B.quad(q[3], q[2], q[1], q[0], c) : B.quad(...q, c); };
      if (!S.truck) { const m = lerp(c1, c2, S.doors === 4 ? .48 : .12); post(m, .07, dark); if (S.doors === 4) post(lerp(c1, c2, .02), .16, paintC); if (id === 'taka') post(.2, .1, paintC); }
    }
    if (S.sunroof) B.box(0, S.H + .012, z(lerp(c1, c2, .66)), W * .4, .02, .5, 0, dark);
    if (S.rack) { for (const s of [1, -1]) B.box(s * W * .27, S.H + .07, z(.3), .04, .05, L * .4, 0, dark); for (const t of [.16, .42]) B.box(0, S.H + .1, z(t), W * .66, .04, .06, 0, chrome); for (let k = 0; k < 2; k++) { B.pole(0, S.H + .12 + k * .2, z(.29), .31, .19, dark, 16); } B.pole(0, S.H + .52, z(.29), .19, .01, col('#b9bdc2'), 12); }
  }
  if (S.truck) { const y = .72, a = .015, b = .595, m = (a + b) / 2, l = (b - a) * L, in1 = col('#8f9294'); B.box(0, y + .02, z(m), W * .93, .03, l, 0, in1); for (let k = 0; k < 9; k++) B.box(W * .42 * (k / 4 - 1), y + .045, z(m), .035, .02, l, 0, col('#77797b')); for (const s of [1, -1]) B.box(s * W * .475, y + .15, z(m), .045, .3, l, 0, paintC); B.box(0, y + .15, z(a), W * .95, .3, .045, 0, paintC); B.box(0, y + .3, z(b + .004), W * .9, .6, .04, 0, dark);
    const wood = col('#b98a52'), w2 = col('#96683a'); for (let k = 0; k < 4; k++) B.box(-W * .3 + k * .13, y + .09 + (k % 2) * .05, z(.3), .11, .06, l * .86, .02 * k, k % 2 ? wood : w2); B.box(W * .24, y + .2, z(.44), .42, .3, .4, .12, col('#a5402b')); B.box(W * .24, y + .36, z(.44), .3, .03, .05, .12, dark); B.pole(W * .22, y + .05, z(.17), .22, .16, dark, 14); B.pole(W * .22, y + .21, z(.17), .22, .15, dark, 14); }
  for (const s of [1, -1]) { B.box(s * (W / 2 * (1 - fl) + .06), dk(S.truck ? .9 : c3) + (S.truck ? .2 : .07), z(S.truck ? .955 : c3 - .035), .2, .13, .11, s * -.2, S.two || S.truck ? dark : paintC); B.box(s * (W / 2 * (1 - fl) - .035), .23, (za + zb) / 2, .1, .1, spec.L - spec.R * 2.5, 0, dark); }
  const dy = S.deck[2][1];
  if (S.wing === 'gt') { B.box(0, dy + .26, z(.03), W * .94, .035, .3, 0, dark, .12); for (const s of [1, -1]) { B.box(s * W * .3, dy + .1, z(.045), .03, .3, .16, 0, dark); B.box(s * W * .47, dy + .27, z(.03), .02, .17, .34, 0, paintC); } }
  if (S.wing === 'big') { B.box(0, dy + .36, z(.015), W * .98, .04, .36, 0, dark, .14); B.box(0, dy + .42, z(-.01), W * .96, .03, .12, 0, dark, .4); for (const s of [1, -1]) { B.box(s * W * .26, dy + .16, z(.04), .035, .42, .22, 0, dark); B.box(s * W * .49, dy + .36, z(.01), .025, .26, .44, 0, paintC); B.box(s * W * .43, .2, z(.985), .02, .16, .4, 0, dark); } }
  if (S.wing === 'low') { B.box(0, dy + .1, z(.035), W * .8, .04, .24, 0, paintC, .1); for (const s of [1, -1]) B.box(s * W * .37, dy + .02, z(.04), .05, .16, .2, 0, paintC); } if (S.wing === 'lip') B.box(0, dy + .02, z(.03), W * .72, .05, .16, 0, dark, .15);
  if (S.chrome) { B.box(0, .62, z(1) + .01, W * .42, .2, .04, 0, chrome); for (let k = -4; k <= 4; k++) B.box(k * W * .045, .62, z(1) + .035, .02, .16, .01, 0, dark); for (const s of [1, -1]) B.box(s * (W / 2 * .85), dk(.4) - .035, z(.42), .02, .025, L * .5, 0, chrome); }
  if (!S.truck) B.box(0, .19, z(.99), W * .74, .03, .14, 0, dark); B.box(-W * .27, .28, z(0) - .03, .1, .1, .16, 0, col('#777')); if (S.flare) B.box(W * .27, .28, z(0) - .03, .1, .1, .16, 0, col('#777')); if (!S.open && !S.truck) for (let k = 0; k < 2; k++) B.box(k ? .3 : -.24, dk(c3) + .05, z(c3 - .008), .5, .012, .018, .1, dark);
  const bm = add(B.geo(), trim); bm.receiveShadow = false;
  // lights
  const hl = new THREE.MeshBasicMaterial({ color: '#dfe6ea' }), tl = new THREE.MeshBasicMaterial({ color: '#5a0808' }), H1 = new Builder(), T1 = new Builder(), wh = col('#fff'), hs = { square: [.33, .1, .2], slim: [.34, .06, .24], pop: [.3, .05, .2], wide: [.4, .07, .22], round: [.2, .07, .2] }[S.lights], hz = S.truck ? .995 : .962, hy = S.truck ? .58 : dk(.965) - .035;
  for (const s of [1, -1]) { H1.box(s * (S.truck ? W * .345 : plan(.965) - hs[0] / 2 - .03), hy, z(hz), hs[0], S.truck ? .16 : hs[1], S.truck ? .06 : hs[2], S.truck ? 0 : s * -.18, wh, S.truck ? 0 : .28); T1.box(s * (S.truck ? W * .42 : plan(.012) - .2), S.truck ? .56 : dk(.008) - .05, z(S.truck ? -.004 : .009), S.truck ? .16 : .36, .1, .1, 0, wh); }
  add(H1.geo(), hl, false); add(T1.geo(), tl, false);
  // wheels with real spokes
  const wheels = [], tyre = new THREE.MeshStandardMaterial({ color: '#0f1011', roughness: .95 }), rim = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28, metalness: .75 }), tw = S.flare ? .29 : .235, wg = new THREE.CylinderGeometry(spec.R, spec.R, tw, 24).rotateZ(Math.PI / 2), rb = new Builder(), rc = col(rims), rr = spec.R * .72, black = col('#08090a'), N = 20;
  for (const s of [1, -1]) { const x = s * (tw / 2 + .004), P = (a, r, o = 0) => [x + s * o, Math.cos(a) * r, Math.sin(a) * r]; for (let k = 0; k < N; k++) { const a = k / N * 6.2832, b = (k + 1) / N * 6.2832, q = (r0, r1, o0, o1, c) => s > 0 ? rb.quad(P(a, r0, o0), P(a, r1, o1), P(b, r1, o1), P(b, r0, o0), c) : rb.quad(P(b, r0, o0), P(b, r1, o1), P(a, r1, o1), P(a, r0, o0), c); q(.001, rr, 0, 0, black); q(rr * .93, rr * 1.04, .012, .012, rc); q(.001, rr * .22, .016, .012, rc); } const n = S.chrome || S.truck ? 8 : 5; for (let k = 0; k < n; k++) { const a = k / n * 6.2832; rb.box(x + s * .004, Math.cos(a) * rr * .55, Math.sin(a) * rr * .55, .02, rr * .9, n > 5 ? .035 : .055, 0, rc, a); } }
  const rg = rb.geo(); for (const [s, zz] of [[1, za], [-1, za], [1, zb], [-1, zb]]) { const w = new THREE.Group(); w.position.set(s * (W / 2 - tw / 2 - .012), spec.R, zz); w.add(new THREE.Mesh(wg, tyre), new THREE.Mesh(rg, rim)); w.children[0].castShadow = true; G.add(w); wheels.push(w); }
  // soft shadow under the car
  const sc = canvas(64, 128), sg = sc.getContext('2d'); sg.filter = 'blur(7px)'; sg.fillStyle = '#000'; sg.fillRect(13, 14, 38, 100); const under = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.62, L * 1.26).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex(sc, { repeat: false }), transparent: true, opacity: .72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); under.position.y = .03; under.renderOrder = 2; G.add(under);
  // the car's own sun shadow in the light version: a flat dark shape pushed away from the sun
  const cc = canvas(64, 128), cg = cc.getContext('2d'); cg.filter = 'blur(2.5px)'; cg.fillStyle = '#000'; cg.beginPath(); cg.roundRect(10, 9, 44, 110, 12); cg.fill(); const cast = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.42, L * 1.16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex(cc, { repeat: false }), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); cast.renderOrder = 2; cast.position.y = .025; cast.visible = shade; G.add(cast);
  return { group: G, body, wheels, hl, tl, spec, id, under, cast, dispose() { G.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } }); G.removeFromParent(); } };
}
