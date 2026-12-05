-- =====================================================================
-- DREX — Supabase database setup
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Safe to run more than once.
-- =====================================================================

-- ---------- profiles ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text unique not null check (username ~ '^[a-z0-9._]{3,30}$'),
  name        text not null default '' check (char_length(name) <= 40),
  bio         text not null default '' check (char_length(bio) <= 150),
  avatar_path text,
  is_private  boolean not null default true,   -- private by default
  is_admin    boolean not null default false,  -- set by hand in SQL, never from the app
  banned      boolean not null default false,
  created_at  timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- new sign-ups get a profile automatically
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare uname text;
begin
  uname := lower(regexp_replace(coalesce(new.raw_user_meta_data->>'username', ''), '[^a-zA-Z0-9._]', '', 'g'));
  if char_length(uname) < 3 or exists (select 1 from public.profiles where username = uname) then
    uname := 'user_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  insert into public.profiles (id, username, name) values (new.id, uname, coalesce(new.raw_user_meta_data->>'name', ''));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ---------- follows ----------
create table if not exists public.follows (
  follower   uuid not null references public.profiles(id) on delete cascade,
  followee   uuid not null references public.profiles(id) on delete cascade,
  status     text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz not null default now(),
  primary key (follower, followee),
  check (follower <> followee)
);
alter table public.follows enable row level security;

-- following a private account makes a request; a public account is followed straight away
create or replace function public.follow_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.follower := auth.uid();
  new.status := case when (select is_private from public.profiles where id = new.followee) then 'pending' else 'accepted' end;
  return new;
end $$;
drop trigger if exists follows_status on public.follows;
create trigger follows_status before insert on public.follows for each row execute function public.follow_status();

-- ---------- helper checks ----------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;

create or replace function public.is_banned(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select banned from public.profiles where id = uid), true) $$;

-- can the signed-in user see this person's posts?
create or replace function public.can_see(author uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
       author = auth.uid()
    or public.is_admin()
    or (not public.is_banned(author) and (
          not (select is_private from public.profiles where id = author)
       or exists (select 1 from public.follows f where f.follower = auth.uid() and f.followee = author and f.status = 'accepted'))))
$$;

-- ---------- posts ----------
create table if not exists public.posts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  caption    text not null default '' check (char_length(caption) <= 2200),
  media_path text not null,
  media_type text not null check (media_type in ('image','video')),
  hidden     boolean not null default false,       -- hidden by an admin
  created_at timestamptz not null default now()
);
create index if not exists posts_user_created on public.posts (user_id, created_at desc);
alter table public.posts enable row level security;

create or replace function public.can_see_post(pid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.posts p where p.id = pid and (p.user_id = auth.uid() or public.is_admin() or (not p.hidden and public.can_see(p.user_id)))) $$;

