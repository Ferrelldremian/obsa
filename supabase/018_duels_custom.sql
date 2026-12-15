-- =====================================================================
-- DREX update 018: cheaper Cove Mart, up to 5 stickers (move or peel them off),
-- sellers with stickered skins (buy or trade), and 1v1 Skin Duels.
-- Paste into Supabase > SQL Editor and press Run. Safe to run again. Run 013-017 first.
-- =====================================================================

-- ---------- 1. Cove Mart: a tenth of the old prices ----------
update public.shop_items set price = greatest(50, price / 10);

-- ---------- 2. stickers: up to 5 per skin, and they can be moved or peeled off (back to your stickers) ----------
create or replace function public.ww_apply_sticker(item bigint, sticker_item bigint, x real, y real) returns jsonb
language plpgsql security definer set search_path = public as $$
declare st text; cur jsonb;
begin
  select stickers into cur from public.ww_items where id = item and user_id = auth.uid() and not listed;
  if cur is null then raise exception 'pick one of your skins (not a listed one)'; end if;
  if jsonb_array_length(cur) >= 5 then raise exception 'a skin can only have 5 stickers'; end if;
  delete from public.ww_sticker_items where id = sticker_item and user_id = auth.uid() returning sticker into st;
  if st is null then raise exception 'that sticker isn''t yours'; end if;
  update public.ww_items set stickers = stickers || jsonb_build_array(jsonb_build_object('s', st, 'x', greatest(0, least(1, x)), 'y', greatest(0, least(1, y)))) where id = item;
  return jsonb_build_object('item', item, 'value', public.ww_item_value(item));
end $$;

create or replace function public.ww_sticker_move(item bigint, idx int, x real, y real) returns void
language plpgsql security definer set search_path = public as $$
declare cur jsonb;
begin
  select stickers into cur from public.ww_items where id = item and user_id = auth.uid() and not listed;
  if cur is null or idx < 0 or idx >= jsonb_array_length(cur) then raise exception 'no such sticker'; end if;
  update public.ww_items set stickers = jsonb_set(jsonb_set(stickers, array[idx::text, 'x'], to_jsonb(greatest(0, least(1, x)))), array[idx::text, 'y'], to_jsonb(greatest(0, least(1, y)))) where id = item;
end $$;

create or replace function public.ww_sticker_remove(item bigint, idx int) returns void
language plpgsql security definer set search_path = public as $$
declare cur jsonb; st text;
begin
  select stickers into cur from public.ww_items where id = item and user_id = auth.uid() and not listed;
  if cur is null or idx < 0 or idx >= jsonb_array_length(cur) then raise exception 'no such sticker'; end if;
  st := cur -> idx ->> 's';
  update public.ww_items set stickers = stickers - idx where id = item;
  insert into public.ww_sticker_items (user_id, sticker) values (auth.uid(), st);
end $$;

-- ---------- 3. sellers: 6 deals a day from characters in the DREX world ----------
-- 3 sell a stickered skin for CC; 3 trade a stickered skin for one of yours of a set rarity (plus a little CC)
create table if not exists public.npc_deals (
  day date not null, slot int not null, seller text not null, kind text not null,
  skin_id text not null, stickers jsonb not null default '[]', price int not null default 0,
  want text, want_cc int not null default 0, stock int not null default 1,
  primary key (day, slot)
);
alter table public.npc_deals enable row level security;
revoke all on public.npc_deals from authenticated, anon;

create or replace function public.npc_list() returns jsonb
language plpgsql security definer set search_path = public as $$
declare i int; sk text; rar text; st jsonb; n int; v int; sellers text[] := array['patrick','phonker','star','nova','velvet','ghost','cipher','ember','sable'];
begin
  if not exists (select 1 from public.npc_deals where day = current_date) then
    for i in 1..6 loop
      rar := (array['common','rare','rare','epic','epic','legendary'])[1 + floor(random() * 6)::int];
      select id, value into sk, v from public.ww_skins where rarity = rar and maker is null order by random() limit 1;
      n := 1 + floor(random() * 4)::int;
      select jsonb_agg(jsonb_build_object('s', k.id, 'x', 0.2 + random() * 0.6, 'y', 0.2 + random() * 0.6)) into st
        from (select id from public.ww_sticker_kinds where rarity in ('common','rare','epic') order by random() limit n) k;
      v := v + (select coalesce(sum(k.value), 0) from jsonb_array_elements(st) e join public.ww_sticker_kinds k on k.id = e->>'s');
      if i <= 3 then
        insert into public.npc_deals values (current_date, i, sellers[1 + floor(random() * 9)::int], 'sell', sk, st, (v * (0.9 + random() * 0.3))::int, null, 0, 2) on conflict do nothing;
      else
        insert into public.npc_deals values (current_date, i, sellers[1 + floor(random() * 9)::int], 'trade', sk, st, 0, rar, (v * 0.15)::int, 1) on conflict do nothing;
      end if;
    end loop;
  end if;
  return (select jsonb_agg(jsonb_build_object('slot', slot, 'seller', seller, 'kind', kind, 'skin', skin_id, 'stickers', stickers, 'price', price, 'want', want, 'want_cc', want_cc, 'stock', stock) order by slot)
    from public.npc_deals where day = current_date);
