// Engine: renderer, shared wind, sky, model kit, particles, tracers, sound.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const V3 = THREE.Vector3;
export const v3 = (x = 0, y = 0, z = 0) => new V3(x, y, z);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

export const touch = matchMedia('(pointer:coarse)').matches || location.hash === '#phone';

// ---------- shared uniforms: everything that moves in the wind reads these ----------
export const U = {
  time: { value: 0 }, wind: { value: v3(1, 0, 0) }, gust: { value: .5 },
  player: { value: v3() }, focus: { value: v3() }, scroll: { value: 0 }, wet: { value: 0 }, dust: { value: 0 }
};
export const wind = {
  base: v3(1, 0, 0), speed: 8, gust: .5,
  update(dt) {
    const t = U.time.value;
    const g = .5 + .3 * Math.sin(t * .43) + .22 * Math.sin(t * 1.13 + 2) + .12 * Math.sin(t * 2.7 + 1);
    this.gust = clamp(g, 0, 1.15);
    U.gust.value = this.gust;
    U.wind.value.copy(this.base).multiplyScalar(this.speed * (.55 + .7 * this.gust));
  }
};

// ---------- renderer ----------
{ const C = THREE.ShaderChunk, k = 'shadowmap_pars_fragment', a = C[k].indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'), b = C[k].indexOf('#elif defined( SHADOWMAP_TYPE_VSM )');
  const cmp = (x, y) => `texture2DCompare(shadowMap,uv+vec2(${x}.,${y}.)*ts,shadowCoord.z)`;
  if (a < 0 || b < 0) console.warn('shadow filter not applied'); else C[k] = C[k].slice(0, a) + '#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\nvec2 ts=vec2(1.)/shadowMapSize;vec2 uv=shadowCoord.xy;vec2 f=fract(uv*shadowMapSize+.5);uv-=f*ts;'
    + `shadow=mix(mix(${cmp(0, 0)},${cmp(1, 0)},f.x),mix(${cmp(0, 1)},${cmp(1, 1)},f.x),f.y);` + '\n' + C[k].slice(b); }
export const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('view'), antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
export const camera = new THREE.PerspectiveCamera(68, 1, .15, 1600);
export const scene = new THREE.Scene();

// The whole picture: the scene once, small helper pictures (corner shadows, sun rays, reflections, glow), then ONE full-size step
// that smooths edges, adds everything and sets the colours. Every extra full-size step costs a phone dearly.
const lean = (() => { try { if (!renderer.extensions.has('EXT_color_buffer_float')) return false; const g = renderer.getContext(), t = g.createTexture(), f = g.createFramebuffer(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.R11F_G11F_B10F, 4, 4, 0, g.RGB, g.HALF_FLOAT, null); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); const ok = g.checkFramebufferStatus(g.FRAMEBUFFER) === g.FRAMEBUFFER_COMPLETE; g.bindFramebuffer(g.FRAMEBUFFER, null); g.bindTexture(g.TEXTURE_2D, null); g.deleteFramebuffer(f); g.deleteTexture(t); renderer.resetState(); return ok; } catch (e) { return false; } })(); // 4 bytes a pixel instead of 8
const hdr = (o = {}) => { const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, format: lean ? THREE.RGBFormat : THREE.RGBAFormat, depthBuffer: false, ...o }); if (lean) t.texture.internalFormat = 'R11F_G11F_B10F'; return t; };
const REFLECT = `varying vec2 vUv;uniform sampler2D tD,tC;uniform mat4 uI,uPj,uV;uniform vec2 uR;uniform float uWet,uT;
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      vec3 pos(vec2 u){vec4 c=uI*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return c.xyz/c.w;}
      void main(){gl_FragColor=vec4(0.);if(texture2D(tD,vUv).x>.99999)return;vec3 p=pos(vUv);if(-p.z>90.)return;vec2 e=1./uR;vec3 a1=pos(vUv+vec2(e.x,0.))-p,a2=p-pos(vUv-vec2(e.x,0.)),b1=pos(vUv+vec2(0.,e.y))-p,b2=p-pos(vUv-vec2(0.,e.y));
       vec3 n=normalize(cross(abs(a1.z)<abs(a2.z)?a1:a2,abs(b1.z)<abs(b2.z)?b1:b2));vec3 N=mat3(uV)*n;if(N.y<.93)return;vec3 w=(uV*vec4(p,1.)).xyz;
       float pud=smoothstep(.42,.6,vn(w.xz*.23+3.)*.7+vn(w.xz*.9)*.3);float near=smoothstep(30.,4.,-p.z);vec2 rp=(vec2(vn(w.xz*5.+uT*1.7),vn(w.xz*5.+9.-uT*1.4))-.5)*(.012+.05*(1.-pud))*near;
       vec3 up=normalize((transpose(mat3(uV))*vec3(rp.x,1.,rp.y)));vec3 v=normalize(p),r=reflect(v,up);if(r.z>.6)return;float jit=h2(gl_FragCoord.xy*.37),t=.06,st=.12,hit=0.;vec2 q=vUv;
       for(int i=0;i<30;i++){t+=st*(i==0?.4+jit:1.);st*=1.17;vec3 k=p+r*t;vec4 c=uPj*vec4(k,1.);if(c.w<=0.)break;q=c.xy/c.w*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)break;float z=pos(q).z,df=z-k.z;if(df>0.&&df<st*1.5+.25){float lo=t-st,hi=t;for(int j=0;j<5;j++){float m=(lo+hi)*.5;vec3 k2=p+r*m;vec4 c2=uPj*vec4(k2,1.);q=c2.xy/c2.w*.5+.5;if(pos(q).z>k2.z)hi=m;else lo=m;}hit=1.;break;}}
       if(hit<.5||texture2D(tD,q).x>.99999)return;vec2 b=smoothstep(vec2(0.),vec2(.1),q)*smoothstep(vec2(0.),vec2(.1),1.-q);float F=mix(.3,1.,pow(1.-max(dot(-v,up),0.),3.))*b.x*b.y*uWet*(.22+.78*pud)*smoothstep(90.,40.,-p.z);
       gl_FragColor=vec4(min(texture2D(tC,q).rgb,vec3(5.))*F,F*.85);}`;
const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', val = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { value: v }]));
const step2D = (uniforms, fragmentShader, defines = {}) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines, uniforms, vertexShader: VS, fragmentShader });
const m1 = step2D({ ...val({ tD: null, uI: new THREE.Matrix4(), uP: new THREE.Vector2(1, 1), uS: v3(), uAO: 1, uN: 8, uR: new THREE.Vector2(1, 1), uSv: v3(0, 1, 0) }) }, `varying vec2 vUv;uniform sampler2D tD;uniform mat4 uI;uniform vec2 uP,uR;uniform vec3 uS,uSv;uniform float uAO;uniform int uN;
      vec3 pos(vec2 u){vec4 c=uI*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return c.xyz/c.w;}
      void main(){vec2 px=floor(gl_FragCoord.xy);float ig=(mod(px.x,4.)+4.*mod(px.y,4.)+.5)/16.;ig=fract(ig*7.+.37);float ao=1.,sh=0.;float d0=texture2D(tD,vUv).x;
       if(uAO>.5&&d0<.99999){vec3 p=pos(vUv);vec2 e=1./uR;vec3 dx1=pos(vUv+vec2(e.x,0.))-p,dx2=p-pos(vUv-vec2(e.x,0.)),dy1=pos(vUv+vec2(0.,e.y))-p,dy2=p-pos(vUv-vec2(0.,e.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
        float R=clamp(-p.z*.045,.55,2.6);float o=0.;for(int i=0;i<12;i++){if(i>=uN)break;float f=(float(i)+.5+ig*.6)/float(uN);float a=float(i)*2.3999+ig*6.2832;vec2 q=vUv+vec2(cos(a),sin(a))*f*R*uP*.5/max(-p.z,.3);vec3 v=pos(q)-p;float l=length(v);o+=max(dot(n,v)/(l+.001)-.2,0.)*1.12*smoothstep(R*1.6,0.,l);}
        ao=1.-clamp(o/float(uN)*2.7,0.,.85)*smoothstep(170.,60.,-p.z);}
       if(uS.z>0.){vec2 st=(uS.xy-vUv);float L=length(st*vec2(uR.x/uR.y,1.));st*=min(1.,.75/max(L,.001))/10.;vec2 q=vUv+st*ig;for(int i=0;i<10;i++){sh+=(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.?step(.99999,texture2D(tD,q).x):.55)*(1.-float(i)/12.);q+=st;}sh=sh/6.25*uS.z*pow(max(1.-L*.62,0.),2.);}
       float hz=0.;if(d0<.99999){vec3 p=pos(vUv);float l=length(p);hz=pow(max(dot(p/l,uSv),0.),7.)*(1.-exp(-max(l-25.,0.)*.007));}gl_FragColor=vec4(ao,sh,hz,1.);}`);