-- ---------- likes & comments ----------
create table if not exists public.likes (
  post_id    uuid not null references public.posts(id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.likes enable row level security;

create table if not exists public.comments (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts(id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists comments_post on public.comments (post_id, created_at);
alter table public.comments enable row level security;

-- ---------- direct messages (only between people who follow each other) ----------
create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  sender     uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  recipient  uuid not null references public.profiles(id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 1000),
  read_at    timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists messages_pair on public.messages (sender, recipient, created_at);
alter table public.messages enable row level security;

create or replace function public.mutual(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.follows where follower = a and followee = b and status = 'accepted')
     and exists (select 1 from public.follows where follower = b and followee = a and status = 'accepted') $$;

-- ---------- reports ----------
create table if not exists public.reports (
  id         uuid primary key default gen_random_uuid(),
  reporter   uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  post_id    uuid references public.posts(id) on delete cascade,
  user_id    uuid references public.profiles(id) on delete cascade,
  reason     text not null check (char_length(reason) between 1 and 300),
  resolved   boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;

-- =====================================================================
-- Row level security policies
-- =====================================================================
do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public'
           and tablename in ('profiles','follows','posts','likes','comments','messages','reports') loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- profiles: signed-in users see profiles (banned ones only to admins); you edit only your own
create policy "profiles read"   on public.profiles for select to authenticated using (not banned or id = auth.uid() or public.is_admin());
create policy "profiles update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from authenticated, anon;
grant update (username, name, bio, avatar_path, is_private) on public.profiles to authenticated;

-- follows
create policy "follows read"   on public.follows for select to authenticated using (status = 'accepted' or follower = auth.uid() or followee = auth.uid());
create policy "follows add"    on public.follows for insert to authenticated with check (follower = auth.uid() and not public.is_banned(auth.uid()));
create policy "follows accept" on public.follows for update to authenticated using (followee = auth.uid()) with check (followee = auth.uid() and status = 'accepted');
create policy "follows remove" on public.follows for delete to authenticated using (follower = auth.uid() or followee = auth.uid());

-- posts
create policy "posts read"   on public.posts for select to authenticated using (user_id = auth.uid() or public.is_admin() or (not hidden and public.can_see(user_id)));
create policy "posts add"    on public.posts for insert to authenticated with check (user_id = auth.uid() and not public.is_banned(auth.uid()));
create policy "posts edit"   on public.posts for update to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "posts delete" on public.posts for delete to authenticated using (user_id = auth.uid() or public.is_admin());
revoke update on public.posts from authenticated, anon;
grant update (caption, hidden) on public.posts to authenticated;
-- only admins may change "hidden"
create or replace function public.guard_hidden() returns trigger language plpgsql security definer set search_path = public as $$
begin if new.hidden is distinct from old.hidden and not public.is_admin() then new.hidden := old.hidden; end if; return new; end $$;
drop trigger if exists posts_guard_hidden on public.posts;
create trigger posts_guard_hidden before update on public.posts for each row execute function public.guard_hidden();

-- likes
create policy "likes read"   on public.likes for select to authenticated using (public.can_see_post(post_id));
create policy "likes add"    on public.likes for insert to authenticated with check (user_id = auth.uid() and public.can_see_post(post_id) and not public.is_banned(auth.uid()));
create policy "likes remove" on public.likes for delete to authenticated using (user_id = auth.uid());

-- comments
create policy "comments read"   on public.comments for select to authenticated using (public.can_see_post(post_id));
create policy "comments add"    on public.comments for insert to authenticated with check (user_id = auth.uid() and public.can_see_post(post_id) and not public.is_banned(auth.uid()));
create policy "comments delete" on public.comments for delete to authenticated using (
  user_id = auth.uid() or public.is_admin() or exists (select 1 from public.posts p where p.id = post_id and p.user_id = auth.uid()));

-- messages
create policy "messages read" on public.messages for select to authenticated using (sender = auth.uid() or recipient = auth.uid());
create policy "messages send" on public.messages for insert to authenticated with check (sender = auth.uid() and public.mutual(sender, recipient) and not public.is_banned(auth.uid()));
create policy "messages seen" on public.messages for update to authenticated using (recipient = auth.uid());
revoke update on public.messages from authenticated, anon;
grant update (read_at) on public.messages to authenticated;

-- reports: anyone signed in can report; only admins read and resolve
create policy "reports add"    on public.reports for insert to authenticated with check (reporter = auth.uid());
create policy "reports read"   on public.reports for select to authenticated using (public.is_admin());
create policy "reports update" on public.reports for update to authenticated using (public.is_admin());

-- nothing is readable without signing in
revoke all on public.profiles, public.follows, public.posts, public.likes, public.comments, public.messages, public.reports from anon;

-- admin: ban or unban an account
create or replace function public.admin_set_ban(target uuid, ban boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.profiles set banned = ban where id = target and not is_admin;
end $$;
revoke all on function public.admin_set_ban(uuid, boolean) from public, anon;
grant execute on function public.admin_set_ban(uuid, boolean) to authenticated;

-- =====================================================================
-- Storage: private "media" bucket. Files live in <user id>/<file>.
-- People can only open files from accounts they're allowed to see.
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', false, 52428800, array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/quicktime','video/webm'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media read"   on storage.objects;
drop policy if exists "media upload" on storage.objects;
drop policy if exists "media delete" on storage.objects;
create policy "media read"   on storage.objects for select to authenticated using (bucket_id = 'media' and public.can_see(((storage.foldername(name))[1])::uuid));
create policy "media upload" on storage.objects for insert to authenticated with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text and not public.is_banned(auth.uid()));
create policy "media delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- lets the sign-up form check whether a username is free
create or replace function public.username_taken(u text) returns boolean
language sql stable security definer set search_path = public as $$ select exists (select 1 from public.profiles where username = lower(u)) $$;
grant execute on function public.username_taken(text) to anon, authenticated;

-- live updates for messages, comments and likes
do $$ begin
  begin alter publication supabase_realtime add table public.messages; exception when others then null; end;
  begin alter publication supabase_realtime add table public.comments; exception when others then null; end;
  begin alter publication supabase_realtime add table public.likes;    exception when others then null; end;
  begin alter publication supabase_realtime add table public.follows;  exception when others then null; end;
end $$;

-- Done. After you sign up on the site, make yourself the admin (replace the username):
-- update public.profiles set is_admin = true where username = 'drex';
