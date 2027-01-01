// Skyjack: hook onto a flying bank, blow a hole in its back, fight through the cabin, empty the vault, shoot down two jets and get out.
import { THREE, v3, U, scene, camera, wind, Kit, clamp, lerp, rnd, damp, sparks, smoke, burst, puff, boom, tracer, ring, flash, audio, touch, setSky, windRibbons, NOISE, AMB } from './engine.js';
import { G, kick, after, missile, bolt, Foe, Fighter } from './actors.js';
import { X, Cine, label, unfall } from './story.js';
import { Hook, shipAt } from './heist.js';
import { DARK, STEEL } from './models.js';

const PI = Math.PI, IN = -4.6, P = () => G.player, t1 = v3(), t2 = v3(), t3 = v3(), ez = k => k * k * (3 - 2 * k), L = (who, text, o) => ({ who, text, ...o });
const box = (x0, x1, y0, y1, z0, z1) => ({ min: v3(x0, y0, z0), max: v3(x1, y1, z1) });
const HOLE = 9, DOOR = -19, TEAR = [-15, -3.5], SUIT = { armor: 0x23282f, trim: 0xe8e2d4, suit: 0x15181c }, alive = () => G.foes.filter(f => !f.dead && !f.boss).length;
const guard = (k, x, z, y = IN) => new Fighter(k, v3(x, y, z), { look: { style: 'raider', ...SUIT }, quiet: true });
const near = (x, y, z, r) => Math.hypot(P().pos.x - x, P().pos.z - z) < r && Math.abs(P().pos.y - y) < 2.4;
const closest = () => { let b = null, d = 1e9; for (const f of G.foes) if (!f.dead && !f.boss && f.pos) { const q = f.pos.distanceTo(P().pos); if (q < d) { d = q; b = f; } } return b; };

// ---------- the bar at the bottom and the pill at the top ----------
const IC = { hook: 'M6 26L20 12M20 12l-1-7M20 12l7 1M17 9a7 7 0 107 7M6 26l-2 4', gun: 'M2 20h20v-3h9v3h3v4H22l-2 7h-5l1-7H8l-3 4H2z', bomb: 'M9 14h16v14H9zM13 14v-3h8v3M17 11V7l4-3M12 18h10M12 23h10', bag: 'M10 12l-2-5h18l-2 5c6 4 8 9 7 14-1 5-4 6-14 6S4 31 3 26c-1-5 1-10 7-14zM17 17v10M14 19h5M15 25h5' };
const css = `.jack #guns,.jack #wind{display:none!important}#jbar,#jpill{display:none}.jack #jbar,.jack #jpill{display:flex}.cine #jbar,.cine #jpill{display:none!important}
#jpill{position:absolute;left:50%;top:var(--t);transform:translateX(-50%);gap:14px;padding:5px 18px;border-radius:99px;background:rgba(10,14,20,.62);color:#fff;font-weight:700;font-size:19px;text-shadow:none;white-space:nowrap}#jpill i{font-style:normal;opacity:.55;font-size:14px;font-weight:500}#jpill.low b:first-child{color:#ff6a4a}
.jack #obj{top:calc(var(--t) + 42px)!important}.jack #boss{top:calc(var(--t) + 46px)!important}.jack #radio{top:calc(var(--t) + 84px)!important}.jack #oB{display:none}.touch.jack #banner{top:40vh!important}#jbar{position:absolute;left:50%;bottom:var(--b);transform:translateX(-50%);gap:7px}
#jbar button{position:relative;width:78px;height:78px;border-radius:13px;background:rgba(10,14,20,.6);border:2px solid rgba(255,255,255,.14);color:#fff;text-shadow:none;padding:0;transition:transform .12s}#jbar svg{width:40px;height:34px;display:block;margin:13px auto 0;fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
#jbar .gun svg{fill:#fff;stroke:none}#jbar kbd{position:absolute;left:7px;top:4px;font:inherit;font-size:12px;opacity:.6}#jbar u{position:absolute;right:8px;top:4px;text-decoration:none;font-size:15px;font-weight:800}#jbar small{position:absolute;left:0;right:0;bottom:5px;text-align:center;font-size:11px;font-weight:700;letter-spacing:.04em;opacity:.85}
#jbar .on{border-color:#ffc24a;background:rgba(44,34,12,.78);transform:translateY(-5px)}#jbar .off{opacity:.45}#jbar .hot{border-color:#7dffe0;animation:jh 1s infinite alternate}@keyframes jh{to{box-shadow:0 0 18px #7dffe0aa}}
.touch #jbar button{width:54px;height:54px;border-radius:10px}.touch #jbar svg{width:28px;height:24px;margin-top:10px}.touch #jbar small,.touch #jbar kbd{display:none}.touch #jbar u{font-size:12px;right:5px;top:2px}.touch #jpill{font-size:15px;padding:4px 13px;gap:10px}
@media(orientation:landscape){.touch #jbar{left:44%}}@media(orientation:portrait){.touch #jbar{bottom:auto;top:calc(var(--t) + 150px);left:var(--l);transform:none;flex-direction:column}}`;
let bar, pill, was = '';
function hud(on) {
  if (!bar) { const h = document.getElementById('hud'), st = document.createElement('style'); st.textContent = css; document.head.append(st); pill = document.createElement('div'); pill.id = 'jpill'; bar = document.createElement('div'); bar.id = 'jbar'; h.append(pill, bar); bar.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); e.stopPropagation(); slot(+b.dataset.i); }); addEventListener('keydown', e => { if (document.body.classList.contains('jack') && /^Digit[1-4]$/.test(e.code)) { e.stopImmediatePropagation(); slot(+e.code[5] - 1); } }, true); }
  document.body.classList.toggle('jack', on); was = '';
}
let S = null; // the running mission
function slot(i) { const s = S; if (!s || G.cine) return; if (i === 1) { s.slot = 1; audio.play('swap'); return; } if (s.use && s.useSlot === i) s.use.act(); else { s.slot = 1; audio.play('ui'); } }
function draw(s) {
  const a = [['hook', 'GRAPPLE', '∞'], ['gun', 'RIFLE', ''], ['bomb', 'CHARGE', s.bombs], ['bag', 'BAG', s.gold ? `${s.gold}/3` : 0]], hot = s.use ? s.useSlot : -1, k = a.map(q => q[2]).join() + hot; if (k !== was) { was = k; bar.innerHTML = a.map(([ic, n, c], i) => `<button type="button" data-i="${i}" class="${ic} ${i === 1 && hot < 0 ? 'on' : ''} ${hot === i ? 'on hot' : ''} ${c === 0 ? 'off' : ''}" aria-label="${n}"><kbd>${i + 1}</kbd><svg viewBox="0 0 34 34"><path d="${IC[ic]}"/></svg><u>${c}</u><small>${n}</small></button>`).join(''); }
  const t = `<b>${Math.round(s.alt)} m</b><i>|</i><b>${Math.round(s.kmh + Math.sin(U.time.value * .9) * 3)} km/h</b>`; if (pill.h !== t) { pill.h = t; pill.innerHTML = t; pill.classList.toggle('low', s.alt < 1200); }
}

