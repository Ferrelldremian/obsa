-- =====================================================================
-- DREX economy reset + Werewolf X skins, cases, market, forge, casino, trades.
-- Paste the whole file into Supabase > SQL Editor and press Run (once).
-- Everything that gives out CC or skins happens here on the server, so
-- nobody can make money or skins from their browser.
-- =====================================================================

-- ---------- 1. reset the money: everyone back to 1,000 CC ----------
alter table public.wallets alter column cash set default 1000;
update public.wallets set cash = 1000, earned = 0, earn_day = null, bonus_day = null, updated_at = now();

-- earning from games is small and capped; DrexNet "market" money is gone
create or replace function public.wallet_earn(src text, amount integer) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; cap integer := 3000; a integer;
begin
  w := public.wallet_me();
  a := greatest(0, least(amount, case src when 'werewolf' then 300 when 'gaprunner' then 300 else 0 end));
  if w.earn_day is distinct from current_date then update public.wallets set earn_day = current_date, earned = 0 where user_id = auth.uid(); w.earned := 0; end if;
  a := least(a, greatest(0, cap - w.earned));
  update public.wallets set cash = cash + a, earned = earned + a, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
end $$;

create or replace function public.wallet_bonus() returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets;
begin
  w := public.wallet_me();
  if w.bonus_day = current_date then return w; end if;
  update public.wallets set cash = cash + 100, bonus_day = current_date, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
end $$;

create or replace function public.mission_claim(mid text) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; reward integer;
begin
  w := public.wallet_me();
  reward := case mid when 'ww_play' then 100 when 'ww_win' then 200 when 'gap_run' then 100 when 'gap_near' then 200
                     when 'post' then 150 when 'story' then 120 when 'msg' then 60 when 'gift' then 140 when 'all' then 500 else 0 end;
  if reward = 0 then raise exception 'no such mission'; end if;
  insert into public.mission_claims (user_id, mission) values (auth.uid(), mid);
  update public.wallets set cash = cash + reward, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
exception when unique_violation then raise exception 'already claimed';
end $$;

create or replace function public.streak_checkin() returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; s integer;
begin
  w := public.wallet_me();
  if w.streak_day = current_date then return w; end if;
  s := case when w.streak_day = current_date - 1 then w.streak + 1 else 1 end;
  update public.wallets set streak = s, streak_day = current_date, cash = cash + 100 * least(s, 7), updated_at = now()
  where user_id = auth.uid() returning * into w;
  return w;
end $$;

-- ---------- 2. the skin catalogue ----------
-- every role card has 8 art skins (art 1-8; art 0 is the free default), plus 10 signature skins made by the characters
create table if not exists public.ww_skins (
  id     text primary key,          -- e.g. 'seer-5' or 'sig-phonker'
  role   text not null,             -- card slug, e.g. 'seer'
  art    integer not null,          -- which art set the picture uses
  rarity text not null check (rarity in ('common','rare','epic','legendary','signature','mythic')),
  maker  text,                      -- character who signed it (signature skins)
  value  integer not null
);
insert into public.ww_skins (id, role, art, rarity, value)
select r || '-' || a, r, a,
       (array['common','rare','common','rare','epic','epic','legendary','mythic'])[a],
       (array[100,350,100,350,1200,1200,4500,15000])[a]
from unnest(array['werewolf','alpha-wolf','dream-wolf','minion','seer','aura-seer','robber','witch','troublemaker','villager']) r,
     generate_series(1, 8) a
on conflict (id) do update set rarity = excluded.rarity, value = excluded.value, art = excluded.art, role = excluded.role;
insert into public.ww_skins (id, role, art, rarity, maker, value) values
  ('sig-patrick','villager',3,'signature','patrick',9000), ('sig-phonker','troublemaker',5,'signature','phonker',9000),
  ('sig-star','seer',7,'signature','star',9000), ('sig-nova','aura-seer',6,'signature','nova',9000),
  ('sig-velvet','witch',8,'signature','velvet',9000), ('sig-ghost','dream-wolf',4,'signature','ghost',9000),
  ('sig-cipher','robber',2,'signature','cipher',9000), ('sig-ember','minion',6,'signature','ember',9000),
  ('sig-sable','alpha-wolf',7,'signature','sable',9000), ('sig-masterwerewolf','werewolf',8,'signature','masterwerewolf',9000)
