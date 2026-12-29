// The frozen pass: mountains, pines, a stone bridge and a tunnel slide past an armoured train that never moves.
import { THREE, noisy, ground, groundFx, v3, Kit, U, scene, setSky, windRibbons, drift, NOISE, rnd, clamp, lerp, damp, touch, sun, hemi, AMB, AK, flash, smoke, kitMaterial } from './engine.js';
import { DARK, STEEL, GUN } from './models.js';

const PI = Math.PI, box = (x, y, z, w, h, d) => ({ min: v3(x - w / 2, y - h, z - d / 2), max: v3(x + w / 2, y, z + d / 2) }); // y = top
const TILE = 600, BED = -7.6, sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

// ---------- the line curves away far from the train ----------
export const BEND = { value: 0 };
const bend = m => {
  const f = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.uniforms.uBend = BEND; s.vertexShader = 'uniform float uBend;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  {vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;
  #endif
  wq=modelMatrix*wq;float bq=max(abs(wq.z)-105.,0.);wq.x+=uBend*bq*bq;mvPosition=viewMatrix*wq;gl_Position=projectionMatrix*mvPosition;}`); }; m.customProgramCacheKey = () => (m.bk || key.call(m)) + 'bend'; return m;
};

// ---------- mountains ----------
// Every piece of land is 600 long and has the same edges, so any piece fits behind any other.
const hs = (i, j) => { let n = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const vp = (x, z, c, s) => { const N = TILE / c; x = x / c + 90; z = z / c + N * 4; const i = Math.floor(x), j = Math.floor(z); let u = x - i, v = z - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const h = (a, b) => hs(a + s * 57, b % N + s * 131); return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); };
const rid = (x, z, c, s) => { const n = 1 - Math.abs(vp(x, z, c, s) * 2 - 1); return n * n; };
const peaks = (x, z, s) => { const a = rid(x, z, 150, s); return a * 165 + rid(x + 30, z, 75, s + 1) * 74 * (.35 + a) + rid(x, z, 37.5, s + 2) * 30 * (.3 + a) + vp(x, z, 18.75, s + 3) * 11; };
function land(x, z, type, s) {
  const a = Math.abs(x), w = sm(300, 215, Math.abs(z)); let big = peaks(x, z, 1); if (w > 0) big = lerp(big, peaks(x, z, s), w);
  const m = sm(58, 340, a), bank = sm(8, 60, a) * (3 + vp(x, z, 37.5, 5) * 10); let h = BED + bank + m * (26 + big);
  if (type === 'bridge') { const e = Math.abs(z + 16 * Math.sin(x * .013) * sm(20, 90, a)), v = sm(236, 142, e); h = lerp(h, -106 + rid(x, z, 75, 9) * 16 + sm(130, 560, a) * (60 + big * .5), v); }
  if (type === 'tunnel') { const e = Math.abs(z), t = sm(208, 186, e) * sm(12.4, 14.6, a); h = lerp(h, Math.max(h, 23 + vp(x, z, 18.75, 3) * 12 + (a - 13) * .55 + m * 60), t); }
  return h;
}
const lid = (x, z) => { const e = Math.abs(z); return lerp(11.6, 23 + vp(x, z, 18.75, 3) * 12 + Math.max(0, Math.abs(x) - 13) * .55, sm(207, 184, e)) + .25 - sm(20, 27, Math.abs(x)) * 5; };
const LX = (() => { const a = [4.6, 9, 12.4, 14.6, 20, 28, 37, 48, 61, 76, 94, 114, 137, 163, 193, 228, 268, 314, 366, 426, 494, 570, 660]; if (!touch) for (let i = a.length - 1; i > 4; i--) a.splice(i, 0, (a[i] + a[i - 1]) / 2); return [...a.map(v => -v).reverse(), 0, ...a]; })();
function sheet(X, z0, z1, n, h) {
  const nx = X.length, P = new Float32Array(nx * (n + 1) * 3), N = new Float32Array(P.length), I = []; let k = 0;
  for (let j = 0; j <= n; j++) { const z = z0 + (z1 - z0) * j / n; for (const x of X) { const e = clamp(Math.abs(x) * .03, .8, 7); P[k] = x; P[k + 1] = h(x, z); P[k + 2] = z; const a = h(x - e, z) - h(x + e, z), b = h(x, z - e) - h(x, z + e), l = Math.hypot(a, 2 * e, b); N[k] = a / l; N[k + 1] = 2 * e / l; N[k + 2] = b / l; k += 3; } }
  for (let j = 0; j < n; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + nx; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I); return g;
}
// snow lies on everything that is not too steep, bare rock shows on the rest. Scales repeat every 600, so pieces join without a seam.
function snowRock() {
  const m = ground(0xffffff); m.onBeforeCompile = s => { groundFx(s);
    s.vertexShader = 'varying vec3 vW,vNw;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vNw=normal;');
    s.fragmentShader = 'varying vec3 vW,vNw;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', `
      float dS=length(vViewPosition),n1=fbm(vW.xz*.0533333+vec2(vW.y*.03,0.)),n2=fbm(vec2(vW.x*.32+vW.y*.21,vW.z*.32)),n3=vn2(vec2(vW.x*.12+vW.y*.05,vW.z*.12+vW.y*.09));
      float sl=normalize(vNw).y+(n1-.47)*.62+(n2-.47)*.34;float snow=smoothstep(.70,.755,sl);
      float st=fbm(vec2(vW.x*.1+vW.y*.16+n1*3.,vW.z*.1066667-vW.y*.07)),cr=vn2(vec2(vW.x*.055+vW.y*.02,vW.z*.0533333+vW.y*.075+n1));
      vec3 rock=mix(vec3(.125,.13,.145),vec3(.42,.425,.44),smoothstep(.22,.72,st*.62+cr*.42));rock*=.66+.7*n2;rock=mix(rock,vec3(.86,.89,.94),smoothstep(.57,.66,n2*.55+cr*.5)*.75);
      vec3 ice=mix(vec3(.80,.87,.96),vec3(.95,.97,1.),smoothstep(.25,.7,n1))*(.93+.1*n3);diffuseColor.rgb=mix(rock,ice,snow);float bH=mix((cr*1.3+st*1.5+n2*.5)*1.5,(n3*.35+n1*.5)*.8,snow);
      float ax=abs(vW.x);if(ax<9.){float side=smoothstep(4.3,5.2,ax+(n2-.5)*1.6),nr=smoothstep(130.,30.,dS);float tie=mix(.4,step(.46,fract(vW.z*.5)),nr)*step(ax,2.5);vec3 bed=mix(vec3(.2,.21,.23),vec3(.1,.085,.075),tie);bed=mix(bed,vec3(.62,.66,.72),smoothstep(.2,.1,abs(ax-1.62)));bed=mix(bed,ice,.35*smoothstep(.45,.6,n2));diffuseColor.rgb=mix(bed,diffuseColor.rgb,side);bH*=side;}
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.5,.72,.86),vec3(.8,.92,1.),n1),smoothstep(-97.,-103.,vW.y)*.8);`)
      .replace('#include <normal_fragment_maps>', '{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 gd=sign(dt)*(clamp(dFdx(bH),-1.6,1.6)*r1+clamp(dFdy(bH),-1.6,1.6)*r2);normal=normalize(abs(dt)*normal-gd*smoothstep(900.,60.,length(vViewPosition)));}'); }; m.bk = 'snowrock'; return bend(m);
}

// ---------- pines with snow on every branch ----------
function pine(rows, seg) {
  const P = [], C = [], I = [], tri = () => { const n = P.length / 3; return n; }, dk = [.012, .04, .034], md = [.028, .085, .062];
  { const b = tri(); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; P.push(Math.cos(a) * .16, 0, Math.sin(a) * .16, Math.cos(a) * .09, 1.7, Math.sin(a) * .09); C.push(.06, .04, .03, .05, .035, .03); const n = (i + 1) % 5; I.push(b + i * 2, b + i * 2 + 1, b + n * 2, b + n * 2, b + i * 2 + 1, b + n * 2 + 1); } }
  for (let r = 0; r < rows; r++) {
    const k = r / rows, y = 1 + k * 5.6, R = lerp(1.75, .5, k), H = lerp(1.9, 1.5, k), b = tri(); P.push(0, y + H, 0); C.push(...(r === rows - 1 ? [.8, .88, .96] : dk));
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < seg; i++) { const a = (i + r * .37) / seg * 6.283, j = i % 2, q = ring ? R * (j ? .74 : 1.08) : R * .52, w = hs(i + r * 13, ring + 7); P.push(Math.cos(a) * q, y + (ring ? (j ? .16 : -.2) + w * .12 : H * .47), Math.sin(a) * q); const s = ring ? (j ? .58 : .95) : .1 + w * .72; C.push(lerp(md[0], .84, s * s), lerp(md[1], .91, s * s), lerp(md[2], 1, s * s)); }
    P.push(0, y + .32, 0); C.push(...dk); const o = b + 1, u = o + seg, z = u + seg;
    for (let i = 0; i < seg; i++) { const n = (i + 1) % seg; I.push(b, o + n, o + i, o + i, o + n, u + i, o + n, u + n, u + i, z, u + i, u + n); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
function pineMat() { const m = ground(0xffffff); m.vertexColors = true; m.side = THREE.DoubleSide; m.onBeforeCompile = s => { groundFx(s); s.uniforms.uTime = U.time; s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position;{float sw=position.y*position.y*.0022;transformed.x+=sin(uTime*2.1+instanceMatrix[3].x*.7+instanceMatrix[3].z)*sw*2.;}'); }; m.bk = 'pine'; return bend(m); }
function wood(type, s, g, mat) {
  const near = [], far = [], T = touch ? 150 : 430, H = (x, z) => land(x, z, type, s), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = v3(0, 1, 0);
  for (let t = 0; t < T * 9 && near.length + far.length < T; t++) {
    const k = Math.random(), a = k < .42 ? rnd(12.5, 40) : k < .78 ? rnd(40, 95) : rnd(95, 230), x = (t % 2 ? 1 : -1) * a, z = rnd(-299, 299); if (type === 'tunnel' && Math.abs(z) < 214 && a < 26) continue; const h = H(x, z); if (h < BED - 3 && Math.abs(z) < 240) { if (Math.random() < .9 || h < -112) continue; } const sl = Math.hypot(H(x + 2, z) - h, H(x, z + 2) - h) / 2; if (sl > .95) continue;
    const c = rnd(1.25, 2.5) * (a < 20 ? .85 : 1); M.compose(v3(x, h - .5, z), q.setFromAxisAngle(Y, rnd(6.28)), v3(c, c * rnd(.95, 1.35), c)); (a < 34 ? near : far).push(M.clone());
  }
  for (const [L, geo, sh] of [[near, g[0], true], [far, g[1], false]]) { if (!L.length) continue; const m = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((a, i) => m.setMatrixAt(i, a)); m.castShadow = sh; m.receiveShadow = sh; m.computeBoundingSphere(); m.boundingSphere.radius += 90; g.out.push(m); }
}

// ---------- things beside the line ----------
const kitB = () => bend(kitMaterial());
function poles(mat) { // power line: masts and four cables
  const K = new Kit(), W = 0x3a4048; for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, z = -275 + i * 50; K.cyl(.13, .2, 19, W, { p: [s * 8.4, 1.9, z], seg: 7, ro: .8, m: .3 }).box(4.6, .16, .16, W, { p: [s * 6.5, 9.6, z], bev: 0 }).box(.1, 2.6, .1, W, { p: [s * 7.2, 8.9, z], r: [0, 0, s * .9], bev: 0 }).box(.16, .4, .16, 0xd8e2ea, { p: [s * 5, 10, z], bev: 0 }).box(4.8, .1, .3, 0xeaf2fb, { m: 0, ro: .9, p: [s * 6.5, 9.74, z], bev: 0 }); }
  for (const x of [-5, 5, -7.6, 7.6]) for (let i = 0; i < 24; i++) { const z = -287.5 + i * 25, y = Math.abs(x) > 6 ? 9.4 : 10.1; K.box(.045, .045, 25.1, 0x15181c, { p: [x, y - (i % 2 ? .28 : .34), z], r: [(i % 2 ? 1 : -1) * .018, 0, 0], bev: 0, m: .2 }); }
  const m = K.mesh(mat, false); m.receiveShadow = false; return m;
}
function viaduct(mat) {
  const S = new THREE.Shape(), L = 253, top = -7.75, R = 17.5, pit = 46, n = 10, c0 = -(n - 1) / 2 * pit; S.moveTo(-L, top); for (let i = 1; i <= 24; i++) S.lineTo(-L + i / 24 * 2 * L, top); S.lineTo(L, -112);
  for (let i = n - 1; i >= 0; i--) { const c = c0 + i * pit; S.lineTo(c + R, -112); S.lineTo(c + R, -70); S.lineTo(c + R, -30); const q = touch ? 9 : 14; for (let j = 1; j <= q; j++) { const a = j / q * PI; S.lineTo(c + Math.cos(a) * R, -30 + Math.sin(a) * R); } S.lineTo(c - R, -70); S.lineTo(c - R, -112); } S.lineTo(-L, -112); S.closePath();
  const e = new THREE.ExtrudeGeometry(S, { depth: 11, bevelEnabled: false }); e.translate(0, 0, -5.5); e.rotateY(PI / 2); const K = new Kit(), C = 0xa39c90, Q = { panel: .62, ro: .92, m: 0 }; K.add(e, C, Q);
  for (let i = 0; i < 20; i++) { const z = -L + (i + .5) * 2 * L / 20, l = 2 * L / 20 + .05; K.mirror(s => K.box(.9, 1.5, l, 0x8f897f, { ...Q, panel: 1.1, p: [6 * s, -7.3, z], bev: 0 }).box(1.7, .55, l, 0xb1aa9c, { ...Q, panel: .9, p: [5.9 * s, -8.2, z], bev: 0 }).box(1.15, .22, l, 0xf0f6fd, { m: 0, ro: .95, p: [6 * s, -6.5, z], bev: 0 })); K.box(5.4, .24, l, 0xe6eef8, { m: 0, ro: .95, p: [0, -7.72, z], bev: 0 }); }
  for (let i = 0; i <= n; i++) { const z = c0 + (i - .5) * pit; K.mirror(s => K.box(1.5, 70, 6.4, 0x968f84, { ...Q, p: [6 * s, -47, z], bev: 0 }).box(2.1, 1.2, 7.4, 0xb1aa9c, { ...Q, p: [6 * s, -12.4, z], bev: 0 }).box(2, .35, 7.2, 0xf0f6fd, { m: 0, ro: .95, p: [6.1 * s, -11.7, z], bev: 0 })); }
  return K.mesh(mat);
}
const ARCH = (w, y0, y1, h, q) => { const a = [[-w, y0], [-w, y1]]; for (let i = 1; i < q; i++) { const t = PI - i / q * PI; a.push([Math.cos(t) * w, y1 + Math.sin(t) * h]); } a.push([w, y1], [w, y0]); return a; };
function tunnel(mat) {
  const g = new THREE.Group(), A = ARCH(10.4, -8, 1.5, 8.8, 12), Z = 21, P = [], I = []; let L = 0; const at = []; A.forEach(([x, y], i) => { if (i) L += Math.hypot(x - A[i - 1][0], y - A[i - 1][1]); at.push(L); });
  for (let j = 0; j <= Z; j++) A.forEach(([x, y]) => P.push(x, y, -210 + j * 20)); const n = A.length; for (let j = 0; j < Z; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + n; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); t.setIndex(I); t.computeVertexNormals(); const K = new Kit(); K.add(t, 0x5f5a54, { panel: .5, ro: .9, m: 0 });
  for (let j = 0; j < 30; j++) { const z = -203 + j * 14; const S = ARCH(10.4, -8, 1.5, 8.8, 9); for (let i = 1; i < S.length; i++) { const [x0, y0] = S[i - 1], [x1, y1] = S[i], l = Math.hypot(x1 - x0, y1 - y0); K.box(l + .2, .7, .9, 0x3c3a38, { m: .3, ro: .8, p: [(x0 + x1) / 2 * .98, (y0 + y1) / 2 - .1, z], r: [0, 0, Math.atan2(y1 - y0, x1 - x0)], bev: 0 }); } }
  for (let j = 0; j < 15; j++) { const z = -196 + j * 28; K.mirror(s => K.box(.3, .5, 4.4, 0xffb03a, { glow: 5, m: 0, p: [9.5 * s, 2.4, z], bev: 0 }).box(.5, .8, 4.8, 0x1c1c1e, { p: [9.85 * s, 2.4, z], bev: 0 })); } K.mirror(s => { for (let j = 0; j < 21; j++) K.cyl(.16, .16, 20.1, j % 2 ? 0x8a4a22 : 0x7a4420, { p: [9.7 * s, 4.6, -200 + j * 20], r: [PI / 2, 0, 0], seg: 6 }).box(1.4, .5, 20.1, 0x4a4846, { panel: .8, ro: .9, m: 0, p: [9.2 * s, -6.6, -200 + j * 20], bev: 0 }); });
  const S = new THREE.Shape(); S.moveTo(-17, -10); S.lineTo(-17, 10); S.lineTo(-12, 14); S.lineTo(12, 14); S.lineTo(17, 10); S.lineTo(17, -10); const h = new THREE.Path(); ARCH(10.4, -9.9, 1.5, 8.8, 14).forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); S.holes.push(h);
  for (const s of [1, -1]) { const e = new THREE.ExtrudeGeometry(S, { depth: 5, bevelEnabled: false }); e.translate(0, 0, s * 210 - 2.5); K.add(e, 0x9d968b, { panel: .6, ro: .9, m: 0 }).box(26, .7, 6, 0xf0f6fd, { m: 0, ro: .95, p: [0, 14.2, s * 210], bev: .3 }).box(24, 1, .5, 0xffa62e, { glow: .5, m: 0, ro: .7, p: [0, 11.8, s * 212.7], bev: 0 }); K.mirror(q => K.box(1, 1, .6, 0xff5a2a, { glow: 4, m: 0, p: [13 * q, 7, s * 212.7], bev: 0 })); }
  const m = K.mesh(mat, false); m.material.side = THREE.DoubleSide; g.add(m); return g;
}

// ---------- the armoured train ----------
const HULL = 0x2b3038, DECK = 0x6d737b, PLATE = 0x8b9199, YEL = 0xf0a51e;
function label(t, w, h, col = '#f3b33c') { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'); x.fillStyle = col; x.font = `700 ${c.height * .9}px "Saira Condensed",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 256, c.height * .55, 500); const m = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), transparent: true, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 }); m.map.colorSpace = THREE.SRGBColorSpace; m.map.anisotropy = 4; const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.receiveShadow = true; return p; }
function roof(K, z0, z1, gap) { // deck plates, grip strip, yellow rails, pipes, snow along the edges
  const l = z1 - z0, c = (z0 + z1) / 2, n = Math.max(1, Math.round(l / 3.25)), st = l / n, Q = { panel: .9, ro: .55, m: .16 };
  for (let i = 0; i < n; i++) { const z = z0 + (i + .5) * st; if (gap && Math.abs(z - gap) < 2.6) continue; K.mirror(s => K.box(2.4, .1, st - .1, i % 3 === 1 ? DECK : 0x575d66, { ...Q, p: [2.35 * s, .0, z], bev: .03 })); for (let j = 0; j < 9; j++) K.box(1.9, .03, .1, PLATE, { m: .19, ro: .4, p: [0, .045, z + (j - 4) * st / 9], bev: 0 }); }
  K.mirror(s => { K.box(.1, .1, l - .3, YEL, { ro: .5, m: .2, p: [3.72 * s, .72, c], bev: .02 }).box(.07, .07, l - .3, YEL, { ro: .5, m: .2, p: [3.72 * s, .4, c], bev: 0 }).box(.5, .16, l - .2, 0x202429, { p: [3.72 * s, .02, c], bev: .03 }); for (let i = 0; i <= n; i++) K.box(.1, .72, .1, YEL, { ro: .5, m: .2, p: [3.72 * s, .36, clamp(z0 + i * st, z0 + .2, z1 - .2)], bev: 0 });
    for (let z = z0 + .8; z < z1 - 1; z += rnd(1.6, 4.4)) K.ball(1, 0xf2f7fe, { m: 0, ro: .95, seg: 7, p: [rnd(3.15, 3.5) * s, .04, z], s: [rnd(.25, .5), rnd(.08, .2), rnd(.7, 1.9)] }); });
  K.cyl(.09, .09, l - 1, 0xd0341c, { ro: .5, m: .1, p: [-2.95, .16, c], r: [PI / 2, 0, 0], seg: 8 }).cyl(.07, .07, l - 1, 0xd9dee4, { ro: .5, m: .1, p: [-2.7, .14, c], r: [PI / 2, 0, 0], seg: 8 });
  for (const z of [z0 + .3, z1 - .3]) K.mirror(s => K.box(.4, .34, .3, 0x1a1c20, { p: [3.3 * s, .22, z] }).box(.3, .2, .34, 0xffa42e, { glow: 5, m: 0, p: [3.3 * s, .26, z] }));
}
function flank(K, z0, z1, open) { // outer sides, underframe and wheels
  const l = z1 - z0, c = (z0 + z1) / 2, Q = { panel: .6, ro: .45, m: .7 }; K.box(7, 1.2, l - 2, DARK, { p: [0, -5.7, c] });
  K.mirror(s => { K.box(open ? .3 : .5, open ? 4.9 : 4.7, l, HULL, { ...Q, p: [3.9 * s, -2.5, c], bev: .06 }).box(.1, .34, l - .4, YEL, { ro: .6, m: .1, p: [4.12 * s, -4.5, c], bev: 0 }).box(.08, .07, l - .6, 0xffa42e, { glow: 2.2, m: 0, p: [4.13 * s, -.55, c], bev: 0 }); for (let z = z0 + 1.4; z < z1; z += 3.1) K.box(.16, 4.4, .34, 0x1d2127, { p: [4.12 * s, -2.5, z], bev: .03 }); for (let z = z0 + 3; z < z1 - 2; z += 6.2) K.box(.1, .5, 1.9, 0xffc064, { glow: 1.3, m: 0, p: [4.1 * s, -1.5, z], bev: 0 }); for (let z = z0 + 2.6; z < z1 - 1; z += 4.9) K.cyl(.85, .85, .5, 0x17191c, { p: [3 * s, -6.4, z], r: [0, 0, PI / 2] }).cyl(.35, .35, .56, STEEL, { p: [3 * s, -6.4, z], r: [0, 0, PI / 2] }); });
  for (const z of [z0 + .15, z1 - .15]) if (!open) K.box(7.8, 4.7, .3, 0x22262c, { ...Q, p: [0, -2.5, z] });
}
function freight(k) { // a closed car, roof at y = 0, 26 long
  const g = new THREE.Group(), K = new Kit(); K.box(7.6, 4.6, 25.6, HULL, { panel: .6, p: [0, -2.45, 0], bev: .1 }); flank(K, -13, 13); roof(K, -13, 13);
  for (const z of k ? [-7.5, 6] : [8, -4]) K.box(1.5, .5, 2.1, 0x5a6068, { panel: 1.6, p: [k ? 2.3 : -1.9, .25, z], bev: .05 }).box(1.2, .06, 1.8, 0x23272c, { p: [k ? 2.3 : -1.9, .52, z], bev: 0 }).box(1.52, .16, 1.9, 0xf2f7fe, { m: 0, ro: .95, p: [k ? 2.3 : -1.9, .55, z], bev: .07 }); g.add(K.mesh());
  for (const s of [1, -1]) { const t = label(['VAULT LINE 07', 'KEEP OFF THE ROOF', 'SALT AND GOLD'][k % 3], 9, 1.5); t.position.set(4.24 * s, -3.1, 0); t.rotation.y = s * PI / 2; g.add(t); } return g;
}
function engineCar() { const g = new THREE.Group(), K = new Kit(); K.box(7.6, 4.6, 25, HULL, { panel: .6, p: [0, -2.45, 0], bev: .1 }); flank(K, -12, 13); roof(K, -10, 13); K.box(7.8, 4.4, 7, 0x343a43, { panel: .7, p: [0, -2.7, -14.2], r: [.2, 0, 0], bev: 1.1 }).box(6.4, .6, .4, 0xfff0d0, { glow: 5, m: 0, p: [0, -2.6, -17.8] }).box(9, 2.4, 1.2, YEL, { ro: .5, m: .4, p: [0, -6, -17.5], r: [-.4, 0, 0] }); K.mirror(s => K.cyl(.5, .6, 1.8, 0x1c1f23, { p: [1.5 * s, .7, -5] }).ring(.5, .09, 0xffa42e, { glow: 3, m: 0, p: [1.5 * s, 1.55, -5], r: [PI / 2, 0, 0] }).box(1.5, 1, 5, 0x545a63, { panel: 1.2, p: [2.3 * s, .5, 4] })); g.add(K.mesh()); return g; }

