// The four maps. Each returns { root, boxes, height, start, update, bounds, kill }.
import { THREE, terrain, noisy, ground, groundFx, v3, Kit, U, scene, setSky, skyU, windRibbons, drift, NOISE, rnd, pick, clamp, quality, touch, audio, wind } from './engine.js';
import { makeCar, DARK, STEEL, GUN, BONE } from './models.js';

const PI = Math.PI;
const box = (x, y, z, w, h, d) => ({ min: v3(x - w / 2, y - h, z - d / 2), max: v3(x + w / 2, y, z + d / 2) }); // y = top

// ---------- cloth that waves in the wind ----------
export function banner(w, h, color, text) {
  const c = document.createElement('canvas'); c.width = 128; c.height = Math.round(128 * h / w); const x = c.getContext('2d');
  x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 40; i++) x.fillRect(rnd(128), 0, 1, c.height);
  x.save(); x.translate(64, c.height / 2); x.rotate(-PI / 2); x.fillStyle = '#f2ead8'; x.font = '700 72px "Saira Condensed",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 0, 4, c.height * .8); x.restore();
  x.fillStyle = '#f2ead8'; x.fillRect(12, 12, 104, 5); x.fillRect(12, c.height - 17, 104, 5);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: .9 });
  m.onBeforeCompile = s => { noisy(s); s.uniforms.uTime = U.time; s.uniforms.uW = U.wind; s.vertexShader = 'uniform float uTime;uniform vec3 uW;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position;{float k=1.-uv.y;float sp=length(uW);vec3 wl=(inverse(mat3(modelMatrix))*uW);transformed+=wl*k*k*.035*${h.toFixed(1)};float ph=uTime*(3.+sp*.16)-k*5.+position.x*.6;transformed.z+=sin(ph)*k*.09*${h.toFixed(1)};transformed.x+=cos(ph*.7)*k*.12;transformed.y+=k*k*sp*.02;}`); };
  const g = new THREE.PlaneGeometry(w, h, 6, 22); g.translate(0, -h / 2, 0); const b = new THREE.Mesh(g, m); b.castShadow = true; return b;
}
export function updraft(x, y, z) { // a column of rising wind that throws you up
  const g = new THREE.Mesh(new THREE.CylinderGeometry(2, 1.5, 15, 28, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: U.time }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;uniform float uT;void main(){float a=fract(vU.y*2.2-uT*1.5+sin(vU.x*6.283*2.)*.12+sin(vU.x*6.283*3.+1.)*.08);float l=smoothstep(.55,.98,a)*smoothstep(1.,.98,a)+.1;gl_FragColor=vec4(vec3(.65,1.,.92)*l*pow(max(1.-vU.y,0.),1.6)*smoothstep(0.,.05,vU.y)*.34,1.);}' }));
  g.position.set(x, y + 7.5, z); return { mesh: g, x, y, z };
}

// ---------- 1: rooftops at night, in the rain ----------
const cityMat = () => {
  const m = new THREE.MeshStandardMaterial({ color: 0x171b24, roughness: .55, metalness: .4 });
  m.onBeforeCompile = s => { noisy(s);
    s.uniforms.uT = U.time;
    s.vertexShader = 'varying vec3 vW,vNw;varying float vId;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{vec4 q=instanceMatrix*vec4(position,1.);vW=q.xyz;vNw=normal;vId=instanceMatrix[3].x*.731+instanceMatrix[3].z*1.37;}');
    s.fragmentShader = 'varying vec3 vW,vNw;varying float vId;uniform float uT;\n' + NOISE + s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(abs(vNw.y)<.5){bool sx=abs(vNw.x)>.5;float u=sx?vW.z:vW.x;vec2 g=vec2(u/1.75,vW.y/3.1);vec2 i=floor(g),f=fract(g);vec2 aa=fwidth(g);
      float w=smoothstep(.14,.2+aa.x,f.x)*smoothstep(.86,.8-aa.x,f.x)*smoothstep(.24,.3+aa.y,f.y)*smoothstep(.8,.74-aa.y,f.y);
      float r=h2(i+vId),fl=h1(i.y+floor(vId*3.));float on=clamp(step(.66,r)+step(.9,fl)*step(.25,r),0.,1.);
      vec3 rd=normalize(vW-cameraPosition);vec3 q=vec3(sx?rd.z/1.75:rd.x/1.75,rd.y/3.1,abs(sx?rd.x:rd.z)/2.6);vec3 iq=1./(abs(q)+1e-4);vec3 k3=vec3(q.x>0.?1.-f.x:f.x,q.y>0.?1.-f.y:f.y,1.)*iq;float tm=min(k3.x,min(k3.y,k3.z));vec2 hp=f+q.xy*tm;float dz=q.z*tm;
      float rm=tm==k3.z?.62+.25*step(.5,h2(i+5.))*step(.3,hp.x)*step(hp.x,.72)*step(.25,hp.y)*step(hp.y,.7):(tm==k3.y?(q.y>0.?1.5*(1.-smoothstep(.1,.22,abs(hp.x-.5)))+.5:.3):.5);rm*=1.15-.45*dz;float fu=step(hp.y,.16+.3*h2(i+floor(hp.x*4.)+11.))*step(.35,dz);rm*=1.-.72*fu;float bl=step(.62,h2(i+21.))*step(1.-h2(i+4.)*.75,f.y);rm=mix(rm,.55+.2*step(.5,fract(f.y*14.)),bl);float nr=clamp(1.-max(aa.x,aa.y)*3.,0.,1.);rm=mix(.9,rm,nr);
      vec3 c=mix(vec3(1.,.66,.34),vec3(.45,.8,.95),step(.62,h1(vId+floor(i.y/7.))));c=mix(c,vec3(.95,.3,.25),step(.965,r));
      float far=clamp(max(aa.x,aa.y)*1.4-.3,0.,1.);totalEmissiveRadiance+=c*mix(w*(on*rm*(.3+r*.95)+(1.-on)*.012),.16,far)*1.15;float mul=smoothstep(.03+aa.x,.0,abs(f.x-.5)-.0)*w;totalEmissiveRadiance*=1.-.8*mul;roughnessFactor=mix(roughnessFactor,.08,w*(1.-on)*nr);
      float e=step(.97,fract(vW.y/21.+vId));totalEmissiveRadiance+=c*e*1.2;diffuseColor.rgb*=.7+.5*step(.12,f.x);}`);
  }; return m;
};
const SIGNS = [['NODA', '#ff5a40'], ['OKTAV', '#7dffe0'], ['MIRA 88', '#ffc15a'], ['HALO BAR', '#ff7ab0'], ['VENT', '#a8e8ff'], ['KURO', '#ffe9c0'], ['LUMEN', '#c9a0ff']];
export function sign(i, w, h, vert) {
  const c = document.createElement('canvas'); c.width = vert ? 128 : 512; c.height = vert ? 512 : 192; const x = c.getContext('2d'), [t, col] = SIGNS[i % SIGNS.length];
  x.fillStyle = '#07090d'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = x.fillStyle = col; x.lineWidth = 6; x.strokeRect(10, 10, c.width - 20, c.height - 20); x.textAlign = 'center'; x.textBaseline = 'middle';
  if (vert) { [...t.replace(' ', '')].forEach((l, k, a) => { x.font = `700 ${Math.min(96, 440 / a.length)}px "Saira Condensed",sans-serif`; x.fillText(l, 64, 40 + (k + .5) * 432 / a.length); }); }
  else { x.font = '700 124px "Saira Condensed",sans-serif'; x.fillText(t, 256, 92, 440); x.fillRect(60, 156, 392 * (.4 + (i % 4) * .15), 7); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: { value: tex }, uT: U.time, s: { value: i * 3.7 } }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;uniform sampler2D t;uniform float uT,s;void main(){vec3 c=texture2D(t,vU).rgb;c=c*c;float f=.86+.14*sin(vU.y*260.+uT*7.);float b=step(.02,fract(sin(floor(uT*9.+s)*91.7)*437.));gl_FragColor=vec4(c*2.4*f*(.55+.45*b),1.);}' }));
}
export function rooftops() {
  setSky({ dir: [.45, .42, -.6], top: 0x070a18, mid: 0x1a2440, low: 0x5a4a58, sun: 0xbfd4ff, sunPow: .5, cloud: 0x4b4356, amount: .62, stars: .6, wind: [1, .35], windSpeed: 11, light: 0xa9c4ff, lightPow: 3, hemi: [0x6a8ac0, 0x7a4a40, 1.8], fog: 0x2b2a3c, fogD: .0062, wet: 1, rays: .5, rayPow: .12, cool: [-.01, .006, .03], neon: [[-30, 9, -40, 0xff5a40, 16], [36, 9, -36, 0xc9a0ff, 18], [50, 8, 4, 0x7dffe0, 16], [-50, 8, 6, 0x7dffe0, 14], [10, 12, 52, 0xffc15a, 18], [-34, 7, 40, 0xff7ab0, 14]], exp: 1.5, bloom: .5, env: 1.1, rim: 0x8fb4ff, rimPow: 1.5 });
  const root = new THREE.Group(), boxes = [], K = new Kit(), P = { panel: .42, ro: .3, m: .35 };
  const plat = (x, y, z, w, d) => { K.box(w, 3, d, 0x2c323c, { ...P, p: [x, y - 1.5, z], bev: .12 }).box(w - 1.5, 60, d - 1.5, 0x1b1f28, { panel: .3, ro: .6, m: .2, p: [x, y - 33, z], bev: 0 }); boxes.push(box(x, y, z, w, 63, d));
    for (const s of [1, -1]) { K.box(w, .16, .12, 0xff5a40, { glow: 2, m: 0, p: [x, y - .5, z + s * (d / 2 + .03)], bev: 0 }).box(.12, .16, d, 0x7dffe0, { glow: 1.6, m: 0, p: [x + s * (w / 2 + .03), y - .5, z], bev: 0 }); } };
  const solid = (x, y, z, w, h, d, c = 0x4a5260) => { K.box(w, h, d, c, { panel: .9, ro: .45, m: .6, p: [x, y + h / 2, z], bev: .1 }); boxes.push(box(x, y + h, z, w, h, d)); };
  plat(0, 0, 0, 46, 46); plat(0, 2, -42, 30, 26); plat(44, -1, 6, 28, 30); plat(-42, 3, 4, 24, 34);
  const bridge = (x, y, z, w, d) => { K.box(w, .5, d, 0x59606c, { panel: 1, p: [x, y - .25, z], bev: .05 }); boxes.push(box(x, y, z, w, .5, d)); };
  // bridges are flights of low steps, so you can simply walk across
  const steps = (ax, az, ay, bx, bz, by, w) => { const n = Math.max(1, Math.ceil(Math.abs(by - ay) / .3)), l = Math.hypot(bx - ax, bz - az) / n; for (let i = 0; i < n; i++) { const k = (i + .5) / n, x = ax + (bx - ax) * k, z = az + (bz - az) * k, y = ay + (by - ay) * (i + .5) / n, along = Math.abs(bx - ax) > Math.abs(bz - az); bridge(x, y, z, along ? l + .3 : w, along ? w : l + .3); } };
  steps(0, -22.4, 0, 0, -29.4, 2, 6); steps(22.4, 4, 0, 30.6, 4, -1, 5); steps(-22.4, 2, 0, -30.4, 2, 3, 5);
  for (const s of [1, -1]) K.box(.1, .1, 7.4, 0x7dffe0, { glow: 2, m: 0, p: [s * 2.9, 1.9, -26], r: [.278, 0, 0], bev: 0 });
  // cover and roof machinery
  solid(-11, 0, -9, 6, 2.4, 3); solid(11, 0, -8, 3, 1.3, 7, 0x8d8675); solid(12, 0, 11, 7, 2.2, 3); solid(-12, 0, 10, 3, 1.3, 6, 0x8d8675); solid(0, 0, 15, 5, 1.2, 2.4); solid(-19, 0, -19, 5, 5, 5, 0x39404b); solid(19, 0, 19, 4, 3.4, 4, 0x39404b);
  solid(-8, 2, -46, 4, 2.6, 5); solid(8, 2, -40, 5, 1.3, 2, 0x8d8675); solid(48, -1, 12, 6, 2.5, 4); solid(-46, 3, 10, 5, 2.6, 4);
  for (const [x, z, y] of [[-11, -9, 2.4], [12, 11, 2.2], [48, 12, 1.5]]) K.cyl(1, 1, .5, DARK, { p: [x, y + .25, z] }).ring(1, .08, 0xffb060, { glow: 2, m: 0, p: [x, y + .5, z], r: [PI / 2, 0, 0] });
  K.cyl(.12, .2, 16, STEEL, { p: [-19, 13, -19] }).ball(.35, 0xff3020, { glow: 6, m: 0, p: [-19, 21, -19] }); for (let i = 0; i < 6; i++) K.box(2.6 - i * .3, .08, .08, STEEL, { p: [-19, 8 + i * 2, -19], bev: 0 });
  for (let i = 0; i < 7; i++) K.cyl(.16, .16, 44, i % 2 ? 0x7a4030 : 0x3d454f, { p: [22.4 - i * .0, .25 + i * 0, 0], r: [PI / 2, 0, 0], seg: 8 });
  const base = K.mesh(); root.add(base);
  // skyline
  const N = 190, city = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), cityMat(), N), M = new THREE.Matrix4(); let n = 0;
  for (let t = 0; t < 4000 && n < N; t++) { const a = rnd(6.283), r = 70 + Math.pow(Math.random(), .8) * 330, x = Math.cos(a) * r, z = Math.sin(a) * r, w = rnd(16, 34), h = rnd(50, 105) + (r > 130 ? rnd(20, 90) : 0); M.makeScale(w, h, rnd(16, 34)).setPosition(Math.round(x / 40) * 40 + rnd(-3, 3), h / 2 - 72, Math.round(z / 40) * 40 + rnd(-3, 3)); if (Math.abs(M.elements[12]) < 74 && Math.abs(M.elements[14]) < 74) continue; city.setMatrixAt(n++, M); }
  city.count = n; root.add(city);
  // signs on the nearest roofs, banners in the wind
  [[-23.2, 9, -40, 0, 5, 14, 1, .4], [25, 10, -52, 1, 14, 6, 0, -.3], [62, 9, -20, 2, 16, 6.5, 0, -1.1], [-60, 13, -14, 3, 6, 17, 1, 1.1], [-52, 10, 34, 4, 15, 6, 0, 2.2], [40, 9, 44, 5, 14, 6, 0, 3.8], [4, 17, -66, 6, 24, 9, 0, 0]].forEach(([x, y, z, i, w, h, v, r]) => { const s = sign(i, w, h, v); s.position.set(x, y, z); s.rotation.y = r; root.add(s); const p = new Kit().cyl(.25, .25, 30, DARK, { p: [x, y - 15, z] }).mesh(); root.add(p); });
  [[-22, 9, 14, '#8f2a20', 'HEADWIND', 1.2], [22, 9, -14, '#23424a', 'SECTOR 9', -1.2], [-13, 11.5, -31, '#8f2a20', 'HEADWIND', 0], [13, 11.5, -31, '#8f2a20', 'HEADWIND', 0]].forEach(([x, y, z, c, t, r]) => { const b = banner(2, 7.5, c, t); b.position.set(x, y, z); b.rotation.y = r; root.add(b); root.add(new Kit().cyl(.08, .1, y + 1, STEEL, { p: [x, (y + 1) / 2, z] }).box(2.3, .1, .1, STEEL, { p: [0, 0, 0] }).mesh().translateX(0)); });
  const ups = [updraft(-15, 0, 18), updraft(18, 0, -18), updraft(40, -1, -4)]; ups.forEach(u => root.add(u.mesh));
  // air traffic
  const TN = 70, tm = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, .35, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }), TN), T = Array.from({ length: TN }, (_, i) => ({ lane: i % 5, u: rnd(-300, 300), s: rnd(26, 42) })); tm.frustumCulled = false; const c = new THREE.Color();
  for (let i = 0; i < TN; i++) tm.setColorAt(i, i % 5 % 2 ? c.setRGB(5, .7, .4) : c.setRGB(4, 3.6, 3)); root.add(tm);
  root.add(rain(touch ? 900 : 2200), windRibbons(touch ? 26 : 46, { color: 0xbfe8ff, alpha: .34, y: .5, box: [70, 16, 70] }));
  return { root, boxes, ups, height: () => -Infinity, kill: -14, start: v3(0, 0, 18), yaw: 0, view: { c: v3(0, 5, -4), r: 25, h: 8, a: .4 },
    update(dt) { for (let i = 0; i < TN; i++) { const t = T[i]; t.u += t.s * dt; if (t.u > 300) t.u -= 600; const L = t.lane, x = [-32, -66, 66, 30, 0][L], y = [-10, 16, 24, -16, 34][L]; if (L === 4) M.makeRotationY(PI / 2).setPosition(t.u, y, -78); else M.identity().setPosition(x, y, L % 2 ? t.u : -t.u); tm.setMatrixAt(i, M); } tm.instanceMatrix.needsUpdate = true; } };
}
function rain(n) {
  const P = [], E = []; for (let i = 0; i < n; i++) { const a = [Math.random(), Math.random(), Math.random()]; P.push(...a, ...a); E.push(0, 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('e', new THREE.Float32BufferAttribute(E, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.time, uW: U.wind, uC: U.focus }, vertexShader: 'attribute float e;uniform float uT;uniform vec3 uW,uC;varying float vA;void main(){vec3 b=vec3(44.,22.,44.);vec3 v=vec3(uW.x*.6,-26.,uW.z*.6);vec3 p=mod(position*b+v*uT-uC+b*.5,b)-b*.5+uC;p.y+=5.;p-=v*e*.028;vA=(1.-e)*.28;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'varying float vA;void main(){gl_FragColor=vec4(vec3(.6,.75,.9)*vA,1.);}' });
  const l = new THREE.LineSegments(g, m); l.frustumCulled = false; return l;
}

// ---------- 2: dunes under two moons ----------
// Sharp-crested dunes; the same formula runs here and in the grass and sand shaders.
export const crest = a => { const s = .5 + .5 * Math.sin(a); return s * s * (1.6 - .6 * s); };
export const plainH = (x, z) => { const v = clamp(Math.abs(x) / 90, 0, 1.6); return crest(z * .05 + x * .022 + Math.sin(x * .03) * 1.1) * 3.1 + crest(x * .036 - z * .013 + 2) * 2.2 + Math.sin(x * .061 + z * .047) * .35 - 2 + v * v * v * 10; };
const plainGL = 'float cr(float a){float s=.5+.5*sin(a);return s*s*(1.6-.6*s);}float ph(vec2 p){float v=clamp(abs(p.x)/90.,0.,1.6);return cr(p.y*.05+p.x*.022+sin(p.x*.03)*1.1)*3.1+cr(p.x*.036-p.y*.013+2.)*2.2+sin(p.x*.061+p.y*.047)*.35-2.+v*v*v*10.;}';
export function grass(n, GL = plainGL) {
  const S = 74, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -.8, .38, 0, .8, .38, 0, -.5, .72, 0, .5, .72, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]);
  const D = new Float32Array(n * 4); for (let i = 0; i < n; i++) D.set([rnd(S), rnd(S), Math.random(), Math.random()], i * 4); g.setAttribute('d', new THREE.InstancedBufferAttribute(D, 4)); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uT: U.time, uW: U.wind, uG: U.gust, uP: U.player, uC: U.focus, uL: { value: new THREE.Color(0xffb070) } },
    vertexShader: NOISE + GL + `attribute vec4 d;uniform float uT,uG;uniform vec3 uW,uP,uC;varying float vH,vS,vR;varying vec3 vV;
    #include <fog_pars_vertex>
    void main(){vec2 b=mod(d.xy-uC.xz+${S / 2}.,${S}.)-${S / 2}.+uC.xz;float r=length(b-uC.xz);float a=d.z*6.2832;float patchy=smoothstep(.56,.8,vn(b*.075+3.));float h=(.5+d.w*.9)*patchy*1.05*smoothstep(${S / 2}.,${S / 2 - 9}.,r);
     vec2 wd=normalize(uW.xz);float sp=length(uW);float wave=vn(b*.055-wd*uT*(.5+sp*.045));float w2=vn(b*.3-wd*uT*2.2);float bend=(.12+wave*wave*1.5*(.5+uG*.7)+w2*.22)*sp*.075+sin(uT*5.+d.z*30.)*.04;
     vec3 p=vec3(position.x*(.028+.02*d.w+r*.0016),0.,0.);p.xz=vec2(cos(a)*p.x,sin(a)*p.x);float y=position.y;float ang=bend*y;p.y=h*y*cos(ang*.8);p.xz+=wd*h*y*sin(min(ang,1.5));
     vec2 q=b-uP.xz;float pd=length(q)+.01;float near=smoothstep(1.5,.2,pd)*step(abs(uP.y-ph(b)),1.4);p.xz+=q/pd*near*y*.7;p.y*=1.-near*.6;
     p.xz+=b;p.y+=ph(b)-.04;vH=y;vS=smoothstep(.45,.95,wave)*(.4+uG*.6);vR=d.w*.5+patchy*.5;vV=normalize(cameraPosition-p);
     vec4 mvPosition=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
    }`,
    fragmentShader: `uniform vec3 uL;varying float vH,vS,vR;varying vec3 vV;
    #include <fog_pars_fragment>
    void main(){vec3 lo=vec3(.16,.09,.035),hi=mix(vec3(.5,.33,.12),vec3(.7,.47,.2),vR);vec3 c=mix(lo,hi,vH*vH*.85+.08);c+=uL*vS*vH*.42;float back=pow(max(dot(-vV,normalize(vec3(-.25,.16,-1.))),0.),5.);c+=uL*back*vH*.9;gl_FragColor=vec4(c,1.);
    #include <fog_fragment>
    }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
}
export function sandMaterial() {
  const gm = ground(0xc88a50); gm.onBeforeCompile = s => { groundFx(s); s.uniforms.uT = U.time; s.uniforms.uW = U.wind; s.uniforms.uG = U.gust; s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;'); s.fragmentShader = 'varying vec3 vW;uniform float uT,uG;uniform vec3 uW;\n' + NOISE + s.fragmentShader
    .replace('#include <color_fragment>', `vec2 wd=normalize(uW.xz),wp=vec2(dot(vW.xz,wd),dot(vW.xz,vec2(-wd.y,wd.x)));float q=fbm(vW.xz*.05),fine=vn(vW.xz*9.);diffuseColor.rgb=mix(vec3(.62,.33,.19),vec3(.93,.64,.42),smoothstep(.2,.75,q))*(.88+.16*fine+.1*vn(vW.xz*37.));float farK=length(cameraPosition-vW),w0=wp.x*5.5+vn(vW.xz*.7)*5.;float rip=cos(w0)*.7+cos(w0*2.7+vn(vW.xz*2.)*4.)*.3;diffuseColor.rgb*=1.+rip*.09*(1.-smoothstep(20.,75.,farK));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.27,.17),smoothstep(.56,.7,vn(vW.xz*.021+11.))*.3);float peb=smoothstep(.83,.9,vn(vW.xz*7.3))*smoothstep(.45,.65,vn(vW.xz*.31+4.))*smoothstep(26.,8.,farK);diffuseColor.rgb*=1.-peb*.45;vec3 vd=normalize(cameraPosition-vW);float gl=step(.9965,h2(floor(vW.xz*46.)+floor(vd.xz*9.)))*smoothstep(16.,4.,length(cameraPosition-vW));diffuseColor.rgb+=vec3(1.6,1.2,.8)*gl;
      float st=fbm(vec2(wp.x*.1-uT*1.5,wp.y*.9+vn(wp*.12)*3.));float sheet=smoothstep(.5,.78,st)*(.25+uG*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.78,.54),sheet*.6);`)
    .replace('#include <normal_fragment_maps>', `{float fade=1.-smoothstep(18.,85.,farK);float rp=(sin(w0)*.24+sin(w0*2.7+vn(vW.xz*2.)*4.)*.08)*fade*(1.-sheet*.6);float gz=(vn(vW.xz*31.)-.5)*.16*fade;normal=normalize(normal+(viewMatrix*vec4(wd.x*rp+gz,0.,wd.y*rp-gz,0.)).xyz);}`); };
  return gm;
}
export function plains() {
  setSky({ dir: [-.45, .3, -.85], top: 0x3f7383, mid: 0xc99478, low: 0xf3bf90, sun: 0xffd6a0, sunPow: .8, cloud: 0x9a6a62, amount: .4, dust: .75, rays: 1, rayPow: .5, cool: [-.035, .014, .07], tint: [.96, 1, 1.1], moons: true, wind: [.9, .5], windSpeed: 15, light: 0xffca92, lightPow: 5.6, hemi: [0xb4c2be, 0x9a6238, 1.25], fog: 0xd2a286, fogD: .0042, exp: .92, bloom: .38, env: .6 });
  const root = new THREE.Group(), boxes = [], K = new Kit();
  const g = terrain(520, 620, touch ? 4 : 3, 100, 190, plainH);
  const gm = sandMaterial();
  const floor = new THREE.Mesh(g, gm); floor.receiveShadow = true; root.add(floor, grass(quality.grass), stones(plainH, 120, touch ? 110 : 260, (x, z) => Math.abs(x) > 14 && z > -150));
  // broken highway pillars and wrecks to hide behind
  const solid = (x, z, w, h, d, c, r) => { const y = plainH(x, z) - 1; K.box(w, h + 1, d, c, { panel: .5, ro: .85, m: .1, p: [x, y + (h + 1) / 2, z], bev: .15 }); boxes.push(box(x, y + h + 1, z, w, h + 1, d)); };
  for (let i = 0; i < 9; i++) { const z = 90 - i * 24, s = i % 2 ? 1 : -1; solid(26 * s, z, 3, [9, 5, 13, 3, 8, 11, 4, 9, 6][i], 3, 0x8f8878); if (i % 3 !== 1) solid(26 * s, z + 4.5, 7, 1.5, 3, 0x7f7a6d); solid(-14 * s, z - 9, 5, 1.7, 2.2, 0x5b4038); solid(40 * s, z + 8, 4, 2.6, 6, 0x6e6a60); }
  // the city gate the mech is walking to
  const gz = -168, gy = plainH(0, gz); K.box(16, 40, 14, 0x4a4f59, { panel: .22, ro: .6, m: .4, p: [-32, gy + 14, gz], bev: 1 }).box(16, 40, 14, 0x4a4f59, { panel: .22, ro: .6, m: .4, p: [32, gy + 14, gz], bev: 1 }).box(80, 9, 11, 0xa79f8e, { panel: .25, p: [0, gy + 36, gz], bev: 1 }).box(180, 24, 8, 0x3d424b, { panel: .2, ro: .7, p: [-128, gy + 7, gz], bev: 1 }).box(180, 24, 8, 0x3d424b, { panel: .2, ro: .7, p: [128, gy + 7, gz], bev: 1 }).box(46, .5, .5, 0x7dffe0, { glow: 3, m: 0, p: [0, gy + 31.4, gz + 5] });
  for (let i = 0; i < 16; i++) { const h = rnd(50, 120); K.box(rnd(12, 24), h, rnd(12, 24), 0x474650, { panel: .16, ro: .6, p: [rnd(-150, 150), gy + h / 2 - 5, gz - rnd(30, 120)], bev: .5 }); }
  root.add(K.mesh());
  const gate = new THREE.Mesh(new THREE.PlaneGeometry(48, 34), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: U.time }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: NOISE + 'varying vec2 vU;uniform float uT;void main(){vec2 g=vU*vec2(24.,17.);vec2 f=abs(fract(g)-.5);float e=smoothstep(.42,.5,max(f.x,f.y));float n=vn(vU*6.+uT*.6);gl_FragColor=vec4(vec3(.35,1.,.88)*(e*.35+n*.16),1.);}' })); gate.position.set(0, gy + 14, gz); root.add(gate);
  // wind turbines
  const tur = [];[[-75, 40], [78, -20], [-85, -60], [90, 80], [-110, 110], [120, -90]].forEach(([x, z]) => { const y = plainH(x, z), h = 44; root.add(new Kit().cyl(.7, 1.6, h, 0xd8d0c0, { ro: .6, m: .1, p: [x, y + h / 2, z] }).box(2, 2, 6, 0xb8b0a0, { p: [x, y + h, z] }).ball(.3, 0xff3a20, { glow: 5, m: 0, p: [x, y + h + 1.3, z] }).mesh()); const b = new Kit(); for (let i = 0; i < 3; i++) b.box(1.2, 20, .25, 0xe2dccf, { ro: .5, m: .1, p: [Math.sin(i * 2.094) * 10, Math.cos(i * 2.094) * 10, 0], r: [0, 0, -i * 2.094], bev: .1 }); const m = b.ball(1.1, 0x9c3424).mesh(); m.position.set(x, y + h, z + 3.6); m.rotation.z = rnd(6); root.add(m); tur.push(m); });
  [[-20, 62, .3], [21, 20, -.4], [-24, -34, .5], [18, -70, 0]].forEach(([x, z, r]) => { const y = plainH(x, z), b = banner(2.2, 8, '#a3301f', 'HEADWIND'); b.position.set(x, y + 11, z); b.rotation.y = r; root.add(b, new Kit().cyl(.09, .14, 12, DARK, { p: [x - 1.15, y + 6, z] }).box(2.6, .1, .1, DARK, { p: [x, y + 11.05, z] }).mesh()); });
  const ups = [[-10, 70], [12, 38], [-34, 14], [16, -16], [-14, -52], [32, -84], [0, -110]].map(([x, z]) => updraft(x, plainH(x, z) - .5, z)); ups.forEach(u => root.add(u.mesh));
  root.add(windRibbons(touch ? 34 : 64, { color: 0xffe2b8, alpha: .5, box: [84, 13, 84], y: .4, width: .055 }), windRibbons(touch ? 30 : 60, { color: 0xffcf95, alpha: .2, box: [70, 2, 70], y: -.6, width: .22, loop: 0 }), drift(touch ? 320 : 800, { color: 0xffd09a, size: .06, box: [50, 12, 50], fall: .3, alpha: .7 }));
  return { root, boxes, ups, height: plainH, kill: -60, start: v3(6, plainH(6, 44), 44), yaw: PI, bounds: { x: 105, z0: -155, z1: 150 }, gate, gateZ: gz, view: { c: v3(0, 5, 60), r: 20, h: 3.4, a: 2.6 }, update(dt) { tur.forEach((t, i) => t.rotation.z -= dt * (.5 + wind.gust * .7) * (1 + i * .06)); } };
}

