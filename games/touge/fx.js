// Light and weather, tyre smoke, skid marks, rain, leaves, mist.
import * as THREE from 'three';
import { clamp, lerp, rng } from './track.js';
import * as X from './textures.js';

export const TIMES = {
  morning: { name: 'Morning', lift: 2.6, sun: '#ffe2ba', si: 3.5, dir: [-0.72, 0.62, 0.4], sky: '#9fc0e0', gnd: '#6b6250', hi: 0.75, env: 0.85, exp: 1.0, fog: '#c3d2dc', far: 210, mist: 0.5, night: 0, wet: 0, grip: 1 },
  noon: { name: 'Clear day', lift: 2.7, sun: '#fff4e2', si: 4.0, dir: [0.42, 0.85, -0.32], sky: '#8fb6e6', gnd: '#6d6553', hi: 0.8, env: 0.95, exp: 0.92, fog: '#a9c0d4', far: 300, mist: 0, night: 0, wet: 0, grip: 1 },
  sunset: { name: 'Sunset', lift: 2.5, sun: '#ff9f58', si: 4.6, dir: [0.86, 0.36, 0.36], sky: '#7d86b8', gnd: '#6a4a3c', hi: 0.95, env: 0.95, exp: 1.1, fog: '#c78f78', far: 230, mist: 0.25, night: 0.35, wet: 0, grip: 1 },
  night: { name: 'Night', lift: 1.5, sun: '#a4b6da', si: 1.15, dir: [-0.5, 0.75, -0.42], sky: '#41527c', gnd: '#1d1f28', hi: 0.75, env: 0.3, exp: 1.2, fog: '#070b16', far: 210, mist: 0.18, night: 1, wet: 0, grip: 1 },
  rain: { name: 'Rainy night', lift: 1.6, sun: '#a9bcd8', si: 0.9, dir: [0.3, 0.9, 0.2], sky: '#4d5d78', gnd: '#22262c', hi: 0.85, env: 0.5, exp: 1.22, fog: '#0d1420', far: 170, mist: 0.4, night: 1, wet: 1, grip: 0.8 },
};

export class Sky { // the light, plus a painted sky that the car paint and wet road reflect
  constructor(scene, renderer) {
    this.scene = scene; this.r = renderer; this.sun = new THREE.DirectionalLight(); this.hemi = new THREE.HemisphereLight(); scene.add(this.sun, this.sun.target, this.hemi); scene.fog = new THREE.Fog('#fff', 80, 300);
    const s = this.sun.shadow; s.camera.near = 10; s.camera.far = 230; s.bias = -0.0006; s.normalBias = 0.14; this.pm = new THREE.PMREMGenerator(renderer);
  }
  size(px, r) { const s = this.sun.shadow; this.half = r; Object.assign(s.camera, { left: -r, right: r, top: r, bottom: -r }); s.camera.updateProjectionMatrix(); s.mapSize.set(px, px); s.map?.dispose(); s.map = null; this.px = px; }
  set(t) {
    this.t = t; this.dir = new THREE.Vector3(...t.dir).normalize(); this.sun.color.set(t.sun); this.sun.intensity = t.si; this.hemi.color.set(t.sky); this.hemi.groundColor.set(t.gnd); this.hemi.intensity = t.hi * (this.fast ? 1 : 1); this.scene.fog.color.set(t.fog); this.scene.background = new THREE.Color(t.fog); this.r.toneMappingExposure = t.exp;
    const sc = new THREE.Scene(), g = new THREE.SphereGeometry(50, 32, 20), c = [], p = g.attributes.position, a = new THREE.Color(t.sky), b = new THREE.Color(t.fog), d = new THREE.Color(t.gnd), q = new THREE.Color(), su = new THREE.Color(t.sun), v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); if (v.y > 0) q.copy(b).lerp(a, Math.pow(v.y, 0.5)); else q.copy(b).lerp(d, Math.min(1, -v.y * 5)); const k = Math.max(0, v.dot(this.dir)); q.lerp(su, Math.pow(k, 8) * 0.6); const cl = X.fbm(v.x * 3 + 5, v.z * 3 + v.y * 2, 91, 4); if (v.y > 0.05) q.lerp(b, clamp((cl - 0.5) * 3, 0, 0.7)); c.push(q.r, q.g, q.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const m = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }); sc.add(new THREE.Mesh(g, m));
    if (!t.night || t.night < 1) { const s = new THREE.Mesh(new THREE.SphereGeometry(3.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(t.sun).multiplyScalar(30) })); s.position.copy(this.dir).multiplyScalar(42); sc.add(s); }
    this.env?.dispose(); this.env = this.pm.fromScene(sc, 0.02); this.scene.environment = this.env.texture; this.scene.environmentIntensity = t.env; g.dispose(); m.dispose();
  }
  light(on) { this.fast = on; this.sun.castShadow = !on; this.r.shadowMap.enabled = !on; }
  follow(x, y, z) { if (this.fast) { this.sun.target.position.set(x, y, z); this.sun.position.set(x, y, z).addScaledVector(this.dir, 120); this.sun.target.updateMatrixWorld(); return; } // move the shadow box with the car, in whole shadow pixels, so edges do not crawl
    const s = this.half * 2 / this.px, r = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), this.dir).normalize(), u = new THREE.Vector3().crossVectors(this.dir, r), p = new THREE.Vector3(x, y, z), a = Math.round(p.dot(r) / s) * s, b = Math.round(p.dot(u) / s) * s, c = p.dot(this.dir); p.set(0, 0, 0).addScaledVector(r, a).addScaledVector(u, b).addScaledVector(this.dir, c); this.sun.target.position.copy(p); this.sun.position.copy(p).addScaledVector(this.dir, 120); this.sun.target.updateMatrixWorld();
  }
}

