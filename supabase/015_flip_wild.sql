-- =====================================================================
-- DREX update 015: Card Flip and wild cards.
--   Flip: give one skin, get a random skin of the same rarity. 1 in 8 flips also drops a wild card.
--   Wild card: swap it for ANY skin of its rarity.
--   Character wild card: any skin of its rarity for one character (role).
--   Cases also drop a wild card 1 time in 20.
-- Paste into Supabase > SQL Editor and press Run. Safe to run again. Needs 013 first.
-- =====================================================================
create table if not exists public.ww_wilds (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  rarity     text not null check (rarity in ('common','rare','epic','legendary','mythic')),
  role       text,                 -- null = any character; otherwise only skins for this card
  created_at timestamptz not null default now()
);
create index if not exists ww_wilds_user on public.ww_wilds (user_id);
alter table public.ww_wilds enable row level security;
drop policy if exists "wilds read own" on public.ww_wilds;
create policy "wilds read own" on public.ww_wilds for select to authenticated using (user_id = auth.uid() or public.is_owner());
revoke insert, update, delete on public.ww_wilds from authenticated, anon;

-- a random wild card for a rarity: 1 in 3 is a "any character" wild, the rest are for one character
create or replace function public.ww_give_wild(uid uuid, rar text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r text; wid bigint;
begin
  if random() >= 1.0 / 3 then select role into r from public.ww_skins where maker is null order by random() limit 1; end if;
  insert into public.ww_wilds (user_id, rarity, role) values (uid, rar, r) returning id into wid;
  return jsonb_build_object('id', wid, 'rarity', rar, 'role', r);
end $$;
revoke all on function public.ww_give_wild(uuid, text) from public, anon, authenticated;

-- flip: one skin in, a random skin of the same rarity out (never the same one)
create or replace function public.ww_flip(item bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare rar text; old text; sk text; newi bigint; wild jsonb;
begin
  select s.rarity, s.id into rar, old from public.ww_items i join public.ww_skins s on s.id = i.skin_id
   where i.id = item and i.user_id = auth.uid() and not i.listed and s.maker is null;
  if rar is null then raise exception 'pick one of your skins (not a signature or a listed one)'; end if;
  perform public.ww_burn(array[item]);
  select id into sk from public.ww_skins where rarity = rar and maker is null and id <> old order by random() limit 1;
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), sk) returning id into newi;
  if random() < 0.125 then wild := public.ww_give_wild(auth.uid(), rar); end if;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('item', newi, 'skin', sk, 'wild', wild);
end $$;

-- use a wild card on a skin you choose
create or replace function public.ww_use_wild(wild bigint, skin text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare w public.ww_wilds; s public.ww_skins; newi bigint;
begin
  select * into w from public.ww_wilds where id = wild and user_id = auth.uid();
  if w is null then raise exception 'that wild card isn''t yours'; end if;
  select * into s from public.ww_skins where id = skin and maker is null;
  if s is null or s.rarity <> w.rarity then raise exception 'pick a % skin', w.rarity; end if;
  if w.role is not null and s.role <> w.role then raise exception 'this wild card only works on one character'; end if;
  delete from public.ww_wilds where id = wild;
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), skin) returning id into newi;
  return jsonb_build_object('item', newi, 'skin', skin);
end $$;

-- cases: 1 in 20 also drops a wild card of the rarity you opened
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

-- owner: give a wild card
create or replace function public.admin_give_wild(target uuid, rar text, card text) returns bigint
language plpgsql security definer set search_path = public as $$
declare wid bigint;
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  insert into public.ww_wilds (user_id, rarity, role) values (target, rar, nullif(card, '')) returning id into wid;
  return wid;
end $$;

grant execute on function public.ww_flip(bigint), public.ww_use_wild(bigint, text), public.ww_open_case(text), public.admin_give_wild(uuid, text, text) to authenticated;
select 'flip ready' as ok;
