// What makes the game light enough for a phone:
// 1. Trees. Each kind is photographed once from above in four layers; in the game a tree is those four flat pictures stacked up.
// 2. Shadows. The sun and the trees never move, so all tree shadows are drawn once into one big map of the course.
import * as THREE from 'three';

export const sh = { tShade: { value: null }, uShO: { value: new THREE.Vector2() }, uShS: { value: new THREE.Vector2(1, 1) }, uShK: { value: 1 } };
{ const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; sh.none = t; sh.tShade.value = t; }

let keyN = 0;
export function shaded(m) { // makes a material read its sunlight from the shadow map of the course
  const old = m.onBeforeCompile, id = 'shade' + keyN++; m.customProgramCacheKey = () => id;
  m.onBeforeCompile = (s, r) => { old?.call(m, s, r); Object.assign(s.uniforms, { tShade: sh.tShade, uShO: sh.uShO, uShS: sh.uShS, uShK: sh.uShK });
    s.vertexShader = 'varying vec2 vSh; uniform vec2 uShO, uShS;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n { vec4 q = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n q = instanceMatrix * q;\n#endif\n q = modelMatrix * q; vSh = (q.xz - uShO) * uShS; }');
    s.fragmentShader = 'varying vec2 vSh; uniform sampler2D tShade; uniform float uShK;\n' + s.fragmentShader.replace('#include <lights_fragment_begin>', 'float sun = mix(1., texture2D(tShade, vSh).r, uShK);\n' + THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sun;')); };
  return m;
}

const SL = 4;
export class Forest {
  constructor(renderer, kinds, cell) { // kinds: name -> { geo: [2 shapes], mat, form: [low, high, width low, width high] }
    this.names = Object.keys(kinds); this.kinds = kinds; const rows = this.rows = this.names.length * 2, rt = this.rt = new THREE.WebGLRenderTarget(cell * SL, cell * rows, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); rt.texture.anisotropy = 2;
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: null }, uR: { value: 1 }, uY: { value: new THREE.Vector2() }, uH: { value: 10 } }, vertexShader: 'uniform float uR, uH; varying vec2 vU; varying float vY; void main(){ vU = uv; vY = position.y; gl_Position = vec4(position.x/uR*.98, position.z/uR*.98, .9 - 1.8*clamp(position.y/uH,0.,1.), 1.); }',
      fragmentShader: 'uniform sampler2D map; uniform vec2 uY; uniform float uH; varying vec2 vU; varying float vY; void main(){ vec4 c = texture2D(map, vU); if (c.a < .4 || vY < uY.x || vY > uY.y) discard; float k = mix(.55, 1.28, smoothstep(0., 1., vY/uH)); gl_FragColor = vec4(sqrt(c.rgb*k), 1.); }' });
    const sc = new THREE.Scene(), mesh = new THREE.Mesh(undefined, m), cam = new THREE.Camera(), was = renderer.getRenderTarget(), ac = renderer.autoClear, cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); mesh.frustumCulled = false; sc.add(mesh); renderer.autoClear = false; rt.scissorTest = true;
    this.names.forEach((n, k) => { const q = kinds[n], [lo, hi, r0, r1] = q.form, d = (hi - lo) / SL; for (let v = 0; v < 2; v++) for (let i = 0; i < SL; i++) { rt.viewport.set(i * cell, (k * 2 + v) * cell, cell, cell); rt.scissor.copy(rt.viewport); renderer.setRenderTarget(rt); renderer.setClearColor(new THREE.Color(Math.sqrt(q.avg.r), Math.sqrt(q.avg.g), Math.sqrt(q.avg.b)), 0); renderer.clear(); mesh.geometry = q.geo[v]; m.uniforms.map.value = q.mat.map; m.uniforms.uH.value = hi; m.uniforms.uR.value = r0 + (r1 - r0) * i / (SL - 1); m.uniforms.uY.value.set(i ? lo + d * i - d * 0.12 : -9, i === SL - 1 ? 99 : lo + d * (i + 1) + d * 0.12); renderer.render(sc, cam); } });
    rt.scissorTest = false; rt.viewport.set(0, 0, cell * SL, cell * rows); renderer.setRenderTarget(was); renderer.autoClear = ac; renderer.setClearColor(cc, ca); m.dispose();
    this.u = { tA: { value: rt.texture }, uRows: { value: rows } }; this.meshes = [];
    const VERT = 'attribute float aRow; attribute vec4 aF; varying vec2 vT; uniform float uRows;\n', BODY = (n) => `float si = position.y; float wd = mix(aF.z, aF.w, si/3.); vec3 transformed = vec3(position.x*wd, mix(aF.x, aF.y, (si+.62)/4.), position.z*wd); float sl = ${n}; vT = vec2((sl + .5 + position.x*.488)/4., (aRow + .5 + position.z*.488)/uRows);`;
    const mat = this.mat = new THREE.MeshLambertMaterial({ alphaTest: 0.4 }); mat.alphaToCoverage = !!renderer.getContext().getContextAttributes().antialias;
    mat.onBeforeCompile = s => { Object.assign(s.uniforms, this.u); s.vertexShader = VERT + s.vertexShader.replace('#include <begin_vertex>', BODY('si')); s.fragmentShader = 'varying vec2 vT; uniform sampler2D tA;\n' + s.fragmentShader.replace('#include <map_fragment>', 'vec4 tc = texture2D(tA, vT); diffuseColor.rgb *= tc.rgb*tc.rgb; diffuseColor.a = tc.a;'); };
    const quads = ys => { const p = [], nn = [], ix = []; ys.forEach(y => { const b = p.length / 3; for (const [x, z] of [[-1, -1], [-1, 1], [1, 1], [1, -1]]) { p.push(x, y, z); const l = Math.hypot(0.95, 0.95, 0.95); nn.push(x * 0.95 / l, 0.95 / l, z * 0.95 / l); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }); return { p, nn, ix }; };
    this.shape = quads([3, 2, 1, 0]); this.cast = quads([0, 0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8, 3.1]); // extra layers for shadows, so a low sun gives a solid one
    this.sm = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...this.u, uShO: sh.uShO, uShS: sh.uShS, uD: { value: new THREE.Vector2() } }, vertexShader: VERT + 'uniform vec2 uShO, uShS, uD; void main(){ ' + BODY('floor(si+.5)') + ' vec4 q = instanceMatrix * vec4(transformed, 1.); float h = q.y - instanceMatrix[3].y; gl_Position = vec4(((q.xz - uD*h) - uShO)*uShS*2. - 1., 0., 1.); }', fragmentShader: 'varying vec2 vT; uniform sampler2D tA; void main(){ if (texture2D(tA, vT).a < .45) discard; gl_FragColor = vec4(0.,0.,0.,1.); }' });
    this.pm = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: { uShO: sh.uShO, uShS: sh.uShS, uD: this.sm.uniforms.uD }, vertexShader: 'attribute float aG; uniform vec2 uShO, uShS, uD; void main(){ float h = max(0., position.y - aG); gl_Position = vec4(((position.xz - uD*h) - uShO)*uShS*2. - 1., 0., 1.); }', fragmentShader: 'void main(){ gl_FragColor = vec4(0.,0.,0.,1.); }' });
  }
  tile(list, cx, cz) { // list of [kind, variant, x, y, z, scale, stretch, turn, tint]
    const make = q => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q.nn, 3)); g.setIndex(q.ix); return g; }, g = make(this.shape), n = list.length, row = new Float32Array(n), f = new Float32Array(n * 4), m = new THREE.InstancedMesh(g, this.mat, n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), U = new THREE.Vector3(0, 1, 0), c = new THREE.Color(); let y0 = 1e9, y1 = -1e9;
    list.forEach((t, i) => { row[i] = this.names.indexOf(t[0]) * 2 + t[1]; f.set(this.kinds[t[0]].form, i * 4); M.compose(new THREE.Vector3(t[2], t[3], t[4]), Q.setFromAxisAngle(U, t[7]), new THREE.Vector3(t[5], t[6], t[5])); m.setMatrixAt(i, M); m.setColorAt(i, c.setRGB(t[8], t[8] * (0.94 + (t[8] - 0.9) * 0.2), t[8] * 0.96)); y0 = Math.min(y0, t[3]); y1 = Math.max(y1, t[3]); });
    const A = new THREE.InstancedBufferAttribute(row, 1), F = new THREE.InstancedBufferAttribute(f, 4); g.setAttribute('aRow', A); g.setAttribute('aF', F); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx + 24, (y0 + y1) / 2 + 6, cz + 24), 42 + (y1 - y0) / 2); m.matrixAutoUpdate = false; this.meshes.push(m); return m;
  }
  bake(renderer, box, dir, cap, props) { // the shadow map of the whole course
    const w = box.w, h = box.d, k = Math.min(5, cap / Math.max(w, h)), W = Math.floor(w * k), H = Math.floor(h * k); if (!this.map) this.map = new THREE.WebGLRenderTarget(W, H, { format: THREE.RedFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    sh.uShO.value.set(box.x, box.z); sh.uShS.value.set(1 / w, 1 / h); const y = Math.max(0.34, dir.y); this.sm.uniforms.uD.value.set(dir.x / y, dir.z / y); const sc = new THREE.Scene();
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.cast.p, 3)); g.setIndex(this.cast.ix); const tmp = this.meshes.map(m => { const q = g.clone(); q.setAttribute('aRow', m.geometry.attributes.aRow); q.setAttribute('aF', m.geometry.attributes.aF); const o = new THREE.InstancedMesh(q, this.sm, 0); o.instanceMatrix = m.instanceMatrix; o.count = m.count; o.frustumCulled = false; sc.add(o); return q; });
    for (const p of props) { const o = new THREE.Mesh(p, this.pm); o.frustumCulled = false; sc.add(o); }
    const was = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); renderer.setRenderTarget(this.map); renderer.setClearColor('#fff', 1); renderer.clear(); renderer.render(sc, new THREE.Camera()); renderer.setRenderTarget(was); renderer.setClearColor(cc, ca); tmp.forEach(q => { q.deleteAttribute('aRow'); q.deleteAttribute('aF'); q.dispose(); }); g.dispose(); sh.tShade.value = this.map.texture;
  }
  dispose() { this.rt.dispose(); this.map?.dispose(); this.mat.dispose(); this.sm.dispose(); this.pm.dispose(); sh.tShade.value = sh.none; }
}
