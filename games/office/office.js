{
const { T, mix, css, mat, Batch, M, prop, bot, hand } = OFFICE;
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = matchMedia('(pointer:coarse)').matches;
const STATE = { public: ['Public', '#1c8a4b'], private: ['Private', '#747984'], building: ['In progress', '#1d5fd1'], story: ['Story stage', '#7c4dd6'] };
const WHITE = '#f3f4f4', INK = '#17181c', FONT = 'Overpass, system-ui, sans-serif';
const ANG = { A: 0, B: -Math.PI / 2, C: Math.PI / 2, D: Math.PI }, R = .32, L0 = 13, LEN = 9;
const h = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k.filter(x => x != null)); return e; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const when = s => { const m = /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d:\d\d))?/.exec(s || ''); return m ? +m[3] + ' ' + MON[m[2] - 1] + (m[4] ? ', ' + m[4] : '') : ''; };

// DREX app version: reports come from studios.json on GitHub, numbers from the titan-data and titan-insta branches, jobs and ticks stay on this phone.
const REPO = 'Ferrelldremian/obsa', RAW = 'https://raw.githubusercontent.com/' + REPO + '/', load = (k, d) => { try { return JSON.parse(localStorage.getItem('drex-office-' + k)) ?? d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem('drex-office-' + k, JSON.stringify(v)); return true; } catch { return false; } };
const num = n => Number(n || 0).toLocaleString('en-US'), myt = t => new Date(t + 288e5).toISOString().slice(0, 16);
let LIVE = load('live', {});
let D, G = [], byId = {}, jobs = load('jobs', []), done = load('done', {}), renderer, scene, cam, scene2, cam2, hands, clock = 0, running = false, here = 'lobby', target = null, sheet = null, draft = {};
const me = { x: 0, z: 6.4, yaw: 0, pitch: -.02, vx: 0, vz: 0, bob: 0, step: 0 }, keys = {}, taps = [], rooms = [];

// ---------- places ----------
const toW = (w, x, z) => { const a = ANG[w], c = Math.cos(a), s = Math.sin(a); return [x * c + z * s, -x * s + z * c]; };
const toL = (w, x, z) => { const a = ANG[w], c = Math.cos(a), s = Math.sin(a); return [x * c - z * s, x * s + z * c]; };
const roomL = (g, rx, rz) => [g.side * (2 - rz), g.zc + g.side * rx];               // room to wing
const roomW = (g, rx, rz) => toW(g.wing, ...roomL(g, rx, rz));
const inRoom = (g, x, z) => { const [a, b] = toL(g.wing, x, z); return [(b - g.zc) * g.side, 2 - a * g.side]; };
const roomYaw = g => ANG[g.wing] - g.side * Math.PI / 2;
function free(x, z) {
  if (Math.abs(x) < 8 - R && Math.abs(z) < 8 - R) return Math.hypot(x, z) > 2.35;
  for (const w of D.wings) {
    const [a, b] = toL(w.id, x, z); if (b > -7 || b < -w.end + R) continue;
    if (Math.abs(a) < 2 - R) return true;
    for (const g of w.games) { const [rx, rz] = [(b - g.zc) * g.side, 2 - a * g.side]; if (rz > .5 || rz < -9) continue;
      if (Math.abs(rx) < .9 - R * .7 && rz > -.8) return true;
      if (Math.abs(rx) < 4.42 - R && rz < -.2 - R && rz > -8.8 + R) return !(Math.hypot(rx + 2.9, rz + 2.3) < .8 + R * .6 || (Math.abs(rx) > 2.25 - R && rz < -4 + R * .5 && rz > -6.9 - R * .5));
    }
  }
  return false;
}
function place(x, z) {
  for (const w of D.wings) { const [a, b] = toL(w.id, x, z); if (b < -8 && Math.abs(a) < 11.2) { for (const g of w.games) { const [rx, rz] = inRoom(g, x, z); if (rz < -.2 && Math.abs(rx) < 4.5) return g; } if (Math.abs(a) < 2.3) return w; } }
  return 'lobby';
}

// ---------- canvas pictures ----------
const cv = (w, h2) => { const c = document.createElement('canvas'); c.width = w; c.height = h2; return c; };
const font = (x, s, w = 700) => { x.font = `${w} ${s}px ${FONT}`; };
function fit(x, t, max, s, w = 700) { do font(x, s--, w); while (x.measureText(t).width > max && s > 14); }
function wrap(x, t, max) { const out = []; let l = ''; for (const w of String(t).split(' ')) { if (l && x.measureText(l + ' ' + w).width > max) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; } if (l) out.push(l); return out; }
function para(x, t, px, py, max, size, lh, lines, w = 500) { let L; do { font(x, size, w); L = wrap(x, t, max); if (L.length <= lines) break; size--; } while (size > 18); L.slice(0, lines).forEach((l, i) => x.fillText(l, px, py + i * lh * size)); return py + Math.min(L.length, lines) * lh * size; }
const tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t; };
const cover = (x, i, X, Y, W, H) => { const s = Math.max(W / i.width, H / i.height), w = W / s, h2 = H / s; x.drawImage(i, (i.width - w) / 2, (i.height - h2) / 2, w, h2, X, Y, W, H); };
const flat = t => new T.MeshBasicMaterial({ map: t, toneMapped: false });
const imgs = {}; const img = n => imgs[n] ||= new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = n; });
let atlas, ax, an = 0; const cells = {};
function plate(key, draw) { // one shared picture for all door signs
  if (!cells[key]) { const i = an++, X = i % 4 * 512, Y = (i >> 2) * 128; ax.save(); ax.translate(X, Y); ax.beginPath(); ax.rect(0, 0, 512, 128); ax.clip(); draw(ax); ax.restore(); cells[key] = [X / 2048, 1 - (Y + 128) / 2048, 512 / 2048, 128 / 2048]; } return cells[key];
}
function plateMesh(list) { const p = [], u = [], ix = []; for (const { m, w, h: H, c } of list) { const s = p.length / 3; for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(...new T.Vector3((a - .5) * w, (b - .5) * H, 0).applyMatrix4(m)); u.push(c[0] + c[2] * a, c[1] + c[3] * b); } ix.push(s, s + 1, s + 2, s, s + 2, s + 3); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); return new T.Mesh(g, plateMesh.mat ||= flat(atlas)); }
const doorSign = g => plate(g.id, x => { x.fillStyle = g.color; x.fillRect(0, 0, 512, 128); x.fillStyle = '#fff'; x.fillRect(0, 0, 116, 128); x.fillStyle = INK; x.textAlign = 'center'; font(x, 58, 900); x.fillText(g.no, 58, 86); x.textAlign = 'left'; x.fillStyle = '#fff'; fit(x, g.name, 368, 58, 700); x.fillText(g.name, 132, 84); });

