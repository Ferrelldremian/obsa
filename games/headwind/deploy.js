// The war table: a live 3D hologram of the battlefield on the bridge of a ship in orbit.
// Used to pick a spawn point and a loadout, and as the big map during a match.
import { THREE, v3, U, Kit, composer, camera, clamp, damp, angDiff, touch } from './engine.js';
import { G, groundAt } from './actors.js';
import { wasteGL, wasteH, PAINT } from './raid.js';
import { makeFighter, poseFighter, makeGun, Cape, DARK, STEEL } from './models.js';

const S = .0112, TOP = 1.02, YS = 2.1, t1 = v3(), t2 = v3(), M = new THREE.Matrix4(), PI = Math.PI;
const MINT = new THREE.Color(0x7dffe0), AMB = new THREE.Color(0xffb84a), BAD = new THREE.Color(0xff7a58), SAND = new THREE.Color(0xf4dfb8), col = new THREE.Color();
const toT = (p, o = v3()) => o.set(p.x * S, TOP + .1 + ((p.y ?? 0) + 4) * S * YS, p.z * S);
const flicker = 'float fl(float t){return .93+.07*sin(t*31.)*sin(t*7.3);}';

function backdrop() { // stars and the desert planet through the bridge window
  return new THREE.Mesh(new THREE.SphereGeometry(60, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { uT: U.time }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform float uT;float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(12.9,78.2)))*43758.5),c=fract(sin(dot(i+vec2(0,1),vec2(12.9,78.2)))*43758.5),e=fract(sin(dot(i+vec2(1,1),vec2(12.9,78.2)))*43758.5);return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=vec3(.008,.011,.02);vec3 g=floor(v*150.);float s=h(g);c+=smoothstep(.9965,1.,s)*(.4+h(g+7.))*vec3(.9,.95,1.);c+=vec3(.05,.025,.05)*n(v.xy*3.+v.z)*n(v.zx*5.);
  vec3 pc=normalize(vec3(.12,-1.,-.18));float a=acos(dot(v,pc)),r=.98;vec3 x=normalize(cross(vec3(0,0,1),pc)),y=cross(pc,x);vec2 q=vec2(dot(v,x),dot(v,y))/sin(r);if(a<r){float z=sqrt(max(1.-dot(q,q),0.));vec2 u=q*4./(.6+z)+vec2(uT*.01,0.);float t=n(u*vec2(2.,5.))*.5+n(u*vec2(5.,13.)+3.)*.3+n(u*23.)*.2;vec3 k=mix(vec3(.42,.2,.09),vec3(.9,.58,.3),t);k=mix(k,vec3(.95,.85,.7),smoothstep(.62,.85,n(u*3.+vec2(uT*.02,4.))*n(u*7.)*1.7)*.6);float l=clamp(dot(vec3(q,z),normalize(vec3(-.7,.65,.35))),0.,1.);c=(k*(l*1.15+.015)+vec3(.9,.5,.25)*pow(1.-z,3.)*l*.9)*.42;}
  c+=vec3(1.,.55,.28)*exp(-max(a-r,0.)*26.)*step(r,a)*.55*clamp(dot(vec3(q,0.),normalize(vec3(-.7,.65,0.)))*.7+.5,0.,1.);gl_FragColor=vec4(c,1.);}` }));
}

export class Deploy {
  constructor() {
    const s = this.scene = new THREE.Scene(), P = { panel: 1.1, ro: .4, m: .8 }, L = { glow: 1.5, m: 0 }; this.cam = new THREE.PerspectiveCamera(42, 1, .05, 200); this.yaw = .5; this.tilt = .92; this.dist = 10.5; this.zoom = 0; this.t = 0;
    s.add(backdrop(), new THREE.HemisphereLight(0x9ab4c8, 0x2a1c14, .7)); const key = new THREE.DirectionalLight(0xd6e4f2, 2.2); key.position.set(-5, 7, -3); const glow = new THREE.PointLight(0x7dffe0, 26, 12, 1.6); glow.position.set(0, 2.2, 0); s.add(key, glow);
    // the table, floor and window frames
    const K = new Kit().cyl(4.75, 4.95, .22, 0x23282f, { ...P, p: [0, .86, 0], seg: 48 }).cyl(3.2, 2.2, .75, 0x171b21, { ...P, p: [0, .4, 0], seg: 24 }).ring(4.6, .09, 0x4b535d, { ...P, p: [0, .97, 0], r: [PI / 2, 0, 0], seg: 72 }).ring(4.43, .025, 0x7dffe0, { ...L, p: [0, 1, 0], r: [PI / 2, 0, 0], seg: 72 }).ring(5.6, .16, 0x3a424c, { ...P, p: [0, -.05, 0], r: [PI / 2, 0, 0], seg: 72 }).ring(8.6, .12, 0x2c333b, { ...P, p: [0, -.05, 0], r: [PI / 2, 0, 0], seg: 72 }).ring(6.6, .02, 0xffb84a, { ...L, glow: .8, p: [0, .02, 0], r: [PI / 2, 0, 0], seg: 72 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; K.box(.7, .1, .34, 0x343b44, { ...P, p: [Math.cos(a) * 4.62, 1, Math.sin(a) * 4.62], r: [0, -a + PI / 2, 0] }).box(.3, .02, .12, i % 3 ? 0x7dffe0 : 0xffb84a, { ...L, p: [Math.cos(a) * 4.62, 1.06, Math.sin(a) * 4.62], r: [0, -a + PI / 2, 0], bev: 0 }); K.box(7.4, .12, .16, 0x2c333b, { ...P, p: [Math.cos(a) * 8.6, -.08, Math.sin(a) * 8.6], r: [0, -a, 0] }).box(.32, 7, .5, 0x20252c, { ...P, p: [Math.cos(a) * 11.6, 3.3, Math.sin(a) * 11.6], r: [0, -a, 0] }).box(.05, 5, .06, 0xffd9a0, { ...L, glow: .8, p: [Math.cos(a) * 11.3, 3, Math.sin(a) * 11.3], bev: 0 }); }
    K.ring(11.6, .3, 0x2a3038, { ...P, p: [0, .7, 0], r: [PI / 2, 0, 0], seg: 72 }).ring(11.6, .35, 0x2a3038, { ...P, p: [0, 6.8, 0], r: [PI / 2, 0, 0], seg: 72 }); const room = K.mesh(); room.castShadow = false; s.add(room);
    // terrain hologram
    const g = new THREE.PlaneGeometry(760, 760, touch ? 130 : 200, touch ? 130 : 200); g.rotateX(-PI / 2);
    this.tm = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: true, uniforms: { uT: U.time, uIn: { value: 0 } }, vertexShader: wasteGL + `varying vec3 w;varying float vE;void main(){w=position;w.y=ph(position.xz);float e=1.6;vec3 n=normalize(vec3(ph(position.xz-vec2(e,0.))-ph(position.xz+vec2(e,0.)),2.*e/2.1,ph(position.xz-vec2(0.,e))-ph(position.xz+vec2(0.,e))));vE=.35+.65*max(dot(n,normalize(vec3(-.6,.6,-.4))),0.);vec3 p=vec3(w.x*${S},${TOP + .1}+(w.y+4.)*${(S * YS).toFixed(5)},w.z*${S});gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: flicker + `varying vec3 w;varying float vE;uniform float uT,uIn;void main(){float r=length(w.xz);if(r>376.*uIn)discard;float fy=fwidth(w.y)+.001;float ct=1.-smoothstep(0.,1.5,abs(fract(w.y/2.2+.5)-.5)*2.2/fy);vec2 gr=abs(fract(w.xz/40.+.5)-.5)*40./fwidth(w.xz);float gd=1.-smoothstep(0.,1.3,min(gr.x,gr.y));
      vec3 lo=vec3(.012,.05,.055),hi=vec3(.09,.34,.3);vec3 c=mix(lo,hi,smoothstep(-4.,9.,w.y))*vE;c+=vec3(.35,1.,.86)*ct*.2*vE+vec3(.3,.8,.75)*gd*.09;float sw=fract(uT*.09)*420.;c+=vec3(.5,1.,.9)*smoothstep(26.,0.,sw-r)*step(r,sw)*.22;c+=vec3(1.,.72,.3)*smoothstep(4.,0.,abs(r-374.*uIn))*.9;c*=fl(uT);gl_FragColor=vec4(c,.97);}` });
    this.terrain = new THREE.Mesh(g, this.tm); this.terrain.frustumCulled = false; s.add(this.terrain);
    this.holo = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: U.time }, vertexShader: 'varying vec3 n,q;varying vec3 vC;void main(){vC=instanceColor;q=(instanceMatrix*vec4(position,1.)).xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}'.replace('gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix', 'gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix'), fragmentShader: flicker + 'varying vec3 n,q;varying vec3 vC;uniform float uT;void main(){float l=.35+.65*abs(dot(normalize(n),normalize(vec3(-.5,.8,-.35))));float s=.8+.2*sin(q.y*190.-uT*5.);gl_FragColor=vec4(vC*l*s*fl(uT),1.);}' });
    // light columns: beacons, rigs and the chosen landing spot
    const cg = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true); cg.translate(0, .5, 0); this.cols = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(cg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color() }, uT: U.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 c;uniform float uT;void main(){float b=smoothstep(.75,1.,fract(u.y*5.-uT*.7));gl_FragColor=vec4(c*(pow(max(1.-u.y,0.),2.2)*.8+b*.25*max(1.-u.y,0.)),1.);}' })); m.visible = false; s.add(m); return m; });
    this.rings = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffb84a, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -PI / 2; s.add(m); return m; });
    // you, standing at the table
    this.hero = makeFighter({ scale: .92 }); this.guns = [0, 1, 2, 3].map(i => { const q = makeGun(i); this.hero.hand.add(q); return q; }); this.cape = new Cape(0x7d3524, 0xe0cfa6); this.cape.calm = true; this.lamp = new THREE.PointLight(0xffe2c0, 0, 9, 1.6); s.add(this.hero.g, this.cape.mesh, this.lamp);
  }
  // miniature crawler as a handful of boxes, all drawn in one go with the ruins
  build() {
    const old = this.inst; if (old) { this.scene.remove(old); old.geometry.dispose(); } const b = G.map.boxes; this.nb = b.length; this.inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), this.holo, b.length + 14 * 6 + 24); this.inst.frustumCulled = false; this.scene.add(this.inst);
    b.forEach((q, i) => { const x = (q.min.x + q.max.x) / 2, z = (q.min.z + q.max.z) / 2, lo = Math.max(q.min.y, wasteH(x, z) - 1), h = Math.max(.4, q.max.y - lo); M.makeScale((q.max.x - q.min.x) * S, h * S * YS, (q.max.z - q.min.z) * S).setPosition(x * S, TOP + .1 + (lo + 4 + h / 2) * S * YS, z * S); this.inst.setMatrixAt(i, M); this.inst.setColorAt(i, col.copy(SAND).multiplyScalar(.55)); });
  }
  open(w, o) { Object.assign(this, { w, view: !!o.view, spots: o.spots, pick: o.pick ?? 0, onPick: o.onPick }); this.build(); this.t = 0; this.zoom = 0; this.drop = null; this.yaw = o.yaw ?? .4; this.resize(); this.setGun(o.gun ?? 0); composer.passes[0].scene = this.scene; composer.passes[0].camera = this.cam; this.active = true; }
  close() { this.active = false; composer.passes[0].camera = camera; composer.passes[0].scene = this.main; }
  setGun(i) { this.guns.forEach((g, k) => g.visible = k === i); }
  resize() { const w = innerWidth, h = innerHeight; this.port = w < h; this.cam.aspect = w / h; this.cam.fov = this.port ? 58 : 42; this.cam.updateProjectionMatrix(); }
  drag(dx, dy) { this.yaw -= dx * .006; this.tilt = clamp(this.tilt + dy * .004, .5, 1.42); }
  wheel(d) { this.dist = clamp(this.dist + d, 6.5, 13); }
  project(p, o) { toT(p, o).project(this.cam); return o.z < 1; }
  update(dt) {
    const w = this.w; this.t += dt; const it = Math.min(1, this.t / 1.1); this.tm.uniforms.uIn.value = 1 - (1 - it) ** 3; if (!this.held) this.yaw += dt * .035;
    // live crawlers, soldiers and columns
    let n = this.nb; const put = (x, y, z, a, sx, sy, sz, c, k) => { if (n >= this.inst.instanceMatrix.count) return; M.makeRotationY(a).scale(t2.set(sx, sy, sz)).setPosition(x, y, z); this.inst.setMatrixAt(n, M); this.inst.setColorAt(n++, col.copy(c).multiplyScalar(k)); };
    for (const f of G.foes) {
      if (f.dead) continue; const ally = f.team === w.team, c = ally ? MINT : BAD; if (!f.cr) { if (ally || w.war) { toT(f.pos, t1); put(t1.x, t1.y + .02, t1.z, 0, .025, .05, .025, c, 1.6); } continue; }
      if (this.hideMe && f === w.me) continue; toT(f.pos, t1); const q = S * 1.5, A = f.yaw, si = Math.sin(A), co = Math.cos(A), W = f.k.w * q, L = f.k.l * q, k = f === w.me ? 2.1 : 1.2; put(t1.x, t1.y + .02, t1.z, A, W, .05, L, c, k); put(t1.x + si * L * .16, t1.y + .075, t1.z + co * L * .16, A, W * .5, .06, L * .25, c, k); for (const x of [-1, 1]) for (const z of [-1, 1]) { const lx = x * W * .78, lz = z * L * .45; put(t1.x + co * lx + si * lz, t1.y - .05, t1.z - si * lx + co * lz, A, .022, .15, .022, c, k * .8); }
    }
    for (let i = n; i < this.inst.instanceMatrix.count; i++) this.inst.setMatrixAt(i, M.makeScale(0, 0, 0)); this.inst.instanceMatrix.needsUpdate = true; this.inst.instanceColor.needsUpdate = true;
    let c = 0; const column = (p, r, h, q, k) => { const m = this.cols[c++]; if (!m) return; m.visible = it > .8; toT({ x: p.x, y: p.y ?? wasteH(p.x, p.z), z: p.z }, m.position); m.position.y -= .06; m.scale.set(r, h, r); m.material.uniforms.c.value.copy(q).multiplyScalar(k); };
    if (w.mode === 'raid') for (const b of G.map.beacons) column(b, .2, 1.3, AMB, .5); if (w.points) for (const p of w.points) column(p, .5, .75, !p.owner ? SAND : p.owner === w.team ? MINT : BAD, .42); const s = this.spots?.[this.pick]; if (s) column(s, .13, 2.1, AMB, 1.7); for (; c < this.cols.length; c++) this.cols[c].visible = false;
    this.rings.forEach((r, i) => { r.visible = !!s && it > .8; if (!s) return; toT({ x: s.x, y: s.y ?? wasteH(s.x, s.z), z: s.z }, r.position); r.position.y += .02 + i * .01; const k = (this.t * .55 + i / 3) % 1; r.scale.setScalar(.1 + k * .5); r.material.opacity = 1 - k; });
    // camera: slow orbit, then a dive onto the landing spot
    const D = this.dist * (this.port ? 1.62 : 1); this.d = damp(this.d ?? D * 1.5, D, 3, dt); t1.set(0, 1.1, 0); const sh = this.view || this.port ? 0 : touch ? .115 : .13; let yaw = this.yaw, tilt = this.tilt, d = this.d;
    if (this.drop) { this.drop.t += dt / .95; const k = Math.min(1, this.drop.t), e = k * k * k; toT({ x: s.x, y: wasteH(s.x, s.z), z: s.z }, t2); t1.lerp(t2, Math.min(1, k * 1.7)); d = d * (1 - e) + .22 * e; tilt += (1.5 - tilt) * k; if (k >= 1) { const f = this.drop.f; this.drop = null; f(); } }
    this.cam.position.set(t1.x + Math.sin(yaw) * Math.cos(tilt) * d, t1.y + Math.sin(tilt) * d, t1.z + Math.cos(yaw) * Math.cos(tilt) * d); this.cam.lookAt(t1); const W = innerWidth, H = innerHeight; this.cam.setViewOffset(W, H, W * sh * (this.drop ? 1 - Math.min(1, this.drop.t) : 1), this.port && !this.view ? H * .2 : 0, W, H); this.cam.updateMatrixWorld();
    // the trooper appears above the loadout panel, holding the first gun of the loadout
    const h = this.hero, box = this.space, on = !this.view && !this.port && !this.drop && box && box.h > 105; h.g.visible = this.cape.mesh.visible = !!on;
    if (on) { const D2 = .92 / (box.h / H) / Math.tan(this.cam.fov * PI / 360) * .8; t1.set((box.x + box.w * .56) / W * 2 - 1, 1 - (box.y + box.h) / H * 2, .5).unproject(this.cam).sub(this.cam.position).normalize(); t2.set(0, 0, -1).applyQuaternion(this.cam.quaternion); t1.multiplyScalar(D2 / t1.dot(t2)).add(this.cam.position); h.g.quaternion.copy(this.cam.quaternion).multiply(this.q || (this.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.05, PI - .5, 0)))); t2.set(0, -1.2, 0).applyQuaternion(this.cam.quaternion); h.g.position.copy(t1).add(t2); this.lamp.position.copy(t1).lerp(this.cam.position, .45).addScaledVector(t2, -.9); this.lamp.intensity = Math.min(45, 9 * this.lamp.position.distanceTo(t1) ** 1.6); } else this.lamp.intensity = 0; if (on) {
      poseFighter(h, { speed: 0, fwd: 1, side: 0, air: false, aim: false, pitch: 0, slash: -1, swing: 0 }, dt); h.g.updateMatrixWorld(true); this.cape.update(h, dt); }
  }
}
