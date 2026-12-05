-- =====================================================================
-- DREX update 2: game leaderboard, 24-hour stories, blocking
-- Run AFTER schema.sql. Paste into Supabase → SQL Editor → New query → Run.
-- Safe to run more than once.
-- =====================================================================

-- ---------- blocking ----------
create table if not exists public.blocks (
  blocker    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  blocked    uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker, blocked),
  check (blocker <> blocked)
);
alter table public.blocks enable row level security;

create or replace function public.blocked_between(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.blocks where (blocker = a and blocked = b) or (blocker = b and blocked = a)) $$;

-- blocking someone removes follows in both directions
create or replace function public.on_block() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.follows where (follower = new.blocker and followee = new.blocked) or (follower = new.blocked and followee = new.blocker);
  return new;
end $$;
drop trigger if exists blocks_cleanup on public.blocks;
create trigger blocks_cleanup after insert on public.blocks for each row execute function public.on_block();

-- people who blocked each other can't see each other's posts or message each other
create or replace function public.can_see(author uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
       author = auth.uid()
    or public.is_admin()
    or (not public.is_banned(author) and not public.blocked_between(auth.uid(), author) and (
          not (select is_private from public.profiles where id = author)
       or exists (select 1 from public.follows f where f.follower = auth.uid() and f.followee = author and f.status = 'accepted'))))
$$;
create or replace function public.mutual(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select not public.blocked_between(a, b)
     and exists (select 1 from public.follows where follower = a and followee = b and status = 'accepted')
     and exists (select 1 from public.follows where follower = b and followee = a and status = 'accepted') $$;

drop policy if exists "blocks read" on public.blocks;
drop policy if exists "blocks add" on public.blocks;
drop policy if exists "blocks remove" on public.blocks;
create policy "blocks read"   on public.blocks for select to authenticated using (blocker = auth.uid());
create policy "blocks add"    on public.blocks for insert to authenticated with check (blocker = auth.uid());
create policy "blocks remove" on public.blocks for delete to authenticated using (blocker = auth.uid());
drop policy if exists "follows add" on public.follows;
create policy "follows add" on public.follows for insert to authenticated
  with check (follower = auth.uid() and not public.is_banned(auth.uid()) and not public.blocked_between(auth.uid(), followee));

-- ---------- 24-hour stories ----------
create table if not exists public.stories (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  media_path text not null,
  media_type text not null check (media_type in ('image','video')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '24 hours'
);
create index if not exists stories_user on public.stories (user_id, created_at desc);
alter table public.stories enable row level security;

create table if not exists public.story_views (
  story_id   uuid not null references public.stories(id) on delete cascade,
  viewer     uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (story_id, viewer)
);
alter table public.story_views enable row level security;

drop policy if exists "stories read" on public.stories;
drop policy if exists "stories add" on public.stories;
drop policy if exists "stories delete" on public.stories;
create policy "stories read"   on public.stories for select to authenticated using (expires_at > now() and public.can_see(user_id));
create policy "stories add"    on public.stories for insert to authenticated with check (user_id = auth.uid() and not public.is_banned(auth.uid()));
create policy "stories delete" on public.stories for delete to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists "story views read" on public.story_views;
drop policy if exists "story views add" on public.story_views;
create policy "story views read" on public.story_views for select to authenticated using (
  viewer = auth.uid() or exists (select 1 from public.stories s where s.id = story_id and s.user_id = auth.uid()));
create policy "story views add" on public.story_views for insert to authenticated with check (
  viewer = auth.uid() and exists (select 1 from public.stories s where s.id = story_id and s.expires_at > now() and public.can_see(s.user_id)));

-- ---------- Gap Runner leaderboard ----------
create table if not exists public.scores (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  score      integer not null check (score between 0 and 5000000),
  distance   integer not null default 0 check (distance between 0 and 10000000),
  created_at timestamptz not null default now()
);
create index if not exists scores_best on public.scores (score desc);
alter table public.scores enable row level security;
drop policy if exists "scores read" on public.scores;
drop policy if exists "scores add" on public.scores;
drop policy if exists "scores delete" on public.scores;
create policy "scores read"   on public.scores for select to authenticated using (not public.is_banned(user_id));
create policy "scores add"    on public.scores for insert to authenticated with check (user_id = auth.uid() and not public.is_banned(auth.uid()));
create policy "scores delete" on public.scores for delete to authenticated using (user_id = auth.uid() or public.is_admin());

-- best score per player
create or replace function public.leaderboard(lim integer default 20)
returns table (user_id uuid, username text, avatar_path text, score integer, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select * from (
    select distinct on (s.user_id) s.user_id, p.username, p.avatar_path, s.score, s.created_at
    from public.scores s join public.profiles p on p.id = s.user_id
    where not p.banned and auth.uid() is not null
    order by s.user_id, s.score desc
  ) best order by score desc limit least(lim, 100) $$;
grant execute on function public.leaderboard(integer) to authenticated;

revoke all on public.blocks, public.stories, public.story_views, public.scores from anon;