on conflict (id) do update set role = excluded.role, art = excluded.art, rarity = excluded.rarity, maker = excluded.maker, value = excluded.value;
alter table public.ww_skins enable row level security;
drop policy if exists "skins read" on public.ww_skins;
create policy "skins read" on public.ww_skins for select using (true);

-- each owned skin is its own item, so it can be sold, traded or forged
create table if not exists public.ww_items (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  skin_id    text not null references public.ww_skins(id),
  listed     boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists ww_items_user on public.ww_items (user_id);
alter table public.ww_items enable row level security;
drop policy if exists "items read all" on public.ww_items;
create policy "items read all" on public.ww_items for select to authenticated using (true);

-- which skin each player uses for each card
create table if not exists public.ww_loadout (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role    text not null,
  skin_id text not null references public.ww_skins(id),
  primary key (user_id, role)
);
alter table public.ww_loadout enable row level security;
drop policy if exists "loadout read" on public.ww_loadout;
create policy "loadout read" on public.ww_loadout for select to authenticated using (true);

revoke insert, update, delete on public.ww_items, public.ww_loadout, public.ww_skins from authenticated, anon;

-- a skin you no longer own comes off your cards
create or replace function public.ww_fix_loadout(uid uuid) returns void
language sql security definer set search_path = public as $$
  delete from public.ww_loadout l where l.user_id = uid
    and not exists (select 1 from public.ww_items i where i.user_id = uid and i.skin_id = l.skin_id);
$$;

create or replace function public.ww_take_cash(amount bigint) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets;
begin
  w := public.wallet_me();
  if amount < 0 or w.cash < amount then raise exception 'not enough CC'; end if;
  update public.wallets set cash = cash - amount, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
end $$;
revoke execute on function public.ww_take_cash(bigint), public.ww_fix_loadout(uuid) from public, anon, authenticated;

-- ---------- 3. cases ----------
create or replace function public.ww_roll(case_id text) returns text
language plpgsql security definer set search_path = public as $$
declare r double precision := random() * 100; rar text;
begin
  if case_id = 'wolf' then rar := case when r < 72 then 'common' when r < 92 then 'rare' when r < 98 then 'epic' when r < 99.7 then 'legendary' else 'mythic' end;
  elsif case_id = 'moon' then rar := case when r < 35 then 'common' when r < 75 then 'rare' when r < 93 then 'epic' when r < 99 then 'legendary' else 'mythic' end;
  elsif case_id = 'alpha' then rar := case when r < 40 then 'rare' when r < 78 then 'epic' when r < 96 then 'legendary' else 'mythic' end;
  else raise exception 'no such case'; end if;
  return (select id from public.ww_skins where rarity = rar order by random() limit 1);
end $$;
revoke execute on function public.ww_roll(text) from public, anon, authenticated;

create or replace function public.ww_open_case(case_id text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare price integer; sk text; item bigint; w public.wallets;
begin
  price := case case_id when 'wolf' then 300 when 'moon' then 900 when 'alpha' then 2500 else null end;
  if price is null then raise exception 'no such case'; end if;
  w := public.ww_take_cash(price);
  sk := public.ww_roll(case_id);
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into item;
  return jsonb_build_object('item', item, 'skin', sk, 'cash', w.cash);
end $$;

create or replace function public.ww_equip(card text, skin text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'log in'; end if;
  if skin is null then delete from public.ww_loadout where user_id = auth.uid() and role = card; return; end if;
  if not exists (select 1 from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.user_id = auth.uid() and i.skin_id = skin and s.role = card)
    then raise exception 'you don''t own that skin'; end if;
  insert into public.ww_loadout (user_id, role, skin_id) values (auth.uid(), card, skin)
  on conflict (user_id, role) do update set skin_id = excluded.skin_id;
end $$;

-- ---------- 4. Pelt Market: list a skin, buy someone else's (5% fee goes nowhere) ----------
create table if not exists public.ww_listings (
  id         bigint generated always as identity primary key,
  item_id    bigint not null unique references public.ww_items(id) on delete cascade,
  seller     uuid not null references public.profiles(id) on delete cascade,
  price      integer not null check (price between 10 and 10000000),
  created_at timestamptz not null default now()
);
alter table public.ww_listings enable row level security;
drop policy if exists "listings read" on public.ww_listings;
create policy "listings read" on public.ww_listings for select to authenticated using (true);
revoke insert, update, delete on public.ww_listings from authenticated, anon;

create or replace function public.ww_list(item bigint, ask integer) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.ww_items where id = item and user_id = auth.uid() and not listed) then raise exception 'not yours to sell'; end if;
  if ask < 10 then raise exception 'price too low'; end if;
  update public.ww_items set listed = true where id = item;
  insert into public.ww_listings (item_id, seller, price) values (item, auth.uid(), ask);
  perform public.ww_fix_loadout(auth.uid());
end $$;

create or replace function public.ww_unlist(listing bigint) returns void
language plpgsql security definer set search_path = public as $$
declare l public.ww_listings;
begin
  select * into l from public.ww_listings where id = listing and seller = auth.uid();
  if l.id is null then raise exception 'not your listing'; end if;
  delete from public.ww_listings where id = listing;
  update public.ww_items set listed = false where id = l.item_id;
end $$;

create or replace function public.ww_buy(listing bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare l public.ww_listings; w public.wallets;
begin
  select * into l from public.ww_listings where id = listing for update;
  if l.id is null then raise exception 'already sold'; end if;
  if l.seller = auth.uid() then raise exception 'that''s your own listing'; end if;
  w := public.ww_take_cash(l.price);
  update public.wallets set cash = cash + (l.price * 95 / 100), updated_at = now() where user_id = l.seller;
  delete from public.ww_listings where id = listing;
  update public.ww_items set user_id = auth.uid(), listed = false where id = l.item_id;
  perform public.ww_fix_loadout(l.seller);
  return jsonb_build_object('item', l.item_id, 'cash', w.cash);
end $$;

-- ---------- 5. The Forge: trade-ups, the upgrader and the characters' signature trades ----------
create or replace function public.ww_burn(items bigint[]) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if array_length(items, 1) is null then return 0; end if;
  if (select count(distinct x) from unnest(items) x) <> array_length(items, 1) then raise exception 'each skin can only be used once'; end if;
  select count(*) into n from public.ww_items where id = any(items) and user_id = auth.uid() and not listed;
  if n <> array_length(items, 1) then raise exception 'you don''t own all of those (or one is on the market)'; end if;
  delete from public.ww_items where id = any(items);
  return n;
end $$;
revoke execute on function public.ww_burn(bigint[]) from public, anon, authenticated;

-- 5 skins of one rarity -> 1 random skin of the next rarity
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

-- risk one skin for a chance at a better one; the chance is set by their values
create or replace function public.ww_upgrade(item bigint, target text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v1 integer; v2 integer; chance double precision; won boolean; newi bigint;
begin
  select s.value into v1 from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.id = item and i.user_id = auth.uid() and not i.listed;
  if v1 is null then raise exception 'not yours'; end if;
  select value into v2 from public.ww_skins where id = target;
  if v2 is null or v2 <= v1 then raise exception 'pick a skin worth more than yours'; end if;
  chance := least(0.8, 0.92 * v1::double precision / v2);
  won := random() < chance;
  perform public.ww_burn(array[item]);
  if won then insert into public.ww_items (user_id, skin_id) values (auth.uid(), target) returning id into newi; end if;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('won', won, 'chance', chance, 'item', newi);
end $$;

-- each character makes one signature skin; they want certain skins and some CC for it
create table if not exists public.ww_recipes (
  maker     text primary key,
  skin_id   text not null references public.ww_skins(id),
  need_rar  text not null,
  need_n    integer not null,
  need_rar2 text,
  need_n2   integer not null default 0,
  cc        integer not null default 0
);
insert into public.ww_recipes values
  ('patrick','sig-patrick','common',6,null,0,200), ('ghost','sig-ghost','common',4,'rare',2,300),
  ('nova','sig-nova','rare',4,null,0,500), ('cipher','sig-cipher','rare',3,'epic',1,400),
  ('phonker','sig-phonker','epic',3,null,0,800), ('ember','sig-ember','epic',2,'rare',2,600),
  ('star','sig-star','epic',2,'legendary',1,700), ('sable','sig-sable','legendary',1,'epic',2,900),
  ('velvet','sig-velvet','legendary',2,null,0,1000), ('masterwerewolf','sig-masterwerewolf','mythic',1,null,0,1500)
on conflict (maker) do update set skin_id = excluded.skin_id, need_rar = excluded.need_rar, need_n = excluded.need_n,
  need_rar2 = excluded.need_rar2, need_n2 = excluded.need_n2, cc = excluded.cc;
alter table public.ww_recipes enable row level security;
drop policy if exists "recipes read" on public.ww_recipes;
create policy "recipes read" on public.ww_recipes for select using (true);

create or replace function public.ww_craft(who text, items bigint[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.ww_recipes; n1 integer; n2 integer; item bigint;
begin
  select * into r from public.ww_recipes where maker = who;
  if r.maker is null then raise exception 'no such trader'; end if;
  select count(*) filter (where s.rarity = r.need_rar), count(*) filter (where s.rarity = r.need_rar2)
    into n1, n2 from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.id = any(items);
  if n1 <> r.need_n or n2 <> r.need_n2 or array_length(items, 1) <> r.need_n + r.need_n2 then raise exception 'that''s not what they asked for'; end if;
  perform public.ww_take_cash(r.cc);
  perform public.ww_burn(items);
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), r.skin_id) returning id into item;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('item', item, 'skin', r.skin_id);
end $$;

-- ---------- 6. Lucky Den: coin flip and crash (pretend CC only) ----------
create or replace function public.casino_flip(bet integer, pick text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare side text; won boolean; w public.wallets;
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  if pick not in ('heads','tails') then raise exception 'pick heads or tails'; end if;
  w := public.ww_take_cash(bet);
  side := case when random() < 0.5 then 'heads' else 'tails' end;
  won := side = pick;
  if won then update public.wallets set cash = cash + bet * 195 / 100, updated_at = now() where user_id = auth.uid() returning * into w; end if;
  return jsonb_build_object('side', side, 'won', won, 'cash', w.cash);
end $$;

-- you set your cash-out first; the rocket's crash point is rolled here
create or replace function public.casino_crash(bet integer, cashout numeric) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r double precision := random(); point numeric; won boolean; w public.wallets;
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  if cashout < 1.1 or cashout > 50 then raise exception 'cash out between 1.1x and 50x'; end if;
  w := public.ww_take_cash(bet);
  point := case when r < 0.04 then 1.00 else least(1000, floor(100 * 0.96 / (1 - r)) / 100) end;
  won := point >= cashout;
  if won then update public.wallets set cash = cash + floor(bet * cashout), updated_at = now() where user_id = auth.uid() returning * into w; end if;
  return jsonb_build_object('point', point, 'won', won, 'cash', w.cash);
end $$;

-- ---------- 7. Trade Post: swap skins and CC with another player ----------
create table if not exists public.ww_trades (
  id         bigint generated always as identity primary key,
  from_user  uuid not null references public.profiles(id) on delete cascade,
  to_user    uuid not null references public.profiles(id) on delete cascade,
  give_items bigint[] not null default '{}',
  give_cc    integer not null default 0 check (give_cc >= 0),
  want_items bigint[] not null default '{}',
  want_cc    integer not null default 0 check (want_cc >= 0),
  status     text not null default 'open' check (status in ('open','done','declined','cancelled')),
  created_at timestamptz not null default now()
);
alter table public.ww_trades enable row level security;
drop policy if exists "trades mine" on public.ww_trades;
create policy "trades mine" on public.ww_trades for select to authenticated using (auth.uid() in (from_user, to_user));
revoke insert, update, delete on public.ww_trades from authenticated, anon;

create or replace function public.ww_offer(to_user uuid, give_items bigint[], give_cc integer, want_items bigint[], want_cc integer) returns bigint
language plpgsql security definer set search_path = public as $$
declare tid bigint;
begin
  if auth.uid() is null or to_user = auth.uid() then raise exception 'pick someone else'; end if;
  if (select count(*) from public.ww_items where id = any(give_items) and user_id = auth.uid() and not listed) <> coalesce(array_length(give_items, 1), 0)
    then raise exception 'you don''t own all of those'; end if;
  if (select count(*) from public.ww_items where id = any(want_items) and user_id = to_user and not listed) <> coalesce(array_length(want_items, 1), 0)
    then raise exception 'they don''t own all of those'; end if;
  if coalesce(array_length(give_items, 1), 0) + coalesce(array_length(want_items, 1), 0) + give_cc + want_cc = 0 then raise exception 'empty trade'; end if;
  insert into public.ww_trades (from_user, to_user, give_items, give_cc, want_items, want_cc)
  values (auth.uid(), to_user, give_items, greatest(give_cc, 0), want_items, greatest(want_cc, 0)) returning id into tid;
  return tid;
end $$;

create or replace function public.ww_answer(trade bigint, accept boolean) returns text
language plpgsql security definer set search_path = public as $$
declare t public.ww_trades;
begin
  select * into t from public.ww_trades where id = trade and status = 'open' for update;
  if t.id is null then raise exception 'that trade is closed'; end if;
  if not accept then
    if auth.uid() not in (t.from_user, t.to_user) then raise exception 'not your trade'; end if;
    update public.ww_trades set status = case when auth.uid() = t.from_user then 'cancelled' else 'declined' end where id = trade;
    return 'closed';
  end if;
  if auth.uid() <> t.to_user then raise exception 'only they can accept'; end if;
  if (select count(*) from public.ww_items where id = any(t.give_items) and user_id = t.from_user and not listed) <> coalesce(array_length(t.give_items, 1), 0)
     or (select count(*) from public.ww_items where id = any(t.want_items) and user_id = t.to_user and not listed) <> coalesce(array_length(t.want_items, 1), 0)
    then update public.ww_trades set status = 'cancelled' where id = trade; raise exception 'some of those skins have moved, so the trade was cancelled'; end if;
  if (select cash from public.wallets where user_id = t.from_user) < t.give_cc then raise exception 'they don''t have that much CC any more'; end if;
  if (select cash from public.wallets where user_id = t.to_user) < t.want_cc then raise exception 'you don''t have enough CC'; end if;
  update public.wallets set cash = cash - t.give_cc + t.want_cc, updated_at = now() where user_id = t.from_user;
  update public.wallets set cash = cash + t.give_cc - t.want_cc, updated_at = now() where user_id = t.to_user;
  update public.ww_items set user_id = t.to_user where id = any(t.give_items);
  update public.ww_items set user_id = t.from_user where id = any(t.want_items);
  update public.ww_trades set status = 'done' where id = trade;
  perform public.ww_fix_loadout(t.from_user); perform public.ww_fix_loadout(t.to_user);
  return 'done';
end $$;

grant execute on function public.ww_open_case(text), public.ww_equip(text, text), public.ww_list(bigint, integer), public.ww_unlist(bigint),
  public.ww_buy(bigint), public.ww_tradeup(bigint[]), public.ww_upgrade(bigint, text), public.ww_craft(text, bigint[]),
  public.casino_flip(integer, text), public.casino_crash(integer, numeric),
  public.ww_offer(uuid, bigint[], integer, bigint[], integer), public.ww_answer(bigint, boolean) to authenticated;