// ---------- the plane ----------
const R = 4.15, CY = -3.15, N = 18, white = 0xdfe3e6, grey = 0x8f979e, red = 0xb5432c;
const skip = (z, a, y) => Math.abs(z - HOLE) < 2.1 && y > -.3; // where the charge will go off
function rim(K, z0, z1, pick, o = {}) { // curved plates outside, a light lining with windows inside
  const st = 2; for (let z = z0; z < z1 - .01; z += st) for (let i = 0; i < N; i++) {
    const a = (i + .5) / N * PI * 2, x = Math.sin(a), y = Math.cos(a), cz = z + st / 2, w = 2 * PI * R / N + .03, py = CY + y * R * .93; if (!pick(cz, x, py)) continue; const band = py < -3.1 && py > -4.4; // a stripe along the side
    K.box(w, .12, st + .01, o.color || (band && Math.abs(x) > .5 ? red : py < -5.6 ? grey : white), { panel: .28, m: .25, ro: .36, p: [x * R, py, cz], r: [0, 0, -a], bev: 0 });
    if (py > IN - .5 && !o.thin) K.box(w * .93, .07, st + .01, py > -1 ? 0xcfc6b6 : 0xb3aa9b, { m: .04, ro: .8, p: [x * (R - .24), CY + y * (R * .93 - .24), cz], r: [0, 0, -a], bev: 0 });
  }
}
const inHole = (z, x, y) => Math.abs(z - HOLE) < 2 && y > -.4, inTear = (z, x, y) => x < -.4 && z > TEAR[0] && z < TEAR[1] && y > IN - .2 && y < -.35;
function shell() {
  const g = new THREE.Group(), K = new Kit(), H = new Kit(), T = new Kit(), z0 = -34, z1 = 28; rim(K, z0, z1, (z, x, y) => !inHole(z, x, y) && !inTear(z, x, y)); rim(H, HOLE - 3, HOLE + 3, inHole); rim(T, -16, -2, inTear);
  // nose, tail, wings, engines
  for (let i = 0; i < 7; i++) { const k = i / 7, r = R * Math.cos(k * 1.32); K.cyl(r * Math.cos(.22), r, 1.5, i > 4 ? grey : white, { panel: .28, m: .25, ro: .36, p: [0, CY - k * .5, z0 - .7 - i * 1.4], r: [-PI / 2, 0, 0], s: [1, 1, .93], seg: 26 }); }
  K.box(4.6, 1.1, 2.6, 0x0c1116, { m: .8, ro: .12, p: [0, -1.25, z0 - 3.2], r: [.46, 0, 0], bev: .3 });
  for (let i = 0; i < 9; i++) { const k = i / 9, r = R * (1 - k * .86); K.cyl(r, r * .9, 2.05, white, { panel: .28, m: .25, ro: .36, p: [0, CY + k * 1.5, z1 + 1 + i * 2], r: [-PI / 2, 0, 0], s: [1, 1, .93], seg: 24 }); }
  K.box(.5, 9.5, 5.4, white, { panel: .8, m: .2, p: [0, 4.6, z1 + 13.6], r: [-.5, 0, 0], bev: .18 }).box(.54, 3, 5, red, { m: .2, p: [0, 7.2, z1 + 15.2], r: [-.5, 0, 0], bev: .18 });
  K.mirror(s => {
    K.box(9, .34, 3.4, white, { panel: .8, m: .2, p: [5 * s, -1.2, z1 + 14.5], r: [0, -.42 * s, .06 * s], bev: .12 });
    for (let i = 0; i < 8; i++) { const x = 4.5 + i * 4, c = lerp(9.5, 3.1, i / 7); K.box(4.9, lerp(.95, .32, i / 7), c, i % 2 ? white : 0xd6dade, { panel: .22, m: .25, p: [x * s, -5.9 + i * .33, -1 + i * 2.25], r: [0, -.3 * s, .08 * s], bev: .1 }).box(4.6, .14, 1.2, grey, { m: .4, p: [x * s, -6 + i * .33, -1 + i * 2.25 + c / 2 + .4], r: [.16, -.3 * s, .08 * s], bev: .04 }); }
    K.box(.3, 2.2, 2.4, red, { m: .2, p: [34.6 * s, -2.4, 17], r: [-.3, 0, -.2 * s], bev: .1 });
    for (const [x, z] of [[11, -3.4], [20.5, 2.6]]) K.cyl(1.55, 1.3, 5, white, { panel: 1, m: .3, p: [x * s, -8, z], r: [-PI / 2, 0, 0], seg: 22 }).cyl(1.3, 1.3, .4, 0x15181c, { m: .7, p: [x * s, -8, z - 2.4], r: [-PI / 2, 0, 0], seg: 22 }).ring(1.5, .13, STEEL, { m: .9, ro: .2, p: [x * s, -8, z - 2.5] }).cyl(.8, .55, 1, 0xffb060, { glow: 2.6, m: 0, p: [x * s, -8, z + 2.9], r: [-PI / 2, 0, 0] }).box(.5, 2, 3, grey, { m: .3, p: [x * s, -6.7, z + .5] });
  });
  // the walkway on top: grip strip, lights, antennas
  for (let z = z0 + 2; z < z1; z += 2) if (Math.abs(z - HOLE) > 2.4) K.box(1.8, .04, 1.5, 0x3a4048, { m: .1, ro: .9, p: [0, .76, z], bev: 0 }); K.mirror(s => { for (let z = z0 + 3; z < z1; z += 5) if (Math.abs(z - HOLE) > 3) K.box(.16, .12, .5, 0xffb03a, { glow: 4, m: 0, p: [1.25 * s, .72, z], bev: 0 }); });
  K.box(.12, 1.5, .7, white, { m: .2, p: [0, 1.4, 20], r: [-.3, 0, 0] }).ball(.55, white, { m: .2, p: [0, .8, -14], s: [1, .8, 1.9] }).box(.3, .3, .3, 0xff3020, { glow: 6, m: 0, p: [0, .95, 16] });
  const m = K.mesh(), lid = H.mesh(), side = T.mesh(); m.material.side = lid.material.side = side.material.side = THREE.DoubleSide; g.add(m, lid, side); return { g, lid, side };
}
function cabin(boxes) {
  const g = new THREE.Group(), K = new Kit(), D = { panel: 1, m: .05, ro: .85 }; K.box(7.6, .2, 62, 0x59606a, { ...D, p: [0, IN - .1, -3], bev: 0 }).box(1.5, .03, 45, 0x7a3026, { m: 0, ro: 1, p: [0, IN + .015, 3.6], bev: 0 });
  K.mirror(s => { K.box(.06, .04, 45, 0xffc27a, { glow: 2.6, m: 0, p: [.86 * s, IN + .03, 3.6], bev: 0 }).box(.5, .07, 45, 0xffe9c8, { glow: .7, m: 0, p: [1.9 * s, -.66, 3.6], bev: 0 });
    for (let z = 24; z > -17; z -= 2) { if (s < 0 && z < TEAR[1] + 1 && z > TEAR[0] - 1) continue; K.box(.08, .74, .52, 0xa8cdf0, { glow: .9, m: 0, ro: .2, p: [3.74 * s, IN + 1.75, z], r: [0, 0, .1 * s], bev: .03 }).box(.06, .94, .72, 0xf4f0e6, { m: 0, p: [3.79 * s, IN + 1.75, z], r: [0, 0, .1 * s], bev: .03 }); K.box(1, .62, 1.94, 0xe4ded1, { m: .04, ro: .7, p: [3.02 * s, -1.28, z], r: [0, 0, -.2 * s], bev: .14 }); } });
  const seat = (x, z, c) => K.box(.82, .2, .8, c, { m: 0, ro: .95, p: [x, IN + .56, z], bev: .07 }).box(.82, 1.16, .24, c, { m: 0, ro: .95, p: [x, IN + 1.12, z + .46], r: [.16, 0, 0], bev: .09 }).box(.56, .3, .18, 0xe9e4da, { m: 0, ro: 1, p: [x, IN + 1.66, z + .5], r: [.16, 0, 0], bev: .07 }).box(.1, .1, .7, 0x2a2d33, { m: .2, p: [x + .45, IN + .84, z + .1], bev: .02 }).box(.5, .46, .5, 0x22252a, { m: .4, p: [x, IN + .23, z], bev: 0 });
  for (let z = 22; z > -12; z -= 2.5) for (const s of [1, -1]) { if (Math.abs(z - HOLE) < 2.2 || (s < 0 && z < TEAR[1] + 2 && z > TEAR[0] - 1)) continue; seat(1.72 * s, z, 0x2f4760); seat(2.66 * s, z, 0x2f4760); boxes.push(box(s > 0 ? 1.3 : -3.1, s > 0 ? 3.1 : -1.3, IN, IN + 1.25, z - .4, z + .65)); }
  K.box(7.4, 4.3, .24, 0xcfc8bb, { ...D, p: [0, IN + 2.1, 26.6], bev: 0 }); K.mirror(s => K.box(2.75, 4.3, .5, 0x5a626c, { panel: .8, m: .5, p: [2.42 * s, IN + 2.1, DOOR], bev: .05 })); K.box(2.2, .9, .5, 0x5a626c, { panel: .8, m: .5, p: [0, -.85, DOOR], bev: .05 }).box(2.1, .1, .56, 0xffb02a, { glow: 2, m: 0, p: [0, -1.34, DOOR], bev: 0 });
  // the gold room
  K.mirror(s => { for (let j = 0; j < 5; j++) for (let y = 0; y < 3; y++) for (let i = 0; i < 2; i++) K.box(.74, .2, .5, 0xffb02a, { m: .55, ro: .3, glow: .12, p: [(2.3 + i * .78) * s, IN + .15 + y * .22 + (j % 2) * .02, -22.2 - j * 2.1 - y * .1], r: [0, (j * 7 + y) % 3 * .04, 0], bev: .04 }); K.box(.06, 3.7, .06, 0x8a929b, { p: [1.72 * s, IN + 1.9, -21], bev: 0 }); for (let y = 0; y < 5; y++) K.box(.04, .04, 11, 0x8a929b, { p: [1.74 * s, IN + .7 + y * .7, -26.5], bev: 0 }); }); K.box(7.4, 4.3, .3, 0x5a626c, { panel: .8, m: .5, p: [0, IN + 2.1, -33], bev: 0 }); for (const z of [-22, -27, -31]) K.box(.4, .08, 2, 0xfff4dd, { glow: 3, m: 0, p: [0, -.55, z], bev: 0 });
  g.add(K.mesh()); const d = new Kit(); d.box(2.1, 3.3, .34, 0x3b424b, { panel: 1.4, m: .7, ro: .35, p: [0, IN + 1.66, DOOR], bev: .07 }).ring(.5, .07, 0xffb02a, { m: .6, p: [0, IN + 1.8, DOOR + .22] }).box(1.5, .14, .1, 0xffb02a, { m: .4, p: [0, IN + .9, DOOR + .2] }); const door = d.mesh(); g.add(door); return { g, door };
}
// sky all around: a floor of clouds far below and banks of it sliding past
function clouds(root) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: 'varying vec3 w;uniform float t;' + NOISE + 'void main(){vec2 p=vec2(w.x,w.z-t)*.0045;float n=fbm(p)*.65+fbm(p*3.1+7.)*.35;float d=length(w.xz)/2400.;float k=smoothstep(.34,.66,n);vec3 land=mix(vec3(.20,.27,.30),vec3(.42,.38,.30),fbm(p*1.7+20.));vec3 c=mix(land,mix(vec3(.74,.76,.84),vec3(1.,.93,.82),smoothstep(.45,.8,n)),k);gl_FragColor=vec4(mix(c,vec3(.93,.84,.76),smoothstep(.12,.9,d)),smoothstep(1.,.8,d));}' });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(4800, 4800), m); f.rotation.x = -PI / 2; f.position.y = -260; f.renderOrder = -2; root.add(f);
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for (let i = 0; i < 46; i++) { const a = rnd(6.28), r = rnd(0, 34), px = 64 + Math.cos(a) * r, py = 68 + Math.sin(a) * r * .55, q = rnd(10, 26), gr = x.createRadialGradient(px, py, 0, px, py, q); gr.addColorStop(0, 'rgba(255,255,255,.17)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); }
  const tex = new THREE.CanvasTexture(c), P = []; for (let i = 0; i < (touch ? 26 : 54); i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, opacity: .8, color: i % 3 ? 0xfff0dd : 0xd9dbe8, rotation: rnd(6) })); const place = z => { const a = rnd(6.28), r = rnd(38, 210); s.position.set(Math.cos(a) * r, Math.sin(a) * r * .5 - 24, z); const q = rnd(40, 110); s.scale.set(q * 1.5, q, 1); }; place(rnd(-520, 200)); s.place = place; root.add(s); P.push(s); }
  return (dt, v) => { m.uniforms.t.value += v * dt; for (const s of P) { s.position.z += v * dt; if (s.position.z > 220) s.place(rnd(-620, -480)); } };
}
// sheets of paper and bank notes on their way to the nearest hole
function papers(root) {
  const n = touch ? 50 : 110, m = new THREE.InstancedMesh(new THREE.PlaneGeometry(.34, .46), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: .9 }), n), c = new THREE.Color(), Q = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = v3(1, 1, 1), none = v3(0, 0, 0); m.frustumCulled = false; for (let i = 0; i < n; i++) { m.setColorAt(i, c.set(i % 3 ? 0xf6f2e8 : 0x8fb88a)); Q.push({ p: v3(0, -99, 0), v: v3(), t: -rnd(3), r: rnd(6) }); } root.add(m);
  return (dt, outs, z) => { let i = 0; for (const a of Q) { a.t += dt; if (outs.length && a.t > 0) { if (!a.on) { a.on = 1; a.h = outs[i % outs.length]; a.p.set(rnd(-2.6, 2.6), IN + rnd(.2, 2.6), clamp(z + rnd(-15, 15), -17, 24)); a.v.set(0, 0, 0); } t1.subVectors(a.h, a.p); const d = t1.length(), out = a.p.y > -.2 || a.p.x < -3.7; if (out) a.v.add(t2.set(rnd(-3, 3), rnd(-4, 9), 70).multiplyScalar(dt)); else a.v.addScaledVector(t1.divideScalar(Math.max(d, .1)), dt * (d < 6 ? 46 : 15)).multiplyScalar(1 - dt * 1.4); a.v.x += Math.sin(a.t * 7 + i) * dt * 8; a.v.y += Math.cos(a.t * 6 + i * 2) * dt * 7; a.p.addScaledVector(a.v, dt); if (!out) a.p.y = Math.max(a.p.y, IN + .06); if (a.t > 6 || a.p.z > 46) { a.on = 0; a.t = -rnd(.1, 1.2); a.p.y = -99; } } e.set(a.t * 5 + a.r, a.t * 3, a.r + a.t * 4); M.compose(a.p, q.setFromEuler(e), a.p.distanceToSquared(camera.position) < 5 ? none : one); m.setMatrixAt(i++, M); } m.instanceMatrix.needsUpdate = true; };
}
function blaze(p, w, l, k = 1) { // burning edges of a hole
  for (let i = 0; i < 2; i++) if (Math.random() < .8 * k) { const a = rnd(6.28), x = p.x + Math.cos(a) * w, z = p.z + Math.sin(a) * l; sparks.add(x, p.y + rnd(-.1, .3), z, rnd(-1, 1), rnd(1, 4), rnd(5, 15), 3, rnd(.7, 1.5), .14, 1, rnd(.25, .6), rnd(.5, .9), .1, .6); }
  if (Math.random() < .35 * k) { const a = rnd(6.28); smoke.add(p.x + Math.cos(a) * w, p.y + .2, p.z + Math.sin(a) * l, 0, rnd(1, 2), rnd(7, 14), .16, .14, .14, .5, rnd(.6, 1.2), .6, 3, .5); } flash(t3.copy(p).setY(p.y + .3), 0xff7a30, 46 * k * (1 + .3 * Math.sin(U.time.value * 23)), .1);
}
export function bankPlane() {
  setSky({ dir: [-.5, .34, -.72], top: 0x27518f, mid: 0x8fb3d8, low: 0xf6d9b8, sun: 0xffe0b0, sunPow: 1, cloud: 0xf3dcc8, amount: .32, wind: [.02, 1], windSpeed: 42, light: 0xffe2b8, lightPow: 3.6, hemi: [0xbfd4ee, 0xb09c88, .95], fog: 0xe6d2c0, fogD: .0007, rays: 1, rayPow: .3, cool: [-.002, 0, .01], tint: [1.02, 1, .98], exp: .84, bloom: .34, env: .8, rim: 0xffe8c8, rimPow: .8 });
  const root = new THREE.Group(), boxes = [], sh = shell(), cb = cabin(boxes), fly = clouds(root), leaf = papers(root), air = windRibbons(touch ? 24 : 54, { color: 0xffffff, alpha: .26, box: [40, 12, 70], y: -.2, loop: .3, width: .035 }); root.add(sh.g, cb.g, air); AMB.value.multiplyScalar(.92);
  const lid = box(-2.2, 2.2, -.5, .76, HOLE - 2, HOLE + 2), door = box(-1.1, 1.1, IN, -.9, DOOR - .3, DOOR + .3), side = box(-4.4, -3.45, IN, 0, TEAR[0], TEAR[1]);
  boxes.push(box(-2.2, 2.2, -.5, .76, -36, HOLE - 2), box(-2.2, 2.2, -.5, .76, HOLE + 2, 30), lid, box(-4, 4, IN - 1, IN, -34, 27), box(3.45, 4.4, IN, 0, -34, 27), box(-4.4, -3.45, IN, 0, TEAR[1], 27), box(-4.4, -3.45, IN, 0, -34, TEAR[0]), side, box(-4, 4, IN, 0, 26.4, 27), box(-4, 4, IN, 0, -33.4, -32.8), box(1.05, 4, IN, 0, DOOR - .3, DOOR + .3), box(-4, -1.05, IN, 0, DOOR - .3, DOOR + .3), door, box(1.7, 3.6, IN, IN + 1, -32, -21), box(-3.6, -1.7, IN, IN + 1, -32, -21));
  const holes = [], M = {
    root, boxes, ups: [], height: () => -Infinity, kill: -9.5, respawn: v3(0, 3, 22), start: v3(0, .76, 24), yaw: 0, view: { c: v3(0, 3, 0), r: 21, h: 5, a: 1 }, headwind: true, hole: true, inside: false, speed: 190, holes, fires: [], lid: sh.lid, door: cb.door, side: sh.side, dip: 0,
    drop(b) { const i = boxes.indexOf(b); if (i >= 0) boxes.splice(i, 1); },
    blowLid() { this.drop(lid); sh.lid.visible = false; holes.push(v3(0, 1.4, HOLE)); this.fires.push([v3(0, .5, HOLE), 2.1, 2.1]); }, blowDoor() { this.drop(door); cb.door.visible = false; }, tear() { this.drop(side); sh.side.visible = false; holes.push(v3(-4.6, -2.6, (TEAR[0] + TEAR[1]) / 2)); this.fires.push([v3(-3.9, -.8, (TEAR[0] + TEAR[1]) / 2), .25, 6], [v3(-3.9, IN + .1, (TEAR[0] + TEAR[1]) / 2), .2, 6]); },
    update(dt) { const p = U.player.value; fly(dt, this.speed); this.inside = p.y < -.9 && Math.abs(p.x) < 4.2; U.scroll.value = (U.scroll.value + 60 * dt) % 40000; air.visible = !this.inside; leaf(dt, holes, p.z); for (const f of this.fires) blaze(f[0], f[1], f[2], clamp(1.3 - Math.abs(p.z - f[0].z) / 46, .25, 1)); if (this.inside) { t1.set(0, -1, clamp(p.z - 3, -30, 23)); flash(t1, 0xffd09a, 60, .1); } for (const s of [1, -1]) for (const [x, z] of [[11, -.2], [20.5, 5.8]]) if (Math.random() < .5) smoke.add(x * s, -8, z, 0, 0, 40, 1, .97, .94, .16, .9, .8, 2.6, .2); this.extra?.(dt); }
  }; return M;
}