const m3 = step2D({ ...val({ tD: null, tC: null, uI: new THREE.Matrix4(), uPj: new THREE.Matrix4(), uV: new THREE.Matrix4(), uR: new THREE.Vector2(1, 1) }), uWet: U.wet, uT: U.time }, REFLECT);
const OK = 'vec3 ok(vec3 c){return (c.r+c.g+c.b<1e4)?min(c,vec3(40.)):vec3(0.);}';
const b0 = step2D(val({ t: null, e: new THREE.Vector2() }), `varying vec2 vUv;uniform sampler2D t;uniform vec2 e;${OK}vec3 g(vec2 o){vec3 c=ok(texture2D(t,vUv+o*e).rgb);return c*smoothstep(.9,1.15,dot(c,vec3(.3,.59,.11)));}void main(){gl_FragColor=vec4((g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25,1.);}`);
const b1 = step2D(val({ t: null, e: new THREE.Vector2() }), 'varying vec2 vUv;uniform sampler2D t;uniform vec2 e;void main(){vec3 c=texture2D(t,vUv).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.);c+=texture2D(t,vUv+o*e*1.5).rgb;}gl_FragColor=vec4(c*.125,1.);}');
const b2 = step2D(val({ a: null, b: null, e: new THREE.Vector2(), w: 1, more: 1 }), 'varying vec2 vUv;uniform sampler2D a,b;uniform vec2 e;uniform float w,more;void main(){vec3 c=texture2D(a,vUv).rgb*w;if(more>.5){c+=(texture2D(b,vUv+e*vec2(.75,.35)).rgb+texture2D(b,vUv+e*vec2(-.35,.75)).rgb+texture2D(b,vUv+e*vec2(-.75,-.35)).rgb+texture2D(b,vUv+e*vec2(.35,-.75)).rgb)*.25;}gl_FragColor=vec4(c,1.);}');
const last = step2D({ ...val({ t: null, h: null, rf: null, g: null, tD: null, uI: new THREE.Matrix4(), uR: new THREE.Vector2(), uC: new THREE.Color(), uRf: 0, uDof: 0, uFo: 5, uGlow: .5, uExp: 1, uHurt: 0, uFocus: 0, uWarp: 0, uTint: v3(1, 1, 1), uCool: v3(), uSharp: .22, uPx: new THREE.Vector2(.001, .001), uLow: 0 }), uT: U.time }, `varying vec2 vUv;uniform sampler2D t,h,rf,g,tD;uniform mat4 uI;uniform vec2 uR,uPx;uniform vec3 uC,uTint,uCool;uniform float uRf,uDof,uFo,uGlow,uExp,uHurt,uFocus,uWarp,uSharp,uT,uLow;
  float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
  bool bad(vec3 c){return !(c.r+c.g+c.b<400.);}
  vec4 tm(vec2 p){vec3 c=texture2D(t,p).rgb;if(bad(c))return vec4(0.);c=min(c,vec3(30.));float l=lum(c);return vec4(c/(1.+l),l/(1.+l));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float dst(vec2 u){vec4 c=uI*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return -c.z/c.w;}float coc(float d){return clamp(abs(1.-uFo/max(d,.1))*1.35-.12,0.,1.)*uDof*clamp(9./uFo,0.,1.);}
  void main(){vec2 d0=vUv-.5;float r=dot(d0,d0);vec3 raw=texture2D(t,vUv).rgb;
   vec4 a=tm(vUv+vec2(-uPx.x,-uPx.y)),b=tm(vUv+vec2(uPx.x,-uPx.y)),c1=tm(vUv+vec2(-uPx.x,uPx.y)),d=tm(vUv+uPx),m=bad(raw)?(a+b+c1+d)*.25:tm(vUv);
   float lo=min(m.a,min(min(a.a,b.a),min(c1.a,d.a))),hi=max(m.a,max(max(a.a,b.a),max(c1.a,d.a)));vec4 nb=(a+b+c1+d)*.25;vec3 q=m.rgb;
   if(hi-lo>max(.035,hi*.13)){vec2 v=vec2(-((a.a+b.a)-(c1.a+d.a)),(a.a+c1.a)-(b.a+d.a));float k=max((a.a+b.a+c1.a+d.a)*.03,.008);v=clamp(v/(min(abs(v.x),abs(v.y))+k),-7.,7.)*uPx;
    vec4 s1=.5*(tm(vUv+v*(1./3.-.5))+tm(vUv+v*(2./3.-.5)));vec4 s2=s1*.5+.25*(tm(vUv-v*.5)+tm(vUv+v*.5));q=(s2.a<lo||s2.a>hi)?s1.rgb:s2.rgb;}
   else q=max(q+clamp((q-nb.rgb)*uSharp*3.,-.06,.06),0.);
   vec3 c=q/max(1.-lum(q),.03);
   if(uWarp+uHurt>.02){float ca=r*(uWarp*.03+uHurt*.02)*2.;c.r=min(texture2D(t,vUv-d0*ca).r,24.);c.b=min(texture2D(t,vUv+d0*ca).b,24.);}
   if(uDof>.01){float z=dst(vUv),k=coc(z);vec3 s=min(c,vec3(9.));float w=1.;for(int i=0;i<18;i++){float f=sqrt((float(i)+.5)/18.),n=float(i)*2.39996;vec2 u=vUv+vec2(cos(n)*uR.y/uR.x,sin(n))*f*.0135;float dq=dst(u),kq=coc(dq);float e=smoothstep(f-.25,f+.05,dq>z?min(kq,k*1.2):kq);vec3 y=texture2D(t,u).rgb;if(!bad(y)){s+=min(y,vec3(9.))*e;w+=e;}}c=s/w;}
   if(uRf>.5){vec2 e=1./uR;vec4 y=texture2D(rf,vUv)*.4+texture2D(rf,vUv+vec2(0.,e.y*1.5))*.2+texture2D(rf,vUv-vec2(0.,e.y*1.5))*.2+texture2D(rf,vUv+vec2(e.x,0.))*.1+texture2D(rf,vUv-vec2(e.x,0.))*.1;c=c*(1.-y.a)+y.rgb;}
   if(uLow<.5){vec2 e=1./uR,u0=floor(vUv*uR+.5)*e;vec3 o=(texture2D(h,u0-e).xyz+texture2D(h,u0+vec2(e.x,-e.y)).xyz+texture2D(h,u0+vec2(-e.x,e.y)).xyz+texture2D(h,u0+e).xyz)*.25;float l=max(c.r,max(c.g,c.b));vec3 s=mix(vec3(o.x*o.x*.75+o.x*.25,o.x,o.x),vec3(1.),smoothstep(1.1,2.6,l));c=mix(c*s,uC*1.25,min(o.z*.34,.34))+uC*o.y;c+=texture2D(g,vUv).rgb*uGlow;}
   c*=uExp*uTint;c=aces(c);float sl=dot(c,vec3(.3,.6,.1));c+=uCool*(1.-smoothstep(0.,.55,sl))*(.25+sl*2.);
   float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.08);c=mix(c,c*c*(3.-2.*c),.22);c=mix(c,vec3(l*.75,l*1.02,l*1.1)+c*.25,uFocus*.55);c*=1.-r*(.75+uFocus*.5);c=mix(c,vec3(.75,.06,.05)*(l+.35),clamp(uHurt*r*2.6,0.,.8));
   c=pow(max(c,0.),vec3(1./2.2));vec3 n3=fract(vec3(gl_FragCoord.xyx+fract(uT)*61.)*.1031);n3+=dot(n3,n3.yzx+33.33);c+=(fract((n3.x+n3.y)*n3.z)-.5)*.016;gl_FragColor=vec4(c,1.);}`);
