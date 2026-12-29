// Titan Hands: from a camera picture to "this hand is holding something, here". The tracker is Google's MediaPipe Hands (Apache 2.0), kept in vendor/hands.
// Everything runs on the phone. No picture is stored or sent.
const D = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));
// one hand's 21 points -> what it is doing. Points are 0..1 across the picture, r is width / height
export function read(p, r) {
  const q = p.map(a => ({ x: a.x * r, y: a.y, z: (a.z || 0) * r })), size = Math.max(D(q[0], q[9]), D(q[5], q[17]) * 1.25), up = [8, 12, 16, 20].map((t, i) => D(q[t], q[0]) > D(q[t - 2], q[0]) * 1.08 ? 1 : 0), n = up.reduce((a, b) => a + b, 0), pinch = D(q[4], q[8]) / size, fist = n === 0;
  const mid = i => ({ x: p[i].x, y: p[i].y }), palm = { x: (p[0].x + p[5].x + p[9].x + p[17].x) / 4, y: (p[0].y + p[5].y + p[9].y + p[17].y) / 4 }, tip = { x: (p[4].x + p[8].x) / 2, y: (p[4].y + p[8].y) / 2 };
  return { size, up, open: n >= 4 && pinch > .5, fist, pinch, point: up[0] === 1 && n === 1, palm, tip: fist ? palm : tip, finger: mid(8) };
}
// steady hands: follows which hand is which between pictures, smooths the shaking, and doesn't let go because of one bad picture
export function hands() {
  const live = []; let id = 1;
  return { live, feed(list, r, t) {
    const seen = new Set(); for (const p of list) { const h = read(p, r); let best = null, bd = .34; for (const k of live) { if (seen.has(k)) continue; const d = Math.hypot((k.rx - h.palm.x) * r, k.ry - h.palm.y); if (d < bd) { bd = d; best = k; } } if (!best) { best = { id: id++, x: h.tip.x, y: h.tip.y, size: h.size, grab: false, g: 0, vx: 0, vy: 0, t: t - .04, born: t, px: h.palm.x, py: h.palm.y }; live.push(best); } seen.add(best); const k = best, dt = Math.max(.008, t - k.t);
      const want = h.fist || h.pinch < (k.grab ? .5 : .3), a = 1 - Math.exp(-dt * (want || k.grab ? 16 : 13)); const st = dt > .11 ? 2 : 1; k.g = want ? Math.min(3, k.g + st) : Math.max(0, k.g - st);   // a slow phone sees few pictures, so one is enough there
      const was = k.grab; if (!k.grab && k.g >= 2) k.grab = true; else if (k.grab && k.g <= 0) k.grab = false; k.edge = k.grab !== was ? (k.grab ? 1 : -1) : k.edge || 0;
      const ox = k.x, oy = k.y; if (k.fist !== h.fist && k.lm) { k.ox = (k.ox || 0) + k.x - h.tip.x; k.oy = (k.oy || 0) + k.y - h.tip.y; } k.ox = (k.ox || 0) * .9; k.oy = (k.oy || 0) * .9; k.x += (h.tip.x + k.ox - k.x) * a; k.y += (h.tip.y + k.oy - k.y) * a; k.size += (h.size - k.size) * a * .6; k.vx += ((k.x - ox) / dt - k.vx) * .5; k.vy += ((k.y - oy) / dt - k.vy) * .5; k.t = t; k.rx = h.palm.x; k.ry = h.palm.y; k.open = h.open; k.fist = h.fist; k.point = h.point; k.fx = h.finger.x; k.fy = h.finger.y; k.lm = p; }
    for (let i = live.length - 1; i >= 0; i--) if (t - live[i].t > .35) live.splice(i, 1); return live; } };
}
// camera and tracker together. on(list) gets mirrored points, like looking in a mirror
// max: how many hands to look for. One is quicker. o.rest: how long to rest between pictures (1 = as long as one takes). o.snap: gets the camera just before a picture is read, to show exactly that picture
export async function start(video, on, note, max = 2, o = {}) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error(), { name: "None" });
  const st = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } } }); video.srcObject = st; await video.play().catch(() => {}); note("load");
  const base = new URL("../../vendor/hands/", import.meta.url).href; if (!window.Hands) await new Promise((f, r) => { const s = document.createElement("script"); s.src = base + "hands.js"; s.onload = f; s.onerror = () => r(Object.assign(new Error(), { name: "Load" })); document.head.append(s); });
  const H = new window.Hands({ locateFile: f => base + f }); const opts = n => ({ maxNumHands: n, modelComplexity: 0, minDetectionConfidence: .55, minTrackingConfidence: .5, selfieMode: true }); H.setOptions(opts(max)); let live = true, ms = 40, ok = false, small = 288; H.onResults(r => { if (live) on(r.multiHandLandmarks || [], (video.videoWidth || 4) / (video.videoHeight || 3)); });
  // the picture is made small first: quicker, and the tracker shrinks it anyway
  const c = document.createElement("canvas"), x = c.getContext("2d"); (async () => { while (live) { if (video.readyState >= 2 && video.videoWidth && !document.hidden) { const k = small / Math.max(video.videoWidth, video.videoHeight), w = Math.round(video.videoWidth * k), h = Math.round(video.videoHeight * k); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } x.drawImage(video, 0, 0, w, h); if (o.snap) o.snap(video); const t = performance.now(); try { await H.send({ image: c }); } catch (e) { if (!ok) { live = false; note("fail"); return; } } ms = ms * .9 + (performance.now() - t) * .1; if (!ok) { ok = true; note("ready"); } } await new Promise(f => setTimeout(f, Math.max(6, Math.min(70, ms * (o.rest ?? .7))))); } })();
  return { max(n) { if (n !== max) { max = n; try { H.setOptions(opts(n)); } catch (e) {} } }, stop() { live = false; st.getTracks().forEach(t => t.stop()); video.srcObject = null; try { H.close(); } catch (e) {} }, get ms() { return ms; }, fine(px) { small = px; } };   // fine: how big the picture is that the tracker gets. Bigger helps with hands that are further away
}