// ---------- fighter jets ----------
class Jet extends Foe {
  constructor(i) {
    super(300); this.i = i; this.name = 'Interceptor'; this.boss = true; this.score = 1200; this.pos = v3(-70 - i * 20, 18, 70); this.vel = v3(); this.st = -i * 1.6; this.n = 0; const K = new Kit(), c = 0x56616d, d = 0x39424c;
    K.box(1.6, 1.3, 9, c, { panel: 1, m: .5, bev: .45 }).cyl(.08, .62, 3.4, c, { m: .5, p: [0, -.05, -6], r: [-PI / 2, 0, 0], seg: 14 }).ball(.62, 0x1a2c3a, { m: .9, ro: .08, p: [0, .62, -2.6], s: [.8, .8, 2.1] }).mirror(s => K.box(4.6, .16, 3.4, d, { panel: 1, m: .5, p: [2.8 * s, -.1, 1.4], r: [0, -.5 * s, 0], bev: .05 }).box(2.2, .12, 1.5, d, { m: .5, p: [1.7 * s, 0, 4.4], r: [0, -.45 * s, 0], bev: .04 }).box(.13, 1.9, 1.9, c, { m: .5, p: [.9 * s, 1, 3.7], r: [-.45, 0, -.3 * s], bev: .04 }).cyl(.52, .6, 1.5, 0x22272d, { m: .8, p: [.5 * s, 0, 4.6], r: [PI / 2, 0, 0] }).cyl(.4, .4, .1, 0xffa040, { glow: 7, m: 0, p: [.5 * s, 0, 5.4], r: [PI / 2, 0, 0] }).cyl(.16, .16, 2.2, 0xe8e2d4, { m: .2, p: [3 * s, -.35, .8], r: [PI / 2, 0, 0], seg: 8 }).box(.2, .3, .9, red, { m: .1, p: [5 * s, -.1, 2.6], bev: .03 }));
    const mesh = K.mesh(); this.mat = mesh.material; this.g = new THREE.Group(); this.g.add(mesh); G.root.add(this.g); this.body = { p: v3(), r: 2.9, label: 1 }; this.hits = [this.body];
  }
  die() { super.die(); this.dt = 0; boom(this.pos, 3.4); audio.play('boom'); kick(.9); }
  update(dt) {
    this.t += dt; this.st += dt; this.glow(this.mat, dt); const p = P(), g = this.g, q = this.pos;
    if (this.dead) { this.dt += dt; this.vel.add(t1.set(-5, -16, 26).multiplyScalar(dt)); q.addScaledVector(this.vel, dt); g.position.copy(q); g.rotation.z += dt * 4; g.rotation.x -= dt * .5; puff(q, 0x1b1a1c, 2, 2.6, 1.6, 2, .8); if (Math.random() < dt * 9) boom(t1.copy(q).add(t2.set(rnd(-2, 2), rnd(-1, 1), rnd(-3, 3))), 1.5); if (this.dt > 4) g.visible = false; return; }
    // slides up beside the torn wall, fires a burst, drops back, comes again
    const c = this.st % 8.5, close = c > 1 && c < 6.6, mid = (TEAR[0] + TEAR[1]) / 2; t1.set(close ? -15 - this.i * 7 : -34, close ? -1.6 + this.i * 2.6 + Math.sin(this.t * 1.3) * 1 : 9, (close ? mid - 1 + Math.sin(this.t * .8 + this.i * 2) * 5 : 30) + this.i * 5); t2.subVectors(t1, q).multiplyScalar(1.3).clampLength(0, 46); this.vel.lerp(t2, 1 - Math.exp(-2.2 * dt)); q.addScaledVector(this.vel, dt); g.position.copy(q);
    const aim = close && c > 2.1; g.rotation.set(damp(g.rotation.x, clamp(this.vel.y * .02, -.3, .3), 4, dt), damp(g.rotation.y, aim ? -1.02 : 0, 3.2, dt), damp(g.rotation.z, clamp(-this.vel.x * .03, -.7, .7), 4, dt), 'YXZ'); this.body.p.copy(q); for (const s of [.5, -.5]) { g.localToWorld(t1.set(s, 0, 5.6)); sparks.add(t1.x, t1.y, t1.z, 0, 0, 34, 2.4, 1, .3, 1, .12, .9, .2, 1); }
    if (!aim) this.n = 0; else if (c > 2.3 + this.n * .15 && this.n < 20) { this.n++; if (this.n % 10 < 6) { g.localToWorld(t3.set(this.n % 2 ? .8 : -.8, -.2, -5)); t2.copy(p.pos).addScaledVector(p.vel, .25).setY(p.pos.y + .8).sub(t3).normalize(); t2.x += rnd(-.05, .05); t2.y += rnd(-.035, .035); t2.z += rnd(-.06, .06); bolt(t3, t2.normalize(), 44, 3.4 * G.diff, 0xff8a40, 1.5); audio.play('enemy'); } }
  }
  dispose() { G.root.remove(this.g); }
}

