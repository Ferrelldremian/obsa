// DREX Code: editor, screen, shell and word list around the DREX language.
{
const L = window.DrexLang, GAMES = window.DrexGames, SHELF = window.DrexShelf, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = {
  get(k, d) { try { const v = localStorage.getItem('drexcode.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('drexcode.' + k, JSON.stringify(v)); return true; } catch { return false; } },
};
const mem = {}; // used by save/load when the browser keeps nothing
let files, file, tab = 'shelf', gone = null;
const names = () => Object.keys(files);
const keep = () => { store.set('files', files); store.set('file', file); };
const wide = matchMedia('(min-width:900px)');

// ---------- sound ----------
let ac = null;
addEventListener('pointerdown', () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch {} }, true);
let notes = 0; setInterval(() => { notes = 0; }, 100);
function beep(hz, sec = 0.15) {
  if (!ac || ac.state !== 'running' || ++notes > 12) return;
  sec = Math.min(4, Math.max(0.02, sec)); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.type = 'square'; o.frequency.value = Math.min(12000, Math.max(20, hz));
  g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.0008, t + sec);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + sec);
}

// ---------- drawing and input, shared by the Play screen and the shell ----------
const held = {}, input = { tap: false, down: false, x: 50, y: 50 };
function makeHost(getCtx, say, prog, clock, quiet) {
  const held_ = quiet ? quiet.held : held, inp = quiet ? quiet.input : input; // quiet: taking a picture for the shelf, so no sound and nothing saved
  let paint = '#ffffff';
  const col = c => { const k = c.toLowerCase(); return L.COLORS[k] || c; };
  return {
    reset() { paint = '#ffffff'; },
    word(w, a) {
      switch (w) {
        case 'clear': { const c = getCtx(); c.fillStyle = a.length ? col(a[0]) : L.COLORS.black; c.fillRect(0, 0, 100, 100); return; }
        case 'color': paint = col(a[0]); return;
        case 'box': { const c = getCtx(); c.fillStyle = paint; c.fillRect(a[0], a[1], a[2], a[3]); return; }
        case 'ball': { const c = getCtx(); c.fillStyle = paint; c.beginPath(); c.arc(a[0], a[1], Math.max(0, a[2]), 0, 7); c.fill(); return; }
        case 'line': { const c = getCtx(); c.strokeStyle = paint; c.lineWidth = Math.max(0.1, a[4] === undefined ? 1 : a[4]); c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[2], a[3]); c.stroke(); return; }
        case 'text': { const c = getCtx(); c.fillStyle = paint; c.font = `800 ${Math.max(1, a[3] || 8)}px "Red Hat Display",system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(a[0], a[1], a[2]); return; }
        case 'left': case 'right': case 'up': case 'down': return !!held_[w];
        case 'tap': return inp.tap; case 'touch': return inp.down;
        case 'touchx': return inp.x; case 'touchy': return inp.y;
        case 'time': return clock();
        case 'beep': return quiet ? undefined : beep(a[0], a[1]);
        case 'buzz': if (quiet) return; try { navigator.vibrate && navigator.vibrate(Math.min(2000, (a[0] || 0.1) * 1000)); } catch {} return;
        case 'say': return say(a[0]);
        case 'save': { if (quiet) return; const k = `save.${prog()}.${L.show(a[0]).slice(0, 60)}`; mem[k] = L.plain(a[1]); store.set(k, mem[k]); return; }
        case 'load': { const k = `save.${prog()}.${L.show(a[0]).slice(0, 60)}`; const v = L.plain(store.get(k, mem[k]) ?? null) ?? undefined; return v === undefined ? (a.length > 1 ? a[1] : null) : v; }
      }
    },
  };
}

// ---------- running a program on the Play screen ----------
const cv = $('screen'), cx = cv.getContext('2d'); cx.setTransform(8, 0, 0, 8, 0, 0);
let vm = null, prog = null, ticks = 0, pause = 0, lag = 0, last = 0, outLines = [], outDirty = false, busy = 0;
const host = makeHost(() => cx, t => { outLines.push(t); if (outLines.length > 200) outLines.shift(); outDirty = true; }, () => running, () => ticks / 60);
let running = '';
const playing = () => vm && vm.state !== 'done';
const playSeen = () => tab === 'play';

function run(show = true) {
  $('from').hidden = true;
  files[file] = src.value; keep();
  let p; try { p = L.compile(src.value); } catch (e) { return trouble(e, true); }
  prog = p; running = file; mark(0); status('Ready to run');
  begin(); drawKnobs(); if (show) go('play');
}
function begin() {
  vm = new L.Machine(host); host.reset(); vm.start(prog); ticks = pause = lag = busy = 0; input.tap = false; for (const k in held) held[k] = false;
  cx.fillStyle = L.COLORS.black; cx.fillRect(0, 0, 100, 100);
  outLines = []; outDirty = true; $('oops').hidden = true; $('askbar').hidden = true;
  const u = prog.uses, lr = u.has('left') || u.has('right'), ud = u.has('up') || u.has('down');
  $('pad').hidden = !(lr || ud); $('pad').className = ud ? '' : 'two'; $('run').textContent = 'Stop';
}
function halt() { if (vm) vm.state = 'done'; $('run').textContent = 'Run'; $('askbar').hidden = true; }
function trouble(e, atStart) {
  if (!(e instanceof L.DrexError)) { console.error(e); e = { line: 0, message: 'Something broke inside DREX Code' }; }
  halt(); const m = (e.line ? `Line ${e.line}: ` : '') + e.message;
  mark(e.line); status(m, true); bad = e.line;
  $('oops').textContent = m + '. Tap to fix it'; $('oops').hidden = false;
  if (atStart) goLine(e.line);
}
function step() {
  ticks++;
  if (pause > 0) { pause--; return; }
  let r;
  try { r = vm.run(); } catch (e) { trouble(e); return; }
  if (r === 'busy') {
    if (++busy === 240) { outLines.push('Still working. If this never ends, a loop may need the word: frame'); outDirty = true; }
    return;
  }
  busy = 0;
  if (r === 'frame') input.tap = false;
  else if (r === 'wait') pause = Math.round(vm.waitFor * 60);
  else if (r === 'ask') { $('askq').textContent = vm.question; $('askbar').hidden = false; $('aska').value = ''; if (matchMedia('(hover:hover)').matches) $('aska').focus(); }
  else if (r === 'restart') begin();
  else if (r === 'done') halt();
}
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(100, now - last); last = now;
  if (playing() && playSeen() && !$('files').open && !$('send').open) {
    lag += dt; let n = 0; // always 60 steps a second, also on 90 and 120 Hz phones
    while (lag >= 16.6 && n++ < 4 && playing() && vm.state === 'run') { lag -= 1000 / 60; step(); }
    if (n >= 4) lag = 0;
  } else lag = 0;
  if (outDirty) { outDirty = false; const o = $('out'); o.hidden = !outLines.length; o.textContent = outLines.join('\n'); o.scrollTop = 1e6; }
}
$('askbar').onsubmit = e => { e.preventDefault(); if (vm && vm.state === 'ask') { const v = $('aska').value; $('askbar').hidden = true; vm.answer(v); } };
$('run').onclick = () => playing() && playSeen() ? halt() : run();
$('oops').onclick = () => { go('code'); goLine(bad); };

const spot = e => { const r = cv.getBoundingClientRect(); input.x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); input.y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100)); };
cv.addEventListener('pointerdown', e => { e.preventDefault(); spot(e); input.down = input.tap = true; try { cv.setPointerCapture(e.pointerId); } catch {} if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); });
cv.addEventListener('pointermove', e => { if (input.down) spot(e); });
for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { input.down = false; });
cv.addEventListener('contextmenu', e => e.preventDefault());
document.querySelectorAll('#pad button').forEach(b => {
  const k = b.dataset.k, set = v => { held[k] = v; b.classList.toggle('on', v); };
  b.addEventListener('pointerdown', e => { e.preventDefault(); set(true); try { b.setPointerCapture(e.pointerId); } catch {} });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => set(false));
  b.addEventListener('contextmenu', e => e.preventDefault());
});
const KEY = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down' };
const typing = e => /INPUT|TEXTAREA/.test(e.target.tagName) || e.target.getAttribute('role') === 'tab';
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
  if (typing(e) || !playSeen() || e.ctrlKey || e.metaKey) return;
  const k = KEY[e.key]; if (k) { held[k] = true; e.preventDefault(); }
  if (e.key === ' ' && e.target.tagName !== 'BUTTON') { if (!e.repeat) input.tap = true; e.preventDefault(); }
});
addEventListener('keyup', e => { const k = KEY[e.key]; if (k) held[k] = false; });
addEventListener('blur', () => { for (const k in held) held[k] = false; input.down = false; });

// ---------- knobs ----------
function drawKnobs() {
  const ks = prog ? prog.knobs.slice(0, 8) : []; $('tune').hidden = !ks.length;
  $('knobs').replaceChildren(...ks.map(k => {
    const v = k.value, a = Math.abs(v), whole = Number.isInteger(v) && a >= 4, st = whole || !v ? 1 : a >= 1 ? 0.1 : +(10 ** (Math.floor(Math.log10(a)) - 1)).toFixed(6);
    const row = document.createElement('label'); row.className = 'knob';
    const s = document.createElement('span'), r = document.createElement('input'), b = document.createElement('b');
    s.textContent = k.name; b.textContent = L.show(v); r.type = 'range'; r.id = 'k-' + k.name; r.step = st;
    r.min = v < 0 ? v * 3 : 0; r.max = v > 0 ? v * 3 : v < 0 ? 0 : 10; r.value = v;
    r.oninput = () => {
      const n = +(+r.value).toFixed(5); b.textContent = L.show(n);
      if (vm) vm.globals.set(k.name, n);
      if (running !== file) return;
      try { // write the new number back into the code
        const now = L.compile(src.value).knobs.find(x => x.name === k.name); if (!now) return;
        src.value = src.value.slice(0, now.start) + n + src.value.slice(now.end); files[file] = src.value; keep(); paint();
        prog = L.compile(src.value); // so a restart keeps the new number
      } catch {}
    };
    row.append(s, r, b); return row;
  }));
}

// ---------- editor ----------
const src = $('src'), hl = $('hl'); let badLine = 0, bad = 0, timer = 0;
const RX = /(#.*)|(["“”][^"“”]*["“”]?)|(\d+(?:\.\d+)?|\.\d+)|([\p{L}_][\p{L}\p{N}_]*)/gu;
function paint() {
  const mine = new Set(); src.value.replace(/^\s*to\s+([\p{L}_][\p{L}\p{N}_]*)/gimu, (_, n) => mine.add(n.toLowerCase()));
  hl.innerHTML = src.value.split('\n').map((l, i) => {
    let h = '', p = 0;
    for (const m of l.matchAll(RX)) {
      h += esc(l.slice(p, m.index)); p = m.index + m[0].length; const t = esc(m[0]), w = m[0].toLowerCase();
      h += m[1] ? `<i>${t}</i>` : m[2] ? `<s>${t}</s>` : m[3] ? `<u>${t}</u>` : mine.has(w) ? `<em>${t}</em>` : L.KEYWORDS.has(w) || L.WORDS[w] ? `<b>${t}</b>` : L.COLORS[w] ? `<u>${t}</u>` : t;
    }
    return `<span class="l${i + 1 === badLine ? ' bad' : ''}" data-n="${i + 1}">${h + esc(l.slice(p))}</span>`;
  }).join(''); sync();
}
const sync = () => { hl.style.transform = `translate(${-src.scrollLeft}px,${-src.scrollTop}px)`; };
const mark = n => { if (badLine !== (n || 0)) { badLine = n || 0; paint(); } };
function status(m, isBad) { $('status').textContent = m; $('status').className = isBad ? 'bad' : ''; }
$('status').onclick = () => { if (badLine) goLine(badLine); else run(); };
function goLine(n) {
  go('code'); if (!n) return; const ls = src.value.split('\n'); let at = 0; for (let i = 0; i < n - 1 && i < ls.length; i++) at += ls[i].length + 1;
  const end = at + (ls[n - 1] || '').length; src.setSelectionRange(end, end); src.scrollTop = Math.max(0, n * 25 - 120); src.scrollLeft = 0; sync();
}
function check() {
  try { L.compile(src.value); mark(0); status('No mistakes found. Tap to run'); } catch (e) { if (e.line) { mark(e.line); status(`Line ${e.line}: ${e.message}`, true); } }
}
function insert(t, back = 0, wipe = 0) {
  src.focus({ preventScroll: true });
  if (wipe) src.setSelectionRange(src.selectionStart - wipe, src.selectionEnd);
  let ok = false; try { ok = document.execCommand('insertText', false, t); } catch {}
  if (!ok) { src.setRangeText(t, src.selectionStart, src.selectionEnd, 'end'); changed(); }
  if (back) { const p = src.selectionStart - back; src.setSelectionRange(p, p); }
}
let auto = false;
src.addEventListener('input', e => {
  if (!auto && (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph' || (e.inputType === 'insertText' && e.data === '\n'))) {
    const p = src.selectionStart, before = src.value.slice(0, p - 1), l = before.slice(before.lastIndexOf('\n') + 1), ind = l.match(/^ */)[0];
    const opens = L.OPEN.test(l), mid = /^\s*else\b/i.test(l), add = ind + (opens || mid ? '  ' : '');
    auto = true;
    if (add) insert(add);
    if (opens) { // add the matching "end" if one is missing
      const ls = src.value.split('\n'), o = ls.filter(x => L.OPEN.test(x)).length, c = ls.filter(x => /^\s*end\b/i.test(x)).length;
      if (o > c) insert('\n' + ind + 'end', ind.length + 4);
    }
    auto = false;
  }
  changed();
});
function changed() { files[file] = src.value; keep(); if (badLine) badLine = 0; paint(); keys(); clearTimeout(timer); timer = setTimeout(check, 900); }
src.addEventListener('scroll', sync, { passive: true });
src.addEventListener('keydown', e => { if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); insert('  '); } });
src.addEventListener('blur', () => { const t = L.tidy(src.value); if (t !== src.value) { const s = src.scrollTop; src.value = t; src.scrollTop = s; files[file] = t; keep(); paint(); } });
document.addEventListener('selectionchange', () => { if (document.activeElement === src) keys(); });

const SYM = [['=', ' = '], [',', ', '], ['"', '""', 1], ['( )', '()', 1], ['+', ' + '], ['-', ' - '], ['*', ' * '], ['/', ' / '], ['<', ' < '], ['>', ' > '], ['[ ]', '[]', 1], ['#', '# ']];
let keyNow = '';
function keys() {
  const p = src.selectionStart, m = src.value.slice(0, p).match(/[\p{L}_][\p{L}\p{N}_]*$/u), w = m && !/[\p{L}\p{N}_]/u.test(src.value[p] || '') ? m[0].toLowerCase() : '';
  let sug = [];
  if (w) {
    const own = new Set((src.value.replace(/#.*|"[^"\n]*"?/g, ' ').toLowerCase().match(/[\p{L}_][\p{L}\p{N}_]*/gu) || []));
    sug = [...new Set([...own, ...Object.keys(L.WORDS), ...Object.keys(L.BLOCKS), ...Object.keys(L.COLORS), 'else', 'end'])].filter(x => x.startsWith(w) && x !== w).sort((a, b) => a.length - b.length).slice(0, 6);
  }
  const id = w + sug; if (id === keyNow && $('keys').children.length) return; keyNow = id;
  const mk = (label, fn, c) => { const b = document.createElement('button'); b.textContent = label; b.className = 'mono ' + (c || ''); b.onpointerdown = e => e.preventDefault(); b.onclick = fn; return b; };
  $('keys').replaceChildren(...sug.map(x => mk(x, () => insert(x, 0, w.length), 'w')),
    mk('Undo', () => { src.focus({ preventScroll: true }); document.execCommand('undo'); }), ...SYM.map(([l, t, b]) => mk(l, () => insert(t, b))), mk('Redo', () => { src.focus({ preventScroll: true }); document.execCommand('redo'); }));
  $('keys').scrollLeft = 0;
}

// ---------- programs ----------
function open(name) {
  file = name; src.value = files[name]; src.scrollTop = src.scrollLeft = 0; badLine = 0; $('file').textContent = name; paint(); keys(); status('Tap to run'); keep();
}
const clean = n => n.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\p{L}\p{N}_-]/gu, '').slice(0, 24);
const STARTER = '# My program\nx = 50\n\nevery frame\n  clear navy\n  color yellow\n  ball x, 50, 10\n  if touch\n    x = touchx\n  end\nend\n';
function make(name, code = STARTER) { const n = clean(name); if (!n) return 'Give it a name first'; if (Object.hasOwn(files, n)) return `There is already a program called ${n}`; files[n] = code; keep(); return ''; }
function erase(n) { gone = [n, files[n]]; delete files[n]; if (!names().length) files.traffic = GAMES.traffic; keep(); if (n === file) { halt(); open(names()[0]); } }
function rename(a, b) { const n = clean(b); if (!n) return 'Type the new name first'; if (Object.hasOwn(files, n)) return `There is already a program called ${n}`; files = Object.fromEntries(names().map(k => [k === a ? n : k, files[k]])); if (running === a) running = n; if (file === a) { file = n; $('file').textContent = n; } keep(); return ''; }
function list() {
  $('flist').replaceChildren(...names().map(n => {
    const d = document.createElement('div'); d.className = 'f'; d.setAttribute('aria-current', n === file);
    const b = (t, f, c) => { const x = document.createElement('button'); x.textContent = t; x.onclick = f; if (c) x.className = c; return x; };
    d.append(b(n, () => { open(n); $('files').close(); run(); }, 'o'), b('Copy', () => { let i = 2; while (Object.hasOwn(files, clean(n.slice(0, 20) + i))) i++; make(n.slice(0, 20) + i, files[n]); list(); }), b('Delete', () => { erase(n); list(); undoMsg(); }));
    return d;
  }));
}
function undoMsg() {
  const b = document.createElement('button'); b.textContent = 'Undo'; b.type = 'button';
  b.onclick = () => { if (gone && !Object.hasOwn(files, gone[0])) { files[gone[0]] = gone[1]; keep(); list(); $('dmsg').textContent = `${gone[0]} is back`; } };
  $('dmsg').replaceChildren(`Deleted ${gone[0]} `, b);
}
$('file').onclick = () => { list(); $('dmsg').textContent = ''; $('fname').value = ''; $('files').showModal(); document.activeElement.blur(); };
$('fclose').onclick = () => $('files').close();
$('newf').onsubmit = e => { e.preventDefault(); const m = make($('fname').value); if (m) return void ($('dmsg').textContent = m); halt(); open(clean($('fname').value)); $('files').close(); go('code'); };
$('ren').onclick = () => { const m = rename(file, $('fname').value); $('dmsg').textContent = m || `Renamed to ${file}`; list(); };
async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } }
$('sendit').onclick = () => { files[file] = src.value; keep(); sendBox(file); };
$('copycode').onclick = async () => { $('dmsg').textContent = await copy(files[file]) ? `Copied the code of ${file}` : "This app didn't allow copying. Select the text in Code instead"; };

// ---------- sending a game to somebody ----------
// A game travels as text: "play=halls" for a starter game nobody changed, or "g=" and the squeezed code.
// It goes in the part of a link after the #, which never reaches a server, or inside the game's own picture when it's sent to a DREX contact (tools/code/README.md).
const HOME = 'https://ferrelldremian.github.io/obsa/games/code.html', MAX = 64000;
const TO = (new URLSearchParams(location.search).get('to') || '').slice(0, 40);   // opened from somebody's contact card
const phone = (() => { try { return parent !== window && parent.location.origin === location.origin && !!parent.Phone; } catch { return false; } })();
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function drain(stream, most) { // reads at most this much, so a small file can't unfold into a giant one
  const r = stream.getReader(), out = []; let n = 0;
  for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > most) { r.cancel().catch(() => {}); throw new Error('too big'); } out.push(value); }
  const all = new Uint8Array(n); let at = 0; for (const c of out) { all.set(c, at); at += c.length; } return all;
}
const through = (u, s) => new Blob([u]).stream().pipeThrough(s);
async function pack(name, code) {
  if (GAMES[name] === code) return 'play=' + name;
  const u = new TextEncoder().encode(JSON.stringify({ n: name, c: code }));
  try { return 'g=1' + b64(await drain(through(u, new CompressionStream('deflate-raw')), 4e6)); } catch { return 'g=0' + b64(u); }
}
async function unpack(t) {
  const p = /^play=([a-z]{2,20})$/.exec(t); if (p && Object.hasOwn(GAMES, p[1])) return { n: p[1], c: GAMES[p[1]] };
  const g = /^g=([01])([A-Za-z0-9_-]{4,200000})$/.exec(t); if (!g) throw new Error('not a game');
  let u = un64(g[2]); if (g[1] === '1') u = await drain(through(u, new DecompressionStream('deflate-raw')), MAX * 4);
  const o = JSON.parse(new TextDecoder().decode(u)); if (!o || typeof o.c !== 'string' || !o.c.trim() || o.c.length > MAX) throw new Error('not a game');
  return { n: clean(String(o.n || '')) || 'game', c: o.c.replace(/\r/g, '') };
}
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
async function picture(name, code, text) { // the game's picture, with the game in a "drCd" part that picture viewers skip
  const png = new Uint8Array(await (await new Promise(r => snap(name, code).toBlob(r, 'image/png'))).arrayBuffer()), t = new TextEncoder().encode('drCd' + text), part = new Uint8Array(t.length + 8), v = new DataView(part.buffer);
  let c = 0xffffffff; for (const b of t) c = CRC[(c ^ b) & 255] ^ (c >>> 8);
  v.setUint32(0, t.length - 4); part.set(t, 4); v.setUint32(t.length + 4, (c ^ 0xffffffff) >>> 0);
  return new Blob([png.subarray(0, png.length - 12), part, png.subarray(png.length - 12)], { type: 'image/png' });
}
let sending = null;
async function sendBox(name) {
  const code = files[name], d = $('send'); sending = null;
  $('sh2').textContent = `Send ${name}`; $('smsg').textContent = ''; $('scon').hidden = !phone; $('scon').textContent = TO ? `Send to ${TO}` : 'Send to a DREX contact or group'; $('smore').hidden = !navigator.share || !!TO;
  $('spic').getContext('2d').drawImage(snap(name, code), 0, 0); $('slink').value = ''; d.showModal(); document.activeElement.blur();
  if (code.length > MAX) { $('smsg').textContent = 'This program is too long to send'; return; }
  try { L.compile(code); } catch (e) { $('smsg').textContent = `It has a mistake on line ${e.line}, so it won't run for them yet`; }
  const text = await pack(name, code); sending = { name, code, text }; $('slink').value = HOME + '#' + text;
}
$('scon').onclick = async () => { if (!sending) return; $('smsg').textContent = TO ? 'Sending…' : 'Pick who gets it'; const s = sending; parent.postMessage({ drexGame: { name: s.name, picture: await picture(s.name, s.code, s.text) } }, location.origin); };
$('scopy').onclick = async () => { if (!sending) return; const l = $('slink'); if (await copy(l.value)) $('smsg').textContent = 'Link copied. Paste it to anyone, they can play without an account'; else { l.focus(); l.select(); $('smsg').textContent = 'Copying is blocked here. Hold the link above and copy it'; } };
$('smore').onclick = async () => { if (!sending) return; try { await navigator.share({ title: `${sending.name}, a DREX Code game`, text: `Play my game "${sending.name}"`, url: $('slink').value }); } catch (e) { if (e.name !== 'AbortError') $('smsg').textContent = 'Sharing is blocked here. Copy the link instead'; } };
$('sclose').onclick = () => $('send').close();
addEventListener('message', e => { if (phone && e.source === parent && e.origin === location.origin && e.data && typeof e.data.drexGameSent === 'string') $('smsg').textContent = e.data.drexGameSent; });

// a game that arrived: keep it under a free name, unless it's already here, then play it
async function arrive() {
  const t = location.hash.slice(1); if (!/^(g|play)=/.test(t)) return;
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  let g; try { g = await unpack(t); } catch { go('play'); halt(); $('from').textContent = "This game didn't arrive whole. Ask them to send it again"; $('from').hidden = false; return; }
  let n = names().find(k => k === g.n && files[k] === g.c) || names().find(k => files[k] === g.c), got = n;
  if (!n) { n = g.n; for (let i = 2; Object.hasOwn(files, n); i++) n = g.n.slice(0, 20) + i; files[n] = g.c; keep(); }
  halt(); open(n); run(); $('from').textContent = got && GAMES[n] === g.c ? `Somebody sent you ${n}` : got ? `You already have this one: ${n}` : `Somebody sent you ${n}. It's saved in your Games`; $('from').hidden = false;
}
addEventListener('hashchange', arrive);

// ---------- shell ----------
const log = $('log'), hist = []; let hi = 0, held2 = [], shCv = null, shCx = null, prevCv = null, shStart = Date.now(), shWait = 0;
const put = (t, c = '') => { const d = document.createElement(c === 'pre' ? 'pre' : 'div'); if (c && c !== 'pre') d.className = c; d.textContent = t; log.append(d); while (log.children.length > 300) log.firstChild.remove(); log.scrollTop = 1e7; };
const shHost = makeHost(() => {
  if (!shCv) {
    shCv = document.createElement('canvas'); shCv.width = shCv.height = 480; shCx = shCv.getContext('2d');
    if (prevCv) shCx.drawImage(prevCv, 0, 0); else { shCx.fillStyle = L.COLORS.black; shCx.fillRect(0, 0, 480, 480); }
    shCx.setTransform(4.8, 0, 0, 4.8, 0, 0); log.append(shCv); prevCv = shCv; log.scrollTop = 1e7;
  }
  return shCx;
}, t => put(t), () => 'shell', () => (Date.now() - shStart) / 1000);
shHost.show = v => put(L.show(v));
const sm = new L.Machine(shHost); sm.state = 'done'; let arity = {};
function shRun() {
  if (sm.state === 'done') return;
  let r; try { r = sm.run(); } catch (e) { sm.state = 'done'; if (!(e instanceof L.DrexError)) throw e; return put(e.message, 'no'); }
  if (r === 'frame' || r === 'busy') { if (r === 'frame') input.tap = false; shWait = setTimeout(shRun, r === 'busy' ? 0 : 16); }
  else if (r === 'wait') shWait = setTimeout(shRun, sm.waitFor * 1000);
  else if (r === 'ask') put(sm.question);
}
const CMDS = {
  help: ['help box', 'Explain a word. On its own, this list', a => {
    if (a) { const w = L.WORDS[a], b = L.BLOCKS[a]; return w ? put(`${w[4]}\nLike: ${w[3]}`) : b ? put(`${b[1]}\nLike: ${b[0]}`) : put(`I don't know "${a}"`, 'no'); }
    put(Object.values(CMDS).map(c => `${c[0].padEnd(15)} ${c[1]}`).join('\n'), 'pre'); put('Anything else runs as DREX code, like: ball 50, 50, 20');
  }],
  ls: ['ls', 'List your programs', () => put(names().map(n => `${n.padEnd(15)} ${files[n].split('\n').length} lines`).join('\n'), 'pre')],
  run: ['run worm', 'Play a program', a => { if (!a) a = file; if (has(a)) { open(a); run(); } }],
  edit: ['edit worm', 'Open it in the editor', a => { if (has(a)) { halt(); open(a); go('code'); } }],
  cat: ['cat quiz', 'Show its code here', a => has(a) && put(files[a], 'pre')],
  bytes: ['bytes paint', 'Show it compiled, the way the machine reads it', a => { if (!has(a)) return; try { put(L.bytes(L.compile(files[a])), 'pre'); } catch (e) { put(`Line ${e.line}: ${e.message}`, 'no'); } }],
  new: ['new pong', 'Start a program', a => { const m = make(a); if (m) return put(m, 'no'); open(clean(a)); go('code'); }],
  cp: ['cp worm worm2', 'Copy a program', (a, b) => { if (!has(a)) return; const m = make(b, files[a]); put(m || `Copied to ${clean(b)}`, m ? 'no' : ''); }],
  mv: ['mv worm snek', 'Rename a program', (a, b) => { if (!has(a)) return; const m = rename(a, b); put(m || `Renamed to ${clean(b)}`, m ? 'no' : ''); }],
  rm: ['rm worm', 'Delete a program', a => { if (has(a)) { erase(a); put(`Deleted ${a}. Type "undo" to get it back`); } }],
  undo: ['undo', 'Bring back the last deleted program', () => { if (!gone || Object.hasOwn(files, gone[0])) return put('Nothing to bring back'); files[gone[0]] = gone[1]; keep(); put(`${gone[0]} is back`); }],
  reset: ['reset worm', 'Put a starter program back as it was', a => { if (!GAMES[a]) return put(`Starter programs: ${Object.keys(GAMES).join(', ')}`); if (files[a] !== undefined) gone = null; files[a] = GAMES[a]; keep(); if (file === a) { halt(); open(a); } put(`${a} is as new`); }],
  vars: ['vars', 'Everything you have set in the shell', () => put([...sm.globals].filter(([k]) => k[0] !== '$').map(([k, v]) => `${k} = ${L.show(v)}`).join('\n') || 'Nothing yet. Try: x = 5')],
  cls: ['cls', 'Empty this screen', () => { log.replaceChildren(); prevCv = null; }],
};
const has = n => { if (n && Object.hasOwn(files, n)) return true; put(n ? `No program called ${n}. Type "ls" to see them` : 'Which program? Type "ls" to see them', 'no'); return false; };
function enter(line) {
  if (sm.state === 'ask') { put('> ' + line, 'in'); sm.answer(line); shRun(); return; }
  if (sm.state !== 'done') { clearTimeout(shWait); sm.state = 'done'; put('Stopped'); if (!line.trim()) return; }
  if (!line.trim() && !held2.length) return;
  put((held2.length ? '… ' : '> ') + line, 'in'); if (line.trim()) { hist.push(line); hi = hist.length; }
  const [c, a = '', b = ''] = line.trim().split(/\s+/), k = c.toLowerCase();
  if (!held2.length && Object.hasOwn(CMDS, k) && !/^\w+\s*[=+*/-]?=/.test(line)) return CMDS[k][2](a.toLowerCase(), b.toLowerCase());
  if (k === 'cancel' && held2.length) { held2 = []; return put('Cancelled'); }
  held2.push(line); shCv = null;
  try {
    const p = L.compile(held2.join('\n'), { repl: true, globals: sm.globals.keys(), funcs: Object.keys(sm.funcs), arity });
    held2 = []; arity = p.arity; sm.start(p); shRun();
  } catch (e) {
    if (!(e instanceof L.DrexError)) throw e;
    if (e.incomplete) { if (held2.length === 1) put('Keep typing lines, then "end". Type "cancel" to stop'); return; }
    held2 = []; put(e.message, 'no');
  }
}
$('sh').onsubmit = e => { e.preventDefault(); const v = $('cmd').value; $('cmd').value = ''; enter(v); };
$('cmd').onkeydown = e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { hi = Math.max(0, Math.min(hist.length, hi + (e.key === 'ArrowUp' ? -1 : 1))); $('cmd').value = hist[hi] || ''; e.preventDefault(); } };

// ---------- word list ----------
{
  const groups = {}; for (const w in L.WORDS) (groups[L.WORDS[w][5]] = groups[L.WORDS[w][5]] || []).push(L.WORDS[w]);
  const can = x => !/^(if|add|remove|frame|restart|stop|ball touch)/.test(x);
  const row = (ex, d, t) => `<div class="wd"><code>${esc(ex)}</code><span>${esc(d)}</span>${t ? `<button data-ex="${esc(ex)}">Try</button>` : ''}</div>`;
  $('words').innerHTML = `<h2 style="margin-top:0">The whole language</h2><p>The screen is 100 wide and 100 tall. 0, 0 is the top left corner. Make something remember a value with <code>=</code>, like <code>score = 0</code>. Lines after <code>#</code> are notes.</p><h2>Blocks</h2>`
    + Object.values(L.BLOCKS).map(b => row(b[0], b[1])).join('') + Object.entries(groups).map(([g, ws]) => `<h2>${g}</h2>` + ws.map(w => row(w[3], w[4], can(w[3]))).join('')).join('')
    + `<h2>Colours</h2><div class="sw">${Object.entries(L.COLORS).map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>`;
  $('words').onclick = e => { const x = e.target.dataset && e.target.dataset.ex; if (x) { go('shell'); held2 = []; enter(x); } };
}

// ---------- the shelf ----------
const shots = new Map(); let queue = [], snapping = false;
function snap(name, code) { // plays the program for a moment, out of sight, and keeps the last picture
  const c = document.createElement('canvas'); c.width = c.height = 320; const g = c.getContext('2d'); g.setTransform(3.2, 0, 0, 3.2, 0, 0); g.fillStyle = L.COLORS.black; g.fillRect(0, 0, 100, 100);
  const how = SHELF[name] && code === GAMES[name] ? SHELF[name][1] : { frames: 30 }, q = { held: {}, input: { tap: false, down: false, x: 50, y: 50 } }; let t = 0, seed = how.seed || 7;
  const random = Math.random; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // the same picture every time
  try {
    const m = new L.Machine(makeHost(() => g, () => {}, () => 'shelf', () => t / 60, q)); m.start(L.compile(code));
    for (let rest = 0, work = 0; t < how.frames && work < 40; t++) {
      if (t === 2) q.input.tap = true;
      if (how.hold && t >= (how.from || 4)) q.held[how.hold] = true;
      if (how.draw) { q.input.down = true; q.input.x = 15 + t * 0.8; q.input.y = 45 + Math.sin(t / 7) * 24; }
      if (rest > 0) { rest--; continue; }
      const r = m.run(60000); if (r === 'frame') q.input.tap = false; else if (r === 'wait') rest = Math.min(30, Math.round(m.waitFor * 60)); else if (r === 'ask') m.answer('7'); else if (r === 'busy') work++; else break;
    }
  } catch {} finally { Math.random = random; }
  return c;
}
function shelf() {
  $('pick').hidden = !TO; $('pick').textContent = TO ? `Pick a game to send to ${TO}` : '';
  const order = [...Object.keys(SHELF).filter(n => Object.hasOwn(files, n)), ...names().filter(n => !SHELF[n]).reverse()].sort((a, b) => !!SHELF[a] - !!SHELF[b]);
  const card = (n, text, pic, f) => { const b = document.createElement('button'), t = document.createElement('b'), s = document.createElement('span'); b.className = 'card'; t.textContent = n; s.textContent = text; b.append(pic, t, s); b.onclick = f; return b; };
  queue = [];
  const cards = order.map(n => {
    const code = files[n], old = shots.get(n), pic = document.createElement('canvas'); pic.width = pic.height = 320;
    if (old) pic.getContext('2d').drawImage(old.c, 0, 0); if (!old || old.code !== code) queue.push([n, code, pic]);
    return card(n, SHELF[n] ? SHELF[n][0] : 'Yours to change', pic, () => { if (TO) return sendBox(n); open(n); run(); });
  });
  const plus = document.createElement('div'); plus.className = 'plus'; plus.innerHTML = '<svg viewBox="0 0 10 10"><path d="M4 0h2v4h4v2H6v4H4V6H0V4h4z"/></svg>';
  cards.push(card('Make your own', 'Start from a small program', plus, () => { let i = 1; while (Object.hasOwn(files, 'mygame' + i)) i++; make('mygame' + i); halt(); open('mygame' + i); go('code'); if (wide.matches) run(); }));
  $('cards').replaceChildren(...cards); if (!snapping) next();
}
function next() { // one picture at a time, so the page stays quick
  const j = queue.shift(); snapping = !!j; if (!j) return;
  const [n, code, pic] = j, c = snap(n, code); shots.set(n, { code, c }); pic.getContext('2d').drawImage(c, 0, 0);
  setTimeout(next, 8);
}

// ---------- tabs and start ----------
function go(t) {
  if (wide.matches && t === 'code') return; tab = t; layout();
  if (t === 'code') { paint(); keys(); }
  if (t === 'shelf') shelf();
}
function layout() {
  if (wide.matches && tab === 'code') tab = 'play';
  for (const n of ['shelf', 'play', 'code', 'shell', 'words']) { $(n).hidden = !(n === tab || (n === 'code' && wide.matches)); $('t-' + n).setAttribute('aria-selected', n === tab); }
  $('run').textContent = playing() && playSeen() ? 'Stop' : 'Run';
}
document.querySelectorAll('nav button').forEach(b => { b.onclick = () => go(b.dataset.tab); });
wide.addEventListener('change', layout);

function boot(d) {
  d = d || {}; files = d.files || store.get('files', null); if (!files || !Object.keys(files).length) files = Object.assign({}, GAMES);
  else { const seen = d.files ? Object.keys(GAMES) : store.get('seen', ['traffic', 'vault', 'worm', 'paint', 'quiz']); for (const n in GAMES) if (!seen.includes(n) && !Object.hasOwn(files, n)) files[n] = GAMES[n]; } // games added since last time
  store.set('seen', Object.keys(GAMES));
  file = d.file || store.get('file', 'traffic'); if (!Object.hasOwn(files, file)) file = names()[0];
  open(file); put('This is the shell. Type a line and it runs at once. Try: ball 50, 50, 20'); put('Type "help" for the commands.');
  run(false); go(d.tab || 'shelf'); arrive();
  requestAnimationFrame(t => { last = t; loop(t); });
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ files, file, tab }));
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
window.drexCode = { get vm() { return vm; }, get prog() { return prog; }, step, input, held, run, open, snap, pack, unpack, picture, get files() { return files; }, L };
}
