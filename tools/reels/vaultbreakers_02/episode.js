// Vaultbreakers — "In this dungeon, there's one rule." (the Hunter)
window.EPISODE = {
  title: ['VAULT', 'BREAKERS'], titleColor: '#5fe0ff',
  build(E) {
    const { box, mat, glow, texMat, rnd, scene } = E;
    E.seed(77);
    const B = this.B = {};
    scene.background = new THREE.Color(0x05050a);
    E.hemi.color.setHex(0x3a3550); E.hemi.groundColor.setHex(0x15101a); E.hemi.intensity = 0.7; E.sun.intensity = 0.25;
    const floor = texMat(0x4a4a52, 0.35, 30, 30), wall = texMat(0x55555e, 0.35, 20, 6);
    box(120, 1, 120, floor, 0, -0.5, 0);
    box(120, 30, 2, wall, 0, 15, -40); box(120, 30, 2, wall, 0, 15, 42); box(2, 30, 120, wall, -40, 15, 0); box(2, 30, 120, wall, 40, 15, 0);
    box(120, 2, 120, mat(0x1a1a1e), 0, 30, 0);
    for (const x of [-28, -14, 14, 28]) for (const z of [-25, 0, 25]) {
      box(3, 30, 3, wall, x, 15, z);
      box(0.6, 1.4, 0.6, glow(0xff8a2a, 3), x, 9, z + 1.8, scene, false);
    }
    B.torches = [];
    for (const [x, z] of [[-14, -20], [14, -20], [-14, 15], [14, 15]]) { const l = new THREE.PointLight(0xff8a3a, 120, 60, 1.6); l.position.set(x, 10, z); scene.add(l); B.torches.push(l); }
    // bones + cobwebs
    for (let i = 0; i < 18; i++) box(0.4, 0.3, 1.6, mat(0xe8e4d8), (rnd() - 0.5) * 70, 0.15, (rnd() - 0.5) * 70, scene, false).rotation.y = rnd() * 3;
    // the Hunter's alcove
    box(16, 1, 8, mat(0x2a1a1a), 0, 0.5, -34);
    box(16, 20, 1, mat(0x200a0a), 0, 10, -38.8, scene, false);
    B.hunter = E.makeChar({ shirt: 0x1c1c22, pants: 0x101014, hat: 'hood', hoodColor: 0x0a0a0c, cape: 0x4a0808, tool: 'sword', toolColor: 0xff2020, skin: 0x2a2a30, scale: 2.1 });
    { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#16161a'; g.fillRect(0, 0, 32, 32); g.fillStyle = '#000'; g.fillRect(6, 9, 20, 9);
      const tx = new THREE.CanvasTexture(c); tx.magFilter = THREE.NearestFilter; tx.colorSpace = THREE.SRGBColorSpace; B.hunter.userData.faceMat.map = tx; }
    B.hEye = glow(0xff1010, 0); B.hEye.emissiveIntensity = 0;
    box(0.3, 0.22, 0.05, B.hEye, -0.3, 4.75, 0.66, B.hunter, false); box(0.3, 0.22, 0.05, B.hEye, 0.3, 4.75, 0.66, B.hunter, false);
    B.hLight = new THREE.PointLight(0xff2020, 0, 60, 1.4); scene.add(B.hLight);
    // chests
    const gold = E.mat(0xffd23a, { metalness: 0.5, roughness: 0.35, emissive: 0xb08000, emissiveIntensity: 0.7 });
    B.chests = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group(); scene.add(g);
      box(3, 2, 2, mat(0x7a4a22), 0, 1, 0, g); box(3.1, 0.3, 2.1, gold, 0, 1.2, 0, g, false);
      const lid = new THREE.Group(); lid.position.set(0, 2, -1); g.add(lid); box(3, 0.8, 2, mat(0x8a5a2a), 0, 0.4, 1, lid);
      g.position.set(-12 + i * 8, 0, 4 + (i % 2) * 4); g.userData.lid = lid; B.chests.push(g);
    }
    // the gate (bars on the left wall)
    B.gate = new THREE.Group(); scene.add(B.gate);
    const iron = E.mat(0x3a3a40, { metalness: 0.7, roughness: 0.4 });
    for (let i = 0; i < 9; i++) box(0.7, 18, 0.7, iron, 0, 9, -8 + i * 2, B.gate);
    box(1, 1, 18, iron, 0, 2, 0, B.gate); box(1, 1, 18, iron, 0, 12, 0, B.gate);
    box(1.2, 18, 18, mat(0x8a7a60), -39.3, 9, 0, scene, false); // daylight-ish doorway behind
    B.gate.position.set(-38, 18, 0);
    // portal
    B.portal = new THREE.Group(); scene.add(B.portal);
    B.portal.add(new THREE.Mesh(new THREE.TorusGeometry(7, 1, 12, 40), glow(0x40e0ff, 2.5)));
    B.portal.add(new THREE.Mesh(new THREE.CircleGeometry(6.6, 40), new THREE.MeshBasicMaterial({ color: 0x9af4ff, transparent: true, opacity: 0.75 })));
    B.pLight = new THREE.PointLight(0x40e0ff, 70, 60, 1.4); B.pLight.position.z = -4; B.portal.add(B.pLight);
    B.portal.position.set(0, 8, 36); B.portal.rotation.y = Math.PI;
    // crew
    B.fighter = E.makeChar({ shirt: 0xc03030, pants: 0x4a2a2a, hat: 'helmet', tool: 'sword' });
    B.rogue = E.makeChar({ shirt: 0x2a2a30, pants: 0x1a1a20, hat: 'hood', hoodColor: 0x3a2a5a, tool: 'dagger' });
    B.ranger = E.makeChar({ shirt: 0x3a8a3a, pants: 0x4a3a22, hat: 'hood', hoodColor: 0x2f6a2a, tool: 'bow' });
    B.crew = [B.fighter, B.rogue, B.ranger];
  },

  render(E, t) {
    const B = this.B, { S, V, lerp, ease, lerpV, shot } = E;
    B.crew.forEach(c => { c.visible = false; c.rotation.set(0, 0, 0); c.position.set(0, 0, 0); c.scale.setScalar(1); E.face(c, 'happy'); });
    const H = B.hunter; H.visible = true; H.position.set(0, 1, -34); H.rotation.set(0, 0, 0); E.pose(H, t, 'idle');
    B.hEye.emissiveIntensity = 0; B.hLight.intensity = 0;
    B.chests.forEach(c => c.userData.lid.rotation.x = 0);
    B.gate.position.y = 18; B.portal.visible = false;
    B.torches.forEach((l, i) => l.intensity = 110 + Math.sin(t * 13 + i * 2) * 15);
    E.fillAmount = 45;
    const awake = () => { B.hEye.emissiveIntensity = 5; B.hLight.intensity = 90; B.hLight.position.set(H.position.x, 10, H.position.z + 6); };
    const timer = s => { const v = Math.min(300, s); E.hud = Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0'); };

    if (t < S('never')) { // the dungeon
      const k = ease(t / S('never'));
      shot(lerpV([0, 9, 38], [0, 8, 6], k), V(0, 6, -30));
    } else if (t < S('why')) { // five minutes
      const k = (t - S('never')) / (S('why') - S('never'));
      B.crew.forEach((c, i) => { c.visible = true; c.position.set(-6 + i * 6, 0, 14 - k * 4); c.rotation.y = Math.PI; E.pose(c, t, 'walk', i); });
      timer(12 + k * 30);
      shot(V(4, 7, 28), V(0, 4, 0));
    } else if (t < S('crew')) { // the Hunter wakes
      const k = (t - S('why')) / (S('crew') - S('why'));
      const on = k > 0.55;
      if (on) awake();
      E.pose(H, t, on ? 'raise' : 'idle');
      timer(lerp(296, 300, Math.min(1, k * 1.8)));
      E.flash = on && k < 0.6 ? 0.5 : 0;
      shot(V(0, lerp(5, 8, ease(k)), lerp(-4, -12, ease(k))), V(0, 8, -34), on ? 0.45 : 0.05, t);
    } else if (t < S('one')) { // greedy looting
      const d = t - S('crew');
      B.crew.forEach((c, i) => { const ch = B.chests[i]; c.visible = true; c.position.set(ch.position.x, 0, ch.position.z + 3); c.rotation.y = Math.PI; E.pose(c, t, d > 0.4 ? 'cheer' : 'idle', i); E.face(c, d > 0.4 ? 'laugh' : 'smirk'); ch.userData.lid.rotation.x = -Math.min(1.6, d * 4); });
      for (let i = 0; i < 3; i++) E.burst(t, S('crew') + 0.35 + i * 0.15, V(B.chests[i].position.x, 2.5, B.chests[i].position.z), 0xffd23a, 26, 10, 1.3, 14);
      shot(V(-4, 15, -19), V(-4, 3, 8));
    } else if (t < S('gates')) { // one more chest
      const k = (t - S('one')) / (S('gates') - S('one'));
      const ch = B.chests[3]; ch.userData.lid.rotation.x = -Math.min(1.6, k * 3);
      B.crew.forEach((c, i) => { c.visible = true; c.position.set(ch.position.x - 4 + i * 4, 0, ch.position.z + 3.5); c.rotation.y = Math.PI; E.pose(c, t, i === 1 ? 'swing' : 'idle', i); E.face(c, 'smirk'); });
      timer(lerp(296, 300, k));
      shot(V(ch.position.x - 4, 11, -3), V(ch.position.x - 1, 3, 10));
    } else if (t < S('first')) { // gates slam
      const d = t - S('gates');
      B.gate.position.y = Math.max(0, 18 - Math.max(0, d - 0.1) * 60);
      B.crew.forEach((c, i) => { c.visible = true; c.position.set(-24 + i * 1, 0, -4 + i * 4); c.rotation.y = -Math.PI / 2; E.pose(c, t, d < 0.4 ? 'run' : 'idle', i); E.face(c, 'shock'); });
      E.timerHud = null; E.hud = '5:00';
      E.burst(t, S('gates') + 0.4, V(-38, 0.5, 0), 0x8a8070, 40, 14, 0.9);
      shot(V(-10, 7, 10), V(-34, 6, 0), d > 0.4 && d < 0.9 ? 0.6 : 0, t);
    } else if (t < S('portal')) { // the Hunter takes the first
      const d = t - S('first'), k = d / (S('portal') - S('first'));
      awake();
      const f = B.fighter; f.visible = true; f.rotation.y = 0;
      const hit = 0.9;
      H.position.set(0, 0, lerp(-24, -9, Math.min(1, d / hit))); E.pose(H, t, d < hit - 0.3 ? 'walk' : 'swing');
      const fly = Math.max(0, d - hit);
      f.position.set(fly * 8, fly * 16 - fly * fly * 14, -3 + fly * 22); f.rotation.set(fly * 6, 0, fly * 4); E.face(f, 'shock'); E.pose(f, t, fly ? 'idle' : 'hold');
      if (fly > 0 && fly < 0.6) E.popups.push({ text: 'CAUGHT', x: 0.5, y: 0.25, size: 84, color: '#ff3030' });
      E.flash = fly > 0 && fly < 0.12 ? 0.6 : 0;
      shot(V(10, 8, 12), V(0, 5, -6), fly > 0 && fly < 0.5 ? 0.6 : 0, t);
    } else if (t < S('out')) { // run for the portal
      const k = (t - S('portal')) / (S('out') - S('portal'));
      awake(); B.portal.visible = true; B.portal.rotation.z = t;
      const z = lerp(-2, 22, k);
      B.rogue.visible = true; B.rogue.position.set(-3, 0, z); E.pose(B.rogue, t, 'run'); E.face(B.rogue, 'shock');
      B.ranger.visible = true; B.ranger.position.set(3, 0, z + 2); E.pose(B.ranger, t, 'run', 1); E.face(B.ranger, 'shock');
      H.position.set(0, 0, z - 13); E.pose(H, t, 'run');
      shot(V(15, 7, z + 7), V(0, 4.5, z));
    } else if (t < S('cta')) { // only one made it, 1 HP
      const k = (t - S('out')) / (S('cta') - S('out'));
      awake(); B.portal.visible = true; B.portal.rotation.z = t;
      const r = B.ranger; r.visible = true;
      const jump = E.clamp01(k * 2.2);
      r.position.set(lerp(3, 0, jump), Math.sin(jump * Math.PI) * 4 + 2 * jump, lerp(24, 35, jump)); r.scale.setScalar(Math.max(0.01, 1 - Math.max(0, jump - 0.75) * 4)); E.pose(r, t, 'raise'); E.face(r, 'shock');
      const rg = B.rogue; rg.visible = true; rg.position.set(-3, 0, 22); rg.rotation.y = 0.2; E.face(rg, 'shock'); E.pose(rg, t, 'idle');
      H.position.set(-2, 0, 14); E.pose(H, t, 'swing');
      if (k > 0.5) { E.hud = '1 HP'; E.popups.push({ text: 'ESCAPED', x: 0.5, y: 0.28, size: 84, color: '#5fe0ff' }); }
      E.burst(t, S('out') + (S('cta') - S('out')) * 0.45, V(0, 8, 35), 0x60e0ff, 50, 14, 1.4, 4);
      shot(V(11, 8, 12), V(0, 6, 30));
    } else { // title
      const k = (t - S('cta')) / 1.2;
      awake();
      B.crew.forEach((c, i) => { c.visible = true; c.position.set((i - 1) * 4.5, 0, 8); c.rotation.y = 0; E.pose(c, t, 'cheer', i); E.face(c, ['cool', 'laugh', 'smirk'][i]); });
      H.position.set(0, 0, -6); E.pose(H, t, 'raise');
      shot(V(0, 6, 28), V(0, 6, 4));
      E.title = Math.min(1, k);
    }
  },
};
