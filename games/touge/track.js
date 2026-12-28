// The roads. Each course is a list of straights and bends, laid out in metres.
// [length] is a straight, [radius, degrees] is a bend (plus = left, minus = right).
export const COURSES = {
  kurosugi: {
    name: 'Kurosugi Pass', jp: '黒杉峠', about: 'Dark cedar forest. Six hairpins, tight and slow.',
    season: 'summer', seed: 11, drop: 0.082,
    segs: [[100],[42,-70],[40],[44,110],[20],[60,-50],[30],[18,-172],[32],[64,39],[60,-38],[56],[17,177],[53],[74,-44],[70,34],[41],[18,-170],
      [59],[56,47],[50,-33],[28],[17,178],[72],[80,-16],[78],[19,-176],[35],[46,52],[52,-55],[62],[18,167],[42],[60,-44],[70,40],[130]],
  },
  momiji: {
    name: 'Momiji Line', jp: '紅葉ライン', about: 'Autumn maples. Long flowing bends, one into the next.',
    season: 'autumn', seed: 29, drop: 0.062,
    segs: [[130],[70,58],[20],[58,-84],[24],[46,96],[30],[64,-70],[60],[30,-108],[34],[70,62],[26],[52,-66],[44],[26,150],[40],
      [80,-50],[60,54],[50],[32,-126],[30],[56,70],[40],[60,-78],[70],[90,40],[130]],
  },
  hanamine: {
    name: 'Hanamine Skyline', jp: '花峰スカイライン', about: 'Cherry trees in bloom. Wide, open and fast.',
    season: 'spring', seed: 53, drop: 0.05,
    segs: [[150],[110,46],[40],[90,-74],[50],[74,88],[60],[40,-120],[44],[100,52],[30],[84,-60],[70],[34,138],[56],[96,-58],[36],[78,70],
      [60],[48,-112],[50],[110,48],[150]],
  },
  yukigami: {
    name: 'Yukigami Pass', jp: '雪神峠', about: 'Midwinter. A cleared road between walls of snow. Slippery.',
    season: 'winter', seed: 77, drop: 0.066,
    segs: [[130],[58,-48],[30],[44,86],[46],[24,-150],[60],[66,44],[40],[52,-72],[36],[22,164],[58],[72,-40],[30],[58,66],[44],[26,-140],
      [66],[80,36],[34],[56,-58],[48],[30,118],[50],[70,-40],[130]],
  },
};

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function blur(src, r) { // sliding average, keeps the total turn the same
  const n = src.length, out = new Float32Array(n), p = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) p[i + 1] = p[i] + src[i];
  for (let i = 0; i < n; i++) { const a = Math.max(0, i - r), b = Math.min(n, i + r + 1); out[i] = (p[b] - p[a]) / (2 * r + 1); }
  return out;
}

export const START = 34, RUNOUT = 74;   // metres of road before the start line and after the finish

