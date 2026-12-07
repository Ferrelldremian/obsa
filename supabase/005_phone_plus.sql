-- =====================================================================
-- DREX update 5: better messaging, group chats, push notifications,
-- CC wallet on your account, leaderboards.
-- Run AFTER schema.sql, 002_more.sql and 004_connect.sql.
-- Paste into Supabase → SQL Editor → New query → Run. Safe to run more than once.
-- =====================================================================

-- ---------- photos, voice notes and reactions in direct messages ----------
alter table public.messages add column if not exists media_path text;
alter table public.messages add column if not exists media_type text check (media_type in ('image','audio','video'));
alter table public.messages add column if not exists r_sender text check (char_length(r_sender) <= 8);
alter table public.messages add column if not exists r_recipient text check (char_length(r_recipient) <= 8);

revoke update on public.messages from authenticated, anon;
grant update (read_at, r_sender, r_recipient) on public.messages to authenticated;
drop policy if exists "messages seen" on public.messages;
drop policy if exists "messages update" on public.messages;
create policy "messages update" on public.messages for update to authenticated
  using (sender = auth.uid() or recipient = auth.uid()) with check (sender = auth.uid() or recipient = auth.uid());

-- each person can only change their own side of a message (read receipt / their reaction)
create or replace function public.guard_message_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() = old.sender and auth.uid() <> old.recipient then
    if new.read_at is distinct from old.read_at or new.r_recipient is distinct from old.r_recipient then raise exception 'not allowed'; end if;
  elsif auth.uid() = old.recipient then
    if new.r_sender is distinct from old.r_sender then raise exception 'not allowed'; end if;
  end if;
  return new;
end $$;
drop trigger if exists messages_guard on public.messages;
create trigger messages_guard before update on public.messages for each row execute function public.guard_message_update();

-- voice notes need audio files in storage
update storage.buckets set allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/quicktime','video/webm',
  'audio/webm','audio/mp4','audio/mpeg','audio/ogg','audio/aac','audio/x-m4a'] where id = 'media';

-- people you message can open the photo or voice note you sent them, even if your account is private
drop policy if exists "media dm read" on storage.objects;
create policy "media dm read" on storage.objects for select to authenticated using (
  bucket_id = 'media' and exists (select 1 from public.messages m where m.media_path = name and (m.sender = auth.uid() or m.recipient = auth.uid())));

-- ---------- message requests: who you've accepted ----------
create table if not exists public.chat_accepts (
  owner      uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  other      uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (owner, other)
);
alter table public.chat_accepts enable row level security;
drop policy if exists "accepts own" on public.chat_accepts;
create policy "accepts own" on public.chat_accepts for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());

-- ---------- group chats ----------
create table if not exists public.groups (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 40),
  created_by uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.group_members (
  group_id  uuid not null references public.groups(id) on delete cascade,
  user_id   uuid not null references public.profiles(id) on delete cascade,
  last_read timestamptz not null default now(),
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
create table if not exists public.group_messages (
  id         uuid primary key default gen_random_uuid(),
  group_id   uuid not null references public.groups(id) on delete cascade,
  sender     uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 1000),
  media_path text,
  media_type text check (media_type in ('image','audio','video')),
  created_at timestamptz not null default now()
);
create index if not exists group_messages_g on public.group_messages (group_id, created_at);
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.group_messages enable row level security;

create or replace function public.in_group(g uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.group_members where group_id = g and user_id = auth.uid()) $$;

drop policy if exists "groups read" on public.groups;
drop policy if exists "groups add" on public.groups;
drop policy if exists "groups rename" on public.groups;
create policy "groups read"   on public.groups for select to authenticated using (public.in_group(id) or created_by = auth.uid());
create policy "groups add"    on public.groups for insert to authenticated with check (created_by = auth.uid() and not public.is_banned(auth.uid()));
create policy "groups rename" on public.groups for update to authenticated using (public.in_group(id));
drop policy if exists "members read" on public.group_members;
drop policy if exists "members add" on public.group_members;
drop policy if exists "members update" on public.group_members;
drop policy if exists "members leave" on public.group_members;
create policy "members read"   on public.group_members for select to authenticated using (public.in_group(group_id));
create policy "members add"    on public.group_members for insert to authenticated with check (
  (public.in_group(group_id) or exists (select 1 from public.groups g where g.id = group_id and g.created_by = auth.uid()))
  and not public.blocked_between(auth.uid(), user_id));
