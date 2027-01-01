// Player, guns, missions, screens and the main loop.
import * as eng from './engine.js';
import { THREE, fx, warm, adaptReset, v3, U, scene, camera, composer, renderer, grade, quality, resize, adapt, followSun, wind, clamp, rnd, pick, damp, angDiff, sparks, burst, puff, boom, tracer, ring, flash, updateFx, clearFx, audio, touch } from './engine.js';
import { LOOKS, dress, makeFighter, poseFighter, makeGun, makeBlade, makeGunship, Cape, GUNCOL, KINDS } from './models.js';
import { rooftops, plains, train, storm } from './maps.js';
import { HEIST } from './heist.js';
import { JACK } from './jet.js';
import { G, kick, groundAt, rayWorld, rayMachines, rayFoes, moveBody, reflect, missile, clearShots, updateShots, threat, Fighter, Drone, Kestrel, Mech, Gunship, Carrier, Ally } from './actors.js';
import { wastes, World, Crawler, CHAPTERS, MAIN, PAINT, wasteH, toW } from './raid.js';
import { net } from './net.js';
import { Deploy } from './deploy.js';
import { finisher, charges, stormRing, X, Npc, LOOK, Cine, STORYLINES, clearStory, updateStory } from './story.js';

const $ = i => document.getElementById(i), t1 = v3(), t2 = v3(), t3 = v3(), t4 = v3();
const TEST = /test/.test(location.hash);
if (touch) document.body.classList.add('touch');

// ---------- saved settings ----------
const save = { sens: 1, sound: true, quality: null, best: {}, scrap: 0, name: '', own: { jackal: 1, coil: 1, medgel: 1 }, fit: { role: 'vanguard', look: 0, kind: 'jackal', gun: 'coil', gear: 'medgel', paint: 0, armor: 0, engine: 0, hold: 0 } };
const base = JSON.parse(JSON.stringify(save));
try { if (!TEST) Object.assign(save, JSON.parse(localStorage.getItem('headwind') || '{}')); } catch (e) { }
save.own = { ...base.own, ...save.own }; save.fit = { ...base.fit, ...save.fit }; if (!KINDS[save.fit.kind]) save.fit = base.fit; if (!save.name) save.name = 'Raider ' + Math.floor(rnd(10, 99));
const store = () => { try { localStorage.setItem('headwind', JSON.stringify(save)); } catch (e) { } };
if (save.quality !== null) quality.level = save.quality; if (save.auto) { quality.ratio = clamp(+save.auto[0] || 1, .55, 1); if (save.quality === null) quality.level = clamp(save.auto[1] | 0, 0, 3); }
quality.saved = () => { save.auto = [quality.ratio, quality.level]; store(); };
audio.on = save.sound;

// ---------- guns ----------
const GUNS = [
  { name: 'Volt 9', rate: .088, dmg: 14, heat: .034, spread: .007, range: 160, n: 1, snd: 'rifle', w: .03 },
  { name: 'Hexburst', rate: .6, dmg: 17, heat: .19, spread: .062, range: 48, n: 10, snd: 'scatter', w: .035 },
  { name: 'Longwave', rate: .95, dmg: 165, heat: .32, spread: 0, range: 400, n: 1, snd: 'rail', w: .16 },
  { name: 'Swarm', rate: 1.05, dmg: 44, heat: .36, spread: 0, range: 90, n: 6, snd: 'swarm' }
];

// ---------- loadouts: two guns and one strength each ----------
const ROLES = {
  vanguard: { name: 'Vanguard', guns: [0, 1], perk: 'Takes 20% less damage', hurt: .8 },
  sharpshot: { name: 'Sharpshot', guns: [2, 0], perk: 'Guns cool 50% faster', cool: 1.5 },
  breaker: { name: 'Breaker', guns: [3, 1], perk: '30% more damage to crawlers', wreck: 1.3 },
  scout: { name: 'Scout', guns: [0, 2], perk: 'Runs and rides 20% faster', run: 1.2 }
};
const role = () => G.raid && G.raid.mode !== 'story' ? ROLES[save.fit.role] || ROLES.vanguard : null;

// ---------- missions ----------
const say = (who, text, t = 4.5) => { $('radio').innerHTML = `<b>${who}</b> ${text}`; $('radio').className = 'on'; say.t = t; };
const alive = () => G.foes.filter(f => !f.dead && !f.ally).length;
const inBox = (x, y, z) => G.map.boxes.some(b => x > b.min.x - .6 && x < b.max.x + .6 && z > b.min.z - .6 && z < b.max.z + .6 && b.max.y > y + .3 && b.min.y < y + 1.8);
function spawnAt(kind, r = 15) {
  const p = G.player.pos;
  if (kind === 'drone') { const a = rnd(6.28); return new Drone(v3(p.x + Math.cos(a) * r, p.y + 14, p.z + Math.sin(a) * r)); }
  const py = Math.max(groundAt(p.x, p.z, p.y + 1), -2);
  for (let i = 0; i < 40; i++) {
    const a = rnd(6.28), d = rnd(r * .5, r), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, y = groundAt(x, z, py + 1.2);
    if (y > py - 3 && !inBox(x, y, z)) return new Fighter(kind, v3(x, y, z));
  }
  return new Drone(v3(p.x, p.y + 14, p.z - 10));
}
const wave = list => list.forEach(([k, n]) => { for (let i = 0; i < n; i++) spawnAt(k); });
const roofCam = [3.4, 1.7, 22.8, -7.5, 3.4, 0];

// Missions that take place in the Glass Waste. In the menu they show your own crawler.
const waste = (o, start) => ({ map: () => wastes(seed), par: 400, cam: [15, -2.6, -127, -3, 6.5, -88], wide: true, tick() { }, ...o,
  init(s, menu) {
    if (menu) { const f = save.fit, y = Math.PI * .72; s.show = new Crawler({ kind: f.kind, gun: f.gun, paint: PAINT[f.paint], x: 1, z: -88, yaw: y, team: 1 }); s.show.aim.set(.3, .12, .9).normalize(); return; }
    const w = s.w = new World({ ally: !!save.flags?.kestrel, mode: o.mode || 'story', fit: save.fit, seed, coop, say, banner, obj, win, lose }); start(w); w.stat = o.id; if (w.king) s.boss = w.king;
  } });
let seed = 77, coop = true, hostH = null; STORYLINES.heist = HEIST; STORYLINES.jack = JACK;
const MISSIONS = [
  waste({ id: 'engine', name: 'The vault job', par: 120, place: 'The Glass Waste', goal: 'Leap onto a walking vault, pull the key from its reactor, and get off before it blows.' }, w => CHAPTERS.engine.start(w)),
  { id: 'roof', name: 'The last roof', place: 'Sector 9, night rain', goal: 'Meet the engineers on a roof in Sector 9 and hand over the wind key. It should be simple.', map: rooftops, par: 260, cam: roofCam, init(s, menu) { if (!menu) STORYLINES.roof.init(s, start('roof')); }, tick(s, dt) { STORYLINES.roof.tick(s, dt); } },
  waste({ id: 'toll', name: 'Toll road', par: 150, place: 'The Glass Waste', goal: 'The Tollmen have the key. Break their crawlers, board the captain and do not let him ride away.' }, w => CHAPTERS.toll.start(w)),
  { id: 'train', name: 'Leap of faith', place: 'Red canyon, dawn', goal: 'The only person who can read the key sits on a prison train that never stops. So you jump out of a plane.', map: () => STORYLINES.train.map(), par: 300, cam: [3.4, 1.9, 21.5, -5, 4.2, -6], init(s, menu) { if (menu) { s.boss = new Gunship(); s.boss.pos.set(4, 8, -14); } else STORYLINES.train.init(s, start('train')); }, tick(s, dt) { STORYLINES.train.tick(s, dt); } },
  { id: 'mech', name: 'Stop the walker', place: 'The dunes, two moons', goal: 'The Salt King sends a walker to burn the city. Break its four knees, then the core.', map: plains, par: 170, cam: [8.6, 1.9, 40.5, -1.5, 9.5, 84],
    init(s, menu) { s.boss = new Mech(menu ? 88 : 128); s.add = 22; if (!menu) new Ally(LOOK.ines, G.player.pos); if (!menu) say('Ines', 'That walker levels the city if it reaches the gate. Shoot the glowing knees.', 6); },
    tick(s, dt) {
      const m = s.boss, left = Math.max(0, m.z - G.map.gateZ - 16); s.add -= dt;
      if (s.add < 0 && alive() < 4 && !m.dead) { s.add = 26; spawnAt('drone', 20); spawnAt('drone', 20); }
      const k = 4 - m.broken; s.use = !k && !m.dead ? { text: 'Leap at the core', act: () => { s.use = null; const P = G.player, a = Math.atan2(P.pos.x - m.x, P.pos.z - m.z), land = v3(m.x + Math.sin(a) * 21, 0, m.z + Math.cos(a) * 21); land.x = clamp(land.x, -G.map.bounds.x + 1, G.map.bounds.x - 1); land.z = clamp(land.z, G.map.bounds.z0 + 1, G.map.bounds.z1 - 1); land.y = groundAt(land.x, land.z, 99); finisher({ at: () => m.core.p.clone(), h: 7, r: 24, gap: 2, land, kill: () => m.damage(99999, m.core, m.core.p, 'slash') }); } } : k ? charges(s) : null; if (!k) s.marks = []; obj(k ? 'Break the knees' : 'Finish the walker', k ? `${k} left. Shoot, or charge a foot` : 'Its core is open', `Gate ${Math.round(left)} m`, 1 - left / 280);
      if (left < 90 && !s.warn && !m.dead) { s.warn = 1; say('Ines', 'It is almost at the gate. Everything you have, now!'); }
      if (m.dead) { if (m.deadT > 3.4) win('The walker is down. The gate held.'); } else if (left < 20) m.speed = 0;
    } },
  { id: 'fort', name: 'The flying fortress', place: 'Above the storm', goal: 'The Heart that makes the storms flies on the Oberon. Nobody lands on it, so you fall onto it.', map: () => STORYLINES.fort.map(), par: 320, cam: [12, 14.5, 46, -14, 9.5, 0], init(s, menu) { if (menu) { STORYLINES.fort.init(s, 2); G.player.pos.set(7, 7.7, 38); } else STORYLINES.fort.init(s, start('fort')); }, tick(s, dt) { STORYLINES.fort.tick(s, dt); } },
  { id: 'sky', name: 'Steal the sky', place: 'Above the storm', goal: 'You fly his own gunship now. Sink the Oberon before it reaches the city.', map: storm, par: 190, cam: [14, 31, 150, -26, 22, 60],
    init(s, menu) { s.boss = new Carrier(); s.time = 240; s.add = 8; if (!menu) say('Ines', 'Break the four lift engines, then the core.', 6); },
    tick(s, dt) {
      const b = s.boss, e = b.eng.filter(q => !q.dead).length; if (!b.dead) s.time -= dt; s.add -= dt;
      if (s.add < 0 && !b.dead && alive() < 5) { s.add = 13; for (let i = 0; i < 2; i++) new Drone(v3(G.player.pos.x + rnd(-60, 60), 40, G.player.pos.z - 90), true); }
      stormRing(s, dt); s.use = !e && !b.dead ? { text: 'Fly at the core', act: () => { s.use = null; finisher({ at: () => b.core.p.clone(), h: 4, r: 52, gap: 9, fly: 1, kill: () => b.damage(99999, b.core, b.core.p, 'slash') }); } } : null; obj(e ? 'Break the lift engines' : 'Finish the Oberon', e ? `${e} left` : 'The core is open', `City in ${Math.max(0, Math.ceil(s.time))} s`, 1 - s.time / 240);
      if (b.dead && b.deadT > 4.4) win('The carrier is sinking into the storm.');
    } },
  waste({ id: 'king', name: 'The Salt King', place: 'The Glass Waste', goal: 'His palace walks on six legs behind a shield. Board it, cut the shield and end this.' }, w => CHAPTERS.king.start(w)),
  waste({ id: 'raid', mode: 'raid', name: 'Raid', place: 'The Glass Waste', goal: 'Walk your crawler to the ruins, fill the hold, fight off raiders and call the lift before the storm. What you bring home buys upgrades.' }, w => w.startRaid(hostH)),
  waste({ id: 'war', mode: 'war', name: 'Big battle', place: 'The Glass Waste', goal: 'Two armies with crawlers and soldiers fight over three rigs. First side to 100 wins.' }, w => w.startWar(hostH)),
  { id: 'heist', name: 'Whiteout', place: 'The frozen pass', goal: 'Jump from a ship, hook onto the Salt King\'s vault train, blast your way in and steal the core.', map: () => HEIST.map(), par: 200, cam: [-3.1, 2.2, 47.5, 3.2, 3, 12], init(s, menu) { if (menu) HEIST.menu(s); else HEIST.init(s, start('heist')); }, tick(s, dt) { HEIST.tick(s, dt); } },
  { id: 'jack', name: 'Skyjack', place: 'Three thousand metres up', goal: 'Hook onto the Salt King\'s flying bank, blow a hole in the roof, empty the vault and get out before it falls.', map: () => JACK.map(), par: 200, cam: [-3.4, 3.2, 27, 2.6, 1.6, 2], init(s, menu) { if (menu) JACK.menu(s); else JACK.init(s, start('jack')); }, tick(s, dt) { JACK.tick(s, dt); } },
  { id: 'endless', name: 'Endless roof', place: 'Sector 9, night rain', goal: 'No end. See how many waves you last.', map: rooftops, par: 1, cam: roofCam,
    init(s) { s.w = 0; s.wait = 2; },
    tick(s, dt) {
      if (alive() === 0 && (s.wait -= dt) < 0) {
        const n = ++s.w; s.wait = 2; G.player.hp = Math.min(100, G.player.hp + 25); G.diff = .65 + n * .05;
        wave([['gunner', Math.min(4, 1 + Math.floor(n / 3))], ['blade', Math.min(3, Math.floor((n + 1) / 2))], ['drone', Math.min(4, Math.floor(n * .5))], ['shield', n > 1 ? Math.min(2, 1 + (n >> 3)) : 0], ['lobber', n > 2 && n % 2 ? 1 + (n > 8) : 0], ['rail', n > 3 && n % 2 === 0 ? 1 : 0], ['heavy', n > 4 && n % 5 === 0 ? 1 + (n > 14) : 0]]);
        if (n % 6 === 0) { s.boss = new Kestrel(v3(0, 0, -5)); banner('Kestrel', 'Back again'); }
      }
      obj('Survive', s.w ? `Wave ${s.w}, ${alive()} left` : 'Get ready');
    } }
];