end $$;

create or replace function public.npc_buy(s int, give bigint default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d public.npc_deals; w public.wallets; item bigint; gr text;
begin
  select * into d from public.npc_deals where day = current_date and slot = s for update;
  if d is null or d.stock <= 0 then raise exception 'that deal is gone'; end if;
  if d.kind = 'sell' then
    w := public.ww_take_cash(d.price);
  else
    select sk.rarity into gr from public.ww_items i join public.ww_skins sk on sk.id = i.skin_id where i.id = give and i.user_id = auth.uid() and not i.listed;
    if gr is null then raise exception 'pick one of your skins to trade'; end if;
    if gr <> d.want then raise exception 'they want a % skin', d.want; end if;
    if d.want_cc > 0 then w := public.ww_take_cash(d.want_cc); end if;
    perform public.ww_burn(array[give]);
  end if;
  update public.npc_deals set stock = stock - 1 where day = d.day and slot = s;
  insert into public.ww_items (user_id, skin_id, stickers) values (auth.uid(), d.skin_id, d.stickers) returning id into item;
  perform public.ww_fix_loadout(auth.uid());
  return jsonb_build_object('item', item, 'skin', d.skin_id);
end $$;

-- ---------- 4. Skin Duels: both players put up a skin, best of 3 Claw-Fang-Moon; the winner takes both ----------
-- moves: 0 = Claw, 1 = Fang, 2 = Moon.  Claw beats Fang, Fang beats Moon, Moon beats Claw.
create table if not exists public.ww_duels (
  id bigint generated always as identity primary key,
  a uuid not null references public.profiles(id) on delete cascade, b uuid references public.profiles(id) on delete cascade,
  a_item bigint not null, b_item bigint,
  a_move int, b_move int, a_wins int not null default 0, b_wins int not null default 0,
  last jsonb, status text not null default 'open', winner uuid,
  updated_at timestamptz not null default now(), created_at timestamptz not null default now()
);
alter table public.ww_duels enable row level security;
revoke all on public.ww_duels from authenticated, anon;

create or replace function public.duel_view(d public.ww_duels) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', d.id, 'status', d.status, 'me', case when d.a = auth.uid() then 'a' when d.b = auth.uid() then 'b' end,
    'a', (select username from public.profiles where id = d.a), 'b', (select username from public.profiles where id = d.b),
    'a_skin', (select skin_id from public.ww_items where id = d.a_item), 'b_skin', (select skin_id from public.ww_items where id = d.b_item),
    'a_wins', d.a_wins, 'b_wins', d.b_wins, 'last', d.last, 'winner', (select username from public.profiles where id = d.winner),
    'i_moved', case when d.a = auth.uid() then d.a_move is not null else d.b_move is not null end,
    'they_moved', case when d.a = auth.uid() then d.b_move is not null else d.a_move is not null end,
    'idle', extract(epoch from now() - d.updated_at)::int) $$;

