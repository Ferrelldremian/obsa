"use strict";
// Reads product barcodes from the camera. The browser's own reader is used where there is one (Chrome on Android); everywhere else, iPhones
// included, read() below does it. Nothing leaves the phone: no picture is stored or sent.
const Scan = (() => {
  // ---------- one line of brightness values -> a barcode number or null ----------
  // black and white stripes are cut at a level that follows the light along the line, with the cut placed between two pixels
  function runs(v) {
    const n = v.length, W = Math.max(8, n >> 5), lo = new Float32Array(n), hi = new Float32Array(n), B = Math.ceil(n / W), mn = [], mx = [];
    for (let b = 0; b < B; b++) { let a = 255, z = 0; for (let i = b * W; i < Math.min(n, (b + 1) * W); i++) { if (v[i] < a) a = v[i]; if (v[i] > z) z = v[i]; } mn.push(a); mx.push(z); }
    for (let i = 0; i < n; i++) { const b = Math.floor(i / W); let a = 255, z = 0; for (let k = Math.max(0, b - 1); k <= Math.min(B - 1, b + 1); k++) { if (mn[k] < a) a = mn[k]; if (mx[k] > z) z = mx[k]; } lo[i] = a; hi[i] = z; }
    const e = [0]; let dark = false, prev = 1;
    for (let i = 0; i < n; i++) {
      const c = hi[i] - lo[i], d = c < 22 ? 1 : (v[i] - (lo[i] + hi[i]) / 2) / c, now = d < (dark ? .05 : -.05);
      if (now !== dark) { const f = i ? i - 1 + prev / (prev - d || 1) : 0; e.push(Math.max(e[e.length - 1], Math.min(i, f))); dark = now; }
      prev = d;
    }
    e.push(n); const r = []; for (let i = 1; i < e.length; i++) r.push(e[i] - e[i - 1]); return r;   // r[0] is light, then dark, light, dark...
  }
  const wid = s => s.match(/0+|1+/g).map(x => x.length), PL = BB.L.map(wid), PG = BB.G.map(wid);
  function digit(r, i, mod, ink, set) { // four stripes -> [digit, set, how bad]
    let best = [-1, 0, 9], second = 9; const s = r[i] + r[i + 1] + r[i + 2] + r[i + 3]; if (Math.abs(s / mod - 7) > 1.6) return best;
    const m = s / 7, w = [0, 1, 2, 3].map(k => (r[i + k] + ((i + k) % 2 ? -ink : ink)) / m);
    for (const [P, k] of set) for (let d = 0; d < 10; d++) { let e = 0; for (let j = 0; j < 4; j++) { const x = w[j] - P[d][j]; e += x * x; } if (e < best[2]) { second = best[2]; best = [d, k, e]; } else if (e < second) second = e; }
    if (second - best[2] < .12) best = [-1, 0, 9]; return best;
  }
  function parse(r, half, all, total) {
    for (let i = 1; i + all <= r.length; i += 2) {
      let W = 0; for (let k = 0; k < all; k++) W += r[i + k];
      const mod = W / total; if (mod < .9 || r[i - 1] < mod * 4) continue;                     // needs an empty edge before it
      const g = [r[i], r[i + 1], r[i + 2], r[i + all - 3], r[i + all - 2], r[i + all - 1]]; if (g.some(x => x < mod * .35 || x > mod * 1.9)) continue;
      const ink = Math.max(-mod * .4, Math.min(mod * .4, ((g[0] + g[2] + g[3] + g[5]) / 4 - (g[1] + g[4]) / 2) / 2));   // blur makes the dark stripes fatter or thinner: take that off again
      let out = "", par = "", bad = 0, ok = true, p = i + 3;
      for (let k = 0; k < half * 2 && ok; k++) { if (k === half) p += 5; const [d, s, e] = digit(r, p, mod, ink, k < half && half === 6 ? [[PL, "L"], [PG, "G"]] : [[PL, "L"]]); if (d < 0 || e > 1.1) ok = false; else { out += d; if (k < half) par += s; bad += e; } p += 4; }
      if (!ok || bad > half * 2 * .55) continue;
      if (half === 6) { const f = BB.PAR.indexOf(par); if (f < 0) continue; out = f + out; }
      if (BB.good(out)) return out;
    }
    return null;
  }
  const both = v => { const t = r => parse(r, 6, 59, 95) || parse(r, 4, 43, 67); return t(runs(v)) || t(runs(Array.from(v).reverse())); };
  // a picture that isn't quite in focus: push every spot away from the average around it, which brings thin stripes back
  function sharp(v, w, k) { const n = v.length, o = new Float32Array(n), a = new Float64Array(n + 1); for (let i = 0; i < n; i++) a[i + 1] = a[i] + v[i]; for (let i = 0; i < n; i++) { const x = Math.max(0, i - w), y = Math.min(n, i + w + 1); o[i] = Math.max(0, Math.min(255, v[i] + k * (v[i] - (a[y] - a[x]) / (y - x)))); } return o; }
  const line = (v, blurry) => { if (!blurry) return both(v); for (const [w, k] of [[4, 3], [7, 3], [11, 3]]) { const c = both(sharp(v, w, k)); if (c) return c; } return null; };
  // looks along many lines across a picture: level, upright and tilted
  const TILT = [0, 90, 12, -12, 24, -24, 78, 102, 40, -40];
  function read(img, tries = TILT.length) { return scan(img, tries, false) || scan(img, Math.min(tries, 4), true); }
  function scan(img, tries, blurry) {
    const { data, width: w, height: h } = img, N = Math.min(1100, Math.max(w, h)), v = new Float32Array(N);
    for (const a of TILT.slice(0, tries)) {
      const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), len = Math.min(w / Math.max(.001, Math.abs(c)), h / Math.max(.001, Math.abs(s)));
      for (const o of blurry ? [0, .12, -.12] : [0, .09, -.09, .18, -.18, .28, -.28, .38, -.38]) {
        const off = o * (Math.abs(c) > .7 ? h : w), cx = w / 2 - s * off, cy = h / 2 + c * off;
        for (let i = 0; i < N; i++) { const t = (i / (N - 1) - .5) * len; let sum = 0, n = 0;
          for (const j of [-1.5, 0, 1.5]) { const x = cx + c * t - s * j, y = cy + s * t + c * j; if (x < 0 || y < 0 || x > w - 2 || y > h - 2) continue; const xi = x | 0, yi = y | 0, fx = x - xi, fy = y - yi, p = (yi * w + xi) * 4, q = p + w * 4, l = k => data[k] * .3 + data[k + 1] * .59 + data[k + 2] * .11; sum += (l(p) * (1 - fx) + l(p + 4) * fx) * (1 - fy) + (l(q) * (1 - fx) + l(q + 4) * fx) * fy; n++; }
          v[i] = n ? sum / n : 255; }
        const r = line(v, blurry); if (r) return r;
      }
    }
    return null;
  }
  // ---------- the browser's own reader ----------
  const KINDS = ["ean_13", "ean_8", "upc_a", "upc_e"]; let det;
  async function native() { if (det !== undefined) return det; det = null; try { if ("BarcodeDetector" in window) { const f = (await BarcodeDetector.getSupportedFormats()).filter(k => KINDS.includes(k)); if (f.includes("ean_13")) det = new BarcodeDetector({ formats: f }); } } catch (e) {} return det; }
  async function look(src, w, h, full) { // src: a video or picture
    const d = await native();
    if (d) { try { for (const r of await d.detect(src)) { const c = BB.clean(r.rawValue, r.format); if (c) return c; } } catch (e) { det = null; } if (!full) return null; }
    const cv = look.cv || (look.cv = document.createElement("canvas")), k = Math.min(1, 1100 / Math.max(w, h)); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
    const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(src, 0, 0, cv.width, cv.height); return read(x.getImageData(0, 0, cv.width, cv.height), full ? undefined : 6);
  }
  // ---------- live camera ----------
  let on = null;
  async function start(video, found, fail) {
    stop(); const me = on = { }; let s;
    try { if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error(), { name: "None" });
      s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } } });
    } catch (e) { if (on === me) { on = null; fail(e.name); } return; }
    if (on !== me) { s.getTracks().forEach(t => t.stop()); return; }
    me.s = s; video.srcObject = s; try { await video.play(); } catch (e) {}
    const tr = s.getVideoTracks()[0]; let caps = {}; try { caps = tr.getCapabilities ? tr.getCapabilities() : {}; if (caps.focusMode && caps.focusMode.includes("continuous")) tr.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(() => {}); } catch (e) {}
    me.torch = caps.torch ? v => tr.applyConstraints({ advanced: [{ torch: v }] }).catch(() => {}) : null; if (start.ready) start.ready(!!me.torch);
    let last = "", n = 0;
    while (on === me) {
      if (video.readyState >= 2 && video.videoWidth) { const c = await look(video, video.videoWidth, video.videoHeight, false); if (on !== me) return; if (c) { n = c === last ? n + 1 : 1; last = c; if (n >= 2) { stop(); found(c); return; } } }   // the same number twice, so one bad reading can't hatch a wrong beast
      await new Promise(f => setTimeout(f, 70));
    }
  }
  function stop() { const m = on; on = null; if (m && m.s) m.s.getTracks().forEach(t => t.stop()); }
  const torch = v => on && on.torch && on.torch(v);
  async function photo(file) { const u = URL.createObjectURL(file); try { const i = new Image(); i.src = u; await i.decode(); return await look(i, i.naturalWidth, i.naturalHeight, true); } catch (e) { return null; } finally { URL.revokeObjectURL(u); } }
  return { start, stop, torch, photo, read, line, get live() { return !!on; } };
})();
if (typeof module !== "undefined") module.exports = Scan;