export class Particles { // round soft sprites: smoke, spray, dust, sparks, leaves
  constructor(n, map, { add = false, sharp = false } = {}) {
    this.n = n; this.k = 0; this.d = Array.from({ length: n }, () => ({ life: 0 })); const g = this.g = new THREE.BufferGeometry(); this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n * 2);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('aC', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('aS', new THREE.BufferAttribute(this.s, 2)); this.u = { map: { value: map }, uH: { value: 1 } };
    this.m = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, vertexShader: 'attribute vec4 aC; attribute vec2 aS; varying vec4 vC; varying float vA; uniform float uH; void main(){ vC=aC; vA=aS.y; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=aS.x*uH/-q.z; if(aC.a<=0.) gl_Position=vec4(2.,2.,2.,1.); }',
      fragmentShader: `varying vec4 vC; varying float vA; uniform sampler2D map; void main(){ vec2 q=gl_PointCoord-.5; float c=cos(vA),s=sin(vA); q=mat2(c,s,-s,c)*q; ${sharp ? 'if(abs(q.x)>.42||abs(q.y)>.22) discard; gl_FragColor=vC;' : 'vec4 t=texture2D(map,q+.5); if(length(q)>.5) discard; gl_FragColor=vec4(vC.rgb*t.rgb,vC.a*t.a);'}\n #include <tonemapping_fragment>\n #include <colorspace_fragment>\n }` });
    this.o = new THREE.Points(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 6;
  }
  add(o) { const q = this.d[this.k = (this.k + 1) % this.n]; Object.assign(q, { vx: 0, vy: 0, vz: 0, grow: 0, drag: 1, a: 1, spin: 0, rot: Math.random() * 6.28, g: 0, floor: -1e9, fade: 1 }, o); q.max = q.life; return q; }
  update(dt) { // only the live ones are worked out and sent
    let j = 0; const P = this.p, C = this.c, Z = this.s; for (let i = 0; i < this.n; i++) { const q = this.d[i]; if (q.life <= 0) continue; q.life -= dt; if (q.life <= 0) continue; const f = Math.exp(-q.drag * dt); q.vx *= f; q.vz *= f; q.vy = q.vy * f - q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < q.floor) { q.y = q.floor; q.vy = Math.abs(q.vy) * 0.3; q.spin *= 0.8; } q.size += q.grow * dt; q.rot += q.spin * dt; const t = clamp(q.life / q.max, 0, 1), a = j * 3, c = j * 4;
      P[a] = q.x; P[a + 1] = q.y; P[a + 2] = q.z; C[c] = q.r; C[c + 1] = q.gr; C[c + 2] = q.b; C[c + 3] = Math.max(0.0001, q.a * Math.pow(t, q.fade) * Math.min(1, (1 - t) * 14 + 0.3)); Z[j * 2] = q.size; Z[j * 2 + 1] = q.rot; j++; }
    this.g.setDrawRange(0, j); this.o.visible = j > 0; if (j) for (const [k, z] of [['position', 3], ['aC', 4], ['aS', 2]]) { const A = this.g.attributes[k]; A.clearUpdateRanges(); A.addUpdateRange(0, j * z); A.needsUpdate = true; } }
  clear() { this.d.forEach(q => q.life = 0); }
}

