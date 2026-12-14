-- =====================================================================
-- DREX update 014: casino games (Plinko, Blackjack, Roulette) with pretend CC,
-- a "post to Home" choice for posts, Card Flip, wild cards and new case odds. Paste into Supabase > SQL Editor, Run.
-- Safe to run more than once. Needs 013 first.
-- =====================================================================

-- ---------- 1. posts: Home feed or profile only ----------
alter table public.posts add column if not exists home boolean not null default true;
-- the owner's existing posts stay on their profile only
update public.posts set home = false where user_id = (select id from public.drex_owner limit 1);

-- ---------- 2. Plinko: 12 rows, the ball's path is rolled here ----------
create or replace function public.casino_plinko(bet integer, risk text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare path int[] := '{}'; slot int := 0; m numeric; w public.wallets; i int; b int;
  lowm numeric[] := array[8,3,1.6,1.3,1.1,0.9,0.5,0.9,1.1,1.3,1.6,3,8];
  highm numeric[] := array[60,16,5,2,1,0.4,0.3,0.4,1,2,5,16,60];
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  if risk not in ('low','high') then raise exception 'pick low or high risk'; end if;
  w := public.ww_take_cash(bet);
  for i in 1..12 loop b := (random() < 0.5)::int; path := path || b; slot := slot + b; end loop;
  m := case risk when 'low' then lowm[slot + 1] else highm[slot + 1] end;
  update public.wallets set cash = cash + floor(bet * m), updated_at = now() where user_id = auth.uid() returning * into w;
  return jsonb_build_object('path', path, 'slot', slot, 'mult', m, 'win', floor(bet * m), 'cash', w.cash);
end $$;

-- ---------- 3. Roulette: one European wheel (0-36) ----------
create or replace function public.casino_roulette(bet integer, pick text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n int := floor(random() * 37); red boolean; pay int := 0; w public.wallets;
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  red := n in (1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36);
  if pick not in ('red','black','even','odd','low','high') and pick !~ '^([0-9]|[12][0-9]|3[0-6])$' then raise exception 'bad bet'; end if;
  w := public.ww_take_cash(bet);
  pay := case
    when pick ~ '^[0-9]+$' then case when n = pick::int then bet * 36 else 0 end
    when n = 0 then 0
    when pick = 'red' and red then bet * 2 when pick = 'black' and not red then bet * 2
    when pick = 'even' and n % 2 = 0 then bet * 2 when pick = 'odd' and n % 2 = 1 then bet * 2
    when pick = 'low' and n <= 18 then bet * 2 when pick = 'high' and n >= 19 then bet * 2
    else 0 end;
  if pay > 0 then update public.wallets set cash = cash + pay, updated_at = now() where user_id = auth.uid() returning * into w; end if;
  return jsonb_build_object('n', n, 'red', red, 'win', pay, 'cash', w.cash);
end $$;

-- ---------- 4. Blackjack: the deck and the dealer's hidden card stay on the server ----------
create table if not exists public.casino_bj (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  bet     integer not null,
  deck    int[] not null,
  player  int[] not null,
  dealer  int[] not null,
  done    boolean not null default false
);
alter table public.casino_bj enable row level security;
revoke all on public.casino_bj from authenticated, anon;

create or replace function public.bj_total(h int[]) returns int
language plpgsql immutable as $$
declare t int := 0; aces int := 0; c int; v int;
begin
  foreach c in array h loop v := c % 13 + 1; if v = 1 then aces := aces + 1; t := t + 11; elsif v >= 10 then t := t + 10; else t := t + v; end if; end loop;
  while t > 21 and aces > 0 loop t := t - 10; aces := aces - 1; end loop;
  return t;
end $$;

create or replace function public.bj_view(g public.casino_bj, result text, win int, cash bigint) returns jsonb
language sql stable as $$
  select jsonb_build_object('bet', g.bet, 'player', g.player, 'ptotal', public.bj_total(g.player),
    'dealer', case when g.done then g.dealer else array[g.dealer[1]] end,
    'dtotal', case when g.done then public.bj_total(g.dealer) else public.bj_total(array[g.dealer[1]]) end,
    'done', g.done, 'result', result, 'win', win, 'cash', cash, 'canDouble', not g.done and array_length(g.player, 1) = 2) $$;

-- finishes the hand: dealer draws to 17, then pays out
create or replace function public.bj_finish(uid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare g public.casino_bj; p int; d int; res text; pay int := 0; w public.wallets;
begin
  select * into g from public.casino_bj where user_id = uid;
  p := public.bj_total(g.player);
  if p <= 21 then
    while public.bj_total(g.dealer) < 17 loop g.dealer := g.dealer || g.deck[1]; g.deck := g.deck[2:]; end loop;
  end if;
  d := public.bj_total(g.dealer);
  if p > 21 then res := 'bust';
  elsif p = 21 and array_length(g.player, 1) = 2 and not (d = 21 and array_length(g.dealer, 1) = 2) then res := 'blackjack'; pay := g.bet * 5 / 2;
  elsif d > 21 or p > d then res := 'win'; pay := g.bet * 2;
  elsif p = d then res := 'push'; pay := g.bet;
  else res := 'lose'; end if;
  g.done := true;
  update public.casino_bj set dealer = g.dealer, deck = g.deck, done = true where user_id = uid;
  if pay > 0 then update public.wallets set cash = cash + pay, updated_at = now() where user_id = uid; end if;
  select * into w from public.wallets where user_id = uid;
  return public.bj_view(g, res, pay, w.cash);
end $$;
revoke all on function public.bj_finish(uuid) from public, anon, authenticated;

create or replace function public.bj_start(bet integer) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d int[]; g public.casino_bj; w public.wallets;
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  if exists (select 1 from public.casino_bj where user_id = auth.uid() and not done) then raise exception 'finish your current hand first'; end if;
  w := public.ww_take_cash(bet);
  select array_agg(c order by random()) into d from generate_series(0, 51) c;
  insert into public.casino_bj (user_id, bet, deck, player, dealer, done) values (auth.uid(), bet, d[5:], array[d[1], d[3]], array[d[2], d[4]], false)
  on conflict (user_id) do update set bet = excluded.bet, deck = excluded.deck, player = excluded.player, dealer = excluded.dealer, done = false
  returning * into g;
  if public.bj_total(g.player) = 21 then return public.bj_finish(auth.uid()); end if;
  return public.bj_view(g, null, 0, w.cash);
end $$;

create or replace function public.bj_act(act text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare g public.casino_bj; w public.wallets;
begin
  select * into g from public.casino_bj where user_id = auth.uid() and not done;
  if g is null then raise exception 'no hand in play'; end if;
  if act = 'double' then
    if array_length(g.player, 1) <> 2 then raise exception 'you can only double on your first two cards'; end if;
    w := public.ww_take_cash(g.bet);
    update public.casino_bj set bet = bet * 2, player = player || deck[1], deck = deck[2:] where user_id = auth.uid();
    return public.bj_finish(auth.uid());
  elsif act = 'hit' then
    update public.casino_bj set player = player || deck[1], deck = deck[2:] where user_id = auth.uid() returning * into g;
    if public.bj_total(g.player) >= 21 then return public.bj_finish(auth.uid()); end if;
    select * into w from public.wallets where user_id = auth.uid();
    return public.bj_view(g, null, 0, w.cash);
  elsif act = 'stand' then return public.bj_finish(auth.uid());
  elsif act = 'state' then select * into w from public.wallets where user_id = auth.uid(); return public.bj_view(g, null, 0, w.cash);
  else raise exception 'hit, stand or double'; end if;
end $$;

grant execute on function public.casino_plinko(integer, text), public.casino_roulette(integer, text), public.bj_start(integer), public.bj_act(text) to authenticated;


-- =====================================================================
-- Card Flip and wild cards
--   Flip: give one skin, get a random skin. It can land higher, the same or lower rarity
--   (up 20%, same 45%, down 35%; Mythics can't go up; Commons: up 25%, same 55%, LOST 20%). 1 in 8 flips drops a wild card.
--   Wild cards (from flips, and 1 in 20 cases), each for one rarity:
--     single  - any skin for 1 character          (40%)
--     trio    - any skin for one of 3 characters  (30%, special)
--     team    - any wolf-team or village-team card (20%, special)
--     any     - any character at all               (10%, special)
-- =====================================================================
create table if not exists public.ww_wilds (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  rarity     text not null check (rarity in ('common','rare','epic','legendary','mythic')),
  role       text,
  created_at timestamptz not null default now()
);
alter table public.ww_wilds add column if not exists kind text not null default 'single';
alter table public.ww_wilds add column if not exists roles text[];
alter table public.ww_wilds add column if not exists label text;
update public.ww_wilds set roles = array[role] where roles is null and role is not null;
update public.ww_wilds set kind = 'any' where roles is null;
create index if not exists ww_wilds_user on public.ww_wilds (user_id);
alter table public.ww_wilds enable row level security;
drop policy if exists "wilds read own" on public.ww_wilds;
create policy "wilds read own" on public.ww_wilds for select to authenticated using (user_id = auth.uid() or public.is_owner());
revoke insert, update, delete on public.ww_wilds from authenticated, anon;

drop function if exists public.ww_give_wild(uuid, text);
create or replace function public.ww_give_wild(uid uuid, rar text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r double precision := random(); k text; rs text[]; lb text; wid bigint;
  wolves text[] := array['werewolf','alpha-wolf','dream-wolf','minion','giant-wolf','mystic-wolf','squire'];
begin
  if r < 0.4 then k := 'single'; select array_agg(x) into rs from (select x from (select distinct role x from public.ww_skins where maker is null) d order by random() limit 1) q;
  elsif r < 0.7 then k := 'trio'; select array_agg(x) into rs from (select x from (select distinct role x from public.ww_skins where maker is null) d order by random() limit 3) q;
  elsif r < 0.9 then k := 'team';
    if random() < 0.5 then rs := wolves; lb := 'Wolf team';
    else select array_agg(distinct role) into rs from public.ww_skins where maker is null and role <> all(wolves); lb := 'Village team'; end if;
  else k := 'any'; end if;
  insert into public.ww_wilds (user_id, rarity, kind, roles, label, role) values (uid, rar, k, rs, lb, case when k = 'single' then rs[1] end) returning id into wid;
  return jsonb_build_object('id', wid, 'rarity', rar, 'kind', k, 'roles', rs, 'label', lb);
end $$;
revoke all on function public.ww_give_wild(uuid, text) from public, anon, authenticated;

create or replace function public.ww_flip(item bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare rar text; old text; nr text; sk text; newi bigint; wild jsonb; x double precision := random();
  ord text[] := array['common','rare','epic','legendary','mythic']; i int;
begin
  select s.rarity, s.id into rar, old from public.ww_items i join public.ww_skins s on s.id = i.skin_id
   where i.id = item and i.user_id = auth.uid() and not i.listed and s.maker is null;
  if rar is null then raise exception 'pick one of your skins (not a signature or a listed one)'; end if;
  i := array_position(ord, rar);
  -- a Common can be lost: 20% of Common flips give nothing back
  if i = 1 and x >= 0.80 then perform public.ww_burn(array[item]); perform public.ww_fix_loadout(auth.uid()); return jsonb_build_object('lost', true, 'from', rar); end if;
  nr := case when i = 1 then (case when x < 0.25 then ord[2] else ord[1] end)
             when i = 5 then (case when x < 0.40 then ord[4] else ord[5] end)
             else (case when x < 0.20 then ord[i + 1] when x < 0.65 then ord[i] else ord[i - 1] end) end;
  perform public.ww_burn(array[item]);
  select id into sk from public.ww_skins where rarity = nr and maker is null and id <> old order by random() limit 1;
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into newi;
  if random() < 0.125 then wild := public.ww_give_wild(auth.uid(), nr); end if;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('item', newi, 'skin', sk, 'from', rar, 'to', nr, 'wild', wild);
end $$;

create or replace function public.ww_use_wild(wild bigint, skin text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare w public.ww_wilds; s public.ww_skins; newi bigint;
begin
  select * into w from public.ww_wilds where id = wild and user_id = auth.uid();
  if w is null then raise exception 'that wild card isn''t yours'; end if;
  select * into s from public.ww_skins where id = skin and maker is null;
  if s is null or s.rarity <> w.rarity then raise exception 'pick a % skin', w.rarity; end if;
  if w.roles is not null and not (s.role = any(w.roles)) then raise exception 'this wild card doesn''t work on that character'; end if;
  delete from public.ww_wilds where id = wild;
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), skin) returning id into newi;
  return jsonb_build_object('item', newi, 'skin', skin);
end $$;

-- case odds, spread more evenly
create or replace function public.ww_roll(case_id text) returns text
language plpgsql security definer set search_path = public as $$
declare r double precision := random() * 100; rar text;
begin
  if case_id = 'wolf' then rar := case when r < 50 then 'common' when r < 78 then 'rare' when r < 92 then 'epic' when r < 98 then 'legendary' else 'mythic' end;
  elsif case_id = 'moon' then rar := case when r < 25 then 'common' when r < 55 then 'rare' when r < 80 then 'epic' when r < 94 then 'legendary' else 'mythic' end;
  elsif case_id = 'alpha' then rar := case when r < 25 then 'rare' when r < 60 then 'epic' when r < 88 then 'legendary' else 'mythic' end;
  elsif case_id = 'eclipse' then
    rar := case when r < 35 then 'rare' when r < 67 then 'epic' when r < 90 then 'legendary' else 'mythic' end;
    return (select id from public.ww_skins where rarity = rar and fx is not null and maker is null order by random() limit 1);
  else raise exception 'no such case'; end if;
  return (select id from public.ww_skins where rarity = rar and maker is null order by random() limit 1);
end $$;
revoke execute on function public.ww_roll(text) from public, anon, authenticated;

create or replace function public.ww_open_case(case_id text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare price integer; sk text; item bigint; w public.wallets; wild jsonb;
begin
  price := case case_id when 'wolf' then 300 when 'moon' then 900 when 'alpha' then 2500 when 'eclipse' then 1500 else null end;
  if price is null then raise exception 'no such case'; end if;
  w := public.ww_take_cash(price);
  sk := public.ww_roll(case_id);
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into item;
  if random() < 0.05 then wild := public.ww_give_wild(auth.uid(), (select rarity from public.ww_skins where id = sk)); end if;
  return jsonb_build_object('item', item, 'skin', sk, 'cash', w.cash, 'wild', wild);
end $$;

grant execute on function public.ww_flip(bigint), public.ww_use_wild(bigint, text), public.ww_open_case(text) to authenticated;
-- 3-card packs: three skins at once, a bit cheaper than three cases
create or replace function public.ww_open_pack(pack_id text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare price integer; base text; w public.wallets; sk text; out jsonb := '[]'::jsonb; i int; item bigint;
begin
  price := case pack_id when 'wolf' then 750 when 'moon' then 2200 when 'alpha' then 6000 else null end;
  if price is null then raise exception 'no such pack'; end if;
  w := public.ww_take_cash(price);
  for i in 1..3 loop
    sk := public.ww_roll(pack_id);
    insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into item;
    out := out || jsonb_build_object('item', item, 'skin', sk);
  end loop;
  return jsonb_build_object('cards', out, 'cash', w.cash);
end $$;
grant execute on function public.ww_open_pack(text) to authenticated;

select 'casino, flip and packs ready' as ok;