export const atmos = { sun: 1, dof: 0, focus: 5, enabled: true, m2: last }, bloom = { strength: .5, enabled: true }, grade = last, _sp = v3();
const W = [.44, .52, .6, .68, .76];
class Picture {
  constructor() {
    this.main = hdr({ depthBuffer: true, depthTexture: new THREE.DepthTexture(4, 4) }); this.half = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.ref = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, type: THREE.HalfFloatType }); this.dn = W.map(() => hdr()); this.up = W.map(() => hdr()); this.q = new FullScreenQuad(m1); this.passes = [{ scene, camera }]; this.pr = 1;
  }
  get readBuffer() { return this.main; }
  setPixelRatio(p) { this.pr = p; }
  setSize(w, h) {
    const x = Math.max(8, Math.floor(w * this.pr)), y = Math.max(8, Math.floor(h * this.pr)), n = quality.level > 2 ? 4 : 0; if (this.main.samples !== n) { this.main.samples = n; this.main.dispose(); } this.main.setSize(x, y); const a = Math.ceil(x / 2), b = Math.ceil(y / 2); this.half.setSize(a, b); this.ref.setSize(a, b);
    let c = Math.ceil(x / 4), d = Math.ceil(y / 4); for (let i = 0; i < W.length; i++) { this.dn[i].setSize(c, d); this.up[i].setSize(c, d); c = Math.max(2, c >> 1); d = Math.max(2, d >> 1); } m1.uniforms.uR.value.set(a, b); m3.uniforms.uR.value.set(a, b); last.uniforms.uR.value.set(a, b); last.uniforms.uPx.value.set(1 / x, 1 / y);
  }
  draw(m, to) { this.q.material = m; renderer.setRenderTarget(to); this.q.render(renderer); }
  render() {
    const { scene: s, camera: c } = this.passes[0], r = renderer, L = last.uniforms, own = c === camera, lv = quality.level; U.flP.value.copy(fl.p).applyMatrix4(c.matrixWorldInverse); r.setRenderTarget(this.main); r.clear(); r.render(s, c); const auto = r.autoClear; r.autoClear = false;
    L.uLow.value = lv > 0 ? 0 : 1;
    if (lv > 0) {
      const u = m1.uniforms; u.tD.value = this.main.depthTexture; u.uI.value.copy(c.projectionMatrixInverse); u.uP.value.set(c.projectionMatrix.elements[0], c.projectionMatrix.elements[5]); u.uN.value = [6, 6, 7, 12][lv]; let k = 0;
      if (own && atmos.sun > 0) { _sp.copy(sunDir).transformDirection(c.matrixWorldInverse); u.uSv.value.copy(_sp); if (_sp.z < -.05) { _sp.applyMatrix4(c.projectionMatrix); u.uS.value.set(_sp.x * .5 + .5, _sp.y * .5 + .5, 0); k = clamp((1.7 - Math.max(Math.abs(_sp.x), Math.abs(_sp.y))) / .7, 0, 1) * atmos.sun; } } u.uS.value.z = k; this.draw(m1, this.half);
      b0.uniforms.t.value = this.main.texture; b0.uniforms.e.value.set(1 / this.main.width, 1 / this.main.height); this.draw(b0, this.dn[0]);
      for (let i = 1; i < W.length; i++) { b1.uniforms.t.value = this.dn[i - 1].texture; b1.uniforms.e.value.set(1 / this.dn[i - 1].width, 1 / this.dn[i - 1].height); this.draw(b1, this.dn[i]); }
      for (let i = W.length - 1; i >= 0; i--) { const v = b2.uniforms, n = this.up[i + 1]; v.a.value = this.dn[i].texture; v.b.value = n ? n.texture : this.dn[i].texture; v.more.value = n ? 1 : 0; if (n) v.e.value.set(1 / n.width, 1 / n.height); v.w.value = W[i]; this.draw(b2, this.up[i]); }
    }
    const wet = U.wet.value > 0 && lv > 1 && own; if (wet) { const w = m3.uniforms; w.tD.value = this.main.depthTexture; w.tC.value = this.main.texture; w.uI.value.copy(c.projectionMatrixInverse); w.uPj.value.copy(c.projectionMatrix); w.uV.value.copy(c.matrixWorld); this.draw(m3, this.ref); }
    L.t.value = this.main.texture; L.tD.value = this.main.depthTexture; L.h.value = this.half.texture; L.g.value = this.up[0].texture; L.rf.value = this.ref.texture; L.uRf.value = wet ? 1 : 0; L.uI.value.copy(c.projectionMatrixInverse); L.uDof.value = own && lv > 0 ? atmos.dof : 0; L.uFo.value = atmos.focus; L.uGlow.value = bloom.strength; this.draw(last, null); r.autoClear = auto;
  }
}
export const composer = new Picture();

// calm effects are the normal setting: same fight, softer light. "Full" brings the big flashes back
export const fx = { calm: true, bloom: .5, set(c) { this.calm = c; bloom.strength = this.bloom * (c ? .5 : 1); document.body.classList.toggle('calm', c); } };
export const quality = { level: touch ? 1 : 2, ratio: 1, slow: 0, get grass() { return [9000, 17000, 46000, 80000][this.level]; } };
export function resize() {
  const w = innerWidth, h = innerHeight;
  const max = [1.1, 1.8, 1.8, 2.5][quality.level], room = [.42e6, .95e6, 1.35e6, 4e6][quality.level], sm = [1024, 1024, 2048, 4096][quality.level]; if (sun.shadow.mapSize.x !== sm) { sun.shadow.mapSize.set(sm, sm); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  const pr = Math.min(devicePixelRatio || 1, max, Math.sqrt(room / (w * h))) * quality.ratio;
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false); composer.setPixelRatio(pr); composer.setSize(w, h);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
// Lowers the resolution by itself when a device can't keep up.
const ad = { t: 0, n: 0, bad: 0, good: 0, last: 0, dud: 0, skip: 1.5, off: false };
export const adaptReset = () => Object.assign(ad, { t: 0, n: 0, bad: 0, good: 0, last: 0, dud: 0, skip: 2, off: false, up: false, top: false, r0: undefined, l0: undefined });
function adaptWait(s = 1.2) { ad.skip = Math.max(ad.skip, s); ad.t = ad.n = ad.bad = 0; }
export function adapt(dt) { // once a second: too slow twice in a row makes the picture a little smaller
  if (ad.off || (ad.skip -= dt) > 0) return; ad.t += dt; ad.n++; if (ad.t < 1) return; const ms = ad.t / ad.n * 1000; ad.t = ad.n = 0;
  if (ms < 17.6) { ad.bad = 0; if (++ad.good > 9 && quality.ratio < 1 && !ad.top) { ad.up = true; ad.good = 0; quality.ratio = Math.min(1, quality.ratio * 1.1); ad.last = 0; resize(); ad.skip = .4; quality.saved?.(); } return; }
  ad.good = 0; if (ms < 21.5 || ++ad.bad < 2) return; ad.bad = 0; if (ad.up) ad.top = true;
  if (ad.last && ms > ad.last * .95 && ++ad.dud > 1) { quality.ratio = ad.r0 || 1; quality.level = ad.l0 ?? quality.level; ad.off = true; resize(); quality.saved?.(); return; } // smaller did not help, so size is not what holds it back
  ad.last ||= ms; if (ad.r0 === undefined) { ad.r0 = quality.ratio; ad.l0 = quality.level; } ad.last = ms; if (quality.ratio > .66) quality.ratio *= ms > 30 ? .8 : .88; else if (quality.level > 0) { quality.level--; quality.ratio = .8; } else { ad.off = true; return; } resize(); quality.saved?.(); ad.skip = .4;
}
// everything on screen is prepared behind the black fade, so nothing freezes when it first shows up
export async function warm() {
  const was = renderer.getRenderTarget(); renderer.setRenderTarget(composer.readBuffer); let p; try { p = renderer.compileAsync(scene, camera); } catch (e) { } renderer.setRenderTarget(was); try { await Promise.race([p, new Promise(r => setTimeout(r, 6000))]); } catch (e) { } adaptWait(1.5); if (!quality.saved || quality.tried) return; quality.tried = true; // first time: how fast is this device really?
  const gl = renderer.getContext(), px = new Uint8Array(4), T = []; try { for (let i = 0; i < 7; i++) { const t = performance.now(); composer.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); T.push(performance.now() - t); } } catch (e) { return; }
  const ms = T.slice(2).sort((a, b) => a - b)[1]; if (ms < 13) return; let k = quality.ratio * Math.sqrt(12 / ms); if (k < .62 && quality.level > 0) { quality.level--; k = Math.max(.8, k * 1.3); } quality.ratio = clamp(k, .6, 1); resize(); quality.saved();
}

