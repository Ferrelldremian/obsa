// Tells the game overlay that a control center agent has news, by changing says.json on the branch claude-says.
//   node tools/overlay/say.cjs say <Agent> <asks|done|failed> <task id>
//   node tools/overlay/say.cjs clear <task id>        takes an old entry out, when its question is answered
// Anyone can read that file. It only ever holds the agent's name, the kind, the time and a code made from the task id. Never add words to it.
const { execFileSync } = require("child_process"), crypto = require("crypto");
const B = "claude-says", KINDS = ["asks", "done", "failed"], KEEP = 216e5, [cmd, ...a] = process.argv.slice(2);
const git = (args, input, env) => execFileSync("git", args, { cwd: __dirname, input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], env: { ...process.env, ...env } }).trim();
const code = id => crypto.createHash("sha256").update(id).digest("hex").slice(0, 12), stop = m => { console.error(m); process.exit(1); };
const task = cmd === "say" ? a[2] : a[0];
if (!["say", "clear"].includes(cmd) || !/^[\w/-]{6,80}$/.test(task || "")) stop("Use: say <Agent> <asks|done|failed> <task id>, or clear <task id>");
if (cmd === "say" && (!/^[A-Za-z0-9 ]{1,20}$/.test(a[0]) || !KINDS.includes(a[1]))) stop("The agent is one short name, and the kind is asks, done or failed");
const id = code(task.replace(/^tasks\//, ""));
for (let go = 0; go < 4; go++) {
  let old = "", list = [];
  const at = git(["ls-remote", "origin", "refs/heads/" + B]).split(/\s/)[0];
  if (at) { try { git(["fetch", "-q", "origin", "refs/heads/" + B]); git(["cat-file", "-e", at]); } catch (e) { if (go < 3) continue; stop("Can't read the branch " + B); } old = at; try { list = JSON.parse(git(["show", old + ":says.json"])).list || []; } catch (e) {} }
  // only the four known fields go back in, so nothing else can stay in the file
  const now = Date.now(), keep = list.filter(x => x && x.id !== id && /^[0-9a-f]{12}$/.test(x.id) && /^[A-Za-z0-9 ]{1,20}$/.test(x.agent) && KINDS.includes(x.kind) && now - x.at < KEEP).map(x => ({ id: x.id, agent: x.agent, kind: x.kind, at: +x.at }));
  if (cmd === "clear" && !list.some(x => x && x.id === id)) { console.log("nothing to clear"); process.exit(0); }
  if (cmd === "say") keep.push({ id, agent: a[0], kind: a[1], at: now });
  const blob = git(["hash-object", "-w", "--stdin"], JSON.stringify({ list: keep.slice(-20) }) + "\n"), tree = git(["mktree"], `100644 blob ${blob}\tsays.json\n`);
  const commit = git(["commit-tree", tree, ...(old ? ["-p", old] : []), "-m", "Agent news"]);
  try { git(["push", "-q", "origin", `${commit}:refs/heads/${B}`]); console.log("ok " + JSON.stringify(keep.slice(-20))); process.exit(0); } catch (e) { if (go === 3) stop("Not sent: " + String(e.stderr || e.message).slice(0, 300)); }
}
