// Draws a model the way a blueprint does: paper-coloured faces, chalk lines that run a little past the corners, hidden edges dashed.
import * as T from "three"; import { MODEL } from "./models.js";
T.ColorManagement.enabled = false;
const { PI, min, max, abs, sin, cos, round, hypot } = Math, clamp = (v, a, b) => min(b, max(a, v)), ease = t => t * t * (3 - 2 * t);
const PAPER = new T.Color("#134a9e"), CHALK = new T.Color("#eef5ff"), WARM = new T.Color("#ffd84d"), NIGHT = new T.Color("#000000"), GLOW = new T.Color("#7fe7ff");
const LV = `attribute vec3 a,b,n1,n2; attribute float k; uniform vec2 res; uniform float w,grow,over; varying float L;
void main(){ vec3 q=b-a; float l=length(q); vec3 d=q/max(l,1e-5)*min(over,l*.16); vec3 A=a-d,B=mix(A,b+d,clamp(grow*1.8-k*.8,0.,1.));
 vec4 va=modelViewMatrix*vec4(A,1.),vb=modelViewMatrix*vec4(B,1.);
 if(dot(n1,n1)>.1){ mat3 m=mat3(modelViewMatrix); vec3 e=isOrthographic?vec3(0,0,1):-va.xyz; if(dot(m*n1,e)*dot(m*n2,e)>0.){gl_Position=vec4(2.,2.,2.,1.);return;} }
 vec4 pa=projectionMatrix*va,pb=projectionMatrix*vb; vec2 s=(pb.xy/pb.w-pa.xy/pa.w)*res*.5; float n=length(s); s/=max(n,1e-5); L=position.x*n;
 vec4 p=mix(pa,pb,position.x); p.xy+=vec2(-s.y,s.x)*position.y*w/res*p.w; p.z-=.0006*p.w; gl_Position=p; }`;
