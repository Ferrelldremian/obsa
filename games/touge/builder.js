// Small helper that collects boxes and surfaces into one mesh, so the phone draws few objects.
import * as THREE from 'three';
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; }
  get count() { return this.p.length / 3; }
  v(x, y, z, nx, ny, nz, c, u = 0, w = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c.r, c.g, c.b); this.u.push(u, w); return this.p.length / 3 - 1; }
  quad(a, b, c, d, col, uv) { // corners in counter-clockwise order
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const q = uv || [0, 0, 1, 1], s = this.v(...a, nx, ny, nz, col, q[0], q[1]); this.v(...b, nx, ny, nz, col, q[2], q[1]); this.v(...c, nx, ny, nz, col, q[2], q[3]); this.v(...d, nx, ny, nz, col, q[0], q[3]); this.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
  }
  box(x, y, z, w, h, d, yaw, col, pitch = 0) { // centre, size, turn
    const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), P = (a, b, e) => { const X = a * w / 2, Y0 = b * h / 2, Z0 = e * d / 2, Y = Y0 * cp - Z0 * sp, Z = Y0 * sp + Z0 * cp; return [x + X * c + Z * s, y + Y, z - X * s + Z * c]; };
    const F = [[-1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1], [-1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1], [1, -1, -1, -1, -1, -1, -1, 1, -1, 1, 1, -1], [1, -1, 1, 1, -1, -1, 1, 1, -1, 1, 1, 1], [-1, -1, -1, -1, -1, 1, -1, 1, 1, -1, 1, -1]];
    for (const f of F) this.quad(P(f[0], f[1], f[2]), P(f[3], f[4], f[5]), P(f[6], f[7], f[8]), P(f[9], f[10], f[11]), col);
  }
  pole(x, y, z, r, h, col, n = 7) { for (let k = 0; k < n; k++) { const a = k / n * 6.283, b = (k + 1) / n * 6.283, A = [Math.sin(a), Math.cos(a)], B = [Math.sin(b), Math.cos(b)]; this.quad([x + A[0] * r, y, z + A[1] * r], [x + B[0] * r, y, z + B[1] * r], [x + B[0] * r, y + h, z + B[1] * r], [x + A[0] * r, y + h, z + A[1] * r], col); this.quad([x, y + h, z], [x + A[0] * r, y + h, z + A[1] * r], [x + B[0] * r, y + h, z + B[1] * r], [x + B[0] * r, y + h, z + B[1] * r], col); } }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); return g; }
}
export const col = h => new THREE.Color(h);
