// The sculpted models (tools/skyhook/hi). They are one packed file: models.idx.json says where each one is and how big.
// If it can't be read in time the game plays with the simple shapes in models.js, and has the good ones next time.
import * as THREE from "../../vendor/three.module.min.js";
import * as M from "./models.js";
const name = new Map(), made = {}; let idx = null, data = null;
for (const k of ["TIN", "DRONE", "BRUTE", "VALE", "ELITE", "SNIPER", "ACE", "DEUCE", "WALKER", "TWIN", "HANDS", "THINGS", "MORE"]) for (const p in M[k]) if (Array.isArray(M[k][p]) && !name.has(M[k][p])) name.set(M[k][p], k + "." + p);
for (const k of ["JET", "JETGLOW", "SHIELD", "HELI", "ROTOR", "PACK", "VAN", "BOOT", "FIST"]) name.set(M[k], k);
M.CARS.forEach((c, i) => name.set(c, "CARS." + (i + 1)));
const LIN = Uint16Array.from({ length: 256 }, (_, i) => { const c = i / 255; return Math.round((c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4) * 65535); });
function hi(n) {
  if (!data || !idx[n]) return null; if (made[n]) return made[n]; const [at, nv, ni, x, y, z, w, h, d] = idx[n], q = new Uint16Array(data, at, nv * 3), P = new Float32Array(nv * 3), lo = [x, y, z], s = [w, h, d], c8 = new Uint8Array(data, at + nv * 9, nv * 3), C = new Uint16Array(nv * 3); let e = at + nv * 12; e += -e & 3;
  for (let i = 0; i < nv * 3; i++) { P[i] = lo[i % 3] + q[i] / 65535 * s[i % 3]; C[i] = LIN[c8[i]]; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(data, at + nv * 6, nv * 3), 3, true)); g.setAttribute("color", new THREE.BufferAttribute(C, 3, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(data, e, ni), 1)); g.computeBoundingSphere(); return made[n] = g;
}
export const build = (parts, n) => hi(n || name.get(parts)) || M.build(parts);
export const sculpted = () => !!data;
export async function ready(wait) {
  const go = (async () => { const [i, b] = await Promise.all([fetch("skyhook/models.idx.json"), fetch("skyhook/models.bin.gz")]); if (!i.ok || !b.ok) return; let a = await b.arrayBuffer(); const h = new Uint8Array(a, 0, 2);
    if (h[0] === 31 && h[1] === 139) { if (!window.DecompressionStream) return; a = await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); } return [await i.json(), a]; })().catch(() => null);
  const r = await Promise.race([go, new Promise(f => setTimeout(f, wait))]); if (r) [idx, data] = r;
}
