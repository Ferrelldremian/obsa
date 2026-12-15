-- =====================================================================
-- DREX update 017: rarer drops, stickers, skin condition (wear) and selling.
--   * Cases: Legendary is 1% at best (Alpha), under 1% elsewhere; Mythic is much rarer.
--   * Stickers: open a Sticker Capsule, stick up to 3 on any skin you own. They add value.
--   * Condition: skins from the new Field Case have a wear % (Factory New .. Battle-Scarred).
--     Cleaner skins are worth more.
--   * Sell to shop: any skin for 30% of what it's worth (stickers and condition count).
-- Paste into Supabase > SQL Editor and press Run. Safe to run again. Run 013-016 first.
-- =====================================================================

-- ---------- 1. rarer case odds (packs use these too) ----------
create or replace function public.ww_roll(case_id text) returns text
language plpgsql security definer set search_path = public as $$
declare r double precision := random() * 100; rar text;
begin
  if case_id = 'wolf' then rar := case when r < 70 then 'common' when r < 94 then 'rare' when r < 99.6 then 'epic' when r < 99.95 then 'legendary' else 'mythic' end;
  elsif case_id = 'moon' then rar := case when r < 50 then 'common' when r < 85 then 'rare' when r < 99.3 then 'epic' when r < 99.9 then 'legendary' else 'mythic' end;
  elsif case_id = 'alpha' then rar := case when r < 60 then 'rare' when r < 98.8 then 'epic' when r < 99.8 then 'legendary' else 'mythic' end;
  elsif case_id = 'eclipse' then
    rar := case when r < 62 then 'rare' when r < 99.1 then 'epic' when r < 99.85 then 'legendary' else 'mythic' end;
    return (select id from public.ww_skins where rarity = rar and fx is not null and maker is null order by random() limit 1);
  else raise exception 'no such case'; end if;
  return (select id from public.ww_skins where rarity = rar and maker is null order by random() limit 1);
end $$;
revoke execute on function public.ww_roll(text) from public, anon, authenticated;

-- ---------- 2. condition and stickers live on each skin you own ----------
alter table public.ww_items add column if not exists wear real;
alter table public.ww_items add column if not exists stickers jsonb not null default '[]'::jsonb;

-- Field Edition skins (only from the Field Case; they have a condition)
insert into public.ww_skins (id, role, art, rarity, maker, value) values
  ('robber-f1','robber',0,'common','field',100), ('seer-f1','seer',0,'rare','field',350), ('witch-f1','witch',0,'rare','field',350),
  ('hunter-f1','hunter',0,'epic','field',1200), ('werewolf-f1','werewolf',0,'epic','field',1200), ('tanner-f1','tanner',0,'legendary','field',6000)
on conflict (id) do update set rarity = excluded.rarity, maker = 'field', value = excluded.value;

-- stickers
create table if not exists public.ww_sticker_kinds (id text primary key, name text not null, rarity text not null, value int not null);
insert into public.ww_sticker_kinds values
  ('howl','Howl','common',60), ('paw','Paw Print','common',60), ('moon','Crescent','common',60), ('gg','GG','common',60),
  ('fang','Fang','rare',250), ('crown','Crown','rare',250), ('eye','Seer Eye','rare',250), ('drex','DREX','rare',250),
  ('fire','On Fire','epic',900), ('bloodmoon','Blood Moon','epic',900),
  ('holowolf','Holo Wolf','legendary',3000), ('holodrex','Holo DREX','legendary',3000),
  ('zzz','Sleepy','common',60), ('coin','Lucky Coin','common',60), ('heart','Wolf Love','common',60), ('nice','Nice','common',60),
  ('bolt','Thunder','rare',250), ('star','Gold Star','rare',250), ('rose','Night Rose','rare',250), ('dice','High Roller','rare',250),
  ('dagger','Backstab','epic',900), ('rocket','To the Moon','epic',900), ('ghost','Boo','epic',900),
  ('goldpaw','Golden Paw','legendary',3000), ('holomoon','Holo Moon','legendary',3000), ('holocrown','Holo Crown','legendary',3000),
  ('prismwolf','Prismatic Wolf','mythic',12000), ('cosmic','Cosmic DREX','mythic',12000), ('phoenix','Phoenix','mythic',12000)
on conflict (id) do update set name = excluded.name, rarity = excluded.rarity, value = excluded.value;
alter table public.ww_sticker_kinds enable row level security;
drop policy if exists "sticker kinds read" on public.ww_sticker_kinds;
create policy "sticker kinds read" on public.ww_sticker_kinds for select using (true);

create table if not exists public.ww_sticker_items (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  sticker text not null references public.ww_sticker_kinds(id),
  created_at timestamptz not null default now()
);
alter table public.ww_sticker_items enable row level security;
drop policy if exists "stickers read own" on public.ww_sticker_items;
create policy "stickers read own" on public.ww_sticker_items for select to authenticated using (user_id = auth.uid() or public.is_owner());
revoke insert, update, delete on public.ww_sticker_items from authenticated, anon;

-- ---------- 3. what a skin you own is worth ----------
create or replace function public.ww_wear_mult(w real) returns numeric
language sql immutable as $$
  select case when w is null then 1 when w < 0.07 then 1.6 + (0.07 - w) * 6 when w < 0.15 then 1.25 when w < 0.38 then 1.0 when w < 0.45 then 0.8 else 0.6 end $$;