// ---------- lights ----------
export const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(touch ? 1024 : 2048, touch ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 260 });
sun.shadow.bias = -.0006; sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true; sun.shadow.normalBias = .06;
export const hemi = new THREE.HemisphereLight(0xffffff, 0x222222, .5);
scene.add(sun, sun.target, hemi);
export const sunDir = v3(0, 1, 0);
let shN = 0;
export function followSun(p) {
  if (quality.level < 3 && ++shN % 2) return; sun.shadow.needsUpdate = true;
  // snapped, so shadow edges don't shimmer while running
  const s = 76 / sun.shadow.mapSize.x * 4;
  sun.target.position.set(Math.round(p.x / s) * s, Math.round(p.y / s) * s, Math.round(p.z / s) * s);
  sun.position.copy(sun.target.position).addScaledVector(sunDir, 120);
}
const fl = { p: v3(), c: new THREE.Color(), power: 0, life: 0, max: 1 }; U.flP = { value: v3() }; U.flC = { value: new THREE.Color(0) };
export function flash(p, color, power = 60, life = .12) {
  power *= fx.calm ? .28 : 1; if (fl.life > 0 && fl.power * fl.life / fl.max / Math.max(1, fl.p.distanceToSquared(camera.position)) > power / Math.max(1, p.distanceToSquared(camera.position))) return; fl.p.copy(p); fl.c.set(color); fl.power = power; fl.life = fl.max = life;
}
export const lamp = s => { s.uniforms.uFlP = U.flP; s.uniforms.uFlC = U.flC; };
export const LAMP = 'uniform vec3 uFlP,uFlC;vec3 lamp(vec3 n,vec3 v){vec3 l=uFlP+v;float d=dot(l,l);return d>1600.||uFlC.r+uFlC.g+uFlC.b<.001?vec3(0.):uFlC*(max(dot(n,l)*inversesqrt(d),0.)*.9+.1)/max(d,.4)*(1.-d/1600.);}';

// ---------- ground made of squares that grow with distance ----------
export function terrain(w, d, step, inX, inZ, h) {
  const line = (half, inner) => { const a = [0]; let x = 0, s = step; while (x < half) { x += s; if (x > inner) s *= 1.35; a.push(Math.min(x, half)); } return [...a.slice(1).map(v => -v).reverse(), ...a]; };
  const X = line(w / 2, inX), Z = line(d / 2, inZ), n = X.length, P = new Float32Array(n * Z.length * 3), N = new Float32Array(P.length), I = []; let k = 0; const e = .6;
  for (const z of Z) for (const x of X) { P[k] = x; P[k + 1] = h(x, z); P[k + 2] = z; const a = h(x - e, z) - h(x + e, z), b = h(x, z - e) - h(x, z + e), l = Math.hypot(a, 2 * e, b); N[k] = a / l; N[k + 1] = 2 * e / l; N[k + 2] = b / l; k += 3; }
  for (let j = 0; j < Z.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + n; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I); return g;
}

// ---------- shader helpers ----------
const NZ = (() => {
  const N = 256, half = THREE.DataUtils.toHalfFloat, mipmaps = []; let a = new Float32Array(N * N), n = N; let q = 1234567; for (let i = 0; i < a.length; i++) { q = Math.imul(q ^ q >>> 15, 1 | q); q = q + 0x6D2B79F5 | 0; a[i] = ((q ^ q >>> 14) >>> 0) / 4294967296; }
  const cell = (x, y, p) => { x = (x % p + p) % p; y = (y % p + p) % p; return a[(y * 37 + p) % N * N + (x * 53 + p * 3) % N]; }, vn = (x, y, p) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(cell(i, j, p), cell(i + 1, j, p), u), lerp(cell(i, j + 1, p), cell(i + 1, j + 1, p), u), v); };
  const w = new Float32Array(N * N * 2); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / 8, v = y / 8; w[(y * N + x) * 2] = a[y * N + x]; w[(y * N + x) * 2 + 1] = .5 * vn(u, v, 32) + .25 * vn(u * 2 + 5, v * 2 + 9, 64) + .125 * vn(u * 4 + 3, v * 4 + 7, 128) + .0625 * vn(u * 8, v * 8, 256); } a = w;
  for (;;) { mipmaps.push({ data: Uint16Array.from(a, half), width: n, height: n }); if (n === 1) break; const m = n >> 1, b = new Float32Array(m * m * 2); for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) for (let c = 0; c < 2; c++) b[(y * m + x) * 2 + c] = (a[(y * 2 * n + x * 2) * 2 + c] + a[(y * 2 * n + x * 2 + 1) * 2 + c] + a[((y * 2 + 1) * n + x * 2) * 2 + c] + a[((y * 2 + 1) * n + x * 2 + 1) * 2 + c]) / 4; a = b; n = m; }
  const t = new THREE.DataTexture(mipmaps[0].data, N, N, THREE.RGFormat, THREE.HalfFloatType); t.mipmaps = mipmaps; t.generateMipmaps = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return { value: t };
})();
THREE.Material.prototype.onBeforeCompile = function (s) { s.uniforms.uNz = NZ; };
export const noisy = s => { s.uniforms.uNz = NZ; };
export const NOISE = `
uniform sampler2D uNz;
float h1(float n){n=fract(n*.1031);n*=n+33.33;n*=n+n;return fract(n);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);return texture2D(uNz,(i+f*f*(3.-2.*f)+.5)/256.).r;}
float fbm(vec2 p){return texture2D(uNz,p/32.).g;}
float vn2(vec2 p){return texture2D(uNz,p/8.).g*1.07;}
`;

