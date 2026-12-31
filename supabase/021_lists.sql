-- DREX 021: shared lists (the Lists app). Paste all of this into Supabase > SQL Editor and press Run. Safe to run twice.
create table if not exists public.lists (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  created_by uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.list_members (
  list_id uuid not null references public.lists(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (list_id, user_id)
);
create table if not exists public.list_items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.lists(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 200),
  done boolean not null default false,
  added_by uuid default auth.uid() references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists list_items_l on public.list_items (list_id, created_at);
create index if not exists list_members_u on public.list_members (user_id);
alter table public.lists enable row level security;
alter table public.list_members enable row level security;
alter table public.list_items enable row level security;

create or replace function public.in_list(l uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.list_members where list_id = l and user_id = auth.uid()) $$;
revoke all on function public.in_list(uuid) from public, anon;
grant execute on function public.in_list(uuid) to authenticated;

drop policy if exists "lists read" on public.lists;
drop policy if exists "lists rename" on public.lists;
create policy "lists read" on public.lists for select to authenticated using (public.in_list(id));
create policy "lists rename" on public.lists for update to authenticated using (public.in_list(id)) with check (public.in_list(id));
drop policy if exists "list members read" on public.list_members;
drop policy if exists "list members leave" on public.list_members;
create policy "list members read" on public.list_members for select to authenticated using (public.in_list(list_id));
create policy "list members leave" on public.list_members for delete to authenticated using (user_id = auth.uid());
drop policy if exists "list items read" on public.list_items;
drop policy if exists "list items add" on public.list_items;
drop policy if exists "list items change" on public.list_items;
drop policy if exists "list items remove" on public.list_items;
create policy "list items read" on public.list_items for select to authenticated using (public.in_list(list_id));
create policy "list items add" on public.list_items for insert to authenticated with check (public.in_list(list_id) and added_by = auth.uid() and not public.is_banned(auth.uid()));
create policy "list items change" on public.list_items for update to authenticated using (public.in_list(list_id)) with check (public.in_list(list_id));
create policy "list items remove" on public.list_items for delete to authenticated using (public.in_list(list_id));
-- only these columns can be changed by the app
revoke insert, update, delete on public.lists, public.list_members, public.list_items from anon, authenticated;
grant select on public.lists, public.list_members, public.list_items to authenticated;
grant update (name) on public.lists to authenticated;
grant delete on public.list_members to authenticated;
grant insert (id, list_id, body, done, added_by) on public.list_items to authenticated;
grant update (body, done) on public.list_items to authenticated;
grant delete on public.list_items to authenticated;

-- makes a shared list with its first things, and puts you in it
create or replace function public.list_make(p_name text, p_items jsonb default '[]') returns uuid
language plpgsql security definer set search_path = public as $$
declare l uuid; me uuid := auth.uid();
begin
  if me is null or public.is_banned(me) then raise exception 'not allowed'; end if;
  if (select count(*) from public.lists where created_by = me) >= 50 then raise exception 'too many lists'; end if;
  if jsonb_typeof(p_items) <> 'array' then raise exception 'bad items'; end if;
  insert into public.lists (name, created_by) values (left(trim(p_name), 60), me) returning id into l;
  insert into public.list_members (list_id, user_id) values (l, me);
  insert into public.list_items (list_id, body, done, added_by, created_at)
    select l, left(trim(x->>'t'), 200), coalesce((x->>'d')::boolean, false), me, now() + n * interval '1 millisecond'
    from jsonb_array_elements(p_items) with ordinality as q(x, n) where char_length(trim(coalesce(x->>'t', ''))) > 0 and n <= 300;
  return l;
end $$;
-- lets somebody in: only a member can, and not somebody who blocked you
create or replace function public.list_invite(p_list uuid, p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.in_list(p_list) or public.is_banned(auth.uid()) or public.blocked_between(auth.uid(), p_user) then raise exception 'not allowed'; end if;
  if (select count(*) from public.list_members where list_id = p_list) >= 20 then raise exception 'too many people'; end if;
  insert into public.list_members (list_id, user_id) values (p_list, p_user) on conflict do nothing;
end $$;
-- a list without people is deleted
create or replace function public.list_sweep() returns trigger
language plpgsql security definer set search_path = public as $$
begin delete from public.lists where id = old.list_id and not exists (select 1 from public.list_members where list_id = old.list_id); return null; end $$;
drop trigger if exists list_sweep on public.list_members;
create trigger list_sweep after delete on public.list_members for each row execute function public.list_sweep();
-- no more than 500 things on one list
create or replace function public.list_cap() returns trigger
language plpgsql security definer set search_path = public as $$
begin if (select count(*) from public.list_items where list_id = new.list_id) >= 500 then raise exception 'list is full'; end if; return new; end $$;
drop trigger if exists list_cap on public.list_items;
create trigger list_cap before insert on public.list_items for each row execute function public.list_cap();
revoke all on function public.list_make(text, jsonb), public.list_invite(uuid, uuid), public.list_sweep(), public.list_cap() from public, anon;
grant execute on function public.list_make(text, jsonb), public.list_invite(uuid, uuid) to authenticated;
