# Game Office (games/office.html)

A 3D office the owner walks through, one studio per game. An app of its own on the DREX phone, only shown to the owner (`MINE` in phone.js). The files are public like the rest of this repo, so **nothing private goes in `studios.json`**: no PC or account problems, no links to private pages, no place ids of private games that aren't in the repo already.

- `games/office/studios.json`: every fact on the screens. **After work on a game, update its entry**: `did` (what was done), `next`, `you` (what only the owner can do, or ""), `state` (public, private, building, story) and `at` (Malaysia time, like 2026-12-28T20:30). Then raise the top `at`, or phones keep the old text. One or two short sentences each. No app version needed: the office reads this file from main every time it opens.
- New game: add an entry with `wing`, `color`, `kind`, `pics` (paths seen from games/) and `repo` ("roblox", "app" or "" if its code isn't here), and a small model with the same id in `props.js`.
- `office.js` building, walking, boards, panels. `build.js` light, shapes, robots. three.js comes from `vendor/`.
- Live by itself: visits (titan-data/stats.json), Instagram (titan-insta/insta.json), latest work (commits on main, looked at every 15 minutes at most).
- Jobs and "I did this" ticks are in localStorage (`drex-office-jobs`, `drex-office-done`), on that phone only. "Send to Claude" opens Claude Code with the job.
