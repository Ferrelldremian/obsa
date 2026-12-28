// Builds the mountain around a road: ground, forest, guardrails, walls, poles, houses.
import * as THREE from 'three';
import { rng, clamp, lerp, smooth, START } from './track.js';
import * as X from './textures.js';
import { Builder, col } from './builder.js';
import { Forest, shaded } from './fast.js';

const CELL = 2, REACH = 84;
export const shared = { wind: { value: 0 }, wet: { value: 0 }, sky: { value: new THREE.Color() } };

function cedarGeo(R) {
  const p = [], n = [], u = [], ix = []; const H = 10, layers = 9;
  for (let l = 0; l < layers; l++) { const t = l / (layers - 1), y = 2 + t * (H - 2.3), r = lerp(2.75, 0.55, Math.pow(t, 0.85)), k = l < 6 ? 12 : 8, a0 = R() * 6;
    for (let i = 0; i < k; i++) { const a = a0 + i / k * 6.283 + (R() - 0.5) * 0.35, rr = r * (0.82 + R() * 0.3), s = Math.sin(a), c = Math.cos(a), w = rr * 0.34, dy = -rr * 0.28 + (t > 0.95 ? 0.5 : 0), b = p.length / 3;
      for (const [q, e] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(s * rr * e + c * w * q, y + dy * e + (e ? 0 : 0.25), c * rr * e - s * w * q); const h = 0.35 + e * 0.5; const m = Math.hypot(h, 0.8); n.push(s * h / m, 0.8 / m, c * h / m); u.push(q * 0.5 + 0.5, e); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } }
  return finish(p, n, u, ix);
}
function leafyGeo(R, cards, squash, trunk) {
  const p = [], n = [], u = [], ix = [];
  for (let i = 0; i < cards; i++) { const a = R() * 6.283, v = lerp(-0.25, 1, Math.sqrt(R())), q = Math.sqrt(1 - Math.min(1, v * v)), rad = 0.72 + R() * 0.3, d = new THREE.Vector3(Math.sin(a) * q, v, Math.cos(a) * q), c = d.clone().multiplyScalar(rad); c.y = c.y * squash + trunk;
    const nn = d.clone().multiplyScalar(0.7).add(new THREE.Vector3((R() - 0.5) * 1.1, 0.75, (R() - 0.5) * 1.1)).normalize(), t = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), R() * 6).cross(nn).normalize(), b = nn.clone().cross(t), s = 0.34 + R() * 0.2, k = p.length / 3;
    for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(c.x + (t.x * e + b.x * f) * s, c.y + (t.y * e + b.y * f) * s, c.z + (t.z * e + b.z * f) * s); const m = new THREE.Vector3(d.x, d.y * 0.8 + 0.5, d.z).normalize(); n.push(m.x, m.y, m.z); u.push(e * 0.5 + 0.5, f * 0.5 + 0.5); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  return finish(p, n, u, ix);
}
function finish(p, n, u, ix) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; }