// ---------- building ----------
function buildLobby() {
  const B = new Batch(); B.floor(-8, -8, 8, 8, 0, '#d9dcdc', 3).ceil(-8, -8, 8, 8, 4.6, '#f2f4f4');
  for (const x of [-6, -2, 2, 6]) for (const z of [-6, -2, 2, 6]) B.ceil(x - 1.2, z - 1.2, x + 1.2, z + 1.2, 4.58, '#ffffff', 2);
  B.geo(new T.CylinderGeometry(2, 2, .42, 48), M(0, .21, 0), '#f3f4f4').geo(new T.CylinderGeometry(2.03, 2.03, .1, 48), M(0, .05, 0), INK).geo(new T.TorusGeometry(2, .03, 8, 64), M(0, .42, 0, Math.PI / 2), '#d0212b');
  // big block letters
  const F = { D: ['1110', '1001', '1001', '1001', '1110'], R: ['1110', '1001', '1110', '1010', '1001'], E: ['1111', '1000', '1110', '1000', '1111'], X: ['1001', '1001', '0110', '1001', '1001'] }, s = .175;
  [...'DREX'].forEach((c, i) => F[c].forEach((r, y) => [...r].forEach((v, x) => { if (v === '1') B.box((x + i * 4.7 - 9.05) * s, .42 + (4.5 - y) * s, 0, s * 1.001, s * 1.001, .32, INK); })));
  scene.add(B.mesh());
}
function buildWing(w) {
  const n = w.games.length, K = Math.ceil(n / 2), end = L0 + LEN * K; w.end = end;
  const gr = new T.Group(); gr.rotation.y = ANG[w.id]; scene.add(gr); w.group = gr;
  const B = new Batch(), glass = [], signs = [];
  // lobby side
  B.wallZ(-8, -8, -2, 0, 4.6, 1, WHITE).wallZ(-8, 2, 8, 0, 4.6, 1, WHITE).wallZ(-8, -2, 2, 3.2, 4.6, 1, w.color);
  for (const s of [-1, 1]) B.box(s * 5, .07, -7.98, 6, .14, .05, INK).box(s * 2, 1.6, -8, .12, 3.2, .2, w.color).box(s * 5, 1.95, -7.97, 5.3, 3.08, .05, INK);
  // corridor
  B.floor(-2, -end, 2, -8, 0, '#d6d9d9', 1).ceil(-2, -end, 2, -8, 3.2, '#eff1f1');
  for (let z = 9.5; z < end - 1; z += 3) B.ceil(-.6, -z - .9, .6, -z + .9, 3.19, '#ffffff', 2);
  for (const s of [-1, 1]) { B.floor(s * 1.72 - .07, -end, s * 1.72 + .07, -8, .004, w.color); B.wallX(s * 2, -L0, -8, 0, 3.2, -s, WHITE); B.box(s * 1.98, .07, -10.5, .05, .14, 5, INK); }
  B.wallZ(-end, -2, 2, 0, 3.2, 1, w.color);
  for (let k = 0; k < K; k++) for (const s of [-1, 1]) {
    const g = w.games[k * 2 + (s > 0 ? 1 : 0)], zc = -(L0 + LEN * k + LEN / 2), X = s * 2.1, bx = (y, H, z, d, c = WHITE, kk = 0, t = .2) => B.box(X, y, zc + z, t, H, d, c, kk);
    if (!g) { B.wallX(s * 2, zc - 4.5, zc + 4.5, 0, 3.2, -s, WHITE); B.box(s * 1.98, .07, zc, .05, .14, 9, INK);
      signs.push({ m: M(s * 1.97, 1.9, zc, 0, -s * Math.PI / 2), w: 2.8, h: .7, c: plate('free' + w.id, x => { x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 128); x.strokeStyle = w.color; x.lineWidth = 8; x.strokeRect(4, 4, 504, 120); x.fillStyle = INK; x.textAlign = 'center'; font(x, 44, 700); x.fillText('Free for your next game', 256, 80); }) }); continue; }
    Object.assign(g, { side: s, zc, no: w.id + (k * 2 + (s > 0 ? 2 : 1)) });
    bx(2.8, .8, 0, 9); for (const e of [-1, 1]) { bx(.45, .9, e * 2.7, 3.6); bx(1.65, 1.5, e * 4.2, .6); bx(1.65, 1.5, e * 1.15, .5); bx(.07, .14, e * 2.7, 3.6, INK, 0, .25);
      bx(1.2, 2.4, e * .94, .08, g.color, 0, .3); glass.push([s * 2.1, zc + e * 2.65]); }
    bx(2.42, .08, 0, 1.96, g.color, 0, .3);
    B.box(s * 1.98, 1.35, zc + 1.18, .05, .14, .14, STATE[g.state][1], 2); if (g.you) B.box(s * 1.98, 1.55, zc + 1.18, .05, .14, .14, '#f2a900', 2);
    const c = doorSign(g), y = Math.PI / 2;
    signs.push({ m: M(s * 1.985, 2.82, zc, 0, -s * y), w: 2.2, h: .55, c }, { m: M(s * 1.36, 2.86, zc - s * 0 + 1.6), w: 1.2, h: .3, c }, { m: M(s * 1.36, 2.86, zc + 1.57, 0, Math.PI), w: 1.2, h: .3, c });
    B.box(s * 1.36, 2.86, zc + 1.585, 1.22, .32, .02, g.color);
  }
  gr.add(B.mesh());
  const gg = new Batch(); for (const [x, z] of glass) gg.wallX(x, z - 1.25, z + 1.25, .9, 2.4, 1, '#fff'); const gm = gg.mesh(); gm.material = new T.MeshBasicMaterial({ color: 0xdff0f5, transparent: true, opacity: .13, side: T.DoubleSide, depthWrite: false }); gr.add(gm);
  const y = -7.99; signs.push({ m: M(0, 3.9, y), w: 3.7, h: .925, c: plate('w' + w.id, x => { x.fillStyle = w.color; x.fillRect(0, 0, 512, 128); x.fillStyle = '#fff'; x.textAlign = 'center'; fit(x, w.id + '  ' + w.name, 470, 76, 900); x.fillText(w.id + '  ' + w.name, 256, 88); }) });
  gr.add(plateMesh(signs));
  const c = cv(512, 410), x = c.getContext('2d'); x.fillStyle = w.color; x.fillRect(0, 0, 512, 410); x.fillStyle = '#fff'; x.textAlign = 'center'; font(x, 330, 900); x.fillText(w.id, 256, 320); font(x, 34, 700); x.fillText('End of the corridor', 256, 376);
  const e = new T.Mesh(new T.PlaneGeometry(3.6, 2.88), flat(tex(c))); e.position.set(0, 1.6, -end + .02); gr.add(e);
  // doors and blinds
  for (const g of w.games) {
    const d = new T.Group(); d.position.set(g.side * 2.1, 0, g.zc); d.rotation.y = -g.side * Math.PI / 2; gr.add(d);
    const dm = new T.MeshBasicMaterial({ color: new T.Color(g.color), transparent: true, opacity: .42, side: T.DoubleSide, depthWrite: false });
    g.leaf = [-1, 1].map(e2 => { const m = new T.Mesh(new T.PlaneGeometry(.9, 2.38), dm); m.position.set(e2 * .45, 1.19, 0); d.add(m); const f = new Batch().box(-e2 * .4, 1.19, 0, .05, 2.38, .05, '#f4f5f5').mesh(); m.add(f); f.position.y = -1.19; return m; });
    const b = new Batch().wallZ(-.16, -4.4, 4.4, 0, 3.1, 1, mix(g.color, '#ffffff', g.dark ? .25 : .55)).mesh(); d.add(b); g.blind = b; g.open = 0;
    const [dx, dz] = toW(w.id, g.side * 2, g.zc); g.door = [dx, dz]; const [sx, sz] = roomW(g, 0, -8.9); g.scr = [sx, sz];
  }
}
function buildRoom(g) {
  const gr = new T.Group(); gr.position.set(g.side * 2, 0, g.zc); gr.rotation.y = -g.side * Math.PI / 2; byWing(g.wing).group.add(gr); g.room = gr; gr.updateWorldMatrix(true, true);
  const wall = g.dark ? mix(g.color, '#1c1d22', .82) : mix(g.color, '#f6f6f5', .86), far = g.dark ? mix(g.color, '#0f1013', .72) : mix(g.color, '#ffffff', .12), carpet = g.dark ? mix(g.color, '#17181c', .74) : mix(g.color, '#e9ebeb', .55);
  const B = new Batch(); B.floor(-4.42, -9, 4.42, -.2, 0, carpet).ceil(-4.42, -9, 4.42, -.2, 3.2, g.dark ? '#26272d' : '#f2f3f3').wallZ(-9, -4.42, 4.42, 0, 3.2, 1, far).wallX(-4.42, -9, -.2, 0, 3.2, 1, wall).wallX(4.42, -9, -.2, 0, 3.2, -1, wall);
  B.floor(-1, -8, 1, -.2, .006, mix(carpet, g.dark ? '#000000' : '#ffffff', .3));
  for (const s of [-1, 1]) { B.wallX(s * 4.41, -9, -.2, 0, 1, -s, g.dark ? mix(g.color, '#17181c', .45) : g.color); B.ceil(s * 2.3 - .5, -7.4, s * 2.3 + .5, -1.8, 3.18, g.dark ? mix(g.color, '#ffffff', .72) : '#ffffff', 2);
    // desk with monitor
    B.box(s * 3.05, .74, -5.45, .85, .06, 2.1, g.dark ? '#3b3d45' : '#ffffff').box(s * 3.05, .37, -4.5, .7, .7, .06, '#25272d').box(s * 3.05, .37, -6.4, .7, .7, .06, '#25272d');
    B.box(s * 2.86, 1.12, -5.45, .05, .46, .8, '#22252b').box(s * 2.86, .82, -5.45, .06, .16, .1, '#22252b').box(s * 2.83, 1.12, -5.45, .01, .1, .1, g.color, 2).wallX(s * 2.89, -5.82, -5.08, .92, 1.32, s, '#bfe9ff', 2).box(s * 3.2, .785, -5.45, .16, .03, .5, '#c9ccd2'); }
  B.box(0, 1.76, -8.97, 4.86, 2.8, .06, INK).geo(new T.CylinderGeometry(.62, .7, .72, 40), M(-2.9, .36, -2.3), g.dark ? '#2b2d34' : '#ffffff').geo(new T.TorusGeometry(.62, .025, 8, 48), M(-2.9, .72, -2.3, Math.PI / 2), g.color);
  gr.add(B.mesh());
  const p = prop(g.id); p.position.set(-2.9, .76, -2.3); p.scale.setScalar(.95); gr.add(p); g.model = p;
  g.bots = (g.state === 'building' ? [-1, 1] : [1]).map((s, i) => { const b = bot(g.crew); b.position.set(s * 3.85, 0, -5.45); b.rotation.y = -s * Math.PI / 2; b.userData.i = i; b.userData.base = -s * Math.PI / 2; gr.add(b); return b; });
}
const byWing = id => D.wings.find(w => w.id === id);
function poster(g) { // no screenshot yet: photograph the model on the stand
  const W = 640, H = 400, rt = new T.WebGLRenderTarget(W, H, { samples: 4 }), s = new T.Scene(); s.background = new T.Color().setRGB(...mix(g.color, g.dark ? '#101115' : '#ffffff', g.dark ? .6 : .62));
  const p = prop(g.id); s.add(p, new Batch().floor(-6, -6, 6, 6, 0, mix(g.color, g.dark ? '#101115' : '#ffffff', g.dark ? .5 : .45)).mesh()); const c = new T.PerspectiveCamera(30, W / H, .1, 30); c.position.set(.9, 1.15, 2.7); c.lookAt(0, .5, 0);
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(s, c); const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); renderer.setRenderTarget(null); rt.dispose();
  const o = cv(W, H), x = o.getContext('2d'), d = x.createImageData(W, H); for (let y = 0; y < H; y++) d.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); x.putImageData(d, 0, 0); return o;
}
const waits = g => g.you && done[g.id] !== g.you;
function dress(g) { // screens, only for rooms close by
  const c = cv(1024, 590), t = tex(c), m = new T.Mesh(new T.PlaneGeometry(4.7, 2.708), flat(t)); m.position.set(0, 1.76, -8.93); g.room.add(m); m.userData.open = g;
  const c2 = cv(640, 440), t2 = tex(c2), m2 = new T.Mesh(new T.PlaneGeometry(2.1, 1.444), flat(t2)); m2.position.set(4.38, 1.85, -2.4); m2.rotation.y = -Math.PI / 2; g.room.add(m2); m2.userData.open = g;
  g.view = { m: [m, m2], t: [t, t2], c, c2, n: 0, at: 0, pics: g.pics.length ? null : [poster(g)] };
  if (!g.view.pics) Promise.all(g.pics.map(img)).then(a => { if (!g.view) return; g.view.pics = a.filter(Boolean); paint(g);
    const q = g.view.pics[1]; if (q) { const k = cv(800, 500); cover(k.getContext('2d'), q, 0, 0, 800, 500); const t3 = tex(k), f = new T.Mesh(new T.PlaneGeometry(1.5, .94), flat(t3)); f.position.set(-4.38, 1.85, -7.9); f.rotation.y = Math.PI / 2; g.room.add(f); g.view.m.push(f); g.view.t.push(t3); } });
  paint(g);
}
function strip(g) { for (const m of g.view.m) { g.room.remove(m); m.geometry.dispose(); m.material.dispose(); } g.view.t.forEach(t => t.dispose()); g.view = null; }
function paint(g) {
  const v = g.view; if (!v) return; const x = v.c.getContext('2d'), P = v.pics?.[v.n % (v.pics.length || 1)];
  x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 590); if (P) cover(x, P, 0, 0, 640, 400); else { x.fillStyle = css(mix(g.color, '#ffffff', .4)); x.fillRect(0, 0, 640, 400); }
  x.fillStyle = g.color; x.fillRect(640, 0, 384, 400); x.fillStyle = '#fff'; x.textAlign = 'left'; font(x, 34, 700); x.fillText(g.no + '  ' + g.kind, 668, 58);
  font(x, 60, 900); let y = 128; { let s = 60, L; do { font(x, s, 900); L = wrap(x, g.name, 330); s -= 2; } while ((L.length > 3 || L.some(l => x.measureText(l).width > 332)) && s > 30); for (const l of L) { x.fillText(l, 668, y); y += s * 1.08; } }
  font(x, 32, 700); x.fillText(STATE[g.state][0], 668, 318); font(x, 28, 500); x.fillText('Last work: ' + when(g.at), 668, 360);
  x.fillStyle = INK; para(x, g.did, 28, 454, 968, 38, 1.25, 3, 700);
  const z = v.c2.getContext('2d'), w = waits(g); z.fillStyle = '#fff'; z.fillRect(0, 0, 640, 440); z.fillStyle = INK; z.textAlign = 'left'; font(z, 40, 900); z.fillText('Next', 30, 60); const yy = para(z, g.next, 30, 104, 580, 30, 1.25, w ? 4 : 8);
  if (w) { const top = Math.max(250, yy); z.fillStyle = '#ffdf7a'; z.fillRect(0, top, 640, 440 - top); z.fillStyle = INK; font(z, 34, 900); z.fillText('Waiting for you', 30, top + 50); para(z, g.you, 30, top + 92, 580, 28, 1.22, 3); }
  v.t[0].needsUpdate = v.t[1].needsUpdate = true;
}

