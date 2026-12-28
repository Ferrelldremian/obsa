// The DREX language: reader -> parser -> compiler -> a small stack machine.
// No dependencies. Works in a page (window.DrexLang) and in Node (module.exports).
(function (root) {
'use strict';

class DrexError extends Error {
  constructor(msg, line, extra) { super(msg); this.line = line; Object.assign(this, extra); }
}

// ---------- words the language knows ----------
// kind: cmd = does something, fn = gives back a value, val = a value with no brackets
const W = {
  // screen
  clear:   ['cmd', 0, 1, 'clear navy', 'Wipe the screen, with a colour if you like', 'Screen'],
  color:   ['cmd', 1, 1, 'color red', 'Pick the colour for what you draw next', 'Screen'],
  box:     ['cmd', 4, 4, 'box 40, 40, 20, 10', 'Rectangle: left, top, width, height', 'Screen'],
  ball:    ['cmd', 3, 3, 'ball 50, 50, 10', 'Circle: middle x, middle y, radius', 'Screen'],
  line:    ['cmd', 4, 5, 'line 10, 10, 90, 90, 2', 'Line from one point to another, then thickness', 'Screen'],
  text:    ['cmd', 3, 4, 'text "GO", 50, 50, 12', 'Words: what, middle x, middle y, size', 'Screen'],
  // input
  left:    ['val', 0, 0, 'if left', 'True while the left button is held', 'Controls'],
  right:   ['val', 0, 0, 'if right', 'True while the right button is held', 'Controls'],
  up:      ['val', 0, 0, 'if up', 'True while the up button is held', 'Controls'],
  down:    ['val', 0, 0, 'if down', 'True while the down button is held', 'Controls'],
  tap:     ['val', 0, 0, 'if tap', 'True for one frame when the screen is tapped', 'Controls'],
  touch:   ['val', 0, 0, 'if touch', 'True while a finger is on the screen', 'Controls'],
  touchx:  ['val', 0, 0, 'ball touchx, touchy, 5', 'Where the finger is, left to right (0 to 100)', 'Controls'],
  touchy:  ['val', 0, 0, 'ball touchx, touchy, 5', 'Where the finger is, top to bottom (0 to 100)', 'Controls'],
  // sound and feel
  beep:    ['cmd', 1, 2, 'beep 440, 0.2', 'Play a note: pitch, then seconds', 'Sound'],
  buzz:    ['cmd', 0, 1, 'buzz 0.1', 'Shake the phone, in seconds', 'Sound'],
  // talking
  say:     ['cmd', 1, 9, 'say "Hello ", 2 + 2', 'Write a line under the screen', 'Talking'],
  ask:     ['fn', 1, 1, 'name = ask("Your name?")', 'Ask the player and wait for the answer', 'Talking'],
  number:  ['fn', 1, 1, 'number("12") + 1', 'Turn typed text into a number', 'Talking'],
  // maths
  random:  ['fn', 2, 2, 'random(1, 6)', 'A random number between the two', 'Numbers'],
  round:   ['fn', 1, 1, 'round(3.6)', 'Nearest whole number', 'Numbers'],
  floor:   ['fn', 1, 1, 'floor(3.6)', 'Whole number below', 'Numbers'],
  ceil:    ['fn', 1, 1, 'ceil(3.2)', 'Whole number above', 'Numbers'],
  abs:     ['fn', 1, 1, 'abs(-5)', 'Drop the minus sign', 'Numbers'],
  min:     ['fn', 2, 2, 'min(3, 8)', 'The smaller one', 'Numbers'],
  max:     ['fn', 2, 2, 'max(3, 8)', 'The bigger one', 'Numbers'],
  sin:     ['fn', 1, 1, 'sin(90)', 'Sine, in degrees', 'Numbers'],
  cos:     ['fn', 1, 1, 'cos(0)', 'Cosine, in degrees', 'Numbers'],
  sqrt:    ['fn', 1, 1, 'sqrt(81)', 'Square root', 'Numbers'],
  hit:     ['fn', 8, 8, 'hit(0, 0, 10, 10, 5, 5, 10, 10)', 'Do two boxes touch? Left, top, width, height of each', 'Numbers'],
  distance:['fn', 4, 4, 'distance(0, 0, 30, 40)', 'How far apart two points are', 'Numbers'],
  // lists
  add:     ['cmd', 2, 2, 'add stars, 5', 'Put something at the end of a list', 'Lists'],
  remove:  ['cmd', 2, 2, 'remove stars, 1', 'Take out the item at that place', 'Lists'],
  len:     ['fn', 1, 1, 'len([4, 5, 6])', 'How many items, or how many letters', 'Lists'],
  // time and memory
  time:    ['val', 0, 0, 'say time', 'Seconds since the program started', 'Time and saving'],
  wait:    ['cmd', 1, 1, 'wait 0.5', 'Pause for some seconds', 'Time and saving'],
  frame:   ['cmd', 0, 0, 'frame', 'Show what you drew, then carry on', 'Time and saving'],
  save:    ['cmd', 2, 2, 'save "best", 120', 'Remember something for next time', 'Time and saving'],
  load:    ['fn', 1, 2, 'load("best", 0)', 'Get it back, or use the second value', 'Time and saving'],
  restart: ['cmd', 0, 0, 'restart', 'Start the program again from the top', 'Time and saving'],
  stop:    ['cmd', 0, 0, 'stop', 'End the program', 'Time and saving'],
};
const COLORS = {
  black: '#15131a', white: '#ffffff', grey: '#8d8a94', dark: '#37343f', red: '#e8382f', orange: '#ff8a2a',
  yellow: '#ffd23f', gold: '#e9a90c', green: '#3fa652', lime: '#a5dc3c', teal: '#159a9c', sky: '#6cc4f5',
  blue: '#2c62d6', navy: '#17285c', purple: '#7b45c9', pink: '#ff7eb0', brown: '#7d5231',
};
const BLOCKS = {
  if: ['if score > 10', 'Do the lines up to "end" only when it is true. "else" and "else if" work too'],
  repeat: ['repeat 5', 'Do the lines up to "end" that many times'],
  while: ['while x < 100', 'Keep going as long as it is true'],
  for: ['for i = 1 to 10', 'Count, with the number in i. Add "step 2" to skip'],
  every: ['every frame', 'Do the lines up to "end" 60 times a second. This is your game loop'],
  to: ['to jump height', 'Make your own command. Use "return" to give back a value'],
  break: ['break', 'Leave the loop early'],
  return: ['return x * 2', 'Finish your own command and give back a value'],
};
const KEYWORDS = new Set(['if','else','end','repeat','times','while','for','to','step','every','return','break','and','or','not','true','false','nothing','is']);

// ---------- reader ----------
function tokenize(src) {
  const out = []; let i = 0, line = 1; const n = src.length;
  const push = (t, v, s) => out.push({ t, v, line, s, e: i });
  while (i < n) {
    const c = src[i], s = i;
    if (c === '\n') { i++; push('nl', '\n', s); line++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '#') { while (i < n && src[i] !== '\n') i++; continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      while (i < n && /[0-9]/.test(src[i])) i++;
      if (src[i] === '.' && /[0-9]/.test(src[i + 1] || '')) { i++; while (i < n && /[0-9]/.test(src[i])) i++; }
      push('num', parseFloat(src.slice(s, i)), s); continue;
    }
    if ('"“”'.includes(c)) {
      i++; let v = '';
      while (i < n && !'"“”'.includes(src[i]) && src[i] !== '\n') v += src[i++];
      if (i >= n || src[i] === '\n') throw new DrexError('These words need a " at the end', line);
      i++; push('str', v, s); continue;
    }
    if (/[\p{L}_]/u.test(c)) {
      while (i < n && /[\p{L}\p{N}_]/u.test(src[i])) i++;
      const v = src.slice(s, i).toLowerCase();
      push(KEYWORDS.has(v) ? 'kw' : 'name', v, s); continue;
    }
    const two = src.slice(i, i + 2);
    if (['==','!=','<=','>=','<>','+=','-=','*=','/='].includes(two)) { i += 2; push('op', two, s); continue; }
    if ('+-*/%^=<>()[],'.includes(c)) { i++; push('op', c, s); continue; }
    const cp = String.fromCodePoint(src.codePointAt(i));
    throw new DrexError(`I don't know what "${cp}" means here`, line);
  }
  out.push({ t: 'nl', v: '\n', line, s: n, e: n }, { t: 'eof', v: '', line, s: n, e: n });
  return out;
}

// ---------- parser ----------
function parse(src, known = {}) {
  const T = tokenize(src); let p = 0;
  const funcs = new Set(known.funcs || []);
  T.forEach((t, i) => { if (t.t === 'kw' && t.v === 'to' && (i === 0 || T[i - 1].t === 'nl') && T[i + 1].t === 'name') funcs.add(T[i + 1].v); });
  const cur = () => T[p], next = () => T[p++];
  const is = (v, t) => cur().v === v && cur().t !== 'str' && (!t || cur().t === t);
  const eat = v => is(v) ? next() : null;
  const show = t => t.t === 'nl' ? 'the end of the line' : t.t === 'eof' ? 'the end of the program' : t.t === 'str' ? `"${t.v}"` : `"${t.v}"`;
  const fail = (m, t = cur(), x) => { throw new DrexError(m, t.line, x); };
  const need = (v, why) => eat(v) || fail(`${why || `I expected "${v}"`}, but found ${show(cur())}`);
  const endLine = () => { if (cur().t === 'eof') return; if (cur().t !== 'nl') fail(`I didn't expect ${show(cur())} here`); next(); };
  const skip = () => { while (cur().t === 'nl') next(); };
  let loops = 0, inFn = false;

  function block(open, stops = ['end']) {
    const body = [];
    for (;;) {
      skip();
      if (cur().t === 'eof') fail(`This "${open.v}" needs an "end"`, open, { incomplete: true });
      if (cur().t === 'kw' && stops.includes(cur().v)) return body;
      body.push(stmt());
    }
  }
  function loopBlock(open) { loops++; const b = block(open); loops--; next(); endLine(); return b; }

  function ifTail(open) {
    const cond = expr(); endLine();
    const then = block(open, ['end', 'else']); let other = null;
    if (eat('else')) {
      if (is('if')) { const o = next(); other = [Object.assign(ifTail(o), { line: o.line })]; return { k: 'if', cond, then, other }; }
      endLine(); other = block(open);
    }
    next(); endLine();
    return { k: 'if', cond, then, other };
  }

  function args() {
    const a = [];
    if (cur().t === 'nl' || cur().t === 'eof') return a;
    do a.push(expr()); while (eat(','));
    return a;
  }
  // after a name, is "( ... )" the whole rest of the line?
  function wrapped() {
    if (!is('(')) return false;
    let d = 0, j = p;
    for (; T[j].t !== 'nl'; j++) { if (T[j].t === 'op' && T[j].v === '(') d++; if (T[j].t === 'op' && T[j].v === ')' && --d === 0) break; }
    return d === 0 && T[j + 1] && T[j + 1].t === 'nl';
  }

  function stmt() {
    const t = cur(), line = t.line, mk = o => (o.line = line, o);
    if (t.t === 'kw') {
      switch (t.v) {
        case 'if': next(); return mk(ifTail(t));
        case 'repeat': { next(); const n = expr(); eat('times'); endLine(); return mk({ k: 'repeat', n, body: loopBlock(t) }); }
        case 'while': { next(); const cond = expr(); endLine(); return mk({ k: 'while', cond, body: loopBlock(t) }); }
        case 'every': { next(); if (cur().v === 'frame') next(); endLine(); return mk({ k: 'every', body: loopBlock(t) }); }
        case 'for': {
          next(); if (cur().t !== 'name') fail('"for" needs a name, like: for i = 1 to 10');
          const v = next(); need('=', 'It goes: for i = 1 to 10');
          const a = expr(); need('to', 'It goes: for i = 1 to 10'); const b = expr(); const st = eat('step') ? expr() : null;
          endLine(); return mk({ k: 'for', v: v.v, a, b, st, body: loopBlock(t) });
        }
        case 'to': {
          if (inFn || loops) fail('Make your own commands at the start of a line, outside other blocks');
          next(); if (cur().t !== 'name') fail('Your command needs a name, like: to jump');
          const nm = next().v; if (W[nm]) fail(`"${nm}" is already a word in DREX. Pick another name`, t);
          const br = eat('('); const ps = [];
          while (cur().t === 'name') { ps.push(next().v); eat(','); }
          if (br) need(')'); endLine();
          inFn = true; const body = block(t); inFn = false; next(); endLine();
          return mk({ k: 'def', name: nm, ps, body });
        }
        case 'return': { next(); if (!inFn) fail('"return" only works inside your own command', t); const e = cur().t === 'nl' ? null : expr(); endLine(); return mk({ k: 'return', e }); }
        case 'break': next(); if (!loops) fail('"break" only works inside a loop', t); endLine(); return mk({ k: 'break' });
        case 'end': fail('This "end" has nothing to close', t);
        case 'else': fail('This "else" has no "if" above it', t);
      }
    }
    if (t.t === 'name') {
      const w = W[t.v], fn = funcs.has(t.v), a = T[p + 1];
      if (a.t === 'op' && ['=', '+=', '-=', '*=', '/='].includes(a.v)) {
        if (w || t.v in COLORS) fail(`"${t.v}" is already a word in DREX. Pick another name`, t);
        if (fn) fail(`"${t.v}" is one of your commands. Pick another name`, t);
        next(); next(); const s = cur().s, e = expr(); const end = T[p - 1].e; endLine();
        return mk({ k: 'set', name: t.v, op: a.v[0] === '=' ? null : a.v[0], e, span: [s, end] });
      }
      if ((w && w[0] === 'cmd') || fn) {
        next(); let as;
        if (wrapped()) { next(); as = []; if (!is(')')) do as.push(expr()); while (eat(',')); need(')'); }
        else as = args();
        endLine();
        return mk({ k: 'do', loud: known.repl && fn, e: { k: 'call', name: t.v, as, line } });
      }
      if (a.t === 'op' && a.v === '[') {
        const save = p; next(); let target = { k: 'var', name: t.v, line };
        while (eat('[')) { const ix = expr(); need(']'); target = { k: 'index', o: target, i: ix, line }; }
        if (cur().t === 'op' && ['=', '+=', '-=', '*=', '/='].includes(cur().v)) {
          const op = next().v; const e = expr(); endLine();
          return mk({ k: 'setix', o: target.o, i: target.i, op: op === '=' ? null : op[0], e });
        }
        p = save;
      }
      if (!w && (a.t === 'num' || a.t === 'str' || a.t === 'name') && !known.repl) fail(`I don't know the command "${t.v}"${near(t.v, [...Object.keys(W), ...Object.keys(BLOCKS), ...funcs])}`, t);
      if (!w && (a.t === 'num' || a.t === 'str' || a.t === 'name')) fail(`I don't know the command "${t.v}"${near(t.v, [...Object.keys(W), ...Object.keys(BLOCKS), ...funcs])}`, t);
    }
    const e = expr(); endLine();
    if (!known.repl) fail(`This line works something out but does nothing with it. Try: say ${src.slice(t.s, T[p - 2].e).trim()}`, t);
    return mk({ k: 'show', e });
  }

  // expressions
  const bin = (sub, ops) => () => {
    let l = sub();
    while ((cur().t === 'op' || cur().t === 'kw') && ops[cur().v]) { const o = next(); const r = sub(); l = { k: 'bin', op: ops[o.v], l, r, line: o.line }; }
    return l;
  };
  const un = () => {
    if (is('-', 'op')) { const o = next(); const e = un(); return e.k === 'lit' && typeof e.v === 'number' ? { k: 'lit', v: -e.v } : { k: 'neg', e, line: o.line }; }
    let b = post();
    if (is('^', 'op')) { const o = next(); b = { k: 'bin', op: '^', l: b, r: un(), line: o.line }; }
    return b;
  };
  const mul = bin(un, { '*': '*', '/': '/', '%': '%' });
  const sum = bin(mul, { '+': '+', '-': '-' });
  const cmp = bin(sum, { '=': '==', '==': '==', is: '==', '!=': '!=', '<>': '!=', '<': '<', '>': '>', '<=': '<=', '>=': '>=' });
  const not = () => { if (is('not', 'kw')) { next(); return { k: 'not', e: not() }; } return cmp(); };
  const and = () => { let l = not(); while (is('and', 'kw')) { next(); l = { k: 'and', l, r: not() }; } return l; };
  const expr = () => { let l = and(); while (is('or', 'kw')) { next(); l = { k: 'or', l, r: and() }; } return l; };
  function post() {
    let e = atom();
    while (is('[', 'op')) { const o = next(); const i = expr(); need(']'); e = { k: 'index', o: e, i, line: o.line }; }
    return e;
  }
  function atom() {
    const t = next();
    if (t.t === 'num' || t.t === 'str') return { k: 'lit', v: t.v };
    if (t.t === 'kw') {
      if (t.v === 'true') return { k: 'lit', v: true };
      if (t.v === 'false') return { k: 'lit', v: false };
      if (t.v === 'nothing') return { k: 'lit', v: null };
    }
    if (t.t === 'op' && t.v === '(') { const e = expr(); need(')'); return e; }
    if (t.t === 'op' && t.v === '[') {
      const items = []; while (cur().t === 'nl') next();
      while (!is(']')) { items.push(expr()); while (cur().t === 'nl') next(); if (!eat(',')) break; while (cur().t === 'nl') next(); }
      need(']', 'This list needs a "]"'); return { k: 'list', items };
    }
    if (t.t === 'name') {
      if (is('(', 'op')) {
        next(); const as = []; if (!is(')')) do as.push(expr()); while (eat(',')); need(')');
        return { k: 'call', name: t.v, as, line: t.line, value: true };
      }
      return { k: 'var', name: t.v, line: t.line };
    }
    p--; fail(t.t === 'nl' || t.t === 'eof' ? 'This line stops too early' : `I didn't expect ${show(t)} here`, t);
  }

  const body = []; skip();
  while (cur().t !== 'eof') { body.push(stmt()); skip(); }
  return { body, funcs };
}

function near(word, list) {
  let best = null, bd = 3;
  for (const w of list) {
    const d = lev(word, w); if (d < bd && d < Math.max(2, w.length - 1)) { bd = d; best = w; }
  }
  return best ? `. Did you mean "${best}"?` : '';
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let r = Array.from({ length: b.length + 1 }, (_, i) => i);
  let pp = null;
  for (let i = 1; i <= a.length; i++) {
    const q = [i];
    for (let j = 1; j <= b.length; j++) {
      q[j] = Math.min(r[j] + 1, q[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (pp && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) q[j] = Math.min(q[j], pp[j - 2] + 1);
    }
    pp = r; r = q;
  }
  return r[b.length];
}

// ---------- compiler ----------
function compile(src, known = {}) {
  const { body, funcs } = parse(src, known);
  const globals = new Set(known.globals || []), setCount = {}, uses = new Set(), chunks = {}, arity = Object.assign({}, known.arity);
  const walk = (list, f) => list.forEach(s => { f(s); ['body', 'then', 'other'].forEach(k => s[k] && s.k !== 'def' && walk(s[k], f)); });
  walk(body, s => { if (s.k === 'set') globals.add(s.name); if (s.k === 'for') globals.add(s.v); if (s.k === 'def') arity[s.name] = s.ps.length; });
  let hid = 0;

  function chunk(name, ps) {
    const c = { name, ops: [], args: [], lines: [], locals: ps.slice(), nparams: ps.length };
    const emit = (op, arg, line) => { c.ops.push(op); c.args.push(arg); c.lines.push(line || c.last || 1); if (line) c.last = line; return c.ops.length - 1; };
    const here = () => c.ops.length, patch = i => { c.args[i] = here(); };
    const top = name === '(main)', breaks = [];
    const slot = n => c.locals.indexOf(n);
    const store = (n, line) => {
      const i = slot(n);
      if (i >= 0) return emit('SETL', i, line);
      if (top || globals.has(n)) { setCount[n] = (setCount[n] || 0) + 1; return emit('SETG', n, line); }
      c.locals.push(n); emit('SETL', c.locals.length - 1, line);
    };
    const loadv = (n, line) => {
      const i = slot(n);
      if (i >= 0) return emit('GETL', i, line);
      if (globals.has(n)) return emit('GETG', n, line);
      if (W[n]) {
        if (W[n][0] === 'val') { uses.add(n); return emit('WORD', [n, 0], line); }
        throw new DrexError(W[n][0] === 'cmd' ? `"${n}" does something, it isn't a value. Put it at the start of a line` : `"${n}" needs brackets, like ${W[n][3]}`, line);
      }
      if (n in COLORS) return emit('PUSH', COLORS[n], line);
      if (funcs.has(n)) { if (arity[n]) throw new DrexError(`"${n}" needs ${arity[n]} value${arity[n] > 1 ? 's' : ''} in brackets`, line); return emit('CALL', [n, 0], line); }
      throw new DrexError(`I don't know "${n}"${near(n, [...globals, ...c.locals, ...Object.keys(W), ...Object.keys(COLORS)].filter(x => x[0] !== '$'))}`, line);
    };
    const hidden = () => { const n = '$' + hid++; if (top) globals.add(n); else c.locals.push(n); return n; };

    function ex(e) {
      switch (e.k) {
        case 'lit': return emit('PUSH', e.v);
        case 'var': return loadv(e.name, e.line);
        case 'list': e.items.forEach(ex); return emit('LIST', e.items.length);
        case 'index': ex(e.o); ex(e.i); return emit('ITEM', null, e.line);
        case 'neg': ex(e.e); return emit('NEG', null, e.line);
        case 'not': ex(e.e); return emit('NOT');
        case 'bin': ex(e.l); ex(e.r); return emit('MATH', e.op, e.line);
        case 'and': case 'or': { ex(e.l); const j = emit(e.k === 'and' ? 'ANDJ' : 'ORJ', 0); ex(e.r); return patch(j); }
        case 'call': {
          const w = W[e.name], n = e.as.length;
          if (funcs.has(e.name)) {
            if (arity[e.name] !== undefined && arity[e.name] !== n) throw new DrexError(`"${e.name}" needs ${arity[e.name]} value${arity[e.name] === 1 ? '' : 's'}, but got ${n}`, e.line);
            e.as.forEach(ex); return emit('CALL', [e.name, n], e.line);
          }
          if (!w) throw new DrexError(`I don't know the command "${e.name}"${near(e.name, [...Object.keys(W), ...funcs])}`, e.line);
          if (e.value && w[0] === 'cmd') throw new DrexError(`"${e.name}" does something, it isn't a value. Put it at the start of a line`, e.line);
          if (n < w[1] || n > w[2]) throw new DrexError(`"${e.name}" needs ${w[1] === w[2] ? w[1] : w[1] + ' to ' + w[2]} value${w[2] === 1 ? '' : 's'}, but got ${n}. Like: ${w[3]}`, e.line);
          uses.add(e.name); e.as.forEach(ex); return emit('WORD', [e.name, n], e.line);
        }
      }
    }
    function loop(body, after) { breaks.push([]); body.forEach(st); if (after) after(); }
    const endLoop = () => breaks.pop().forEach(patch);
    function st(s) {
      c.last = s.line;
      switch (s.k) {
        case 'set': if (s.op) { loadv(s.name, s.line); ex(s.e); emit('MATH', s.op, s.line); } else ex(s.e); return store(s.name, s.line);
        case 'setix': ex(s.o); ex(s.i); if (s.op) { emit('DUP2'); emit('ITEM', null, s.line); ex(s.e); emit('MATH', s.op, s.line); } else ex(s.e); return emit('SETITEM', null, s.line);
        case 'do': ex(s.e); return s.loud ? emit('SHOW', 'quiet') : emit('POP');
        case 'show': ex(s.e); return emit('SHOW');
        case 'if': {
          ex(s.cond); const j = emit('JUMPF', 0, s.line); s.then.forEach(st);
          if (s.other) { const k = emit('JUMP', 0); patch(j); s.other.forEach(st); patch(k); } else patch(j);
          return;
        }
        case 'while': { const a = here(); ex(s.cond); const j = emit('JUMPF', 0, s.line); loop(s.body); emit('JUMP', a); patch(j); return endLoop(); }
        case 'every': { const a = here(); loop(s.body); emit('WORD', ['frame', 0]); emit('POP'); emit('JUMP', a); return endLoop(); }
        case 'repeat': {
          const h = hidden(); ex(s.n); store(h, s.line); const a = here();
          loadv(h); emit('PUSH', 1); emit('MATH', '>=', s.line); const j = emit('JUMPF', 0);
          loop(s.body); loadv(h); emit('PUSH', 1); emit('MATH', '-'); store(h); emit('JUMP', a); patch(j); return endLoop();
        }
        case 'for': {
          const lim = hidden(), stp = hidden(); ex(s.b); store(lim, s.line); s.st ? ex(s.st) : emit('PUSH', 1); store(stp); ex(s.a); if (!top && slot(s.v) < 0) c.locals.push(s.v); store(s.v, s.line); // a counter inside your own command is its own
         
          setCount[s.v] = 9; const a = here();
          loadv(s.v); loadv(lim); loadv(stp); emit('FORTEST', null, s.line); const j = emit('JUMPF', 0);
          loop(s.body); loadv(s.v); loadv(stp); emit('MATH', '+', s.line); store(s.v); emit('JUMP', a); patch(j); return endLoop();
        }
        case 'break': return breaks[breaks.length - 1].push(emit('JUMP', 0));
        case 'return': s.e ? ex(s.e) : emit('PUSH', null); return emit('RETURN');
        case 'def': return;
      }
    }
    return { c, st, emit };
  }

  const defs = body.filter(s => s.k === 'def');
  const main = chunk('(main)', []); body.forEach(main.st); main.emit('HALT');
  for (const d of defs) { const f = chunk(d.name, d.ps); d.body.forEach(f.st); f.emit('PUSH', null); f.emit('RETURN'); chunks[d.name] = f.c; }

  // knobs: plain numbers set once at the top and never changed by the program
  const knobs = body.filter(s => s.k === 'set' && !s.op && s.e.k === 'lit' && typeof s.e.v === 'number' && setCount[s.name] === 1)
    .map(s => ({ name: s.name, value: s.e.v, start: s.span[0], end: s.span[1], line: s.line }));
  return { main: main.c, funcs: chunks, globals, arity, knobs, uses };
}

// ---------- the machine ----------
// lists can hold themselves, so writing one out stops after 400 items and 6 levels
const show = (v, left = { n: 400 }, deep = 0) => v === null || v === undefined ? 'nothing' : typeof v === 'number' ? String(Math.round(v * 1e4) / 1e4)
  : !Array.isArray(v) ? String(v) : deep > 5 || left.n <= 0 ? '[…]'
  : '[' + v.slice(0, 50).map(x => { left.n--; return typeof x === 'string' ? `"${x}"` : show(x, left, deep + 1); }).join(', ') + (v.length > 50 ? ', …' : '') + ']';
// a copy that is safe to keep: small, and never a list inside itself
const plain = (v, left = { n: 5000 }, deep = 0) => Array.isArray(v) ? (deep > 5 ? [] : v.slice(0, Math.max(0, left.n)).map(x => { left.n--; return plain(x, left, deep + 1); })) : typeof v === 'string' ? v.slice(0, 5000) : v === undefined ? null : v;
const kind = v => v === null || v === undefined ? 'nothing' : typeof v === 'number' ? 'a number' : typeof v === 'string' ? `the words "${v.slice(0, 20)}"` : typeof v === 'boolean' ? String(v) : 'a list';
const truthy = v => !(v === false || v === null || v === undefined || v === 0 || v === '');
const D = Math.PI / 180;

class Machine {
  constructor(host = {}) { this.host = host; this.globals = new Map(); this.funcs = {}; this.steps = 0; }
  start(prog) {
    Object.assign(this.funcs, prog.funcs);
    this.stack = []; this.frames = [{ c: prog.main, pc: 0, l: [] }]; this.state = 'run';
  }
  answer(v) { if (this.state === 'ask') { this.stack.push(v); this.state = 'run'; } }
  err(m) { const f = this.frames[this.frames.length - 1]; return new DrexError(m, f ? f.c.lines[Math.max(0, f.pc - 1)] : 0); }
  num(v, w) { if (typeof v !== 'number') throw this.err(`"${w}" needs a number, but got ${kind(v)}`); return v; }
  // runs until the program rests, ends or uses up its turn. Gives back: frame, wait, ask, done, busy, restart
  run(budget = 200000) {
    if (this.state === 'done') return 'done';
    const S = this.stack; let f = this.frames[this.frames.length - 1];
    for (let left = budget; left > 0; left--) {
      this.steps++;
      const op = f.c.ops[f.pc], a = f.c.args[f.pc]; f.pc++;
      switch (op) {
        case 'PUSH': S.push(a); break;
        case 'POP': S.pop(); break;
        case 'DUP2': S.push(S[S.length - 2], S[S.length - 1]); break;
        case 'GETG': { const v = this.globals.get(a); if (v === undefined) throw this.err(`"${a}" has no value yet. Set it higher up`); S.push(v); break; }
        case 'SETG': this.globals.set(a, S.pop()); break;
        case 'GETL': { const v = f.l[a]; if (v === undefined) throw this.err(`"${f.c.locals[a]}" has no value yet`); S.push(v); break; }
        case 'SETL': f.l[a] = S.pop(); break;
        case 'LIST': S.push(a ? S.splice(S.length - a, a) : []); break;
        case 'ITEM': { const i = S.pop(), o = S.pop(); S.push(this.at(o, i)); break; }
        case 'SETITEM': {
          const v = S.pop(), i = S.pop(), o = S.pop();
          if (!Array.isArray(o)) throw this.err(`Only lists have places like [${show(i)}], this is ${kind(o)}`);
          if (typeof i !== 'number' || i < 1 || Math.floor(i) > o.length) throw this.err(`Place ${show(i)} isn't in this list. It has ${o.length} item${o.length === 1 ? '' : 's'}, counting from 1`);
          o[Math.floor(i) - 1] = v; break;
        }
        case 'NEG': S.push(-this.num(S.pop(), '-')); break;
        case 'NOT': S.push(!truthy(S.pop())); break;
        case 'MATH': { const r = S.pop(), l = S.pop(); S.push(this.math(a, l, r)); break; }
        case 'ANDJ': if (!truthy(S[S.length - 1])) f.pc = a; else S.pop(); break;
        case 'ORJ': if (truthy(S[S.length - 1])) f.pc = a; else S.pop(); break;
        case 'JUMP': f.pc = a; break;
        case 'JUMPF': if (!truthy(S.pop())) f.pc = a; break;
        case 'FORTEST': { const st = S.pop(), b = S.pop(), v = S.pop(); if (!this.num(st, 'step')) throw this.err('"step" can\'t be 0'); S.push(st > 0 ? this.num(v, 'for') <= this.num(b, 'for') : v >= b); break; }
        case 'CALL': {
          const c = this.funcs[a[0]]; if (!c) throw this.err(`I can't find the command "${a[0]}"`);
          if (this.frames.length > 400) throw this.err(`"${a[0]}" keeps calling itself and never stops`);
          f = { c, pc: 0, l: S.splice(S.length - a[1], a[1]) }; this.frames.push(f); break;
        }
        case 'RETURN': this.frames.pop(); f = this.frames[this.frames.length - 1]; break;
        case 'SHOW': { const v = S.pop(); if (this.host.show && !(a === 'quiet' && v === null)) this.host.show(v); break; }
        case 'HALT': this.state = 'done'; return 'done';
        case 'WORD': {
          const n = a[1], as = n ? S.splice(S.length - n, n) : [], w = a[0];
          switch (w) {
            case 'frame': S.push(null); return 'frame';
            case 'wait': S.push(null); this.waitFor = Math.max(0, this.num(as[0], 'wait')); return 'wait';
            case 'ask': this.question = show(as[0]); this.state = 'ask'; return 'ask';
            case 'stop': this.state = 'done'; return 'done';
            case 'restart': this.state = 'done'; return 'restart';
            default: { const v = this.word(w, as); S.push(v === undefined ? null : v); }
          }
        }
      }
    }
    return 'busy';
  }
  at(o, i) {
    if (typeof o === 'string' || Array.isArray(o)) {
      if (typeof i !== 'number') throw this.err(`A place in a list is a number, but got ${kind(i)}`);
      const j = Math.floor(i); if (j < 1 || j > o.length) throw this.err(`Place ${show(i)} isn't in this list. It has ${o.length} item${o.length === 1 ? '' : 's'}, counting from 1`);
      return o[j - 1];
    }
    throw this.err(`Only lists have places like [${show(i)}], this is ${kind(o)}`);
  }
  math(op, l, r) {
    if (op === '==') return l === r; if (op === '!=') return l !== r;
    if (op === '+' && (typeof l === 'string' || typeof r === 'string')) { const t = show(l) + show(r); if (t.length > 100000) throw this.err('These words are too long (100,000 letters)'); return t; }
    if (typeof l !== 'number' || typeof r !== 'number') throw this.err(`"${op}" works on numbers, but got ${kind(typeof l !== 'number' ? l : r)}`);
    switch (op) {
      case '+': return l + r; case '-': return l - r; case '*': return l * r; case '^': return l ** r;
      case '/': if (r === 0) throw this.err("I can't divide by 0"); return l / r;
      case '%': if (r === 0) throw this.err("I can't divide by 0"); return ((l % r) + r) % r;
      case '<': return l < r; case '>': return l > r; case '<=': return l <= r; case '>=': return l >= r;
    }
  }
  word(w, a) {
    const N = i => this.num(a[i], w), L = () => { if (!Array.isArray(a[0])) throw this.err(`"${w}" needs a list first, but got ${kind(a[0])}`); return a[0]; };
    switch (w) {
      case 'random': { const x = N(0), y = N(1), lo = Math.min(x, y), hi = Math.max(x, y); return Number.isInteger(x) && Number.isInteger(y) ? lo + Math.floor(Math.random() * (hi - lo + 1)) : lo + Math.random() * (hi - lo); }
      case 'round': return Math.round(N(0)); case 'floor': return Math.floor(N(0)); case 'ceil': return Math.ceil(N(0)); case 'abs': return Math.abs(N(0));
      case 'min': return Math.min(N(0), N(1)); case 'max': return Math.max(N(0), N(1));
      case 'sin': return Math.sin(N(0) * D); case 'cos': return Math.cos(N(0) * D);
      case 'sqrt': if (N(0) < 0) throw this.err("I can't take the square root of a minus number"); return Math.sqrt(a[0]);
      case 'distance': return Math.hypot(N(0) - N(2), N(1) - N(3));
      case 'hit': for (let i = 0; i < 8; i++) N(i); return a[0] < a[4] + a[6] && a[4] < a[0] + a[2] && a[1] < a[5] + a[7] && a[5] < a[1] + a[3];
      case 'number': { const v = typeof a[0] === 'number' ? a[0] : parseFloat(a[0]); return Number.isFinite(v) ? v : 0; }
      case 'len': if (typeof a[0] === 'string') return [...a[0]].length; return L().length;
      case 'add': { const l = L(); if (l.length >= 20000) throw this.err('This list is too long (20,000 items)'); l.push(a[1]); return; }
      case 'remove': { const l = L(), i = Math.floor(N(1)); if (i < 1 || i > l.length) throw this.err(`Place ${show(a[1])} isn't in this list. It has ${l.length} item${l.length === 1 ? '' : 's'}`); l.splice(i - 1, 1); return; }
      case 'box': case 'ball': case 'line': a.forEach((_, i) => N(i)); break;
      case 'text': for (let i = 1; i < a.length; i++) N(i); a[0] = show(a[0]); break;
      case 'beep': case 'buzz': a.forEach((_, i) => N(i)); break;
      case 'color': case 'clear': if (a.length && typeof a[0] !== 'string') throw this.err(`"${w}" needs a colour, like ${w} red`); break;
      case 'say': a = [a.map(x => show(x)).join('')]; break;
    }
    return this.host.word ? this.host.word(w, a) : undefined;
  }
}

// ---------- extras for the editor ----------
const OPEN = /^\s*(if|repeat|while|for|every|to)\b/i;
function tidy(src) {
  let d = 0;
  return src.split('\n').map(l => {
    const t = l.trim(); if (!t) return '';
    if (/^(end|else)\b/i.test(t)) d = Math.max(0, d - 1);
    const out = '  '.repeat(d) + t;
    if (OPEN.test(t) || /^else\b/i.test(t)) d++;
    return out;
  }).join('\n');
}
function bytes(prog) {
  const arg = (op, a) => a === null || a === undefined ? (op === 'PUSH' ? 'nothing' : '') : Array.isArray(a) ? a.join(' ') : typeof a === 'string' && op === 'PUSH' ? `"${a}"` : String(a);
  return [prog.main, ...Object.values(prog.funcs)].map(c => `${c.name}\n` + c.ops.map((o, i) => `${String(i).padStart(4)}  ${o.padEnd(8)} ${arg(o, c.args[i])}`.trimEnd()).join('\n')).join('\n\n');
}

const api = { plain, compile, parse, tokenize, Machine, DrexError, WORDS: W, COLORS, BLOCKS, KEYWORDS, tidy, bytes, show, OPEN };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DrexLang = api;
})(typeof window !== 'undefined' ? window : globalThis);
