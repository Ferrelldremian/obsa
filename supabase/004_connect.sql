-- =====================================================================
-- DREX update 4: usernames from email, and everyone can reach everyone
--  * New accounts get their username from their email: name@example.com -> "name"
--    (if it's taken: name2, name3, ...). Usernames can't be changed afterwards.
--  * Anyone signed in can message (and call) anyone, unless one of them has
--    blocked the other or the sender is banned. (Includes update 3, so you only
--    need to run this file.)
-- Run AFTER schema.sql and 002_more.sql.
-- Paste into Supabase → SQL Editor → New query → Run. Safe to run more than once.
-- =====================================================================

-- ---------- username from email ----------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare base text; uname text; n int := 1;
begin
  base := lower(regexp_replace(split_part(split_part(coalesce(new.email, ''), '@', 1), '+', 1), '[^a-zA-Z0-9._]', '', 'g'));
  base := regexp_replace(base, '^[._]+|[._]+$', '', 'g');
  base := left(base, 26);
  if char_length(base) < 3 then base := rpad(coalesce(nullif(base, ''), 'user'), 3, '_'); end if;
  uname := base;
  while exists (select 1 from public.profiles where username = uname) loop
    n := n + 1; uname := base || n::text;
  end loop;
  insert into public.profiles (id, username, name) values (new.id, uname, coalesce(new.raw_user_meta_data->>'name', ''));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- usernames can't be changed by the user any more
revoke update on public.profiles from authenticated, anon;
grant update (name, bio, avatar_path, is_private) on public.profiles to authenticated;

-- ---------- anyone can message anyone (unless blocked) ----------
create or replace function public.can_message(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select a is not null and b is not null and a <> b
     and not public.is_banned(a)
     and not public.blocked_between(a, b)
     and exists (select 1 from public.profiles where id = b and not banned) $$;

drop policy if exists "messages send" on public.messages;
create policy "messages send" on public.messages for insert to authenticated
  with check (sender = auth.uid() and public.can_message(sender, recipient));