// ---------- lobby boards ----------
const boards = [];
function waiting() { const o = [], gr = {}; for (const g of G) if (waits(g)) (gr[g.you] ||= []).push(g); for (const t in gr) o.push({ text: t, games: gr[t] }); return o.sort((a, b) => !!b.games[0].must - !!a.games[0].must || a.games.length - b.games.length || (a.games[0].at > b.games[0].at ? -1 : 1)); }
const openJobs = () => jobs.filter(j => j.status !== 'done');
const BOARD = {
  you: ['Waiting for you', '#f2a900', () => waiting().slice(0, 5).map(w => [w.games.length > 1 ? w.games.length + ' games' : w.games[0].name, w.text])],
  log: ['Latest work', '#d0212b', () => log().slice(0, 7).map(l => [when(l[0]), l[2]])],
  insta: ['Instagram', '#1d5fd1', null],
  visits: ['Visits on Roblox', '#0b7f7a', null],
  jobs: ['Jobs you left', '#7c4dd6', () => openJobs().slice(0, 6).map(j => [byId[j.game]?.name || 'Office', j.text])],
  map: ['Where everything is', '#17181c', null]
};
const log = () => LIVE.log?.length && LIVE.log[0][0] > D.log[0][0].slice(0, 10) ? LIVE.log : D.log;
const visits = () => { const L = LIVE.stats?.games || []; return { at: LIVE.stats?.at, n: L.length, total: L.reduce((s, g) => s + g.visits, 0), now: L.reduce((s, g) => s + g.playing, 0), rows: L.filter(g => g.visits).sort((a, b) => b.visits - a.visits) }; };
const insta = () => (LIVE.ig?.accounts || []).map(a => { const d = (a.daily || []).slice(-7), p = (a.posts || []).filter(p => LIVE.ig.at - p.at < 28 * 864e5).sort((x, y) => y.views - x.views)[0]; return { name: a.name, fans: a.followers, week: d.reduce((s, x) => s + x.v, 0), days: d.length, best: p }; });
function drawBoard(b) {
  const x = b.c.getContext('2d'), [title, col, rows] = BOARD[b.k]; x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 590); x.fillStyle = col; x.fillRect(0, 0, 1024, 96); x.fillStyle = b.k === 'you' ? INK : '#fff'; x.textAlign = 'left'; fit(x, title, 960, 52, 900); x.fillText(title, 32, 66);
  if (b.k === 'map') { x.save(); x.translate(262, 98); drawMap(x, 492, false); x.restore(); font(x, 26, 700); x.fillStyle = INK; Object.values(STATE).forEach(([n, c], i) => { x.fillStyle = c; x.fillRect(32, 150 + i * 48, 26, 26); x.fillStyle = INK; x.fillText(n, 70, 172 + i * 48); }); }
  else if (b.k === 'visits' || b.k === 'insta') { x.fillStyle = INK; const v = visits(), I = insta(), off = b.k === 'visits' ? !v.n : !I.length;
    if (off) para(x, 'No numbers yet. They load when you are online.', 32, 170, 950, 40, 1.25, 3);
    else if (b.k === 'visits') { const s = num(v.total); font(x, s.length > 5 ? 130 : 180, 900); x.fillText(s, 32, 270); const tx = 60 + x.measureText(s).width; font(x, 38, 700); x.fillText('visits on ' + v.n + ' public games', tx, 205); x.fillText(v.now ? num(v.now) + ' playing now' : 'Nobody playing now', tx, 255); let y = 325; const T3 = v.rows.slice(0, 3), m = T3[0]?.visits || 1; for (const g of T3) { fit(x, g.name, 330, 34, 700); x.fillStyle = INK; x.fillText(g.name, 32, y + 30); x.fillStyle = col; x.fillRect(380, y, g.visits / m * 480, 40); x.fillStyle = INK; font(x, 34, 700); x.fillText(num(g.visits), 396 + g.visits / m * 480, y + 32); y += 58; } const z = v.n - v.rows.length; if (z) { font(x, 34, 700); x.fillText(z + ' games have no visits yet', 32, y + 32); } font(x, 26, 500); x.fillStyle = '#5d616b'; x.fillText('Counted by Roblox, ' + when(myt(v.at)), 32, 566); }
    else { I.forEach((a, i) => { const y = 160 + i * 208; x.fillStyle = INK; font(x, 40, 900); x.fillText('@' + a.name, 32, y); font(x, 96, 900); const s = num(a.week); x.fillText(s, 32, y + 92); const w = 50 + x.measureText(s).width; font(x, 30, 700); x.fillText('views in ' + a.days + ' days', w, y + 56); x.fillText(num(a.fans) + ' followers', w, y + 92); if (a.best) { x.fillStyle = '#5d616b'; const t = 'Best this month: ' + num(a.best.views) + ', ' + a.best.hook; fit(x, t, 955, 28, 500); x.fillText(t, 32, y + 134); } if (!i) { x.fillStyle = '#dfe1e4'; x.fillRect(32, y + 158, 960, 2); } }); font(x, 26, 500); x.fillStyle = '#5d616b'; x.textAlign = 'right'; x.fillText('Checked ' + when(myt(LIVE.ig.at)), 992, 574); x.textAlign = 'left'; } }
  else { const L = rows(); let y = 146; if (!L.length) { x.fillStyle = INK; para(x, b.k === 'jobs' ? 'Nothing here yet. Walk into a studio, open its screen and leave a job.' : 'Nothing. All done!', 32, 170, 950, 40, 1.25, 4); }
    const two = b.k === 'you' || b.k === 'jobs', st = two ? 90 : 62; for (const [a, t] of L) { x.fillStyle = '#5d616b'; if (two) { font(x, 28, 700); x.fillText(a, 32, y - 10); x.fillStyle = INK; font(x, 32, 700); let s = t; while (x.measureText(s).width > 955) s = s.slice(0, -2); x.fillText(s === t ? t : s.trimEnd() + '…', 32, y + 28); } else { fit(x, a, 210, 32, 700); x.fillText(a, 32, y + 14); x.fillStyle = INK; fit(x, t, 740, 34, 700); x.fillText(t, 262, y + 14); } x.fillStyle = '#dfe1e4'; x.fillRect(32, y + st - 44 + (two ? 0 : 0), 960, 2); y += st; } }
  b.t.needsUpdate = true;
}
function buildBoards() {
  const put = (w, s, k) => { const c = cv(1024, 590), t = tex(c), m = new T.Mesh(new T.PlaneGeometry(5.1, 2.94), flat(t)); m.position.set(s * 5, 1.95, -7.93); byWing(w).group.add(m); const b = { k, c, t, m, pos: toW(w, s * 5, -7.9) }; m.userData.open = b; boards.push(b); drawBoard(b); };
  put('A', -1, 'you'); put('A', 1, 'log'); put('B', -1, 'insta'); put('B', 1, 'visits'); put('C', 1, 'jobs'); put('C', -1, 'map');
  for (const [s, p, id] of D.posters.map((q, i) => [i ? 1 : -1, ...q])) img(p).then(i => { if (!i) return; const c = cv(800, 463); cover(c.getContext('2d'), i, 0, 0, 800, 463); const m = new T.Mesh(new T.PlaneGeometry(5.1, 2.94), flat(tex(c))); m.position.set(s * 5, 1.95, -7.93); byWing('D').group.add(m); m.userData.open = byId[id]; });
}
const refresh = () => { boards.forEach(drawBoard); G.forEach(paint); };