function leafMat(kind, hi) {
  const p = { map: X.leaves(kind), alphaTest: hi ? 0.35 : 0.45, side: THREE.DoubleSide }, m = hi ? new THREE.MeshStandardMaterial({ ...p, roughness: 0.85, envMapIntensity: 0.6 }) : new THREE.MeshLambertMaterial(p); m.alphaToCoverage = hi;
  m.onBeforeCompile = s => { s.uniforms.uWind = shared.wind;
    s.vertexShader = 'uniform float uWind;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 ip = instanceMatrix[3].xz; float sw = position.y * .012; transformed.x += sin(uWind*1.3 + ip.x*.21 + position.z) * sw; transformed.z += cos(uWind*1.1 + ip.y*.17 + position.x) * sw;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };
  return m;
}

// the light version of a surface: no mirror-like reflections, sunlight read from the course's shadow map
const cheap = (p, wetShine) => { const { roughness, metalness, envMapIntensity, ...q } = p; if (Object.hasOwn(p, 'normalMap') && !p.normalMap) delete q.normalMap; return wetShine ? new THREE.MeshPhongMaterial({ ...q, specular: '#4a5058', shininess: 45 }) : new THREE.MeshLambertMaterial(q); };
export function buildWorld(T, Q) {
  const fast = Q.level < 2, hi = Q.level > 0, bumps = hi, surf = (p, w) => fast ? cheap(bumps ? p : { ...p, normalMap: null }, w) : new THREE.MeshStandardMaterial(p), lit = m => fast ? shaded(m) : m, season = T.course.season, snow = season === 'winter', R = rng(T.course.seed), G = new THREE.Group(), n = T.n;
  const own = []; const keep = o => (own.push(o), o);
  // ---- parking areas at both ends
  const pads = [[START + 6, 1], [T.finish + 26, -1]].map(([i, side]) => { const off = T.hw[i] + 1.6 + 8.5, c = Math.cos(T.h[i]), s = Math.sin(T.h[i]); return { i, side, x: T.x[i] + c * off * side, z: T.z[i] - s * off * side, yaw: T.h[i], y: T.y[i], g: T.grade[i], w: 17, d: 44 }; });
  const padD = (p, x, z) => { const c = Math.cos(p.yaw), s = Math.sin(p.yaw), dx = x - p.x, dz = z - p.z, a = Math.abs(dx * c - dz * s) - p.w / 2, b = Math.abs(dx * s + dz * c) - p.d / 2; return Math.max(a, b); };
  const padY = (p, x, z) => p.y + ((x - p.x) * Math.sin(p.yaw) + (z - p.z) * Math.cos(p.yaw)) * p.g;
  // ---- ground heights
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (let i = 0; i < n; i++) { x0 = Math.min(x0, T.x[i]); x1 = Math.max(x1, T.x[i]); z0 = Math.min(z0, T.z[i]); z1 = Math.max(z1, T.z[i]); }
  x0 -= REACH + 6; z0 -= REACH + 6; const nx = Math.ceil((x1 + REACH + 6 - x0) / CELL) + 1, nz = Math.ceil((z1 + REACH + 6 - z0) / CELL) + 1;
  const HT = new Float32Array(nx * nz).fill(NaN), DS = new Float32Array(nx * nz).fill(999), NI = new Int32Array(nx * nz);
  const bk = 24, bx = Math.ceil(nx * CELL / bk) + 1, buckets = new Map(); for (let i = 0; i < n; i += 2) { const k = Math.floor((T.x[i] - x0) / bk) + Math.floor((T.z[i] - z0) / bk) * bx; (buckets.get(k) || buckets.set(k, []).get(k)).push(i); }
  const seed = T.course.seed, span = Math.ceil(REACH / bk) + 0;
  // big blocks first, so empty land far from the road costs nothing
  for (let bz = 0; bz * bk < nz * CELL; bz++) for (let bxx = 0; bxx * bk < nx * CELL; bxx++) {
    const near = []; for (let a = -span; a <= span; a++) for (let b = -span; b <= span; b++) { const q = buckets.get(bxx + a + (bz + b) * bx); if (q && bxx + a >= 0 && bxx + a < bx) for (const i of q) near.push(i); } if (!near.length) continue;
    for (let j = bz * bk / CELL; j < Math.min(nz, (bz + 1) * bk / CELL); j++) for (let i = bxx * bk / CELL; i < Math.min(nx, (bxx + 1) * bk / CELL); i++) {
      const x = x0 + i * CELL, z = z0 + j * CELL; let bd = 1e9, bi = 0, w1 = 0, h1 = 0, w2 = 0, h2 = 0;
      for (const q of near) { const dx = x - T.x[q], dz = z - T.z[q], d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = q; } const a = 1 / (d * d * d + 1), b = 1 / (d + 60); w1 += a; h1 += a * T.y[q]; w2 += b * b; h2 += b * b * T.y[q]; }
      const d = Math.sqrt(bd); if (d > REACH) continue; const k = j * nx + i, hr = h1 / w1, e = d - T.hw[bi] - 1.2; DS[k] = d - T.hw[bi]; NI[k] = bi;
      const nse = (X.fbm(x / 88, z / 88, seed, 4) - 0.5) * 2, fine = X.fbm(x / 13, z / 13, seed + 9, 3) - 0.5;
      let far = h2 / w2 + nse * 44 * smooth(0, 40, e + 6) + fine * 2.6; const df = clamp(far - hr, -40, 17); let y = hr - 0.07;
      if (e > 0) { y += df > 0 ? df * Math.pow(Math.min(1, e / 17), 1.15) : df * Math.pow(Math.min(1, e / 22), 1.35); y += fine * 0.6 * smooth(1, 6, e); }
      for (const p of pads) { const q = padD(p, x, z); if (q < 9) y = lerp(padY(p, x, z) - 0.09, y, smooth(1.4, 9, q)); }
      HT[k] = y;
    }
  }
  const at = (x, z) => { const u = (x - x0) / CELL, v = (z - z0) / CELL, i = clamp(Math.floor(u), 0, nx - 2), j = clamp(Math.floor(v), 0, nz - 2), a = u - i, b = v - j, k = j * nx + i; const q = lerp(lerp(HT[k], HT[k + 1], a), lerp(HT[k + nx], HT[k + nx + 1], a), b); return q === q ? q : NaN; };
  const distAt = (x, z) => DS[clamp(Math.round((z - z0) / CELL), 0, nz - 1) * nx + clamp(Math.round((x - x0) / CELL), 0, nx - 1)];
  // ---- ground mesh in tiles
  const gt = X.ground(hi ? 512 : 256, season), asp = X.asphalt(hi ? 1024 : 512); [gt.litter, gt.grass, gt.rock, gt.macro, gt.normal, asp.map, asp.normal].forEach(keep);
  const landMat = keep(surf({ map: gt.litter, normalMap: gt.normal, roughness: 1, envMapIntensity: 0.5 })); landMat.normalScale?.set(0.9, 0.9);
  landMat.onBeforeCompile = s => { Object.assign(s.uniforms, { tG: { value: gt.grass }, tR: { value: gt.rock }, tM: { value: gt.macro }, uWet: shared.wet });
    s.vertexShader = 'attribute vec2 aS; varying vec2 vS; varying vec2 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vS=aS; vW=position.xz;');
    s.fragmentShader = 'varying vec2 vS; varying vec2 vW; uniform sampler2D tG,tR,tM; uniform float uWet;\n' + s.fragmentShader.replace('#include <map_fragment>', `
      vec4 mc = texture2D(tM, vW*.021), md = texture2D(tM, vW*.0067+.3);
      vec3 lt = texture2D(map, vMapUv).rgb, gs = texture2D(tG, vMapUv*1.13).rgb, rk = texture2D(tR, vMapUv*.6).rgb;
      vec3 g0 = mix(lt, gs, smoothstep(.38,.62, vS.x*.75 + mc.r*.5 - .12)); g0 = mix(g0, rk, smoothstep(.4,.6, vS.y*.8 + mc.g*.4 - .1));
      diffuseColor.rgb *= g0 * mix(.62, 1.3, md.r) * mix(1., .6, uWet);`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(1., .62, uWet);'); }; lit(landMat);
  const N = 24, chunks = [];
  const hAt = (i, j, y) => { if (i < 0 || j < 0 || i >= nx || j >= nz) return y; const h = HT[j * nx + i]; return h === h ? h : y; };
  for (let cz = 0; cz < nz - 1; cz += N) for (let cx = 0; cx < nx - 1; cx += N) {
    const p = [], nn = [], u = [], s = [], ix = [], id = new Map(); const vert = (i, j) => { const k = j * nx + i; let q = id.get(k); if (q !== undefined) return q; q = p.length / 3; id.set(k, q); const y = HT[k], dx = (hAt(i - 1, j, y) - hAt(i + 1, j, y)) / (2 * CELL), dz = (hAt(i, j - 1, y) - hAt(i, j + 1, y)) / (2 * CELL), l = Math.hypot(dx, 1, dz), x = x0 + i * CELL, z = z0 + j * CELL; p.push(x, y, z); nn.push(dx / l, 1 / l, dz / l); u.push(x * 0.26, z * 0.26); const sl = Math.hypot(dx, dz), d = DS[k]; s.push(clamp(0.95 - d / 12, 0, 1) * (sl < 0.9 ? 1 : 0.4) + (season === 'spring' ? 0.14 : 0), smooth(0.65, 1.25, sl)); return q; };
    for (let j = cz; j < Math.min(cz + N, nz - 1); j++) for (let i = cx; i < Math.min(cx + N, nx - 1); i++) { const k = j * nx + i; if (HT[k] !== HT[k] || HT[k + 1] !== HT[k + 1] || HT[k + nx] !== HT[k + nx] || HT[k + nx + 1] !== HT[k + nx + 1]) continue; const a = vert(i, j), b = vert(i, j + 1), c = vert(i + 1, j + 1), d = vert(i + 1, j); ix.push(a, b, c, a, c, d); }
    if (!ix.length) continue; const g = finish(p, nn, u, ix); g.setAttribute('aS', new THREE.Float32BufferAttribute(s, 2)); const m = new THREE.Mesh(g, landMat); m.receiveShadow = true; m.castShadow = hi; G.add(m); chunks.push([cx, cz]);
  }
  // ---- road surface: the lines, wear, gutters and wet patches are drawn by the shader, so they stay sharp
  const yellow = season !== 'spring';
  const roadMat = keep(surf({ map: asp.map, normalMap: asp.normal, roughness: 0.9, envMapIntensity: 0.7 }, true)); roadMat.normalScale?.set(0.7, 0.7);
  roadMat.onBeforeCompile = s => { Object.assign(s.uniforms, { tL: { value: gt.litter }, tM: { value: gt.macro }, uWet: shared.wet, uSky: shared.sky });
    s.vertexShader = 'attribute vec4 aR; varying vec4 vR; varying vec2 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vR=aR; vW=position.xz;');
    s.fragmentShader = 'varying vec4 vR; varying vec2 vW; uniform sampler2D tL,tM; uniform float uWet; uniform vec3 uSky; float pud;\n' + s.fragmentShader.replace('#include <map_fragment>', `
      vec4 mc = texture2D(tM, vW*.019), mf = texture2D(tM, vW*.23); vec3 rd = texture2D(map, vMapUv).rgb * mix(.72, 1.28, mc.r);
      float L = vR.x, A = abs(L), S = vR.y, W = vR.z, fw = max(fwidth(L), .005), fs = max(fwidth(S), .005);
      rd *= 1. - .16*exp(-pow((A - W*.28)*1.9, 2.)) - .16*exp(-pow((A - W*.68)*1.9, 2.));
      float wear = smoothstep(.2, .52, mf.r + .12 - .3*exp(-pow((A - W*.5)*1.4,2.)));
      #define LN(c,w) (1. - smoothstep((w)*.5 - fw*.5, (w)*.5 + fw*.5, abs(A - (c))))
      vec3 white = vec3(.74,.73,.69), yel = vec3(.78,.46,.06);
      float red = step(.5, vR.w) * step(0., L) * step(L, W-.45) * smoothstep(.0,.03, fract(S/9.)) * (1.-smoothstep(.55,.58, fract(S/9.)));
      rd = mix(rd, vec3(.25,.075,.05)*(.6+mf.g*.8), red*.8);
      ${yellow ? 'rd = mix(rd, yel, LN(0.,.16)*wear*.92);' : 'rd = mix(rd, white, LN(0.,.15)*wear*smoothstep(.0,fs/10.,fract(S/10.))*(1.-smoothstep(.5,.5+fs/10.,fract(S/10.)))*.92);'}
      rd = mix(rd, white, LN(W-.32,.16)*wear*.95);
      float dash = smoothstep(.0,.06,fract(S/1.3+A*.3))*(1.-smoothstep(.5,.56,fract(S/1.3+A*.3)));
      rd = mix(rd, white, step(.5,vR.w)*LN(W-.92,.34)*dash*wear*.9);
      float dirt = ${snow ? 'smoothstep(W-2.1, W-.1, A) * smoothstep(.26,.5, mf.g*.55 + mc.g*.5)' : 'smoothstep(W-1.7, W+.5, A) * smoothstep(.42,.66, mf.g*.6 + mc.g*.5)'}; vec3 lv = texture2D(tL, vW*.3).rgb; rd = mix(rd, lv, dirt*${snow ? '.95' : '.75'});
      ${snow ? 'float ice = smoothstep(.5,.68, mc.g*.62 + mf.r*.42 - .2*exp(-pow((A - W*.5)*1.1,2.))); rd = mix(rd*.92, lv*.82, ice*.6);' : ''}
      float sh = smoothstep(W-fw, W+fw, A); vec3 con = vec3(.36,.35,.32)*(.55+mf.r*.8); con *= 1. - .75*(1.-smoothstep(.1,.16,abs(A-W-.42))); con *= 1.-.5*(1.-smoothstep(.02,.02+fs,abs(fract(S/2.)-.5)*2.)); con = mix(con, lv, smoothstep(.45,.6,mf.g)*.6); ${snow ? 'con = lv;' : ''} rd = mix(rd, con, sh);
      pud = uWet * smoothstep(.5,.66, mc.g*.75 + mf.r*.3) * (1.-sh*.5); rd *= mix(1., .5, uWet); rd *= 1. - pud*.35; diffuseColor.rgb *= rd;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, mix(.42,.05,pud), uWet);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(mix(normal, nonPerturbedNormal, pud*.95));').replace('#include <specularmap_fragment>', 'float specularStrength = uWet*mix(.12, 1., pud);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += uSky*uWet*(.02 + pud*.12);'); }; lit(roadMat);
  const P = (i, l, y = 0) => { const c = Math.cos(T.h[i]), s = Math.sin(T.h[i]); return [T.x[i] + c * l, T.y[i] + y, T.z[i] - s * l]; };
  const strip = (a, b, lats, y, extra) => { const p = [], nn = [], u = [], r = [], ix = [], m = lats(a).length; for (let i = a; i <= b; i++) { const ls = lats(i), g = T.grade[i], l = Math.hypot(1, g); ls.forEach(q => { const w = P(i, q, y); p.push(...w); nn.push(-Math.sin(T.h[i]) * g / l, 1 / l, -Math.cos(T.h[i]) * g / l); u.push(w[0] / 8, w[2] / 8); r.push(q, i, T.hw[i], T.warn[i]); }); if (i < b) for (let k = 0; k < m - 1; k++) { const s = (i - a) * m + k; ix.push(s, s + m, s + 1, s + 1, s + m, s + m + 1); } } const g = finish(p, nn, u, ix); g.setAttribute('aR', new THREE.Float32BufferAttribute(r, 4)); return g; };
  // ---- which side is cut into the hill, which side drops away
  const side = [new Uint8Array(n), new Uint8Array(n)]; for (const [k, sg] of [[0, 1], [1, -1]]) { const rise = new Float32Array(n); for (let i = 0; i < n; i++) { const q = P(i, sg * (T.hw[i] + 7)); rise[i] = (at(q[0], q[2]) || T.y[i]) - T.y[i]; } for (let i = 0; i < n; i++) { let s = 0; for (let j = -7; j <= 7; j++) s += rise[clamp(i + j, 0, n - 1)]; side[k][i] = s / 15 > 1.5 ? 1 : 0; } for (const p of pads) if ((p.side === 1) === (k === 0)) for (let i = p.i - 26; i < p.i + 26; i++) if (i >= 0 && i < n) side[k][i] = 2;
    for (let i = 1, a = 0; i <= n; i++) if (i === n || side[k][i] !== side[k][i - 1]) { if (i - a < 14 && a > 0 && side[k][a] !== 2) side[k].fill(side[k][a - 1] === 2 ? 0 : side[k][a - 1], a, i); a = i; } }
  const lat = X.lattice(); keep(lat.map); keep(lat.normal); const wallMat = keep(surf({ map: lat.map, normalMap: lat.normal, roughness: 0.95, side: THREE.DoubleSide }));
  const propMat = keep(surf({ vertexColors: true, roughness: 0.7, metalness: 0.05 })), railMat = keep(surf({ vertexColors: true, roughness: 0.45, metalness: 0.35, side: THREE.DoubleSide }));
  const lampMat = keep(new THREE.MeshBasicMaterial({ vertexColors: true })); const C = { rail: col('#d5d7d6'), post: col('#8c9091'), conc: col('#9a968c'), wood: col('#4a3a2b'), wire: col('#16181a'), red: col('#c02318'), white: col('#e8e6df'), org: col('#e0701a'), dark: col('#2b2d30'), yel: col('#e7b416'), tile: col(snow ? '#c3ccd8' : '#3b4148'), tile2: col(snow ? '#d5dce6' : '#50575f'), wall: col('#c9bfa9'), stone: col('#8b8a84') };
  const glowB = new Builder(), lamps = [], props = [];
  const casters = [], seg = 36; const bank = snow ? X.snowbank() : null; if (bank) { keep(bank.map); keep(bank.normal); } const bankMat = snow ? keep(surf({ map: bank.map, normalMap: bank.normal, roughness: 0.9 })) : null, tall = (i, k) => 2.2 + 1.3 * X.fbm(i / 19, k * 7, 61, 3);
  for (let a = 0; a < n - 1; a += seg) { const b = Math.min(n - 1, a + seg);
    const rg = strip(a, b, i => { const w = T.hw[i]; return [-w - 1.15, -w, -w * 0.5, 0, w * 0.5, w, w + 1.15]; }, 0); // outer edge of the surface
    const rm = new THREE.Mesh(rg, roadMat); rm.receiveShadow = true; G.add(rm);
    const B = new Builder(), M = new Builder(), wp = [], wn = [], wu = [], wi = [];
    for (const [k, sg] of [[0, 1], [1, -1]]) for (let i = a; i < b; i++) { const j = i + 1, e = T.hw[i] + 1.12, f = T.hw[j] + 1.12, up = Math.atan(T.grade[i]);
      if (snow && side[k][i] !== 2) continue;
      if (side[k][i] === 1) { // retaining wall
        const w = 4.6, pt = (q, o, l, y) => { const c = P(q, sg * o, 0); if (l) { const h = at(c[0], c[2]); c[1] = Math.max(T.y[q] + 0.7, (h || T.y[q]) + 0.35); } else c[1] += y; return c; };
        const A = pt(i, e, 0, 0.55), B2 = pt(j, f, 0, 0.55), C2 = pt(j, f + w, 1), D = pt(i, e + w, 1), base = wp.length / 3; const vv = Math.max(1, Math.round((D[1] - A[1] + w) / 2.4)); const nm = new THREE.Vector3(...B2).sub(new THREE.Vector3(...A)).cross(new THREE.Vector3(...D).sub(new THREE.Vector3(...A))).normalize(); if (nm.y < 0) nm.negate();
        [[A, i, 0], [B2, j, 0], [C2, j, vv], [D, i, vv]].forEach(([q, s, v]) => { wp.push(...q); wn.push(nm.x, nm.y, nm.z); wu.push(s / 2.4, v); }); if (sg > 0) wi.push(base, base + 1, base + 2, base, base + 2, base + 3); else wi.push(base, base + 2, base + 1, base, base + 3, base + 2);
        const m = P(i, sg * (e + 0.12)), m2 = P(j, sg * (f + 0.12)); const yw = Math.atan2(m2[0] - m[0], m2[2] - m[2]), l = Math.hypot(m2[0] - m[0], m2[2] - m[2]); M.box((m[0] + m2[0]) / 2, (m[1] + m2[1]) / 2 + 0.3, (m[2] + m2[2]) / 2, 0.24, 0.62, l + 0.02, yw, C.conc, -up);
      } else { // guardrail
        const A = P(i, sg * e, 0), D = P(j, sg * f, 0), out = 0.05 * sg; const prof = [[0.0, 0.42], [-0.07, 0.5], [0, 0.57], [-0.07, 0.65], [0, 0.73], [0.03, 0.75]];
        const at2 = (q, o, h) => { const c = P(q, sg * ((q === i ? e : f) + o)); c[1] += h; return c; }; for (let q = 0; q < prof.length - 1; q++) B.quad(at2(i, ...prof[q]), at2(j, prof[q][0], prof[q][1]), at2(j, ...prof[q + 1]), at2(i, ...prof[q + 1]), C.rail);
        if (i % 2 === 0) M.box(...P(i, sg * (e + 0.14), 0.36), 0.12, 0.8, 0.12, T.h[i], C.post);
        if (i % 10 === 0) { M.box(...P(i, sg * (e + 0.05), 0.86), 0.09, 0.2, 0.09, T.h[i], C.white); glowB.box(...P(i, sg * (e - 0.01), 0.9), 0.07, 0.07, 0.1, T.h[i], C.org); }
      } }
    if (snow) for (const [k, sg] of [[0, 1], [1, -1]]) { let run = null; const flush = () => { if (!run || run.p.length < 30) { run = null; return; } const g = new THREE.BufferGeometry(), ix = [], m = 6; for (let q = 0; q < run.p.length / 3 / m - 1; q++) for (let c = 0; c < m - 1; c++) { const v = q * m + c; sg > 0 ? ix.push(v, v + m, v + 1, v + 1, v + m, v + m + 1) : ix.push(v, v + 1, v + m, v + 1, v + m + 1, v + m); } g.setAttribute('position', new THREE.Float32BufferAttribute(run.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(run.u, 2)); g.setIndex(ix); g.computeVertexNormals(); const o = new THREE.Mesh(g, bankMat); o.castShadow = o.receiveShadow = true; G.add(o); casters.push(g); run = null; };
      for (let i = a; i <= b; i++) { if (side[k][i] === 2) { flush(); continue; } run ||= { p: [], u: [] }; const e = T.hw[i] + 1.0, h = tall(i, k), far = P(i, sg * (e + 4.2)), fy = Math.max(T.y[i] + 0.2, (at(far[0], far[2]) || T.y[i]) + 0.12); let cum = 0, prev = null; for (const [o, y] of [[0, -0.05], [0.16, h * 0.62], [0.42, h * 0.95], [1.1, h * 1.04], [2.5, null], [4.2, -1]]) { const q = P(i, sg * (e + o)); q[1] = y === -1 ? fy : y === null ? lerp(T.y[i] + h, fy, 0.35) : T.y[i] + y; if (prev) cum += Math.hypot(q[0] - prev[0], q[1] - prev[1], q[2] - prev[2]); prev = q; run.p.push(...q); run.u.push(i / 3.2, cum / 3.2); } } flush(); }
    for (const [B0, mt, cs] of [[B, railMat, true], [M, propMat, true]]) if (B0.count) { const m = new THREE.Mesh(B0.geo(), mt); if (cs && B0 === B) casters.push(m.geometry); m.castShadow = cs; m.receiveShadow = true; G.add(m); }
    if (wp.length) { const m = new THREE.Mesh(finish(wp, wn, wu, wi), wallMat); m.receiveShadow = true; m.castShadow = true; G.add(m); }
  }
  // ---- signs, mirrors, lamps on the bends
  const D = new Builder(); const lamp = (i, sg) => { const e = T.hw[i] + 1.7, p = P(i, sg * e), t = P(i, sg * (e - 2.6)); const y = Math.max(T.y[i], at(p[0], p[2]) || T.y[i]); D.pole(p[0], y - 0.5, p[2], 0.09, 7.4, C.post); D.box((p[0] + t[0]) / 2, y + 6.8, (p[2] + t[2]) / 2, 2.7, 0.09, 0.09, T.h[i], C.post); D.box(t[0], y + 6.78, t[2], 0.75, 0.12, 0.26, T.h[i], C.dark); glowB.box(t[0], y + 6.66, t[2], 0.6, 0.06, 0.2, T.h[i], col('#ffe3b0')); lamps.push(new THREE.Vector3(t[0], y + 6.5, t[2])); };
  if (snow) for (let i = 12; i < n - 8; i += 17) for (const [k, sg] of [[0, 1], [1, -1]]) { if (side[k][i] === 2 || (i + k * 8) % 34 > 16) continue; const p = P(i, sg * (T.hw[i] + 1.5)), t = P(i, sg * (T.hw[i] + 0.55)), y = T.y[i]; D.pole(p[0], y, p[2], 0.05, 5.4, C.post); D.box((p[0] + t[0]) / 2, y + 5.3, (p[2] + t[2]) / 2, 1, 0.07, 0.07, T.h[i], C.post); for (let c = 0; c < 4; c++) D.box(t[0], y + 5.15 - c * 0.24, t[2], 0.34 - c * 0.06, 0.24, 0.12, T.h[i], c & 1 ? C.white : C.red); } // poles that show ploughs where the road is
  for (const q of T.corners) { const o = -q.dir; if (q.r < 34) {
      const m = P(q.mid, o * (T.hw[q.mid] + 1.5)); const y = Math.max(m[1], at(m[0], m[2]) || m[1]) - 0.2; D.pole(m[0], y, m[2], 0.055, 2.7, C.org); D.box(m[0], y + 2.55, m[2], 0.95, 0.95, 0.09, T.h[q.mid] + Math.PI / 2 * o, C.org, 0.5); D.box(m[0] - Math.cos(T.h[q.mid]) * o * 0.06, y + 2.55, m[2] + Math.sin(T.h[q.mid]) * o * 0.06, 0.8, 0.8, 0.1, T.h[q.mid] + Math.PI / 2 * o, col('#a9bcc7'), 0.5);
      if (!snow) for (let i = q.a + 3; i < q.b - 2; i += 5) { const p = P(i, o * (T.hw[i] + 1.28)); D.box(p[0], p[1] + 1.18, p[2], 0.07, 0.62, 1.5, T.h[i], C.red, 0); for (const f of [-0.45, 0.15]) D.box(p[0] + Math.sin(T.h[i]) * f, p[1] + 1.18, p[2] + Math.cos(T.h[i]) * f, 0.09, 0.64, 0.24, T.h[i], C.white); D.box(p[0], p[1] + 0.6, p[2], 0.07, 1.2, 0.07, T.h[i], C.post); }
      if (q.a > START) lamp(q.mid + 6, o);
    }
    const s = P(Math.max(START, q.a - 22), T.hw[q.a] + 1.7), sy = Math.max(s[1], at(s[0], s[2]) || s[1]); D.pole(s[0], sy - 0.3, s[2], 0.04, 2.6, C.post); D.box(s[0], sy + 2.1, s[2], 0.62, 0.62, 0.05, T.h[Math.max(START, q.a - 22)], C.yel); }
  lamp(START, 1); lamp(T.finish, -1); lamp(T.finish + 34, -1);
  for (const [i, d] of [[1, 1], [n - 2, -1]]) for (let k = -4; k <= 4; k++) { const p = P(i, k * 1.25); D.box(p[0], p[1] + 0.75, p[2], 1.2, 0.3, 0.07, T.h[i], k & 1 ? C.red : C.white); D.box(p[0], p[1] + 0.35, p[2], 0.08, 0.7, 0.5, T.h[i], C.post); }
  // ---- power poles and their wires down one side of the road
  const wires = []; let last = null; for (let i = 14; i < n - 6; i += 33) { const sg = -1, p = P(i, sg * (T.hw[i] + 2.9)), y = at(p[0], p[2]); if (y !== y) { last = null; continue; } let clash = false; for (const l of lamps) if (Math.hypot(l.x - p[0], l.z - p[2]) < 4) clash = true; if (distAt(p[0], p[2]) < 1.9 || clash) { continue; }
    const H = 9.5, th = T.h[i]; D.pole(p[0], y - 0.5, p[2], 0.15, H + 0.5, C.conc, 8); D.box(p[0], y + H - 0.5, p[2], 1.9, 0.1, 0.1, th, C.post); D.box(p[0], y + H - 1.5, p[2], 1.3, 0.1, 0.1, th, C.post); if ((i * 7) % 5 < 2) { D.pole(p[0] + Math.cos(th) * 0.42, y + H - 2.7, p[2] - Math.sin(th) * 0.42, 0.27, 0.8, col('#7f8583'), 9); }
    const pts = [-0.85, 0, 0.85, -0.55, 0.55].map((o, k) => [p[0] + Math.cos(th) * o, y + H - (k < 3 ? 0.4 : 1.4), p[2] - Math.sin(th) * o]); if (last && Math.hypot(last[1][0] - p[0], last[1][2] - p[2]) < 75) pts.forEach((q, k) => { const o = last[k]; for (let s = 0; s < 10; s++) for (const t of [s / 10, (s + 1) / 10]) wires.push(lerp(o[0], q[0], t), lerp(o[1], q[1], t) - 4 * t * (1 - t) * 0.9, lerp(o[2], q[2], t)); }); last = pts; }
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)); const l = new THREE.LineSegments(g, keep(new THREE.LineBasicMaterial({ color: '#0d0e10', transparent: true, opacity: 0.6 }))); G.add(l); }
  // ---- houses, shrine gates, drink machines
  const house = (x, y, z, yaw, w, d, h, tone) => { const c = Math.cos(yaw), s = Math.sin(yaw), L = (a, b, e) => [x + a * c + b * s, y + e, z - a * s + b * c]; D.box(x, y + h / 2 - 0.6, z, w, h + 1.2, d, yaw, C.wall); D.box(...L(0, d / 2 + 0.02, 1), w * 0.8, 1.7, 0.06, yaw, C.wood);
    const o = 0.95, r = d * 0.3, nR = Math.round(w / 0.42); for (const q of [1, -1]) for (let k = 0; k < nR; k++) { const a0 = -w / 2 - o + (w + 2 * o) * k / nR, a1 = -w / 2 - o + (w + 2 * o) * (k + 1) / nR, am = (a0 + a1) / 2, e = d / 2 + o, t = k % 3 ? C.tile : C.tile2, m = tone && k % 5 === 0 ? tone : t; const f = q > 0 ? (A, B, E, F) => D.quad(A, B, E, F, m) : (A, B, E, F) => D.quad(B, A, F, E, m); f(L(a0, q * e, h - 0.35), L(am, q * e, h - 0.2), L(am, 0, h + r + 0.12), L(a0, 0, h + r)); f(L(am, q * e, h - 0.2), L(a1, q * e, h - 0.35), L(a1, 0, h + r), L(am, 0, h + r + 0.12)); }
    D.box(...L(0, 0, h + r + 0.16), w + 2 * o + 0.1, 0.3, 0.42, yaw, C.dark); for (const e of [-1, 1]) D.box(...L(e * (w / 2 + o), 0, h + r + 0.2), 0.3, 0.5, 0.6, yaw, C.dark); };
  const torii = (x, y, z, yaw, k) => { const c = Math.cos(yaw), s = Math.sin(yaw); for (const e of [-1, 1]) { D.pole(x + c * 1.9 * k * e, y - 0.4, z - s * 1.9 * k * e, 0.2 * k, 4.6 * k, C.red, 9); D.pole(x + c * 1.9 * k * e, y - 0.4, z - s * 1.9 * k * e, 0.29 * k, 0.8 * k, C.dark, 9); } D.box(x, y + 3.4 * k, z, 4.6 * k, 0.26 * k, 0.24 * k, yaw, C.red); D.box(x, y + 4.3 * k, z, 5.6 * k, 0.3 * k, 0.42 * k, yaw, C.red); D.box(x, y + 4.55 * k, z, 6 * k, 0.16 * k, 0.6 * k, yaw, C.dark); };
  const blocked = [], padMat = lit(keep(surf({ map: asp.map, normalMap: asp.normal, roughness: 0.93, color: '#c9c7c2' })));
  for (const p of pads) { const c = Math.cos(p.yaw), s = Math.sin(p.yaw), L = (a, b, e = 0) => { const x = p.x + a * c + b * s, z = p.z - a * s + b * c; return [x, padY(p, x, z) + e, z]; };
    const g = finish([...L(-p.w / 2, -p.d / 2), ...L(p.w / 2, -p.d / 2), ...L(p.w / 2, p.d / 2), ...L(-p.w / 2, p.d / 2)], [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], [0, 0, p.w / 8, 0, p.w / 8, p.d / 8, 0, p.d / 8], [0, 2, 1, 0, 3, 2]); const m = new THREE.Mesh(g, padMat); m.receiveShadow = true; G.add(m);
    const o = p.side; for (let k = 0; k < 9; k++) D.box(...L(o * 3.6, -13 + k * 2.75, 0.015), 5, 0.02, 0.12, p.yaw, C.white); for (let k = 0; k < 8; k++) D.box(...L(o * 5.6, -11.6 + k * 2.75, 0.08), 0.2, 0.14, 1.7, p.yaw, C.conc);
    p.spots = [0, 2, 6, 8].map(k => { const q = L(o * 3.5, -11.6 + (k - 0) * 2.75 - 0.0, 0); return { x: q[0], y: q[1], z: q[2], yaw: p.yaw + Math.PI / 2 * (k % 3 ? -o : o) }; });
    const h = L(o * 13.5, 12, 0), hy = at(h[0], h[2]); if (hy === hy) { house(h[0], hy + 0.1, h[2], p.yaw + Math.PI / 2, 11, 7, 3.3); blocked.push([h[0], h[2], 9.5]); } const h2 = L(o * 14, -7, 0), y2 = at(h2[0], h2[2]); if (y2 === y2) { house(h2[0], y2 + 0.1, h2[2], p.yaw, 6, 7, 2.9, col('#6d4a38')); blocked.push([h2[0], h2[2], 7.5]); }
    ['#d8dadb', '#b81d1d', '#1d4fa0', '#e8e6df'].forEach((t, k) => { const q = L(o * (p.w / 2 - 0.7), 14.4 + k * 1.15, 0.95); D.box(...q, 0.8, 1.9, 1.05, p.yaw, col(t)); const f = L(o * (p.w / 2 - 1.12), 14.4 + k * 1.15, 1.15); glowB.box(...f, 0.05, 1.1, 0.9, p.yaw, col('#dff0ff')); }); const vm = L(o * (p.w / 2 - 2), 16, 2.2); lamps.push(Object.assign(new THREE.Vector3(...vm), { cool: 1 })); }
  { let put = 0; for (let i = START + 260; i < T.finish - 60 && put < 3; i += 12) { const sg = side[0][i] ? -1 : 1; if (side[sg > 0 ? 0 : 1][i]) continue; const p = P(i, sg * (T.hw[i] + 7.5)), y = at(p[0], p[2]); if (y !== y || Math.abs(y - T.y[i]) > 2.4 || distAt(p[0], p[2]) < 5) continue; torii(p[0], y, p[2], T.h[i] + Math.PI / 2, 1); const q = P(i, sg * (T.hw[i] + 14)), hy = at(q[0], q[2]); if (hy === hy && distAt(q[0], q[2]) > 10) house(q[0], hy + 0.3, q[2], T.h[i] + Math.PI / 2, 4, 3.6, 2.4, C.red); blocked.push([p[0], p[2], 4.5], [q[0], q[2], 5]); put++; i += 420; } }
  { const m = new THREE.Mesh(D.geo(), propMat); casters.push(m.geometry); m.castShadow = m.receiveShadow = true; G.add(m); } const glowMesh = new THREE.Mesh(glowB.geo(), lampMat); G.add(glowMesh);
  // ---- writing on the road
  const mark = (i, len, l, w, t, op = 0.85) => { if (i < 2 || i + len > n - 3) return; const p = [], u = [], nn = [], ix = []; for (let k = 0; k <= len; k++) for (const e of [0.5, -0.5]) { p.push(...P(i + k, l + e * w, 0.012)); nn.push(0, 1, 0); u.push(0.5 - e, k / len); } for (let k = 0; k < len; k++) { const a = k * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const m = new THREE.Mesh(finish(p, nn, u, ix), keep(surf({ map: keep(t), transparent: true, opacity: op, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }))); m.receiveShadow = true; m.renderOrder = 1; G.add(m); };
  const t40 = X.text(['40'], { size: 250, color: '#e9a81c', w: 256, h: 512, stretch: 2 }), slow = X.text(['落', 'と', 'せ'], { size: 230, h: 900, stretch: 1.2 }), curve = X.text(['急', 'カ', '|', 'ブ'], { size: 210, h: 1000, stretch: 1.1 }), stop = X.text(['徐', '行'], { size: 230, h: 620, stretch: 1.25 }); const lane = i => T.hw[i] / 2;
  mark(START + 40, 5, lane(START + 40), 2, t40); let c = 0; for (const q of T.corners) if (q.r < 34 && q.a > START + 60) { const i = q.a - 48; mark(i, c % 2 ? 9 : 10, lane(i), 2, c % 2 ? slow : curve); c++; } else if (q.a > START + 90 && q.a % 3 === 0) { const i = q.a - 30; mark(i, 5, lane(i), 2, t40); } mark(T.finish - 22, 7, lane(T.finish), 2, stop);
  { const k = X.canvas(512, 64), g = k.getContext('2d'); g.fillStyle = '#ddd'; for (let a = 0; a < 32; a++) for (let b = 0; b < 4; b++) if ((a + b) & 1) g.fillRect(a * 16, b * 16, 16, 16); for (const i of [START, T.finish]) mark(i, 1, 0, T.hw[i] * 2 - 0.7, X.tex(k, { repeat: false })); }
  // ---- forest
  const rg = rng(seed * 3 + 1), kinds = { cedar: { geo: [cedarGeo(rg), cedarGeo(rg)], mat: leafMat(snow ? 'snowy' : 'cedar', hi), s: [0.95, 1.5] } }; const leafy = (k, sq, tr) => { kinds[k] = { geo: [leafyGeo(rg, hi ? 64 : 44, sq, tr), leafyGeo(rg, hi ? 64 : 44, sq, tr)], mat: leafMat(k, hi), s: [2.5, 4.1] }; };
  if (snow) leafy('bare', 0.6, 1.2); if (season === 'summer') leafy('oak', 0.72, 1.35); if (season === 'autumn') { leafy('maple', 0.66, 1.3); leafy('gold', 0.8, 1.4); } if (season === 'spring') { leafy('sakura', 0.62, 1.3); leafy('oak', 0.72, 1.35); } kinds.bush = { geo: [leafyGeo(rg, 16, 0.6, 0.35), leafyGeo(rg, 16, 0.6, 0.35)], mat: leafMat(snow ? 'snowbush' : season === 'autumn' ? 'gold' : 'bush', hi), s: [0.5, 1.15] };
  Object.values(kinds).forEach(k => { keep(k.mat); keep(k.mat.map); k.geo.forEach(keep); });
  const all = [], bins = new Map(), put = (k, x, y, z, s, yaw, tint) => { if (fast) { all.push([k, (rg() * 2) | 0, x, y, z, s, s * (k === 'cedar' ? 0.8 + tint * 0.25 : 1), yaw, tint]); return; } const v = (rg() * kinds[k].geo.length) | 0, key = k + v + '_' + Math.floor(x / 48) + '_' + Math.floor(z / 48); let b = bins.get(key); if (!b) bins.set(key, b = { k, v, l: [] }); b.l.push([x, y, z, s, yaw, tint]); };
  const step = hi ? 3.9 : 4.7; let trees = 0;
  for (let z = z0; z < z0 + nz * CELL; z += step) for (let x = x0; x < x0 + nx * CELL; x += step) {
    const X1 = x + (rg() - 0.5) * step * 0.9, Z1 = z + (rg() - 0.5) * step * 0.9, d = distAt(X1, Z1); if (d > 78) continue; const y = at(X1, Z1); if (y !== y) continue; if (pads.some(p => padD(p, X1, Z1) < 2.6) || blocked.some(b => Math.hypot(b[0] - X1, b[1] - Z1) < b[2])) continue; const dens = X.fbm(X1 / 30, Z1 / 30, seed + 40, 3), r = rg();
    if (d < 5.6) { if (d > (snow ? 4.8 : 1.9) && r < (snow ? 0.3 : 0.85)) put('bush', X1, y - 0.1, Z1, lerp(...kinds.bush.s, rg()) * (d < 3.4 ? 0.6 : 1), rg() * 6, 0.75 + rg() * 0.5); continue; }
    let k = 'cedar'; if (season === 'summer') { k = r < 0.86 ? 'cedar' : 'oak'; if (dens < 0.33) continue; } else if (snow) { k = r < 0.7 ? 'cedar' : 'bare'; if (dens < 0.4 || d < 7) continue; } else if (season === 'autumn') { k = r < 0.4 ? 'maple' : r < 0.7 ? 'gold' : 'cedar'; if (dens < 0.36) continue; } else { k = d < 13 ? (r < 0.78 ? 'sakura' : 'oak') : r < 0.24 ? 'sakura' : r < 0.6 ? 'oak' : 'cedar'; if (dens < 0.42) continue; }
    const s = lerp(...kinds[k].s, rg()); if (k !== 'cedar' && d < s * 1.05 + 1.6) continue; put(k, X1, y - 0.15, Z1, s, rg() * 6.283, 0.68 + rg() * 0.55); trees++;
  }
  const mtx = new THREE.Matrix4(), qt = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), cc = new THREE.Color();
  for (const { k, v, l } of bins.values()) { const m = new THREE.InstancedMesh(kinds[k].geo[v], kinds[k].mat, l.length); l.forEach((t, i) => { mtx.compose(new THREE.Vector3(t[0], t[1], t[2]), qt.setFromAxisAngle(up, t[4]), new THREE.Vector3(t[3], t[3] * (k === 'cedar' ? 0.8 + t[5] * 0.25 : 1), t[3])); m.setMatrixAt(i, mtx); m.setColorAt(i, cc.setRGB(t[5], t[5] * (0.94 + (t[5] - 0.9) * 0.2), t[5] * 0.96)); }); m.castShadow = k !== 'bush' || hi; m.receiveShadow = true; m.computeBoundingSphere(); G.add(m); }
  let forest = null, near = null, tiles = []; if (fast) {
    const F = { cedar: [0.6, 10.1, 2.95, 1.0], oak: [0.75, 2.2, 1.3, 1.0], maple: [0.75, 2.1, 1.3, 1.0], gold: [0.75, 2.35, 1.3, 1.0], sakura: [0.8, 2.05, 1.3, 1.0], bush: [0, 1.05, 1.3, 1.0], bare: [0.6, 1.95, 1.3, 1.0] }, A = { bare: '#a8a6a6', cedar: snow ? '#8fa0a6' : '#4a6a30', oak: '#5b7a30', maple: '#b8451c', gold: '#c98a26', sakura: '#e0b4c0', bush: snow ? '#dfe7f0' : season === 'autumn' ? '#c98a26' : '#54702f' };
    for (const k in kinds) { kinds[k].form = F[k]; kinds[k].avg = new THREE.Color(A[k]); } forest = new Forest(Q.renderer, kinds, hi ? 256 : 160);
    const by = new Map(); for (const t of all) { const k = Math.floor(t[2] / 48) + '_' + Math.floor(t[4] / 48); (by.get(k) || by.set(k, []).get(k)).push(t); } for (const [k, l] of by) { const [a, b] = k.split('_').map(Number), m = forest.tile(l, a * 48, b * 48); G.add(m); tiles.push(m); }
    // real leaves around the garage only, where the camera is low
    near = new THREE.Group(); near.visible = false; const p = pads[0], g = {}; for (const t of all) if (Math.hypot(t[2] - p.x, t[4] - p.z) < 40) (g[t[0] + t[1]] ||= []).push(t); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    for (const key in g) { const l = g[key], k = kinds[l[0][0]], m = new THREE.InstancedMesh(k.geo[l[0][1]], k.mat, l.length); l.forEach((t, i) => { M.compose(new THREE.Vector3(t[2], t[3], t[4]), q.setFromAxisAngle(Y, t[7]), new THREE.Vector3(t[5], t[6], t[5])); m.setMatrixAt(i, M); m.setColorAt(i, c.setScalar(t[8] * 0.8)); }); near.add(m); } G.add(near);
    for (const c of casters) { const p = c.attributes.position, a = new Float32Array(p.count); for (let i = 0; i < p.count; i++) { const h = at(p.getX(i), p.getZ(i)); a[i] = h === h ? h + 0.05 : p.getY(i); } c.setAttribute('aG', new THREE.BufferAttribute(a, 1)); }
  }
  const box = { x: x0, z: z0, w: nx * CELL, d: nz * CELL };
  G.traverse(o => { o.matrixAutoUpdate = false; if (o.geometry && !o.isInstancedMesh) own.push(o.geometry); });
  return { group: G, at, distAt, lamps, pads, lampMat, trees, side, fast, garage(on) { if (near && near.visible !== on) { near.visible = on; tiles.forEach(t => t.visible = !on); } }, shade(dir) { forest?.bake(Q.renderer, box, dir, Math.min(hi ? 4096 : 2048, Q.renderer.capabilities.maxTextureSize), casters); }, dispose() { forest?.dispose(); own.forEach(o => o.dispose()); G.traverse(o => o.isInstancedMesh && o.dispose()); G.removeFromParent(); } };
}
