// Every surface in the game is painted here in code: asphalt, soil, moss, rock, leaves, smoke.
import * as THREE from 'three';
import { rng, clamp, lerp, smooth } from './track.js';

const hash = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 2147483647 - 58); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function noise(x, y, s = 1, p = 0) { // smooth value noise; p = repeat, for textures that tile
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const w = q => p ? ((q % p) + p) % p : q, a = w(xi), b = w(xi + 1), c = w(yi), d = w(yi + 1);
  return lerp(lerp(hash(a, c, s), hash(b, c, s), u), lerp(hash(a, d, s), hash(b, d, s), u), v);
}
export function fbm(x, y, s = 1, o = 4, p = 0) { let a = 0.5, t = 0, m = 0; for (let i = 0; i < o; i++) { t += a * noise(x, y, s + i, p); m += a; a *= 0.5; x *= 2; y *= 2; p *= 2; } return t / m; }

export const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function tex(c, { srgb = true, repeat = true, aniso = 4, mip = true } = {}) {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso;
  if (!mip) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } return t;
}
function paint(n, f) { // f(u,v) -> [r,g,b,height]
  const c = canvas(n), g = c.getContext('2d'), im = g.createImageData(n, n), d = im.data, h = new Float32Array(n * n);
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i++) { const q = f(x / n, y / n, x, y); d[i * 4] = q[0]; d[i * 4 + 1] = q[1]; d[i * 4 + 2] = q[2]; d[i * 4 + 3] = 255; h[i] = q[3]; }
  g.putImageData(im, 0, 0); return { c, g, h, n };
}
function normals(h, n, k) {
  const c = canvas(n), g = c.getContext('2d'), im = g.createImageData(n, n), d = im.data, m = n - 1;
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i++) {
    const dx = (h[y * n + ((x + 1) & m)] - h[y * n + ((x - 1) & m)]) * k, dy = (h[((y + 1) & m) * n + x] - h[((y - 1) & m) * n + x]) * k, l = 1 / Math.hypot(dx, dy, 1);
    d[i * 4] = 128 - dx * l * 127; d[i * 4 + 1] = 128 + dy * l * 127; d[i * 4 + 2] = 128 + l * 127; d[i * 4 + 3] = 255;
  }
  g.putImageData(im, 0, 0); return tex(c, { srgb: false });
}

export function asphalt(n) {
  const R = rng(5), f = n / 512;
  const p = paint(n, (u, v, x, y) => {
    const grain = hash(x, y, 7), stone = hash(x >> 1, y >> 1, 9), big = fbm(u * 6, v * 6, 3, 4, 6), patch = fbm(u * 3, v * 3, 21, 3, 3);
    let q = 68 + (grain - 0.5) * 26 + (stone > 0.92 ? 22 : stone < 0.1 ? -14 : 0) + (big - 0.5) * 9 + (patch - 0.5) * 8;
    return [q * 1.01, q, q * 0.985, grain * 0.5 + stone * 0.7 + big * 0.4];
  });
  const g = p.g; g.lineCap = 'round';
  for (let k = 0; k < 4; k++) { // cracks, and the tar that fills some of them
    let x = R() * n, y = R() * n, a = R() * 6.28; const tar = k === 0; g.strokeStyle = tar ? 'rgba(20,20,22,.42)' : 'rgba(18,18,19,.38)'; g.lineWidth = (tar ? 2.2 : 0.7) * f;
    const pts = [[x, y]]; for (let i = 0; i < 46; i++) { a += (R() - 0.5) * 1.1; x += Math.cos(a) * 3.4 * f; y += Math.sin(a) * 3.4 * f; pts.push([x, y]); }
    for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0] + ox, q[1] + oy) : g.moveTo(q[0] + ox, q[1] + oy)); g.stroke(); }
  }
  return { map: tex(p.c, { aniso: 8 }), normal: normals(p.h, n, 1.1) };
}