// ---------- plan of the floor ----------
let mapHits = [];
function drawMap(x, S, live, H = S) {
  const max = Math.max(...D.wings.map(w => w.end)) + 2, k = S / 2 / max, C = S / 2, Cy = H === S ? C : (byWing('A').end + 3) * k; mapHits = live ? [] : mapHits; const box = (w, x0, z0, x1, z1) => { const a = toW(w, x0, z0), b = toW(w, x1, z1); return [C + Math.min(a[0], b[0]) * k, Cy + Math.min(a[1], b[1]) * k, Math.abs(a[0] - b[0]) * k, Math.abs(a[1] - b[1]) * k]; };
  x.fillStyle = live ? '#f1f2f2' : '#fff'; x.fillRect(0, 0, S, H); x.fillStyle = '#d5d8da'; x.fillRect(C - 8 * k, Cy - 8 * k, 16 * k, 16 * k); x.textAlign = 'center';
  for (const w of D.wings) { x.fillStyle = w.color; x.fillRect(...box(w.id, -2, -w.end, 2, -8)); for (const g of w.games) { const r = box(w.id, g.side * 2.3, g.zc - 4.2, g.side * 10.8, g.zc + 4.2); x.fillStyle = STATE[g.state][1]; x.fillRect(...r); if (waits(g)) { x.fillStyle = '#f2a900'; x.fillRect(r[0], r[1], r[2] * .3, r[3] * .3); } x.fillStyle = '#fff'; font(x, r[2] * .4, 700); x.fillText(g.no, r[0] + r[2] / 2 + (waits(g) ? r[2] * .04 : 0), r[1] + r[3] * .68); if (live) mapHits.push([r, g]); } }
  if (live) { x.save(); x.translate(C + me.x * k, Cy + me.z * k); x.rotate(-me.yaw); x.fillStyle = INK; x.beginPath(); x.moveTo(0, -4.5 * k); x.lineTo(3 * k, 3.5 * k); x.lineTo(-3 * k, 3.5 * k); x.fill(); x.restore(); }
}