// ---------- sky ----------
export const AMB = { value: new THREE.Color() }, AK = 1;
// plain rough ground and rock: no mirror maths, sky light from AMB, flashes from lamp()
export const ground = color => new THREE.MeshLambertMaterial({ color });
export const groundFx = s => { noisy(s); lamp(s); s.uniforms.uAmb = AMB; s.fragmentShader = 'uniform vec3 uAmb;' + LAMP + '\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*(uAmb+lamp(normal,vViewPosition));'); };
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uT: U.time, uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uDir: { value: sunDir }, uCloud: { value: new THREE.Color() }, uAmt: { value: .5 }, uStars: { value: 0 }, uBolt: { value: 0 }, uMoon: { value: 0 }, uW: { value: new THREE.Vector2(1, 0) } },
  vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader: NOISE + `varying vec3 vD;uniform vec3 uTop,uMid,uLow,uSun,uDir,uCloud;uniform float uT,uAmt,uStars,uBolt,uMoon;uniform vec2 uW;
  vec2 crat(vec2 p){vec2 i=floor(p),f=fract(p),o=vec2(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 g=vec2(float(x),float(y)),c=g+vec2(h2(i+g),h2(i+g+7.))-f;float r=.06+.34*pow(h2(i+g+3.),3.),l=length(c)/r;o.x+=smoothstep(.25,0.,abs(l-1.))*.9-smoothstep(1.,.7,l)*.8;o.y+=smoothstep(1.,.6,l)*sign(c.x+c.y)*(1.-l);}return o;}
  vec3 moon(vec3 c,vec3 d,vec3 m,float r,vec3 k){m=normalize(m);float a=acos(clamp(dot(d,m),-1.,1.))/r;if(a>1.05)return c;vec3 x=normalize(cross(vec3(0.,1.,0.),m)),y=cross(m,x);vec2 p=vec2(dot(d,x),dot(d,y))/r;float z=sqrt(max(1.-dot(p,p),0.));float t=fbm(p*3.2+fbm(p*2.+3.)*1.6+m.xz*9.);vec2 cr=crat(p*3.4+m.xz*7.)+crat(p*8.+m.xz*3.)*.6;t=t*.95+.03+cr.x*.055;p+=cr.y*.03;float sh=clamp(dot(normalize(vec3(p,z)),normalize(vec3(.55,.35,.75))),0.,1.);vec3 q=k*(.45+.85*t)*(.3+.85*sh);return mix(c,mix(c,q,.86),smoothstep(1.,.985,a)*smoothstep(-.03,.16,d.y));}
  void main(){vec3 d=normalize(vD);float y=d.y;
  vec3 c=mix(uLow,uMid,smoothstep(-.02,.2,y));c=mix(c,uTop,smoothstep(.1,.55,y));
  float s=max(dot(d,uDir),0.);c+=uSun*(pow(s,900.)*18.+pow(s,60.)*.55+pow(s,7.)*.28);
  if(uMoon>0.){c=moon(c,d,vec3(-.62,.2,.8),.2,vec3(1.25,.95,.42));c=moon(c,d,vec3(.5,.34,.86),.29,vec3(1.3,1.,.45));c=moon(c,d,vec3(.7,.3,-.8),.13,vec3(1.2,.85,.5));}
  if(y>0.){vec2 g=d.xz/(y+.02)*24.;float st=h2(floor(g*3.));c+=uStars*smoothstep(.9965,1.,st)*(.5+.5*sin(uT*2.+st*900.))*smoothstep(.08,.4,y)*1.6;
   vec2 q=d.xz/(y+.16);vec2 f=q*1.15+uW*uT*.014;float w=fbm(f*.7+4.);float n=fbm(f+w*1.7-uW*uT*.02);
   float k=smoothstep(1.02-uAmt,1.32-uAmt*.8,n+w*.38);vec2 sq=normalize(uDir.xz+1e-4)*.16;float dn=fbm(f+sq+w*1.7-uW*uT*.02),d2=fbm(f*3.1+w*4.-uW*uT*.05);k=clamp(k-(1.-k)*k*(d2-.35)*2.4,0.,1.);float lit=clamp(.5+(n-dn)*3.4+(d2-.45)*.7,0.,1.);float core=smoothstep(.35,1.,k);
   vec3 cc=mix(uCloud*mix(1.05,.62,core),mix(uMid,uSun,.42)*.95,lit*.78)+uSun*pow(s,5.)*(.35+.9*(1.-core))+uBolt*k*vec3(.7,.8,1.)*2.;
   c=mix(c,cc,k*smoothstep(.015,.16,y)*.92);}
  gl_FragColor=vec4(c,1.);}`
});
export const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), skyMat);
sky.frustumCulled = false; sky.renderOrder = 9;
scene.add(sky);
export const skyU = skyMat.uniforms;
const pmrem = new THREE.PMREMGenerator(renderer);
let env = null;
export function setSky(o) {
  sunDir.set(...o.dir).normalize();
  skyU.uTop.value.set(o.top); skyU.uMid.value.set(o.mid); skyU.uLow.value.set(o.low);
  skyU.uSun.value.set(o.sun).multiplyScalar(o.sunPow ?? 1); skyU.uCloud.value.set(o.cloud);
  skyU.uAmt.value = o.amount; skyU.uStars.value = o.stars || 0; skyU.uBolt.value = 0; skyU.uMoon.value = o.moons ? 1 : 0;
  wind.base.set(o.wind[0], 0, o.wind[1]).normalize(); wind.speed = o.windSpeed;
  skyU.uW.value.set(-wind.base.x, -wind.base.z);
  sun.color.set(o.light); sun.intensity = o.lightPow;
  hemi.color.set(o.hemi[0]); hemi.groundColor.set(o.hemi[1]); hemi.intensity = o.hemi[2];
  scene.fog = new THREE.FogExp2(new THREE.Color(o.fog), o.fogD);
  grade.uniforms.uExp.value = o.exp || 1;
  fx.bloom = o.bloom ?? .5; fx.set(fx.calm);
  const s = new THREE.Scene(), m = new THREE.Mesh(sky.geometry, skyMat); U.dust.value = o.dust || 0; U.wet.value = o.wet || 0; atmos.sun = o.rays ?? .8; atmos.m2.uniforms.uC.value.set(o.sun).multiplyScalar((o.rayPow ?? .55) * (fx.calm ? .6 : 1)); grade.uniforms.uCool.value.set(...(o.cool || [0, 0, 0])); grade.uniforms.uTint.value.set(...(o.tint || [1, 1, 1])); for (const [cx, cy, cz, ch, cs] of o.neon || []) { const q = new THREE.Mesh(new THREE.PlaneGeometry(cs, cs * .6), new THREE.MeshBasicMaterial({ color: new THREE.Color(ch).multiplyScalar(2.4), side: THREE.DoubleSide })); q.position.set(cx, cy, cz); q.lookAt(0, 0, 0); s.add(q); } m.scale.setScalar(.1); s.add(m);
  RIM.value.set(o.rim ?? o.sun).multiplyScalar(o.rimPow ?? 1);
  env?.dispose(); env = pmrem.fromScene(s, 0, .1, 200); scene.environment = env.texture; scene.environmentIntensity = o.env ?? .8; AMB.value.set(o.top).multiplyScalar(.45).add(new THREE.Color(o.mid).multiplyScalar(.35)).add(new THREE.Color(o.low).multiplyScalar(.2)).multiplyScalar((o.env ?? .8) * AK);
}

// ---------- model kit: many parts, one mesh, one material ----------
// Every part carries its own colour, glow, metal, roughness and panel-line scale.
export const kitMats = [], RIM = { value: new THREE.Color(1, 1, 1) };
export function kitMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true });
  const u = m.userData.u = { uFlash: { value: new THREE.Color(0, 0, 0) }, uGlow: { value: 1 }, uRim: { value: 0 } }; u.uRimC = RIM;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); noisy(s); lamp(s); s.uniforms.uDust = U.dust; s.uniforms.uWet = U.wet; s.uniforms.uTm = U.time;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 fx;varying vec4 vFx;varying vec3 vOP,vON;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFx=fx;vOP=position;vON=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb=min(gl_FragColor.rgb,vec3(mix(30.,2.6,pud)));').replace('#include <common>', '#include <common>\nvarying vec4 vFx;varying vec3 vOP,vON;uniform vec3 uFlash,uRimC;uniform float uGlow,uDust,uWet,uTm,uRim;' + LAMP + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float ph=.5,bH=0.,pud=0.,edge=0.,rust=0.,calmK=1.;
      {vec3 an=abs(vON);vec2 q=an.x>an.y&&an.x>an.z?vOP.zy:(an.y>an.z?vOP.xz:vOP.xy);q*=max(vFx.w,.001);q.x*=.34;
      float on0=step(.001,vFx.w);vec2 aa=fwidth(q)*1.3+.018;{float same=max(fwidth(step(an.y,an.x)),max(fwidth(step(an.z,an.x)),fwidth(step(an.z,an.y))));calmK=1.-step(.5,same);}float big=step(vFx.w,.65)*on0;if(big>.5){q.x+=floor(h1(floor(q.y*.5)+2.)*3.)*.37;}float row=floor(q.y);q.x+=h1(row)*7.;vec2 f=fract(q);ph=h2(floor(q));
      vec2 e=smoothstep(vec2(0.),aa,f)*smoothstep(vec2(0.),aa,1.-f);float ln=mix(e.x*mix(1.,e.y,step(.4,h1(row+3.))),1.,clamp(max(aa.x,aa.y)*2.2-.2,0.,1.));
      float on=on0;float nearK=clamp(1.-max(aa.x,aa.y)*3.,0.,1.);vec2 c2=min(f,1.-f)/vec2(.34,1.);float rv=smoothstep(.05,.03,length(c2-vec2(.13)))*step(.21,vFx.y)*on*nearK;float gr=vn2(q*5.);
      diffuseColor.rgb*=mix(1.,mix(.42,1.,ln)*(.82+.24*ph)*(.8+.32*gr),on);ph=mix(.5,ph*.6+gr*.4,on);float k2=smoothstep(.11,.034,max(aa.x,aa.y));vec2 e2=smoothstep(vec2(0.),aa*2.2+.02,f)*smoothstep(vec2(0.),aa*2.2+.02,1.-f);bH=((e2.x*mix(1.,e2.y,step(.4,h1(row+3.))))*.018*k2+rv*.012*k2)*on/max(vFx.w,.3)+(gr-.5)*.0034*on*k2;
      vec2 wp=(an.x>an.y&&an.x>an.z?vOP.zy:(an.y>an.z?vOP.xz:vOP.xy));float wear=vn2(wp*3.1+7.);float cl=step(vFx.w,-.001);
      if(cl>.5){vec2 w=(an.x>an.y&&an.x>an.z?vOP.zy:(an.y>an.z?vOP.xz:vOP.xy));float wv=sin(w.x*-vFx.w*9.)*sin(w.y*-vFx.w*9.);float fd=clamp(1.-fwidth(w.x)*-vFx.w*5.,0.,1.);float fold=vn(vec2(w.x*9.+vn(w*3.)*2.,w.y*2.6));
       diffuseColor.rgb*=(.6+.55*fold)*(1.+wv*.16*fd)*(.82+.3*wear);ph=.8;bH=(fold*.03+wv*.0016*fd);}
      else if(vFx.x<.01&&vFx.y>.2){float sc=smoothstep(.62,.8,wear);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.5+.03,sc*.35);float seam=on*(1.-ln);vec2 rp=(an.x>an.y&&an.x>an.z?vOP.zy:(an.y>an.z?vOP.xz:vOP.xy));float rn=fbm(rp*2.3+vOP.x*.7);float rs=smoothstep(.62,.78,rn+seam*.16);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.17,.075,.035),vec3(.36,.16,.06),vn(rp*23.)),rs*.42);
       float ed=smoothstep(.985,.86,max(an.x,max(an.y,an.z)));edge=ed*smoothstep(.3,.62,wear);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.5+vec3(.09,.085,.075),edge*.6);rust=rs;}
      if(big>.5&&vFx.x<.01){float side=1.-smoothstep(.5,.8,an.y);vec2 w2=an.x>an.z?vOP.zy:vOP.xy;float st=vn2(vec2(w2.x*1.5,w2.y*.07));diffuseColor.rgb*=mix(1.,.82+.3*st,side);float drip=smoothstep(.55,.95,vn(vec2(w2.x*2.6,w2.y*.11+4.)))*side;diffuseColor.rgb*=1.-.2*drip;float grime=fbm(w2*.9);diffuseColor.rgb*=.8+.4*grime;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.12,.06),smoothstep(.72,.88,st)*side*step(.4,vFx.y)*.3);if(nearK>.02)bH+=vn2(w2*9.)*.0048*nearK;}
      if(uWet>0.&&vFx.x<.01&&vON.y>.8){pud=smoothstep(.42,.6,vn(vOP.xz*.23+3.)*.7+vn(vOP.xz*.9)*.3)*uWet;diffuseColor.rgb*=1.-.55*pud;float dv=length(vViewPosition),rf=smoothstep(11.,3.,dv);vec2 ci=floor(vOP.xz*1.3),cf=fract(vOP.xz*1.3)-.5;float tt=fract(uTm*1.1+h2(ci)),rl=length(cf+(vec2(h2(ci+3.),h2(ci+8.))-.5)*.4);bH=mix(bH,sin(clamp((rl-tt*.5)*46.,-6.28,6.28))*(1.-tt)*smoothstep(.5,.3,rl)*.0011*rf,pud);}
      if(vFx.x<.01)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.4,.22),uDust*(.03+.5*smoothstep(.35,1.,vON.y))*(.35+.8*wear));}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(clamp(vFx.z+(ph-.5)*.4-edge*.12+rust*.3,.08,1.),.09,pud);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vFx.y*(1.-rust*.6);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec2 dh=clamp(vec2(dFdx(bH),dFdy(bH)),-.05,.05)*calmK*smoothstep(60.,15.,length(vViewPosition));vec3 gd=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(abs(dt)*normal-gd*1.1);}')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor.rgb*vFx.x*uGlow+uFlash+diffuseColor.rgb*lamp(normal,vViewPosition);if(uRim>0.&&vFx.x<.01){float nv=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);vec3 wn=inverseTransformDirection(normal,viewMatrix);totalEmissiveRadiance+=uRimC*(diffuseColor.rgb*.8+.12)*pow(nv,3.)*(.35+.65*clamp(wn.y*.6+.5,0.,1.))*uRim;}');
  };
  m.customProgramCacheKey = () => 'kit';
  return m;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