// ---------- HUD ----------
let hud = {};
const set = (id, v) => { if (hud[id] !== v) { hud[id] = v; $(id).textContent = v; } };
const sty = (id, p, v) => { const k = id + p; if (hud[k] !== v) { hud[k] = v; $(id).style.setProperty(p, v); } };
Object.assign(X, { say, banner, obj: (...a) => obj(...a), win: t => win(t), lose: t => lose(t), inp: null, save, store, lock: () => lock(), checkpoint: (id, n) => { ckpt[id] = n; store(); }, wave });
const ix = id => MISSIONS.findIndex(m => m.id === id), STORY = ['engine', 'roof', 'toll', 'train', 'mech', 'fort', 'sky', 'king'];
const ckpt = save.ck && typeof save.ck === 'object' ? save.ck : save.ck = {}, seenIntro = {}, start = id => Math.max(0, Math.min(3, ckpt[id] | 0)); // checkpoints are kept in this browser
const tale = id => id === 'heist' || id === 'jack' || STORY.includes(id), nextCh = () => STORY.find(id => !save.best[id]) || 'king', isOpen = id => { const i = STORY.indexOf(id); return i <= 0 || !!save.best[id] || !!save.best[STORY[i - 1]]; };
function obj(a, b, c = '', k = 0) { set('oT', a); set('oS', b); set('oP', c); sty('oB', '--v', k.toFixed(3)); $('oB').hidden = !c; }
function banner(a, b) { const e = $('banner'); e.innerHTML = `<h2>${a}</h2><p>${b}</p>`; e.className = ''; void e.offsetWidth; e.className = 'on'; }
$('hp').innerHTML = '<i></i>'.repeat(10); const hpI = [...$('hp').children];
const ICON = ['M2 12h26v-3h18v3h6v3H30l-2 4h-5l1-4h-8l-2 7H8l2-7H2z', 'M2 10h22V8h26v3h2v5h-2v2H26l-3 1-9 6H4l5-8-7-1z', 'M2 13h16V9h34v2H22v2h30v2H22l-2 5h-5l1-4H2zM14 5h14v3H14z', 'M6 5h40v15H28l-2 5h-6l1-5H6z'];
$('guns').innerHTML = GUNS.map((g, i) => `<button data-g="${i}" style="--c:#${GUNCOL[i].toString(16).padStart(6, '0')}" aria-label="${g.name}"><svg viewBox="0 0 54 28"><path d="${ICON[i]}"/></svg><span>${g.name}</span><kbd>${i + 1}</kbd></button>`).join('');
const nums = Array.from({ length: 26 }, () => { const e = document.createElement('b'); $('nums').append(e); return { e, life: 0, p: v3() }; });
const tags = Array.from({ length: 8 }, () => { const e = document.createElement('i'); $('tags').append(e); return e; });
// In the story a knockdown costs a moment, never the chapter.
function secondWind() {
  const P = G.player; P.dead = false; P.hp = 100; P.safe = 3; P.regen = 0; hurtT = .2; G.slow = .25; G.slowT = .8; G.stats.falls = (G.stats.falls || 0) + 1; ring(P.pos, 0x7dffe0, 12, .7, !G.map.fly); flash(t1.copy(P.pos).setY(P.pos.y + 1), 0x7dffe0, 40, .4); audio.play('over'); kick(.7); number('Second wind', t1.copy(P.pos).setY(P.pos.y + 2.2), 'parry');
  for (const f of G.foes) if (!f.dead && f.type && !f.ally && f.vel && f.pos.distanceTo(P.pos) < 10) { t2.subVectors(f.pos, P.pos).setY(0).normalize(); f.vel.addScaledVector(t2, 11); f.vel.y = 5; f.stun = 1.8; f.wind = 0; f.slash = -1; }
  if (say.t <= .3) say('Ines', pick(['On your feet, courier! Not today!', 'Get up! We are not done yet!', 'I have you. Go, go!']), 2.6);
}
const streak = { n: 0, t: 0 }; let nI = 0, hitT = 0, hitK = '', hurtT = 0;
function number(text, p, kind) { const n = nums[nI = (nI + 1) % nums.length]; n.p.copy(p); n.p.x += rnd(-.4, .4); n.p.y += rnd(.1, .5); n.life = .65; n.e.textContent = text; n.e.className = kind; }

// ---------- callbacks from the fight ----------
Object.assign(G.cb, {
  hit(n, p, kind) {
    hitT = .12; hitK = kind; const P = G.player;
    if (kind === 'armor') { if (Math.random() < .2) number('Armour', p, kind); return; }
    if (!fx.calm || kind === 'weak') number(Math.max(1, Math.round(n)), p, kind); G.stats.hitShot = true; audio.play(kind === 'weak' ? 'weak' : 'hit'); if (P.over <= 0) P.charge = Math.min(1, P.charge + n / 2600);
  },
  kill(f) { if (G.raid && !f.byMe && f.own !== undefined) return; hitT = .3; hitK = 'kill'; G.stats.score += f.score || 100; G.player.charge = Math.min(1, G.player.charge + .06); streak.n = streak.t > 0 ? streak.n + 1 : 1; streak.t = 4.5; const P = G.player, k = streak.n; if (k > 1 && !P.dead) { P.hp = Math.min(100, P.hp + 4); G.stats.score += k * 25; if (k > 2) { const e = $('combo'); e.textContent = `${k} in a row`; e.className = ''; void e.offsetWidth; e.className = 'on'; } }
    if (k > 1 && !f.boss && !f.cr && !net.on && !(G.raid && G.raid.mode !== 'story') && !G.foes.some(q => !q.dead && !q.ally && !q.cr && !q.boss && q.pos && q.pos.distanceTo(P.pos) < 70 && !(G.raid && q.team === P.team))) { G.slow = .2; G.slowT = .5; }
    if (f.boss && !net.on) { G.slow = .25; G.slowT = 1.1; kick(1); audio.play('boom'); } },
  hurt(n, from) {
    const P = G.player; if (P.dead || G.over || P.safe > 0 || G.cine) return;
    P.hp -= n * (P.seat ? .5 : 1) * (role()?.hurt || 1); P.regen = 3; hurtT = Math.min(1, hurtT + .25 + n / 40); kick(.2 + n / 60); audio.play('hurt'); if (touch) navigator.vibrate?.(30); G.stats.taken += n;
    if (P.hp <= 0) { P.hp = 0; P.dead = true; const w = G.raid; if (G.easy) { secondWind(); return; } boom(t1.copy(P.pos).setY(P.pos.y + (G.map.fly ? 0 : 1)), G.map.fly ? 3 : 1, 0x7dffe0); P.body.visible = false; if (w) w.playerDown(); else lose('You went down.'); }
  },
  melee(n, foe) {
    const P = G.player; if (!(P.slash >= 0 && P.slash < .62)) { G.cb.hurt(n, foe.pos); return false; }
    audio.play('clang'); t1.copy(P.pos).lerp(foe.pos, .5).setY(P.pos.y + 1.3); burst(t1, 0xfff0c0, 26, 14, .26, .5); flash(t1, 0xfff0c0, 120, .15); ring(t1, 0xfff0c0, 3, .3); if (!net.on) { G.slow = .2; G.slowT = .22; } kick(.4); P.charge = Math.min(1, P.charge + .15); number('Parry', t1, 'parry'); if (!foe.boss) { foe.stun = 1.4; foe.slash = -1; } return true;
  },
  note(t, p) { number(t, p, 'parry'); },
  meet(k) { save.met ||= {}; if (save.met[k] || say.t > .3 || G.cine || state !== 'play') return; save.met[k] = 1; store(); say('Ines', { shield: 'Shield raider! Your gun will not get through. Slash him to break his guard.', lobber: 'Grenades! Get out of the red circles. Shoot the fuel tanks on his back.', rail: 'See the red laser? Sniper! Dash when it turns white, or hit him first.', heavy: 'Big one with a hammer! Jump or dash when he swings, then hit him hard.' }[k], 5); },
  event(e) {
    if (e === 'leg') say('Ines', pick(['One knee gone. It is slowing down.', 'That hurt it. Next knee.'])); if (e === 'engine') say('Ines', 'Engine down. Keep going.');
    if (e === 'core') { banner('Core open', 'Finish it'); say('Ines', 'The core is open. Finish it!'); }
  }
});