// ---------- the text side ----------
const body = $('body');
function openSheet(kind, ...k) { sheet = kind; body.replaceChildren(...k); $('sheet').hidden = false; $('sheet').scrollTop = 0; $('act').hidden = true; if (document.pointerLockElement) document.exitPointerLock(); for (const q in keys) keys[q] = 0; stickEnd(); $('x').focus({ preventScroll: true }); snd('click'); }
function closeSheet() { sheet = null; $('sheet').hidden = true; $('view').focus({ preventScroll: true }); }
const nm = g => g.no + ' ' + g.name;
const LINK = j => { const g = byId[j.game], q = `${g.name}: ${j.text}\n\n` + (g.repo === 'roblox' ? "This is for one of my Roblox games in this repo. Start from the latest main and read roblox-games/README.md (roblox/README.md for Vaultbreakers, roblox-games/five/README.md for the small games). Pushing to main can publish the live game, so check the code carefully first. Never break players' saved data. Keep it smooth on phones." : "This is for the DREX app or website (this repo). Start from the latest main. If the app itself changes, raise the version in phone.js (APP_V), sw.js (cache name) and index.html (?v=). Test at phone size, then push to main.") + " Don't use anything that costs money. When it's done, update this game's report in games/office/studios.json (did, next, you, state, at in Malaysia time) so my Game Office shows it. That file is public, so nothing private goes in it. Finish with a short summary in plain words."; return `https://claude.ai/code/new?q=${encodeURIComponent(q)}&repo=${encodeURIComponent(REPO)}&branch=main`; };
const keepJobs = () => { boards.filter(b => b.k === 'jobs').forEach(drawBoard); return save('jobs', jobs); };
function jobRow(j, redraw, name) {
  const g = byId[j.game], tools = h('span', { className: 'jt' }), rm = h('button', { textContent: 'Remove' }); rm.onclick = () => { jobs = jobs.filter(x => x !== j); keepJobs(); redraw(); };
  if (g?.repo) tools.append(h('a', { className: 'lnk', href: LINK(j), target: '_blank', rel: 'noopener', textContent: 'Send to Claude' })); else if (g) { const c = h('button', { textContent: 'Copy' }); c.onclick = async () => { try { await navigator.clipboard.writeText(g.name + ': ' + j.text); c.textContent = 'Copied'; } catch { c.textContent = 'Copy failed'; } }; tools.append(c); } tools.append(rm);
  return h('div', { className: 'job' }, h('span', { className: 'jx' }, name ? h('b', { textContent: (g?.name || 'Office') + ': ' }) : null, j.text), tools);
}
function jobBox(g) {
  const box = h('div', { className: 'in' }), list = h('div'), ta = h('textarea', { id: 'jobText', placeholder: 'Example: add a snow level', value: draft[g.id] || '' }), note = h('p', { className: 'mut', role: 'status', textContent: g.repo ? 'Jobs stay on this phone until you send them.' : 'This game is not in the app\'s code yet, so copy the job into its own chat.' });
  ta.oninput = () => { draft[g.id] = ta.value; };
  const draw = () => list.replaceChildren(...openJobs().filter(j => j.game === g.id).map(j => jobRow(j, draw))); draw();
  const b = h('button', { className: 'big', id: 'jobSave', textContent: 'Leave on the desk' });
  b.onclick = () => { const text = ta.value.trim(); if (!text) { note.textContent = 'Write the job first.'; ta.focus(); return; } jobs = [{ game: g.id, text: text.slice(0, 1500), at: Date.now() }, ...jobs].slice(0, 60); if (!keepJobs()) { jobs.shift(); note.textContent = 'This phone could not save it. Your text is still here.'; return; } ta.value = ''; delete draft[g.id]; note.textContent = g.repo ? 'It is on the desk. Press Send to Claude to start it.' : 'It is on the desk.'; draw(); };
  box.append(h('h3', { textContent: 'Leave a job' }), list, ta, b, note); return box;
}
function studio(g) {
  const k = []; k.push(h('div', { className: 'strip' }, ...(g.pics.length ? g.pics.map((p, i) => h('img', { src: p, alt: g.name + ', picture ' + (i + 1) })) : [h('img', { src: poster(g).toDataURL('image/jpeg', .85), alt: 'Model of ' + g.name })])));
  const w = h('div', { className: 'in' }); w.append(h('h2', { textContent: g.name }), h('p', { textContent: g.about }), h('p', {}, Object.assign(h('span', { className: 'pill', textContent: STATE[g.state][0] }), { style: 'background:' + STATE[g.state][1] }), h('span', { className: 'mut', textContent: g.no + ', ' + g.kind + (g.pics.length ? '' : '. No screenshot yet') })));
  const st = LIVE.stats?.games?.find(x => x.name === g.name); if (st) w.append(h('p', { className: 'mut', textContent: num(st.visits) + (st.visits === 1 ? ' visit' : ' visits') + ' on Roblox, ' + (st.playing ? num(st.playing) + ' playing now' : 'nobody playing now') }));
  if (g.url) w.append(h('a', { className: 'big', href: g.url, target: '_blank', rel: 'noopener', textContent: g.kind === 'Roblox' ? 'Open on Roblox' : 'Play' }));
  else if (g.kind === 'Browser') w.append(h('p', { className: 'mut', textContent: 'This one is still a private page. Open it from your Claude artifacts.' }));
  if (g.you) { const y = h('div', { className: 'you' }), draw = () => { const w2 = waits(g), b = h('button', { className: 'lnk', textContent: w2 ? 'I did this' : 'Not done after all' }); b.onclick = () => { if (w2) done[g.id] = g.you; else delete done[g.id]; save('done', done); draw(); refresh(); }; y.replaceChildren(h('h3', { textContent: w2 ? 'Waiting for you' : 'You did this' }), h('p', { textContent: g.you }), b); }; draw(); w.append(y); }
  w.append(h('h3', { textContent: 'Latest report, ' + when(g.at) }), h('p', { textContent: g.did }), h('h3', { textContent: 'Next' }), h('p', { textContent: g.next }), h('h3', { textContent: 'Who works on it' }), h('p', { textContent: g.crew })); k.push(w, jobBox(g)); openSheet(g, ...k);
}
function board(b) {
  const w = h('div', { className: 'in' }), [title] = BOARD[b.k]; w.append(h('h2', { textContent: title })); const line = (a, t) => h('div', { className: 'tl' }, h('b', { textContent: a }), h('span', { textContent: t }));
  if (b.k === 'map') return directory();
  if (b.k === 'insta') { const I = insta(); if (!I.length) w.append(h('p', { textContent: 'No numbers yet. They load when you are online.' })); else w.append(h('p', { className: 'mut', textContent: 'Checked once a day. Last time: ' + when(myt(LIVE.ig.at)) + '.' })); for (const a of I) { w.append(h('h3', { textContent: '@' + a.name }), line(num(a.week), 'views in the last ' + a.days + ' counted days'), line(num(a.fans), 'followers')); if (a.best) w.append(h('div', { className: 'tl' }, h('b', { textContent: num(a.best.views) }), /^https:/.test(a.best.url) ? h('a', { href: a.best.url, target: '_blank', rel: 'noopener', textContent: 'Best this month: ' + a.best.hook }) : h('span', { textContent: a.best.hook }))); } }
  if (b.k === 'visits') { const v = visits(); if (!v.n) w.append(h('p', { textContent: 'No numbers yet. They load when you are online.' })); else { w.append(h('p', { textContent: num(v.total) + ' visits in all on ' + v.n + ' public games. Counted by Roblox, ' + when(myt(v.at)) + '.' })); for (const g of v.rows) w.append(line(num(g.visits), g.name)); if (v.n > v.rows.length) w.append(line('0', 'Each of the other ' + (v.n - v.rows.length) + ' games')); } }
  if (b.k === 'log') for (const l of log()) { const q = byId[l[1]], r = h(q ? 'button' : 'div', { className: 'row', style: 'grid-template-columns:minmax(0,1fr) auto' }, h('span', { textContent: l[2] }), h('i', { textContent: when(l[0]), style: '--c:' + (q?.color || '#747984') })); if (q) r.onclick = () => studio(q); w.append(r); }
  if (b.k === 'you') { const L = waiting(); if (!L.length) w.append(h('p', { textContent: 'Nothing. All done!' })); for (const x of L) { const y = h('div', { className: 'you' }, h('p', { textContent: x.text })); for (const g of x.games) { const q = h('button', { className: 'lnk', textContent: g.name, style: 'margin-right:16px' }); q.onclick = () => studio(g); y.append(q); } w.append(y); } }
  if (b.k === 'jobs') { const box = h('div'), draw = () => box.replaceChildren(...(openJobs().length ? openJobs().map(j => jobRow(j, draw, true)) : [h('p', { textContent: 'Nothing here yet. Open a studio and leave a job there.' })])); draw(); w.append(box, h('p', { className: 'mut', textContent: 'Jobs stay on this phone until you send them.' })); }
  openSheet(b, w);
}
function directory() {
  const c = h('canvas', { id: 'map', width: 920, height: 580 }), w = h('div', { className: 'in' }), s = h('input', { type: 'search', id: 'find', placeholder: 'Find a game', ariaLabel: 'Find a game' }), list = h('div'); drawMap(c.getContext('2d'), 920, true, 580);
  c.onclick = e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 920, y = (e.clientY - r.top) / r.height * 580; const q = mapHits.find(([b]) => x > b[0] && x < b[0] + b[2] && y > b[1] && y < b[1] + b[3]); if (q) go(q[1]); };
  const draw = () => { const f = s.value.trim().toLowerCase(), o = []; for (const wg of D.wings) { const L = wg.games.filter(g => !f || (g.name + ' ' + g.kind + ' ' + STATE[g.state][0] + ' ' + g.no).toLowerCase().includes(f)); if (!L.length) continue; o.push(h('h3', { textContent: wg.id + ', ' + wg.name })); for (const g of L) { const r = h('button', { className: 'row' }, h('b', { textContent: g.no, style: 'background:' + g.color }), h('span', { textContent: g.name }), h('i', { style: '--c:' + STATE[g.state][1] }, STATE[g.state][0], waits(g) ? h('em', { textContent: '!', title: 'Waiting for you' }) : null)); r.onclick = () => go(g); o.push(r); } } list.replaceChildren(...(o.length ? o : [h('p', { textContent: 'No game with that name.' })])); }; s.oninput = draw; draw();
  const lob = h('button', { className: 'big alt', textContent: 'Go to the lobby' }); lob.onclick = () => go(null); w.append(h('h2', { textContent: 'Choose a studio' }), h('p', { className: 'mut', textContent: 'Tap a room on the plan or a name. The arrow is you. Yellow means something waits for you.' }), s, list, lob); openSheet('dir', c, w);
}
function go(g) { // jump there
  if (!renderer) return studio(g); closeSheet(); $('fade').classList.add('on'); snd('door'); setTimeout(() => { if (g) { [me.x, me.z] = roomW(g, 0, innerWidth < innerHeight ? -1.5 : -3.4); me.yaw = roomYaw(g); } else { me.x = 0; me.z = 6.4; me.yaw = 0; } me.pitch = 0; me.vx = me.vz = 0; for (let i = 0; i < 6; i++) rooms_(true); $('fade').classList.remove('on'); }, calm ? 0 : 240);
}
const openAny = o => o.k ? board(o) : studio(o);