// Layered canyon rock: terraces, cracks and weather streaks. Used for mesas, cliffs and loose stones.
export function canyon() {
  const rg = new THREE.CylinderGeometry(.74, 1, 1, touch ? 20 : 26, touch ? 12 : 15), rp = rg.attributes.position, q = [.93, .78, .97, .7, .9, .82, 1.02, .76, .95, .86];
  for (let i = 0; i < rp.count; i++) { const y = rp.getY(i), x = rp.getX(i), z = rp.getZ(i), a = Math.atan2(z, x), t = (y + .5) * 9.99, j = Math.floor(t), f = t - j, st = q[j % 10] + (q[(j + 1) % 10] - q[j % 10]) * Math.min(1, Math.max(0, (f - .72) / .28)); if (Math.hypot(x, z) < .01) continue; const k = st * (1 + .13 * Math.sin(a * 3 + 1) + .1 * Math.sin(a * 5 + j * .4) + .07 * Math.sin(a * 11 + y * 4) + .035 * Math.sin(a * 23 + j)); rp.setX(i, x * k); rp.setZ(i, z * k); } rg.computeVertexNormals();
  const rm = ground(0xffffff); rm.onBeforeCompile = s => { groundFx(s);
    s.vertexShader = 'varying vec3 vW,vL;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(instanceMatrix*vec4(position,1.)).xyz;vL=vW;vL.xz=position.xz*length(instanceMatrix[0].xyz);vW.y=vL.y;');
    s.fragmentShader = 'varying vec3 vW,vL;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', `float ang=atan(vL.z,vL.x);float ly=vL.y+vn(vL.xz*.12)*3.;float b=vn(vec2(ly*.5,1.))*.6+vn(vec2(ly*2.1,4.))*.4;float st=vn(vec2(ang*26.,vL.y*.05));float g=fbm(vec2(vL.x+vL.z,vL.y)*.9);
      diffuseColor.rgb=mix(vec3(.36,.15,.085),vec3(.84,.5,.29),b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.66,.44),smoothstep(.62,.7,vn(vec2(ly*.9,9.)))*.55);diffuseColor.rgb*=(.66+.42*st)*(.72+.55*g);float bH=(b*.5+st*.45+g*.8)*.55;`)
      .replace('#include <normal_fragment_maps>', '{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 gd=sign(dt)*(clamp(dFdx(bH),-.6,.6)*r1+clamp(dFdy(bH),-.6,.6)*r2);normal=normalize(abs(dt)*normal-gd*smoothstep(420.,40.,length(vViewPosition)));}'); }; return { rg, rm };
}
export function stones(height, area, n, keep = () => true) { // loose rocks half sunk in the sand
  const { rm } = canyon(), g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, h = (x, y, z) => Math.sin(x * 2.3 + 1) * Math.sin(y * 2.9) * Math.sin(z * 2.1 + 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = .86 + .26 * h(x, y, z) + .1 * h(x * 3, y * 3, z * 3); p.setXYZ(i, Math.round(x * k * 5) / 5 * .35 + x * k * .65, y * k * .8, Math.round(z * k * 5) / 5 * .35 + z * k * .65); } g.computeVertexNormals();
  const m = new THREE.InstancedMesh(g, rm, n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); let c = 0; for (let t = 0; t < n * 6 && c < n;) { const cx = rnd(-area, area), cz = rnd(-area, area), k = 3 + Math.floor(rnd(6)); for (let i = 0; i < k && c < n; i++, t++) { const x = cx + rnd(-9, 9), z = cz + rnd(-9, 9); if (!keep(x, z)) continue; const s = (i ? rnd(.12, .6) : rnd(.7, 2.1)); m.setMatrixAt(c++, M.compose(v3(x, height(x, z) + s * .15, z), q.setFromEuler(e.set(rnd(3), rnd(6), rnd(3))), v3(s, s * rnd(.6, 1), s * rnd(.8, 1.3)))); } } m.count = c; m.castShadow = !touch; m.receiveShadow = true; m.frustumCulled = false; return m;
}