// ---------- input ----------
const key = {}, inp = { x: 0, y: 0, fire: false, aim: false, jump: false, down: false, lx: 0, ly: 0 };
X.inp = inp;
let state = 'menu', sel = 0, locked = false, tab = 'story';
function move(o) { const P = G.player, s = Math.sin(P.yaw), c = Math.cos(P.yaw); return o.set(c * inp.x - s * inp.y, 0, -s * inp.x - c * inp.y); }
const press = {
  map() { if (!G.raid || G.over || G.raid.hold) return; if (dep?.active) closeMap(); else openMap(); },
  jump() {
    const P = G.player; if (G.map.fly || P.dead || P.seat || P.board || P.drop) return;
    if (P.ground || P.coy > 0) { P.vel.y = 9.6; P.ground = false; P.coy = 0; P.jumps = 1; audio.play('jump'); }
    else if (P.jumps > 0) { P.jumps--; P.vel.y = 9.2; audio.play('jump'); ring(P.pos, 0x7dffe0, 1.6, .3, true); }
  },
  dash() {
    const P = G.player; if (P.dash > 0 || P.dashes < 1 || P.dead || P.seat || P.board || P.drop) return; P.dashes--; P.dash = .22; P.safe = Math.max(P.safe, .3); audio.play('dash');
    const near = threat(); if (near) { P.safe = Math.max(P.safe, .6); P.charge = Math.min(1, P.charge + .2); G.stats.score += 50; if (!net.on) { G.slow = .3; G.slowT = .6; } audio.play('swap'); number('Perfect dodge', t1.copy(P.pos).setY(P.pos.y + 2), 'parry'); ring(P.pos, 0x7dffe0, 4, .4, true); }
    const f = move(t1); if (f.lengthSq() < .01) f.set(-Math.sin(P.yaw), 0, -Math.cos(P.yaw)); P.dir.copy(f).normalize(); P.roll = -Math.sign(inp.x || 1) * 6.283;
  },
  slash() { const P = G.player; if (G.map.fly || P.dead || P.seat || P.board || P.drop) return; P.bike = false; if (P.slash >= 0) { P.queue = true; return; } P.slash = 0; P.swing = P.combo > 0 ? P.swing + 1 : 0; P.struck = false; audio.play('slash'); },
  swap(i) { const P = G.player, gs = role()?.guns; if (gs && !gs.includes(i = (i + 4) % 4)) i = gs[(gs.indexOf(P.gun) + 1) % 2]; i = (i + 4) % 4; if (i === P.gun) return; P.gun = i; P.cool = .18; P.guns.forEach((g, k) => g.visible = k === i); audio.play('swap'); drawGuns(); },
  use() { const w = G.raid, u = ms.use; if (u) u.act(); else if (w?.prompt()) w.use(); else press.over(); },
  gear() { G.raid?.gear(); }, bike() { G.raid?.toggleBike(); },
  over() { const P = G.player; if (P.charge < 1 || P.over > 0 || P.dead) return; P.over = 6; P.charge = 0; P.heat = 0; P.locked = false; audio.play('over'); ring(P.pos, 0x7dffe0, 12, .6, !G.map.fly); }
};
const drawGuns = () => [...$('guns').children].forEach((b, i) => { b.classList.toggle('on', i === G.player.gun); b.hidden = !!role() && !role().guns.includes(i); });
addEventListener('keydown', e => {
  if (e.repeat) return; if (G.cine && state === 'play' && ['Enter', 'Space', 'Digit1', 'Digit2'].includes(e.code)) { e.preventDefault(); if (e.code === 'Enter') G.cine.skip(); else if (e.code === 'Space') G.cine.tap(); else G.cine.pick(+e.code[5] - 1); return; } key[e.code] = true; const c = e.code; if (state === 'play' && ['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(c)) e.preventDefault();
  if (dep?.active && dep.view && (c === 'Escape' || c === 'KeyM')) return closeMap();
  if (c === 'Escape' || c === 'KeyP') { if (state === 'play') pause(); else if (state === 'pause') resume(); return; }
  if (state !== 'play' || G.cine) return;
  if (c === 'Space') press.jump(); if (c.startsWith('Shift')) press.dash(); if (c === 'KeyF' || c === 'KeyV') press.slash(); if (c === 'KeyQ') press.swap(G.player.gun + 1); if (c === 'KeyE') press.use(); if (c === 'KeyX') press.over(); if (c === 'KeyB') press.bike(); if (c === 'KeyG') press.gear(); if (c === 'KeyM') { e.preventDefault(); press.map(); } if (/Digit[1-4]/.test(c)) press.swap(+c[5] - 1);
});
addEventListener('keyup', e => key[e.code] = false);
addEventListener('blur', () => { if (state === 'deploy') return; for (const k in key) key[k] = false; inp.fire = inp.aim = false; if (state === 'play' && !TEST) pause(); });
const view = $('view'), hudEl = $('hud'), lock = () => { if (!touch) try { view.requestPointerLock()?.catch?.(() => { }); } catch (e) { } };
document.addEventListener('pointerlockchange', () => { const was = locked; locked = document.pointerLockElement === view; if (was && !locked && state === 'play' && !G.cine) pause(); });
addEventListener('mousedown', e => { if (state !== 'play' || touch || e.target.closest('button')) return; if (G.cine) { G.cine.tap(); return; } if (!locked) lock(); if (e.button === 0) inp.fire = true; if (e.button === 2) inp.aim = true; if (e.button === 1) { e.preventDefault(); press.slash(); } });
addEventListener('mouseup', e => { if (e.button === 0 && !touch) inp.fire = false; if (e.button === 2) inp.aim = false; }); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('mousemove', e => { if (state === 'play' && !touch) { inp.lx += clamp(e.movementX, -200, 200) * .0021; inp.ly += clamp(e.movementY, -200, 200) * .0021; } });
addEventListener('wheel', e => { if (state === 'play') press.swap(G.player.gun + Math.sign(e.deltaY)); }, { passive: true });
$('guns').addEventListener('pointerdown', e => { const b = e.target.closest('[data-g]'); if (b) { e.preventDefault(); e.stopPropagation(); press.swap(touch && +b.dataset.g === G.player.gun ? G.player.gun + 1 : +b.dataset.g); } });
// touch: left thumb moves, right thumb looks; holding Fire also looks
const T = {};
hudEl.addEventListener('pointerdown', e => {
  if (!touch || state !== 'play' || e.target.closest('#guns,#pauseB,#use,#map')) return; const b = e.target.closest('[data-b]')?.dataset.b; e.preventDefault(); try { hudEl.setPointerCapture(e.pointerId); } catch (_) { }
  if (!b && e.clientX < innerWidth * .42) { T[e.pointerId] = { k: 'stick', x: e.clientX, y: e.clientY }; $('stick').style.cssText = `left:${e.clientX}px;top:${e.clientY}px;opacity:1`; return; }
  T[e.pointerId] = { k: 'look', b, x: e.clientX, y: e.clientY }; if (b) document.querySelector(`[data-b=${b}]`).classList.add('dn');
  if (b === 'fire') inp.fire = true; else if (b === 'aim') inp.aim = !inp.aim; else if (b === 'jump') { inp.jump = true; press.jump(); } else if (b === 'slash') { inp.down = true; press.slash(); } else if (b) press[b]();
});
hudEl.addEventListener('pointermove', e => {
  const t = T[e.pointerId]; if (!t) return; const dx = e.clientX - t.x, dy = e.clientY - t.y;
  if (t.k === 'stick') { const l = Math.hypot(dx, dy), m = Math.min(1, l / 52); inp.x = l ? dx / l * m : 0; inp.y = l ? -dy / l * m : 0; $('stick').firstElementChild.style.transform = `translate(${inp.x * 40}px,${-inp.y * 40}px)`; }
  else { inp.lx += dx * .0062; inp.ly += dy * .0052; t.x = e.clientX; t.y = e.clientY; }
});
const lift = e => {
  const t = T[e.pointerId]; if (!t) return; delete T[e.pointerId];
  if (t.k === 'stick') { inp.x = inp.y = 0; $('stick').style.cssText = ''; $('stick').firstElementChild.style.transform = ''; }
  if (t.b) document.querySelector(`[data-b=${t.b}]`).classList.remove('dn'); if (t.b === 'fire') inp.fire = false; if (t.b === 'jump') inp.jump = false; if (t.b === 'slash') inp.down = false;
};
hudEl.addEventListener('pointerup', lift); hudEl.addEventListener('pointercancel', lift);
$('map').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (state === 'play') press.map(); });
$('use').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (state === 'play') press.use(); });
$('cine').addEventListener('pointerdown', e => { if (touch && !e.target.closest('button')) G.cine?.tap(); }); $('skip').onclick = () => G.cine?.skip();
function readKeys() {
  if (touch || TEST || G.cine) return; inp.x = (key.KeyD ? 1 : 0) - (key.KeyA ? 1 : 0); inp.y = (key.KeyW ? 1 : 0) - (key.KeyS ? 1 : 0); inp.jump = !!key.Space; inp.down = !!(key.KeyC || key.ControlLeft);
  if (key.ArrowLeft) inp.lx -= .03; if (key.ArrowRight) inp.lx += .03; if (key.ArrowUp) inp.ly -= .02; if (key.ArrowDown) inp.ly += .02;
}

// ---------- player ----------
function makePlayer() {
  const m = G.map, P = { pos: m.start.clone(), vel: v3(), r: .38, h: 1.8, yaw: m.yaw, pitch: 0, hp: 100, regen: 0, ground: false, coy: 0, jumps: 1, dash: 0, dashes: 2, dir: v3(), safe: 0, slash: -1, swing: 0, combo: 0, gun: 0, cool: 0, heat: 0, hd: 0, locked: false, charge: 0, over: 0, face: m.yaw, kickA: 0, dead: false, bank: 0, roll: 0, side: 1 };
  P.body = new THREE.Group(); G.root.add(P.body);
  if (m.fly) { P.ship = makeGunship({ hull: 0x2f3b42, plate: 0xd8d2c4, trim: 0x2a7d78, glow: 0x7dffe0 }); P.body.add(P.ship.g); P.guns = GUNS.map(() => ({ visible: true })); }
  else {
    const lk = LOOKS[save.fit.look] || LOOKS[0]; P.rig = makeFighter({ ...dress(save.fit.look), scale: 1.22 }); P.body.add(P.rig.g); P.guns = GUNS.map((_, i) => { const g = makeGun(i); g.visible = i === 0; P.rig.hand.add(g); return g; });
    P.blade = makeBlade(); P.rig.off.add(P.blade); P.scarf = new Cape(lk.cape, lk.mark); const y = groundAt(P.pos.x, P.pos.z, P.pos.y + 3); if (y > -1e6) P.pos.y = y;
  }
  return P;
}
const eye = v3(), aimD = v3();
const look = () => aimD.set(-Math.sin(G.player.yaw) * Math.cos(G.player.pitch), Math.sin(G.player.pitch), -Math.cos(G.player.yaw) * Math.cos(G.player.pitch));

