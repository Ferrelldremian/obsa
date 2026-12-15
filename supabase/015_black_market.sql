-- =====================================================================
-- DREX update 015: the Black Market.
-- Every 6 hours, 6 random skins go on sale at a random 10-70% off.
-- Each offer has limited stock, and each player can buy each offer once.
-- Paste into Supabase > SQL Editor and press Run. Safe to run again. Run 013 and 014 first.
-- =====================================================================
create table if not exists public.bm_offers (
  drop_at timestamptz not null,
  slot    int not null,
  skin_id text not null references public.ww_skins(id),
  pct     int not null,
  price   int not null,
  stock   int not null,
  primary key (drop_at, slot)
);
create table if not exists public.bm_buys (
  drop_at timestamptz not null, slot int not null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  primary key (drop_at, slot, user_id)
);
alter table public.bm_offers enable row level security;
alter table public.bm_buys enable row level security;
revoke all on public.bm_offers, public.bm_buys from authenticated, anon;

-- the current drop (made the first time someone looks)
create or replace function public.bm_list() returns jsonb
language plpgsql security definer set search_path = public as $$
declare d timestamptz := to_timestamp(floor(extract(epoch from now()) / 21600) * 21600); i int; sk text; v int; p int; rar text; x double precision;
begin
  if not exists (select 1 from public.bm_offers where drop_at = d) then
    for i in 1..6 loop
      x := random() * 100;
      rar := case when x < 30 then 'common' when x < 58 then 'rare' when x < 80 then 'epic' when x < 94 then 'legendary' else 'mythic' end;
      select id, value into sk, v from public.ww_skins where rarity = rar and maker is null order by random() limit 1;
      p := 10 + floor(random() * 61)::int;
      insert into public.bm_offers values (d, i, sk, p, greatest(10, round(v * (100 - p) / 100.0)::int),
        case rar when 'mythic' then 1 when 'legendary' then 2 else 3 + floor(random() * 4)::int end)
      on conflict do nothing;
    end loop;
  end if;
  return jsonb_build_object('ends', d + interval '6 hours', 'offers', (select jsonb_agg(jsonb_build_object('slot', o.slot, 'skin', o.skin_id, 'pct', o.pct, 'price', o.price, 'stock', o.stock,
      'bought', exists (select 1 from public.bm_buys b where b.drop_at = d and b.slot = o.slot and b.user_id = auth.uid())) order by o.slot)
    from public.bm_offers o where o.drop_at = d));
end $$;

create or replace function public.bm_buy(s int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d timestamptz := to_timestamp(floor(extract(epoch from now()) / 21600) * 21600); o public.bm_offers; w public.wallets; item bigint;
begin
  select * into o from public.bm_offers where drop_at = d and slot = s for update;
  if o is null then raise exception 'that deal is gone'; end if;
  if o.stock <= 0 then raise exception 'sold out'; end if;
  insert into public.bm_buys values (d, s, auth.uid());
  w := public.ww_take_cash(o.price);
  update public.bm_offers set stock = stock - 1 where drop_at = d and slot = s;
  insert into public.ww_items (user_id, skin_id) values (auth.uid(), o.skin_id) returning id into item;
  return jsonb_build_object('item', item, 'skin', o.skin_id, 'cash', w.cash);
exception when unique_violation then raise exception 'you already bought this one';
end $$;

-- owner: give a wild card (any character) to anyone, including yourself
create or replace function public.admin_give_wild(target uuid, rar text, card text) returns bigint
language plpgsql security definer set search_path = public as $$
declare wid bigint;
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  insert into public.ww_wilds (user_id, rarity, kind, roles) values (target, rar, case when nullif(card, '') is null then 'any' else 'single' end, case when nullif(card, '') is null then null else array[card] end) returning id into wid;
  return wid;
end $$;

grant execute on function public.bm_list(), public.bm_buy(int), public.admin_give_wild(uuid, text, text) to authenticated;
select 'black market ready' as ok;