// ---------- 3: train through the canyon at dawn ----------
export function train() {
  setSky({ dir: [.75, .3, -.6], top: 0x3b6a8f, mid: 0xe0b08a, low: 0xffd9a8, sun: 0xffd0a0, sunPow: .9, cloud: 0xa88078, amount: .5, wind: [.12, 1], windSpeed: 30, light: 0xffd9b0, lightPow: 4, hemi: [0xb0cbe8, 0x9a6a45, 1], fog: 0xe8b98f, fogD: .0052, dust: .6, rays: 1, rayPow: .5, cool: [-.012, .01, .04], tint: [.98, 1, 1.05], exp: .88, bloom: .36, env: .8 });
  const root = new THREE.Group(), boxes = [];
  for (let i = 0; i < 5; i++) { const c = makeCar(i === 0), z = (i - 2) * 28; c.position.z = z; root.add(c); boxes.push(box(0, 0, z, 7.6, 6, 26)); if (i < 4) { root.add(new Kit().box(3, .3, 3.4, 0x596170, { panel: 1, p: [0, -.5, z + 14] }).mesh()); boxes.push(box(0, -.35, z + 14, 3, .3, 3.4)); } }
  const K = new Kit(); [[-2, 34, 2.4, 1.3, 2], [2, 24, 2.2, 2.4, 3], [-2.2, 6, 2, 1.2, 3], [2, -6, 2.6, 1.3, 2], [-1.8, -24, 2.4, 2.4, 2.6], [2.1, -34, 2, 1.3, 3], [0, 52, 3, 1.3, 2], [-2, -52, 2.4, 1.3, 2]].forEach(([x, z, w, h, d], i) => { K.box(w, h, d, i % 2 ? 0x8d5a3a : 0x55606c, { panel: 1.2, ro: .5, p: [x, h / 2, z], bev: .1 }).box(w * .7, .04, .12, 0x7dffe0, { glow: 2, m: 0, p: [x, h + .01, z], bev: 0 }); boxes.push(box(x, h, z, w, h, d)); });
  root.add(K.mesh());
  for (const z of [12, -16, 44]) { const b = banner(1.4, 4, '#a3301f', 'HEADWIND'); b.position.set(3.4, 5, z); b.rotation.y = 0; root.add(b, new Kit().cyl(.06, .08, 5.2, DARK, { p: [2.7, 2.6, z] }).mesh()); }
  // desert floor and mesas slide past
  const gm = ground(0xc08050); gm.onBeforeCompile = s => { groundFx(s); s.uniforms.uS = U.scroll; s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;'); s.fragmentShader = 'varying vec3 vW;uniform float uS;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', 'vec2 q=vW.xz-vec2(0.,uS);float n=fbm(q*.035),k=vn(vec2(q.x*.9,q.y*.12)),rk=vn(q*.8);float sl=step(abs(vW.x),4.6)*step(.45,fract(q.y*.55));float rl=smoothstep(.3,.18,abs(abs(vW.x)-2.6));diffuseColor.rgb=mix(vec3(.55,.25,.12),vec3(.85,.5,.27),n)*(.75+.25*k+.2*rk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.06,.06),sl);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.4,.38,.36),rl);'); };
  const g = new THREE.PlaneGeometry(900, 900); g.rotateX(-PI / 2); const floor = new THREE.Mesh(g, gm); floor.position.y = -7; floor.receiveShadow = true; root.add(floor);
  const { rg, rm } = canyon();
  const N = 58, rocks = new THREE.InstancedMesh(rg, rm, N), R = Array.from({ length: N }, (_, i) => { const s = i % 2 ? 1 : -1, near = i < 14; return { x: s * (near ? rnd(26, 44) : rnd(60, 260)), z: rnd(-420, 420), w: near ? rnd(5, 9) : rnd(18, 48), h: near ? rnd(8, 26) : rnd(30, 90), r: rnd(6) }; }); rocks.frustumCulled = false; rocks.receiveShadow = true; root.add(rocks);
  const PN = 14, poles = new THREE.InstancedMesh(new Kit().cyl(.18, .26, 13, 0x4a4038, { p: [0, 0, 0] }).box(3.4, .18, .18, 0x4a4038, { p: [0, 5.6, 0] }).ball(.16, 0xffc070, { glow: 5, m: 0, p: [1.6, 5.9, 0] }).mesh().geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), PN); poles.frustumCulled = false; root.add(poles);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = v3(0, 1, 0); let sc = 0;
  root.add(windRibbons(touch ? 40 : 76, { color: 0xfff0dc, alpha: .42, box: [46, 13, 70], y: -.4, loop: .45, width: .04 }), drift(touch ? 240 : 520, { color: 0xffdcb0, size: .07, box: [44, 14, 44], fall: .2, alpha: .6 }));
  return { root, boxes, ups: [], height: () => -Infinity, kill: -5.5, start: v3(0, 0, 16), yaw: 0, view: { c: v3(0, 3, 0), r: 21, h: 5, a: 1 }, headwind: true, update(dt) {
    sc += dt * 46; U.scroll.value = sc % 40000;
    R.forEach((o, i) => { let z = ((o.z + sc + 420) % 840) - 420; M.compose(v3(o.x, -7 + o.h / 2 - .5, z), q.setFromAxisAngle(Y, o.r), v3(o.w, o.h, o.w)); rocks.setMatrixAt(i, M); }); rocks.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < PN; i++) { const z = ((i * 40 + sc) % 560) - 280; M.makeRotationY(i % 2 ? PI : 0).setPosition(i % 2 ? 9 : -9, -.5, z); poles.setMatrixAt(i, M); } poles.instanceMatrix.needsUpdate = true; } };
}