export class Kit {
  constructor() { this.list = []; }
  add(geo, color, o = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute('uv');
    const r = o.r || [0, 0, 0], s = o.s ?? 1, S = Array.isArray(s) ? s : [s, s, s];
    g.applyMatrix4(_m.compose(v3(...(o.p || [0, 0, 0])), _q.setFromEuler(_e.set(...r)), v3(...S)));
    const n = g.attributes.position.count, c = new THREE.Color(color), C = new Float32Array(n * 3), F = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { C.set([c.r, c.g, c.b], i * 3); F.set([o.glow || 0, o.m ?? .7, o.ro ?? .42, o.panel || 0], i * 4); }
    g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('fx', new THREE.BufferAttribute(F, 4));
    this.list.push(g); return this;
  }
  box(w, h, d, color, o = {}) {
    const r = o.bev ?? Math.min(w, h, d) * .14;
    return this.add(r > 0 ? new RoundedBoxGeometry(w, h, d, 1, r) : new THREE.BoxGeometry(w, h, d), color, o);
  }
  cyl(r1, r2, h, color, o = {}) { return this.add(new THREE.CylinderGeometry(r1, r2, h, o.seg || 14), color, o); }
  ball(r, color, o = {}) { return this.add(new THREE.SphereGeometry(r, o.seg || 14, 10), color, o); }
  ring(r, t, color, o = {}) { return this.add(new THREE.TorusGeometry(r, t, 8, o.seg || 28), color, o); }
  mirror(fn) { fn(1); fn(-1); return this; }
  mesh(mat, shadow = true) {
    const m = new THREE.Mesh(mergeGeometries(this.list), mat || kitMaterial());
    this.list.forEach(g => g.dispose()); this.list = [];
    m.castShadow = shadow; m.receiveShadow = true; return m;
  }
}

// ---------- particles ----------
class Points {
  constructor(n, additive) {
    this.n = n; this.i = 0;
    this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n);
    this.v = new Float32Array(n * 3); this.d = new Float32Array(n * 6); // life,max,size0,size1,drag,grav
    this.a0 = new Float32Array(n);
    const g = this.g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('col', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('size', new THREE.BufferAttribute(this.s, 1));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { uH: { value: 800 } },
      vertexShader: 'attribute vec4 col;attribute float size;varying vec4 vC;uniform float uH;void main(){vC=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(size*uH/max(-m.z,.1),420.);if(size<=0.)gl_Position=vec4(2.,2.,2.,1.);}',
      fragmentShader: additive
        ? 'varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.2);gl_FragColor=vec4(vC.rgb*a*vC.a,1.);}'
        : NOISE + 'varying vec4 vC;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;float n=vn(gl_PointCoord*4.+vC.a*3.);float a=smoothstep(1.,.15,d+n*.35);gl_FragColor=vec4(vC.rgb*(1.15-gl_PointCoord.y*.6),a*vC.a);}'
    });
    this.add2 = additive; this.mesh = new THREE.Points(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = additive ? 6 : 5; scene.add(this.mesh);
  }
  add(x, y, z, vx, vy, vz, r, g, b, a, life, s0, s1, drag = 1, grav = 0) {
    if (this.add2 && fx.calm) { const m = Math.max(r, g, b) / 1.05; if (m > 1) { r /= m; g /= m; b /= m; } if (s0 > 1.2) s0 = 1.2 + (s0 - 1.2) * .5; if (s1 > 1.2) s1 = 1.2 + (s1 - 1.2) * .5; }
    const i = this.i = (this.i + 1) % this.n, j = i * 3, k = i * 6;
    this.p[j] = x; this.p[j + 1] = y; this.p[j + 2] = z; this.v[j] = vx; this.v[j + 1] = vy; this.v[j + 2] = vz;
    this.c[i * 4] = r; this.c[i * 4 + 1] = g; this.c[i * 4 + 2] = b; this.a0[i] = a;
    this.d[k] = this.d[k + 1] = life; this.d[k + 2] = s0; this.d[k + 3] = s1; this.d[k + 4] = drag; this.d[k + 5] = grav;
  }
  update(dt, windy) {
    const w = U.wind.value, { p, v, d, s, c } = this;
    for (let i = 0; i < this.n; i++) {
      const k = i * 6; if (d[k] <= 0) { s[i] = 0; continue; }
      const j = i * 3; d[k] -= dt; const t = 1 - Math.max(0, d[k] / d[k + 1]), q = Math.exp(-d[k + 4] * dt);
      v[j] = lerp(w.x * windy, v[j], q); v[j + 1] = v[j + 1] * q - d[k + 5] * dt; v[j + 2] = lerp(w.z * windy, v[j + 2], q);
      p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt;
      s[i] = d[k] <= 0 ? 0 : lerp(d[k + 2], d[k + 3], Math.sqrt(t)); c[i * 4 + 3] = this.a0[i] * (1 - t) * Math.min(1, t * 12 + .3);
    }
    this.mat.uniforms.uH.value = renderer.domElement.height * .9;
    for (const a of ['position', 'col', 'size']) this.g.attributes[a].needsUpdate = true;
  }
  clear() { this.d.fill(0); }
}
export const sparks = new Points(touch ? 900 : 1800, true), smoke = new Points(touch ? 260 : 600, false);
const col = new THREE.Color();
export function burst(p, color, n = 12, speed = 9, size = .28, life = .5, dir) {
  col.set(color);
  for (let i = 0; i < n; i++) {
    const a = rnd(6.283), u = rnd(-1, 1), q = Math.sqrt(1 - u * u), s = speed * rnd(.25, 1);
    sparks.add(p.x, p.y, p.z, Math.cos(a) * q * s + (dir ? dir.x * speed * .8 : 0), u * s + (dir ? dir.y * speed * .8 : 2), Math.sin(a) * q * s + (dir ? dir.z * speed * .8 : 0), col.r * 3, col.g * 3, col.b * 3, 1, life * rnd(.5, 1.2), size, 0, 2, 12);
  }
}
export function puff(p, color, n = 5, size = 1.5, life = 1.2, speed = 2, alpha = .5) {
  col.set(color);
  for (let i = 0; i < n; i++) smoke.add(p.x + rnd(-1, 1) * size * .3, p.y + rnd(0, size * .3), p.z + rnd(-1, 1) * size * .3, rnd(-speed, speed), rnd(.2, speed), rnd(-speed, speed), col.r, col.g, col.b, alpha * rnd(.6, 1), life * rnd(.7, 1.3), size * .5, size * 2.2, 1.6, -.4);
}
export function boom(p, size = 1, color = 0xff7a2a) {
  flash(p, color, 260 * size, .3);
  sparks.add(p.x, p.y, p.z, 0, 0, 0, 5, 3.4, 2, 1, .16, size * 5, size * 9, 1, 0);
  col.set(color);
  for (let i = 0; i < 12; i++) sparks.add(p.x, p.y, p.z, rnd(-6, 6) * size, rnd(-3, 7) * size, rnd(-6, 6) * size, col.r * 2.4, col.g * 1.9, col.b * 1.5, 1, rnd(.3, .65), size * 2.6, size * .6, 3, 0);
  burst(p, color, 22, 20 * Math.sqrt(size), .3 * Math.sqrt(size), .9);
  puff(p, 0x2b2730, 7, 1.9 * size, 2, 4 * size, .75);
  ring(p, color, size * 7, .45);
}

