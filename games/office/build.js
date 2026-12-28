// Drawing helpers: one shader with soft baked-looking light, a batcher for boxes and flat walls, the robots and the models.
window.OFFICE = (() => {
  const T = THREE;
  const rgb = c => Array.isArray(c) ? c : [1, 3, 5].map(i => parseInt((c.length === 4 ? '#' + [...c.slice(1)].map(x => x + x).join('') : c).slice(i, i + 2), 16) / 255);
  const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return a.map((v, i) => v + (b[i] - v) * t); };
  const css = c => 'rgb(' + rgb(c).map(v => Math.round(v * 255)) + ')';
  // k: 0 normal, 1 shiny corridor floor, 2 glowing, 3 shiny lobby floor
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader: `attribute vec3 col;attribute vec4 q;attribute float k;varying vec3 vC,vN,vL,vD;varying vec4 vQ;varying float vK;
      void main(){vec4 w=modelMatrix*vec4(position,1.);vC=col;vQ=q;vK=k;vN=normalize(mat3(modelMatrix)*normal);vL=position;vD=transpose(mat3(modelMatrix))*(w.xyz-cameraPosition);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vC,vN,vL,vD;varying vec4 vQ;varying float vK;
      float bx(vec2 p,vec2 h,float b){vec2 d=smoothstep(h+b,h-b,abs(p));return d.x*d.y;}
      void main(){vec3 c=vC;float far=length(vD);
        if(vK>1.5&&vK<2.5){gl_FragColor=vec4(c,1.);return;}
        vec3 n=normalize(vN);if(dot(n,normalize(vD))>0.&&vQ.z>900.)n=-n;
        float l=n.y<-.7?.95:.82+.18*dot(n,normalize(vec3(.35,.9,.28)));
        vec2 d=min(vQ.xy,vQ.zw-vQ.xy);float s=clamp(min(vQ.z,vQ.w)*.22,.02,.42);
        float ao=(1.-.26*exp(-max(d.x,0.)/s))*(1.-.26*exp(-max(d.y,0.)/s));
        c*=l*mix(vec3(.74,.79,.88),vec3(1.),ao);
        if(vK>.5){vec3 D=normalize(vD),R=vec3(D.x,-D.y,D.z);bool lob=vK>2.5;float H=lob?4.6:3.2;float t=H/max(R.y,.001);vec3 P=vL+R*t;float b=.05+t*.035;vec3 r=vec3(.80,.82,.83);
          if(lob){r=mix(r,vec3(1.12),bx(mod(P.xz,4.)-2.,vec2(1.2),b));if(abs(P.x)>8.||abs(P.z)>8.)r=vec3(.86,.87,.87);}
          else{if(abs(P.x)<2.)r=mix(r,vec3(1.12),bx(vec2(P.x,mod(-P.z-9.5+1.5,3.)-1.5),vec2(.6,.9),b));else{float tw=((R.x>0.?2.:-2.)-vL.x)/R.x;float h=R.y*tw;r=mix(vec3(.12),vec3(.88,.89,.89),smoothstep(.08,.2,h));}}
          float f=mix(.10,.72,pow(1.-abs(D.y),2.5));c=mix(c,r,f);}
        c=mix(c,vec3(.93,.94,.94),1.-exp(-far*far*.00018));
        gl_FragColor=vec4(c,1.);}`
  });
  class Batch {
    constructor() { this.p = []; this.n = []; this.c = []; this.q = []; this.k = []; this.i = []; }
    quad(o, u, v, col, k = 0) { // corner o, edges u and v
      const c = rgb(col), U = Math.hypot(...u), V = Math.hypot(...v), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]].map(x => x / (U * V)), s = this.p.length / 3;
      for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { this.p.push(o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b); this.n.push(...n); this.c.push(...c); this.q.push(a * U, b * V, U, V); this.k.push(k); }
      this.i.push(s, s + 1, s + 2, s, s + 2, s + 3); return this;
    }
    floor(x0, z0, x1, z1, y, col, k) { return this.quad([x0, y, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], col, k); }
    ceil(x0, z0, x1, z1, y, col, k) { return this.quad([x0, y, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], col, k); }
    wallZ(z, x0, x1, y0, y1, dir, col, k) { return dir > 0 ? this.quad([x0, y0, z], [x1 - x0, 0, 0], [0, y1 - y0, 0], col, k) : this.quad([x1, y0, z], [x0 - x1, 0, 0], [0, y1 - y0, 0], col, k); }
    wallX(x, z0, z1, y0, y1, dir, col, k) { return dir > 0 ? this.quad([x, y0, z1], [0, 0, z0 - z1], [0, y1 - y0, 0], col, k) : this.quad([x, y0, z0], [0, 0, z1 - z0], [0, y1 - y0, 0], col, k); }
    box(x, y, z, w, h, d, col, k = 0, m) {
      const s = this.p.length / 3, a = x - w / 2, b = x + w / 2, e = y - h / 2, f = y + h / 2, g = z - d / 2, j = z + d / 2;
      this.wallZ(j, a, b, e, f, 1, col, k).wallZ(g, a, b, e, f, -1, col, k).wallX(b, g, j, e, f, 1, col, k).wallX(a, g, j, e, f, -1, col, k).floor(a, g, b, j, f, col, k).ceil(a, g, b, j, e, col, k);
      if (m) this.move(s, m); return this;
    }
    move(from, m) { const v = new T.Vector3(), nm = new T.Matrix3().getNormalMatrix(m); for (let i = from * 3; i < this.p.length; i += 3) { v.fromArray(this.p, i).applyMatrix4(m).toArray(this.p, i); v.fromArray(this.n, i).applyMatrix3(nm).normalize().toArray(this.n, i); } }
    geo(g, m, col, k = 0) { const c = rgb(col), s = this.p.length / 3, P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(...c); this.q.push(500, 500, 1000, 1000); this.k.push(k); } for (const i of g.index.array) this.i.push(s + i); this.move(s, m); return this; }
    mesh() { const g = new T.BufferGeometry(), A = (n, a, s) => g.setAttribute(n, new T.Float32BufferAttribute(a, s)); A('position', this.p, 3); A('normal', this.n, 3); A('col', this.c, 3); A('q', this.q, 4); A('k', this.k, 1); g.setIndex(this.i); return new T.Mesh(g, mat); }
  }
  const M = (x, y, z, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'ZYX')), new T.Vector3(...s));
  const ball = new T.SphereGeometry(1, 20, 14);
  function prop(id) {
    const B = new Batch();
    for (const [t, x, y, z, ...a] of window.PROPS[id] || []) {
      if (t === 'b') B.box(0, 0, 0, a[0], a[1], a[2], a[3], 0, M(x, y, z, a[5] || 0, a[4] || 0, a[6] || 0));
      if (t === 's') B.geo(ball, M(x, y, z, 0, 0, 0, [a[0], a[0] * (a[2] || 1), a[0]]), a[1]);
      if (t === 'c') B.geo(new T.CylinderGeometry(a[5] ?? a[0], a[0], a[1], 24), M(x, y, z, a[3] || 0, 0, a[4] || 0), a[2]);
      if (t === 't') B.geo(new T.TorusGeometry(a[0], a[1], 12, 36), M(x, y, z, a[3] || 0, a[4] || 0), a[2]);
    }
    return B.mesh();
  }
  const CREW = { 'Roblox chat': '#d0212b', 'PC chat': '#1d5fd1', 'Plans chat': '#e08a00', 'Its own chat': '#0b7f7a', 'The new games chat': '#7c4dd6' }, cache = {};
  function bot(crew) {
    const c = CREW[crew] || '#5d616b', g = new T.Group();
    const parts = cache[c] ||= (() => {
      const b = new Batch().box(0, .78, 0, .5, .52, .32, c).box(0, .82, .165, .26, .2, .02, '#f4f5f5').box(0, .47, .05, .44, .14, .42, '#3a3d45').box(0, .28, 0, .1, .3, .1, '#22252b').box(0, .1, 0, .5, .06, .5, '#22252b').box(0, .82, -.24, .5, .6, .08, '#22252b');
      const h = new Batch().box(0, .2, 0, .46, .36, .38, '#eceeef').box(0, .2, .195, .38, .25, .02, '#17181c').box(-.09, .22, .21, .07, .1, .01, '#7df0ff', 2).box(.09, .22, .21, .07, .1, .01, '#7df0ff', 2).box(0, .44, 0, .03, .14, .03, '#5d616b').box(0, .53, 0, .08, .08, .08, c, 2).box(.25, .2, 0, .05, .14, .14, c).box(-.25, .2, 0, .05, .14, .14, c);
      const a = new Batch().box(0, 0, .16, .11, .11, .4, c).box(0, 0, .4, .12, .1, .12, '#eceeef');
      return [b, h, a].map(x => x.mesh().geometry);
    })();
    const body = new T.Mesh(parts[0], mat), head = new T.Mesh(parts[1], mat), l = new T.Mesh(parts[2], mat), r = new T.Mesh(parts[2], mat);
    head.position.y = 1.03; l.position.set(-.31, .86, .02); r.position.set(.31, .86, .02); g.add(body, head, l, r); g.userData = { head, l, r }; return g;
  }
  function hand(side) {
    const B = new Batch(), g = '#d0212b', x = side;
    B.box(0, 0, .3, .13, .12, .5, '#25272d').box(0, 0, .05, .15, .14, .06, '#f4f5f5').box(0, 0, -.06, .15, .075, .17, g);
    for (let i = 0; i < 4; i++) B.box(-.055 + i * .037, -.012, -.185, .031, .045, .1, g).box(-.055 + i * .037, -.04, -.235, .031, .07, .035, mix(g, '#000', .12));
    B.box(-.09 * x, -.005, -.09, .04, .05, .12, g, 0, M(-.0 * x, 0, 0, 0, .35 * x));
    return B.mesh();
  }
  return { T, rgb, mix, css, mat, Batch, M, prop, bot, hand, CREW };
})();
