-- =====================================================================
-- ALL Werewolf X skins in one go (replaces 010 and 011 - you only need this one).
-- Every one of the 29 cards gets 24 skins, every Legendary and Mythic
-- skin is animated, plus 20 signature skins and the Eclipse Case.
-- Paste the whole file into Supabase > SQL Editor and press Run.
-- Safe to run more than once; it doesn't touch anyone's CC or skins.
-- =====================================================================

-- ===== part 1: effect skins, animated second signatures, Eclipse Case =====
alter table public.ww_skins add column if not exists fx text;   -- the effect on top of the picture (null = plain art)

-- effect skins: art 9-16 on every card
insert into public.ww_skins (id, role, art, rarity, value, fx)
select r || '-' || f.a, r, f.base, f.rar, f.val, f.fx
from unnest(array['werewolf','alpha-wolf','dream-wolf','minion','seer','aura-seer','robber','witch','troublemaker','villager']) r,
     (values (9, 0, 'rare', 350, 'neon'), (10, 3, 'rare', 350, 'frost'), (11, 1, 'epic', 1200, 'gold'), (12, 0, 'epic', 1200, 'pixel'),
             (13, 6, 'legendary', 4500, 'glitch'), (14, 5, 'legendary', 4500, 'holo'), (15, 7, 'mythic', 15000, 'inferno'), (16, 8, 'mythic', 15000, 'eclipse'))
       as f(a, base, rar, val, fx)
on conflict (id) do update set role = excluded.role, art = excluded.art, rarity = excluded.rarity, value = excluded.value, fx = excluded.fx;

-- second signatures (animated), worth more than the first ones
insert into public.ww_skins (id, role, art, rarity, maker, value, fx) values
  ('sig2-patrick','villager',3,'signature','patrick',14000,'holo'), ('sig2-phonker','troublemaker',5,'signature','phonker',14000,'glitch'),
  ('sig2-star','seer',7,'signature','star',14000,'holo'), ('sig2-nova','aura-seer',6,'signature','nova',14000,'inferno'),
  ('sig2-velvet','witch',8,'signature','velvet',14000,'eclipse'), ('sig2-ghost','dream-wolf',4,'signature','ghost',14000,'frostanim'),
  ('sig2-cipher','robber',2,'signature','cipher',14000,'glitch'), ('sig2-ember','minion',6,'signature','ember',14000,'inferno'),
  ('sig2-sable','alpha-wolf',7,'signature','sable',14000,'eclipse'), ('sig2-masterwerewolf','werewolf',8,'signature','masterwerewolf',14000,'bloodmoon')
on conflict (id) do update set role = excluded.role, art = excluded.art, rarity = excluded.rarity, maker = excluded.maker, value = excluded.value, fx = excluded.fx;

-- second-signature recipes: bring back their first signature plus extra skins
alter table public.ww_recipes add column if not exists need_sig text references public.ww_skins(id);
insert into public.ww_recipes (maker, skin_id, need_rar, need_n, need_rar2, need_n2, cc, need_sig) values
  ('patrick2','sig2-patrick','rare',3,null,0,400,'sig-patrick'), ('ghost2','sig2-ghost','epic',2,null,0,600,'sig-ghost'),
  ('nova2','sig2-nova','epic',3,null,0,900,'sig-nova'), ('cipher2','sig2-cipher','epic',2,'legendary',1,1000,'sig-cipher'),
  ('phonker2','sig2-phonker','legendary',1,'epic',1,1200,'sig-phonker'), ('ember2','sig2-ember','legendary',2,null,0,1300,'sig-ember'),
  ('star2','sig2-star','legendary',2,'epic',1,1500,'sig-star'), ('sable2','sig2-sable','mythic',1,null,0,1800,'sig-sable'),
  ('velvet2','sig2-velvet','mythic',1,'legendary',1,2200,'sig-velvet'), ('masterwerewolf2','sig2-masterwerewolf','mythic',2,null,0,3000,'sig-masterwerewolf')
on conflict (maker) do update set skin_id = excluded.skin_id, need_rar = excluded.need_rar, need_n = excluded.need_n,
  need_rar2 = excluded.need_rar2, need_n2 = excluded.need_n2, cc = excluded.cc, need_sig = excluded.need_sig;

create or replace function public.ww_craft(who text, items bigint[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.ww_recipes; n1 integer; n2 integer; nsig integer := 0; item bigint;
begin
  select * into r from public.ww_recipes where maker = who;
  if r.maker is null then raise exception 'no such trader'; end if;
  if r.need_sig is not null then
    select count(*) into nsig from public.ww_items where id = any(items) and skin_id = r.need_sig;
    if nsig <> 1 then raise exception 'bring exactly one of their first signature skins'; end if;
  end if;
  select count(*) filter (where s.rarity = r.need_rar and s.id is distinct from r.need_sig),
         count(*) filter (where s.rarity = r.need_rar2 and s.id is distinct from r.need_sig)
    into n1, n2 from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.id = any(items);
  if n1 <> r.need_n or n2 <> r.need_n2 or array_length(items, 1) <> r.need_n + r.need_n2 + nsig then raise exception 'that''s not what they asked for'; end if;
  perform public.ww_take_cash(r.cc);
  perform public.ww_burn(items);
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), r.skin_id) returning id into item;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('item', item, 'skin', r.skin_id);
end $$;

