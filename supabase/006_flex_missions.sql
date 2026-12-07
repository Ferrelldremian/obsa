-- =====================================================================
-- DREX 006: profile flex items, daily missions + streaks, Gap Runner
-- ghosts and weekly board, admin helpers.
-- Run after 005_phone_plus.sql. Safe to run more than once.
-- =====================================================================

-- ---------- profile flex: frames, badges and name colours in Cove Mart ----------
alter table public.shop_items drop constraint if exists shop_items_kind_check;
alter table public.shop_items add constraint shop_items_kind_check check (kind in ('gift','wall','case','frame','badge','color'));
insert into public.shop_items (id, kind, price) values
  ('frame-fire','frame',8000), ('frame-ice','frame',8000), ('frame-gold','frame',15000), ('frame-rainbow','frame',25000),
  ('badge-flag','badge',3000), ('badge-wolf','badge',5000), ('badge-bolt','badge',5000), ('badge-goat','badge',12000),
  ('color-pink','color',4000), ('color-cyan','color',4000), ('color-lime','color',4000), ('color-gold','color',10000)
on conflict (id) do update set kind = excluded.kind, price = excluded.price;

-- everyone's equipped flex, for showing next to names (only the equip column, no money)
create or replace function public.flex_of(uids uuid[])
returns table (user_id uuid, equip jsonb)
language sql stable security definer set search_path = public as $$
  select w.user_id, w.equip from public.wallets w where w.user_id = any(uids) and auth.uid() is not null $$;
grant execute on function public.flex_of(uuid[]) to authenticated;

-- the current richest player gets a crown
create or replace function public.richest_id() returns uuid
language sql stable security definer set search_path = public as $$
  select w.user_id from public.wallets w join public.profiles p on p.id = w.user_id where not p.banned order by w.cash desc limit 1 $$;
grant execute on function public.richest_id() to authenticated;

-- ---------- daily missions and streaks ----------
alter table public.wallets add column if not exists streak integer not null default 0;
alter table public.wallets add column if not exists streak_day date;

create table if not exists public.mission_claims (
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  day     date not null default current_date,
  mission text not null,
  primary key (user_id, day, mission)
);
alter table public.mission_claims enable row level security;
drop policy if exists "missions read own" on public.mission_claims;
create policy "missions read own" on public.mission_claims for select to authenticated using (user_id = auth.uid());
revoke insert, update, delete on public.mission_claims from authenticated, anon;

-- rewards are set here, not by the browser; each mission can be claimed once a day
create or replace function public.mission_claim(mid text) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; reward integer;
begin
  w := public.wallet_me();
  reward := case mid when 'ww_play' then 500 when 'ww_win' then 1000 when 'gap_run' then 500 when 'gap_near' then 1000
                     when 'post' then 800 when 'story' then 600 when 'msg' then 300 when 'gift' then 700 when 'all' then 2500 else 0 end;
  if reward = 0 then raise exception 'no such mission'; end if;
  insert into public.mission_claims (user_id, mission) values (auth.uid(), mid);   -- fails if already claimed today
  update public.wallets set cash = cash + reward, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
exception when unique_violation then raise exception 'already claimed';
end $$;

-- one check-in a day; a streak pays more each day up to 7
create or replace function public.streak_checkin() returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; s integer;
begin
  w := public.wallet_me();
  if w.streak_day = current_date then return w; end if;
  s := case when w.streak_day = current_date - 1 then w.streak + 1 else 1 end;
  update public.wallets set streak = s, streak_day = current_date, cash = cash + 500 * least(s, 7), updated_at = now()
  where user_id = auth.uid() returning * into w;
  return w;
end $$;
grant execute on function public.mission_claim(text), public.streak_checkin() to authenticated;

-- ---------- Gap Runner: ghosts and a weekly board ----------
alter table public.scores add column if not exists ghost jsonb;
alter table public.scores drop constraint if exists scores_ghost_size;
alter table public.scores add constraint scores_ghost_size check (ghost is null or pg_column_size(ghost) < 60000);

create or replace function public.gap_board(period text default 'all', lim integer default 20)
returns table (id uuid, user_id uuid, username text, avatar_path text, score integer, has_ghost boolean, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select * from (
    select distinct on (s.user_id) s.id, s.user_id, p.username, p.avatar_path, s.score, s.ghost is not null, s.created_at
    from public.scores s join public.profiles p on p.id = s.user_id
    where not p.banned and auth.uid() is not null
      and (period <> 'week' or s.created_at >= date_trunc('week', now()))
    order by s.user_id, s.score desc
  ) best order by score desc limit least(lim, 100) $$;

create or replace function public.gap_ghost(sid uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select s.ghost from public.scores s join public.profiles p on p.id = s.user_id where s.id = sid and not p.banned and auth.uid() is not null $$;
grant execute on function public.gap_board(text, integer), public.gap_ghost(uuid) to authenticated;

-- ---------- admin helpers ----------
create or replace function public.admin_users(q text default '', lim integer default 40)
returns table (id uuid, username text, name text, avatar_path text, banned boolean, is_admin boolean, created_at timestamptz, posts bigint, reports bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
    select p.id, p.username, p.name, p.avatar_path, p.banned, p.is_admin, p.created_at,
      (select count(*) from public.posts x where x.user_id = p.id),
      (select count(*) from public.reports r where not r.resolved and (r.user_id = p.id or r.post_id in (select x.id from public.posts x where x.user_id = p.id)))
    from public.profiles p
    where q = '' or p.username ilike '%' || q || '%' or p.name ilike '%' || q || '%'
    order by p.created_at desc limit least(lim, 200);
end $$;
grant execute on function public.admin_users(text, integer) to authenticated;
