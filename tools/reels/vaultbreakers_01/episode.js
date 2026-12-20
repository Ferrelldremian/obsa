// Vaultbreakers — "In this town, nobody goes near the old vault."
window.EPISODE = {
  title: ['VAULT', 'BREAKERS'], titleColor: '#5fe0ff',
  build(E) {
    const { box, mat, glow, texMat, rnd, scene } = E;
    E.seed(21);
    const B = this.B = {};
    // ---------- night town (around origin) ----------
    box(400, 1, 400, texMat(0x3d6b33, 0.3, 80, 80), 0, -0.5, 0);
        const houseCols = [0x8a4a3a, 0x4a5a8a, 0x7a6a3a, 0x5a7a4a, 0x6a4a7a];
    for (let i = 0; i < 10; i++) {
      const side = i % 2 ? 1 : -1, z = 40 - Math.floor(i / 2) * 16;
      const x = side * (16 + rnd() * 6), w = 8 + rnd() * 3, h = 6 + rnd() * 5;
      box(w, h, 8, mat(houseCols[i % 5]), x, h / 2, z);
      box(w + 1.2, 1.2, 9, mat(0x3a2a22), x, h + 0.6, z);
      const win = glow(0xffc060, 1.8);
      box(0.2, 1.6, 1.6, win, x - side * (w / 2 + 0.05), h * 0.55, z - 1.5, scene, false);
      box(0.2, 1.6, 1.6, win, x - side * (w / 2 + 0.05), h * 0.55, z + 1.8, scene, false);
    }
    // path to the vault
    box(10, 0.2, 120, texMat(0x7a6a55, 0.3, 4, 40), 0, 0.05, 0);
    // the hill + vault gate
    const stone = texMat(0x6a6a72, 0.35, 6, 6);
    box(90, 26, 30, texMat(0x2f5a2a, 0.3, 20, 8), 0, 13, -60);
    box(22, 22, 4, stone, 0, 11, -44);
    B.gateDark = box(12, 15, 1, mat(0x050308), 0, 7.5, -41.8, scene, false);
    B.gateGlow = new THREE.PointLight(0xa050ff, 0, 40); B.gateGlow.position.set(0, 7, -36); scene.add(B.gateGlow);
    for (const x of [-9, 9]) { box(3, 24, 5, stone, x, 12, -43); }
    box(24, 3, 5, stone, 0, 23, -43);
    // moon
    B.moon = new THREE.Mesh(new THREE.SphereGeometry(14, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf4f0d8 }));
    B.moon.position.set(-90, 120, -300); scene.add(B.moon);
    // stars
    for (let i = 0; i < 80; i++) { const s = box(1, 1, 1, new THREE.MeshBasicMaterial({ color: 0xffffff }), (rnd() - 0.5) * 900, 80 + rnd() * 300, -380, scene, false); }
    // scared villagers
    B.villagers = [E.makeChar({ shirt: 0x8a6a4a, pants: 0x4a3a2a, hair: 0x3a2a1a }), E.makeChar({ shirt: 0x4a7a9a, pants: 0x2a3a4a, hair: 0xd0d0d0, skinArms: true })];
    // skeletons
    B.skels = [];
    for (let i = 0; i < 6; i++) B.skels.push(E.makeChar({ skeleton: true, tool: i % 2 ? 'sword' : 'none', eyesGlow: 0xff3030 }));
    // planning table + lantern
    B.table = box(6, 1, 4, mat(0x6a4a2a), 30, 2.5, 70);
    box(4.5, 0.05, 3, mat(0xe8d8a8), 30, 3.05, 70, scene, false);
    for (const [dx, dz] of [[-2.5, -1.5], [2.5, -1.5], [-2.5, 1.5], [2.5, 1.5]]) box(0.5, 2.5, 0.5, mat(0x5a3a1a), 30 + dx, 1.25, 70 + dz);
    box(0.8, 1, 0.8, glow(0xffb040, 2), 31.5, 3.5, 70.5, scene, false);
    const lan = new THREE.PointLight(0xffa040, 30, 30, 1.6); lan.position.set(31.5, 5, 70.5); scene.add(lan);
    // the crew
    B.fighter = E.makeChar({ shirt: 0xc03030, pants: 0x4a2a2a, hat: 'helmet', tool: 'sword' });
    B.rogue = E.makeChar({ shirt: 0x2a2a30, pants: 0x1a1a20, hat: 'hood', hoodColor: 0x1a1a22, tool: 'dagger' });
    B.ranger = E.makeChar({ shirt: 0x3a8a3a, pants: 0x4a3a22, hat: 'hood', hoodColor: 0x2f6a2a, tool: 'bow' });
    B.wizard = E.makeChar({ shirt: 0x2a3aa0, pants: 0x1a2270, hat: 'wizard', tool: 'staff', toolColor: 0x60c0ff });
    B.crew = [B.fighter, B.rogue, B.ranger, B.wizard];

    // ---------- the dungeon (far away at x=400) ----------
    const D = 400;
    B.D = D;
    const floor = texMat(0x4a4a52, 0.35, 30, 30), wall = texMat(0x55555e, 0.35, 20, 6);
    box(120, 1, 120, floor, D, -0.5, 0);
    box(120, 30, 2, wall, D, 15, -40); box(2, 30, 120, wall, D - 40, 15, 0); box(2, 30, 120, wall, D + 40, 15, 0);
    box(120, 2, 120, mat(0x1a1a1e), D, 30, 0);
    // pillars + torches
    B.torchLights = [];
    for (const x of [-28, -14, 14, 28]) for (const z of [-25, 0, 25]) {
      box(3, 30, 3, wall, D + x, 15, z);
      box(0.6, 1.4, 0.6, glow(0xff8a2a, 3), D + x, 9, z + 1.8, scene, false);
    }
    for (const [x, z] of [[-14, -20], [14, -20], [-14, 15], [14, 15]]) {
      const l = new THREE.PointLight(0xff8a3a, 120, 60, 1.6); l.position.set(D + x, 10, z); scene.add(l); B.torchLights.push(l);
    }
    // gold pile + throne
    const gold = E.mat(0xffd23a, { metalness: 0.5, roughness: 0.35, emissive: 0xb08000, emissiveIntensity: 0.7 });
    for (let i = 0; i < 70; i++) {
      const r = rnd() * 14, a = rnd() * Math.PI * 2;
      const h = Math.max(0.6, 6 - r * 0.4) * rnd();
      box(1.2, 1.2, 1.2, gold, D + Math.cos(a) * r, h * 0.6, -28 + Math.sin(a) * r * 0.6, scene, false).rotation.y = rnd() * 3;
    }
    box(10, 3, 6, mat(0x3a2a4a), D, 4, -32); box(10, 12, 2, mat(0x3a2a4a), D, 9, -35);
    B.lich = E.makeChar({ skeleton: true, hat: 'crown', cape: 0x5a1a8a, tool: 'staff', toolColor: 0xb050ff, eyesGlow: 0xc060ff, scale: 2.2 });
    B.lichLight = new THREE.PointLight(0xa040ff, 0, 70, 1.4); B.lichLight.position.set(D, 16, -20); scene.add(B.lichLight);
    // chests along the hall
    B.chests = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group(); scene.add(g);
      box(3, 2, 2, mat(0x7a4a22), 0, 1, 0, g);
      box(3.1, 0.3, 2.1, gold, 0, 1.2, 0, g, false);
      const lid = new THREE.Group(); lid.position.set(0, 2, -1); g.add(lid);
      box(3, 0.8, 2, mat(0x8a5a2a), 0, 0.4, 1, lid);
      g.position.set(D - 12 + i * 8, 0, 10 + (i % 2) * 4);
      g.userData.lid = lid; B.chests.push(g);
    }
    // the portal
    B.portal = new THREE.Group(); scene.add(B.portal);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(7, 1, 12, 40), glow(0x40e0ff, 2.5)); B.portal.add(ring);
    B.portalDisc = new THREE.Mesh(new THREE.CircleGeometry(6.6, 40), new THREE.MeshBasicMaterial({ color: 0x9af4ff, transparent: true, opacity: 0.75 })); B.portal.add(B.portalDisc);
    B.portalLight = new THREE.PointLight(0x40e0ff, 0, 60, 1.4); B.portalLight.position.z = 4; B.portal.add(B.portalLight);
    B.portal.position.set(D, 9, 38); B.portal.rotation.y = Math.PI;
    // the gold bag
    B.bag = box(1.6, 1.6, 1.6, E.mat(0xb08a40), 0, 0, 0);
  },

  render(E, t) {
    const B = this.B, { S, V, lerp, ease, lerpV, shot } = E;
    const D = B.D;
    // defaults
    [...B.villagers, ...B.skels, ...B.crew, B.lich].forEach(c => { c.visible = false; E.face(c, c.userData.base.skeleton ? 'skull' : 'happy'); c.rotation.set(0, 0, 0); });
    B.bag.visible = false; B.gateGlow.intensity = 0; B.lichLight.intensity = 0; B.portalLight.intensity = 0;
    B.portal.scale.setScalar(1); B.portal.visible = t >= S('portal'); B.chests.forEach(c => c.userData.lid.rotation.x = 0);
    E.skels = 0;
    const night = (on) => {
      E.scene.background = new THREE.Color(on ? 0x0b1430 : 0x05050a);
      E.hemi.color.setHex(on ? 0x6a80c0 : 0x3a3550); E.hemi.groundColor.setHex(on ? 0x1a2030 : 0x15101a);
      E.hemi.intensity = on ? 1.1 : 0.7; E.sun.color.setHex(0xaabfff); E.sun.intensity = on ? 1.8 : 0.3;
      E.fillAmount = on ? 110 : 90;
    };
    const crewLine = (x, z, rot = 0) => B.crew.forEach((c, i) => { c.visible = true; c.position.set(x + (i - 1.5) * 3.2, 0, z); c.rotation.y = rot; });

    if (t < S('night')) { // the town at night, the gate far away
      night(true);
      const k = ease(t / S('night'));
      B.gateGlow.intensity = 80 + Math.sin(t * 6) * 30;
      B.villagers.forEach((c, i) => { c.visible = true; c.position.set(-9 + i * 18, 0, 24); c.rotation.y = Math.PI; E.pose(c, t, 'idle', i); E.face(c, 'shock'); });
      shot(lerpV([0, 14, 58], [0, 11, 40], k), V(0, 9, -40));
    } else if (t < S('lich')) { // skeletons march out
      night(true);
      const k = (t - S('night')) / (S('lich') - S('night'));
      B.gateGlow.intensity = 140;
      B.skels.forEach((c, i) => {
        c.visible = true; c.position.set(-7 + (i % 3) * 7, 0, -40 + k * 22 - Math.floor(i / 3) * 6);
        E.pose(c, t, 'walk', i);
      });
      shot(V(4 - k * 4, 3, -6), V(0, 6, -36));
    } else if (t < S('plan')) { // the Lich King on his gold
      night(false);
      const k = (t - S('lich')) / (S('plan') - S('lich'));
      B.lich.visible = true; B.lich.position.set(D, 5.5, -32); E.pose(B.lich, t, 'idle');
      B.lich.userData.armR.rotation.x = -0.5;
      B.lichLight.intensity = 150;
      shot(lerpV([D + 8, 10, 10], [D + 3, 12, -6], ease(k)), V(D, 11, -32));
    } else if (t < S('crew')) { // four kids at the table
      night(true);
      const k = (t - S('plan')) / (S('crew') - S('plan'));
      const pts = [[-3.6, 0, Math.PI / 2], [3.6, 0, -Math.PI / 2], [0, -3, 0], [0, 3, Math.PI]];
      B.crew.forEach((c, i) => { c.visible = true; c.position.set(30 + pts[i][0], 0, 70 + pts[i][1]); c.rotation.y = pts[i][2]; E.pose(c, t, 'idle', i); E.face(c, i === 1 ? 'smirk' : 'happy'); c.userData.head.rotation.x = 0.35; });
      shot(V(30 + Math.sin(k * 1.2) * 6, 15 - k * 2, 80 - k * 2), V(30, 3, 70));
    } else if (t < S('loot')) { // a fighter, a rogue, a ranger, a wizard
      night(false);
      const seg = (t - S('crew')) / (S('loot') - S('crew'));
      const i = Math.min(3, Math.floor(seg * 4)), local = seg * 4 - i;
      const c = B.crew[i]; c.visible = true; c.position.set(D, 0, 0); c.rotation.y = 0.3;
      E.pose(c, t, ['swing', 'idle', 'aim', 'raise'][i], 0);
      E.face(c, ['angry', 'smirk', 'cool', 'happy'][i]);
      if (i === 1) { c.userData.armR.rotation.x = -1.6 + Math.sin(t * 20) * 0.2; }
      if (i === 3) { E.burst(t, S('crew') + 0.75 * 3 + 0.2, V(D + 1.5, 9, 1.5), 0x60c0ff, 30, 14, 0.7, 0); }
      const col = [0xff4040, 0x8080a0, 0x60ff60, 0x60a0ff][i];
      B.lichLight.color.setHex(col); B.lichLight.position.set(D - 6, 8, -6); B.lichLight.intensity = 160;
      shot(V(D + 3 + local * 1.2, 5.2, 9 - local * 1.5), V(D, 4.2, 0));
    } else if (t < S('wake')) { // grabbing chests
      night(false); B.lichLight.color.setHex(0xa040ff);
      const k = (t - S('loot')) / (S('wake') - S('loot'));
      B.chests.forEach((ch, i) => {
        const open = ease((k - i * 0.15) * 3);
        ch.userData.lid.rotation.x = -open * 1.9;
        E.burst(t, S('loot') + (i * 0.15) * (S('wake') - S('loot')) + 0.15, V(ch.position.x, 2.5, ch.position.z), 0xf2c230, 18, 10, 1.0, 18, 0.45);
        const c = B.crew[i]; c.visible = true; c.position.set(ch.position.x, 0, ch.position.z - 3.2); c.rotation.y = 0;
        E.pose(c, t, open > 0.9 ? 'cheer' : 'hold', i); E.face(c, open > 0.9 ? 'laugh' : 'happy');
      });
      shot(lerpV([D - 8, 16, 52], [D + 2, 14, 48], k), V(D - 1, 2, 11));
    } else if (t < S('portal')) { // the Lich King wakes up
      night(false);
      const k = (t - S('wake')) / (S('portal') - S('wake'));
      B.lich.visible = true; B.lich.position.set(D, lerp(5.5, 3.2, ease(k * 2)), -32); E.pose(B.lich, t, k > 0.3 ? 'raise' : 'idle');
      B.lichLight.color.setHex(0xa040ff); B.lichLight.intensity = 150 + Math.max(0, Math.sin(t * 30)) * 400 * (k > 0.25 ? 1 : 0);
      B.crew.forEach((c, i) => { c.visible = true; c.position.set(D - 6 + i * 4, 0, -8); c.rotation.y = Math.PI; E.face(c, 'shock'); E.pose(c, t, 'idle', i); });
      E.flash = k > 0.25 && k < 0.4 ? 0.5 * (1 - (k - 0.25) / 0.15) : 0;
      const shake = k > 0.25 ? 0.8 : 0;
      shot(V(D + 2, 7, 16 - k * 4), V(D, 10, -26), shake, t);
    } else if (t < S('one')) { // run for the closing portal
      night(false);
      const k = (t - S('portal')) / (S('one') - S('portal'));
      B.portal.scale.setScalar(Math.max(0.25, 1 - k * 0.55)); B.portalLight.intensity = 200;
      B.crew.forEach((c, i) => { c.visible = true; c.position.set(D - 5 + i * 3.4, 0, lerp(0, 22, k) + (i % 2) * 2); E.pose(c, t, 'run', i); E.face(c, 'shock'); });
      B.skels.slice(0, 4).forEach((c, i) => { c.visible = true; c.position.set(D - 6 + i * 4, 0, lerp(-14, 10, k) - (i % 2) * 3); E.pose(c, t, 'run', i); });
      shot(V(D + 12, 7, -6 + k * 4), V(D - 2, 5, 22));
    } else if (t < S('cta')) { // only one made it out
      night(true);
      const k = (t - S('one')) / (S('cta') - S('one'));
      B.portal.position.set(0, 9, -38); B.portal.rotation.y = 0; B.portal.scale.setScalar(Math.max(0.01, 0.45 - k * 0.6)); B.portalLight.intensity = 120 * (1 - k);
      const r = B.rogue; r.visible = true; r.position.set(lerp(0, 1, k), 0, lerp(-35, -26, E.easeOut(k * 2))); E.pose(r, t, k < 0.4 ? 'run' : 'hold');
      E.face(r, 'smirk'); B.bag.visible = true; B.bag.position.set(r.position.x - 1.6, 2.2, r.position.z + 0.6);
      shot(V(5, 5, -14), V(0, 5, -32));
      // put the portal back for the next frames
    } else { // title
      night(true);
      const k = (t - S('cta')) / 1.2;
      B.portal.position.set(0, 9, -38); B.portal.rotation.y = 0; B.portal.scale.setScalar(1); B.portalLight.intensity = 120;
      crewLine(0, -24);
      B.crew.forEach((c, i) => { E.pose(c, t, 'cheer', i * 0.7); E.face(c, ['laugh', 'smirk', 'cool', 'happy'][i]); });
      E.burst(t, S('cta') + 0.2, V(0, 6, -26), 0xf2c230, 70, 20, 2.6, 14, 0.5);
      shot(V(0, 5, -4), V(0, 7, -26));
      E.title = Math.min(1, k);
    }
    // keep the portal where the dungeon scenes expect it
    if (t < S('one')) { B.portal.position.set(D, 9, 38); B.portal.rotation.y = Math.PI; }
  },
};