create policy "members update" on public.group_members for update to authenticated using (user_id = auth.uid());
create policy "members leave"  on public.group_members for delete to authenticated using (user_id = auth.uid());
drop policy if exists "gmsg read" on public.group_messages;
drop policy if exists "gmsg send" on public.group_messages;
create policy "gmsg read" on public.group_messages for select to authenticated using (public.in_group(group_id));
create policy "gmsg send" on public.group_messages for insert to authenticated with check (sender = auth.uid() and public.in_group(group_id) and not public.is_banned(auth.uid()));
drop policy if exists "media group read" on storage.objects;
create policy "media group read" on storage.objects for select to authenticated using (
  bucket_id = 'media' and exists (select 1 from public.group_messages m where m.media_path = name and public.in_group(m.group_id)));

-- ---------- push notifications ----------
create table if not exists public.push_subs (
  endpoint   text primary key,
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  p256dh     text not null,
  auth       text not null,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
drop policy if exists "push own" on public.push_subs;
create policy "push own" on public.push_subs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- CC wallet (pretend money) on your account ----------
create table if not exists public.shop_items (
  id    text primary key,
  kind  text not null check (kind in ('gift','wall','case')),
  price integer not null check (price > 0)
);
insert into public.shop_items (id, kind, price) values
  ('rose','gift',500), ('energy','gift',800), ('nitro','gift',1500), ('trophy','gift',3000), ('plush','gift',5000), ('keys','gift',8000), ('diamond','gift',20000),
  ('wall-sunset','wall',4000), ('wall-neon','wall',4000), ('wall-forest','wall',4000), ('wall-tarmac','wall',6000),
  ('case-carbon','case',6000), ('case-gold','case',12000), ('case-candy','case',6000)
on conflict (id) do update set kind = excluded.kind, price = excluded.price;
alter table public.shop_items enable row level security;
drop policy if exists "items read" on public.shop_items;
create policy "items read" on public.shop_items for select using (true);

create table if not exists public.wallets (
  user_id    uuid primary key references public.profiles(id) on delete cascade,
  cash       bigint not null default 25000 check (cash >= 0),
  items      jsonb not null default '{}'::jsonb,
  equip      jsonb not null default '{}'::jsonb,
  bonus_day  date,
  earn_day   date,
  earned     integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.wallets enable row level security;
drop policy if exists "wallet read" on public.wallets;
create policy "wallet read" on public.wallets for select to authenticated using (true);   -- needed for the richest-players board
revoke insert, update, delete on public.wallets from authenticated, anon;               -- only the functions below change wallets

create or replace function public.wallet_me() returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets;
begin
  if auth.uid() is null then raise exception 'log in'; end if;
  insert into public.wallets (user_id) values (auth.uid()) on conflict do nothing;
  select * into w from public.wallets where user_id = auth.uid();
  return w;
end $$;

-- earning: capped per day so nobody can print money
create or replace function public.wallet_earn(src text, amount integer) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; cap integer := 60000; a integer;
begin
  w := public.wallet_me();
  a := greatest(0, least(amount, case src when 'werewolf' then 2000 when 'gaprunner' then 20000 when 'market' then 50000 else 0 end));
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
  update public.wallets set cash = cash + 1000, bonus_day = current_date, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
end $$;

create or replace function public.wallet_spend(amount integer) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets;
begin
  w := public.wallet_me();
  if amount <= 0 or w.cash < amount then raise exception 'not enough CC'; end if;
  update public.wallets set cash = cash - amount, updated_at = now() where user_id = auth.uid() returning * into w;
  return w;
end $$;

create or replace function public.wallet_buy(item text) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; it public.shop_items; n integer;
begin
  w := public.wallet_me();
  select * into it from public.shop_items where id = item;
  if it.id is null then raise exception 'no such item'; end if;
  if w.cash < it.price then raise exception 'not enough CC'; end if;
  n := coalesce((w.items->>item)::int, 0) + 1;
  update public.wallets set cash = cash - it.price, items = jsonb_set(items, array[item], to_jsonb(n)),
    equip = case when it.kind <> 'gift' then jsonb_set(equip, array[it.kind], to_jsonb(item)) else equip end, updated_at = now()
  where user_id = auth.uid() returning * into w;
  return w;
end $$;

create or replace function public.wallet_equip(kind text, item text) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets;
begin
  w := public.wallet_me();
  if item is not null and coalesce((w.items->>item)::int, 0) < 1 then raise exception 'you don''t own that'; end if;
  update public.wallets set equip = case when item is null then equip - kind else jsonb_set(equip, array[kind], to_jsonb(item)) end, updated_at = now()
  where user_id = auth.uid() returning * into w;
  return w;
end $$;

-- sending a gift moves it from your wallet to theirs and drops a message in their chat
create or replace function public.wallet_send(item text, recipient uuid) returns public.wallets
language plpgsql security definer set search_path = public as $$
declare w public.wallets; it public.shop_items; n integer;
begin
  w := public.wallet_me();
  select * into it from public.shop_items where id = item and kind = 'gift';
  if it.id is null then raise exception 'not a gift'; end if;
  n := coalesce((w.items->>item)::int, 0);
  if n < 1 then raise exception 'you don''t have that'; end if;
  if not public.can_message(auth.uid(), recipient) then raise exception 'can''t send to them'; end if;
  update public.wallets set items = jsonb_set(items, array[item], to_jsonb(n - 1)), updated_at = now() where user_id = auth.uid() returning * into w;
  insert into public.wallets (user_id) values (recipient) on conflict do nothing;
  update public.wallets set items = jsonb_set(items, array[item], to_jsonb(coalesce((items->>item)::int, 0) + 1)), updated_at = now() where user_id = recipient;
  insert into public.messages (sender, recipient, body) values (auth.uid(), recipient, '🎁 Sent you a gift [gift:' || item || ']');
  return w;
end $$;

create or replace function public.rich_board(lim integer default 20)
returns table (user_id uuid, username text, avatar_path text, cash bigint)
language sql stable security definer set search_path = public as $$
  select w.user_id, p.username, p.avatar_path, w.cash from public.wallets w join public.profiles p on p.id = w.user_id
  where not p.banned and auth.uid() is not null order by w.cash desc limit least(lim, 100) $$;

-- ---------- Werewolf results and leaderboard ----------
create table if not exists public.ww_results (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  won        boolean not null,
  team       text not null check (team in ('village','wolf')),
  mode       text not null default 'solo' check (mode in ('solo','online')),
  created_at timestamptz not null default now()
);
alter table public.ww_results enable row level security;
drop policy if exists "ww read" on public.ww_results;
drop policy if exists "ww add" on public.ww_results;
create policy "ww read" on public.ww_results for select to authenticated using (true);
create policy "ww add"  on public.ww_results for insert to authenticated with check (
  user_id = auth.uid() and (select count(*) from public.ww_results r where r.user_id = auth.uid() and r.created_at > now() - interval '1 hour') < 40);

create or replace function public.ww_board(lim integer default 20)
returns table (user_id uuid, username text, avatar_path text, wins bigint, played bigint)
language sql stable security definer set search_path = public as $$
  select r.user_id, p.username, p.avatar_path, count(*) filter (where r.won), count(*)
  from public.ww_results r join public.profiles p on p.id = r.user_id
  where not p.banned and auth.uid() is not null
  group by r.user_id, p.username, p.avatar_path order by 4 desc, 5 asc limit least(lim, 100) $$;

grant execute on function public.wallet_me(), public.wallet_earn(text, integer), public.wallet_bonus(), public.wallet_spend(integer),
  public.wallet_buy(text), public.wallet_equip(text, text), public.wallet_send(text, uuid), public.rich_board(integer), public.ww_board(integer) to authenticated;
revoke all on public.chat_accepts, public.groups, public.group_members, public.group_messages, public.push_subs, public.wallets, public.ww_results from anon;

-- live updates for group chats and reactions
do $$ begin
  begin alter publication supabase_realtime add table public.group_messages; exception when others then null; end;
end $$;