// inside the cargo car: racks of gold and cash, light strips in the floor, a round vault door
const IN = -4.6;
export const VAULT = { z0: -69, z1: -15, hatch: -21, door: -54, floor: IN };
function glowPlane(w, h, col, a = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(col) }, k: { value: a } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 c;uniform float k;void main(){float a=pow(max(1.-abs(u.x-.5)*2.,0.),2.2)*smoothstep(0.,.04,u.y)*smoothstep(1.,.96,u.y);gl_FragColor=vec4(c*a*k,1.);}' })); m.renderOrder = 2; return m; }
function cargo() {
  const g = new THREE.Group(), K = new Kit(), { z0, z1, hatch, door } = VAULT, Q = { panel: .8, ro: .5, m: .6 }; flank(K, z0, z1, true); K.box(7.6, .3, 54, 0x565e69, { ...Q, m: .15, p: [0, IN - .15, -42], bev: 0 }); for (let i = 0; i < 48; i++) K.box(3.4, .03, .16, 0x565c65, { m: .85, ro: .35, p: [0, IN + .02, z0 + .8 + i * 1.12], bev: 0 });
  K.mirror(s => { K.box(.2, 4.3, 54, 0x55606f, { ...Q, m: .15, panel: 1, p: [3.66 * s, IN + 2.1, -42], bev: 0 }); for (let z = z0 + 1; z < z1; z += 3) K.box(.2, 4.2, .24, 0x6b7685, { m: .15, p: [3.5 * s, IN + 2.1, z], bev: .03 }); K.box(.16, .07, 53.6, 0xff5a1c, { glow: 3.4, m: 0, p: [2.02 * s, IN + .04, -42], bev: 0 }).box(.34, .05, 53.6, 0x15171a, { p: [2.02 * s, IN + .02, -42], bev: 0 }).cyl(.13, .13, 38.4, 0xc0692c, { m: .5, ro: .35, p: [1.1 * s, -.62, -34.6], r: [PI / 2, 0, 0], seg: 8 }).cyl(.08, .08, 38.4, 0x9aa2ab, { m: .5, ro: .35, p: [1.45 * s, -.56, -34.6], r: [PI / 2, 0, 0], seg: 8 });
    const l = glowPlane(2.4, 53.6, 0xff4a14, .42); l.rotation.x = -PI / 2; l.position.set(2.02 * s, IN + .05, -42); g.add(l); });
  for (const z of [z0 + .15, z1 - .15]) K.box(7.6, 4.4, .3, 0x55606f, { ...Q, m: .15, p: [0, IN + 2.1, z], bev: 0 });
  for (let z = -28; z > -53; z -= 6) K.box(.5, .1, 2.4, 0xf4f8ff, { glow: 3, m: 0, p: [0, -.5, z], bev: .02 });
  // racks
  const R = (s, z) => { K.box(.07, 3, .07, 0x7a8593, { m: .18, p: [2.5 * s, IN + 1.5, z - 1.45], bev: 0 }).box(.07, 3, .07, 0x7a8593, { m: .18, p: [2.5 * s, IN + 1.5, z + 1.45], bev: 0 }); for (let y = 0; y < 4; y++) K.box(1, .07, 2.95, 0x66707d, { m: .18, p: [3 * s, IN + .12 + y * .95, z], bev: 0 }); for (let y = 0; y < 3; y++) { const t = Math.floor(rnd(4)), yy = IN + .16 + y * .95; for (let i = 0; i < 5; i++) { if (Math.random() < .1) continue; const zz = z - 1.14 + i * .57; if (t < 2) for (let k = 0; k < 2 + (i % 2); k++) K.box(.62, .15, .46, 0xffb02a, { m: .55, ro: .32, glow: .1, p: [2.94 * s, yy + .08 + k * .16, zz + k * .02], bev: .03 }); else if (t === 2) K.box(.66, .44, .5, 0x74b58f, { m: 0, ro: .8, p: [2.95 * s, yy + .22, zz], bev: .02 }).box(.68, .46, .12, 0xeef2ee, { m: 0, ro: .8, p: [2.95 * s, yy + .22, zz], bev: 0 }); else K.box(.6, .5, .44, 0x39414b, { panel: 2, p: [2.95 * s, yy + .25, zz], bev: .04 }).box(.06, .1, .26, 0x7dffe0, { glow: 2, m: 0, p: [2.63 * s, yy + .3, zz], bev: 0 }); } } };
  for (let z = -26.5; z > -51; z -= 3.05) { R(1, z); R(-1, z); }
  for (const [x, z, w, d] of COVER) K.box(w, 1, d, 0x3d444e, { panel: 1.6, p: [x, IN + .5, z], bev: .06 }).box(w + .04, .08, d + .04, YEL, { m: .1, ro: .5, p: [x, IN + .82, z], bev: 0 }).box(w * .5, .05, d * .5, 0x7dffe0, { glow: .8, m: 0, p: [x, IN + 1.01, z], bev: 0 });
  // vault wall
  const S = new THREE.Shape(); S.moveTo(-3.7, IN); S.lineTo(-3.7, -.4); S.lineTo(3.7, -.4); S.lineTo(3.7, IN); const h = new THREE.Path(); h.absarc(0, IN + 2, 1.75, 0, PI * 2); S.holes.push(h); const e = new THREE.ExtrudeGeometry(S, { depth: .8, bevelEnabled: false, curveSegments: 22 }); e.translate(0, 0, door - .4); K.add(e, 0x66717f, { panel: 1, ro: .5, m: .15 });
  K.box(1.9, .12, 1.2, 0x565c65, { m: .8, ro: .4, p: [0, IN + .2, door], bev: 0 }); for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; K.box(.46, .34, .1, i % 2 ? YEL : 0x14161a, { m: .2, ro: .5, p: [Math.cos(a) * 1.98, IN + 2 + Math.sin(a) * 1.98, door + .44], r: [0, 0, a + PI / 2], bev: 0 }); }
  // the gold room
  for (let i = 0; i < 90; i++) { const s = i % 2 ? 1 : -1, r = i % 6, y = Math.floor(i / 30); K.box(.7, .2, .5, 0xffb02a, { m: .55, ro: .3, glow: .14, p: [(2.4 + (r % 2) * .74) * s, IN + .15 + y * .21, -57 - (Math.floor(i / 6) % 5) * 2 - (r % 3) * .54], bev: .04 }); } K.box(1.7, 1, 1.7, 0x2a2f37, { panel: 1.4, p: [0, IN + .5, -64], bev: .1 }).box(1.74, .1, 1.74, 0xffb02a, { glow: 1.8, m: 0, p: [0, IN + .9, -64], bev: 0 });
  g.add(K.mesh());
  for (const s of [1, -1]) { const t = label('SALT KING RESERVE', 11, 1.7); t.position.set(4.24 * s, -3, -42); t.rotation.y = s * PI / 2; g.add(t); } const sg = label('MAIN VAULT', 2.6, .42, '#ffd9a0'); sg.position.set(0, -.68, door + .42); g.add(sg);
  // door
  const d = g.door = new THREE.Group(), D = new Kit(); D.cyl(1.76, 1.76, .5, 0xc9ced6, { m: .75, ro: .3, r: [PI / 2, 0, 0], seg: 36, p: [1.75, 0, 0] }).cyl(1.35, 1.35, .6, 0xaab1bb, { m: .8, ro: .28, r: [PI / 2, 0, 0], seg: 36, p: [1.75, 0, 0] }).ring(1.5, .05, 0x3a4049, { p: [1.75, 0, .27] }); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; D.cyl(.1, .1, .5, 0xe8ecf1, { m: .9, ro: .2, p: [1.75 + Math.cos(a) * 1.52, Math.sin(a) * 1.52, .12], r: [PI / 2, 0, 0], seg: 8 }); } d.add(D.mesh()); const w = d.wheel = new THREE.Group(), W = new Kit(); W.ring(.62, .07, 0x4a515b, { m: .8, ro: .3 }).cyl(.2, .2, .3, 0x3a4049, { r: [PI / 2, 0, 0] }); for (let i = 0; i < 3; i++) W.box(1.24, .09, .09, 0x4a515b, { m: .8, ro: .3, r: [0, 0, i * PI / 3] }); w.add(W.mesh()); w.position.set(1.75, 0, .42); d.add(w); d.position.set(-1.75, IN + 2, door + .1); g.add(d);
  const gl = g.gold = glowPlane(3.4, 3.4, 0xffb84a, 0); gl.position.set(0, IN + 2, door - .5); g.add(gl); return g;
}
const COVER = [[-1.25, -30.5, 1.3, 1], [1.3, -37, 1.3, 1.1], [-1.2, -44, 1.4, 1]];
function top(z0, z1, gap) { // the roof of the cargo car, as its own piece so it can be torn off
  const K = new Kit(), Q = { panel: .7, ro: .5, m: .6 }; if (gap) { K.box(7.7, .4, gap - 1.4 - z0, HULL, { ...Q, p: [0, -.22, (z0 + gap - 1.4) / 2], bev: 0 }).box(7.7, .4, z1 - gap - 1.4, HULL, { ...Q, p: [0, -.22, (z1 + gap + 1.4) / 2], bev: 0 }); K.mirror(s => K.box(2.45, .4, 2.8, HULL, { ...Q, p: [2.62 * s, -.22, gap], bev: 0 })); } else K.box(7.7, .4, z1 - z0, HULL, { ...Q, p: [0, -.22, (z0 + z1) / 2], bev: 0 }).box(.5, .1, 7, 0xffe2ae, { glow: 2.6, m: 0, p: [0, -.5, -61], bev: .02 }); roof(K, z0, z1, gap); return K.mesh();
}