create or replace function public.ww_item_value(item bigint) returns int
language sql stable security definer set search_path = public as $$
  select (s.value * public.ww_wear_mult(i.wear))::int
       + coalesce((select sum(k.value) from jsonb_array_elements(i.stickers) e join public.ww_sticker_kinds k on k.id = e->>'s'), 0)::int
    from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.id = item $$;

-- ---------- 4. the Field Case and the Sticker Capsule ----------
create or replace function public.ww_open_field() returns jsonb
language plpgsql security definer set search_path = public as $$
declare w public.wallets; r double precision := random() * 100; rar text; sk text; item bigint; wr real;
begin
  w := public.ww_take_cash(500);
  rar := case when r < 40 then 'common' when r < 80 then 'rare' when r < 98 then 'epic' else 'legendary' end;
  select id into sk from public.ww_skins where maker = 'field' and rarity = rar order by random() limit 1;
  -- condition: most come out Field-Tested; very clean or very battered ones are rarer
  wr := case when random() < 0.1 then random() * 0.07 when random() < 0.3 then 0.07 + random() * 0.08 when random() < 0.7 then 0.15 + random() * 0.23 when random() < 0.5 then 0.38 + random() * 0.07 else 0.45 + random() * 0.55 end;
  insert into public.ww_items (user_id, skin_id, wear) values (auth.uid(), sk, wr) returning id into item;
  return jsonb_build_object('item', item, 'skin', sk, 'wear', wr, 'value', public.ww_item_value(item), 'cash', w.cash);
end $$;

create or replace function public.ww_open_capsule() returns jsonb
language plpgsql security definer set search_path = public as $$
declare w public.wallets; r double precision := random() * 100; rar text; st text; sid bigint;
begin
  w := public.ww_take_cash(200);
  rar := case when r < 68 then 'common' when r < 92 then 'rare' when r < 99 then 'epic' when r < 99.9 then 'legendary' else 'mythic' end;
  select id into st from public.ww_sticker_kinds where rarity = rar order by random() limit 1;
  insert into public.ww_sticker_items (user_id, sticker) values (auth.uid(), st) returning id into sid;
  return jsonb_build_object('id', sid, 'sticker', st, 'cash', w.cash);
end $$;

-- the Mixed Case: 65% a card skin, 35% a sticker
create or replace function public.ww_open_mixed() returns jsonb
language plpgsql security definer set search_path = public as $$
declare w public.wallets; r double precision := random() * 100; rar text; sk text; st text; item bigint;
begin
  w := public.ww_take_cash(600);
  if random() < 0.65 then
    rar := case when r < 60 then 'common' when r < 90 then 'rare' when r < 99.4 then 'epic' when r < 99.9 then 'legendary' else 'mythic' end;
    select id into sk from public.ww_skins where rarity = rar and maker is null order by random() limit 1;
    insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into item;
    return jsonb_build_object('type', 'skin', 'item', item, 'skin', sk, 'cash', w.cash);
  end if;
  rar := case when r < 68 then 'common' when r < 92 then 'rare' when r < 99 then 'epic' when r < 99.9 then 'legendary' else 'mythic' end;
  select id into st from public.ww_sticker_kinds where rarity = rar order by random() limit 1;
  insert into public.ww_sticker_items (user_id, sticker) values (auth.uid(), st) returning id into item;
  return jsonb_build_object('type', 'sticker', 'id', item, 'sticker', st, 'cash', w.cash);
end $$;
grant execute on function public.ww_open_mixed() to authenticated;

-- ---------- 5. stick a sticker on a skin (up to 3; x and y are 0-1 across the card) ----------
create or replace function public.ww_apply_sticker(item bigint, sticker_item bigint, x real, y real) returns jsonb
language plpgsql security definer set search_path = public as $$
declare st text; cur jsonb;
begin
  select stickers into cur from public.ww_items where id = item and user_id = auth.uid() and not listed;
  if cur is null then raise exception 'pick one of your skins (not a listed one)'; end if;
  if jsonb_array_length(cur) >= 3 then raise exception 'a skin can only have 3 stickers'; end if;
  delete from public.ww_sticker_items where id = sticker_item and user_id = auth.uid() returning sticker into st;
  if st is null then raise exception 'that sticker isn''t yours'; end if;
  update public.ww_items set stickers = stickers || jsonb_build_array(jsonb_build_object('s', st, 'x', greatest(0, least(1, x)), 'y', greatest(0, least(1, y)))) where id = item;
  return jsonb_build_object('item', item, 'value', public.ww_item_value(item));
end $$;

-- ---------- 6. sell a skin to the shop for 30% of its worth ----------
create or replace function public.ww_sell(item bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v int; pay int; w public.wallets;
begin
  if not exists (select 1 from public.ww_items where id = item and user_id = auth.uid() and not listed) then raise exception 'that skin isn''t yours'; end if;
  if exists (select 1 from public.profiles where id = auth.uid() and banned) then raise exception 'your account is banned'; end if;
  v := public.ww_item_value(item); pay := greatest(10, v * 30 / 100);
  perform public.ww_burn(array[item]); perform public.ww_fix_loadout(auth.uid());
  update public.wallets set cash = cash + pay, updated_at = now() where user_id = auth.uid() returning * into w;
  return jsonb_build_object('paid', pay, 'cash', w.cash);
end $$;

grant execute on function public.ww_open_field(), public.ww_open_capsule(), public.ww_apply_sticker(bigint, bigint, real, real), public.ww_sell(bigint), public.ww_item_value(bigint) to authenticated;
select 'stickers and condition ready' as ok;