export function ground(n, season) {
  const R = rng(9), pick = a => a[Math.floor(R() * a.length)];
  const base = { summer: [58, 44, 30], autumn: [96, 58, 28], spring: [82, 70, 48], winter: [186, 196, 210] }[season];
  const lit = paint(n, (u, v, x, y) => { const a = fbm(u * 8, v * 8, 4, 4, 8), g = hash(x, y, 2), k = season === 'winter' ? 0.86 + a * 0.24 + (g - 0.5) * 0.05 : 0.55 + a * 0.75 + (g - 0.5) * 0.3; return [base[0] * k, base[1] * k, base[2] * k, a * 2 + g * 0.6]; });
  const lc = { summer: ['#6b4a2b', '#4d3520', '#7d5a35', '#3a2a1a', '#56492a'], autumn: ['#b5541c', '#c9791f', '#8f3417', '#d79a2c', '#6e3a1b', '#a3281a'], spring: ['#e7c3cb', '#f3dfe2', '#d9a9b6', '#7c6a44', '#94835a'], winter: ['#dfe7f0', '#cfdae6', '#b9c8d8', '#eef3f8', '#a99f92'] }[season];
  const g = lit.g, f = n / 512; const count = season === 'winter' ? 1500 : 5200;
  for (let i = 0; i < count; i++) { const x = R() * n, y = R() * n, a = R() * 3.14, l = (season === 'summer' ? 4 + R() * 8 : 2 + R() * 3.4) * f; g.globalAlpha = 0.35 + R() * 0.55; g.fillStyle = g.strokeStyle = pick(lc);
    for (const ox of x < 14 ? [0, n] : x > n - 14 ? [0, -n] : [0]) { if (season === 'summer') { g.lineWidth = 0.9 * f; g.beginPath(); g.moveTo(x + ox - Math.cos(a) * l, y - Math.sin(a) * l); g.lineTo(x + ox + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
      else { g.beginPath(); g.ellipse(x + ox, y, l, l * 0.55, a, 0, 7); g.fill(); } } }
  g.globalAlpha = 1;
  const gc = { summer: [52, 62, 32], autumn: [98, 84, 40], spring: [82, 104, 46], winter: [176, 187, 202] }[season];
  const grs = paint(n, (u, v, x, y) => { const a = fbm(u * 10, v * 10, 14, 4, 10), q = hash(x, y, 12), k = season === 'winter' ? 0.84 + a * 0.28 + (q - 0.5) * 0.06 : 0.5 + a * 0.8 + (q - 0.5) * 0.35; return [gc[0] * k, gc[1] * k, gc[2] * k, a + q]; });
  for (let i = 0; i < (season === 'winter' ? 500 : 6500); i++) { const x = R() * n, y = R() * n, a = R() * 6.28, l = (3 + R() * 7) * f, k = 0.6 + R() * 0.9; grs.g.strokeStyle = `rgba(${gc[0] * k | 0},${gc[1] * k | 0},${gc[2] * k | 0},.8)`; grs.g.lineWidth = f; grs.g.beginPath(); grs.g.moveTo(x, y); grs.g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); grs.g.stroke(); }
  const rock = paint(n, (u, v, x, y) => { const a = fbm(u * 5, v * 5, 31, 5, 5), r = Math.abs(fbm(u * 7, v * 7, 37, 4, 7) - 0.5) * 2, q = hash(x, y, 33), k = 0.5 + a * 0.6 + Math.min(r * 1.1, 0.42) * 0.6 + (q - 0.5) * 0.16; return [104 * k, 100 * k, 92 * k, a * 2 + r * 3]; });
  const mac = paint(256, (u, v) => { const a = fbm(u * 4, v * 4, 51, 5, 4) * 255, b = fbm(u * 8, v * 8, 61, 4, 8) * 255; return [a, b, 0, 0]; });
  return { litter: tex(lit.c), grass: tex(grs.c), rock: tex(rock.c), macro: tex(mac.c, { srgb: false }), normal: normals(rock.h.map((h, i) => h * 0.5 + lit.h[i] * 0.5), n, 1.6) };
}

export function leaves(kind) { // see-through picture of a branch or a clump of leaves
  const n = 256, c = canvas(n), g = c.getContext('2d'), R = rng(kind.length * 7 + 3);
  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join()})`;
  if (kind === 'cedar' || kind === 'snowy') { const snowy = kind === 'snowy'; // one flat branch, trunk end at the bottom
    g.lineCap = 'round';
    for (let pass = 0; pass < 3; pass++) for (let i = 0; i < 34; i++) { const t = i / 34, y = n - 6 - t * (n - 18), w = (1 - t * 0.86) * 104 * (0.75 + R() * 0.3);
      for (const s of [-1, 1]) { const x2 = n / 2 + s * w, y2 = y - w * 0.52; const k = pass / 2 * 0.6 + t * 0.35 + R() * 0.2; g.strokeStyle = snowy && (pass === 2 || (pass === 1 && R() < 0.45)) ? mix([150, 168, 188], [244, 248, 253], R() * 0.6 + t * 0.4) : mix([14, 26, 15], [64, 90, 42], clamp(k, 0, 1)); if (snowy && pass === 2) g.lineWidth = 6; g.lineWidth = 7 - pass * 2; g.beginPath(); g.moveTo(n / 2, y); g.quadraticCurveTo(n / 2 + s * w * 0.6, y - w * 0.16, x2 + (R() - 0.5) * 8, y2 + (R() - 0.5) * 8); g.stroke();
        for (let q = 0.25; q < 1; q += 0.16) { const bx = lerp(n / 2, x2, q), by = lerp(y, y2, q * q * 0.8 + q * 0.2); g.lineWidth = snowy && pass === 2 ? 4.6 : 3.4 - pass * 0.7; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + s * (6 + R() * 6), by - 10 - R() * 8); g.stroke(); } } }
    g.strokeStyle = '#3a2a1c'; g.lineWidth = 3; g.beginPath(); g.moveTo(n / 2, n); g.lineTo(n / 2, 60); g.stroke();
  } else if (kind === 'bare') { // a leafless crown with snow lying on the twigs
    g.lineCap = 'round'; const br = (x, y, a, l, w) => { if (w < 1.5) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; g.lineWidth = w; g.strokeStyle = mix([58, 46, 38], [96, 82, 70], R()); g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); if (R() < 0.75) { g.lineWidth = w * 0.62; g.strokeStyle = '#e9eff6'; g.beginPath(); g.moveTo(x, y - w * 0.3); g.lineTo(x2, y2 - w * 0.3); g.stroke(); } for (let k = 0; k < 3; k++) br(lerp(x, x2, 0.45 + R() * 0.55), lerp(y, y2, 0.45 + R() * 0.55), a + (R() - 0.5) * 1.7, l * 0.68, w * 0.68); };
    for (let k = 0; k < 7; k++) br(n / 2, n / 2, k / 7 * 6.28 + R() * 0.5, 44 + R() * 14, 8);
  } else {
    const pal = { oak: [[26, 42, 16], [88, 116, 42]], maple: [[104, 20, 10], [232, 92, 28]], gold: [[128, 72, 10], [246, 188, 52]], sakura: [[188, 118, 138], [244, 206, 215]], bush: [[30, 46, 20], [104, 128, 58]], snowbush: [[134, 150, 168], [246, 249, 253]] }[kind];
    const N = kind === 'sakura' ? 420 : 230; for (let i = 0; i < N; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 108 * (0.82 + 0.18 * Math.sin(a * 5)), x = n / 2 + Math.cos(a) * r, y = n / 2 + Math.sin(a) * r, t = i / N; g.fillStyle = mix(pal[0], pal[1], clamp(t * 0.8 + R() * 0.3, 0, 1)); g.save(); g.translate(x, y); g.rotate(R() * 6.28);
      if (kind === 'maple' || kind === 'gold') { const s = 9 + R() * 7; g.beginPath(); for (let k = 0; k < 10; k++) { const q = k / 10 * 6.28, l = k % 2 ? s * 0.42 : s * (k === 5 ? 0.6 : 1); g.lineTo(Math.cos(q) * l, Math.sin(q) * l); } g.fill(); }
      else if (kind === 'sakura') { const s = 4 + R() * 3.4; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(Math.cos(k * 1.257) * s, Math.sin(k * 1.257) * s, s * 0.72, 0, 7); g.fill(); } g.fillStyle = 'rgba(190,80,110,.55)'; g.beginPath(); g.arc(0, 0, s * 0.35, 0, 7); g.fill(); }
      else { const s = 9 + R() * 8; g.beginPath(); g.ellipse(0, 0, s, s * 0.46, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(20,30,10,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); } g.restore(); }
  }
  // fill the see-through pixels with leaf colour, so the edges don't go black far away
  const im = g.getImageData(0, 0, n, n), d = im.data; let r = 0, gr = 0, b = 0, m = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { r += d[i]; gr += d[i + 1]; b += d[i + 2]; m++; }
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = r / m; d[i + 1] = gr / m; d[i + 2] = b / m; d[i + 3] = 1; }
  g.putImageData(im, 0, 0); const t = tex(c, { repeat: false }); t.premultiplyAlpha = false; return t;
}

export function lattice() { // sprayed-concrete grid that holds up cut slopes, with weeds in the squares
  const n = 256; const p = paint(n, (u, v, x, y) => { const e = Math.min(u, 1 - u, v, 1 - v), a = fbm(u * 8, v * 8, 71, 4, 8), q = hash(x, y, 8); if (e < 0.11) { const k = 0.72 + a * 0.4 + (q - 0.5) * 0.1 - (e > 0.09 ? 0.25 : 0); return [146 * k, 144 * k, 136 * k, 2]; }
    const w = a > 0.45 ? 1 : 0, k = 0.5 + a * 0.7 + (q - 0.5) * 0.3; return w ? [62 * k, 80 * k, 36 * k, a] : [104 * k, 94 * k, 76 * k, a * 0.5]; });
  return { map: tex(p.c), normal: normals(p.h, n, 1.5) };
}
export function snowbank() { // cut face of a snow wall: a winter's worth of layers
  const n = 256, p = paint(n, (u, v, x, y) => { const a = fbm(u * 6, v * 6, 91, 4, 6), l = fbm(u * 2, v * 22, 95, 3, 2), q = hash(x, y, 9), k = 0.8 + l * 0.24 + a * 0.12 + (q - 0.5) * 0.04; return [182 * k, 195 * k, 214 * k, a + l]; }); return { map: tex(p.c), normal: normals(p.h, n, 1.3) };
}
export function puff() { const n = 128, c = canvas(n), g = c.getContext('2d'), im = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n - 0.5, v = y / n - 0.5, r = Math.hypot(u, v) * 2, f = fbm(x / n * 5, y / n * 5, 81, 4), a = clamp((1 - r) * 1.5 - (1 - f) * 0.75, 0, 1), i = (y * n + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 205 + f * 50; im.data[i + 3] = a * a * 255 * smooth(1, 0.7, r); } g.putImageData(im, 0, 0); return tex(c, { repeat: false }); }
export function glow() { const n = 64, c = canvas(n), g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.5)'); q.addColorStop(0.5, 'rgba(255,255,255,.1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, n, n); return tex(c, { repeat: false }); }
export function text(lines, { w = 256, h = 512, color = '#fff', size = 200, wear = 0.35, bg, stretch = 1 } = {}) {
  const c = canvas(w, h), g = c.getContext('2d'), R = rng(lines.join('').length * 13 + 5); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${size}px "Noto Sans JP","Hiragino Sans","Noto Sans CJK JP",sans-serif`;
  lines.forEach((t, i) => { g.save(); g.translate(w / 2, h * (i + 0.5) / lines.length); g.scale(1, stretch); g.fillText(t, 0, 0, w * 0.94); g.restore(); });
  if (wear) { g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < w * h / 26 * wear; i++) { g.globalAlpha = R(); g.fillRect(R() * w, R() * h, 1 + R() * 3, 1 + R() * 3); } }
  return tex(c, { repeat: false, aniso: 8 });
}
