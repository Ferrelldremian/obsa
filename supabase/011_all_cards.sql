-- =====================================================================
-- Werewolf X: skins for the other 19 cards from the original game
-- (Copycat, Doppelgänger, Giant Wolf, Mystic Wolf, Apprentice Tanner,
-- Mason, Apprentice Seer, Paranormal Investigator, Gremlin, Drunk,
-- Insomniac, Squire, Beholder, Revealer, Tanner, Hunter, Bodyguard,
-- Prince and Cursed). 16 skins each. Run 010_more_skins.sql first.
-- Paste the whole file into Supabase > SQL Editor and press Run.
-- Safe to run more than once; it doesn't touch anyone's CC or skins.
-- =====================================================================
with roles(r) as (select unnest(array['copycat','doppelganger','giant-wolf','mystic-wolf','apprentice-tanner','mason','apprentice-seer',
  'paranormal-investigator','gremlin','drunk','insomniac','squire','beholder','revealer','tanner','hunter','bodyguard','prince','cursed']))
insert into public.ww_skins (id, role, art, rarity, value, fx)
select r || '-' || a, r, a, (array['common','rare','common','rare','epic','epic','legendary','mythic'])[a], (array[100,350,100,350,1200,1200,4500,15000])[a], null
from roles, generate_series(1, 8) a
union all
select r || '-' || f.a, r, f.base, f.rar, f.val, f.fx
from roles, (values (9, 0, 'rare', 350, 'neon'), (10, 3, 'rare', 350, 'frost'), (11, 1, 'epic', 1200, 'gold'), (12, 0, 'epic', 1200, 'pixel'),
  (13, 6, 'legendary', 4500, 'glitch'), (14, 5, 'legendary', 4500, 'holo'), (15, 7, 'mythic', 15000, 'inferno'), (16, 8, 'mythic', 15000, 'eclipse')) as f(a, base, rar, val, fx)
on conflict (id) do update set role = excluded.role, art = excluded.art, rarity = excluded.rarity, value = excluded.value, fx = excluded.fx;
