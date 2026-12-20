// Dig to the Vault — "In this town, everyone digs for coal." (the Vaultium kid)
window.EPISODE = {
  title: ['DIG TO THE', 'VAULT'], titleColor: '#ffd23a',
  build(E) {
    const { box, mat, glow, texMat, rnd, scene } = E;
    E.seed(52);
    const B = this.B = {};
    scene.background = new THREE.Color(0x87c8ff);
    // ---------- surface town (origin) ----------
    box(400, 1, 400, texMat(0x5aa040, 0.3, 80, 80), 0, -0.5, 0);
    const houseCols = [0xb05a3a, 0x4a6ab0, 0xc0a040, 0x6a9a50, 0x9a5ab0];
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + 0.3, r = 48 + rnd() * 10, h = 7 + rnd() * 4;
      const hs = box(10, h, 9, mat(houseCols[i % 5]), Math.cos(a) * r, h / 2, Math.sin(a) * r); hs.rotation.y = -a;
      box(11, 1.4, 10, mat(0x5a3a2a), Math.cos(a) * r, h + 0.7, Math.sin(a) * r).rotation.y = -a;
    }
    for (let i = 0; i < 10; i++) { const a = rnd() * 6.28, r = 30 + rnd() * 40; box(1.4, 5, 1.4, mat(0x6a4a2a), Math.cos(a) * r, 2.5, Math.sin(a) * r); box(5, 5, 5, texMat(0x3a8a30, 0.3, 1, 1), Math.cos(a) * r, 6.5, Math.sin(a) * r); }
    // dig holes
    B.holes = [];
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = 9 + (i % 3) * 6; B.holes.push([Math.cos(a) * r, Math.sin(a) * r]); box(3.2, 0.12, 3.2, mat(0x1e140c), Math.cos(a) * r, 0.04, Math.sin(a) * r, scene, false); box(4.5, 0.6, 1, texMat(0x7a5a3a, 0.3, 1, 1), Math.cos(a) * r, 0.3, Math.sin(a) * r - 2.4); }
    // coal block for the close-up
    const coalTex = E.pixelTex(0x8a8a90, 0.25, 16, (g) => { g.fillStyle = '#151515'; for (let i = 0; i < 7; i++) g.fillRect((i * 5) % 13 + 1, (i * 7) % 13 + 1, 3, 3); });
    B.coal = box(3, 3, 3, new THREE.MeshStandardMaterial({ map: coalTex, roughness: 0.9 }), 0, 1.5, 3);
    // miners
    const cols = [0xd04040, 0x40a0e0, 0xe0c040, 0x50b050, 0xb060c0, 0xf09040, 0xeeeeee, 0x40c0b0, 0x8a6a4a];
    B.miners = cols.map((c, i) => E.makeChar({ shirt: c, pants: 0x2a2a3a, hair: [0x3a2a1a, 0x1a1a1a, 0xc09040, 0xd0d0d0][i % 4], tool: 'pick', hat: i === 3 ? 'top' : undefined }));
    B.kid = E.makeChar({ shirt: 0xff8a20, pants: 0x2a3a6a, hair: 0x6a3a1a, tool: 'pick', toolColor: 0x60e0ff, scale: 0.85 });

    // ---------- cross-section (x = 300) ----------
    const X = B.X = 300;
    const layers = [[0, -2, 0x5aa040], [-2, -20, 0x8a5a30], [-20, -55, 0x7a7a82], [-55, -90, 0x4a4a58], [-90, -125, 0x3a2a4a], [-125, -158, 0x5a2a1a]];
    layers.forEach(([a, b, c]) => box(80, a - b, 3, texMat(c, 0.35, 16, (a - b) / 5), X, (a + b) / 2, 0));
    box(80, 0.3, 3.2, mat(0x5aa040), X, 0, 0);
    // lava glow at the bottom
    const lava = new THREE.PointLight(0xff5020, 0, 80, 1.4); lava.position.set(X, -145, 12); scene.add(lava); B.lava = lava;
    // ores
    const ore = (c, k, x, y, s = 1.6) => box(s, s, 0.6, glow(c, k), X + x, y, 1.7, scene, false);
    for (let i = 0; i < 70; i++) {
      const y = -3 - rnd() * 150, x = (rnd() - 0.5) * 70;
      if (Math.abs(x) < 4) continue;
      const c = y > -20 ? 0x202020 : y > -55 ? 0xd8a070 : y > -90 ? 0xffd23a : y > -125 ? 0x60e0ff : 0xff6030;
      ore(c, c === 0x202020 ? 0 : 0.6, x, y);
    }
    B.vaultium = box(2.6, 2.6, 0.8, glow(0x8a20ff, 1.1), X + 4.2, -90, 1.9, scene, false);
    B.vLight = new THREE.PointLight(0xb050ff, 0, 40, 1.5); B.vLight.position.set(X + 4.2, -90, 8); scene.add(B.vLight);
    // shafts (dark boxes in front of the wall)
    B.shaft = box(4, 1, 0.2, mat(0x120c08), X, 0, 1.6, scene, false);
    B.shafts = [-8, 0, 8].map(x => box(3.4, 1, 0.2, mat(0x120c08), X + x, 0, 1.6, scene, false));
    // drones
    B.drones = [-8, 0, 8].map(() => {
      const g = new THREE.Group(); scene.add(g);
      box(2.4, 0.9, 2.4, mat(0x9a9aa8, { metalness: 0.5, roughness: 0.4 }), 0, 0, 0, g);
      for (const [x, z] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) box(1.4, 0.1, 0.3, mat(0x111111), x, 0.5, z, g, false);
      box(0.5, 0.3, 0.1, glow(0xff3030, 3), 0, 0, 1.15, g, false);
      const beam = box(0.4, 1, 0.4, glow(0xff4040, 3), 0, 0, 0, g, false); g.userData.beam = beam;
      return g;
    });
    // bed for the sleeping kid
    box(3.4, 1, 6.4, mat(0x8a5a30), X - 30, 0.8, 4); box(3.2, 0.5, 6, mat(0xe8e8f0), X - 30, 1.5, 4); box(2.4, 0.6, 1.4, mat(0xffffff), X - 30, 2, 1.6); box(3.3, 0.3, 3.6, mat(0x3a6ad0), X - 30, 1.85, 5.4);
    box(80, 40, 3, mat(0x1a0a05), X, -178, 0); box(400, 1, 60, mat(0x1a0a05), X, -158.5, 20);
    // the vault at the bottom
    const vg = new THREE.Group(); vg.position.set(X, -142, 2.5); scene.add(vg); B.vaultG = vg;
    const steel = E.mat(0x9aa0aa, { metalness: 0.8, roughness: 0.3 });
    const door = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 2, 40), steel); door.rotation.x = Math.PI / 2; door.castShadow = true; vg.add(door);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(11, 1.2, 10, 40), E.mat(0xffd23a, { metalness: 0.7, roughness: 0.3, emissive: 0x806000, emissiveIntensity: 0.5 })); ring.position.z = 1; vg.add(ring);
    B.wheel = new THREE.Group(); B.wheel.position.z = 1.6; vg.add(B.wheel);
    for (let i = 0; i < 4; i++) { const sp = box(14, 1, 1, E.mat(0xffd23a, { metalness: 0.7, roughness: 0.3 }), 0, 0, 0, B.wheel); sp.rotation.z = i * Math.PI / 4; }
    box(3, 3, 1.2, E.mat(0xffd23a, { metalness: 0.7, roughness: 0.3 }), 0, 0, 0.4, B.wheel);
  },

  render(E, t) {
    const B = this.B, { S, V, lerp, ease, lerpV, shot } = E, X = B.X;
    [...B.miners, B.kid].forEach(c => { c.visible = false; c.rotation.set(0, 0, 0); c.position.set(0, 0, 0); E.face(c, 'happy'); c.userData.tool.visible = true; });
    B.drones.forEach(d => d.visible = false);
    B.coal.visible = false; B.lava.intensity = 0; B.vLight.intensity = 0;
    B.shaft.visible = false; B.shafts.forEach(s => s.visible = false);
    E.fillAmount = 50;
    const setShaft = (s, x, depth) => { s.visible = true; s.scale.y = Math.max(0.01, depth); s.position.set(X + x, -depth / 2, 1.6); };
    const kidAt = (y, x = 0) => { const k = B.kid; k.visible = true; k.position.set(X + x, y, 2.6); };
    const depthHud = y => E.hud = Math.round(-y * 3.33) + 'm';

    if (t < S('coal')) { // everyone digs for coal
      const k = ease(t / S('coal'));
      B.miners.forEach((c, i) => { const [x, z] = B.holes[i]; c.visible = true; c.position.set(x, 0, z + 2.4); c.rotation.y = Math.PI; E.pose(c, t, 'dig', i); });
      shot(lerpV([30, 34, 50], [0, 26, 40], k), V(0, 1, 0));
    } else if (t < S('kid')) { // coal close-up
      const d = t - S('coal');
      const c = B.miners[1]; c.visible = true; c.position.set(0, 0, 8); c.rotation.y = Math.PI; E.pose(c, t, 'dig');
      B.coal.visible = d < 0.5;
      E.burst(t, S('coal') + 0.5, V(0, 2, 3), 0x303030, 30, 10, 0.9);
      if (d > 0.5) { E.popups.push({ text: '+5 GOLD', x: 0.5, y: 0.3 - Math.min(0.08, (d - 0.5) * 0.1), size: 80, color: '#ffd23a' }); E.face(c, 'smirk'); }
      shot(V(11, 4.5, 9), V(0, 2.4, 5));
    } else if (t < S('glow')) { // the kid digs down
      const k = (t - S('kid')) / (S('glow') - S('kid'));
      const y = -lerp(1, 60, ease(k));
      setShaft(B.shaft, 0, -y + 5.5); kidAt(y); E.pose(B.kid, t, 'dig'); E.face(B.kid, 'smirk');
      B.kid.position.y = y - 5.3;
      depthHud(y);
      E.burst(t, Math.floor(t * 3) / 3, V(X, y - 5, 3), 0x8a6a50, 10, 6, 0.33);
      shot(V(X + 6, y + 2, 26), V(X, y - 2, 0));
    } else if (t < S('vaultium')) { // something glowed purple
      const k = (t - S('glow')) / (S('vaultium') - S('glow'));
      const y = -lerp(60, 87, ease(Math.min(1, k * 1.6)));
      setShaft(B.shaft, 0, -y + 5.5); kidAt(y - 5.3); depthHud(y - 3);
      E.pose(B.kid, t, k > 0.55 ? 'idle' : 'dig'); if (k > 0.55) { B.kid.rotation.y = 0.9; E.face(B.kid, 'shock'); }
      B.vLight.intensity = 30 + Math.sin(t * 8) * 12;
      const zoom = ease(Math.max(0, (k - 0.5) * 2));
      shot(V(X + 2 + zoom * 3, y - 1, lerp(26, 13, zoom)), V(X + zoom * 2.5, y - 3, 0));
    } else if (t < S('drones')) { // Vaultium = 5000
      const d = t - S('vaultium');
      kidAt(-92.3); setShaft(B.shaft, 0, 92.5); E.pose(B.kid, t, d < 0.4 ? 'swing' : 'cheer'); E.face(B.kid, d < 0.4 ? 'angry' : 'laugh');
      B.vaultium.visible = d < 0.4; B.vLight.intensity = d < 0.4 ? 40 : 10;
      E.burst(t, S('vaultium') + 0.4, V(X + 4.2, -90, 3), 0xb050ff, 50, 16, 1.2, 6);
      E.burst(t, S('vaultium') + 0.8, V(X, -84, 3), 0xffd23a, 60, 14, 1.6, 10);
      E.flash = d > 0.4 && d < 0.55 ? 0.5 : 0;
      if (d > 0.45) E.popups.push({ text: '+5,000 GOLD', x: 0.5, y: 0.28, size: 86, color: '#ffd23a' });
      shot(V(X + 3, -88, 15), V(X + 2, -89, 0), d > 0.4 && d < 0.8 ? 0.5 : 0, t);
    } else if (t < S('copy')) { // drones dig while he sleeps
      const k = (t - S('drones')) / (S('copy') - S('drones'));
      B.vaultium.visible = false;
      const kid = B.kid; kid.visible = true; kid.position.set(X - 30, 2.4, 6.4); kid.rotation.set(-Math.PI / 2, 0, 0); kid.userData.tool.visible = false; E.face(kid, 'happy');
      [-8, 0, 8].forEach((x, i) => {
        const depth = lerp(4, 60, ease(k)) + i * 5;
        setShaft(B.shafts[i], x, depth);
        const dr = B.drones[i]; dr.visible = true; dr.position.set(X + x, -depth + 2.5 + Math.sin(t * 6 + i) * 0.3, 3);
        const bm = dr.userData.beam; bm.scale.y = 3; bm.position.y = -1.8; bm.visible = Math.sin(t * 20 + i) > -0.3;
        E.burst(t, Math.floor(t * 4 + i) / 4, V(X + x, -depth, 3), 0xff8040, 8, 6, 0.25);
      });
      if (k < 0.38) {
        E.popups.push({ text: 'Zzz', x: 0.55 + Math.sin(t * 2) * 0.02, y: 0.3, size: 70, color: '#fff' });
        shot(V(X - 22, 9, 9), V(X - 30, 2, 4));
      } else {
        const kk = (k - 0.38) / 0.62;
        const dy = -lerp(4, 60, ease(k)); shot(V(X, dy - 4, 30), V(X, dy - 9, 0));
      }
    } else if (t < S('vault')) { // whole town copies
      const k = (t - S('copy')) / (S('vault') - S('copy'));
      B.miners.forEach((c, i) => { const [x, z] = B.holes[i]; c.visible = true; c.position.set(x, 0, z + 2.4); c.rotation.y = Math.PI; E.pose(c, t, 'dig', i); E.face(c, 'angry'); });
      const kid = B.kid; kid.visible = true; kid.position.set(0, 0, 0); E.pose(kid, t, 'cheer'); E.face(kid, 'cool');
      B.drones.forEach((d, i) => { d.visible = true; d.position.set(Math.cos(t + i * 2) * 14, 9 + Math.sin(t * 3 + i), Math.sin(t + i * 2) * 14); d.userData.beam.visible = false; });
      shot(V(Math.sin(t * 0.5) * 32, 24, Math.cos(t * 0.5) * 32), V(0, 2, 0));
    } else if (t < S('cta')) { // nobody has opened the vault
      const k = (t - S('vault')) / (S('cta') - S('vault'));
      B.lava.intensity = 80; E.fillAmount = 25;
      B.wheel.rotation.z = Math.sin(t * 1.5) * 0.05;
      const kid = B.kid; kid.visible = true; kid.position.set(X - 14, -158 + 5.3 * 0 + 0.0, 4); kid.position.y = -158 + 0.01; kid.rotation.y = -0.6; E.face(kid, 'shock'); E.pose(kid, t, 'idle');
      kid.position.y = -158 + 3;
      shot(V(X - 4, lerp(-134, -139, k), lerp(64, 44, ease(k))), V(X - 3, -143, 0), k > 0.45 ? 0.35 : 0.08, t);
    } else { // title
      const k = (t - S('cta')) / 1.2;
      const row = [B.miners[0], B.miners[1], B.kid, B.miners[2], B.miners[3]];
      row.forEach((c, i) => { c.visible = true; c.position.set((i - 2) * 4.2, 0, 0); c.rotation.y = 0; E.pose(c, t, i === 2 ? 'raise' : 'cheer', i); E.face(c, ['laugh', 'smirk', 'cool', 'laugh', 'smirk'][i]); });
      E.burst(t, S('cta') + 0.2, V(0, 9, 0), 0xffd23a, 70, 20, 2.6, 14, 0.5);
      shot(V(0, 5, 21), V(0, 4.5, 0));
      E.title = Math.min(1, k);
    }
  },
};
