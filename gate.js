"use strict";
// =====================================================================
// Sign-in gate: DREX can only be used while signed in.
// A saved session signs you straight in (no screen at all); otherwise a
// full-screen sign-in covers everything until you log in or sign up.
// Passwords are never kept by DREX: the phone's or browser's own password
// manager is asked to save them. Only the last email used is remembered.
// =====================================================================
const Gate = (function () {
  const g = document.createElement("div");
  g.id = "gate"; g.hidden = true; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-label", "Sign in to DREX");
  document.body.appendChild(g);
  // the phone's own keys (Enter opens apps, Backspace goes back) must not act behind the sign-in screen
  addEventListener("keydown", e => { if (g.hidden) return; e.stopImmediatePropagation(); if (e.key === "Enter" && e.target.matches && e.target.matches("#gF input:not([type=checkbox])")) { e.preventDefault(); const b = g.querySelector(".gbtn"); if (b && !b.disabled) g.querySelector("#gF").requestSubmit(); } }, true);
  const LAST = "drex-last-email", TOP = window.top === window, link = window.DREX_LINK || "", back = location.href.split(/[?#]/)[0];
  // a guest has no account: only a name, kept on this phone. Guests get the games and the tools; everything with other people's accounts stays shut
  const GUEST = "drex-guest", guest = v => { try { if (v === undefined) return localStorage.getItem(GUEST) || ""; if (v) { localStorage.setItem(GUEST, v); localStorage.setItem("drex-party-name", v); } else localStorage.removeItem(GUEST); } catch (e) {} return ""; };
  let asked = false;   // a guest opened this screen himself, so he can go back
  let mode = "login", shown = false, other = false, out = false, retry = 0;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const last = v => { try { if (v === undefined) return localStorage.getItem(LAST) || ""; v ? localStorage.setItem(LAST, v) : localStorage.removeItem(LAST); } catch (e) {} return ""; };
  const lock = on => { shown = on; g.hidden = !on; document.documentElement.classList.toggle("gated", on); if (!on) g.innerHTML = ""; };
  // asks the phone or browser to save the password (Chrome, Edge and Samsung Internet; the others notice the form by themselves)
  async function savePass(email, pass) { last(email); try { if (TOP && window.PasswordCredential) await navigator.credentials.store(new PasswordCredential({ id: email, password: pass, name: "DREX" })); } catch (e) {} try { await navigator.storage.persist(); } catch (e) {} }
  const plain = ex => { const s = String(ex && ex.message || ex);
    return /invalid login/i.test(s) ? "Wrong email or password." : /already registered/i.test(s) ? "There's already an account with that email. Log in instead."
      : /not authorized/i.test(s) ? "DREX can't send emails to that address yet. Ask the owner of DREX to help you get back in." : /security purposes|after \d+ seconds/i.test(s) ? "You just asked for one. Wait a minute, then try again."
      : /rate limit/i.test(s) ? "Too many emails were sent. Try again in an hour." : /not confirmed/i.test(s) ? "Confirm your email first. Check your inbox." : /different from the old/i.test(s) ? "That's your old password. Pick a new one."
      : /session.*missing|expired|reauth/i.test(s) ? "That link has run out. Ask for a new one." : /fetch|network|load failed/i.test(s) ? "Can't reach DREX. Check your connection." : s; };

  function draw(note, good) {
    const L = mode === "login", S = mode === "signup", F = mode === "forgot", R = mode === "reset", N = mode === "guest", em = L || F ? last() : "", known = L && em && !other;
    g.innerHTML = `<div class="gcard">
      <img class="glogo" src="icons/icon-192.png" alt="">
      <h1>${N ? "Play as a guest" : L ? "Welcome back" : S ? "Join DREX" : F ? "Reset password" : "New password"}</h1>
      <p class="gsub">${N ? "Pick a name for the games. No email and no password." : known ? `Log in as <b>${esc(em)}</b>` : L ? "Log in once and you'll stay logged in on this device." : S ? "Make a free account to use DREX." : F ? "We'll email you a link to set a new password." : "Pick a new password for your account."}</p>
      <form id="gF" method="post" action="#" novalidate>
        ${N ? `<input id="gNick" name="nickname" placeholder="Your name" aria-label="Your name" maxlength="14" autocomplete="off" value="${esc(nick())}">` : ""}
        ${S ? `<input id="gName" name="name" placeholder="Name" aria-label="Name" maxlength="40" autocomplete="name" required>` : ""}
        ${N ? "" : `<input id="gEmail" name="username" type="email" placeholder="Email" aria-label="Email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required inputmode="email" value="${esc(R ? (Cloud.user && Cloud.user.email) || last() : em)}" ${known || R ? `class="gkeep" tabindex="-1" aria-hidden="true" readonly` : ""}>`}
        ${F || N ? "" : `<div class="gpw"><input id="gPass" name="password" type="password" placeholder="${R ? "New password" : "Password"}${S || R ? " (8+ characters)" : ""}" aria-label="Password" minlength="8" autocomplete="${L ? "current-password" : "new-password"}" required><button type="button" id="gEye" aria-label="Show password" aria-pressed="false">Show</button></div>`}
        ${S ? `<label class="gchk"><input type="checkbox" id="gOk" required> I'll be kind, and I won't post other people's photos without asking them.</label>` : ""}
        <button class="gbtn" type="submit">${N ? "Start playing" : L ? "Log in" : S ? "Sign up" : F ? "Send reset link" : "Save new password"}</button>
        <p class="gerr ${good ? "ok" : ""}" id="gErr" role="status">${note ? esc(note) : ""}</p>
      </form>
      ${N ? `<p class="gsub gnote">You get all the party games and tools. Messages, posts and leaderboards need an account, and you can make one any time.</p>` : ""}
      ${L ? `<button class="glink" data-m="forgot">Forgot password?</button>` : ""}
      ${known ? `<button class="glink" id="gOther">Use another account</button>` : ""}
      ${(L || S) && !link ? `<div class="gor"><span>or</span></div><button class="gbtn gguest" id="gGuest" type="button">${asked ? "Keep playing as a guest" : "Play as a guest"}</button>${asked ? "" : `<p class="gsub gsmall">No email needed</p>`}` : ""}
      <div class="gfoot">${N ? `<button class="glink" data-m="login">Log in instead</button>` : L ? `New here? <button class="glink" data-m="signup">Create an account</button>` : S ? `Have an account? <button class="glink" data-m="login">Log in</button>` : F ? `<button class="glink" data-m="login">Back to log in</button>` : `<button class="glink" id="gSkip">Not now</button>`}</div>
    </div>`;
    g.querySelectorAll(".glink[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    const q = s => g.querySelector(s), eye = q("#gEye"), p = q("#gPass");
    if (eye) eye.onclick = () => { const on = p.type === "password"; p.type = on ? "text" : "password"; eye.textContent = on ? "Hide" : "Show"; eye.setAttribute("aria-label", on ? "Hide password" : "Show password"); eye.setAttribute("aria-pressed", on); };
    if (q("#gOther")) q("#gOther").onclick = () => { other = true; draw(); q("#gEmail").value = ""; q("#gEmail").focus(); };
    if (q("#gGuest")) q("#gGuest").onclick = () => { if (asked) return close(); mode = "guest"; draw(); };
    if (q("#gSkip")) q("#gSkip").onclick = close;
    q("#gF").onsubmit = submit;
    setTimeout(() => { const f = g.querySelector(N ? "#gNick" : S ? "#gName" : known || R ? "#gPass" : "#gEmail"); if (f && innerWidth > 700) f.focus(); }, 50);
  }

  async function submit(e) {
    e.preventDefault();
    if (mode === "guest") return enter(g.querySelector("#gNick").value);
    const err = g.querySelector("#gErr"), btn = g.querySelector(".gbtn"), was = mode;
    const email = g.querySelector("#gEmail").value.trim(), passEl = g.querySelector("#gPass"), pass = passEl ? passEl.value : "", nm = g.querySelector("#gName");
    const say = (t, ok) => { err.classList.toggle("ok", !!ok); err.textContent = t; };
    if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(email)) return say("Type your email address.");
    if (mode !== "forgot" && pass.length < 8) return say("Passwords are at least 8 characters.");
    if (mode === "signup") {
      if (!nm.value.trim()) return say("Type your name.");
      if (!g.querySelector("#gOk").checked) return say("Tick the box to agree.");
    }
    const label = btn.textContent; btn.disabled = true; btn.textContent = { login: "Logging in…", signup: "Signing up…", forgot: "Sending…", reset: "Saving…" }[mode]; say("");
    try {
      const sb = Cloud.sb;
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password: pass }); if (error) throw error;
        savePass(email, pass);
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password: pass, options: { data: { username: userFromEmail(email), name: nm.value.trim() }, emailRedirectTo: back } });
        if (error) throw error;
        savePass(email, pass);
        if (!data.session) { mode = "login"; draw(`Almost there: we sent a link to ${email}. Tap it, then log in here.`, true); return; }
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: back }); if (error) throw error;
        last(email); say("If that email has an account, a link is on its way. Check your spam too. Use the newest link, because older ones stop working.", true);
      } else {
        const { error } = await sb.auth.updateUser({ password: pass }); if (error) throw error;
        await Promise.race([savePass(email, pass), new Promise(r => setTimeout(r, 4000))]); say("Saved. Use it next time you log in.", true); setTimeout(close, 1200);
      }
    } catch (ex) {
      say(plain(ex) + (was === "login" && /invalid login/i.test(ex && ex.message) ? " Tap Forgot password if you can't remember it." : ""));
      if (was === "login" && passEl) { passEl.select(); }
    } finally { if (btn.isConnected) { btn.disabled = false; btn.textContent = label; } }
  }
  const nick = () => { try { return localStorage.getItem("drex-party-name") || ""; } catch (e) { return ""; } };
  function enter(n) { n = String(n).replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 14) || "Guest " + (100 + Math.floor(Math.random() * 900)); guest(n); mode = "login"; asked = false; lock(false); typeof Phone !== "undefined" && Phone.guestIn && Phone.guestIn(n); }
  // a guest wants an account, or tapped something that needs one
  function join(m) { mode = m === "login" ? "login" : "signup"; other = asked = true; clearTimeout(retry); retry = 0; lock(true); draw(); }
  const done = () => location.replace(back);   // a clean start, without the link's code in the address

  const close = () => { if (link) return done(); mode = "login"; asked = false; lock(false); };

  // one tap (or no tap at all) with the password your phone or browser saved
  async function saved() {
    if (!TOP || !window.PasswordCredential || out) return;
    try {
      const c = await navigator.credentials.get({ password: true, mediation: "optional" }); if (!c || !c.password || !shown || mode !== "login") return;
      const e = g.querySelector("#gEmail"), p = g.querySelector("#gPass"); if (!e || p.value) return; e.value = c.id; p.value = c.password; g.querySelector("#gF").requestSubmit();
    } catch (e) {}
  }
  function show(note) { if (shown && !retry) return; clearTimeout(retry); retry = 0; mode = "login"; other = false; lock(true); draw(note); if (!note) saved(); }
  function hide() { if (mode === "reset" && shown) return; clearTimeout(retry); retry = 0; lock(false); }
  function reset() { mode = "reset"; clearTimeout(retry); retry = 0; lock(true); draw(); }

  // still logged in, but the internet is slow or off: keep trying instead of asking for the password again
  const kept = () => { try { return Object.keys(localStorage).some(k => /^sb-.+-auth-token$/.test(k) && localStorage.getItem(k)); } catch (e) { return false; } };
  function waiting() {
    if (retry) return; lock(true);
    g.innerHTML = `<div class="gcard"><img class="glogo" src="icons/icon-192.png" alt=""><h1>Can't reach DREX</h1><p class="gsub">You're still logged in. DREX opens by itself when your internet is back.</p><button class="gbtn" id="gRetry">Try now</button><p class="gerr"></p><button class="glink" id="gLog">Log in again</button></div>`;
    const go = async () => { clearTimeout(retry); try { const { data } = await Cloud.sb.auth.getSession(); if (data.session) { if (retry && !Cloud.user) Cloud.setSession(data.session); return hide(); } if (!kept()) return show(); } catch (e) {} if (retry) retry = setTimeout(go, 5000); };
    retry = setTimeout(go, 4000); g.querySelector("#gRetry").onclick = go; g.querySelector("#gLog").onclick = () => show(" "); addEventListener("online", () => retry && go(), { once: true });
  }
  function offline() {
    lock(true);
    g.innerHTML = `<div class="gcard"><img class="glogo" src="icons/icon-192.png" alt=""><h1>Can't reach DREX</h1><p class="gsub">You need to be online to sign in.</p><button class="gbtn" id="gRetry">Try again</button></div>`;
    g.querySelector("#gRetry").onclick = () => location.reload();
  }

  // wait for the cloud to start, then follow the signed-in state
  let tries = 0, first = true;
  function state(ev, session) {
    if (ev === "SIGNED_OUT") out = true;
    if (first) {   // a link from an email opened DREX
      first = false;
      if (/type=recovery/.test(link) && session) return reset();
      if (/error_code=|error=/.test(link)) { try { history.replaceState(null, "", back); } catch (e) {} if (!session) { show("That link has run out or was already used."); mode = "forgot"; return draw("That link has run out or was already used. Send a new one."); } }
      else if (/access_token=/.test(link) && session) { hide(); return setTimeout(done, 300); }
    }
    if (session) { guest(null); asked = false; out = false; if (session.user && session.user.email) last(session.user.email); if (retry && !Cloud.user) Cloud.setSession(session); hide(); } else if (ev !== "SIGNED_OUT" && kept()) waiting(); else if (guest()) { if (!asked) hide(); } else { show(); if (invited) { invited = false; mode = "guest"; draw(); } }
  }
  // a link that goes straight to the guest screen: .../obsa/?guest
  let invited = new URLSearchParams(location.search).has("guest"); if (invited) try { history.replaceState(history.state, "", location.pathname + location.hash); } catch (e) {}
  (function wait() {
    if (typeof Cloud === "undefined" || !Cloud.sb) { if (++tries > 80) return offline(); return setTimeout(wait, 100); }
    Cloud.sb.auth.onAuthStateChange((ev, session) => setTimeout(() => state(ev, session), 0));   // it also says how things are now, straight away
  })();
  // the older sign-in page inside DREX: guests get this one, with a way back
  if (typeof Cloud !== "undefined") { const old = Cloud.openAuth; Cloud.openAuth = function (m) { return guest() && !Cloud.user ? join(m) : old.call(Cloud, m); }; }
  return { change: reset, join, rename: n => { n = n.replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 14); if (n) guest(n); }, leave: () => { guest(null); show(); } };
})();