// ---------- far peaks around the horizon ----------
function skyline() {
  const n = 420, P = [], C = [], I = [], lo = new THREE.Color(0xc4d9ec), hi = new THREE.Color(0x9fbdda), sn = new THREE.Color(0xe4eff9), c = new THREE.Color(); for (let i = 0; i <= n; i++) { const a = i / n * PI * 2, j = i % n, h = 60 + rid(j * 9, 0, 150, 21) * 170 + rid(j * 9, 0, 37.5, 22) * 70 + hs(j, 3) * 26, R = 1040, x = Math.cos(a) * R, z = Math.sin(a) * R; P.push(x, -150, z, x, h * .55, z, x, h, z); c.copy(lo); C.push(c.r, c.g, c.b); c.copy(hi); C.push(c.r, c.g, c.b); c.copy(j % 3 ? sn : hi); C.push(c.r, c.g, c.b); if (i) { const b = i * 3; I.push(b - 3, b, b - 2, b - 2, b, b + 1, b - 2, b + 1, b - 1, b - 1, b + 1, b + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false })); m.frustumCulled = false; return m;
}

// ---------- everything together ----------
export function snowTrain() {
  setSky({ dir: [-.52, .5, -.62], top: 0x1f5fae, mid: 0x74aee2, low: 0xcfe3f4, sun: 0xfff0d6, sunPow: .75, cloud: 0xb9cde0, amount: .44, wind: [.06, 1], windSpeed: 30, light: 0xfff1dd, lightPow: 3.9, hemi: [0xd2e2f4, 0xaab6c4, .8], fog: 0xbcd6ec, fogD: .00155, rays: 1, rayPow: .34, cool: [-.004, .002, .012], tint: [1, 1, 1.02], exp: .82, bloom: .34, env: .75, rim: 0xdcecff, rimPow: .8 });
  const root = new THREE.Group(), world = new THREE.Group(), hull = new THREE.Group(), boxes = []; root.add(world, hull, skyline());
  AMB.value.lerp(new THREE.Color().setScalar(AMB.value.g * .98), .38); const base = { sun: sun.intensity, hemi: hemi.intensity, env: scene.environmentIntensity, amb: AMB.value.clone(), fog: scene.fog.color.clone(), fogD: scene.fog.density, hc: hemi.color.clone() };
  const rock = snowRock(), kb = kitB(), pm = pineMat(), pg = [pine(touch ? 4 : 6, touch ? 8 : 12), pine(3, 6)], N = touch ? 50 : 80;
  const line = [['bridge', 11], ['wood', 21], ['tunnel', 31], ['wood', 41], ['wood', 51]].map(([type, s], i) => { const g = new THREE.Group(), m = new THREE.Mesh(sheet(LX, -300, 300, N, (x, z) => land(x, z, type, s)), rock); m.receiveShadow = true; m.geometry.computeBoundingSphere(); m.geometry.boundingSphere.radius += 120; g.add(m); pg.out = []; wood(type, s, pg, pm); g.add(...pg.out);
    if (type === 'bridge') g.add(viaduct(kb), poles(kb)); else if (type === 'tunnel') { const l = new THREE.Mesh(sheet([-27, -20, -13, -6, 0, 6, 13, 20, 27], -208, 208, touch ? 34 : 60, lid), rock); g.add(l, tunnel(kitB())); } else g.add(poles(kb)); g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) { o.geometry.computeBoundingSphere(); o.geometry.boundingSphere.radius += 120; } }); world.add(g); return { type, g, at: -i * TILE }; });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), new THREE.MeshBasicMaterial({ color: 0xcfe0f0 })); sea.rotation.x = -PI / 2; sea.position.y = -125; world.add(sea);
  // the train: two freight cars at the back, one with raiders on it, the vault car, the engine
  const cars = [56, 28, 0].map((z, i) => { const g = freight(i); g.position.z = z; hull.add(g); return { g, z, b: [box(0, 0, z, 7.6, 6, 26), ...(z ? [box(0, -.35, z - 14, 3, .3, 3.4)] : [box(0, -.35, -14, 3, .3, 3.4)])], gone: 0, v: 0 }; }); const link = new Kit(); for (const z of [42, 14, -14, -70]) link.box(3, .3, 3.4, 0x596170, { panel: 1, p: [0, -.5, z] }); hull.add(link.mesh());
  const eng = engineCar(); eng.position.z = -84; hull.add(eng); const vault = cargo(), roofA = top(VAULT.door, VAULT.z1, VAULT.hatch), roofB = top(VAULT.z0, VAULT.door); hull.add(vault, roofA, roofB);
  const H = VAULT.hatch, hm = new Kit().box(2.7, .16, 2.7, 0x3b414a, { panel: 1, p: [0, .02, H], bev: .04 }); for (let i = 0; i < 8; i++) hm.box(.5, .02, .3, i % 2 ? YEL : 0x15171a, { m: .1, p: [-1.05 + (i % 4) * .7, .11, H + (i < 4 ? 1.15 : -1.15)], bev: 0 }); hm.ring(.45, .06, 0x8a9199, { p: [0, .13, H], r: [PI / 2, 0, 0] }); const hatch = hm.mesh(); hull.add(hatch);
  const hb = box(0, 0, H, 2.8, .4, 2.8), db = box(0, -.4, VAULT.door, 3.4, 4.2, .8), rb = box(0, 0, (VAULT.z0 + VAULT.door) / 2, 7.6, .4, VAULT.door - VAULT.z0); db.min.y = IN;
  const wall = (x, z, w, d, y1 = 0, y0 = IN) => ({ min: v3(x - w / 2, y0, z - d / 2), max: v3(x + w / 2, y1, z + d / 2) });
  boxes.push(...cars.flatMap(c => c.b), box(0, -.35, -70, 3, .3, 3.4), box(0, 0, -84, 7.6, 6, 26), box(0, IN, -42, 8, 1.2, 54), box(0, 0, (VAULT.door + H - 1.4) / 2, 7.6, .4, H - 1.4 - VAULT.door), box(0, 0, (VAULT.z1 + H + 1.4) / 2, 7.6, .4, VAULT.z1 - H - 1.4), box(2.6, 0, H, 2.4, .4, 2.8), box(-2.6, 0, H, 2.4, .4, 2.8), hb, rb, db,
    wall(3.85, -42, .7, 54), wall(-3.85, -42, .7, 54), wall(0, VAULT.z0 + .1, 8, .5), wall(0, VAULT.z1 - .1, 8, .5), wall(3, -38.7, 1.1, 27.6, IN + 3), wall(-3, -38.7, 1.1, 27.6, IN + 3), wall(2.75, VAULT.door, 2.2, .8), wall(-2.75, VAULT.door, 2.2, .8), wall(0, -64, 1.7, 1.7, IN + 1), wall(2.8, -61, 1.5, 11, IN + .7), wall(-2.8, -61, 1.5, 11, IN + .7), ...COVER.map(([x, z, w, d]) => wall(x, z, w, d, IN + 1)));
  // alarm lamps and the thing in the vault
  const lampM = new THREE.MeshBasicMaterial({ color: 0x300604 }), lg = new THREE.SphereGeometry(.16, 12, 8), lamps = []; for (const z of [-25, -34, -43, -52]) for (const s of [1, -1]) { const l = new THREE.Mesh(lg, lampM); l.position.set(3.3 * s, -.85, z); vault.add(l); lamps.push(l); }
  const core = new Kit().ball(.34, 0xffc24a, { glow: 2.6, m: 0 }).ring(.52, .05, 0xffe2a8, { glow: 2, m: 0 }).ring(.62, .04, 0xffb02a, { glow: 1.6, m: 0, r: [PI / 2, 0, 0] }).mesh(null, false); core.position.set(0, IN + 1.75, -64); vault.add(core);
  const air = [windRibbons(touch ? 34 : 70, { color: 0xffffff, alpha: .3, box: [46, 13, 70], y: -.4, loop: .4, width: .035 }), drift(touch ? 420 : 1100, { color: 0xffffff, size: .075, box: [46, 18, 46], fall: 1.4, alpha: .85 })]; root.add(...air);
  let inTun = 0, dim = 0, wasIn = false; const c1 = new THREE.Color(), amber = new THREE.Color(0x6a3c14), red = v3(), M = {
    root, boxes, ups: [], height: () => -Infinity, kill: -8.5, respawn: v3(0, 3, 50), start: v3(0, 0, 52), yaw: 0, view: { c: v3(0, 3, 0), r: 21, h: 5, a: 1 }, headwind: true, hole: true,
    cars, vault, hatch, roofB, core, base, air, speed: 52, at: 0, inside: false, alarm: 0, tun: 0, near: () => line[0],
    set(o) { this.at = o; }, // where the line is: 0 puts the bridge under the train, 1200 the tunnel
    drop(b) { const i = boxes.indexOf(b); if (i >= 0) boxes.splice(i, 1); }, hb, rb, db,
    update(dt) {
      this.at = (this.at + this.speed * dt) % (TILE * 5); U.scroll.value = (U.scroll.value + this.speed * dt) % 40000; const LL = TILE * 5; let tz = 1e9;
      for (const t of line) { let z = ((t.at + this.at + LL * 1.5) % LL + LL) % LL - LL / 2; t.g.position.z = z; if (t.type === 'tunnel') tz = z; t.g.visible = !this.inside && z > -1560 && z < 1260; }
      const p = this.eye || U.player.value; BEND.value = this.bend ?? .00013; const e = this.tz = tz - p.z; let k = sm(222, 200, Math.abs(e)); if (p.y > 14 || this.inside && !this.open) k = 0; inTun = k; this.tun = k; const ins = this.inside && !this.open ? 1 : 0; if (ins !== +wasIn) { wasIn = !!ins; air.forEach(a => a.visible = !ins); } dim = damp(dim, ins, 6, dt);
      sun.intensity = base.sun * (1 - k); const f = (1 - k * .72) * (1 - dim * .12); hemi.intensity = base.hemi * f; hemi.color.copy(base.hc).lerp(c1.set(0xffb870), k * .8); scene.environmentIntensity = base.env * (1 - k * .62) * (1 - dim * .3); AMB.value.copy(base.amb).multiplyScalar(1 - k * .9); scene.fog.color.copy(base.fog).lerp(amber, k); scene.fog.density = lerp(this.fogD ?? base.fogD, .011, k);
      if (k > .3) { red.set(p.x * .3, p.y + 4.6, p.z - 5); flash(red, 0xffa040, 420 * k * (1 + .16 * Math.sin(U.time.value * 7)), .1); }
      this.alarm = clamp(this.alarm, 0, 1); const a = this.alarm * (.35 + .65 * (.5 + .5 * Math.sin(U.time.value * 4.4))); lampM.color.setRGB(.2 + a * 4.5, .03 + a * .16, .02 + a * .1); if (ins) { red.set(0, -1, clamp(p.z - 5, -52, -20)); flash(red, this.alarm > .1 ? c1.setRGB(1, .5 - a * .22, .38 - a * .24) : 0xffd2a0, 150, .1); }
      this.extra?.(dt);
      core.rotation.y += dt * 1.4; core.rotation.z = Math.sin(U.time.value) * .3;
      for (const c of cars) if (c.gone) { c.gone += dt; c.v += dt * 17; c.g.position.z += c.v * dt; c.g.position.y -= dt * c.gone * 1.6; c.g.rotation.z += dt * .09 * c.gone * (c.z ? 1 : -1); c.g.rotation.x -= dt * .03 * c.gone; if (c.gone > 9) c.g.visible = false; }
      if (this.rip) { const r = roofB; this.rip += dt; r.position.y += dt * (16 - this.rip * 5); r.position.z += dt * (12 + this.rip * 40); r.rotation.x += dt * 1.7; r.rotation.z += dt * .8; if (this.rip > 4) { r.visible = false; this.rip = 0; } }
      if (!this.inside || this.open) { const q = Math.random(); if (q < .75 && k < .4) smoke.add((q < .37 ? 1 : -1) * rnd(4.6, 6.2), -6.6, p.z + rnd(-46, 14), rnd(-1, 1), rnd(2, 5), rnd(6, 16), .93, .96, 1, .34, rnd(.7, 1.4), 1.1, 4.4, .5, 1.5); }
    }
  }; return M;
}
