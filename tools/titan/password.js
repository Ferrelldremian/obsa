// Makes a new password line for Titan. Usage: node tools/titan/password.js "four random words 27"
// Put the line it prints in titan.js (const PASS). Don't write the password itself anywhere in this repo: it is public.
const c = require("crypto"), pw = (process.argv[2] || "").trim().toLowerCase().replace(/[\s_-]+/g, "-");
if (pw.length < 14) { console.error("Use a longer password: four random words or more. The scrambled copy is public, so a short one can be guessed."); process.exit(1); }
const salt = c.randomBytes(12).toString("hex"), n = 400000;
console.log(`const PASS = { salt: "${salt}", n: ${n}, hash: "${c.pbkdf2Sync(pw, salt, n, 32, "sha256").toString("hex")}" };`);