export class Skids { // rubber left on the road, kept until the oldest is painted over
  constructor(n) { this.n = n; this.k = 0; this.p = new Float32Array(n * 12); this.c = new Float32Array(n * 16); const ix = new Uint32Array(n * 6); for (let i = 0; i < n; i++) ix.set([0, 1, 2, 2, 1, 3].map(v => v + i * 4), i * 6);
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 4)); g.setIndex(new THREE.BufferAttribute(ix, 1)); this.last = [];
    this.o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#0b0b0c', vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, side: THREE.DoubleSide })); this.o.frustumCulled = false; this.o.renderOrder = 2; }
  add(w, x, y, z, a, wid = 0.2) { const l = this.last[w]; if (a < 0.02) { this.last[w] = null; return; } if (!l) { this.last[w] = { x, y, z, a: 0 }; return; } const dx = x - l.x, dz = z - l.z, d = Math.hypot(dx, dz); if (d < 0.22) return; if (d > 4) { this.last[w] = null; return; }
    const nx = dz / d * wid / 2, nz = -dx / d * wid / 2, i = this.k; this.k = (this.k + 1) % this.n; const e = l.e || [l.x + nx, l.z + nz, l.x - nx, l.z - nz], q = [x + nx, z + nz, x - nx, z - nz]; this.p.set([e[0], l.y, e[1], e[2], l.y, e[3], q[0], y, q[1], q[2], y, q[3]], i * 12); const A = l.a, c = this.c; for (let k = 0; k < 4; k++) c.set([1, 1, 1, k < 2 ? A : a], i * 16 + k * 4);
    const P = this.g.attributes.position, C = this.g.attributes.color; P.addUpdateRange(i * 12, 12); C.addUpdateRange(i * 16, 16); P.needsUpdate = C.needsUpdate = true; this.last[w] = { x, y, z, a, e: q }; }
  lift() { this.last = []; }
  clear() { this.c.fill(0); this.last = []; const C = this.g.attributes.color; C.clearUpdateRanges(); C.needsUpdate = true; }
}