// ---------- sound ----------
let ac, on = true, hum; function snd(k) {
  if (!ac || !on) return; const t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination); const noise = (f, d, v, q = 1) => { const s = ac.createBufferSource(); s.buffer = snd.n ||= (() => { const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; return b; })(); const F = ac.createBiquadFilter(); F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; s.connect(F).connect(g); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.start(t, Math.random() * .5, d); };
  if (k === 'step') noise(260 + Math.random() * 120, .09, .22); if (k === 'door') noise(900, .34, .1, .7); if (k === 'type') noise(2600 + Math.random() * 1200, .025, .05, 3); if (k === 'click') { const o = ac.createOscillator(); o.frequency.value = 620; o.connect(g); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.0001, t + .09); o.start(t); o.stop(t + .1); }
}
function audio() { try { ac = new (window.AudioContext || window.webkitAudioContext)(); hum = ac.createGain(); hum.gain.value = .012; for (const f of [100, 200.6]) { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(hum); o.start(); } hum.connect(ac.destination); } catch { ac = null; } }

// ---------- moving ----------
let stick = null, look = null, k0 = [0, 0];
const stickEnd = () => { stick = null; k0 = [0, 0]; const s = $('stick'); s.style.cssText = ''; s.firstChild.style.transform = ''; };
function controls() {
  const v = $('view');
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) return closeSheet(); if (sheet || !running || /INPUT|TEXTAREA/.test(e.target.tagName)) return; keys[e.code] = 1; if ((e.code === 'KeyE' || e.code === 'Enter') && target && e.target.tagName !== 'BUTTON') { e.preventDefault(); openAny(target); } if (e.code === 'KeyM') directory(); if (/Arrow|Space/.test(e.code)) e.preventDefault(); });
  addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const q in keys) keys[q] = 0; });
  v.addEventListener('pointerdown', e => { if (!running) return; if (sheet) return closeSheet(); v.focus({ preventScroll: true }); try { v.setPointerCapture(e.pointerId); } catch {} const p = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now() };
    if (e.pointerType !== 'mouse' && !stick && e.clientX < innerWidth * .45 && e.clientY > innerHeight * .4) { stick = p; const s = $('stick'); s.style.left = e.clientX - 56 + 'px'; s.style.top = e.clientY - 56 + 'px'; s.style.bottom = 'auto'; } else if (!look) look = p;
    if (e.pointerType === 'mouse' && !document.pointerLockElement) { try { v.requestPointerLock()?.catch?.(() => {}); } catch {} } });
  addEventListener('pointermove', e => {
    if (document.pointerLockElement === v) { turn(e.movementX, e.movementY, .0022); return; }
    if (stick?.id === e.pointerId) { let x = e.clientX - stick.x0, y = e.clientY - stick.y0, d = Math.hypot(x, y), m = Math.min(1, 48 / (d || 1)); x *= m; y *= m; k0 = [x / 48, y / 48]; $('stick').firstChild.style.transform = `translate(${x}px,${y}px)`; }
    else if (look?.id === e.pointerId) { turn(e.clientX - look.x, e.clientY - look.y, e.pointerType === 'mouse' ? .004 : .0062); look.x = e.clientX; look.y = e.clientY; } });
  const up = e => { for (const p of [stick, look]) if (p?.id === e.pointerId) { if (e.type === 'pointerup' && performance.now() - p.t < 320 && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 9) tap(e); if (p === stick) stickEnd(); else look = null; } };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function turn(x, y, s) { me.yaw -= x * s; me.pitch = Math.max(-1.2, Math.min(1.2, me.pitch - y * s)); }