function assist(cos, range) { // nearest thing to the crosshair inside a small cone
  let best = null, bc = cos;
  for (const f of G.foes) if (!f.dead && !(f.team !== undefined && f.team === G.player.team)) for (const h of f.hits) {
    if (h.off || h.armor) continue; const o = t1.subVectors(h.p, eye), d = o.length(); if (d > range) continue;
    const c = o.dot(aimD) / d + Math.min(.02, h.r / d * .02); if (c > bc && rayWorld(eye, o.divideScalar(d), d) >= d - h.r - .2) { bc = c; best = { f, h }; }
  }
  return best;
}
function shoot() {
  if (G.player.seat) { G.player.kickA = 1; G.raid.fireSeat(eye, aimD); return; }
  const P = G.player, g = GUNS[P.gun], fly = G.map.fly, over = P.over > 0, mul = fly ? 2 : 1, R = fly ? 420 : g.range, S = G.stats, col = GUNCOL[P.gun];
  P.cool = g.rate * (over ? .55 : 1); P.kickA = 1; S.shots++; S.hitShot = false; audio.play(g.snd); kick([.035, .28, .4, .22][P.gun]);
  if (!over) { P.heat += g.heat; P.hd = .35; if (P.heat >= 1) { P.heat = 1; P.locked = true; } }
  const mz = t4; if (fly) { P.side = -P.side; P.ship.g.localToWorld(mz.set(2.4 * P.side, -.4, -2)); } else P.guns[P.gun].localToWorld(mz.copy(P.guns[P.gun].userData.muzzle));
  flash(mz, col, [22, 70, 120, 50][P.gun] * (fly ? 8 : 1), .07); sparks.add(mz.x, mz.y, mz.z, 0, 0, 0, 3, 2.6, 2, 1, .05, (P.gun ? 1.6 : .8) * (fly ? 4 : 1), .2, 1, 0);
  if (P.gun === 3) { // homing missiles
    const L = assist(.93, R), k = fly ? 5 : 1, to = v3().copy(eye).addScaledVector(aimD, rayWorld(eye, aimD, R)); S.hits++;
    for (let i = 0; i < g.n; i++) { const a = i / g.n * 6.283; t2.copy(aimD).multiplyScalar(16 * k); t2.x += Math.cos(a) * 9 * k; t2.y += (Math.sin(a) * 7 + 5) * k; t2.z += Math.sin(a) * 9 * k; missile(mz, t2, { mine: true, foe: L?.f, hit: L?.h, to, speed: fly ? 150 : 52, dmg: g.dmg * mul * (role()?.wreck || 1), size: fly ? 1.5 : .5, s: fly ? 4 : 1, life: fly ? 4 : 2.4 }); }
    return;
  }
  const as = assist(touch ? .9935 : .9994, R), dir = v3().copy(aimD); if (as) dir.subVectors(as.h.p, eye).normalize();
  const back = fly ? 17 : 3, o = v3(), end = v3(), d = v3(); // start past the player so things behind the camera aren't hit
  for (let i = 0; i < g.n; i++) {
    d.copy(dir); const s = g.spread * (inp.aim ? .5 : 1) * (fly ? .4 : 1); if (s) { d.x += rnd(-s, s); d.y += rnd(-s, s); d.z += rnd(-s, s); d.normalize(); }
    o.copy(eye).addScaledVector(d, back); const wall = rayWorld(o, d, R); let L = wall;
    const through = []; for (let k = 0; k < (P.gun === 2 ? 5 : 1); k++) { // Longwave goes through ordinary enemies
      const h = rayFoes(o, d, wall, touch ? .15 : .05, P.team); if (!h.foe) break; end.copy(o).addScaledVector(d, h.t);
      h.foe.damage(g.dmg * mul * (h.foe.cr && role()?.wreck || 1) * (P.gun === 1 && !fly ? clamp(1.4 - h.t / 40, .35, 1.2) : 1), h.hit, end, P.gun === 2 ? 'rail' : 'shot'); if (h.foe.boss || P.gun !== 2) { L = h.t; break; }
      h.foe.hits.forEach(q => { q.off = true; through.push(q); });
    } through.forEach(q => q.off = false);
    end.copy(o).addScaledVector(d, L); tracer(mz, end, col, g.w * (fly ? 5 : 1), P.gun === 2 ? .32 : .075); if (L < R - 1) { burst(end, col, P.gun === 2 ? 16 : 3, P.gun === 2 ? 12 : 6, .14 * (fly ? 5 : 1), .3); if (P.gun === 2) ring(end, col, 2 * (fly ? 5 : 1), .3); }
  }
  if (S.hitShot) S.hits++;
  if (P.gun === 2) { t1.subVectors(end, mz); const l = t1.length(); t1.divideScalar(l); for (let k = 1; k < Math.min(l, 60); k += 1.2) sparks.add(mz.x + t1.x * k, mz.y + t1.y * k, mz.z + t1.z * k, rnd(-1, 1), rnd(-1, 1), rnd(-1, 1), 1.6, 1.1, 3, 1, rnd(.2, .5), .16, 0, 2, 0); }
}
function strike() {
  const P = G.player, f = v3(-Math.sin(P.yaw), 0, -Math.cos(P.yaw)), c = P.pos.clone().setY(P.pos.y + 1.1); if (reflect(c, f, 4.2)) { audio.play('clang'); number('Reflect', c.clone().add(f), 'parry'); }
  const d = [58, 62, 105][P.swing % 3] * (P.over > 0 ? 1.6 : 1); let any = false;
  for (const e of [...G.foes]) if (!e.dead && !(e.team !== undefined && e.team === P.team)) for (const h of e.hits) { if (h.off || h.armor) continue; t1.subVectors(h.p, c); const l = t1.length() - h.r; if (l < 2.7 && (l < .7 || t1.normalize().dot(f) > .1)) { e.damage(d, h, h.p, 'slash'); any = true; break; } }
  if (any && !net.on && !(G.slowT > .1)) { G.slow = .12; G.slowT = .06; kick(.25); }
}
const arcs = [], arcGeo = (() => { const g = new THREE.BufferGeometry(), P = [], A = [], I = []; for (let i = 0; i <= 28; i++) { const a = -1.5 + i / 28 * 3, k = i / 28; P.push(-Math.sin(a), 0, -Math.cos(a), -Math.sin(a) * 2.5, 0, -Math.cos(a) * 2.5); A.push(k, 0, k, 1); if (i) { const b = i * 2; I.push(b - 2, b - 1, b, b - 1, b + 1, b); } } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(A, 2)); g.setIndex(I); return g; })();
function slashArc(k) {
  const P = G.player, m = new THREE.Mesh(arcGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 }, f: { value: k === 1 ? 1 : 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;uniform float k,f;void main(){float x=mix(u.x,1.-u.x,f);float h=k*1.7;float a=smoothstep(h-.75,h,x)*step(x,h);float e=pow(max(u.y,0.),5.)*2.6+smoothstep(.2,1.,u.y)*.35;gl_FragColor=vec4(vec3(.55,1.,.9)*a*e*(1.-k)*${fx.calm ? '.8' : '2.2'},1.);}` }));
  m.position.copy(P.pos).setY(P.pos.y + 1.15); m.rotation.set(0, P.yaw, [.28, -.35, 1.35][k], 'YXZ'); G.root.add(m); arcs.push({ m, t: 0 });
}

const au = { t: null, scan: 0, quiet: 0, hot: false };
const helpOn = () => touch && save.assist !== false;
function autoAim(dt) {
  inp.auto = false; const P = G.player, fly = G.map.fly; if (!helpOn() || G.passive || G.cine || G.over || P.dead || P.fall || P.board || P.drop || P.seat === 'helm' || P.bike || state !== 'play') { au.t = null; return; }
  au.quiet = Math.abs(inp.lx) + Math.abs(inp.ly) > .003 ? .3 : au.quiet - dt; const range = P.seat ? 210 : fly ? 300 : Math.min(GUNS[P.gun].range, 48), lead = P.seat ? 170 : 0;
  if ((au.scan -= dt) < 0) {
    au.scan = .12; let best = null, bs = 0; for (const f of G.foes) {
      if (f.dead || f.ally || f.noaim || f.team !== undefined && f.team === P.team || f.avatar && f.f & 2) continue; const guard = f.guard && !(f.stun > 0) && -Math.sin(f.yaw) * (P.pos.x - f.pos.x) - Math.cos(f.yaw) * (P.pos.z - f.pos.z) > .25 * f.pos.distanceTo(P.pos) && P.gun !== 2;
      for (const h of f.hits) { if (h.off || h.armor) continue; const o = t1.subVectors(h.p, eye), d = o.length(); if (d > range) continue; const c = o.dot(aimD) / d; if (c < (d < 9 ? .3 : .74)) continue; const sc = c * 2 - d / range * .9 + ((h.mul || 1) > 1 && (f.cr || f.boss) ? .5 : 0) + (au.t?.h === h ? .3 : 0) - (guard ? .8 : 0); if (sc > bs && rayWorld(eye, o.divideScalar(d), d) >= d - h.r - .5) { bs = sc; best = { f, h, guard }; } if (f.rig && !f.boss) break; }
    } if (best?.f !== au.t?.f) au.seen = 0; au.t = best;
  }
  const T = au.t; if (!T || T.f.dead || T.h.off) { au.t = null; au.idle = (au.idle || 0) + dt; const m = G.raid?.marks?.[0]; if (P.seat === 'gun' && m && au.quiet <= 0 && au.idle > .8) { t1.subVectors(m.p, eye); const dy = angDiff(P.yaw, Math.atan2(-t1.x, -t1.z)), dp = Math.atan2(t1.y, Math.hypot(t1.x, t1.z)) - P.pitch, k = 1.5 * dt; P.yaw += clamp(dy, -k, k); P.pitch = clamp(P.pitch + clamp(dp, -k * .6, k * .6), -1.25, 1.2); } return; } au.idle = 0; t1.copy(T.h.p); if (lead && T.f.vel) t1.addScaledVector(T.f.vel, t1.distanceTo(eye) / lead); t1.sub(eye); const d = t1.length(), dy = angDiff(P.yaw, Math.atan2(-t1.x, -t1.z)), dp = Math.asin(clamp(t1.y / d, -1, 1)) - P.pitch;
  if (au.quiet <= 0) { const k = 1 - Math.exp(-8 * dt), m = 1.9 * dt; P.yaw += clamp(dy * k, -m, m); P.pitch = clamp(P.pitch + clamp(dp * k, -m, m), -1.25, 1.2); }
  if (P.heat > .86) au.hot = true; else if (P.heat < .3) au.hot = false; au.seen = (au.seen || 0) + dt; au.beat = ((au.beat || 0) + dt) % 1.15; inp.auto = !au.hot && !T.guard && au.seen > .45 && au.beat < .75 && Math.hypot(dy, dp) < Math.max(.05, (T.h.r + .35) / d);
}
function updatePlayer(dt) {
  const P = G.player, m = G.map; readKeys(); const zoom = inp.aim ? .55 : 1, fr = touch && assist(.99, 120) ? .62 : 1;
  P.yaw -= inp.lx * save.sens * zoom * fr; P.pitch = clamp(P.pitch - inp.ly * save.sens * zoom * fr, -1.25, 1.2); autoAim(dt); inp.lx = inp.ly = 0; look();
  for (const k of ['cool', 'safe', 'coy', 'combo', 'regen', 'hd', 'over']) P[k] = Math.max(0, P[k] - dt);
  P.kickA = damp(P.kickA, 0, 16, dt); P.dashes = Math.min(2, P.dashes + dt * .75); if (P.dead) return;
  if (P.regen <= 0) P.hp = Math.min(100, P.hp + 11 * dt); if (P.hd <= 0) P.heat = Math.max(0, P.heat - dt * (P.locked ? .62 : .75) * (role()?.cool || 1)); if (P.locked && P.heat <= 0) P.locked = false;
  if (m.fly) flyShip(dt); else walk(dt);
  if ((inp.fire || inp.auto) && !G.cine && !P.fall && P.cool <= 0 && !P.locked && P.slash < 0 && !G.over) shoot();
}
function walk(dt) {
  if (G.player.fall) { G.player.fall.update(dt); animate(dt, 0); return; }
  if (G.player.held) { const P = G.player; if (G.cine) { if (P.slash >= 0) { const w = P.slash; P.slash += dt * 2.7; if (w <= .24 && P.slash > .24) slashArc(P.swing % 3); if (P.slash > 1) P.slash = -1; } animate(dt, 0); return; } P.held = false; }
  if (G.raid?.special(dt, inp)) { animate(dt, 0); return; }
  const P = G.player, m = G.map, f = move(t1), f0 = f.clone(), l = Math.min(1, f.length()), sp = (P.bike ? 25 : (inp.aim ? 4 : 7.6) * (P.over > 0 ? 1.25 : 1)) * (role()?.run || 1); P.dash -= dt; if (P.on) P.bike = false;
  if (P.dash > 0) { P.vel.x = P.dir.x * 25; P.vel.z = P.dir.z * 25; P.vel.y = Math.max(P.vel.y, -.5); if (Math.random() < .8) sparks.add(P.pos.x, P.pos.y + 1, P.pos.z, 0, 0, 0, .5, 1.6, 1.3, .7, .25, 1.3, .2); }
  else { const a = P.bike ? 2.4 : P.ground ? 12 : 4; P.vel.x = damp(P.vel.x, f.x * sp, a, dt); P.vel.z = damp(P.vel.z, f.z * sp, a, dt); }
  P.glide = inp.jump && !P.ground && P.vel.y < -1.6; if (P.glide) { P.vel.y = damp(P.vel.y, -1.9, 9, dt); P.vel.addScaledVector(U.wind.value, dt * (m.headwind || m.deck ? .1 : .35)); } else P.vel.y -= (P.dash > 0 ? 4 : 24) * dt;
  for (const u of m.ups) if (Math.hypot(P.pos.x - u.x, P.pos.z - u.z) < 2.1 && P.pos.y > u.y - 1 && P.pos.y < u.y + 13) { P.vel.y = Math.min(17, P.vel.y + 75 * dt); if (P.ground) audio.play('dash'); P.ground = false; P.jumps = 1; }
  const ox = P.pos.x, oz = P.pos.z; (G.raid ? G.raid.move : moveBody)(P, dt); { const cv = P.on ? P.on.vel : null, mv = Math.hypot(P.pos.x - ox - (cv ? cv.x * dt : 0), P.pos.z - oz - (cv ? cv.z * dt : 0)); unstick(P, dt, l, mv); autoHop(P, dt, l, mv, f0.x, f0.z); } if (P.ground) { P.coy = .12; P.jumps = 1; if (!P.on && m.kill > -300 && (P.lgT = (P.lgT || 0) - dt) < 0) { P.lgT = .25; const q = [[1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]].every(([a, b]) => groundAt(P.pos.x + a, P.pos.z + b, P.pos.y + .5) > P.pos.y - 1.2); if (q) P.lastG = P.pos.clone(); } }
  if (P.landed) { if (P.landed > 9) { puff(P.pos, m.bounds ? 0xc08a50 : 0x5a6068, 4, .7, .7, 2, .4); kick(.08); } P.landed = 0; }
  if (m.headwind && P.ground) P.pos.x = clamp(P.pos.x, -3.5, 3.5); // magnetic boots: only a jump takes you off the train
  if (m.bounds) { P.pos.x = clamp(P.pos.x, -m.bounds.x, m.bounds.x); P.pos.z = clamp(P.pos.z, m.bounds.z0, m.bounds.z1); if (P.ground && !P.on && l > .5 && Math.random() < dt * 9) puff(P.pos, 0xc89055, 1, .5, .9, .6, .3); }
  if (P.pos.y < m.kill) { P.safe = 0; G.cb.hurt(20, P.pos); if (!P.dead) { if (P.lastG && !m.headwind) P.pos.copy(P.lastG).y += .6; else if (m.respawn) P.pos.copy(m.respawn); else if (m.headwind) P.pos.set(0, 3, clamp(Math.round(P.pos.z / 28), -2, 2) * 28 + 9); else P.pos.set(0, 4, 8); P.vel.set(0, 0, 0); P.safe = 1.4; P.camP = null; ring(P.pos, 0x7dffe0, 4, .5); } }
  if (P.slash >= 0) {
    P.slash += dt * 2.7; if (P.slash > .24 && !P.struck) { P.struck = true; slashArc(P.swing % 3); strike(); if (P.dash <= 0) { P.vel.x -= Math.sin(P.yaw) * 6; P.vel.z -= Math.cos(P.yaw) * 6; } }
    if (P.slash > .7 && P.queue) { P.queue = false; P.slash = 0; P.swing++; P.struck = false; audio.play('slash'); } else if (P.slash > 1) { P.slash = -1; P.combo = .4; P.queue = false; }
  }
  animate(dt, l);
}
const boxed = (B, x, y, z, r, h) => B.some(b => x > b.min.x - r && x < b.max.x + r && z > b.min.z - r && z < b.max.z + r && y + .72 < b.max.y && y + h > b.min.y);
// phones: run into something low and you hop over it, run at a gap and you leap it
function autoHop(P, dt, l, moved, fx, fz) {
  if (!helpOn() || l < .6 || !P.ground || P.bike || P.dash > 0 || P.seat || G.cine) { P.hopT = 0; return; } const c = P.on, was = G.map, p = c ? P.lp : P.pos; let dx = fx, dz = fz; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n; if (c) { const k = Math.cos(c.yaw), s = Math.sin(c.yaw), x = dx; dx = k * x - s * dz; dz = s * x + k * dz; G.map = c.deck; }
  let up = 0; const at = d => groundAt(p.x + dx * d, p.z + dz * d, p.y + 1.75);
  if (moved < 7 * dt * .45) { if ((P.hopT = (P.hopT || 0) + dt) > .1) { const h = Math.max(at(.75), at(1.05)) - p.y; if (h > .3 && h < 2.1) up = Math.sqrt(48 * (h + .45)); } } else { P.hopT = 0; if (!c && was.kill > -300 && !was.hole && at(.7) < p.y - 3) for (let d = 1.6; d < 5.4; d += .6) if (at(d) > p.y - 2.5) { up = 9.6; break; } }
  G.map = was; if (up) { P.hopT = 0; P.vel.y = up; P.ground = false; P.coy = 0; P.jumps = 1; audio.play('jump'); }
}
function unstick(P, dt, l, moved) {
  const c = P.on, B = c ? c.deck.boxes : G.map.boxes, p = c ? P.lp : P.pos; if (l < .6 || P.fall || !p) { P.jam = 0; return; } const far = P.jamP ? Math.hypot(P.jamP.x - p.x, P.jamP.z - p.z) : 9; if (far > .35) { P.jam = 0; P.jamP = p.clone(); return; } if ((P.jam = (P.jam || 0) + dt) < .9) return; P.jam = 0;
  let open = 0; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; if (!boxed(B, p.x + Math.cos(a) * .8, p.y, p.z + Math.sin(a) * .8, P.r * .9, P.h)) open++; } if (open > 3) return; // only leaning on a wall
  for (let d = 1; d < 14; d += .7) for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; if (c && (Math.abs(x) > c.k.w / 2 - .7 || Math.abs(z) > c.k.l / 2 - .7) || boxed(B, x, p.y, z, P.r + .15, P.h)) continue; p.x = x; p.z = z; P.vel.set(0, 0, 0); P.camP = null; return; }
}
function animate(dt, l = 0) {
  const P = G.player, R = P.rig, v = Math.hypot(P.vel.x, P.vel.z), aim = P.slash < 0 && (inp.fire || inp.auto || inp.aim || P.cool > 0 || state === 'menu');
  if (state !== 'menu' && (aim || P.slash >= 0 || l > .1)) P.face += angDiff(P.face, aim || P.slash >= 0 ? P.yaw : Math.atan2(-P.vel.x, -P.vel.z)) * Math.min(1, dt * 14);
  const c = Math.cos(P.face), s = Math.sin(P.face), ph = R.phase; R.g.position.copy(P.pos); if (P.bike) R.g.position.y += .5; R.g.rotation.y = P.face; const still = P.bike || P.seat;
  const g = GUNS[P.gun], since = 1 - clamp(P.cool / g.rate, 0, 1);
  poseFighter(R, { crouch: P.bike ? .2 : P.kneel || 0, bike: P.bike, glide: P.glide || !!P.fall, vy: P.vel.y, heavy: [.6, 1.5, 1.8, 1.3][P.gun] * (inp.aim ? .7 : 1), pump: P.gun === 1 && P.cool > 0 ? (since - .3) / .6 : 0, speed: still ? 0 : v, fwd: -P.vel.x * s - P.vel.z * c, side: (P.vel.x * c - P.vel.z * s) / 7, air: !P.ground, aim, pitch: P.pitch, slash: P.slash, swing: P.swing, dash: P.dash > 0, kick: P.kickA }, dt);
  P.blade.visible = P.slash >= 0 || P.combo > 0; if (P.ground && !still && v > 2 && Math.floor(ph / Math.PI) !== Math.floor(R.phase / Math.PI)) audio.play('foot');
  if (P.fall) P.fall.body(R, dt); R.g.updateMatrixWorld(true); P.scarf.update(R, dt);
}
function flyShip(dt) {
  const P = G.player, m = G.map, s = Math.sin(P.yaw), c = Math.cos(P.yaw); P.dash -= dt;
  t1.copy(aimD).multiplyScalar(inp.y); t1.x += c * inp.x; t1.z -= s * inp.x; t1.y += (inp.jump ? 1 : 0) - (inp.down ? 1 : 0); if (P.dash > 0) t1.copy(P.dir);
  P.vel.addScaledVector(t1.clampLength(0, 1), (P.dash > 0 ? 190 : 78) * dt).multiplyScalar(Math.exp(-1.9 * dt)).addScaledVector(U.wind.value, dt * .06 * wind.gust); P.pos.addScaledVector(P.vel, dt);
  for (const b of m.boxes) {
    t1.copy(P.pos).clamp(b.min, b.max); t2.subVectors(P.pos, t1); const d = t2.length(); if (d >= 4) continue;
    if (d < .01) t2.set(0, 1, 0); else t2.divideScalar(d); P.pos.copy(t1).addScaledVector(t2, 4); const n = P.vel.dot(t2); if (n < 0) { P.vel.addScaledVector(t2, -n * 1.4); if (n < -16) { const at = t1.clone(); G.cb.hurt(-n * .3, at); burst(at, 0xffc080, 16, 16, .5, .4); } }
  }
  P.pos.y = clamp(P.pos.y, -34, 80); const r = Math.hypot(P.pos.x, P.pos.z); if (r > 190) { P.pos.x *= 190 / r; P.pos.z *= 190 / r; } poseShip(dt);
}
function poseShip(dt) {
  const P = G.player, g = P.ship.g, s = Math.sin(P.yaw), c = Math.cos(P.yaw), fwd = -P.vel.x * s - P.vel.z * c, side = P.vel.x * c - P.vel.z * s; P.face += angDiff(P.face, P.yaw) * Math.min(1, dt * 7);
  P.bank = damp(P.bank, clamp(-side * .017 + angDiff(P.face, P.yaw) * 1.6, -.9, .9), 6, dt); P.roll = damp(P.roll, 0, 7, dt); g.rotation.order = 'YXZ'; g.position.copy(P.pos); g.rotation.set(damp(g.rotation.x, P.pitch * .8 - clamp(fwd * .003, -.2, .2), 9, dt), P.face, P.bank + P.roll);
  P.ship.pods.forEach(p => { p.rot.rotation.y += dt * 34; p.p.rotation.x = damp(p.p.rotation.x, clamp(fwd * -.012, -.5, .5), 5, dt); }); g.updateMatrixWorld(true);
  for (const x of [2.4, -2.4]) { g.localToWorld(t1.set(x, -.35, 1.3)); sparks.add(t1.x, t1.y, t1.z, U.wind.value.x * .3, 0, U.wind.value.z * .6, .7, 2.4, 2, .8, .16, 1.3, .2, 1, 0); }
}

// ---------- camera ----------
let fov = 68, camT = 0;
function updateCamera(dt) {
  const P = G.player, fly = G.map.fly, a = inp.aim, port = camera.aspect < 1; look(); const s = Math.sin(P.yaw), c = Math.cos(P.yaw), seat = P.seat, k2 = seat ? P.on?.k.l || 13 : 0, back = P.fall ? 6.4 : P.drop ? 7 : seat === 'helm' ? (a ? 14 : 15 + k2) * (port ? 1.2 : 1) : seat ? 5 : fly ? (a ? 14 : 19) : (a ? 2.2 : P.bike ? 6 : 3.7) * (port ? 1.5 : touch ? 1.12 : 1), side = fly || seat === 'helm' ? 0 : a ? .78 : port ? .72 : 1, up = seat === 'helm' ? 7.5 : fly ? 4.4 : P.bike ? 2.4 : port ? 2.25 : 1.95;
  let sd = side; if (side && !P.drop) { const o = t2.set(P.pos.x, P.pos.y + up, P.pos.z).clone(), cast = k => G.raid ? G.raid.camRay(o, t3.set(c * k, 0, -s * k).clone(), side + .5) : rayWorld(o, t3.set(c * k, 0, -s * k).clone(), side + .5), rt = cast(1); if (rt < side + .45) { const lf = cast(-1); sd = lf > side + .4 ? -side : Math.max(0, rt - .4); } } P.camSide = damp(P.camSide ?? sd, sd, 7, dt); // swap shoulders when a wall is in the way
  const h = t1.set(P.pos.x + c * P.camSide, P.pos.y + up, P.pos.z - s * P.camSide).clone(); if (!P.camP || P.camP.distanceTo(h) > 8) P.camP = h.clone(); P.camP.lerp(h, P.on && !seat ? 1 : 1 - Math.exp(-(fly ? 16 : seat ? 9 : 26) * dt)); const d = aimD.clone().negate();
  if (fly) eye.copy(P.camP).addScaledVector(d, back); else { eye.copy(P.camP).addScaledVector(d, Math.max(.4, Math.min(back, (G.raid && !seat ? G.raid.camRay(P.camP, d, back + .3) : rayMachines(P.camP, d, rayWorld(P.camP, d, back + .3), P.on)) - .25))); const gy = G.map.height(eye.x, eye.z); if (eye.y < gy + .3) eye.y = gy + .3; }
  camera.position.copy(eye); camera.rotation.set(P.pitch, P.yaw, 0, 'YXZ'); const k = G.shake * G.shake * (fly ? .9 : .32), T = U.time.value * 34;
  camera.position.x += Math.sin(T * 1.1) * k * .4; camera.position.y += Math.sin(T * 1.37 + 1) * k * .4; camera.rotation.z += Math.sin(T * .9 + 2) * k * .07 - inp.x * .008; camera.rotation.x += Math.sin(T * 1.7) * k * .035;
  fov = damp(fov, (a ? 46 : 68) + (P.dash > 0 ? (fx.calm ? 4 : 13) : 0) + (P.fall ? 9 : 0) + clamp((P.seat ? 0 : P.vel.length()) - 6, 0, 30) * .25 + (port ? 10 : 0), 9, dt); if (Math.abs(camera.fov - fov) > .02) { camera.fov = fov; camera.updateProjectionMatrix(); }
}
function menuCamera(dt) {
  camT += dt; const c = MISSIONS[loaded].cam, w = innerWidth, h = innerHeight, port = w / h < .9, k = G.map.fly ? 5 : 1;
  if (tab === 'garage' && G.player.rig) { const p = G.player.pos, a = G.player.face + 2.5 + camT * .4, r = port ? 7.4 : 5; camera.position.set(p.x + Math.sin(a) * r, p.y + 1.9, p.z + Math.cos(a) * r); camera.position.y = Math.max(camera.position.y, G.map.height(camera.position.x, camera.position.z) + .7); camera.lookAt(p.x, p.y + 1.25, p.z); camera.fov = port ? 58 : 46; camera.setViewOffset(w, h, port ? 0 : -w * .2, port ? h * .25 : 0, w, h); return; } camera.position.set(c[0] + Math.sin(camT * .23) * .35 * k, c[1] + Math.sin(camT * .31) * .14 * k, c[2] + Math.cos(camT * .19) * .3 * k);
  if (MISSIONS[loaded].wide) { const y = wasteH(1, -88); camera.position.y = Math.max(wasteH(camera.position.x, camera.position.z) + 1.6, y + 4.2); camera.lookAt(c[3], y + c[4], c[5]); } else { if (G.map.bounds) camera.position.y += G.player.pos.y; camera.lookAt(c[3], c[4], c[5]); } camera.fov = port ? 74 : 54; camera.setViewOffset(w, h, port ? 0 : -w * .13, port ? h * .2 : 0, w, h);
}

// ---------- start, stop, screens ----------
let ms = {}, loaded = -1;
function clear() {
  clearShots(); clearFx(); arcs.length = 0; G.foes.forEach(f => f.dispose()); G.foes.length = 0; if (G.player?.scarf) scene.remove(G.player.scarf.mesh);
  if (G.root) { scene.remove(G.root); G.root.traverse(o => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.uniforms?.t?.value?.dispose?.(); o.material.dispose(); } }); }
}
// ---------- war table: spawn, loadout and the big map ----------
let dep = null, dSpots = [], dPick = 0, dFirst = false;
const table = () => { if (!dep) { dep = new Deploy(); dep.main = scene; } return dep; };
const pins = Array.from({ length: 16 }, () => { const e = document.createElement('button'); e.type = 'button'; $('pins').append(e); return e; });
function openDeploy(first) {
  const w = G.raid, P = G.player; dFirst = first; w.hold = true; P.dead = true; P.body.visible = false; w.askDeploy = () => openDeploy(false); dSpots = w.spots(first); dPick = 0; document.exitPointerLock?.(); show('deploy'); document.body.classList.remove('mapview');
  table().hideMe = first; dep.open(w, { spots: dSpots, pick: 0, gun: role().guns[0], yaw: w.war && w.team === 2 ? Math.PI + .35 : .35 }); drawDeploy(); audio.play('over');
}
function openMap() { const w = G.raid; inp.fire = inp.aim = false; inp.x = inp.y = 0; document.exitPointerLock?.(); table().hideMe = false; dSpots = []; dep.open(w, { view: true, yaw: G.player.yaw }); document.body.classList.add('mapview'); show('deploy'); audio.play('swap'); }
const roomAbove = () => { const r = $('dp').getBoundingClientRect(), y = $('roles').getBoundingClientRect().top; dep.space = { x: r.left, w: r.width, y: 0, h: y - 4 }; };
function closeMap() { dep.close(); show('play'); lock(); audio.play('swap'); }
function drawDeploy() {
  const f = save.fit, w = G.raid, own = o => Object.keys(o).filter(k => save.own[k]), row = (n, v, a, more) => `<button class="lo" data-d="${a}" ${more ? '' : 'disabled'}><span>${n}</span><b>${v}</b></button>`;
  invites(); $('dT').textContent = w.war ? 'Big battle' : 'Raid'; $('dS').textContent = [net.on ? `Game code ${code}` : 'Pick where to land', w.war && `you fight for the ${w.team === 1 ? 'teal' : 'rust'} side`].filter(Boolean).join(', ');
  $('roles').innerHTML = Object.entries(ROLES).map(([k, r]) => `<button data-d="role-${k}" class="${k === f.role ? 'on' : ''}"><b>${r.name}</b><i>${r.guns.map(g => `<svg viewBox="0 0 54 28"><path d="${ICON[g]}"/></svg>`).join('')}</i><small>${r.perk}</small></button>`).join('');
  $('rows').innerHTML = row('Equipment', GEAR[f.gear], 'gear', own(GEAR).length > 1) + (dFirst ? row('Crawler', KINDS[f.kind].name, 'kind', own(KINDS).length > 1) + row('Main gun', MAIN[f.gun].name, 'gun', own(MAIN).length > 1) : '');
}
$('deploy').addEventListener('click', e => {
  const p = e.target.closest('[data-p]'); if (p) { const i = +p.dataset.p; if (dSpots[i]?.off) return; dep.pick = dPick = i; audio.play('ui'); return; } const a = e.target.closest('[data-d]')?.dataset.d; if (!a) return; const f = save.fit, w = G.raid;
  if (a === 'back') return closeMap(); if (a === 'go') return drop(); audio.play('ui');
  if (a.startsWith('role-')) { f.role = a.slice(5); dep.setGun(role().guns[0]); } else { const ks = Object.keys({ kind: KINDS, gun: MAIN, gear: GEAR }[a]).filter(k => save.own[k]); f[a] = ks[(ks.indexOf(f[a]) + 1) % ks.length]; if (a !== 'gear') { const c = w.me; c.dispose(); G.foes.splice(G.foes.indexOf(c), 1); w.crawlers.splice(w.crawlers.indexOf(c), 1); w.mine(c.pos.x, c.pos.z, c.yaw); } } store(); drawDeploy();
});
function drop() { const w = G.raid; if (dep.drop || dep.t < .6) return; const s = dSpots[dPick]; if (!s || s.off || s.c?.dead) { dPick = dep.pick = dSpots.findIndex(q => !q.off && !q.c?.dead); return; } audio.play('charge'); lock(); document.body.classList.add('diving'); dep.drop = { t: 0, f() { document.body.classList.remove('diving'); dep.close(); const P = G.player, gs = role().guns; w.land(dSpots[dPick]); P.gun = gs[0]; P.guns.forEach((g, k) => g.visible = k === gs[0]); hud = {}; show('play'); drawGuns(); $('fade').className = 'on'; requestAnimationFrame(() => requestAnimationFrame(() => $('fade').className = '')); if (dFirst) banner(MISSIONS[sel].name, net.on ? `Code ${code}` : dSpots[dPick].t); } }; }
{ let q = null; const el = $('deploy'); el.addEventListener('pointerdown', e => { if (!e.target.closest('button,#dp')) { q = [e.clientX, e.clientY]; dep.held = true; } }); addEventListener('pointermove', e => { if (q && state === 'deploy') { dep.drag(e.clientX - q[0], e.clientY - q[1]); q = [e.clientX, e.clientY]; } }); addEventListener('pointerup', () => { q = null; if (dep) dep.held = false; }); addEventListener('pointercancel', () => { q = null; if (dep) dep.held = false; }); el.addEventListener('wheel', e => dep.wheel(Math.sign(e.deltaY) * .6), { passive: true }); addEventListener('resize', () => dep?.active && dep.resize()); }
function drawPins() { // labels that float over the hologram
  const w = G.raid, W = innerWidth, H = innerHeight, L = []; if (!dep.view) dSpots.forEach((s, i) => { if (s.c) { s.x = s.c.pos.x; s.z = s.c.pos.z; } if (s.p) s.off = s.p.owner !== w.team; L.push({ p: s, t: s.t, i, k: i === dPick ? 'on' : s.off ? 'off' : '' }); });
  G.map.sites.forEach(s => { if (!(w.points?.includes(s) && !dep.view && !dFirst)) L.push({ p: s, t: w.points?.includes(s) ? `Rig ${'ABC'[w.points.indexOf(s)]}` : s.name, k: 'site', y: s.type === 'tower' ? 50 : 26 }); }); if (w.mode === 'raid') G.map.beacons.forEach(b => L.push({ p: b, t: 'Beacon', k: 'site bc', y: 34 })); if (dep.view) { L.push({ p: G.player.pos, t: 'You', k: 'site you', y: 12 }); if (w.me && !w.me.dead && G.player.on !== w.me) L.push({ p: w.me.pos, t: 'Crawler', k: 'site you', y: 12 }); }
  const show1 = dep.t > .8 && !dep.drop; pins.forEach((e, i) => { const m = L[i]; if (!m || !show1) { e.style.display = 'none'; return; } dep.project({ x: m.p.x, y: num0(m.p.y ?? wasteH(m.p.x, m.p.z)) + (m.y ?? 14), z: m.p.z }, t1); if (e.textContent !== m.t) e.textContent = m.t; if (e.className !== m.k) e.className = m.k; if (m.i === undefined) { delete e.dataset.p; e.tabIndex = -1; } else { e.dataset.p = m.i; e.tabIndex = 0; } e.style.cssText = `display:block;transform:translate(${m.i === undefined ? (t1.x * .5 + .5) * W : clamp((t1.x * .5 + .5) * W, 62, W - 62)}px,${(-t1.y * .5 + .5) * H}px) translate(-50%,-100%)`; });
  const s = dSpots[dPick]; set('dGo', s?.off ? 'Taken by the enemy' : 'Drop in'); if (w.war) set('dI', `You ${Math.floor(w.score[w.team - 1])}, them ${Math.floor(w.score[2 - w.team])}`); else set('dI', s ? s.t : '');
}

function load(i, menu) {
  if (dep?.active) dep.close(); document.body.classList.remove('diving');
  sel = loaded = i; clearStory(); clear(); document.body.classList.remove('story', 'jack'); G.raid = null; G.shooter = null; const id = MISSIONS[i].id; G.root = new THREE.Group(); scene.add(G.root); G.map = MISSIONS[i].map(); G.root.add(G.map.root); Object.assign(G, { passive: menu, over: null, easy: !menu && tale(id), diff: tale(id) ? .42 : .65, slow: 1, slowT: 0, shake: 0, stats: { shots: 0, hits: 0, taken: 0, score: 0, time: 0 } });
  hud = {}; inp.aim = inp.fire = false; inp.x = inp.y = 0; hurtT = 0; $('radio').className = $('banner').className = ''; say.t = 0; G.player = makePlayer(); ms = {}; MISSIONS[i].init(ms, menu); grade.uniforms.uHurt.value = grade.uniforms.uFocus.value = 0;
  if (menu) { const P = G.player; P.face = P.yaw = ({ mech: Math.PI + .1, train: -.55, heist: -.35, jack: -.3 })[id] ?? (MISSIONS[i].wide ? Math.PI + .3 : .35); P.gun = ({ roof: 2, mech: 2, raid: 2, war: 3, endless: 1 })[id] ?? 0; P.guns.forEach((g, k) => g.visible = k === P.gun); if (id === 'mech') { P.pos.set(5.2, 0, 45.5); P.pos.y = groundAt(5.2, 45.5, 50); } if (MISSIONS[i].wide) { P.pos.set(9.5, 0, -118); P.pos.y = wasteH(9.5, -118); } if (G.map.fly) P.pos.set(-1, 25, 128); }
  document.body.classList.toggle('fly', !!G.map.fly); document.body.classList.toggle('raid', !!G.raid); drawGuns();
}
const show = s => { state = s; document.body.dataset.s = s; if (s !== 'menu') camera.clearViewOffset(); };
let warming = 0;
const fade = f => { $('fade').className = 'on'; const slow = setTimeout(() => { $('fade').dataset.w = 'Loading...'; }, 900); setTimeout(async () => { f(); if (!TEST) { warming++; try { camera.updateMatrixWorld(); await warm(); } finally { warming--; } } clearTimeout(slow); requestAnimationFrame(() => requestAnimationFrame(() => { $('fade').className = ''; delete $('fade').dataset.w; })); }, 260); };
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const TABS = { story: 'Story', heist: 'Train heist', jack: 'Plane heist', raid: 'Raid', war: 'Big battle', garage: 'Garage', endless: 'Endless roof' };
const PRICE = { drover: 400, monolith: 1200, rack: 350, arc: 500, dome: 200, emp: 250 }, GEAR = { medgel: 'Medgel', dome: 'Barrier dome', emp: 'EMP pulse' }, up = n => 150 * (n + 1);
let ask = '', code = '';
function drawMenu() {
  $('list').innerHTML = Object.entries(TABS).map(([k, n]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}"><span>${n}</span>${k === 'jack' && !save.best.jack ? '<small>New</small>' : ''}</button>`).join(''); const m = MISSIONS[sel]; let h = '';
  if (tab === 'story') { const n = STORY.indexOf(m.id) + 1, mid = start(m.id) > 0, done = STORY.filter(id => save.best[id]).length; h = `<p class="cash">${done === STORY.length ? 'Story finished. Replay any chapter' : `Chapter ${n} of ${STORY.length}: ${m.name}`}</p><p>${m.goal}</p><div class="row"><button class="go" data-a="play">${mid ? 'Continue' : done && !save.best[m.id] ? 'Continue story' : save.best[m.id] ? 'Play again' : 'Start story'}</button>${mid ? '<button class="alt" data-a="fresh">Start over</button>' : ''}</div><div id="chap">${STORY.map((id, i) => `<button data-m="${ix(id)}" class="${ix(id) === sel ? 'on' : ''}" ${isOpen(id) ? '' : 'disabled'}>${i + 1}. ${isOpen(id) ? MISSIONS[ix(id)].name : 'Locked'}${save.best[id] ? `<small>${save.best[id]}</small>` : ''}</button>`).join('')}</div>`; }
  else if (tab === 'garage') {
    const f = save.fit, row = (n, v, a, lab, off) => `<div class="gr"><span>${n}<b>${v}</b></span><button class="alt" data-a="${a}" ${off ? 'disabled' : ''}>${lab}</button></div>`, pickRow = (n, k, names) => { const ks = Object.keys(names), next = ks[(ks.indexOf(f[k]) + 1) % ks.length]; return row(n, names[f[k]], 'next-' + k, save.own[next] ? names[next] : `${names[next]}, ${PRICE[next]}`, !save.own[next] && save.scrap < PRICE[next]); }, lv = (n, k, t) => row(n, `${t} ${f[k]} of 4`, 'up-' + k, f[k] > 3 ? 'Full' : `Upgrade, ${up(f[k])}`, f[k] > 3 || save.scrap < up(f[k]));
    h = `<p class="cash">${save.scrap} scrap</p><div id="looks">${LOOKS.map((l, i) => `<button data-a="look-${i}" class="${i === f.look ? 'on' : ''}" ${hasLook(i) || l.price && save.scrap >= l.price ? '' : 'disabled'} style="--a:#${(l.armor ?? 0x3b4046).toString(16).padStart(6, '0')};--c:#${l.cape.toString(16).padStart(6, '0')}"><i></i>${l.name}<small>${hasLook(i) ? i === f.look ? 'Wearing' : 'Wear' : l.price ? l.price + ' scrap' : `Finish chapter ${STORY.indexOf(l.after) + 1}`}</small></button>`).join('')}</div>` + pickRow('Crawler', 'kind', Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, v.name]))) + pickRow('Main gun', 'gun', Object.fromEntries(Object.entries(MAIN).map(([k, v]) => [k, v.name]))) + pickRow('Equipment', 'gear', GEAR) + lv('Armour', 'armor', 'Level') + lv('Engine', 'engine', 'Level') + lv('Hold', 'hold', 'Level') + row('Paint', ['Rust', 'Teal', 'Sand', 'Violet', 'Bone'][f.paint], 'paint', 'Change');
  }
  else if (tab === 'heist' || tab === 'jack') h = `<p>${m.goal}</p>${save.best[tab] ? `<p>Best: ${save.best[tab]}</p>` : ''}<div class="row"><button class="go" data-a="play">${start(tab) ? 'Continue' : 'Start the heist'}</button>${start(tab) ? '<button class="alt" data-a="fresh">Start over</button>' : ''}</div>`;
  else if (tab === 'endless') h = `<p>${m.goal}</p>${save.best.endless ? `<p>Best: wave ${save.best.endless}</p>` : ''}<button class="go" data-a="play">Play</button>`;
  else {
    const off = net.status !== 'ready'; h = `<p>${m.goal}</p><button class="go" data-a="play">Play alone</button><div class="row">${tab === 'raid' ? `<button class="alt" data-a="hostT" ${off ? 'disabled' : ''}>With friends</button><button class="alt" data-a="hostV" ${off ? 'disabled' : ''}>Against friends</button>` : `<button class="alt" data-a="hostT" ${off ? 'disabled' : ''}>With friends</button>`}</div>
    <div class="row in"><input id="nm" maxlength="14" aria-label="Your name" value="${esc(save.name)}" autocomplete="off"><input id="cd" maxlength="5" placeholder="Code" value="${invited}" aria-label="Friend's code" autocomplete="off" ${off ? 'disabled' : ''}><button class="alt" data-a="join" ${off ? 'disabled' : ''}>Join</button></div><p class="hint">${ask || (net.status === 'checking' ? 'Checking online play...' : off ? (window.DREX ? 'Online play needs the internet.' : 'Online play is not available here. Open the game in Claude, signed in, as someone it is shared with.') : window.DREX ? 'Start a game, then send your friend the invite. Or type their code here.' : 'Friends need this game shared with them first. Then they type your code.')}</p>`;
  }
  $('panel').innerHTML = h;
}
let invited = (new URLSearchParams(location.search).get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); if (!/^[TVW][A-Z0-9]{4}$/.test(invited)) invited = '';
document.querySelectorAll('.inv').forEach(b => b.onclick = async () => { const url = window.DREX ? `${location.origin}${location.pathname}?room=${code}` : '', text = `Join me in Headwind${window.DREX ? ' on DREX' : ''}. Code: ${code}`; try { if (url && navigator.share) return await navigator.share({ title: 'Headwind', text, url }); } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(`${text} ${url}`.trim()); b.textContent = 'Copied'; } catch (e) { b.textContent = `Code ${code}`; } setTimeout(invites, 1800); });
function invites() { document.querySelectorAll('.inv').forEach(b => { b.hidden = !net.on; b.textContent = `Invite a friend, ${code}`; }); }
function preview(i) { const same = MISSIONS[loaded] && MISSIONS[i].wide === MISSIONS[loaded].wide && (MISSIONS[i].wide || MISSIONS[i].map === MISSIONS[loaded].map); sel = i; if (!same && loaded >= 0) fade(() => state === 'menu' && load(sel, true)); }
function choose(i) { if (i === sel) return; audio.play('ui'); preview(i); drawMenu(); }
function setTab(t) { tab = t; document.body.dataset.tab = t; ask = ''; audio.play('ui'); preview(t === 'story' ? ix(nextCh()) : ix(t === 'garage' ? 'raid' : t)); drawMenu(); }
const hasLook = i => { const l = LOOKS[i]; return !i || !!save.own['look' + i] || !!l.after && !!save.best[l.after]; };
function refit() { store(); drawMenu(); const s = ms.show; if (!s) return; s.dispose(); G.foes.splice(G.foes.indexOf(s), 1); ms = {}; MISSIONS[loaded].init(ms, true); ring(ms.show.pos, 0x7dffe0, 16, .6); audio.play('clang'); }
async function online(c) {
  const T = c[0], mode = T === 'W' ? 'war' : 'raid'; if (tab !== mode) setTab(mode); ask = 'Connecting...'; drawMenu(); net.name = save.name; code = c;
  try { hostH = await net.join(`${mode}-${c.toLowerCase()}`); } catch (e) { ask = e?.code === 'not_permitted' ? 'This game is not open for online rooms for you yet.' : 'Could not connect. Try again in a moment.'; drawMenu(); return; }
  ask = ''; coop = T === 'T'; seed = [...c].reduce((a, k) => a * 31 + k.charCodeAt(0) | 0, 7) >>> 0; if (state === 'menu') play(true);
}
$('panel').addEventListener('click', e => {
  const m = e.target.closest('[data-m]'); if (m) return choose(+m.dataset.m); const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; const f = save.fit; audio.start();
  if (a === 'play' || a === 'fresh') { if (a === 'fresh') delete ckpt[MISSIONS[sel].id]; delete seenIntro[MISSIONS[sel].id]; seed = Math.floor(rnd(1e6)); if (tab === 'story') seed = 77; play(); } else if (a === 'hostT' || a === 'hostV') { let c = tab === 'war' ? 'W' : a[4]; for (let i = 0; i < 4; i++) c += 'ACDEFGHJKLMNPQRTUVWXY3479'[Math.floor(rnd(25))]; online(c); }
  else if (a === 'join') { const c = $('cd').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!/^[TVW][A-Z0-9]{4}$/.test(c)) { ask = 'Codes have 5 characters and start with T, V or W.'; drawMenu(); } else online(c); }
  else if (a.startsWith('look-')) { const i = +a.slice(5), l = LOOKS[i]; if (!hasLook(i)) { if (!l.price || save.scrap < l.price) return; save.scrap -= l.price; save.own['look' + i] = 1; } f.look = i; store(); audio.play('swap'); const y = $('panel').scrollTop; load(loaded, true); drawMenu(); $('panel').scrollTop = y; ring(G.player.pos, 0x7dffe0, 3, .5, true); } else if (a === 'paint') { f.paint = (f.paint + 1) % PAINT.length; refit(); } else if (a.startsWith('up-')) { const k = a.slice(3), c = up(f[k]); if (f[k] < 4 && save.scrap >= c) { save.scrap -= c; f[k]++; refit(); } }
  else if (a.startsWith('next-')) { const k = a.slice(5), ks = Object.keys({ kind: KINDS, gun: MAIN, gear: GEAR }[k]), n = ks[(ks.indexOf(f[k]) + 1) % ks.length]; if (!save.own[n]) { if (save.scrap < PRICE[n]) return; save.scrap -= PRICE[n]; save.own[n] = 1; } f[k] = n; refit(); }
});
$('panel').addEventListener('input', e => { if (e.target.id === 'nm') { save.name = net.clean(e.target.value); store(); } });
const HELP = { pc: [['Move', 'W A S D'], ['Fire, aim', 'left and right mouse'], ['Slash', 'F, sends shots back'], ['Jump', 'Space, hold to glide'], ['Dash', 'Shift'], ['Overdrive', 'X when the bar is full']], tc: [['Left thumb', 'run'], ['Right thumb', 'look around'], ['Shooting', 'works by itself when you face an enemy'], ['Slash', 'when it glows, someone is close']] };
const HELPR = { pc: [['Use', 'E: drive, board, loot, repair'], ['War table', 'M'], ['Bike', 'B'], ['Equipment', 'G'], ['Drive', 'W S walk, A D turn, mouse aims']], tc: [['Yellow button', 'drive, board, loot, repair'], ['Round map', 'opens the war table'], ['Bike', 'fast travel on sand'], ['Gear', 'your equipment'], ['Driving', 'left thumb steers, right aims']] };
function play(on) {
  if (on !== true) { net.leave(); hostH = null; coop = true; }
  audio.start(); audio.play('ui'); lock(); if (touch) try { document.documentElement.requestFullscreen?.()?.then(() => screen.orientation?.lock?.('landscape')).catch(() => { }); } catch (e) { }
  fade(() => { load(sel, false); if (G.raid && G.raid.mode !== 'story') { openDeploy(true); } else show('play'); const id = MISSIONS[sel].id, line = STORYLINES[id], n = STORY.indexOf(id); document.body.classList.toggle('story', tale(id)); const title = () => { banner(n >= 0 ? MISSIONS[sel].name : MISSIONS[sel].name, n >= 0 ? `Chapter ${n + 1}` : MISSIONS[sel].place); }; if (line?.intro && !start(id) && !seenIntro[id]) { seenIntro[id] = 1; new Cine(line.intro(ms), title, { yaw: G.player.yaw, pitch: 0 }); } else if (n >= 0) title(); else banner(MISSIONS[sel].name, net.on ? `Code ${code}` : MISSIONS[sel].place); const w = !!G.raid, k = w ? 'seenRaid' : 'seen'; if (!save[k]) { $('help').innerHTML = (w ? HELPR : HELP)[touch ? 'tc' : 'pc'].map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join(''); $('help').hidden = false; save[k] = 1; store(); setTimeout(() => $('help').hidden = true, 12000); } $('pcode').textContent = net.on ? `Game code: ${code}` : ''; invites(); });
}
function pause() { if (state !== 'play' || G.over) return; show('pause'); document.exitPointerLock?.(); }
document.addEventListener('visibilitychange', () => { if (net.on && document.hidden) net.push({ h: null, b: Date.now() + 1e12 }); }); // hand the game over while this tab sleeps
function resume() { show('play'); lock(); }
function menu() { if (dep?.active) dep.close(); net.leave(); if (tab === 'story' && save.best[MISSIONS[sel].id]) sel = ix(nextCh()); fade(() => { load(sel, true); drawMenu(); show('menu'); }); }
const win = t => { const o = STORYLINES[MISSIONS[sel].id]?.outro; if (o && !G.over && !G.cine && state === 'play') { const m = MISSIONS[sel]; delete ckpt[m.id]; new Cine(o(ms), () => end(true, t)); } else if (!G.cine) end(true, t); }, lose = t => end(false, MISSIONS[sel].id === 'endless' ? `You lasted ${Math.max(0, ms.w - 1)} full waves.` : t);
let nextT = 0;
function end(ok, text) {
  if (G.over) return; dispatchEvent(new CustomEvent('headwind-end', { detail: !!ok })); G.over = { ok, t: ok ? 1.4 : 1.8 }; const m = MISSIONS[sel], s = G.stats, endless = m.id === 'endless'; audio.play(ok ? 'win' : 'lose'); G.slow = .3; G.slowT = 1.2;
  const acc = s.shots ? Math.round(s.hits / s.shots * 100) : 0, pts = (s.time < m.par ? 2 : s.time < m.par * 1.6 ? 1 : 0) + (s.taken < 80 ? 2 : s.taken < 200 ? 1 : 0) + (acc > 55 ? 1 : 0), gr = ['C', 'B', 'B', 'A', 'A', 'S'][pts];
  const first = !save.best[m.id]; if (ok && (!save.best[m.id] || 'SABC'.indexOf(gr) < 'SABC'.indexOf(save.best[m.id]))) save.best[m.id] = gr;
  const got = (s.scrap || 0) + (ok && tale(m.id) ? (first ? 200 : m.id === 'heist' || m.id === 'jack' ? 80 : 40) : 0); save.scrap += Math.round(got);
  if (endless) save.best.endless = Math.max(save.best.endless || 0, ms.w - 1); store();
  const gift = ok && first && LOOKS.find(l => l.after === m.id), can = !gift && ok && LOOKS.find((l, i) => l.price && !hasLook(i) && save.scrap >= l.price && save.scrap - got < l.price); $('rO').textContent = gift ? `New outfit: ${gift.name}. Put it on in the Garage.` : can ? `You can buy a new outfit now: ${can.name}. Look in the Garage.` : '';
  $('againB').textContent = !ok && start(m.id) ? 'Try again from the checkpoint' : 'Play again'; $('rT').textContent = ok ? (STORY.includes(m.id) ? 'Chapter complete' : 'Mission complete') : endless ? 'Run over' : 'Mission failed'; $('rS').textContent = text; $('rG').textContent = gr; $('rG').hidden = !ok; $('nextB').hidden = !ok || !STORY.includes(m.id) || m.id === 'king'; $('againB').hidden = net.on; if (ok && m.id === 'king') $('rT').textContent = 'The wind is free';
  clearInterval(nextT); $('nextB').textContent = 'Next chapter'; if (!$('nextB').hidden && !TEST) { let n = 7; nextT = setInterval(() => { if (state === 'end') { if (document.hidden) return; if (--n <= 0) { clearInterval(nextT); $('nextB').click(); } else $('nextB').textContent = `Next chapter in ${n}`; } else if (!G.over) clearInterval(nextT); }, 1000); }
  $('rL').innerHTML = [['Time', `${Math.floor(s.time / 60)}:${String(Math.floor(s.time % 60)).padStart(2, '0')}`], ['Accuracy', acc + '%'], ['Damage taken', Math.round(s.taken)], ['Scrap earned', Math.round(got)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
}
$('list').onclick = e => { const b = e.target.closest('[data-t]'); if (b) setTab(b.dataset.t); };
$('againB').onclick = $('againB2').onclick = play; $('pauseB').onclick = pause; $('resB').onclick = resume; $('menuB').onclick = $('menuB2').onclick = menu; $('nextB').onclick = () => { sel = ix(STORY[STORY.indexOf(MISSIONS[sel].id) + 1]); delete ckpt[MISSIONS[sel].id]; delete seenIntro[MISSIONS[sel].id]; play(); };
const sync = () => { $('asB').textContent = 'Auto shoot: ' + (save.assist !== false ? 'on' : 'off'); document.body.classList.toggle('ez', helpOn()); $('fxB').textContent = 'Effects: ' + (fx.calm ? 'calm' : 'full'); $('sndB').textContent = 'Sound: ' + (save.sound ? 'on' : 'off'); $('qB').textContent = 'Graphics: ' + ['light', 'medium', 'high', 'ultra'][quality.level]; $('sens').value = save.sens; };
$('asB').onclick = () => { save.assist = save.assist === false; store(); sync(); }; $('fxB').onclick = () => { save.full = fx.calm; fx.set(!fx.calm); store(); sync(); }; $('sndB').onclick = () => { save.sound = !save.sound; audio.set(save.sound); store(); sync(); }; $('qB').onclick = () => { quality.level = save.quality = (quality.level + 1) % 4; quality.ratio = 1; save.auto = null; adaptReset(); resize(); store(); sync(); }; $('sens').oninput = e => { save.sens = +e.target.value; store(); };

// ---------- HUD drawing ----------
const mk = Array.from({ length: 12 }, () => { const e = document.createElement('div'); $('marks').append(e); return e; }), mapC = $('map').getContext('2d'); let mapT = 0;
function drawRaid(dt) {
  const w = G.raid, P = G.player, W = innerWidth, H = innerHeight, q = state === 'play' ? w.prompt() : null; $('use').hidden = !q; $('use').classList.toggle('quiet', !!q && q.text.startsWith('Leave')); if (q) set('useT', q.text);
  const c = P.seat || P.on?.team === w.team && P.on ? P.on : w.me, ok = c && !c.dead; set('cN', ok ? `${c.name === KINDS[c.kind].name ? c.name : KINDS[c.kind].name} ${Math.max(0, Math.round(c.hp / c.max * 100))}%` : 'No crawler'); sty('cB', '--v', ok ? Math.max(0, c.hp / c.max).toFixed(2) : '0'); set('bag', w.carryN ? `Carrying ${w.carryN} of 5` : ''); const gt = Math.max(0, Math.ceil(w.gearT || 0)); set('gearN', gt ? `${GEAR[w.fit.gear]} ${gt}` : `${GEAR[w.fit.gear]} ready`);
  const L = [...(w.marks || []).map(m => ({ p: m.p, t: m.t, y: 5, k: 'q' }))]; const D = p => Math.hypot(p.x - P.pos.x, p.z - P.pos.z);
  if (w.mode === 'raid') { if (w.call) L.push({ p: w.call.b, t: 'Beacon', y: 8, k: 'q' }); else { if ((w.me?.hold || w.carryN) || w.left < 200) w.constructor && G.map.beacons.forEach(b => L.push({ p: b, t: 'Beacon', y: 10, k: 'q' })); G.map.sites.filter(s => w.crates.some(k => k.site === s.id)).sort((a, b) => D(a) - D(b)).slice(0, 3).forEach(s => L.push({ p: s, t: s.name, y: 24 })); } if (P.on !== w.me && w.me && !w.me.dead) L.push({ p: w.me.pos, t: 'Your crawler', y: 6, k: 'me' }); for (const k of w.crates) if (D(k.pos) < 34 && L.length < 9) L.push({ p: k.pos, t: '', y: 1.3, k: k.rare ? 'q' : 'me' }); }
  if (w.points) w.points.forEach((p, i) => L.push({ p, t: 'Rig ' + 'ABC'[i], y: 20, k: !p.owner ? '' : p.owner === w.team ? 'me' : 'bad' }));
  for (const f of G.foes) if (!f.dead && L.length < 12) { if (f.cr && f !== w.me && f !== w.vault && D(f.pos) < 230 && !(w.marks || []).some(m => m.p === f.pos)) L.push({ p: f.pos, t: f.name, y: 6, k: f.team === w.team ? 'me' : 'bad', h: f.hp / f.max }); else if (f.avatar && !(f.f & 2)) L.push({ p: f.pos, t: net.nameOf(f.peer), y: 2.6, k: f.team === w.team ? 'me' : 'bad' }); }
  mk.forEach((e, i) => { const m = L[i]; if (!m) { if (e.style.display !== 'none') e.style.display = 'none'; return; } t2.set(m.p.x, num0(m.p.y) + m.y, m.p.z); const on = scr(t2, t1); if (!on && m.k !== 'q') { e.style.display = 'none'; return; } let { x, y } = t1; if (!on) { if (t1.z > 1) { x = -x; y = -y; } const g = Math.max(Math.abs(x), Math.abs(y)) || 1; x = x / g * .86; y = clamp(y / g * .7, -.45, .6); } const txt = m.t ? `${m.t}  ${Math.round(D(m.p))} m` : ''; if (e.textContent !== txt) e.textContent = txt; const cl = (m.k || '') + (m.h !== undefined ? ' hb' : ''); if (e.className !== cl) e.className = cl; e.style.cssText = `display:block;--v:${m.h ?? 0};transform:translate(${(x * .5 + .5) * W}px,${(-y * .5 + .5) * H}px) translate(-50%,-100%)`; });
  if ((mapT -= dt) > 0) return; mapT = .1; const x = mapC, S = 132, Rg = 210, co = Math.cos(P.yaw), si = Math.sin(P.yaw), pt = p => { const dx = p.x - P.pos.x, dz = p.z - P.pos.z; let a = (co * dx - si * dz) / Rg, b = (si * dx + co * dz) / Rg; const l = Math.hypot(a, b); if (l > .92) { a *= .92 / l; b *= .92 / l; } return [66 + a * 62, 66 + b * 62, l > .92]; };
  x.clearRect(0, 0, S, S); x.fillStyle = 'rgba(29,16,8,.55)'; x.beginPath(); x.arc(66, 66, 64, 0, 7); x.fill(); x.strokeStyle = 'rgba(244,223,184,.35)'; x.lineWidth = 2; x.stroke(); const dot = (p, col, r, sq) => { const [a, b] = pt(p); x.fillStyle = col; if (sq) x.fillRect(a - r, b - r, r * 2, r * 2); else { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } };
  for (const s of G.map.sites) dot(s, w.mode !== 'raid' || w.crates.some(k => k.site === s.id) ? '#f4dfb8' : 'rgba(244,223,184,.35)', 3.5, 1); if (w.mode === 'raid') for (const b of G.map.beacons) { const [a, d] = pt(b); x.strokeStyle = '#ffb84a'; x.lineWidth = 3; x.beginPath(); x.arc(a, d, 6, 0, 7); x.stroke(); } if (w.points) w.points.forEach(p => dot(p, !p.owner ? '#f4dfb8' : p.owner === w.team ? '#8dffe4' : '#ff5a3c', 7)); (w.marks || []).forEach(m => dot(m.p, '#ffb84a', 5));
  for (const f of G.foes) if (!f.dead) { if (f.cr) dot(f.pos, f.team === w.team ? '#8dffe4' : '#ff5a3c', 5); else if (f.team === w.team ? f.avatar : f.pos.distanceTo(P.pos) < 90) dot(f.pos, f.team === w.team ? '#8dffe4' : '#ff5a3c', 2.4); } x.fillStyle = '#fff'; x.beginPath(); x.moveTo(66, 58); x.lineTo(71, 72); x.lineTo(66, 69); x.lineTo(61, 72); x.fill();
}
function drawStory() { // markers and the Use button outside the desert
  const u = ms.use, P = G.player; $('use').hidden = !u; $('use').classList.remove('quiet'); if (u) set('useT', u.text); const L = ms.marks || [], W = innerWidth, H = innerHeight;
  mk.forEach((e, i) => { const m = L[i]; if (!m) { if (e.style.display !== 'none') e.style.display = 'none'; return; } t2.copy(m.p); t2.y += m.y ?? 3; const on = scr(t2, t1); let { x, y } = t1; if (!on) { if (t1.z > 1) { x = -x; y = -y; } const g = Math.max(Math.abs(x), Math.abs(y)) || 1; x = x / g * .86; y = clamp(y / g * .7, -.45, .6); } const txt = `${m.t}  ${Math.round(P.pos.distanceTo(m.p))} m`; if (e.textContent !== txt) e.textContent = txt; if (e.className !== 'q') e.className = 'q'; e.style.cssText = `display:block;transform:translate(${(x * .5 + .5) * W}px,${(-y * .5 + .5) * H}px) translate(-50%,-100%)`; });
}
let padT = 0; const padOn = { over: false, bike: false, gear: false, hot: false, crw: false };
function drawPad(dt) {
  if (!touch || (padT -= dt) > 0) return; padT = .1; const P = G.player, w = G.raid, live = w && w.mode !== 'story', on = { over: P.charge >= 1 || P.over > 0, bike: !!w && !P.on && !P.seat && !P.board && (live || w.runner && !w.runner.dead || P.bike), gear: !!w && !P.dead && !(w.gearT > 0) && (w.fit.gear === 'medgel' ? P.hp < 75 : live), crw: !!live || !!w && w.me && !w.me.dead && w.me.hp < w.me.max * .7, hot: false };
  if (!G.map.fly && !P.seat) for (const f of G.foes) if (!f.dead && !f.ally && f.rig && !(f.team !== undefined && f.team === P.team) && f.pos.distanceTo(P.pos) < (f.guard ? 7 : 3.6)) on.hot = true;
  if (on.gear && !padOn.gear) document.querySelector('[data-b=gear] span').textContent = w.fit.gear === 'medgel' ? 'Heal' : 'Gear';
  for (const k in on) if (on[k] !== padOn[k]) { padOn[k] = on[k]; document.body.classList.toggle('p-' + k, on[k]); }
}
const num0 = n => Number.isFinite(n) ? n : 0;
const scr = (p, o) => { o.copy(p).project(camera); return o.z < 1 && Math.abs(o.x) < 1.05 && Math.abs(o.y) < 1.05; };
function drawHud(dt) {
  const P = G.player, W = innerWidth, H = innerHeight, n = Math.ceil(P.hp / 10);
  if (hud.n !== n) { hud.n = n; hpI.forEach((e, i) => e.className = i < n ? 'on' : ''); $('hpBox').classList.toggle('low', P.hp < 35); }
  set('hpN', Math.ceil(P.hp)); sty('heat', '--v', P.heat.toFixed(2)); $('cross').classList.toggle('hot', P.locked); set('oh', P.locked ? 'Overheated' : ''); sty('dash', '--v', (P.dashes / 2).toFixed(2)); sty('over', '--v', (P.over > 0 ? P.over / 6 : P.charge).toFixed(2)); $('over').classList.toggle('full', P.charge >= 1 || P.over > 0);
  hitT -= dt; const hc = hitT > 0 ? hitK : ''; if (hud.hc !== hc) { hud.hc = hc; $('hm').setAttribute('class', hc); }
  hurtT = Math.max(0, hurtT - dt * 1.6); streak.t -= dt; grade.uniforms.uHurt.value = fx.calm ? Math.max(hurtT * .4, P.hp < 35 ? .18 : 0) : Math.max(hurtT, P.hp < 35 ? .25 + .1 * Math.sin(U.time.value * 6) : 0);
  const b = ms.boss, on = !!b && !b.dead; $('boss').hidden = !on;
  if (on) { set('bN', b.name); const parts = b.legs || b.pods || b.eng || []; const tot = parts.reduce((a, q) => a + (q.max || 900), b.max), now = parts.reduce((a, q) => a + Math.max(0, q.hp), b.hp); sty('bB', '--v', Math.max(0, now / tot).toFixed(3)); }
  let i = 0;
  for (const f of G.foes) if (f.boss && !f.dead) for (const h of f.hits) if (h.label && !h.off && i < tags.length) {
    const e = tags[i++], ok = scr(h.p, t1), q = h.leg || h.pod || h.part, k = q ? q.hp / (q.max || 900) : f.hp / f.max; let { x, y } = t1;
    if (!ok) { if (t1.z > 1) { x = -x; y = -y; } const m = Math.max(Math.abs(x), Math.abs(y)) || 1; x = x / m * .9; y = clamp(y / m * .8, -.7, .7); }
    const s = ok ? clamp(h.r / camera.position.distanceTo(h.p) * H * 1.5, 24, 150) : 16; e.className = ok ? '' : 'out'; e.style.cssText = `display:block;--v:${k.toFixed(2)};width:${s}px;height:${s}px;transform:translate(${(x * .5 + .5) * W - s / 2}px,${(-y * .5 + .5) * H - s / 2}px)`;
  }
  for (; i < tags.length; i++) if (tags[i].style.display !== 'none') tags[i].style.display = 'none';
  for (const q of nums) { if (q.life <= 0) { if (q.e.style.opacity !== '0') q.e.style.opacity = '0'; continue; } q.life -= dt; q.p.y += dt * (G.map.fly ? 7 : 1.4); const ok = scr(q.p, t1); q.e.style.opacity = ok ? Math.min(1, q.life * 4) : '0'; if (ok) q.e.style.transform = `translate(${(t1.x * .5 + .5) * W}px,${(-t1.y * .5 + .5) * H}px) translate(-50%,-50%)`; }
  sty('wA', '--r', (Math.atan2(wind.base.x, -wind.base.z) + P.yaw).toFixed(2) + 'rad'); set('wS', Math.round(U.wind.value.length() * 3.6) + ' km/h'); if (say.t > 0 && (say.t -= dt) <= 0) $('radio').className = ''; drawPad(dt); if (G.raid) drawRaid(dt); else drawStory();
}

// ---------- main loop ----------
function step(dt) {
  if (state === 'deploy' && dep.active) { grade.uniforms.uHurt.value = 0; roomAbove(); dep.update(dt); drawPins(); if (dFirst && !dep.view && !net.on) { U.time.value += dt; audio.update(.2); return; } if (!dep.active) return; inp.x = inp.y = inp.lx = inp.ly = 0; inp.fire = false; }
  if (state === 'pause' && !net.on || state === 'end' && G.over?.still > 6) return; let k = 1; if (G.slowT > 0) { G.slowT -= dt; k = net.on ? 1 : G.slow; } if (state === 'pause') { inp.x = inp.y = inp.lx = inp.ly = 0; inp.fire = false; }
  const P = G.player, over = P.over > 0, pd = dt * k * (over ? .9 : 1), wd = dt * k * (over && !net.on ? .32 : 1); U.time.value += wd; wind.update(wd); G.shake = Math.max(0, G.shake - dt * 2.4);
  grade.uniforms.uFocus.value = damp(grade.uniforms.uFocus.value, over ? 1 : 0, 8, dt); grade.uniforms.uWarp.value = damp(grade.uniforms.uWarp.value, P.dash > 0 ? (fx.calm ? .25 : 1) : 0, 10, dt); G.map.update(wd);
  if (state === 'menu') {
    updateStory(wd); if (P.rig) { P.ground = true; animate(wd); } else { P.pos.y = 25 + Math.sin(camT * .8) * .5; P.vel.set(Math.sin(camT * .5) * 5, 0, 0); poseShip(wd); }
    if (ms.boss instanceof Mech) ms.boss.speed = 0; G.foes.forEach(f => f.update(wd)); menuCamera(dt);
  } else {
    if (!G.over) G.stats.time += dt; else G.over.still = (G.over.still || 0) + dt; updatePlayer(pd); for (const f of [...G.foes]) f.update(wd);
    for (let i = G.foes.length - 1; i >= 0; i--) if (G.foes[i].gone) { G.foes[i].dispose?.(); G.foes.splice(i, 1); }
    updateShots(wd); updateStory(wd); if (G.cine) { inp.fire = false; } else if (G.raid) { if (!G.over) G.raid.update(wd); } else if (!G.over) MISSIONS[sel].tick(ms, wd); if (G.cine) { if (state !== 'pause') G.cine.update(dt); grade.uniforms.uHurt.value = 0; } else { updateCamera(dt); if (state !== 'deploy') drawHud(dt); } if (G.over && (G.over.t -= dt) < 0 && (state === 'play' || state === 'deploy') && !(dep?.active && dep.close())) { show('end'); document.exitPointerLock?.(); }
  }
  for (let i = arcs.length - 1; i >= 0; i--) { const a = arcs[i]; a.t += pd * 4.2; a.m.material.uniforms.k.value = a.t; if (a.t >= 1) { G.root.remove(a.m); a.m.material.dispose(); arcs.splice(i, 1); } }
  updateFx(wd); U.player.value.copy(P.pos); camera.updateMatrixWorld(); camera.getWorldDirection(t1); U.focus.value.copy(camera.position).addScaledVector(t1.setY(t1.y * .3), G.map.fly ? 50 : 22); if (!G.map.fly) U.focus.value.y = P.on ? P.pos.y - 7 : P.pos.y;
  followSun(G.map.fly ? P.pos : t1.copy(P.pos).addScaledVector(state === 'menu' ? t2.set(0, 0, 0) : aimD, 9).setY(P.pos.y)); audio.update(state === 'menu' ? .2 : G.over ? .1 : ms.boss || G.raid?.call || G.raid?.war ? 1 : alive() > (G.raid ? 3 : 0) ? .7 : .3);
}
let last = 0;
function frame(t) { requestAnimationFrame(frame); if (warming) { last = 0; return; } const real = (t - last) / 1000; if (last && state !== 'pause' && real < .3) adapt(real); last = t; step(clamp(real, .001, .05)); composer.render(); }
fx.set(!save.full); sync(); resize(); setTab(invited ? invited[0] === 'W' ? 'war' : 'raid' : 'story'); load(sel, true); drawMenu(); net.changed = () => { if (state === 'menu') drawMenu(); }; net.lost = () => { if (G.raid && state === 'play') say('Ines', 'Connection lost. You play on alone.'); }; net.init(); show('menu'); $('fade').className = ''; window.HWON = true; $('wait')?.remove();
if (TEST) window.HW = { eng, Fighter, threat, Npc, LOOK, startIntro: () => new Cine(STORYLINES[MISSIONS[sel].id].intro(ms), null, { yaw: G.player.yaw, pitch: 0 }), win: t => win(t), STORYLINES, ckpt, seenIntro, X, openDeploy, drop, openMap, closeMap, get dep() { return dep; }, get spots() { return dSpots; }, set pick(i) { dPick = dep.pick = i; }, net, save, online, setTab, choose, ix, play, get ask() { return ask; }, get code() { return code; }, G, inp, key, press, load, show, step, render: () => composer.render(), U, camera, THREE, MISSIONS, audio, drawMenu, get ms() { return ms; }, get state() { return state; } };
else requestAnimationFrame(frame);
