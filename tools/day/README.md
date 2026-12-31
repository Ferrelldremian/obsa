# The everyday apps (games/day/): Today, Planner, Money, Lists, Scanner
- `day.js`: shared: storage, sheets, dates ("maths homework friday 5pm"), sen. `day.css`: shared look, each page sets its own colours.
- Kept on the phone only: `drex-plan`, `drex-money`, `drex-bill`, `drex-lists`, `drex-today`. Only shared lists are in the database (`supabase/021_lists.sql`). Without it, Lists says that live sharing isn't switched on.
- `Phone.day` in phone.js is the bridge to the account. `dayRing` in phone.js rings the planner's reminders while DREX is open.
- Weather: open-meteo.com, and MET Norway (api.met.no) when that one refuses (its free limit is per internet address). Prayer times (off until somebody switches them on): JAKIM's times from api.waktusolat.app in Malaysia, aladhan.com elsewhere.
- Rule from Drex (31 Dec 2026): no app or game may be there twice. `MOVED` in phone.js sends old home screen icons to the app that took over.
- Habits (`habits.js`, `drex-habits`), Toolbox (`tools.js`: level, ruler, loudness, tuner, timer, converter, magnifier, picker) and Going Out (`out.js`). A Going Out plan is a shared list whose name starts with `D.OUT`; rows are `p|place`, `t|time`, `v|row id` (a vote) and `x|row id` (the decision). `lists.js` leaves those lists out.
- `supabase/021_lists.sql` was run on 31 Dec 2026.