const ray = new T.Raycaster();
function tap(e) { const c = document.pointerLockElement ? [0, 0] : [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; ray.setFromCamera({ x: c[0], y: c[1] }, cam); ray.far = 16; const L = boards.map(b => b.m); for (const g of G) if (g.view && g.room.visible) L.push(...g.view.m.slice(0, 2)); scene.traverse(o => { if (o.userData.open && !L.includes(o)) L.push(o); }); const q = ray.intersectObjects(L.filter(o => o.parent?.visible), false)[0]; if (q) { const p = q.point, n = 24; for (let i = 1; i < n; i++) { const x = me.x + (p.x - me.x) * i / n, z = me.z + (p.z - me.z) * i / n; const a = place(x, z), b = q.object.userData.open; if (b.k ? a !== 'lobby' && i < n - 1 : a !== b && a.zc) return; } openAny(q.object.userData.open); } }

// ---------- every frame ----------
let drawAt = 0, dressed = [];
function rooms_(now) {
  let build = null, bd = 1e9; for (const g of G) { const dd = Math.hypot(me.x - g.door[0], me.z - g.door[1]), [rx, rz] = inRoom(g, me.x, me.z), see = here === g || (Math.abs(rx) < 13.5 && rz > -9 && rz < 14 && (here === 'lobby' ? false : true)) || dd < 7; g.near = dd; if (see && !g.room && dd < bd) { bd = dd; build = g; } if (g.room) { g.room.visible = see; g.blind.visible = !see; if (see && !g.view && dd < 10 && (now || clock - drawAt > .12)) { drawAt = clock; dress(g); dressed.push(g); } } }
  if (build) buildRoom(build); if (dressed.length > 7) { const o = dressed.filter(g => !g.room.visible || g.near > 12).sort((a, b) => b.near - a.near)[0]; if (o) { strip(o); dressed.splice(dressed.indexOf(o), 1); } }
}
let last = 0, slow = 0, pr = 1;
function frame(t) {
  requestAnimationFrame(frame); if (document.hidden) { last = t; return; } const raw = (t - last) / 1000; last = t; const dt = Math.min(.05, raw || .016); tick(dt); draw_();
  if (raw > .03 && raw < .5) { if (++slow > 45 && pr > 1) { pr = Math.max(1, pr - .35); renderer.setPixelRatio(pr); size(); slow = 0; } } else if (slow) slow -= .5;
}
function tick(dt) {
  clock += dt; const was = here;
  if (running && !sheet) {
    const f = (keys.KeyW || keys.ArrowUp || 0) - (keys.KeyS || keys.ArrowDown || 0) - k0[1], s = (keys.KeyD || 0) - (keys.KeyA || 0) + k0[0]; me.yaw += ((keys.ArrowLeft || 0) - (keys.ArrowRight || 0)) * 2.2 * dt;
    const n = Math.max(1, Math.hypot(f, s)), sp = keys.ShiftLeft || keys.ShiftRight ? 8.4 : Math.hypot(k0[0], k0[1]) > .95 ? 6 : 4.9, sn = Math.sin(me.yaw), cs = Math.cos(me.yaw), tx = (-sn * f + cs * s) / n * sp, tz = (-cs * f - sn * s) / n * sp, a = 1 - Math.exp(-dt * 11); me.vx += (tx - me.vx) * a; me.vz += (tz - me.vz) * a;
    const nx = me.x + me.vx * dt, nz = me.z + me.vz * dt; if (free(nx, me.z)) me.x = nx; else me.vx = 0; if (free(me.x, nz)) me.z = nz; else me.vz = 0;
    const v = Math.hypot(me.vx, me.vz); me.bob += v * dt * 1.75; if (Math.floor(me.bob / Math.PI) !== me.step) { me.step = Math.floor(me.bob / Math.PI); if (v > 1) snd('step'); }
  } else if (!running) { me.pitch = -.3; if (!calm) me.yaw = Math.sin(clock * .16) * .3; }
  here = place(me.x, me.z); if (here !== was) $('where').textContent = here === 'lobby' ? 'Lobby' : here.zc ? nm(here) : here.id + ', ' + here.name;
  rooms_();
  for (const g of G) { const w = g.near < 2.9 ? 1 : 0; if (w !== g.want) { if (running && g.want !== undefined) snd('door'); g.want = w; } if (g.open !== w) { g.open += Math.max(-dt * 3.4, Math.min(dt * 3.4, w - g.open)); g.leaf[0].position.x = -.45 - .86 * g.open; g.leaf[1].position.x = .45 + .86 * g.open; }
    if (g.room?.visible) { if (!calm) g.model.rotation.y = clock * .5; const [rx, rz] = inRoom(g, me.x, me.z); for (const b of g.bots) { const u = b.userData, busy = g.state === 'building', dx = rx - b.position.x, dz = rz - b.position.z; let y = Math.atan2(dx, dz) - u.base; y = Math.atan2(Math.sin(y), Math.cos(y)); const look2 = Math.hypot(dx, dz) < 4.2 && Math.abs(y) < 1.5; u.head.rotation.y += ((look2 ? y : busy ? 0 : Math.sin(clock * .5 + u.i) * .3) - u.head.rotation.y) * Math.min(1, dt * 5); u.head.rotation.x = look2 ? 0 : busy ? .16 : .05 + Math.sin(clock * .9) * .04; const ty = busy && !look2 && !calm ? 1 : 0; u.l.rotation.x = .02 + ty * Math.sin(clock * 17 + u.i) * .1; u.r.rotation.x = .02 + ty * Math.sin(clock * 21 + 2) * .1; if (ty && here === g && Math.random() < dt * 9) snd('type'); }
      if (here === g && g.view?.pics?.length > 1 && clock - g.view.at > 5) { if (g.view.at) { g.view.n++; paint(g); } g.view.at = clock; } } }
  // what is in front of me
  let best = null; if (running && !sheet) { const fx = -Math.sin(me.yaw), fz = -Math.cos(me.yaw), see = (p, r) => { const x = p[0] - me.x, z = p[1] - me.z, d = Math.hypot(x, z); return d < r && (x * fx + z * fz) / d > .72; }; if (here.zc) { if (see(here.scr, 8)) best = here; } else if (here === 'lobby') { let d = 9; for (const b of boards) { const q = Math.hypot(b.pos[0] - me.x, b.pos[1] - me.z); if (q < d && see(b.pos, 5.4)) { d = q; best = b; } } } }
  if (best !== target || (best && $('act').hidden)) { target = best; const a = $('act'); a.hidden = !best; if (best) { const n = best.k ? BOARD[best.k][0] : 'Read the report'; a.replaceChildren(...(touch ? [] : [h('kbd', { textContent: 'E' })]), n); } }
}
function draw_() {
  const v = calm ? 0 : Math.min(1, Math.hypot(me.vx, me.vz) / 5), b = Math.sin(me.bob * 2 / 2) * v; cam.position.set(me.x, 1.62 + Math.abs(Math.cos(me.bob)) * .045 * v, me.z); cam.rotation.set(me.pitch, me.yaw, b * .004);
  const hw = Math.tan(cam2.fov * Math.PI / 360) * .66 * cam2.aspect, ox = Math.min(.36, hw * .72); hands[0].position.set(-ox, -.3 + Math.sin(me.bob) * .035 * v, -.56 + Math.cos(me.bob) * .06 * v); hands[1].position.set(ox, -.3 - Math.sin(me.bob) * .035 * v, -.56 - Math.cos(me.bob) * .06 * v); const hs = cam2.aspect < 1 ? .56 : .8; hands[0].scale.setScalar(hs); hands[1].scale.setScalar(hs); hands[0].rotation.set(.3, -.16, .1); hands[1].rotation.set(.3, .16, -.1);
  renderer.clear(); renderer.render(scene, cam); if (running) { renderer.clearDepth(); renderer.render(scene2, cam2); }
}
function size() { const w = innerWidth, H = innerHeight; if (!w || !H) return; renderer.setSize(w, H, false); cam.aspect = cam2.aspect = w / H; cam.fov = w < H ? 82 : 66; cam2.fov = w < H ? 66 : 56; cam.updateProjectionMatrix(); cam2.updateProjectionMatrix(); }

// ---------- start ----------
async function fresh() { // newest reports, numbers and commits. Whatever does not load keeps what was there
  const get = async (u, ms = 9000) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(u, { signal: c.signal, cache: 'no-store' }); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(t); } }, m = Date.now() / 6e4 | 0;
  await Promise.all([
    get(RAW + 'main/games/office/studios.json?t=' + m).then(n => { if (!(n.at > D.at)) return; for (const x of n.games || []) { const g = byId[x.id]; if (!g) continue; for (const k of ['did', 'next', 'you', 'at', 'url']) if (typeof x[k] === 'string') g[k] = x[k]; if (STATE[x.state]) g.state = x.state; } if (Array.isArray(n.log) && n.log.length) D.log = n.log; D.at = n.at; }).catch(() => {}),
    get(RAW + 'titan-data/stats.json?t=' + m).then(s => { if (Array.isArray(s.games)) LIVE.stats = s; }).catch(() => {}),
    get(RAW + 'titan-insta/insta.json?t=' + m).then(s => { if (Array.isArray(s.accounts)) LIVE.ig = s; }).catch(() => {}),
    Date.now() - (LIVE.logAt || 0) < 9e5 ? 0 : get('https://api.github.com/repos/' + REPO + '/commits?sha=main&per_page=60').then(L => { const names = [...G].sort((a, b) => b.name.length - a.name.length); LIVE.log = L.map(c => { let t = c.commit.message.split('\n')[0]; if (/^(posted|merge|shorts:|new captions|notes)/i.test(t)) return 0; t = t.replace(/\s*\[[^\]]*\]/g, '').replace(/\s*\(v\d+\)/, '').replace(/^v\d+: /, ''); const g = names.find(g => t.toLowerCase().includes(g.name.toLowerCase().replace(/!$/, ''))), cut = s => s.length > 52 ? s.slice(0, 52).replace(/\s+\S*$/, '') + '…' : s, s = t.split(/: |\. |, /)[0]; return [myt(Date.parse(c.commit.committer.date)), g?.id || '', g || s.length > 14 ? cut(s) : cut(t)]; }).filter(Boolean).slice(0, 25); LIVE.logAt = Date.now(); }).catch(() => {})
  ]);
  save('live', LIVE); refresh();
}
function enter() { running = true; if (me.pitch < -.25) me.pitch = 0; $('start').hidden = true; for (const i of ['top', 'dot']) $(i).hidden = false; $('stick').hidden = !touch; const hp = $('help'); hp.hidden = touch; hp.textContent = 'W A S D to walk, Shift to run, mouse to look, E to open, M for the plan'; setTimeout(() => hp.hidden = true, 12000); }
async function boot(state) {
  D = await (await fetch('office/studios.json')).json(); G = D.games; for (const g of G) byId[g.id] = g; for (const w of D.wings) w.games = G.filter(g => g.wing === w.id);
  $('intro').textContent = `${G.length} games, each with its own studio. Walk in and read the latest report.`;
  await Promise.race([Promise.all([500, 700, 900].map(w => document.fonts.load(`${w} 40px Overpass`))), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
  $('dir').onclick = () => sheet ? closeSheet() : directory(); $('x').onclick = closeSheet; $('act').onclick = () => target && openAny(target); $('snd').onclick = e => { on = !on; e.currentTarget.textContent = on ? 'Sound on' : 'Sound off'; e.currentTarget.setAttribute('aria-pressed', on); if (hum) hum.gain.value = on ? .012 : 0; };
  try { renderer = new T.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); } catch { renderer = null; }
  if (!renderer) { let n; for (const w of D.wings) { n = 0; for (const g of w.games) { g.no = w.id + ++n; g.side = n % 2 ? -1 : 1; g.zc = -(L0 + LEN * (Math.ceil(n / 2) - .5)); } w.end = L0 + LEN * Math.ceil(n / 2); } $('intro').textContent = '3D does not work in this browser, so here is the list with every report.'; $('go').disabled = false; $('go').textContent = 'Open the list'; $('go').onclick = () => { $('start').hidden = true; $('top').hidden = false; directory(); }; fresh(); return; }
  pr = Math.min(devicePixelRatio || 1, 2); renderer.setPixelRatio(pr); renderer.autoClear = false; renderer.setClearColor(0xe9ebea);
  scene = new T.Scene(); cam = new T.PerspectiveCamera(66, 1, .06, 130); cam.rotation.order = 'YXZ'; scene2 = new T.Scene(); cam2 = new T.PerspectiveCamera(56, 1, .02, 5); hands = [hand(-1), hand(1)]; hands.forEach(m => { m.scale.setScalar(.8); scene2.add(m); });
  const c = cv(2048, 2048); ax = c.getContext('2d'); atlas = tex(c); D.wings.forEach(buildWing); atlas.needsUpdate = true; buildLobby(); buildBoards(); size(); addEventListener('resize', size); new ResizeObserver(size).observe(document.documentElement); controls();
  if (state?.in) { Object.assign(me, state.me); draft = state.draft || {}; if (!free(me.x, me.z)) { me.x = 0; me.z = 6.4; } enter(); const g = byId[state.open]; if (g) studio(g); }
  $('go').disabled = false; $('go').textContent = 'Walk in'; $('go').onclick = () => { audio(); enter(); snd('door'); me.yaw = 0; me.pitch = 0; $('view').focus(); };
  window.__office = { me, G, byId, go, tick, draw_, studio, directory, board, boards, enter, free, roomW, roomYaw, rooms_, stop: () => { window.requestAnimationFrame = () => 0; } };
  requestAnimationFrame(frame); fresh(); setInterval(() => { if (!document.hidden) fresh(); }, 6e5);
}
boot({}).catch(e => { console.error(e); $('intro').textContent = 'The office could not open. Go back and open it again.'; });
}
