// Battles — "In this arena, nobody picks their own weapon."
window.EPISODE = {
  title: ['', 'BATTLES'], titleColor: '#ff5a3a',
  build(E) {
    const { box, mat, glow, texMat, rnd, scene } = E;
    E.seed(33);
    const B = this.B = {};
    scene.background = new THREE.Color(0x8cc8ff);
    E.hemi.intensity = 1.2; E.sun.intensity = 2.4;
    // sand floor + round arena wall + crowd
    const sand = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, 1, 48), texMat(0xd8b878, 0.25, 30, 30));
    sand.position.y = -0.5; sand.receiveShadow = true; scene.add(sand);
    box(600, 1, 600, mat(0x5a8a40), 0, -1.2, 0);
    const wallM = texMat(0xb09a7a, 0.3, 4, 2);
    const crowdCols = [0xd04040, 0x4080d0, 0xe0c040, 0x50b050, 0xb060c0, 0xf09040, 0xeeeeee];
    B.crowd = [];
    for (let i = 0; i < 48; i++) {
      const a = i / 48 * Math.PI * 2;
      const seg = box(8.2, 8, 3, wallM, Math.cos(a) * 61, 4, Math.sin(a) * 61); seg.rotation.y = -a + Math.PI / 2;
      // stands with blocky spectators
      for (let r = 0; r < 2; r++) {
        const R = 66 + r * 5;
        const p = box(1.6, 2.2, 1.6, mat(crowdCols[(i + r * 3) % 7]), Math.cos(a) * R, 9 + r * 3, Math.sin(a) * R, scene, false);
        const h = box(1.2, 1.2, 1.2, mat(0xf5d34a), Math.cos(a) * R, 10.8 + r * 3, Math.sin(a) * R, scene, false);
        B.crowd.push([p, h, 9 + r * 3, i + r]);
        box(9, 3, 4, wallM, Math.cos(a) * R, 6.5 + r * 3, Math.sin(a) * R, scene, false).rotation.y = -a + Math.PI / 2;
      }
    }
    // crates / cover
    for (let i = 0; i < 8; i++) { const a = rnd() * 6.28, r = 18 + rnd() * 30; box(4, 4, 4, texMat(0x9a6a3a, 0.3, 1, 1), Math.cos(a) * r, 2, Math.sin(a) * r).rotation.y = rnd(); }
    // players
    B.sniper = E.makeChar({ shirt: 0x2a2a30, pants: 0x3a4a2a, hair: 0x1a1a1a, tool: 'sniper' });
    B.flame = E.makeChar({ shirt: 0xe04080, pants: 0x3a2a5a, hair: 0xf0a020, tool: 'flame' });
    B.kid = E.makeChar({ shirt: 0x40a0e0, pants: 0x2a3a6a, hair: 0x6a3a1a, tool: 'hammer', scale: 0.85 });
    B.bully = E.makeChar({ shirt: 0x3a8a3a, pants: 0x2a2a2a, hat: 'helmet', tool: 'sword' });
    B.players = [B.sniper, B.flame, B.kid, B.bully];
    B.extras = [];
    for (let i = 0; i < 6; i++) B.extras.push(E.makeChar({ shirt: crowdCols[i], pants: 0x2a2a3a, hair: [0x3a2a1a, 0x1a1a1a, 0xc09040][i % 3], tool: 'none' }));
    // weapon "slot" boxes over heads
    B.slots = B.players.map(() => { const g = new THREE.Group(); scene.add(g); box(2.4, 2.4, 0.4, glow(0xffffff, 0.6), 0, 0, 0, g, false); return g; });
    // sniper beam
    B.beam = box(0.3, 0.3, 60, glow(0xff3030, 3), 0, 0, 0, scene, false);
  },

  render(E, t) {
    const B = this.B, { S, V, lerp, ease, lerpV, shot } = E;
    [...B.players, ...B.extras].forEach(c => { c.visible = false; c.rotation.set(0, 0, 0); c.position.y = 0; E.face(c, 'happy'); c.userData.tool.visible = true; });
    B.slots.forEach(s => s.visible = false); B.beam.visible = false;
    E.fillAmount = 60;
    // crowd bobbing
    B.crowd.forEach(([p, h, y, i]) => { const b = Math.max(0, Math.sin(t * 8 + i)) * 0.5; p.position.y = y + b; h.position.y = y + 1.8 + b; });
    const ring = (list, r, ph = 0) => list.forEach((c, i) => { const a = i / list.length * Math.PI * 2 + ph; c.visible = true; c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); c.lookAt(0, 0, 0); });

    if (t < S('random')) { // the arena
      const k = ease(t / S('random'));
      ring(B.players, 12, 0.4); B.players.forEach((c, i) => { c.userData.tool.visible = false; E.pose(c, t, 'idle', i); });
      shot(lerpV([0, 55, 70], [0, 30, 42], k), V(0, 2, 0));
    } else if (t < S('sniper')) { // slot machines over heads
      const k = (t - S('random')) / (S('sniper') - S('random'));
      B.players.forEach((c, i) => {
        c.visible = true; c.position.set((i - 1.5) * 5, 0, 0); c.rotation.y = 0; E.pose(c, t, 'idle', i);
        c.userData.tool.visible = k > 0.55 + i * 0.1;
        const s = B.slots[i]; s.visible = true; s.position.set((i - 1.5) * 5, 8.2, 0);
        const spinning = k < 0.55 + i * 0.1;
        const col = spinning ? [0xff4040, 0x40c0ff, 0xffd040, 0x60e060, 0xc060ff][Math.floor(t * 18 + i) % 5] : [0x303038, 0xe04080, 0x40a0e0, 0x3a8a3a][i];
        s.children[0].material.color.setHex(col); s.children[0].material.emissive.setHex(col);
        s.rotation.y = spinning ? t * 14 : 0;
        if (!spinning) E.face(c, i === 2 ? 'shock' : 'smirk');
      });
      shot(V(0, 7, 27), V(0, 5, 0));
    } else if (t < S('flame')) { // sniper
      const k = (t - S('sniper')) / (S('flame') - S('sniper'));
      const c = B.sniper; c.visible = true; c.position.set(0, 0, 0); c.rotation.y = -0.4; E.pose(c, t, 'aim'); E.face(c, 'cool');
      if (k > 0.45 && k < 0.65) { B.beam.visible = true; B.beam.position.set(-0.6 * 30 + 1, 3.9, 30 * 0.92); B.beam.rotation.y = -0.4; B.beam.position.set(Math.sin(-0.4) * 31, 3.9, Math.cos(-0.4) * 31); }
      shot(V(5.5 - k * 1.2, 5.2, 11 - k), V(-0.5, 4.2, 1));
    } else if (t < S('hammer')) { // flamethrower
      const k = (t - S('flame')) / (S('hammer') - S('flame'));
      const c = B.flame; c.visible = true; c.position.set(0, 0, 0); c.rotation.y = 0.5; E.pose(c, t, 'aim'); E.face(c, 'laugh');
      for (let j = 0; j < 4; j++) E.burst(t, S('flame') + 0.4 + j * 0.12, V(Math.sin(0.5) * 6, 3.9, Math.cos(0.5) * 6), [0xff6a10, 0xffc020, 0xff3010, 0xffe060][j], 22, 16, 0.6, -4, 0.45);
      shot(V(-4 + k, 5.2, 12), V(1.2, 4, 2));
    } else if (t < S('laugh')) { // the kid with the hammer
      const k = (t - S('hammer')) / (S('laugh') - S('hammer'));
      const c = B.kid; c.visible = true; c.position.set(0, 0, 0); E.pose(c, t, 'hold'); E.face(c, k > 0.5 ? 'shock' : 'happy');
      c.userData.armR.rotation.x = -0.5;
      shot(V(0, 3.4, lerp(10, 6.5, ease(k))), V(0, 3.4, 0));
      E.popups.push({ text: '🔨 ?', x: 0.5, y: 0.2, size: 70, color: '#fff' });
    } else if (t < S('jump')) { // everyone laughs
      const k = (t - S('laugh')) / (S('jump') - S('laugh'));
      ring([B.sniper, B.flame, B.bully, ...B.extras.slice(0, 3)], 9, -0.3);
      [B.sniper, B.flame, B.bully, ...B.extras.slice(0, 3)].forEach((c, i) => { E.pose(c, t, 'laugh', i); E.face(c, 'laugh'); });
      const kid = B.kid; kid.visible = true; kid.position.set(0, 0, 0); kid.rotation.y = 0; E.face(kid, 'shock'); E.pose(kid, t, 'hold');
      E.popups.push({ text: 'HAHA', x: 0.25, y: 0.3, size: 60, color: '#fff' }, { text: 'LOL', x: 0.75, y: 0.36, size: 60, color: '#fff' });
      shot(V(0, 16, 22), V(0, 3, 0));
    } else if (t < S('smash')) { // super jump
      const k = (t - S('jump')) / (S('smash') - S('jump'));
      const kid = B.kid; kid.visible = true; kid.rotation.y = 0;
      const jumpT = E.clamp01((k - 0.55) / 0.45);
      kid.position.set(0, Math.sin(jumpT * Math.PI * 0.5) * 34, 0);
      E.face(kid, jumpT > 0 ? 'cool' : 'smirk'); E.pose(kid, t, jumpT > 0 ? 'raise' : 'idle');
      if (jumpT === 0) E.burst(t, S('jump') + 0.2, V(0, 0.5, 0), 0x60c0ff, 20, 8, 1.2, 0, 0.4);
      ring([B.sniper, B.flame, B.bully], 10, 0.6); [B.sniper, B.flame, B.bully].forEach((c, i) => { E.face(c, jumpT > 0 ? 'shock' : 'laugh'); E.pose(c, t, 'idle', i); });
      shot(V(0, 6 + kid.position.y * 0.85, 26), V(0, 3 + kid.position.y, 0));
      E.burst(t, S('jump') + (S('smash') - S('jump')) * 0.55, V(0, 1, 0), 0xd8b878, 40, 20, 0.8);
    } else if (t < S('now')) { // the smash
      const d = t - S('smash');
      const kid = B.kid; kid.visible = true; kid.position.set(0, Math.max(0, 20 - d * 80), 0); E.face(kid, 'angry'); E.pose(kid, t, d < 0.3 ? 'raise' : 'swing');
      const victims = [B.sniper, B.flame, B.bully];
      victims.forEach((c, i) => {
        const a = i / 3 * Math.PI * 2 + 0.6; const hitT = 0.25 + i * 0.5;
        c.visible = true; E.face(c, 'shock');
        const fly = Math.max(0, d - hitT);
        c.position.set(Math.cos(a) * (8 + fly * 30), fly * 26 - fly * fly * 20, Math.sin(a) * (8 + fly * 30));
        c.rotation.set(fly * 8, -a, fly * 5);
        if (fly > 0 && fly < 0.4) E.popups.push({ text: 'KO!', x: 0.5 + Math.cos(a) * 0.25, y: 0.35 - i * 0.04, size: 80, color: '#ff4040' });
      });
      E.burst(t, S('smash') + 0.25, V(0, 0.5, 0), 0xd8b878, 60, 26, 1.0);
      E.flash = d < 0.15 ? 0.6 * (1 - d / 0.15) : 0;
      shot(V(0, 9, 19), V(0, 3.5, 0), d < 0.5 ? 0.8 : 0, t);
    } else if (t < S('cta')) { // now everyone wants the hammer
      const k = (t - S('now')) / (S('cta') - S('now'));
      const kid = B.kid; kid.visible = true; kid.position.set(0, 2.5, 0); kid.rotation.y = Math.atan2(Math.sin(t * 0.6), Math.cos(t * 0.6)); E.face(kid, 'cool'); E.pose(kid, t, 'raise');
      ring([B.sniper, B.flame, B.bully, ...B.extras], 7 - k * 1.5, 0.3);
      [B.sniper, B.flame, B.bully, ...B.extras].forEach((c, i) => { c.userData.tool.visible = false; E.pose(c, t, 'cheer', i); E.face(c, 'shock'); });
      shot(V(Math.sin(t * 0.6) * 15, 11, Math.cos(t * 0.6) * 15), V(0, 6, 0));
    } else { // title
      const k = (t - S('cta')) / 1.2;
      B.players.forEach((c, i) => { c.visible = true; c.position.set((i - 1.5) * 4.2, 0, 0); c.rotation.y = 0; E.pose(c, t, i === 2 ? 'raise' : 'cheer', i); E.face(c, ['cool', 'laugh', 'cool', 'smirk'][i]); });
      E.burst(t, S('cta') + 0.2, V(0, 9, 0), 0xffd040, 70, 20, 2.6, 14, 0.5);
      shot(V(0, 5, 20), V(0, 4.5, 0));
      E.title = Math.min(1, k);
    }
  },
};
