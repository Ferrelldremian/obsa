-- =====================================================================
-- DREX update 013: fewer Mythics, easier forge, game-only quests,
-- achievements, player status and owner-only admin tools.
-- Paste the whole file into Supabase > SQL Editor and press Run.
-- Safe to run more than once. Needs 012 first.
-- =====================================================================

-- ---------- 1. skin rarities: one Mythic per card, more Commons and Rares ----------
-- skin number (the end of the id) -> rarity
--   common 1 3 9 10 17 18 · rare 2 4 11 12 19 20 21 · epic 5 6 13 14 22 · legendary 7 15 16 23 24 · mythic 8
update public.ww_skins s set
  rarity = x.rar,
  value  = case x.rar when 'common' then 100 when 'rare' then 350 when 'epic' then 1200 when 'legendary' then 4500 else 15000 end
from (select id, case
        when n in (1,3,9,10,17,18) then 'common'
        when n in (2,4,11,12,19,20,21) then 'rare'
        when n in (5,6,13,14,22) then 'epic'
        when n in (7,15,16,23,24) then 'legendary'
        else 'mythic' end as rar
      from (select id, (regexp_match(id, '-(\d+)$'))[1]::int as n from public.ww_skins where maker is null) q) x
where s.id = x.id;

-- ---------- 2. easier forge ----------
-- trade-up: 4 skins of one rarity (was 5)
create or replace function public.ww_tradeup(items bigint[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare rars text[]; nxt text; sk text; item bigint; n integer;
begin
  if array_length(items, 1) <> 4 then raise exception 'pick exactly 4 skins'; end if;
  select count(*), array_agg(distinct s.rarity) into n, rars from public.ww_items i join public.ww_skins s on s.id = i.skin_id
   where i.id = any(items) and i.user_id = auth.uid() and not i.listed;
  if n <> 4 then raise exception 'those skins aren''t all yours'; end if;
  if array_length(rars, 1) <> 1 then raise exception 'all 4 must be the same rarity'; end if;
  nxt := case rars[1] when 'common' then 'rare' when 'rare' then 'epic' when 'epic' then 'legendary' when 'legendary' then 'mythic' else null end;
  if nxt is null then raise exception 'that rarity can''t be traded up'; end if;
  perform public.ww_burn(items);
  select id into sk from public.ww_skins where rarity = nxt and maker is null order by random() limit 1;
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into item;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('item', item, 'skin', sk);
end $$;

-- upgrader: better odds (up to 90%)
create or replace function public.ww_upgrade(item bigint, target text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v1 integer; v2 integer; chance double precision; won boolean; newi bigint;
begin
  select s.value into v1 from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.id = item and i.user_id = auth.uid() and not i.listed;
  if v1 is null then raise exception 'not yours'; end if;
  select value into v2 from public.ww_skins where id = target;
  if v2 is null or v2 <= v1 then raise exception 'pick a skin worth more than yours'; end if;
  chance := least(0.9, 1.2 * v1::double precision / v2);
  won := random() < chance;
  perform public.ww_burn(array[item]);
  if won then insert into public.ww_items (user_id, skin_id) values (auth.uid(), target) returning id into newi; end if;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('won', won, 'chance', chance, 'item', newi);
end $$;

-- ---------- 3. the owner (you) and player status ----------
create table if not exists public.drex_owner (id uuid primary key references public.profiles(id) on delete cascade, one boolean not null default true unique);
-- the owner is the first admin account; every other admin becomes a normal player
insert into public.drex_owner (id)
select id from public.profiles where is_admin order by created_at limit 1
on conflict do nothing;
update public.profiles set is_admin = (id = (select id from public.drex_owner limit 1)) where is_admin or id = (select id from public.drex_owner limit 1);
alter table public.drex_owner enable row level security;
drop policy if exists "owner read" on public.drex_owner;
create policy "owner read" on public.drex_owner for select to authenticated using (true);
revoke insert, update, delete on public.drex_owner from authenticated, anon;

create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.drex_owner where id = auth.uid()) $$;

alter table public.profiles add column if not exists status text;
alter table public.profiles add column if not exists last_seen timestamptz;
create or replace function public.set_status(s text) returns void
language sql security definer set search_path = public as $$
  update public.profiles set status = left(coalesce(s, ''), 40), last_seen = now() where id = auth.uid() $$;

-- ---------- 4. every game played is logged (quests and achievements are worked out from this) ----------
create table if not exists public.game_plays (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  game       text not null check (char_length(game) between 1 and 20),
  score      integer not null default 0,
  won        boolean,
  pb         boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists game_plays_user on public.game_plays (user_id, created_at desc);
alter table public.game_plays enable row level security;
drop policy if exists "plays read own" on public.game_plays;
create policy "plays read own" on public.game_plays for select to authenticated using (user_id = auth.uid() or public.is_owner());
revoke insert, update, delete on public.game_plays from authenticated, anon;

-- solo games: keeps your best and logs the run (at most one run every 3 seconds counts)
create or replace function public.submit_score(g text, s integer) returns integer
language plpgsql security definer set search_path = public as $$
declare old integer; b integer;
begin
  if auth.uid() is null or s < 0 or s >= 10000000 then return 0; end if;
  if exists (select 1 from public.game_plays where user_id = auth.uid() and created_at > now() - interval '3 seconds') then
    select best into b from public.arcade_scores where user_id = auth.uid() and game = g; return coalesce(b, 0);
  end if;
  select best into old from public.arcade_scores where user_id = auth.uid() and game = g;
  insert into public.arcade_scores (user_id, game, best) values (auth.uid(), g, s)
  on conflict (user_id, game) do update set best = greatest(public.arcade_scores.best, excluded.best),
    updated_at = case when excluded.best > public.arcade_scores.best then now() else public.arcade_scores.updated_at end
  returning best into b;
  insert into public.game_plays (user_id, game, score, pb) values (auth.uid(), g, s, old is not null and s > old);
  return b;
end $$;
revoke all on function public.submit_score(text, integer) from public, anon;
grant execute on function public.submit_score(text, integer) to authenticated;

-- 2-player games and Werewolf X: log a finished game and whether you won
create or replace function public.log_play(g text, did_win boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return; end if;
  if exists (select 1 from public.game_plays where user_id = auth.uid() and game = g and created_at > now() - interval '20 seconds') then return; end if;
  insert into public.game_plays (user_id, game, won) values (auth.uid(), g, did_win);
end $$;

-- ---------- 5. daily quests (games only) ----------
create table if not exists public.quest_claims (
  user_id uuid not null references public.profiles(id) on delete cascade,
  day     date not null default current_date,
  quest   text not null,
  primary key (user_id, day, quest)
);
alter table public.quest_claims enable row level security;
drop policy if exists "quests read own" on public.quest_claims;
create policy "quests read own" on public.quest_claims for select to authenticated using (user_id = auth.uid());
revoke insert, update, delete on public.quest_claims from authenticated, anon;

create or replace function public.quest_state() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare u uuid := auth.uid(); t timestamptz := date_trunc('day', now()); r jsonb := '[]'::jsonb;
  ww int; wwin int; solo int; kinds int; pbs int; duo int; gap int;
begin
  if u is null then return r; end if;
  select count(*) filter (where game = 'wolfx'), count(*) filter (where game = 'wolfx' and won),
         count(*) filter (where won is null), count(distinct game), count(*) filter (where pb),
         count(*) filter (where won is not null and game <> 'wolfx'), coalesce(max(score) filter (where game = 'gap'), 0)
    into ww, wwin, solo, kinds, pbs, duo, gap
    from public.game_plays where user_id = u and created_at >= t;
  r := jsonb_build_array(
    jsonb_build_object('id','ww_play','name','Play 2 games of Werewolf X','goal',2,'have',ww,'reward',150),
    jsonb_build_object('id','ww_win','name','Win a game of Werewolf X','goal',1,'have',wwin,'reward',250),
    jsonb_build_object('id','solo5','name','Finish 5 solo games','goal',5,'have',solo,'reward',100),
    jsonb_build_object('id','duo2','name','Finish 2 two-player games','goal',2,'have',duo,'reward',150),
    jsonb_build_object('id','variety','name','Play 3 different games','goal',3,'have',kinds,'reward',150),
    jsonb_build_object('id','pb','name','Beat one of your best scores','goal',1,'have',pbs,'reward',200),
    jsonb_build_object('id','gap','name','Score 1,500 in Gap Runner','goal',1500,'have',gap,'reward',150));
  return (select jsonb_agg(q || jsonb_build_object('claimed', exists (select 1 from public.quest_claims c where c.user_id = u and c.day = current_date and c.quest = q->>'id')))
          from jsonb_array_elements(r) q);
end $$;

create or replace function public.quest_claim(qid text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare q jsonb; w public.wallets;
begin
  select x into q from jsonb_array_elements(public.quest_state()) x where x->>'id' = qid;
  if q is null then raise exception 'no such quest'; end if;
  if (q->>'have')::int < (q->>'goal')::int then raise exception 'not done yet'; end if;
  insert into public.quest_claims (user_id, quest) values (auth.uid(), qid);
  w := public.wallet_me();
  update public.wallets set cash = cash + (q->>'reward')::int, updated_at = now() where user_id = auth.uid() returning * into w;
  return jsonb_build_object('cash', w.cash, 'reward', (q->>'reward')::int);
exception when unique_violation then raise exception 'already claimed';
end $$;

-- the old missions for posting, stories, messages and gifts no longer pay
create or replace function public.mission_claim(mid text) returns public.wallets
language plpgsql security definer set search_path = public as $$
begin raise exception 'missions moved to the Missions app'; end $$;

-- ---------- 6. achievements (once each) ----------
create table if not exists public.ach_claims (
  user_id uuid not null references public.profiles(id) on delete cascade,
  ach     text not null,
  at      timestamptz not null default now(),
  primary key (user_id, ach)
);
alter table public.ach_claims enable row level security;
drop policy if exists "ach read" on public.ach_claims;
create policy "ach read" on public.ach_claims for select to authenticated using (true);
revoke insert, update, delete on public.ach_claims from authenticated, anon;

create or replace function public.ach_state(who uuid default null) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare u uuid := coalesce(who, auth.uid()); o uuid := (select id from public.drex_owner limit 1);
  ww int; wwin int; pbs int; kinds int; items int; myth int; beat int; duowin int; solo int;
begin
  if u is null then return '[]'::jsonb; end if;
  select count(*) filter (where game = 'wolfx'), count(*) filter (where game = 'wolfx' and won), count(*) filter (where pb),
         count(distinct game), count(*) filter (where won and game <> 'wolfx'), count(*) filter (where won is null)
    into ww, wwin, pbs, kinds, duowin, solo from public.game_plays where user_id = u;
  select count(*), count(*) filter (where s.rarity = 'mythic') into items, myth from public.ww_items i join public.ww_skins s on s.id = i.skin_id where i.user_id = u;
  select count(*) into beat from public.arcade_scores a join public.arcade_scores b on b.game = a.game and b.user_id = o
   where a.user_id = u and u <> o and a.best > b.best;
  return (select jsonb_agg(a || jsonb_build_object('claimed', exists (select 1 from public.ach_claims c where c.user_id = u and c.ach = a->>'id'))) from jsonb_array_elements(jsonb_build_array(
    jsonb_build_object('id','ww_first_win','name','First blood','desc','Win your first game of Werewolf X','goal',1,'have',wwin,'reward',500),
    jsonb_build_object('id','ww_10','name','Regular','desc','Play 10 games of Werewolf X','goal',10,'have',ww,'reward',400),
    jsonb_build_object('id','ww_wins_10','name','Pack leader','desc','Win 10 games of Werewolf X','goal',10,'have',wwin,'reward',1000),
    jsonb_build_object('id','beat_owner','name','Beat Drex','desc','Get a higher best score than Drex in any game','goal',1,'have',beat,'reward',1500),
    jsonb_build_object('id','pb_5','name','Getting better','desc','Beat your own best score 5 times','goal',5,'have',pbs,'reward',300),
    jsonb_build_object('id','solo_25','name','Arcade rat','desc','Finish 25 solo games','goal',25,'have',solo,'reward',400),
    jsonb_build_object('id','duo_wins_5','name','Rival','desc','Win 5 two-player games','goal',5,'have',duowin,'reward',500),
    jsonb_build_object('id','all_games','name','Try everything','desc','Play 12 different games','goal',12,'have',kinds,'reward',800),
    jsonb_build_object('id','skins_25','name','Collector','desc','Own 25 skins','goal',25,'have',items,'reward',600),
    jsonb_build_object('id','mythic','name','Mythic','desc','Own a Mythic skin','goal',1,'have',myth,'reward',2000))) a);
end $$;
revoke all on function public.ach_state(uuid) from public, anon;

create or replace function public.ach_claim(aid text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare a jsonb; w public.wallets;
begin
  select x into a from jsonb_array_elements(public.ach_state(null)) x where x->>'id' = aid;
  if a is null then raise exception 'no such achievement'; end if;
  if (a->>'have')::int < (a->>'goal')::int then raise exception 'not done yet'; end if;
  insert into public.ach_claims (user_id, ach) values (auth.uid(), aid);
  w := public.wallet_me();
  update public.wallets set cash = cash + (a->>'reward')::int, updated_at = now() where user_id = auth.uid() returning * into w;
  return jsonb_build_object('cash', w.cash, 'reward', (a->>'reward')::int);
exception when unique_violation then raise exception 'already claimed';
end $$;

-- ---------- 7. admin tools (owner only) ----------
create or replace function public.admin_players(q text default '') returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  return coalesce((select jsonb_agg(row_to_json(x) order by x.last_seen desc nulls last) from (
    select p.id, p.username, p.name, p.banned, p.status, p.last_seen, p.created_at,
           coalesce(w.cash, 0) as cash,
           (select count(*) from public.ww_items i where i.user_id = p.id) as skins,
           (select count(*) from public.game_plays g where g.user_id = p.id) as plays,
           (select count(*) from public.game_plays g where g.user_id = p.id and g.game = 'wolfx' and g.won) as ww_wins
      from public.profiles p left join public.wallets w on w.user_id = p.id
     where q = '' or p.username ilike '%' || q || '%' or p.name ilike '%' || q || '%'
     limit 200) x), '[]'::jsonb);
end $$;

create or replace function public.admin_cash(target uuid, amount bigint, mode text) returns bigint
language plpgsql security definer set search_path = public as $$
declare c bigint;
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  insert into public.wallets (user_id) values (target) on conflict do nothing;
  update public.wallets set cash = greatest(0, case mode when 'set' then amount when 'add' then cash + amount else cash end), updated_at = now()
   where user_id = target returning cash into c;
  return c;
end $$;

create or replace function public.admin_items(target uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'skin', i.skin_id, 'listed', i.listed) order by i.id desc) from public.ww_items i where i.user_id = target), '[]'::jsonb);
end $$;

create or replace function public.admin_give_skin(target uuid, skin text) returns bigint
language plpgsql security definer set search_path = public as $$
declare item bigint;
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  insert into public.ww_items (user_id, skin_id) values (target, skin) returning id into item;
  return item;
end $$;

create or replace function public.admin_take_skin(item bigint) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  delete from public.ww_items where id = item returning user_id into uid;
  if uid is not null then perform public.ww_fix_loadout(uid); end if;
end $$;

create or replace function public.admin_ban(target uuid, ban boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  if target = auth.uid() then raise exception 'you can''t ban yourself'; end if;
  update public.profiles set banned = ban where id = target;
end $$;

-- banned players can't spend or earn
create or replace function public.ww_take_cash(amount bigint) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets;
begin
  if exists (select 1 from public.profiles where id = auth.uid() and banned) then raise exception 'your account is banned'; end if;
  w := public.wallet_me();
  if amount < 0 or w.cash < amount then raise exception 'not enough CC'; end if;
  update public.wallets set cash = cash - amount, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
end $$;
revoke execute on function public.ww_take_cash(bigint) from public, anon, authenticated;

grant execute on function public.is_owner(), public.set_status(text), public.log_play(text, boolean), public.quest_state(), public.quest_claim(text),
  public.ach_state(uuid), public.ach_claim(text), public.admin_players(text), public.admin_cash(uuid, bigint, text), public.admin_items(uuid),
  public.admin_give_skin(uuid, text), public.admin_take_skin(bigint), public.admin_ban(uuid, boolean), public.ww_tradeup(bigint[]), public.ww_upgrade(bigint, text) to authenticated;

-- check: should show 29 mythic skins and your account as the owner
select (select count(*) from public.ww_skins where rarity = 'mythic') as mythics,
       (select username from public.profiles where id = (select id from public.drex_owner limit 1)) as owner;
