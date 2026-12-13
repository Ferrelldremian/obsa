"use strict";
// =====================================================================
// Sign-in gate: DREX can only be used while signed in.
// A saved session signs you straight in (no screen at all); otherwise a
// full-screen sign-in covers everything until you log in or sign up.
// =====================================================================
(function () {
  const g = document.createElement("div");
  g.id = "gate"; g.hidden = true; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-label", "Sign in to DREX");
  document.body.appendChild(g);
  let mode = "login", shown = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function draw(note) {
    const L = mode === "login", S = mode === "signup", F = mode === "forgot";
    g.innerHTML = `<div class="gcard">
      <img class="glogo" src="icons/icon-192.png" alt="">
      <h1>${L ? "Welcome back" : S ? "Join DREX" : "Reset password"}</h1>
      <p class="gsub">${L ? "Log in to use DREX." : S ? "Make a free account to use DREX." : "We'll email you a link to set a new password."}</p>
      <form id="gF" novalidate>
        ${S ? `<input id="gName" placeholder="Name" maxlength="40" autocomplete="name" required>` : ""}
        <input id="gEmail" type="email" placeholder="Email" autocomplete="email" required inputmode="email">
        ${F ? "" : `<div class="gpw"><input id="gPass" type="password" placeholder="Password${S ? " (8+ characters)" : ""}" minlength="8" autocomplete="${L ? "current-password" : "new-password"}" required><button type="button" id="gEye" aria-label="Show password">👁</button></div>`}
        ${S ? `<label class="gchk"><input type="checkbox" id="gOk" required> I'll be kind, and I won't post other people's photos without asking them.</label>` : ""}
        <button class="gbtn" type="submit">${L ? "Log in" : S ? "Sign up" : "Send reset link"}</button>
        <p class="gerr" id="gErr">${note ? esc(note) : ""}</p>
      </form>
      ${L ? `<button class="glink" data-m="forgot">Forgot password?</button>` : ""}
      <div class="gfoot">${L ? `New here? <button class="glink" data-m="signup">Create an account</button>` : S ? `Have an account? <button class="glink" data-m="login">Log in</button>` : `<button class="glink" data-m="login">Back to log in</button>`}</div>
    </div>`;
    g.querySelectorAll(".glink").forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    const eye = g.querySelector("#gEye");
    if (eye) eye.onclick = () => { const p = g.querySelector("#gPass"); p.type = p.type === "password" ? "text" : "password"; };
    g.querySelector("#gF").onsubmit = submit;
    setTimeout(() => { const f = g.querySelector(S ? "#gName" : "#gEmail"); if (f && innerWidth > 700) f.focus(); }, 50);
  }

  async function submit(e) {
    e.preventDefault();
    const err = g.querySelector("#gErr"), btn = g.querySelector(".gbtn");
    const email = g.querySelector("#gEmail").value.trim(), passEl = g.querySelector("#gPass"), pass = passEl ? passEl.value : "";
    const say = (t, ok) => { err.style.color = ok ? "#4ade80" : ""; err.textContent = t; };
    if (!/^\S+@\S+\.\S+$/.test(email)) return say("Type your email address.");
    if (mode !== "forgot" && pass.length < 8) return say("Passwords are at least 8 characters.");
    if (mode === "signup") {
      if (!g.querySelector("#gName").value.trim()) return say("Type your name.");
      if (!g.querySelector("#gOk").checked) return say("Tick the box to agree.");
    }
    btn.disabled = true; say("");
    try {
      const sb = Cloud.sb, back = location.href.split("#")[0];
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password: pass }); if (error) throw error;
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password: pass, options: { data: { username: userFromEmail(email), name: g.querySelector("#gName").value.trim() }, emailRedirectTo: back } });
        if (error) throw error;
        if (!data.session) { mode = "login"; draw(`Almost there: we sent a link to ${email}. Tap it, then log in here.`); g.querySelector("#gErr").style.color = "#4ade80"; return; }
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: back }); if (error) throw error;
        say("If that email has an account, a reset link is on its way.", true);
      }
    } catch (ex) {
      const s = String(ex && ex.message || ex);
      say(/invalid login/i.test(s) ? "Wrong email or password." : /already registered/i.test(s) ? "There's already an account with that email. Log in instead."
        : /rate limit/i.test(s) ? "Too many tries. Wait a few minutes." : /not confirmed/i.test(s) ? "Confirm your email first. Check your inbox."
        : /fetch|network/i.test(s) ? "Can't reach DREX. Check your connection." : s);
    } finally { if (btn.isConnected) btn.disabled = false; }
  }

  function show() { if (shown) return; shown = true; mode = "login"; draw(); g.hidden = false; document.documentElement.classList.add("gated"); }
  function hide() { shown = false; g.hidden = true; g.innerHTML = ""; document.documentElement.classList.remove("gated"); }
  function offline() {
    shown = true; g.hidden = false; document.documentElement.classList.add("gated");
    g.innerHTML = `<div class="gcard"><img class="glogo" src="icons/icon-192.png" alt=""><h1>Can't reach DREX</h1><p class="gsub">You need to be online to sign in.</p><button class="gbtn" id="gRetry">Try again</button></div>`;
    g.querySelector("#gRetry").onclick = () => location.reload();
  }

  // wait for the cloud to start, then follow the signed-in state
  let tries = 0;
  (function wait() {
    if (typeof Cloud === "undefined" || !Cloud.sb) { if (++tries > 80) return offline(); return setTimeout(wait, 100); }
    Cloud.sb.auth.getSession().then(({ data }) => { if (!data.session) show(); }).catch(offline);
    Cloud.sb.auth.onAuthStateChange((ev, session) => { if (session) hide(); else show(); });
  })();
})();
