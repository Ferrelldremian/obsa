"use strict";
// =====================================================================
// DREX cloud: real accounts, shared posts, likes, comments, follows,
// messages, reports and admin tools, backed by Supabase.
// The publishable key below is meant to be public; the database's
// row-level security rules decide what each signed-in person can do.
// =====================================================================
const SB_URL = "https://ltoimrphhrglpzjcyaff.supabase.co";
const SB_KEY = "sb_publishable_yrx6csWUkC26wpWOzG9ftw_rC4TnPBx";

const CLOUD = [];   // real posts shown in the feed
const Cloud = {
  sb: null, user: null, me: null, stories: [], reelSig: "", urls: new Map(), lastFeed: 0, chan: null, people: new Map(),

  async init() {
    if (!window.supabase) return;
    this.sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
    const { data } = await this.sb.auth.getSession();
    await this.setSession(data.session);
    this.sb.auth.onAuthStateChange((ev, session) => {
      if (ev === "SIGNED_IN" || ev === "SIGNED_OUT" || ev === "USER_UPDATED") this.setSession(session);
    });
  },

  // The owner's phone remembers that it is the owner's, so Titan, his calls and Admin don't wait for the account to load.
  // This only decides what is shown: the database checks the real account for every admin action.
  isOwner() {
    if (this.me) return !!this.me.is_admin;
    try {
      const was = localStorage.getItem("drex-owner"); if (!was) return false; if (this.user) return this.user.id === was;
      const s = JSON.parse(localStorage.getItem("sb-" + new URL(SB_URL).hostname.split(".")[0] + "-auth-token")); return !!(s && s.user && s.user.id === was);
    } catch (e) { return false; }
  },

  async setSession(session) {
    const uid = session ? session.user.id : null;
    if (uid && this.user && this.user.id === uid && this.me) return;
    this.user = session ? session.user : null;
    this.me = null;
    if (this.chan) { this.sb.removeChannel(this.chan); this.chan = null; }
    if (this.user) {
      let r; for (let i = 0; i < 6; i++) {   // a slow or dropped connection: try again instead of leaving you without a profile
        if (i) await new Promise(q => setTimeout(q, Math.min(8000, 700 * 2 ** i))); if (!this.user || this.user.id !== uid) return;
        r = await this.sb.from("profiles").select("*").eq("id", uid).maybeSingle().then(x => x, e => ({ error: e })); if (!r.error) break;
      }
      if (!this.user || this.user.id !== uid) return;   // signed out or switched account meanwhile
      this.me = r.data || null;
      if (this.me) try { if (this.me.is_admin) localStorage.setItem("drex-owner", uid); else if (localStorage.getItem("drex-owner") === uid) localStorage.removeItem("drex-owner"); } catch (e) {}
      if (this.me) {
        const pic = this.me.avatar_path ? await this.url(this.me.avatar_path) : "";
        state.me = { name: this.me.name || this.me.username, handle: this.me.username, bio: this.me.bio || "", pic };
        state.name = this.me.username; persist();
        if (this.me.banned) toast("This account has been suspended.");
      }
      this.listen();
    }
    this.renderAuthUI(); this.countFollows();
    await this.loadFeed(true);
    renderMe(); buildStories(); refresh(); renderInbox();
    if ((typeof Live !== "undefined")) Live.sync(); if (typeof CC !== "undefined") CC.reset().then(() => typeof Flex !== "undefined" && Flex.scan());
  },

  // real follower numbers for your own profile
  async countFollows() {
    this.follows = [0, 0]; if (!this.user) return; const uid = this.user.id, n = k => this.sb.from("follows").select("*", { count: "exact", head: true }).eq(k, uid).eq("status", "accepted");
    try { const [a, b] = await Promise.all([n("followee"), n("follower")]); if (this.user && this.user.id === uid) { this.follows = [a.count || 0, b.count || 0]; refresh(); } } catch (e) {}
  },

  // ---------- media URLs (private bucket → short-lived signed links) ----------
  async url(path) { return (await this.urlsFor([path]))[path] || ""; },
  async urlsFor(paths) {
    const now = Date.now(), need = [...new Set(paths.filter(p => p && !(this.urls.has(p) && this.urls.get(p).exp > now)))];
    if (need.length) {
      const { data } = await this.sb.storage.from("media").createSignedUrls(need, 3600);
      (data || []).forEach(d => { if (d.signedUrl) this.urls.set(d.path, { u: d.signedUrl, exp: now + 3500e3 }); });
    }
    const out = {}; paths.forEach(p => { if (p && this.urls.has(p)) out[p] = this.urls.get(p).u; }); return out;
  },

  // ---------- auth screen ----------
  renderAuthUI() {
    let card = $("#authCard");
    if (!card) {
      card = document.createElement("div"); card.id = "authCard"; card.className = "authcard";
      $("#profile .phead").before(card);
    }
    card.innerHTML = this.user ? "" : `<b>Join DREX</b><span>Sign up to share posts, follow friends and message each other.</span><div class="ab"><button class="primary" data-a="signup">Sign up</button><button data-a="login">Log in</button></div>`;
    $$("button[data-a]", card).forEach(b => b.addEventListener("click", () => this.openAuth(b.dataset.a)));
    $("#feedJoin") && $("#feedJoin").remove();
    if (!this.user) {
      const j = document.createElement("div"); j.id = "feedJoin"; j.className = "authcard feed";
      j.innerHTML = `<b>See what your friends post</b><span>Create a DREX account to share posts and follow friends.</span><div class="ab"><button class="primary" data-a="signup">Sign up</button><button data-a="login">Log in</button></div>`;
      $$("button[data-a]", j).forEach(b => b.addEventListener("click", () => this.openAuth(b.dataset.a)));
      $("#stories").after(j);
      if (!localStorage.getItem("drex-welcomed")) { localStorage.setItem("drex-welcomed", "1"); setTimeout(() => !this.user && location.hash && !((typeof Phone !== "undefined") && Phone.isOpen()) && this.openAuth("login"), 600); }   // not over the phone start screen
    }
  },
  openAuth(mode = "login") {
    let m = $("#auth");
    if (!m) { m = document.createElement("div"); m.id = "auth"; m.className = "pv"; document.body.appendChild(m); }
    const titles = { login: "Log in", signup: "Sign up", forgot: "Reset password", reset: "New password" };
    m.classList.add("authpage");
    m.innerHTML = `<div class="chathd"><button id="authX" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b class="ttl"></b></div>
      <form class="authf" id="authF">
        <div class="alogo logo">DREX</div>
        ${mode === "forgot" ? `<div class="alock">🔒</div><b class="ahead">Trouble logging in?</b><p class="asub">Enter your email and we'll send you a link to get back into your account.</p>` : ""}
        ${mode === "reset" ? `<b class="ahead">Create a new password</b>` : ""}
        ${mode === "signup" ? `<p class="asub">Sign up to see posts and reels from your friends.</p>` : ""}
        ${mode !== "reset" ? `<input id="aEmail" type="email" placeholder="${mode === "signup" ? "Email" : "Email address"}" autocomplete="email" required>` : ""}
        ${mode === "signup" ? `<input id="aName" placeholder="Full name" maxlength="40" autocomplete="name"><p class="asub" id="aUserP"></p><input id="aUser" type="hidden" title="3–30 lowercase letters, numbers, dots or underscores">` : ""}
        ${mode !== "forgot" ? `<input id="aPass" type="password" placeholder="Password" minlength="8" required autocomplete="${mode === "login" ? "current-password" : "new-password"}">` : ""}
        ${mode === "signup" ? `<label class="chk"><input type="checkbox" id="aOk" required> I'll be kind, and I won't post other people's photos without asking them.</label>` : ""}
        <button class="primary big" type="submit">${{ login: "Log in", signup: "Sign up", forgot: "Send reset link", reset: "Save password" }[mode]}</button>
        <p class="aerr" id="aErr"></p>
        ${mode === "login" ? `<button type="button" class="alink" data-m="forgot">Forgot password?</button>` : ""}
        ${mode === "signup" ? `<p class="aterms">People who use DREX may be able to find you by your username. Your account starts private, so only followers you approve see your posts.</p>` : ""}
        ${mode === "forgot" ? `<button type="button" class="alink" data-m="signup">Create new account</button>` : ""}
        <button type="button" class="anot" id="authNot">Not now</button>
      </form>
      <div class="abottom">${mode === "signup" ? `Have an account? <button type="button" class="alink" data-m="login">Log in</button>` : mode === "login" ? `Don't have an account? <button type="button" class="alink" data-m="signup">Sign up</button>` : `<button type="button" class="alink" data-m="login">Back to log in</button>`}</div>`;
    m.classList.add("open");
    $("#authX").onclick = $("#authNot").onclick = () => m.classList.remove("open");
    $$(".alink[data-m]", m).forEach(b => b.onclick = () => this.openAuth(b.dataset.m));
    // usernames come from the email: name@example.com -> "name" (made unique by the database if taken)
    const u = $("#aUser"), em = $("#aEmail");
    if (u && em) em.addEventListener("input", () => { u.value = userFromEmail(em.value); $("#aUserP").textContent = u.value ? `Your username will be @${u.value}` : ""; });
    $("#authF").onsubmit = async e => {
      e.preventDefault();
      const err = $("#aErr"), btn = $("#authF button[type=submit]"); err.textContent = ""; btn.disabled = true;
      try {
        const email = $("#aEmail") && $("#aEmail").value.trim(), pass = $("#aPass") && $("#aPass").value;
        if (mode === "login") {
          const { error } = await this.sb.auth.signInWithPassword({ email, password: pass }); if (error) throw error;
          m.classList.remove("open"); toast("Logged in");
        } else if (mode === "signup") {
          const username = userFromEmail(email);
          const { data, error } = await this.sb.auth.signUp({ email, password: pass, options: { data: { username, name: $("#aName").value.trim() }, emailRedirectTo: location.href.split("#")[0] } });
          if (error) throw error;
          if (!data.session) { m.innerHTML = `<div class="chathd"><button onclick="this.closest('.pv').classList.remove('open')" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b class="ttl">Check your email</b></div><p class="none"><b>Almost there</b>We sent a confirmation link to ${esc(email)}. Tap it, then come back and log in.</p>`; return; }
          m.classList.remove("open"); toast("Welcome to DREX!");
        } else if (mode === "forgot") {
          const { error } = await this.sb.auth.resetPasswordForEmail(email, { redirectTo: location.href.split("#")[0] }); if (error) throw error;
          err.style.color = "#22c55e"; err.textContent = "If that email has an account, a reset link is on its way.";
        } else if (mode === "reset") {
          const { error } = await this.sb.auth.updateUser({ password: pass }); if (error) throw error;
          m.classList.remove("open"); toast("Password updated");
        }
      } catch (ex) { err.style.color = ""; err.textContent = friendly(ex); }
      finally { btn.disabled = false; }
    };
    function friendly(ex) {
      const s = String(ex && ex.message || ex);
      if (/invalid login/i.test(s)) return "Wrong email or password.";
      if (/already registered/i.test(s)) return "There's already an account with that email.";
      if (/rate limit/i.test(s)) return "Too many tries. Wait a few minutes and try again.";
      if (/not confirmed/i.test(s)) return "Confirm your email first. Check your inbox.";
      if (/fetch/i.test(s)) return "Can't reach the server. Check your connection.";
      return s;
    }
  },
  async logout() { try { await navigator.credentials.preventSilentAccess(); } catch (e) {} await this.sb.auth.signOut(); CLOUD.length = 0; indexPosts(); state.me = Object.assign({}, state.me, { pic: "" }); buildFeed(); toast("Logged out"); },

  // ---------- feed ----------
  async loadFeed(force) {
    if (!this.sb || (!force && Date.now() - this.lastFeed < 30000)) return;
    this.lastFeed = Date.now();
    CLOUD.length = 0;
    if (this.user) {
      const { data, error } = await this.sb.from("posts")
        .select("*, author:profiles!posts_user_id_fkey(id, username, name, avatar_path, is_admin), likes(count), comments(count)")
        .order("created_at", { ascending: false }).limit(40);
      if (!error && data) {
        const ids = data.map(p => p.id);
        const mine = ids.length ? (await this.sb.from("likes").select("post_id").eq("user_id", this.user.id).in("post_id", ids)).data || [] : [];
        const liked = new Set(mine.map(x => x.post_id));
        const urls = await this.urlsFor([...data.map(p => p.media_path), ...data.map(p => p.author && p.author.avatar_path)]);
        const muted = this.muted();
        data.filter(p => !muted.has(p.user_id)).forEach(p => CLOUD.push(this.toPost(p, urls, liked)));
      }
    }
    indexPosts();
    if ($("#feed")) buildFeed();
    if (reelList().map(r => r.id).join() !== this.reelSig) { buildReels(); $$(".reel").forEach(el => reelIO.observe(el)); refresh(); }
    await this.loadStories(); buildStories();
  },

  // ---------- stories (24 hours) ----------
  async loadStories() {
    this.stories = [];
    if (!this.user) return;
    const { data, error } = await this.sb.from("stories").select("id, user_id, media_path, media_type, created_at, author:profiles!stories_user_id_fkey(id, username, name, avatar_path)")
      .gt("expires_at", new Date().toISOString()).order("created_at").limit(200);
    if (error || !data) return;
    const urls = await this.urlsFor([...data.map(s => s.media_path), ...data.map(s => s.author && s.author.avatar_path)]);
    const ids = data.map(s => s.id);
    const seen = new Set(ids.length ? ((await this.sb.from("story_views").select("story_id").eq("viewer", this.user.id).in("story_id", ids)).data || []).map(v => v.story_id) : []);
    const muted = this.muted(), groups = new Map();
    data.forEach(s => {
      if (muted.has(s.user_id) || !urls[s.media_path]) return;
      const a = s.author || {};
      if (!groups.has(s.user_id)) groups.set(s.user_id, { user: { id: s.user_id, username: a.username || "user", name: a.name || "", pic: urls[a.avatar_path] || "" }, items: [] });
      groups.get(s.user_id).items.push({ id: s.id, src: urls[s.media_path], video: s.media_type === "video", t: new Date(s.created_at).getTime(), seen: seen.has(s.id) || s.user_id === this.user.id });
    });
    const all = [...groups.values()]; all.forEach(g => g.seen = g.items.every(i => i.seen));
    this.stories = [...all.filter(g => g.user.id === this.user.id), ...all.filter(g => g.user.id !== this.user.id).sort((x, y) => x.seen - y.seen)];
  },
  myStory() { return this.user ? this.stories.find(g => g.user.id === this.user.id) : null; },
  pickStory() {
    if (this.me && this.me.banned) return toast("Your account can't post right now.");
    const f = document.createElement("input"); f.type = "file"; f.accept = "image/*,video/*";
    f.onchange = () => f.files[0] && this.addStory(f.files[0]); f.click();
  },
  async addStory(file) {
    if (file.size > 50e6) return toast("That file is too big (max 50 MB).");
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${this.user.id}/story-${Date.now().toString(36)}.${ext}`;
    toast("Adding to your story…");
    const up = await this.sb.storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
    if (up.error) return toast("Upload failed: " + up.error.message);
    const { error } = await this.sb.from("stories").insert({ media_path: path, media_type: file.type.startsWith("video") ? "video" : "image" });
    if (error) { await this.sb.storage.from("media").remove([path]); return toast("Couldn't add your story. Ask the admin to run the 002 database update."); }
    toast("Added to your story ✨"); if (typeof Missions !== "undefined") Missions.track("story"); await this.loadStories(); buildStories();
  },
  openStories(uid) {
    const gi = this.stories.findIndex(g => g.user.id === uid); if (gi < 0) return;
    const g = this.stories[gi], start = Math.max(0, g.items.findIndex(i => !i.seen));
    let ov = $("#csv");
    if (!ov) { ov = document.createElement("div"); ov.id = "csv"; ov.className = "sv csv"; document.body.appendChild(ov); }
    $$(".reel video, .post video").forEach(x => x.pause());
    this.sv = { gi, i: start === -1 ? 0 : start, timer: null };
    ov.classList.add("open"); this.showStory();
  },
  showStory() {
    const ov = $("#csv"), s = this.sv, g = this.stories[s.gi]; if (!g) return this.closeStories();
    const it = g.items[s.i], mine = this.user && g.user.id === this.user.id;
    clearTimeout(s.timer);
    const ago = h => h < 1 ? Math.max(1, Math.round(h * 60)) + "m" : Math.floor(h) + "h";
    ov.innerHTML = `${it.video ? `<video src="${it.src}" playsinline autoplay ${state.muted ? "muted" : ""}></video>` : `<img src="${it.src}" alt="">`}
      <div class="cbars">${g.items.map((x, k) => `<span><i style="width:${k < s.i ? 100 : 0}%"></i></span>`).join("")}</div>
      <div class="svh">${userAv(Object.assign({}, g.user, { id: "" }))}<b class="svlink" id="csvName">${esc(g.user.username)}</b><span class="svt">${ago((Date.now() - it.t) / 3600e3)}</span><button class="x" id="csvX" aria-label="Close">&times;</button></div>
      <button class="ctap l" aria-label="Previous"></button><button class="ctap r" aria-label="Next"></button>
      ${mine ? `<div class="cmine"><button id="csvSeen">👁 Seen by …</button><button id="csvDel">Delete</button></div>`
        : `<div class="svrx" id="csvRx">${["🔥", "😂", "😮", "😍", "👏", "🏁"].map(e => `<button data-e="${e}">${e}</button>`).join("")}</div><form class="svreply" id="csvReply"><input id="csvIn" placeholder="Reply to ${esc(g.user.username)}…" maxlength="300" autocomplete="off"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg></button></form>`}`;
    const bar = $(`.cbars span:nth-child(${s.i + 1}) i`, ov);
    const run = ms => { bar.style.transition = "none"; bar.style.width = "0"; requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = `width ${ms}ms linear`; bar.style.width = "100%"; })); s.timer = setTimeout(() => this.stepStory(1), ms); };
    const v = $("video", ov);
    if (v) { v.onloadedmetadata = () => run(Math.min(60, v.duration || 15) * 1000); v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); } else run(5000);
    const pause = () => { clearTimeout(s.timer); bar.style.transition = "none"; bar.style.width = getComputedStyle(bar).width; if (v) v.pause(); };
    $("#csvX").onclick = () => this.closeStories();
    $(".ctap.l", ov).onclick = () => this.stepStory(-1); $(".ctap.r", ov).onclick = () => this.stepStory(1);
    $("#csvName").onclick = () => { this.closeStories(); this.openProfile(g.user.id); };
    if (!it.seen && !mine) { it.seen = true; this.sb.from("story_views").insert({ story_id: it.id }).then(() => {}); g.seen = g.items.every(x => x.seen); }
    if (mine) {
      this.sb.from("story_views").select("viewer, created_at, who:profiles!story_views_viewer_fkey(id, username, name, avatar_path)").eq("story_id", it.id).then(({ data }) => {
        const list = data || [], b = $("#csvSeen"); if (!b) return;
        b.textContent = `👁 Seen by ${list.length}`;
        b.onclick = () => { pause(); openMenu(list.length ? list.map(w => ["@" + ((w.who && w.who.username) || "user"), "", () => { this.closeStories(); this.openProfile(w.viewer); }]) : [["No views yet", "", () => {}]]); };
      });
      $("#csvDel").onclick = async () => {
        pause(); if (!confirm("Delete this story?")) return this.showStory();
        await this.sb.from("stories").delete().eq("id", it.id); g.items.splice(s.i, 1); toast("Story deleted");
        if (!g.items.length) { this.stories.splice(s.gi, 1); this.closeStories(); } else { s.i = Math.min(s.i, g.items.length - 1); this.showStory(); }
      };
    } else {
      $("#csvIn").onfocus = pause;
      $$("#csvRx button", ov).forEach(b => b.onclick = async () => {
        b.classList.add("pop"); const { error } = await this.sb.from("messages").insert({ recipient: g.user.id, body: `Reacted ${b.dataset.e} to your story` });
        toast(error ? "You can only message people who follow you back." : `Sent ${b.dataset.e}`);
        if (!error) try { this.sb.functions.invoke("push", { body: { to: g.user.id, kind: "msg", text: `Reacted ${b.dataset.e} to your story` } }).catch(() => {}); } catch (e) {}
      });
      $("#csvReply").onsubmit = async e => {
        e.preventDefault(); const t = $("#csvIn").value.trim(); if (!t) return;
        const { error } = await this.sb.from("messages").insert({ recipient: g.user.id, body: ("Replied to your story: " + t).slice(0, 1000) });
        toast(error ? "You can only message people who follow you back." : "Message sent"); if (!error) this.stepStory(1);
      };
    }
  },
  stepStory(d) {
    const s = this.sv; if (!s) return; s.i += d;
    let g = this.stories[s.gi];
    if (s.i < 0) { if (s.gi > 0) { s.gi--; g = this.stories[s.gi]; s.i = g.items.length - 1; } else s.i = 0; }
    else if (s.i >= g.items.length) { s.gi++; s.i = 0; if (s.gi >= this.stories.length || (this.user && this.stories[s.gi].user.id === this.user.id)) return this.closeStories(); }
    this.showStory();
  },
  closeStories() {
    const ov = $("#csv"); if (this.sv) clearTimeout(this.sv.timer); this.sv = null;
    if (ov) { ov.classList.remove("open"); ov.innerHTML = ""; }
    buildStories(); resume();
  },
  toPost(p, urls, liked) {
    const a = p.author || {};
    const user = { id: p.user_id, username: a.username || "user", name: a.name || "", pic: urls[a.avatar_path] || "", admin: !!a.is_admin };
    this.people.set(user.id, user);
    return { id: "c-" + p.id, uuid: p.id, kind: "cloud", user, t: new Date(p.created_at).getTime(), video: p.media_type === "video",
      src: urls[p.media_path] || "", poster: p.media_type === "video" ? "" : urls[p.media_path] || "", desc: p.caption, title: p.caption || "Post",
      hidden: p.hidden, home: p.home, path: p.media_path, botLikes: [], botComments: [], likeN: (p.likes[0] || {}).count || 0, cmtN: (p.comments[0] || {}).count || 0,
      iLike: liked.has(p.id), comments: null, mine: this.user && p.user_id === this.user.id };
  },
  async like(p, on) {
    if (!this.user) return this.openAuth("login");
    p.iLike = on; p.likeN += on ? 1 : -1; refresh();
    const q = on ? this.sb.from("likes").insert({ post_id: p.uuid }) : this.sb.from("likes").delete().eq("post_id", p.uuid).eq("user_id", this.user.id);
    const { error } = await q;
    if (error && !/duplicate/i.test(error.message)) { p.iLike = !on; p.likeN += on ? -1 : 1; refresh(); toast("Couldn't save your like."); }
  },
  async loadComments(p) {
    const { data } = await this.sb.from("comments").select("id, body, created_at, user_id, author:profiles!comments_user_id_fkey(id, username, name, avatar_path)").eq("post_id", p.uuid).order("created_at").limit(200);
    const urls = await this.urlsFor((data || []).map(c => c.author && c.author.avatar_path));
    p.comments = (data || []).map(c => ({ id: c.id, text: c.body, t: new Date(c.created_at).getTime(), cloud: true,
      user: { id: c.user_id, username: c.author ? c.author.username : "user", pic: c.author ? urls[c.author.avatar_path] || "" : "" },
      canDelete: this.user && (c.user_id === this.user.id || p.mine || (this.me && this.me.is_admin)) }));
    p.cmtN = p.comments.length;
    if (sheetOpen() && openId === p.id) renderComments();
    refresh();
  },
  async comment(p, text) {
    if (!this.user) return this.openAuth("login");
    const { error } = await this.sb.from("comments").insert({ post_id: p.uuid, body: text.slice(0, 500) });
    if (error) return toast("Couldn't post your comment.");
    await this.loadComments(p); $("#clist").scrollTop = 1e9;
  },
  async deleteComment(p, id) { await this.sb.from("comments").delete().eq("id", id); await this.loadComments(p); },

  async createPost(file, caption, home = true) {
    if (this.me && this.me.banned) return toast("Your account can't post right now.");
    const ext = (file.name.split(".").pop() || (file.type.startsWith("video") ? "mp4" : "jpg")).toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${this.user.id}/${Date.now().toString(36)}.${ext}`;
    toast("Uploading…");
    const up = await this.sb.storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
    if (up.error) return toast(/size/i.test(up.error.message) ? "That file is too big (max 50 MB)." : "Upload failed: " + up.error.message);
    const row = { media_path: path, media_type: file.type.startsWith("video") ? "video" : "image", caption, home };
    let { error } = await this.sb.from("posts").insert(row);
    if (error && /home/.test(error.message)) { delete row.home; ({ error } = await this.sb.from("posts").insert(row)); }   // before the 014 update
    if (error) { await this.sb.storage.from("media").remove([path]); return toast("Couldn't create the post."); }
    toast(home ? "Posted to Home" : "Posted to your profile"); if (typeof Missions !== "undefined") Missions.track("post");
    await this.loadFeed(true); show("home"); $("#home").scrollTop = 0;
  },
  async deletePost(p) {
    if (!confirm("Delete this post for everyone?")) return;
    await this.sb.from("posts").delete().eq("id", p.uuid);
    await this.sb.storage.from("media").remove([p.path]);
    closePostView(); await this.loadFeed(true); toast("Post deleted");
  },
  async report(kind, target) {
    if (!this.user) return this.openAuth("login");
    const reason = prompt(kind === "post" ? "Why are you reporting this post?" : "Why are you reporting this account?");
    if (!reason || !reason.trim()) return;
    const row = { reason: reason.trim().slice(0, 300) }; row[kind === "post" ? "post_id" : "user_id"] = target;
    const { error } = await this.sb.from("reports").insert(row);
    toast(error ? "Couldn't send the report." : "Thanks. The admin will review it.");
  },
  postMenuItems(p) {
    const items = [];
    if (p.mine) items.push(["Delete", "red", () => this.deletePost(p)]);
    else items.push(["Report", "red", () => this.report("post", p.uuid)],
      ["Mute @" + p.user.username, "", () => this.mute(p.user.id, true)],
      ["Block @" + p.user.username, "red", () => this.block(p.user.id)]);
    if (this.me && this.me.is_admin && !p.mine) {
      items.push([p.hidden ? "Admin: unhide post" : "Admin: hide post", "red", async () => { await this.sb.from("posts").update({ hidden: !p.hidden }).eq("id", p.uuid); this.loadFeed(true); }]);
      items.push(["Admin: ban @" + p.user.username, "red", () => this.ban(p.user.id, true)]);
    }
    items.push(["About this account", "", () => this.openProfile(p.user.id)]);
    return items;
  },
  muted() { try { return new Set(JSON.parse(localStorage.getItem("drex-muted") || "[]")); } catch (e) { return new Set(); } },
  mute(uid, on) {
    const m = this.muted(); on ? m.add(uid) : m.delete(uid);
    localStorage.setItem("drex-muted", JSON.stringify([...m])); toast(on ? "Muted. You won't see their posts in your feed." : "Unmuted"); this.loadFeed(true);
  },
  async block(uid) {
    if (!this.user) return this.openAuth("login");
    if (!confirm("Block this account? They won't be able to see your posts, follow you or message you, and you'll unfollow each other.")) return;
    const { error } = await this.sb.from("blocks").insert({ blocked: uid });
    toast(error ? "Couldn't block. Ask the admin to run the 002 database update." : "Blocked"); this.loadFeed(true);
  },
  async unblock(uid) {
    const { error } = await this.sb.from("blocks").delete().eq("blocker", this.user.id).eq("blocked", uid);
    toast(error ? "Couldn't unblock." : "Unblocked"); this.loadFeed(true);
  },
  async ban(uid, on) {
    if (!confirm(on ? "Ban this account? They won't be able to post, comment or message." : "Unban this account?")) return;
    const { error } = await this.sb.rpc("admin_set_ban", { target: uid, ban: on });
    toast(error ? "Couldn't change the ban." : on ? "Account banned" : "Account unbanned"); this.loadFeed(true);
  },

  // ---------- profiles & follows ----------
  async followState(uid) {
    if (!this.user) return { out: null, inn: null };
    const { data } = await this.sb.from("follows").select("follower, followee, status").or(`and(follower.eq.${this.user.id},followee.eq.${uid}),and(follower.eq.${uid},followee.eq.${this.user.id})`);
    const out = (data || []).find(f => f.follower === this.user.id), inn = (data || []).find(f => f.followee === this.user.id);
    return { out: out ? out.status : null, inn: inn ? inn.status : null };
  },
  async openProfile(uid) {
    if (!this.user) return this.openAuth("login");
    if (uid === this.user.id) return show("profile");
    const { data: prof } = await this.sb.from("profiles").select("*").eq("id", uid).maybeSingle();
    if (!prof) return toast("This account isn't available.");
    const pic = prof.avatar_path ? await this.url(prof.avatar_path) : "";
    const [fs, { count: followers }, { count: following }] = await Promise.all([this.followState(uid),
      this.sb.from("follows").select("*", { count: "exact", head: true }).eq("followee", uid).eq("status", "accepted"),
      this.sb.from("follows").select("*", { count: "exact", head: true }).eq("follower", uid).eq("status", "accepted")]);
    const { data: posts } = await this.sb.from("posts").select("id, media_path, media_type, caption, created_at, hidden, user_id, author:profiles!posts_user_id_fkey(id, username, name, avatar_path, is_admin), likes(count), comments(count)")
      .eq("user_id", uid).order("created_at", { ascending: false }).limit(60);
    const canSee = !prof.is_private || fs.out === "accepted" || (this.me && this.me.is_admin);
    if (prof.is_admin) dxUser = { id: uid, username: prof.username, name: prof.name || "", pic };
    let v = $("#uprof");
    if (!v) { v = document.createElement("section"); v.id = "uprof"; v.className = "view"; $("#botprof").after(v); }
    const btn = fs.out === "accepted" ? ["Following", ""] : fs.out === "pending" ? ["Requested", ""] : [fs.inn === "accepted" ? "Follow back" : "Follow", "primary"];
    v.innerHTML = `<div class="chathd plain"><button class="backbtn" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button>${prof.is_private ? '<svg class="lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' : ""}<b class="ttl">${esc(prof.username)}</b>${prof.is_admin ? VERIFIED : ""}<button class="right" id="upDots" aria-label="More">⋯</button></div>
      <div class="phead"><div class="ptop"><div class="pav">${userAv({ pic, username: prof.username, name: prof.name })}</div><div class="pright"><b class="pname">${esc(prof.name || prof.username)}</b>
      <div class="stats"><div><b>${(posts || []).length + (prof.is_admin ? REELS.length + PHOTOS.length + YT.length : 0)}</b>posts</div><div><b>${followers || 0}</b>followers</div><div><b>${following || 0}</b>following</div></div></div></div>
      <div class="bio">${esc(prof.bio || "").replace(/\n/g, "<br>")}${prof.is_admin ? dxLinks() : ""}</div>
      <div class="pbtns"><button class="${btn[1]}" id="upFollow">${btn[0]}</button><button id="upMsg">Message</button></div></div>
      <div class="tabs"><button class="on" aria-label="Posts"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg></button></div>
      ${canSee ? `<div class="grid" id="upGrid"></div>` : `<div class="private"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><b>This account is private</b><span>Follow this account to see their photos and videos.</span></div>`}`;
    $(".backbtn", v).onclick = goBack;
    $("#upDots").onclick = () => openMenu([["Report", "red", () => this.report("user", uid)], ...(this.me && this.me.is_admin ? [["Admin: " + (prof.banned ? "unban" : "ban") + " account", "red", () => this.ban(uid, !prof.banned)]] : [])]);
    $("#upFollow").onclick = async () => {
      if (fs.out) { if (!confirm(fs.out === "pending" ? "Cancel your follow request?" : "Unfollow @" + prof.username + "?")) return;
        await this.sb.from("follows").delete().eq("follower", this.user.id).eq("followee", uid); }
      else { const { error } = await this.sb.from("follows").insert({ followee: uid }); if (error) return toast("Couldn't follow."); }
      this.openProfile(uid); this.lastFeed = 0; this.loadFeed();
    };
    $("#upMsg").onclick = async () => {
      const s = await this.followState(uid);
      if (s.out !== "accepted" || s.inn !== "accepted") return toast("You can message each other once you both follow each other.");
      this.openChat(uid);
    };
    if (canSee && posts) {
      const urls = await this.urlsFor([...posts.map(p => p.media_path), ...posts.map(p => p.author && p.author.avatar_path)]);
      const objs = posts.map(p => this.toPost(p, urls, new Set()));
      objs.forEach(o => { if (!POSTS.has(o.id)) POSTS.set(o.id, o); });
      // the owner's profile also holds the DREX videos that used to be on the home feed
      const extra = prof.is_admin ? [...REELS, ...PHOTOS, ...YT] : [];
      $("#upGrid").innerHTML = objs.map(o => `<button class="tile" data-id="${o.id}">${o.video ? `<video src="${o.src}#t=0.5" muted preload="metadata"></video><span class="kind">${I.reel}</span>` : `<img src="${o.src}" alt="" loading="lazy">`}</button>`).join("")
        + extra.map(r => `<button class="tile" data-id="${r.id}"><img src="${thumbOf(r)}" alt="" loading="lazy">${r.kind === "reel" ? `<span class="kind">${I.reel}</span>` : ""}</button>`).join("")
        || `<p class="none" style="grid-column:1/-1"><b>No posts yet</b></p>`;
      $$("#upGrid .tile").forEach(t => t.onclick = () => objs.some(o => o.id === t.dataset.id) ? this.openPostList(objs, t.dataset.id) : openPostAnywhere(POSTS.get(t.dataset.id)));
    }
    show("uprof");
  },
  openPostList(list, id) {
    const body = $("#pvBody"); body.innerHTML = "";
    list.forEach(x => body.appendChild(makePost(x)));
    refresh(); $("#pv").classList.add("open");
    const el = body.querySelector(`[data-id="${CSS.escape(id)}"]`); $("#pv").scrollTop = el ? el.offsetTop - 50 : 0;
  },
  async searchUsers(q) {
    if (!this.user || !q) return [];
    const { data } = await this.sb.from("profiles").select("id, username, name, avatar_path, is_private").or(`username.ilike.%${q.replace(/[%,()]/g, "")}%,name.ilike.%${q.replace(/[%,()]/g, "")}%`).limit(15);
    const urls = await this.urlsFor((data || []).map(p => p.avatar_path));
    return (data || []).filter(p => p.id !== this.user.id).map(p => ({ ...p, pic: urls[p.avatar_path] || "" }));
  },
  async saveProfile(me, isPrivate, picFile) {
    if (!this.user) return;
    const patch = { name: me.name, bio: me.bio, is_private: isPrivate };   // the username can't be changed
    if (picFile) {
      const path = `${this.user.id}/avatar-${Date.now().toString(36)}.jpg`;
      const blob = await (await fetch(picFile)).blob();
      const up = await this.sb.storage.from("media").upload(path, blob, { contentType: "image/jpeg" });
      if (!up.error) { patch.avatar_path = path; if (this.me && this.me.avatar_path) this.sb.storage.from("media").remove([this.me.avatar_path]); }
    }
    const { data, error } = await this.sb.from("profiles").update(patch).eq("id", this.user.id).select().maybeSingle();
    if (error) { toast(/duplicate|unique/i.test(error.message) ? "That username is taken." : /check/i.test(error.message) ? "Usernames are 3–30 lowercase letters, numbers, dots or underscores." : "Couldn't save your profile."); return false; }
    this.me = data; return true;
  },

  // ---------- notifications ----------
  async activityHTML() {
    if (!this.user) return "";
    const uid = this.user.id;
    const [{ data: reqs }, { data: fols }, { data: myPosts }] = await Promise.all([
      this.sb.from("follows").select("follower, created_at, who:profiles!follows_follower_fkey(id, username, name, avatar_path)").eq("followee", uid).eq("status", "pending").order("created_at", { ascending: false }),
      this.sb.from("follows").select("follower, created_at, who:profiles!follows_follower_fkey(id, username, name, avatar_path)").eq("followee", uid).eq("status", "accepted").order("created_at", { ascending: false }).limit(20),
      this.sb.from("posts").select("id").eq("user_id", uid).limit(60)]);
    const ids = (myPosts || []).map(p => p.id);
    const [{ data: lk }, { data: cm }] = ids.length ? await Promise.all([
      this.sb.from("likes").select("post_id, created_at, who:profiles!likes_user_id_fkey(id, username, avatar_path)").in("post_id", ids).neq("user_id", uid).order("created_at", { ascending: false }).limit(30),
      this.sb.from("comments").select("post_id, body, created_at, who:profiles!comments_user_id_fkey(id, username, avatar_path)").in("post_id", ids).neq("user_id", uid).order("created_at", { ascending: false }).limit(30)]) : [{ data: [] }, { data: [] }];
    const all = [...(reqs || []), ...(fols || []), ...(lk || []), ...(cm || [])];
    const urls = await this.urlsFor(all.map(x => x.who && x.who.avatar_path));
    const av = w => userAv({ pic: urls[w.avatar_path] || "", username: w.username, id: w.id });
    let h = "";
    if (reqs && reqs.length) h += `<div class="agh">Follow requests</div>` + reqs.map(r => `<div class="arow req" data-uid="${r.follower}">${av(r.who)}<span class="txt"><b>${esc(r.who.username)}</b> ${esc(r.who.name || "")}<br><span class="t">wants to follow you</span></span><button class="fbk primary" data-acc="${r.follower}">Confirm</button><button class="fbk" data-del="${r.follower}">Delete</button></div>`).join("");
    const ev = [...(fols || []).map(x => ({ ...x, k: "f" })), ...(lk || []).map(x => ({ ...x, k: "l" })), ...(cm || []).map(x => ({ ...x, k: "c" }))]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 30);
    if (ev.length) h += `<div class="agh">From people you know</div>` + ev.map(x => `<button class="arow" data-uid="${x.who.id}" data-pid="${x.post_id ? "c-" + x.post_id : ""}">${av(x.who)}<span class="txt"><b>${esc(x.who.username)}</b> ${x.k === "f" ? "started following you." : x.k === "l" ? "liked your post." : "commented: " + esc(x.body)} <span class="t">${ago(new Date(x.created_at).getTime())}</span></span></button>`).join("");
    // gifts, Werewolf invites and story replies people sent you
    const GIFT = { rose: "🌹 Rose", energy: "🥤 Energy Drink", nitro: "🔥 Nitro Boost", trophy: "🏆 Clean Run Trophy", plush: "🐺 Wolf Plush", keys: "🔑 Supra Keychain", diamond: "💎 Diamond" };
    let extra = [];
    try {
      const { data } = await this.sb.from("messages").select("id, sender, body, created_at").eq("recipient", uid).neq("sender", uid)
        .or("body.ilike.%[gift:%,body.ilike.%werewolf.html?room=%,body.ilike.Replied to your story%,body.ilike.Reacted % to your story").order("created_at", { ascending: false }).limit(20);
      const ids = [...new Set((data || []).map(m => m.sender))];
      const { data: ps } = ids.length ? await this.sb.from("profiles").select("id, username, avatar_path").in("id", ids) : { data: [] };
      const pm = new Map((ps || []).map(x => [x.id, x])); const u2 = await this.urlsFor((ps || []).map(x => x.avatar_path));
      extra = (data || []).filter(m => pm.has(m.sender) && /\[gift:|werewolf\.html\?room=|^Replied to your story|^Reacted \S+ to your story/.test(m.body)).map(m => { const w = pm.get(m.sender), g = (m.body.match(/\[gift:([a-z-]+)\]/) || [])[1], room = (m.body.match(/werewolf\.html\?room=([A-Z0-9]{5})/) || [])[1];
        const txt = g ? `sent you a ${GIFT[g] || "gift"} 🎁` : room ? `invited you to a Werewolf game 🐺`   : /^Reacted /.test(m.body) ? `reacted ${esc(m.body.split(" ")[1])} to your story` : `replied to your story: ${esc(m.body.replace(/^Replied to your story:\s*/, "").slice(0, 60))}`;
        return `<button class="arow" data-dm="${w.id}">${userAv({ pic: u2[w.avatar_path] || "", username: w.username, id: w.id })}<span class="txt"><b>${esc(w.username)}</b> ${txt}<span class="t"> ${ago(new Date(m.created_at).getTime())}</span></span>${room ? `<span class="fbk primary" data-room="${room}">Join</span>` : ""}</button>`; });
    } catch (e) {}
    const mis = 0;   // missions have their own app now
    const top = (mis ? `<button class="arow mis" data-mis="1"><span class="avatar" style="background:#f97316;color:#fff">🎯</span><span class="txt"><b>${mis} mission${mis > 1 ? "s" : ""} ready to claim</b><br><span class="t">Tap to collect your CC</span></span></button>` : "")
      + (extra.length ? `<div class="agh">Gifts, invites and replies</div>` + extra.join("") : "");
    h = top + h;
    return h;
  },
  wireActivity(box) {
    $$("[data-dm]", box).forEach(r => r.addEventListener("click", e => { const room = e.target.closest("[data-room]");
      if (typeof Phone === "undefined") return; e.stopPropagation();
      if (room) { Phone.openApp("wolf", "werewolf.html?room=" + room.dataset.room); return; }
      Phone.openDM(r.dataset.dm); }));
    $$("[data-mis]", box).forEach(r => r.addEventListener("click", () => { if (typeof Phone !== "undefined" && Phone.openApp) Phone.openApp("goal"); else location.href = "web/shop.html#missions"; }));
    $$("[data-acc]", box).forEach(b => b.onclick = async e => { e.stopPropagation(); await this.sb.from("follows").update({ status: "accepted" }).eq("follower", b.dataset.acc).eq("followee", this.user.id); buildActivity(); toast("Request confirmed"); });
    $$("[data-del]", box).forEach(b => b.onclick = async e => { e.stopPropagation(); await this.sb.from("follows").delete().eq("follower", b.dataset.del).eq("followee", this.user.id); buildActivity(); });
    $$(".arow[data-uid]", box).forEach(r => r.addEventListener("click", e => { if (e.target.closest("button.fbk")) return;
      const p = r.dataset.pid && postById(r.dataset.pid); p ? openPostView(p.id) : this.openProfile(r.dataset.uid); }));
  },

  // ---------- direct messages ----------
  threads: [], chatUser: null, unread: 0,
  async loadThreads() {
    if (!this.user) { this.threads = []; return; }
    const uid = this.user.id;
    const { data } = await this.sb.from("messages").select("*").or(`sender.eq.${uid},recipient.eq.${uid}`).order("created_at", { ascending: false }).limit(300);
    const by = new Map();
    (data || []).forEach(m => { const other = m.sender === uid ? m.recipient : m.sender; if (!by.has(other)) by.set(other, { last: m, unread: 0, iSent: false }); if (m.sender === uid) by.get(other).iSent = true; if (m.recipient === uid && !m.read_at) by.get(other).unread++; });
    const ids = [...by.keys()];
    const { data: profs } = ids.length ? await this.sb.from("profiles").select("id, username, name, avatar_path").in("id", ids) : { data: [] };
    const urls = await this.urlsFor((profs || []).map(p => p.avatar_path));
    this.threads = (profs || []).filter(p => by.has(p.id)).map(p => ({ user: { id: p.id, username: p.username, name: p.name, pic: urls[p.avatar_path] || "" }, ...by.get(p.id) }))
      .sort((a, b) => new Date(b.last.created_at) - new Date(a.last.created_at));
    this.unread = this.threads.filter(t => t.unread).length;
  },
  threadsHTML() {
    return this.threads.map(t => `<button class="trow ${t.unread ? "unread" : ""}" data-uid="${t.user.id}"><span class="tav">${userAv(t.user)}</span>
      <span class="tx"><b>${esc(t.user.name || t.user.username)}</b><div class="last">${t.last.sender === this.user.id ? "You: " : ""}${esc(t.last.body.replace(/\s*\[gift:[a-z-]+\]/, ""))} · ${ago(new Date(t.last.created_at).getTime())}</div></span><i class="udot"></i></button>`).join("");
  },
  async openChat(uid) {
    let u = this.people.get(uid) || (this.threads.find(t => t.user.id === uid) || {}).user;
    if (!u) { const { data } = await this.sb.from("profiles").select("id, username, name, avatar_path").eq("id", uid).maybeSingle(); if (!data) return; u = { id: data.id, username: data.username, name: data.name, pic: data.avatar_path ? await this.url(data.avatar_path) : "" }; }
    this.chatUser = u; chatWith = "u:" + uid;
    $("#chatAv").innerHTML = userAv(u); $("#chatName").textContent = u.name || u.username; $("#chatSub").textContent = u.username;
    $(".who2 .bot").style.display = "none";
    show("chat"); chatWith = "u:" + uid; await this.renderChat();
    await this.sb.from("messages").update({ read_at: new Date().toISOString() }).eq("sender", uid).eq("recipient", this.user.id).is("read_at", null);
    this.loadThreads().then(() => updateDmBadge());
  },
  async renderChat() {
    const u = this.chatUser, me = this.user.id;
    const { data } = await this.sb.from("messages").select("*").or(`and(sender.eq.${me},recipient.eq.${u.id}),and(sender.eq.${u.id},recipient.eq.${me})`).order("created_at").limit(300);
    let html = "", lastT = 0;
    (data || []).forEach(m => { const t = new Date(m.created_at).getTime();
      if (t - lastT > 30 * 60000) html += `<div class="mtime">${new Date(t).toLocaleString([], { weekday:"short", hour:"numeric", minute:"2-digit" })}</div>`; lastT = t;
      const big = /^\p{Extended_Pictographic}{1,3}$/u.test(m.body);
      html += `<div class="msg ${m.sender === me ? "me" : ""} ${big ? "big" : ""}">${esc(m.body.replace(/\s*\[gift:[a-z-]+\]/, ""))}</div>`; });
    const lm = (data || [])[(data || []).length - 1];
    if (lm && lm.sender === me && lm.read_at) html += `<div class="seen">Seen</div>`;
    $("#msgs").innerHTML = html || `<p class="none"><b>Say hi to ${esc(u.username)}</b>Messages are only between you two.</p>`;
    $("#msgs").scrollTop = 1e9;
  },
  async send(text) {
    const { error } = await this.sb.from("messages").insert({ recipient: this.chatUser.id, body: text.slice(0, 1000) });
    if (!error) try { this.sb.functions.invoke("push", { body: { to: this.chatUser.id, kind: "msg", text: text.slice(0, 120) } }).catch(() => {}); } catch (e) {}
    if (error) return toast("Couldn't send. You can only message people who follow you back, unless the latest DREX database update has been run.");
    if (typeof Missions !== "undefined") Missions.track("msg");
    this.renderChat();
  },
  listen() {
    this.chan = this.sb.channel("drex-" + this.user.id)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `recipient=eq.${this.user.id}` }, async ({ new: m }) => {
        const out = typeof Over !== "undefined" && Over.outside();   // he is in another app or game: the overlay there shows it, also when this chat is open here
        if (typeof Phone !== "undefined" && Phone.onMessage(m)) { if (out) { const t = (this.threads || []).find(x => x.user.id === m.sender); Over.message(m, t && t.user.username); } return; }   // shown in the phone's open chat
        if (chatWith === "u:" + m.sender && $("#chat").classList.contains("active")) { this.renderChat(); this.sb.from("messages").update({ read_at: new Date().toISOString() }).eq("id", m.id); }
        else { await this.loadThreads(); updateDmBadge(); const t = this.threads.find(x => x.user.id === m.sender);
          if (!(typeof Over !== "undefined" && Over.message(m, t && t.user.username))) toast(`${t ? userAv(t.user) : ""}<span><b>${esc(t ? t.user.username : "New message")}</b>: ${esc(m.body)}</span>`, () => this.openChat(m.sender)); renderInbox(); }
      })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "follows", filter: `followee=eq.${this.user.id}` }, () => { $("#actDot").classList.add("on"); })
      .subscribe();
    this.loadThreads().then(() => { updateDmBadge(); renderInbox(); });
  },

  // ---------- admin ----------
  async openReports() {
    const { data } = await this.sb.from("reports").select("*, post:posts(id, media_path, user_id), who:profiles!reports_user_id_fkey(id, username)").eq("resolved", false).order("created_at", { ascending: false });
    const items = (data || []).map(r => [`${r.post ? "Post" : "Account @" + (r.who ? r.who.username : "?")}: ${r.reason}`, "", () => openMenu([
      ...(r.post ? [["Open post", "", () => { const p = postById("c-" + r.post.id); p ? openPostView(p.id) : toast("Post not in your feed"); }], ["Hide post", "red", async () => { await this.sb.from("posts").update({ hidden: true }).eq("id", r.post.id); this.loadFeed(true); }]] : []),
      ["Ban " + (r.post ? "author" : "account"), "red", () => this.ban(r.post ? r.post.user_id : r.user_id, true)],
      ["Mark resolved", "", async () => { await this.sb.from("reports").update({ resolved: true }).eq("id", r.id); toast("Resolved"); }]])]);
    openMenu(items.length ? items : [["No open reports 🎉", "", () => {}]]);
  },
};
function userFromEmail(email) {
  let u = String(email || "").split("@")[0].split("+")[0].toLowerCase().replace(/[^a-z0-9._]/g, "").replace(/^[._]+|[._]+$/g, "").slice(0, 26);
  if (u && u.length < 3) u = (u + "___").slice(0, 3);
  return u;
}
function userAv(u) {
  const attrs = u.id ? ` data-user="${u.id}"` : "";
  return u.pic ? `<span class="avatar pic"${attrs} style="background-image:url(${u.pic})"></span>` : `<span class="avatar"${attrs}>${esc(initials(u.name || u.username || "?"))}</span>`;
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-user]"); if (!t || t.closest(".trow, #chatAv, .story, #csv")) return;
  e.preventDefault(); e.stopPropagation(); Cloud.openProfile(t.dataset.user);
}, true);
window.Cloud = Cloud;   // lets the games inside the phone see who is signed in
