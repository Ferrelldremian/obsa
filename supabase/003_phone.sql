-- =====================================================================
-- DREX update 3: the phone's Contacts can message anyone on DREX
-- Before this, messages only worked between people who follow each other.
-- After it, anyone signed in can message anyone, unless one of them has
-- blocked the other, or the sender is banned.
-- Run AFTER schema.sql and 002_more.sql.
-- Paste into Supabase → SQL Editor → New query → Run. Safe to run more than once.
-- =====================================================================

create or replace function public.can_message(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select a is not null and b is not null and a <> b
     and not public.is_banned(a)
     and not public.blocked_between(a, b)
     and exists (select 1 from public.profiles where id = b and not banned) $$;

drop policy if exists "messages send" on public.messages;
create policy "messages send" on public.messages for insert to authenticated
  with check (sender = auth.uid() and public.can_message(sender, recipient));