// ---------- tracers, shock rings, ground markers ----------
const add = (o = {}) => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, ...o });
const TR = 72, trGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true); trGeo.rotateX(Math.PI / 2);
const trMesh = new THREE.InstancedMesh(trGeo, add(), TR); trMesh.frustumCulled = false; scene.add(trMesh);
const trs = Array.from({ length: TR }, () => ({ life: 0, max: 1, w: 0, len: 0, pos: v3(), q: new THREE.Quaternion(), c: new THREE.Color() }));
let trI = 0; const zero = new THREE.Matrix4().makeScale(0, 0, 0), Z = v3(0, 0, 1), _d = v3(), _s = v3();
for (let i = 0; i < TR; i++) { trMesh.setMatrixAt(i, zero); trMesh.setColorAt(i, new THREE.Color(0)); }
export function tracer(a, b, color, w = .035, life = .09) {
  const t = trs[trI = (trI + 1) % TR]; _d.subVectors(b, a); t.len = _d.length(); if (t.len < .01) return;
  t.pos.copy(a).addScaledVector(_d, .5); t.q.setFromUnitVectors(Z, _d.divideScalar(t.len)); t.c.set(color); t.w = w; t.life = t.max = life;
}
const rings = Array.from({ length: 14 }, () => {
  const m = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 48), add({ side: THREE.DoubleSide })); m.visible = false; m.life = 0; scene.add(m); return m;
});
let rI = 0;
export function ring(p, color, size, life, flat = false) {
  const r = rings[rI = (rI + 1) % rings.length]; r.position.copy(p); r.material.color.set(color).multiplyScalar(2); r.size = size; r.life = r.max = life; r.flat = flat; r.visible = true;
  if (flat) { r.rotation.set(-Math.PI / 2, 0, 0); r.position.y += .15; } return r;
}
const marks = Array.from({ length: 12 }, () => {
  const g = new THREE.Group(), a = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 48), add({ color: 0xff4030, side: THREE.DoubleSide, depthTest: false })), b = new THREE.Mesh(new THREE.CircleGeometry(1, 40), add({ color: 0xff3020, opacity: .28, side: THREE.DoubleSide, depthTest: false }));
  g.add(a, b); g.rotation.x = -Math.PI / 2; g.visible = false; g.life = 0; g.fill = b; scene.add(g); return g;
});
export function marker(p, size, life) { const m = marks.find(k => k.life <= 0) || marks[0]; m.position.copy(p); m.position.y += .2; m.scale.setScalar(size); m.life = m.max = life; m.visible = true; return m; }
export function clearFx() { sparks.clear(); smoke.clear(); trs.forEach(t => t.life = 0); rings.forEach(r => { r.life = 0; r.visible = false; }); marks.forEach(m => { m.life = 0; m.visible = false; }); }

export function updateFx(dt) {
  sparks.update(dt, .25); smoke.update(dt, 1);
  for (let i = 0; i < TR; i++) {
    const t = trs[i]; if (t.life <= 0) { trMesh.setMatrixAt(i, zero); continue; }
    t.life -= dt; const k = Math.max(0, t.life / t.max); _s.set(t.w * k, t.w * k, t.len); trMesh.setMatrixAt(i, _m.compose(t.pos, t.q, _s)); trMesh.setColorAt(i, col.copy(t.c).multiplyScalar((fx.calm ? 1.6 : 4) * k));
  }
  trMesh.instanceMatrix.needsUpdate = true; trMesh.instanceColor.needsUpdate = true;
  for (const r of rings) if (r.visible) { r.life -= dt; const k = 1 - r.life / r.max; if (k >= 1) { r.visible = false; continue; } r.scale.setScalar(r.size * (1 - (1 - k) ** 3) + .01); r.material.opacity = (1 - k) * (fx.calm ? .28 : 1); if (!r.flat) r.quaternion.copy(camera.quaternion); }
  for (const m of marks) if (m.visible) { m.life -= dt; if (m.life <= 0) { m.visible = false; continue; } m.fill.scale.setScalar(1 - m.life / m.max); }
  fl.life -= dt; U.flC.value.copy(fl.c).multiplyScalar(fl.life > 0 ? fl.power * fl.life / fl.max * .318 : 0);
}