export function buildTrack(id) {
  const c = COURSES[id], ks = [];
  for (const s of c.segs) {
    if (s.length === 1) for (let i = 0; i < s[0]; i++) ks.push(0);
    else { const n = Math.round(s[0] * Math.abs(s[1]) * Math.PI / 180), k = s[1] * Math.PI / 180 / n; for (let i = 0; i < n; i++) ks.push(k); }
  }
  const n = ks.length, k = blur(blur(ks, 5), 4);
  const x = new Float32Array(n), z = new Float32Array(n), h = new Float32Array(n), y = new Float32Array(n), hw = new Float32Array(n), grade = new Float32Array(n);
  let th = 0, px = 0, pz = 0;
  for (let i = 0; i < n; i++) { x[i] = px; z[i] = pz; h[i] = th; const m = th + k[i] / 2; px += Math.sin(m); pz += Math.cos(m); th += k[i]; }
  // height: easy at both ends, steeper between bends
  let g = new Float32Array(n);
  for (let i = 0; i < n; i++) g[i] = -c.drop * smooth(20, 130, i) * smooth(n - 30, n - 120, i) * (1 + 0.35 * Math.sin(i / 57 + c.seed) - Math.min(0.45, Math.abs(k[i]) * 9));
  g = blur(g, 14); let yy = 0;
  for (let i = 0; i < n; i++) { y[i] = yy; grade[i] = g[i]; yy += g[i]; }
  const ak = blur(k.map(Math.abs), 12);
  for (let i = 0; i < n; i++) hw[i] = 4.3 + Math.min(1.5, ak[i] * 26);
  const T = { id, course: c, n, x, z, y, h, k, hw, grade, start: START, finish: n - RUNOUT };
  // corners: used for road signs, clipping points and the section names
  T.corners = []; let i = 0; const kk = blur(k, 4);
  while (i < n) {
    if (Math.abs(kk[i]) > 0.008) { const s = Math.sign(kk[i]); let j = i, tot = 0, best = i; while (j < n && kk[j] * s > 0.006) { tot += k[j]; if (Math.abs(kk[j]) > Math.abs(kk[best])) best = j; j++; }
      if (Math.abs(tot) > 0.3) T.corners.push({ a: i, b: j, mid: (i + j) >> 1, dir: s, ang: Math.abs(tot) * 57.3, r: 1 / Math.abs(kk[best]) }); i = j; } else i++;
  }
  T.warn = new Float32Array(n);
  for (const q of T.corners) if (q.r < 30) for (let j = q.a - 34; j < q.a - 2; j++) if (j > START + 8) T.warn[j] = 1;
  T.line = proLine(T);
  return T;
}

// A drift driver's line: where the lead car goes, how fast and at what angle.
function proLine(T) {
  const { n, k } = T, off = blur(blur(k, 14), 8), v = new Float32Array(n), ang = new Float32Array(n);
  const kb = blur(k, 8);
  for (let i = 0; i < n; i++) v[i] = Math.min(33, Math.sqrt(0.86 * 9.81 / Math.max(0.002, Math.abs(kb[i]))));
  for (let i = n - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * 6.0));
  v[START - 6] = 0.5; for (let i = 0; i < START - 6; i++) v[i] = 0.5;
  for (let i = START - 5; i < n; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * Math.max(1.6, 5.4 - v[i - 1] * 0.11)));
  for (let i = 0; i < n; i++) v[i] = Math.min(v[i], Math.sqrt(Math.max(0.2, 2 * 6 * (n - 16 - i))));
  const lead = 9, a0 = new Float32Array(n);
  for (let i = 0; i < n; i++) { const q = kb[Math.min(n - 1, i + lead)]; a0[i] = clamp(q * 17, -0.66, 0.66) * smooth(7, 13, v[i]); }
  const a1 = blur(blur(a0, 7), 5); ang.set(a1);
  const t = new Float32Array(n), lat = new Float32Array(n);
  for (let i = 0; i < n; i++) lat[i] = clamp(off[i] * 48, -1.9, 1.9);
  for (let i = START - 5; i < n; i++) t[i] = t[i - 1] + 1 / Math.max(0.6, v[i]);
  return { v, ang, lat, t, time: t[T.finish] - t[START] };
}

// nearest point on the road, searching around the last known place
export function locate(T, px, pz, near, span = 14) {
  let a = 0, b = T.n - 1; if (near >= 0) { a = Math.max(0, near - span); b = Math.min(T.n - 1, near + span); }
  let best = a, bd = 1e18;
  for (let i = a; i <= b; i++) { const dx = px - T.x[i], dz = pz - T.z[i], d = dx * dx + dz * dz; if (d < bd) { bd = d; best = i; } }
  return best;
}
export function lateral(T, i, px, pz) { const c = Math.cos(T.h[i]), s = Math.sin(T.h[i]); return (px - T.x[i]) * c - (pz - T.z[i]) * s; }
export function heightAt(T, px, pz, i) { const f = (px - T.x[i]) * Math.sin(T.h[i]) + (pz - T.z[i]) * Math.cos(T.h[i]); return T.y[i] + clamp(f, -1.5, 1.5) * T.grade[i]; }