// ---------- the mission ----------
const TEAL = { hull: 0x2f3b42, plate: 0xd8d2c4, trim: 0x2a7d78, glow: 0x7dffe0 }, save1 = n => X.checkpoint('jack', n), go = (s, n) => { s.stage = n; s.k = 0; };
const put = (x, y, z, yaw) => { const p = P(); p.pos.set(x, y, z); p.vel.set(0, 0, 0); p.yaw = p.face = yaw; p.pitch = 0; p.ground = true; p.camP = null; p.fall = null; p.held = false; p.kneel = 0; };
export const JACK = {
  map: bankPlane,
  menu(s) { S = null; hud(false); P().pos.set(.9, .76, 20); G.map.extra = null; },
  init(s, st) {
    S = s; const M = G.map; Object.assign(s, { bombs: 2, gold: 0, alt: 2947, kmh: 817, stage: 0, k: 0, slot: 1, useSlot: 0, jets: [], over: 0 }); hud(true); M.extra = dt => s.ship?.tick(dt);
    if (!st) { s.ship = shipAt(TEAL, 9, 15, 34); put(7.2, 15.9, 33.8, .45); P().held = true; }
    else if (st === 1) { M.blowLid(); s.bombs = 1; put(0, IN, 14, 0); this.cabin(s); } else if (st === 2) { M.blowLid(); M.blowDoor(); s.bombs = 0; put(0, IN, -16.5, 0); this.gold(s); } else { M.blowLid(); M.blowDoor(); s.bombs = 0; s.gold = 3; put(.6, IN, -16.5, .8); this.torn(s); }
  },
  intro(s) {
    const g = s.ship.g.position, p = P(), sit = () => { p.held = true; p.kneel = .5; p.pos.set(g.x - 1.75, g.y + .5, g.z - .4); p.yaw = p.face = .5; };
    return [L('Ines', 'There it is. The flying bank. Every coin the Salt King owns, at three thousand metres.', { t: 4.6, dof: 0, at: () => g, follow: true, act: sit, cam: [[19, 7, 20], [13, 4, 15]], look: [[-8, -12, -16], [-4, -7, -8]], fov: 58 }), L('You', 'And the cabin crew?', { t: 2, at: () => g, follow: true, act: sit, cam: [[-5.4, 1.7, -4.4], [-4.8, 1.8, -3.6]], look: [[-1.7, 1.7, -.4]] }), L('Ines', 'Armed. Two charges, one grapple, no parachute. Have fun!', { t: 3, dof: 0, at: () => g, follow: true, act: sit, cam: [[-9, 2.6, 7], [-8, 2.2, 5]], look: [[-3, -3, -14]], fov: 60 })];
  },
  cabin(s) { go(s, 1); s.g = 0; X.banner('Flight SK 1', 'Fight to the vault door'); guard('gunner', .2, 1.5); guard('gunner', -.3, -4); },
  gold(s) { go(s, 2); s.bags = [[-.9, -23], [.9, -26.5], [0, -30]].map(([x, z]) => { const b = new Kit().ball(.42, 0x6b4a26, { m: 0, ro: .95, s: [1, .86, 1], p: [0, .36, 0] }).cyl(.12, .2, .22, 0x6b4a26, { m: 0, ro: .95, p: [0, .78, 0] }).ring(.15, .04, 0xffb02a, { m: .4, p: [0, .72, 0], r: [PI / 2, 0, 0] }).box(.3, .22, .05, 0xffb02a, { glow: .5, p: [0, .38, .4] }).mesh(); b.position.set(x, IN, z); G.root.add(b); return b; }); X.banner('Vault open', 'Take three bags'); },
  torn(s) { // a rocket opens the side of the plane
    const M = G.map; M.tear(); go(s, 3); s.fall = 1; const c = v3(-3.9, -2.4, -9); for (let i = 0; i < 5; i++) after(i * .09, () => boom(v3(-4, rnd(-4, -1), rnd(TEAR[0], TEAR[1])), 2)); audio.play('boom'); kick(1.4); puff(c, 0x2a2626, 14, 2.4, 1.6, 6, .6); s.jets = [new Jet(0), new Jet(1)]; s.boss = s.jets[0]; M.respawn.set(1.4, IN + 1, -9); X.banner('Two jets', 'Shoot them through the hole'); save1(3);
  },
  plant(s, at, flat, done) { s.use = null; s.bombs--; const b = new Kit().box(.62, .26, .46, 0xb5382a, { bev: .05 }).box(.26, .3, .18, 0x15171a, { p: [0, .03, 0] }).ball(.08, 0xff4020, { glow: 8, m: 0, p: [0, .2, 0] }).mesh(); b.position.copy(at); if (!flat) b.rotation.x = PI / 2; G.root.add(b); s.fuse = 2.1; s.bomb = b; s.bang = done; audio.play('charge'); X.say('Ines', 'Charge set. Get back!', 2); },
  tick(s, dt) {
    const p = P(), M = G.map; s.k += dt; s.use = null; s.marks = []; const falling = s.fall ? 26 : 0; s.alt = Math.max(430, s.alt - falling * dt); s.kmh = damp(s.kmh, s.fall ? 742 : 817, .5, dt);
    if (s.fuse > 0) { s.fuse -= dt; X.obj('Step back!', `${Math.ceil(s.fuse)}`); if ((s.bt = (s.bt || 0) - dt) < 0) { s.bt = Math.max(.07, s.fuse * .16); audio.play('swap'); flash(s.bomb.position, 0xff5030, 40, .06); } if (s.fuse <= 0) { const at = s.bomb.position.clone(); G.root.remove(s.bomb); boom(at, 2.5); puff(at, 0x2a2626, 12, 2, 1.5, 7, .6); audio.play('boom'); kick(1.2); const d = at.distanceTo(p.pos); if (d < 4) G.cb.hurt(18, at); s.bang(); } draw(s); return; }
    this['s' + s.stage](s, dt, p, M); draw(s);
  },
  s0(s, dt, p, M) {
    if (!s.hk) { if (!p.fall) { p.held = false; s.hk = 1; X.say('Ines', 'Hook onto its back!', 3); new Hook(v3(0, .76, 23), { up: 3.5, t: 1.5, yaw: 0, done: () => { s.on = 1; X.banner('On the roof', 'Find the weak plate'); guard('gunner', -.5, -2, .76); save1(0); } }); } return; }
    if (s.ship) { s.ship.g.position.x += dt * 9; s.ship.g.position.y += dt * 7; if (s.ship.g.position.x > 90) { G.root.remove(s.ship.g); s.ship = null; } } if (!s.on) return; M.respawn.set(0, 3, 22);
    if (!M.holes.length) { const at = v3(0, .8, HOLE); s.marks = [{ p: at, t: 'Weak plate', y: 1.8 }]; X.obj('Blow a hole in the roof', 'Put the charge on the plate'); if (near(0, .76, HOLE, 2.6)) { s.useSlot = 2; s.use = { text: 'Place the charge', act: () => this.plant(s, v3(0, .9, HOLE), true, () => M.blowLid()) }; } }
    else { s.marks = [{ p: v3(0, .4, HOLE), t: 'Drop in', y: 1.6 }]; X.obj('Drop into the cabin', 'Jump into the hole'); if (p.pos.y < IN + 1.2) { this.cabin(s); save1(1); X.say('Ines', 'You are in! The vault is up front!', 3.5); } }
  },
  s1(s, dt, p, M) {
    const z = p.pos.z, n = alive(); M.respawn.set(0, IN + 1, clamp(z + 4, -12, 20)); if (!s.g && (z < 4 || !n && s.k > 2)) { s.g = 1; guard('shield', 0, -10); guard('blade', .6, -12.5); guard('gunner', -.6, -14); } if (s.g === 1 && n < 2 && z < -2) { s.g = 2; guard('blade', -.5, 17); guard('heavy', 0, -16); X.say('Ines', 'The big one is the steward!', 3); }
    const f = closest(); if (n || s.g < 2) { if (f) s.marks = [{ p: f.pos, t: 'Guard', y: 2.6 }]; X.obj('Fight to the vault', n ? `${n} ${n === 1 ? 'guard' : 'guards'}` : 'Move up front'); return; }
    if (M.door.visible) { s.marks = [{ p: v3(0, IN, DOOR), t: 'Vault', y: 2.6 }]; X.obj('Open the vault', 'Put the last charge on the door'); if (near(0, IN, DOOR + 1.2, 2.2)) { s.useSlot = 2; s.use = { text: 'Place the charge', act: () => this.plant(s, v3(0, IN + 1.7, DOOR + .34), false, () => { M.blowDoor(); this.gold(s); save1(2); }) }; } }
  },
  s2(s, dt, p, M) {
    M.respawn.set(0, IN + 1, -16); s.bags.forEach((b, i) => { b.rotation.y += dt; if (b.visible && b.position.distanceTo(p.pos) < 1.5) { b.visible = false; s.gold++; audio.play('win'); G.stats.score += 700; burst(t1.copy(b.position).setY(IN + .6), 0xffc24a, 22, 7, .2, .5); ring(t1, 0xffb84a, 3, .4); G.cb.note(`Bag ${s.gold} of 3`, t1.clone().setY(IN + 1.8)); } }); s.marks = s.bags.filter(b => b.visible).map(b => ({ p: b.position, t: 'Gold', y: 1.4 })); X.obj('Fill the bag', `${s.gold} of 3`);
    if (s.gold >= 3) { if (!s.warn) { s.warn = s.k; X.say('Ines', 'Jets! Two of them, left side! GET DOWN!', 3); } X.obj('Jets incoming', 'Back to the cabin'); if (s.k > s.warn + 2.2) this.torn(s); }
  },
  s3(s, dt, p, M) {
    const j = s.jets.filter(q => !q.dead); s.boss = j[0] || null; M.respawn.set(1.4, IN + 1, clamp(p.pos.z, -14, 4)); if (j.length) { X.obj('Shoot the jets down', `${j.length} left`, `${Math.round(s.alt)} m`, clamp((s.alt - 430) / 2500, 0, 1)); s.marks = p.pos.z < DOOR ? [{ p: v3(.6, IN, -9), t: 'Hole', y: 2 }] : []; return; }
    if (!s.out) { s.out = 1; s.k = 0; s.ship = shipAt(TEAL, -40, 12, 30); X.say('Ines', 'She is going down! I am right outside. Hook on!', 4); save1(3); } const g = s.ship.g.position; t1.set(-11, -3.4, -8); g.lerp(t1, 1 - Math.exp(-1.1 * dt)); g.y += Math.sin(U.time.value * 2) * .01; s.marks = [{ p: g, t: 'Ines', y: 2 }]; X.obj('Get out', 'Grapple to the ship', `${Math.round(s.alt)} m`, clamp((s.alt - 430) / 2500, 0, 1));
    if (Math.random() < dt * 1.6) { boom(v3(rnd(-3, 3), rnd(-4, -1), rnd(-17, 20)), 1.3); kick(.35); } if (s.k > 2 && p.pos.y > IN - 1 && p.pos.z > DOOR && p.pos.z < 6 && !p.fall) { s.useSlot = 0; s.use = { text: 'Grapple to the ship', act: () => { s.use = null; s.fall = 1; new Hook(v3(g.x + 1.4, g.y + .6, g.z), { up: 1.2, t: .95, at: g.clone(), done: () => { hud(false); X.win('Three bags of gold and one very long way down. For them.'); } }); } }; }
  },
  outro(s) {
    const g = s.ship.g.position, p = P(), M = G.map; S = null; let hop = 0; hud(false); const ride = (k, dt) => { g.x -= dt * (5 + k * 9); g.y += dt * (2 + k * 8); p.held = true; p.kneel = .5; p.pos.set(g.x + 1.75, g.y + .5, g.z); p.yaw = p.face = -PI * .4; };
    return [L('You', 'Mind the step.', { t: 3.6, dof: 0, each: (k, dt) => { ride(k, dt); while (hop < 7 && k > hop * .13) { hop++; for (let i = 0; i < 3; i++) boom(v3(rnd(-5, 5), rnd(-7, 1), rnd(-34, 34)), 3.6); audio.play('boom'); } M.root.rotation.x = -k * .1; M.root.position.y = -k * k * 26; }, cam: [[-34, 7, 24], [-44, 11, 20]], look: [[-3, -3, -2], [0, -14, -4]], fov: 58 }), L('Ines', 'Next time, we fly economy.', { t: 3.4, dof: 0, at: () => g, follow: true, each: ride, cam: [[6.5, 2.4, -6], [5.6, 2.2, -5]], look: [[1, 1, 0]], fov: 52 })];
  }
};