-- cases: the Eclipse Case only drops the effect skins
create or replace function public.ww_roll(case_id text) returns text
language plpgsql security definer set search_path = public as $$
declare r double precision := random() * 100; rar text;
begin
  if case_id = 'wolf' then rar := case when r < 72 then 'common' when r < 92 then 'rare' when r < 98 then 'epic' when r < 99.7 then 'legendary' else 'mythic' end;
  elsif case_id = 'moon' then rar := case when r < 35 then 'common' when r < 75 then 'rare' when r < 93 then 'epic' when r < 99 then 'legendary' else 'mythic' end;
  elsif case_id = 'alpha' then rar := case when r < 40 then 'rare' when r < 78 then 'epic' when r < 96 then 'legendary' else 'mythic' end;
  elsif case_id = 'eclipse' then
    rar := case when r < 45 then 'rare' when r < 80 then 'epic' when r < 96 then 'legendary' else 'mythic' end;
    return (select id from public.ww_skins where rarity = rar and fx is not null and maker is null order by random() limit 1);
  else raise exception 'no such case'; end if;
  return (select id from public.ww_skins where rarity = rar order by random() limit 1);
end $$;
revoke execute on function public.ww_roll(text) from public, anon, authenticated;

create or replace function public.ww_open_case(case_id text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare price integer; sk text; item bigint; w public.wallets;
begin
  price := case case_id when 'wolf' then 300 when 'moon' then 900 when 'alpha' then 2500 when 'eclipse' then 1500 else null end;
  if price is null then raise exception 'no such case'; end if;
  w := public.ww_take_cash(price);
  sk := public.ww_roll(case_id);
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into item;
  return jsonb_build_object('item', item, 'skin', sk, 'cash', w.cash);
end $$;

-- the trade-up gives a random skin of the next rarity (never a signature, which only traders make)
create or replace function public.ww_tradeup(items bigint[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare rars text[]; nxt text; sk text; item bigint;
begin
  if array_length(items, 1) <> 5 then raise exception 'pick exactly 5 skins'; end if;
  select array_agg(distinct s.rarity) into rars from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.id = any(items);
  if array_length(rars, 1) <> 1 then raise exception 'all 5 must be the same rarity'; end if;
  nxt := case rars[1] when 'common' then 'rare' when 'rare' then 'epic' when 'epic' then 'legendary' when 'legendary' then 'mythic' else null end;
  if nxt is null then raise exception 'that rarity can''t be traded up'; end if;
  perform public.ww_burn(items);
  select id into sk from public.ww_skins where rarity = nxt order by random() limit 1;
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into item;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('item', item, 'skin', sk);
end $$;

-- ===== part 2: skins for the other 19 cards =====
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

-- ===== part 3: 8 more skins for every card (art 17-24), and every Legendary and Mythic skin animated =====
with roles(r) as (select unnest(array['werewolf','alpha-wolf','dream-wolf','minion','seer','aura-seer','robber','witch','troublemaker','villager',
  'copycat','doppelganger','giant-wolf','mystic-wolf','apprentice-tanner','mason','apprentice-seer','paranormal-investigator','gremlin','drunk',
  'insomniac','squire','beholder','revealer','tanner','hunter','bodyguard','prince','cursed']))
insert into public.ww_skins (id, role, art, rarity, value, fx)
select r || '-' || f.a, r, f.base, f.rar, f.val, f.fx
from roles, (values (17, 0, 'common', 100, 'sunset'), (18, 3, 'common', 100, 'mono'), (19, 2, 'rare', 350, 'toxic'), (20, 4, 'rare', 350, 'comic'),
  (21, 1, 'epic', 1200, 'chrome'), (22, 6, 'epic', 1200, 'shadow'), (23, 5, 'legendary', 4500, 'aurora'), (24, 8, 'mythic', 15000, 'galaxy')) as f(a, base, rar, val, fx)
on conflict (id) do update set role = excluded.role, art = excluded.art, rarity = excluded.rarity, value = excluded.value, fx = excluded.fx;
-- the original Legendary (Arcana) and Mythic (Sketchbook) art skins get their animations
update public.ww_skins set fx = 'arcana' where maker is null and id ~ '-7$';
update public.ww_skins set fx = 'royal'  where maker is null and id ~ '-8$';