const LF = `uniform vec3 c; uniform float al,dash; varying float L; void main(){ if(dash>0.&&fract(L/dash)>.5)discard; gl_FragColor=vec4(c,al); }`;
const FV = `varying vec3 N; void main(){ N=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, FF = `uniform vec3 c,hi; uniform float s,lit; varying vec3 N; void main(){ float l=N.y*.55+N.z*.3+N.x*.15; gl_FragColor=vec4(mix(c*(1.+lit*(.16*l+.04)),hi,s),1.); }`;
const quad = new T.BufferGeometry(); quad.setAttribute("position", new T.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); quad.setIndex([0, 1, 2, 0, 2, 3]);
// ---------- one shape: its faces (triangles) and its edges ----------
function shape(q, F, E) {
  const m = new T.Matrix4().makeTranslation(q.x, q.y, q.z); if (q.ry) m.multiply(new T.Matrix4().makeRotationY(q.ry)); if (q.lean) m.multiply(new T.Matrix4().makeRotationX(q.lean)); let geo;
  const ed = (a, b, n1, n2) => { const A = new T.Vector3(...a).applyMatrix4(m), B = new T.Vector3(...b).applyMatrix4(m), r = n => n ? new T.Vector3(...n).transformDirection(m).toArray() : [0, 0, 0]; E.push([A.toArray(), B.toArray(), r(n1), r(n2)]); };
  if (q.k === "b") { const X = q.w / 2, Y = q.h / 2, Z = q.d / 2; geo = new T.BoxGeometry(q.w, q.h, q.d); for (const s of [-1, 1]) for (const u of [-1, 1]) { ed([-X, s * Y, u * Z], [X, s * Y, u * Z]); ed([s * X, -Y, u * Z], [s * X, Y, u * Z]); ed([s * X, u * Y, -Z], [s * X, u * Y, Z]); } }
  else if (q.k === "c") { const N = q.r > 12 ? 32 : q.r > 3 ? 20 : 10, H = q.h / 2, v = (i, y) => { const t = i / N * 2 * PI, s = [q.r * sin(t), y, q.r * cos(t)]; return q.a === "y" ? s : q.a === "x" ? [y, s[0], s[2]] : [s[0], s[2], y]; }, n = i => { const t = (i + .5) / N * 2 * PI, s = [sin(t), 0, cos(t)]; return q.a === "y" ? s : q.a === "x" ? [0, s[0], s[2]] : [s[0], s[2], 0]; };
    geo = new T.CylinderGeometry(q.r, q.r, q.h, N); if (q.a === "x") geo.rotateZ(-PI / 2); if (q.a === "z") geo.rotateX(PI / 2);
    for (let i = 0; i < N; i++) { ed(v(i, H), v(i + 1, H)); ed(v(i, -H), v(i + 1, -H)); if (q.r > 1) ed(v(i, -H), v(i, H), n(i - 1), n(i)); } }
  else { const s = new T.Shape(q.pts.map(p => new T.Vector2(...p))); geo = new T.ExtrudeGeometry(s, { depth: q.th, bevelEnabled: false }); q.pts.forEach((p, i) => { const r = q.pts[(i + 1) % q.pts.length]; for (const z of [0, q.th]) ed([...p, z], [...r, z]); ed([...p, 0], [...p, q.th]); }); }
  geo = geo.index ? geo.toNonIndexed() : geo; geo.applyMatrix4(m); if (!q.glass && !q.lamp && q.lamp !== 0) F.push(geo); return geo;
}
const join = l => { const n = l.reduce((a, g) => a + g.attributes.position.count, 0), p = new Float32Array(n * 3), o = new Float32Array(n * 3); let i = 0; for (const g of l) { p.set(g.attributes.position.array, i); o.set(g.attributes.normal.array, i); i += g.attributes.position.array.length; } const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("normal", new T.BufferAttribute(o, 3)); return g; };
export class Sheet {
  constructor(cv) {
    this.cv = cv; this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); this.r.setClearColor(0, 0); this.r.outputColorSpace = T.LinearSRGBColorSpace; this.r.autoClear = false;
    this.res = { value: new T.Vector2(1, 1) }; this.w = { value: 2 }; this.grow = { value: 1 }; this.persp = new T.PerspectiveCamera(26, 1, 10, 6000); this.flat = new T.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
    this.cache = {}; this.yaw = 0; this.pitch = .5; this.zoom = 1; this.ex = 0; this.exTo = 0; this.t = 0; this.on = false; this.sel = null; this.only = null; this.fresh = null; this.freshT = 1; this.spin = true; this.mode = "3d";
  }
  build(id) {
    if (this.cache[id]) return this.cache[id];
    const M = MODEL[id], root = new T.Group(), parts = [], js = []; if (M.arm) { js[0] = new T.Group(); js[0].position.set(-30, 0, 0); root.add(js[0]); js[1] = new T.Group(); js[1].position.set(0, 56, 0); js[0].add(js[1]); js[2] = new T.Group(); js[2].position.set(0, 76, 0); js[1].add(js[2]); }
    const JP = [[-30, 0, 0], [-30, 56, 0], [-30, 132, 0]];
    for (const p of M.parts) {
      const o = new T.Group(), inn = new T.Group(), F = [], E = [], U = { c: { value: CHALK.clone() }, s: { value: 0 } }; o.add(inn); (p.j === undefined ? root : js[p.j]).add(o); const at = p.j === undefined ? p.at : p.at.map((v, i) => v - JP[p.j][i]); o.rotation.set(p.turn ? PI / 2 : p.pitch || 0, p.yaw || 0, 0, "YXZ");
      const lamps = [], hit = [], X = { p, o, inn, at: new T.Vector3(...at), ex: new T.Vector3(...p.ex), U, hit, scr: null }; let tex = null;
      for (const q of p.s) { const geo = shape(q, F, E); hit.push(geo);
        if (q.scr) { const S = p.size || [128, 64], k = 4, C = document.createElement("canvas"); C.width = S[0] * k; C.height = S[1] * k; tex = new T.CanvasTexture(C); tex.minFilter = T.LinearFilter; tex.generateMipmaps = false; const up = q.h <= q.d, W = q.w, H = up ? q.d : q.h, m = new T.Mesh(new T.PlaneGeometry(W * .97, min(H * .97, W * S[1] / S[0])), new T.MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); if (up) { m.rotation.x = -PI / 2; m.position.set(q.x, q.y + q.h / 2 + .15, q.z); } else m.position.set(q.x, q.y, q.z + q.d / 2 + .15); inn.add(m); X.scr = { C, tex, S, k, m }; }
        if (q.lamp !== undefined) { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: PAPER, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })), h = new T.Color().setHSL(q.lamp / 8, .9, .6); inn.add(m); lamps.push(v => m.material.color.copy(v ? h : PAPER)); } }
      if (F.length) { const m = new T.Mesh(join(F), new T.ShaderMaterial({ vertexShader: FV, fragmentShader: FF, uniforms: { c: this.paper ||= { value: PAPER.clone() }, hi: { value: WARM }, s: U.s, lit: this.lit ||= { value: 1 } }, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 })); inn.add(m); }
      const g = new T.InstancedBufferGeometry(); g.index = quad.index; g.setAttribute("position", quad.attributes.position); const n = E.length, A = [0, 1, 2, 3].map(() => new Float32Array(n * 3)), K = new Float32Array(n); E.forEach((e, i) => { e.forEach((v, j) => A[j].set(v, i * 3)); K[i] = (i * .618) % 1; }); ["a", "b", "n1", "n2"].forEach((s, i) => g.setAttribute(s, new T.InstancedBufferAttribute(A[i], 3))); g.setAttribute("k", new T.InstancedBufferAttribute(K, 1)); g.instanceCount = n;
      const mat = (al, dash, depth, wk) => new T.ShaderMaterial({ vertexShader: LV, fragmentShader: LF, transparent: true, depthWrite: false, depthFunc: depth, uniforms: { res: this.res, w: wk, grow: this.grow, over: { value: 1.6 }, c: U.c, al: { value: al }, dash: { value: dash } } });
      const vis = new T.Mesh(g, mat(.96, 0, T.LessEqualDepth, this.w)), hid = new T.Mesh(g, mat(.2, 9, T.GreaterDepth, this.w1 ||= { value: 1.2 })); vis.frustumCulled = hid.frustumCulled = false; vis.renderOrder = 2; hid.renderOrder = 1; inn.add(vis, hid); X.mat = [vis.material, hid.material]; inn.lamps = lamps; X.pick = new T.Mesh(join(hit)); X.pick.visible = false; inn.add(X.pick); parts.push(X);
    }
    const W = { id, M, root, parts, js }; this.place(W, 0, 0); root.updateMatrixWorld(true); const box = new T.Box3(); parts.forEach(x => box.expandByObject(x.pick)); W.box = box; W.c = box.getCenter(new T.Vector3()); W.size = box.getSize(new T.Vector3()); this.place(W, 1, 0); root.updateMatrixWorld(true); const b2 = new T.Box3(); parts.forEach(x => b2.expandByObject(x.pick)); W.c2 = b2.getCenter(new T.Vector3()); W.size2 = b2.getSize(new T.Vector3()); W.R = [W.size.length() / 2, b2.getSize(new T.Vector3()).length() / 2]; return this.cache[id] = W;
  }
  place(W, ex, t) {
    const run = t > 0; for (const x of W.parts) { let k = ex; if (this.fresh && this.fresh.has(x.p.p) && W === this.m) k = max(ex, 1 - ease(this.freshT)); x.o.position.copy(x.at).addScaledVector(x.ex, k); x.inn.position.set(0, 0, 0); x.inn.rotation.set(0, 0, 0); x.inn.scale.set(1, 1, 1); if (run && x.p.run) x.p.run(x.inn, t); if (x.p.claw) x.inn.rotation.y = x.p.claw * (run ? -.28 + .28 * sin(t * 1.7) : -.12); if (!run && x.inn.lamps.length) x.inn.lamps.forEach(f => f(0)); }
    if (W.js.length) { const a = run ? 1 - ex : 0; W.js[0].rotation.y = a * .8 * sin(t * .6); W.js[1].rotation.z = a * (-.35 + .35 * sin(t * .8)) - (1 - ex) * .25; W.js[2].rotation.z = a * (.1 + .5 * sin(t * 1.1 + 1)) + (1 - ex) * .1; }
  }
  open(id) { this.m = this.build(id); const M = this.m.M; this.yaw = M.yaw; this.pitch = M.pitch; this.zoom = 1; this.ex = this.exTo = 0; this.sel = this.only = this.fresh = this.hot = null; this.grow.value = 0; this.on = false; this.t = 0; this.spin = true; this.mode = "3d"; }
  size(w, h, dpr) { if (w === this.W && h === this.H && dpr === this.D) return; this.W = w; this.H = h; this.D = dpr; this.r.setPixelRatio(1); this.r.setSize(round(w * dpr), round(h * dpr), false); this.w.value = 1.5 * dpr; this.w1.value = dpr; }
  colours(W, night) { this.paper.value.copy(night ? NIGHT : PAPER); this.lit.value = night ? 0 : 1; for (const x of W.parts) { const hot = this.hot, s = (hot ? hot.has(x.p.p) : this.sel === x.p.p) && !night, f = this.fresh && this.fresh.has(x.p.p), dim = (this.sel || hot) && !s && !night; x.U.c.value.copy(night ? GLOW : s || f ? WARM : CHALK); x.U.s.value = s ? .22 : f ? .1 : 0; x.mat[0].uniforms.al.value = dim ? .42 : .96; x.mat[1].uniforms.al.value = night ? 0 : dim ? .1 : .2; x.o.visible = !this.only || this.only.has(x.p.p); } }
  screens(W, t) { for (const x of W.parts) if (x.scr) { const { C, tex, S, k, m } = x.scr; m.visible = t > 0; if (t > 0) { const c = C.getContext("2d"); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, S[0], S[1]); c.fillStyle = "#04122e"; c.fillRect(0, 0, S[0], S[1]); x.p.scr(c, t); tex.needsUpdate = true; } } }
  // one picture in a part of the canvas, in canvas pixels from the top left
  shot(W, cam, x, y, w, h, H) { this.r.setViewport(x, H - y - h, w, h); this.r.setScissor(x, H - y - h, w, h); this.r.setScissorTest(true); this.res.value.set(w, h); if (!this.scene) this.scene = new T.Scene(); this.scene.clear(); this.scene.add(W.root); this.r.clearDepth(); this.r.render(this.scene, cam); }
  // far enough away that the model fits whichever way it's turned
  look(W, w, h, yaw, pitch, zoom, ex) {
    const c = this.persp, m = W.c.clone().lerp(W.c2, ex), f = Math.tan(c.fov * PI / 360), R = W.R[0] + (W.R[1] - W.R[0]) * ex, S = W.size.clone().lerp(W.size2, ex), r = hypot(S.x, S.z) / 2, cp = cos(pitch), sp = sin(pitch); let D = R * 1.2; c.aspect = w / h;
    for (let i = 0; i < 16; i++) for (const y of [-S.y / 2, S.y / 2]) { const q = i / 8 * PI, x = r * sin(q), z = r * cos(q), up = y * cp - z * sp, near = z * cp + y * sp; D = max(D, abs(x) / (f * c.aspect * .97) + near, abs(up) / (f * (h > 260 ? .8 : .95)) + near); }
    D /= zoom; c.position.set(m.x + D * sin(yaw) * cp, m.y + D * sp, m.z + D * cos(yaw) * cp); c.near = max(5, D - R * 3); c.far = D + R * 4; c.lookAt(m); c.updateProjectionMatrix(); return c;
  }
  tick(dt) { this.ex += (this.exTo - this.ex) * min(1, dt * 7); if (abs(this.exTo - this.ex) < .001) this.ex = this.exTo; this.grow.value = min(1, this.grow.value + dt / 1.5); this.freshT = min(1, this.freshT + dt / .9); if (this.on) this.t += dt; if (this.spin) this.yaw += dt * .16; }
  draw() {
    const W = this.m, w = this.cv.width, h = this.cv.height; if (!W) return; this.r.setScissorTest(false); this.r.clear(); this.place(W, this.ex, this.on ? this.t + .01 : 0); this.screens(W, this.on ? this.t + .01 : 0); this.colours(W);
    this.shot(W, this.look(W, w, h, this.yaw, this.pitch, this.zoom, this.ex), 0, 0, w, h, h);
  }
  // front, top, side and one in 3D, all the same scale. Gives back where everything is, for the measuring lines
  views(w, h, k) {
    const W = this.m, S = W.size, pad = 40 * k, gap = 44 * k, s = min((w - pad - gap - 26 * k) / (S.x + S.z), (h - pad - gap - 26 * k) / (S.y + S.z)), x0 = pad, y0 = 26 * k, a = S.x * s, b = S.z * s, c = S.y * s; this.r.setScissorTest(false); this.r.clear(); this.place(W, 0, 0); this.screens(W, 0); const sel = this.sel, only = this.only, fr = this.fresh; this.only = this.fresh = null; this.colours(W); this.only = only; this.fresh = fr; const m = 10 * k;
    const o = (dir, up, x, y, vw, vh) => { const q = this.flat, R = W.R[0] * 3; q.left = -(vw / 2 + m) / s; q.right = -q.left; q.top = (vh / 2 + m) / s; q.bottom = -q.top; q.position.copy(W.c).addScaledVector(dir, R); q.up.copy(up); q.near = 1; q.far = R * 2; q.lookAt(W.c); q.updateProjectionMatrix(); this.shot(W, q, x - m, y - m, vw + 2 * m, vh + 2 * m, h); }, V = (x, y, z) => new T.Vector3(x, y, z);
    o(V(0, 1, 0), V(0, 0, -1), x0, y0, a, b); o(V(0, 0, 1), V(0, 1, 0), x0, y0 + b + gap, a, c); o(V(1, 0, 0), V(0, 1, 0), x0 + a + gap, y0 + b + gap, b, c);
    const iw = w - x0 - a - gap * .6, ih = b + gap * .7; if (iw > 60 * k) this.shot(W, this.look(W, iw, ih, W.M.yaw, W.M.pitch, 1.05, 0), x0 + a + gap * .5, y0 - 12 * k, iw, ih, h);
    return { x0, y0, a, b, c, gap, S };
  }
  holo(ctx, w, h, t) { const n = 420, W = this.m; this.size(n, n, 1); this.grow.value = 1; this.w.value = 3; const s = min(w, h) * .36, off = min(w, h) * .27; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h); this.place(W, 0, t); this.screens(W, 0); this.colours(W, true); for (let i = 0; i < 4; i++) { this.r.setScissorTest(false); this.r.clear(); this.shot(W, this.look(W, n, n, t * .7 - i * PI / 2, .18, 1.05, 0), 0, 0, n, n, n); ctx.setTransform(1, 0, 0, 1, w / 2, h / 2); ctx.rotate(i * PI / 2); ctx.scale(1, -1); ctx.drawImage(this.cv, -s / 2, -off - s / 2, s, s); } ctx.setTransform(1, 0, 0, 1, 0, 0); }
  thumb(id, w, h) { const W = this.build(id), g = this.grow.value, C = document.createElement("canvas"); C.width = w; C.height = h; this.size(w, h, 1); this.w.value = 2.2; this.w1.value = 1.2; this.grow.value = 1; const s = [this.sel, this.only, this.fresh, this.hot]; this.sel = this.only = this.fresh = this.hot = null; this.r.setScissorTest(false); this.r.clear(); this.place(W, 0, 1.2); this.screens(W, 1.2); this.colours(W); this.shot(W, this.look(W, w, h, W.M.yaw, W.M.pitch, 1.14, 0), 0, 0, w, h, h); C.getContext("2d").drawImage(this.cv, 0, 0); this.grow.value = g; [this.sel, this.only, this.fresh, this.hot] = s; return C; }
  // where each part is on the screen (0 to 1), once for every kind of part
  spots() { const seen = new Set(), out = []; for (const x of this.m.parts) if (!seen.has(x.p.p) && x.o.visible) { seen.add(x.p.p); const b = new T.Box3().setFromObject(x.pick), v = b.getCenter(new T.Vector3()).project(this.persp); out.push({ id: x.p.p, x: (v.x + 1) / 2, y: (1 - v.y) / 2 }); } return out; }
  pick(x, y) { const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), this.persp); const h = r.intersectObjects(this.m.parts.filter(q => q.o.visible && !q.p.glass).map(q => q.pick), false)[0]; return h ? this.m.parts.find(q => q.pick === h.object).p.p : null; }
}