create or replace function public.duel_create(item bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d public.ww_duels;
begin
  if not exists (select 1 from public.ww_items where id = item and user_id = auth.uid() and not listed) then raise exception 'pick one of your skins'; end if;
  if exists (select 1 from public.ww_duels where a = auth.uid() and status = 'open') then raise exception 'you already have a duel waiting'; end if;
  update public.ww_items set listed = true where id = item;
  perform public.ww_fix_loadout(auth.uid());
  insert into public.ww_duels (a, a_item) values (auth.uid(), item) returning * into d;
  return public.duel_view(d);
end $$;

create or replace function public.duel_open() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', d.id, 'by', p.username, 'skin', i.skin_id, 'value', public.ww_item_value(i.id), 'mine', d.a = auth.uid()) order by d.created_at desc), '[]')
    from public.ww_duels d join public.profiles p on p.id = d.a join public.ww_items i on i.id = d.a_item
   where d.status = 'open' and d.created_at > now() - interval '1 day' $$;

create or replace function public.duel_join(duel bigint, item bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d public.ww_duels; v1 int; v2 int;
begin
  select * into d from public.ww_duels where id = duel and status = 'open' for update;
  if d is null then raise exception 'that duel has already started or ended'; end if;
  if d.a = auth.uid() then raise exception 'you can''t duel yourself'; end if;
  if not exists (select 1 from public.ww_items where id = item and user_id = auth.uid() and not listed) then raise exception 'pick one of your skins'; end if;
  v1 := public.ww_item_value(d.a_item); v2 := public.ww_item_value(item);
  if v2 < v1 / 2 or v2 > v1 * 2 then raise exception 'your skin must be worth between % and % CC', v1 / 2, v1 * 2; end if;
  update public.ww_items set listed = true where id = item;
  perform public.ww_fix_loadout(auth.uid());
  update public.ww_duels set b = auth.uid(), b_item = item, status = 'live', updated_at = now() where id = duel returning * into d;
  return public.duel_view(d);
end $$;

-- the winner gets both skins
create or replace function public.duel_finish(duel bigint, win uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d public.ww_duels;
begin
  update public.ww_duels set status = 'done', winner = win, updated_at = now() where id = duel returning * into d;
  update public.ww_items set user_id = win, listed = false where id in (d.a_item, d.b_item);
  perform public.ww_fix_loadout(d.a); perform public.ww_fix_loadout(d.b);
end $$;
revoke all on function public.duel_finish(bigint, uuid) from public, anon, authenticated;

create or replace function public.duel_move(duel bigint, m int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d public.ww_duels; r int;
begin
  if m not in (0, 1, 2) then raise exception 'bad move'; end if;
  select * into d from public.ww_duels where id = duel and status = 'live' and auth.uid() in (a, b) for update;
  if d is null then raise exception 'that duel isn''t running'; end if;
  if d.a = auth.uid() then if d.a_move is null then d.a_move := m; end if; else if d.b_move is null then d.b_move := m; end if; end if;
  if d.a_move is not null and d.b_move is not null then
    r := (d.a_move - d.b_move + 3) % 3;      -- 0 tie, 1 = b wins, 2 = a wins
    d.last := jsonb_build_object('a', d.a_move, 'b', d.b_move, 'won', case r when 0 then 'tie' when 2 then 'a' else 'b' end);
    if r = 2 then d.a_wins := d.a_wins + 1; elsif r = 1 then d.b_wins := d.b_wins + 1; end if;
    d.a_move := null; d.b_move := null;
  end if;
  update public.ww_duels set a_move = d.a_move, b_move = d.b_move, a_wins = d.a_wins, b_wins = d.b_wins, last = d.last, updated_at = now() where id = duel;
  if d.a_wins >= 2 then perform public.duel_finish(duel, d.a); elsif d.b_wins >= 2 then perform public.duel_finish(duel, d.b); end if;
  select * into d from public.ww_duels where id = duel;
  return public.duel_view(d);
end $$;

-- state; if the other player hasn't moved for 45 seconds after you did, you win
create or replace function public.duel_state(duel bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d public.ww_duels; mine boolean; theirs boolean;
begin
  select * into d from public.ww_duels where id = duel and auth.uid() in (a, coalesce(b, a));
  if d is null then raise exception 'no such duel'; end if;
  if d.status = 'live' and now() - d.updated_at > interval '45 seconds' then
    mine := case when d.a = auth.uid() then d.a_move is not null else d.b_move is not null end;
    theirs := case when d.a = auth.uid() then d.b_move is not null else d.a_move is not null end;
    if mine and not theirs then perform public.duel_finish(duel, auth.uid()); select * into d from public.ww_duels where id = duel; end if;
  end if;
  return public.duel_view(d);
end $$;

create or replace function public.duel_cancel(duel bigint) returns void
language plpgsql security definer set search_path = public as $$
declare d public.ww_duels;
begin
  select * into d from public.ww_duels where id = duel and a = auth.uid() and status = 'open' for update;
  if d is null then raise exception 'you can only cancel your own duel before someone joins'; end if;
  update public.ww_duels set status = 'cancelled' where id = duel;
  update public.ww_items set listed = false where id = d.a_item;
end $$;

grant execute on function public.ww_apply_sticker(bigint, bigint, real, real), public.ww_sticker_move(bigint, int, real, real), public.ww_sticker_remove(bigint, int),
  public.npc_list(), public.npc_buy(int, bigint), public.duel_create(bigint), public.duel_open(), public.duel_join(bigint, bigint),
  public.duel_move(bigint, int), public.duel_state(bigint), public.duel_cancel(bigint) to authenticated;
select 'duels, sellers and stickers ready' as ok;