export class Weather { // rain streaks and mist banks around the camera, falling leaves or petals
  constructor(scene, hi) {
    this.R = rng(3); const n = this.n = hi ? 1500 : 800; const g = new THREE.BufferGeometry(), p = new Float32Array(n * 6), s = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const a = [this.R(), this.R(), this.R()]; for (let k = 0; k < 2; k++) { s.set([a[0], a[1], a[2]], i * 6 + k * 3); p[i * 6 + k * 3 + 1] = k; } } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.BufferAttribute(s, 3)); this.ru = { uT: { value: 0 }, uC: { value: new THREE.Vector3() }, uA: { value: 0.3 } };
    this.rain = new THREE.LineSegments(g, new THREE.ShaderMaterial({ uniforms: this.ru, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec3 aR; uniform float uT; uniform vec3 uC; varying float vK; void main(){ vec3 q; q.x = uC.x + (fract(aR.x - uC.x/64.) - .5)*64.; q.z = uC.z + (fract(aR.z - uC.z/64.) - .5)*64.; float h = fract(aR.y - uT*.9); q.y = uC.y + h*42. + position.y*1.5; q.x += (position.y + h*20.)*.12; vK = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(q,1.); }', fragmentShader: 'uniform float uA; varying float vK; void main(){ gl_FragColor=vec4(vec3(.62,.72,.85)*uA*(.3+vK),1.); }' })); this.rain.frustumCulled = false; this.rain.renderOrder = 8; scene.add(this.rain);
    const m = hi ? 2600 : 1300, sg = new THREE.BufferGeometry(), sp = new Float32Array(m * 3); for (let i = 0; i < m * 3; i++) sp[i] = this.R(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); this.flakes = m; this.su = { uT: this.ru.uT, uC: this.ru.uC, uH: { value: 800 }, uW: { value: 1 }, uK: { value: new THREE.Color('#fff') } };
    this.snow = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: this.su, transparent: true, depthWrite: false, vertexShader: 'uniform float uT, uH, uW; uniform vec3 uC; varying float vA; void main(){ vec3 a = position, q; float h = fract(a.y - uT*(.05 + a.x*.04)*(1.+uW)); q.y = uC.y + h*40.; float wx = a.x + uT*.035*uW + sin(uT*.7 + a.z*40.)*.008, wz = a.z + uT*.02*uW; q.x = uC.x + (fract(wx - uC.x/58.) - .5)*58.; q.z = uC.z + (fract(wz - uC.z/58.) - .5)*58.; vec4 v = viewMatrix*vec4(q,1.); gl_Position = projectionMatrix*v; gl_PointSize = max(1.5, (.13 + a.x*a.z*.3)*uH/-v.z); vA = smoothstep(0.,.08,h)*(.55 + .45*a.z); }', fragmentShader: 'uniform vec3 uK; varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(uK, vA*smoothstep(.5,.2,d)); }' })); this.snow.frustumCulled = false; this.snow.renderOrder = 8; scene.add(this.snow);
    const pf = X.puff(); this.mist = Array.from({ length: hi ? 9 : 6 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: pf, transparent: true, depthWrite: false, fog: false, opacity: 0 })); m.renderOrder = 7; m.userData = { a: this.R(), b: this.R(), s: 26 + this.R() * 26, h: 9 + this.R() * 11, r: this.R() * 6 }; scene.add(m); return m; });
  }
  set(t) { this.t = t; this.rain.visible = !!t.wet; this.snow.visible = !!t.snow; if (t.snow) { this.snow.geometry.setDrawRange(0, Math.floor(this.flakes * t.snow)); this.su.uW.value = t.snow > 0.9 ? 3.2 : 0.8; this.su.uK.value.set(t.night === 1 ? '#c3cedd' : '#ffffff'); } this.ru.uA.value = 0.34; this.mist.forEach((m, i) => { m.visible = t.mist > 0 && i < (this.most ?? 9); m.material.color.set(t.fog).multiplyScalar(t.night === 1 ? 2.2 : 1.12); }); }
  update(time, x, y, z, clear) { this.ru.uT.value = time; this.ru.uC.value.set(x, y, z); if (this.t.mist > 0) for (const m of this.mist) { if (!m.visible) continue; const u = m.userData, S = 170, wx = u.a * S + time * 1.3, wz = u.b * S + time * 0.5, fx = ((wx - x) / S % 1 + 1) % 1 - 0.5, fz = ((wz - z) / S % 1 + 1) % 1 - 0.5; m.position.set(x + fx * S, y + u.h, z + fz * S); m.scale.set(u.s, 1, u.s * 0.7); m.rotation.y = u.r + time * 0.01; const e = 1 - Math.pow(Math.max(Math.abs(fx), Math.abs(fz)) * 2, 6), d = clamp((Math.hypot(fx, fz) * S - 8) / 22, 0.12, 1); m.material.opacity = this.t.mist * 0.55 * e * d * clear; } }
}