// ---------- visible wind: long curling ribbons, drawn entirely in the shader ----------
export function windRibbons(n, o = {}) {
  const seg = 40, P = [], S = [], I = [];
  for (let k = 0; k < n; k++) {
    const seed = [Math.random(), Math.random(), Math.random(), Math.random()];
    for (let i = 0; i <= seg; i++) for (const s of [-1, 1]) { P.push(i / seg, s, 0); S.push(...seed); }
    for (let i = 0; i < seg; i++) { const b = (k * (seg + 1) + i) * 2; I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(S, 4)); g.setIndex(I);
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uT: U.time, uW: U.wind, uG: U.gust, uC: U.focus, uCol: { value: new THREE.Color(o.color || 0xffffff) }, uBox: { value: v3(...(o.box || [60, 14, 60])) }, uY: { value: o.y ?? 1 }, uA: { value: o.alpha ?? .35 }, uLoop: { value: o.loop ?? 1 }, uWd: { value: o.width ?? .05 } },
    vertexShader: `attribute vec4 seed;uniform float uT,uG,uY,uLoop,uWd;uniform vec3 uW,uC,uBox;varying float vA;
    vec3 path(float u,vec3 d,vec3 r,float L){
      float a=u*L;float y=sin(u*7.+seed.x*20.)*.9+sin(u*3.1+seed.y*9.)*1.3;float x=sin(u*4.3+seed.z*12.)*2.2;
      float c=.35+seed.w*.3,R=(1.1+seed.x*1.6)*uLoop;float t=clamp((u-c)/.16+.5,0.,1.);float th=t*6.28318*step(.45,seed.y);
      a+=sin(th)*R*1.5;y+=(1.-cos(th))*R;x+=t*1.5;return d*a+r*x+vec3(0.,y,0.);}
    void main(){float sp=length(uW);vec3 d=uW/max(sp,.01),r=normalize(cross(d,vec3(0.,1.,0.)));
      float L=26.+sp*1.6;float rate=(.07+sp*.0075)*(.7+seed.z*.6);float cyc=uT*rate+seed.w*13.;float u=fract(cyc)*1.5;float id=floor(cyc);
      vec3 o=(fract(vec3(seed.x+id*.37,seed.y+id*.61,seed.z+id*.17))-.5)*uBox;
      vec3 base=o;base.xz=mod(o.xz-uC.xz+uBox.xz*.5,uBox.xz)-uBox.xz*.5+uC.xz;base.y=uC.y+uY+(seed.y)*uBox.y;
      float s=clamp(u-position.x*.42,0.,1.);
      vec3 p=path(s,d,r,L)-d*L*.5+base,q=path(s+.01,d,r,L)-d*L*.5+base;
      vec3 tn=normalize(q-p+vec3(1e-4)),v=normalize(cameraPosition-p);vec3 sd=normalize(cross(tn,v));
      float dist=length(cameraPosition-p);
      float live=step(position.x*.42,u)*step(u-position.x*.42,1.);
      vA=sin(position.x*3.14159)*live*smoothstep(2.,6.,dist)*smoothstep(75.,30.,dist)*(.35+uG*.8)*sin(s*3.14159);
      p+=sd*position.y*uWd*(1.+dist*.03);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: 'uniform vec3 uCol;uniform float uA;varying float vA;void main(){gl_FragColor=vec4(uCol*vA*uA,1.);}'
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 4; return mesh;
}
// Leaves, dust or snow carried by the same wind, wrapped around the camera.
export function drift(n, o = {}) {
  const P = new Float32Array(n * 3).map(() => Math.random()), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { uT: U.time, uW: U.wind, uC: U.focus, uCol: { value: new THREE.Color(o.color || 0xffffff) }, uBox: { value: v3(...(o.box || [50, 16, 50])) }, uS: { value: o.size || .1 }, uF: { value: o.fall || .5 }, uH: { value: 800 }, uA: { value: o.alpha || .8 } },
    vertexShader: `uniform float uT,uS,uF,uH;uniform vec3 uW,uC,uBox;varying float vR,vA;void main(){vec3 p=position*uBox+uW*uT*(.7+position.y*.5);p.y-=uT*uF;
     p+=vec3(sin(uT*1.7+position.x*40.),sin(uT*2.3+position.z*50.)*1.2,cos(uT*1.3+position.y*30.))*.7;
     p=mod(p-uC+uBox*.5,uBox)-uBox*.5+uC;p.y+=uBox.y*.3;vR=uT*(3.+position.x*5.)+position.y*30.;vec4 m=viewMatrix*vec4(p,1.);vA=smoothstep(uBox.x*.5,uBox.x*.3,-m.z)*smoothstep(.6,2.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=uS*uH/max(-m.z,.1)*(.5+position.z);}`,
    fragmentShader: 'uniform vec3 uCol;uniform float uA;varying float vR,vA;void main(){vec2 u=gl_PointCoord-.5;float c=cos(vR),s=sin(vR);u=mat2(c,-s,s,c)*u;u.y*=1.6+1.4*abs(sin(vR*.7));if(length(u)>.5)discard;gl_FragColor=vec4(uCol,uA*vA);}'
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 3; p.onBeforeRender = () => m.uniforms.uH.value = renderer.domElement.height * .9; return p;
}

// ---------- sound: everything is synthesised ----------
export const audio = {
  ctx: null, on: true, music: 1, heat: 0,
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    try {
      const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.out = c.createGain(); this.out.gain.value = this.on ? .7 : 0; const cp = c.createDynamicsCompressor(); this.out.connect(cp).connect(c.destination);
      const b = this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = c.createBufferSource(); n.buffer = b; n.loop = true; this.wf = c.createBiquadFilter(); this.wf.type = 'bandpass'; this.wf.Q.value = .8; this.wg = c.createGain(); this.wg.gain.value = 0; n.connect(this.wf).connect(this.wg).connect(this.out); n.start();
      this.mus = c.createGain(); this.mus.gain.value = .22; this.mus.connect(this.out); this.next = c.currentTime + .1; this.step = 0;
    } catch (e) { this.ctx = null; }
  },
  set(on) { this.on = on; if (this.ctx) this.out.gain.value = on ? .7 : 0; },
  tone(f0, f1, t, type = 'square', g = .15, when = 0, dest) {
    if (!this.ctx) return; const c = this.ctx, o = c.createOscillator(), a = c.createGain(), T = when || c.currentTime;
    o.type = type; o.frequency.setValueAtTime(Math.max(f0, 1), T); o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), T + t); a.gain.setValueAtTime(g, T); a.gain.exponentialRampToValueAtTime(.0008, T + t); o.connect(a).connect(dest || this.out); o.start(T); o.stop(T + t + .02);
  },
  hiss(f0, f1, t, g = .3, q = .7, when = 0, dest) {
    if (!this.ctx) return; const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(), T = when || c.currentTime;
    s.buffer = this.noise; s.loop = true; f.type = 'lowpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, T); f.frequency.exponentialRampToValueAtTime(f1, T + t); a.gain.setValueAtTime(g, T); a.gain.exponentialRampToValueAtTime(.0008, T + t); s.connect(f).connect(a).connect(dest || this.out); s.start(T, Math.random()); s.stop(T + t + .02);
  },
  play(n) {
    if (!this.ctx) return;
    switch (n) {
      case 'rifle': this.tone(rnd(820, 900), 120, .09, 'sawtooth', .1); this.hiss(6000, 700, .08, .22); break;
      case 'scatter': this.hiss(4200, 160, .32, .55); this.tone(190, 38, .24, 'square', .24); break;
      case 'rail': this.tone(2400, 60, .5, 'sawtooth', .2); this.hiss(9000, 200, .5, .4); this.tone(90, 28, .5, 'sine', .5); break;
      case 'swarm': this.hiss(900, 4200, .28, .22, 3); this.tone(240, 700, .2, 'triangle', .1); break;
      case 'slash': this.hiss(900, 7000, .13, .3, 5); break;
      case 'clang': this.tone(1900, 900, .18, 'triangle', .22); this.tone(2760, 2100, .3, 'sine', .12); this.hiss(9000, 2000, .1, .25); break;
      case 'hit': this.tone(1500, 900, .035, 'square', .05); break;
      case 'weak': this.tone(2100, 1500, .06, 'square', .07); break;
      case 'kill': this.tone(700, 1400, .09, 'square', .09); break;
      case 'hurt': this.tone(160, 60, .18, 'sawtooth', .28); this.hiss(1800, 300, .14, .3); break;
      case 'boom': this.hiss(2600, 50, 1.1, .85); this.tone(120, 24, .8, 'sine', .6); break;
      case 'step': this.hiss(420, 40, .7, .9); this.tone(62, 22, .6, 'sine', .8); break;
      case 'foot': this.hiss(1100, 300, .05, .06); break;
      case 'dash': this.hiss(400, 5200, .24, .32, 2); break;
      case 'jump': this.hiss(700, 2400, .16, .14, 2); break;
      case 'enemy': this.tone(420, 190, .12, 'sawtooth', .07); break;
      case 'charge': this.tone(110, 1300, .9, 'sawtooth', .08); break;
      case 'swap': this.tone(500, 900, .05, 'square', .06); this.tone(900, 1300, .05, 'square', .05, this.ctx.currentTime + .05); break;
      case 'ui': this.tone(900, 1200, .04, 'triangle', .1); break;
      case 'over': this.tone(80, 660, .5, 'sawtooth', .2); this.hiss(200, 6000, .5, .3, 3); break;
      case 'win': [0, .12, .24, .42].forEach((d, i) => this.tone([330, 440, 554, 880][i], [330, 440, 554, 880][i], .5, 'triangle', .18, this.ctx.currentTime + d)); break;
      case 'lose': [0, .2, .4].forEach((d, i) => this.tone([330, 262, 196][i], [320, 250, 160][i], .5, 'sawtooth', .1, this.ctx.currentTime + d)); break;
    }
  },
  update(heat) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const c = this.ctx, g = wind.gust, T = c.currentTime; this.wf.frequency.setTargetAtTime(260 + g * 520 + wind.speed * 14, T, .3); this.wg.gain.setTargetAtTime(.05 + g * .1 + wind.speed * .003, T, .3);
    this.heat = lerp(this.heat, heat, .02); if (this.next < T - .5) this.next = T + .05;
    while (this.next < T + .15) { // music: a small step sequencer that gets busier in a fight
      const s = this.step++, t = this.next, i = s % 16, bar = Math.floor(s / 16) % 8, h = this.heat, root = [41.2, 41.2, 49, 36.7, 41.2, 41.2, 55, 49][bar], M = this.mus;
      if (h > .25 && i % 4 === 0) this.tone(130, 38, .2, 'sine', .8, t, M);
      if (h > .4 && i % 8 === 4) this.hiss(5200, 900, .16, .5, 1, t, M);
      if (h > .25 && i % 2 === 1) this.hiss(11000, 8000, .035, .16, 1, t, M);
      if (h > .15 && [0, 3, 6, 8, 11, 14].includes(i)) this.tone(root * (i === 11 ? 2 : 1), root, .19, 'sawtooth', .28, t, M);
      if (i === 0) for (const k of [4, 6, 9.6]) this.tone(root * k, root * k, 2.1, 'triangle', .07, t, M);
      if ((s * 7) % 16 < 3 + h * 5) this.tone(root * [8, 9.6, 12, 14.4, 16][(s * 5 + bar) % 5], root * 8, .22, 'triangle', .06, t, M);
      this.next += 60 / 112 / 4;
    }
  }
};
export { THREE };