// ---------- 4: storm above the clouds ----------
export function storm(o = {}) {
  setSky({ dir: [-.5, .3, -.75], top: 0x11233c, mid: 0x3f6378, low: 0xd0a883, sun: 0xffe0b0, sunPow: .8, cloud: 0x1e2733, amount: .72, wind: [.3, 1], windSpeed: 34, light: 0xffe2bd, lightPow: 3.4, hemi: [0x8fb0cc, 0x9a8f86, 1.1], fog: 0x8f9296, fogD: .0028, rays: 1, rayPow: .6, cool: [-.02, .01, .05], exp: 1.02, bloom: .5, env: .9, ...o.sky });
  const root = new THREE.Group();
  const cm = new THREE.ShaderMaterial({ fog: false, uniforms: { uT: U.time, uS: U.scroll, uC: U.focus, uB: skyU.uBolt }, vertexShader: NOISE + 'uniform float uS,uT;uniform vec3 uC;varying float vH,vD;varying vec2 vQ;float hh(vec2 q){return fbm(q*.011)*46.+fbm(q*.04+uT*.03)*13.;}void main(){vec3 p=position;p.xz+=uC.xz;vec2 q=p.xz-vec2(0.,uS);vQ=q;float h=hh(q);p.y=h-94.;vH=h/50.;vD=distance(p,cameraPosition);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: NOISE + 'uniform float uT,uB;varying float vH,vD;varying vec2 vQ;void main(){float n=fbm(vQ*.05+uT*.05),m=fbm(vQ*.14-uT*.08);float k=smoothstep(.35,1.05,vH+(n-.5)*.7+(m-.5)*.25);vec3 c=mix(vec3(.05,.075,.11),vec3(.66,.57,.48),k);float s=smoothstep(.55,.9,fbm(vQ*.011+vec2(.35,.5)))-0.;c+=vec3(.5,.36,.2)*k*k*s*.8;c+=uB*vec3(.6,.7,1.)*n*.7;c=mix(c,vec3(.29,.29,.3),1.-exp(-vD*vD*.0000055));gl_FragColor=vec4(c,1.);}' });
  const g = new THREE.PlaneGeometry(1500, 1500, touch ? 90 : 150, touch ? 90 : 150); g.rotateX(-PI / 2); if (o.wide) g.scale(o.wide, 1, o.wide); const sea = new THREE.Mesh(g, cm); sea.frustumCulled = false; root.add(sea);
  root.add(windRibbons(touch ? 44 : 84, { color: 0xe4f0ff, alpha: .5, box: [150, 60, 150], y: -26, width: .13, loop: 1.6 }), drift(touch ? 220 : 460, { color: 0xdfe9f2, size: .16, box: [90, 60, 90], fall: 1, alpha: .5 }));
  let sc = 0, bolt = 3;
  return { root, boxes: [], ups: [], height: () => -Infinity, kill: -400, start: v3(0, 26, 130), yaw: 0, fly: true, view: { c: v3(0, 8, 0), r: 105, h: 18, a: .7 }, update(dt) { sc += dt * 52; U.scroll.value = sc % 40000; bolt -= dt; skyU.uBolt.value *= Math.exp(-dt * 7); if (bolt < 0) { bolt = rnd(2, 7); skyU.uBolt.value = 1.4; audio.hiss(500, 40, 2, .35); } } };
}
