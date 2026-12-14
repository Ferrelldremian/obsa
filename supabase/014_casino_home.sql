-- =====================================================================
-- DREX update 014: casino games (Plinko, Blackjack, Roulette) with pretend CC,
-- and a "post to Home" choice for posts. Paste into Supabase > SQL Editor, Run.
-- Safe to run more than once. Needs 013 first.
-- =====================================================================

-- ---------- 1. posts: Home feed or profile only ----------
alter table public.posts add column if not exists home boolean not null default true;
-- the owner's existing posts stay on their profile only
update public.posts set home = false where user_id = (select id from public.drex_owner limit 1);

-- ---------- 2. Plinko: 12 rows, the ball's path is rolled here ----------
create or replace function public.casino_plinko(bet integer, risk text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare path int[] := '{}'; slot int := 0; m numeric; w public.wallets; i int; b int;
  lowm numeric[] := array[8,3,1.6,1.3,1.1,0.9,0.5,0.9,1.1,1.3,1.6,3,8];
  highm numeric[] := array[60,16,5,2,1,0.4,0.3,0.4,1,2,5,16,60];
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  if risk not in ('low','high') then raise exception 'pick low or high risk'; end if;
  w := public.ww_take_cash(bet);
  for i in 1..12 loop b := (random() < 0.5)::int; path := path || b; slot := slot + b; end loop;
  m := case risk when 'low' then lowm[slot + 1] else highm[slot + 1] end;
  update public.wallets set cash = cash + floor(bet * m), updated_at = now() where user_id = auth.uid() returning * into w;
  return jsonb_build_object('path', path, 'slot', slot, 'mult', m, 'win', floor(bet * m), 'cash', w.cash);
end $$;

-- ---------- 3. Roulette: one European wheel (0-36) ----------
create or replace function public.casino_roulette(bet integer, pick text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n int := floor(random() * 37); red boolean; pay int := 0; w public.wallets;
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  red := n in (1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36);
  if pick not in ('red','black','even','odd','low','high') and pick !~ '^([0-9]|[12][0-9]|3[0-6])$' then raise exception 'bad bet'; end if;
  w := public.ww_take_cash(bet);
  pay := case
    when pick ~ '^[0-9]+$' then case when n = pick::int then bet * 36 else 0 end
    when n = 0 then 0
    when pick = 'red' and red then bet * 2 when pick = 'black' and not red then bet * 2
    when pick = 'even' and n % 2 = 0 then bet * 2 when pick = 'odd' and n % 2 = 1 then bet * 2
    when pick = 'low' and n <= 18 then bet * 2 when pick = 'high' and n >= 19 then bet * 2
    else 0 end;
  if pay > 0 then update public.wallets set cash = cash + pay, updated_at = now() where user_id = auth.uid() returning * into w; end if;
  return jsonb_build_object('n', n, 'red', red, 'win', pay, 'cash', w.cash);
end $$;

-- ---------- 4. Blackjack: the deck and the dealer's hidden card stay on the server ----------
create table if not exists public.casino_bj (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  bet     integer not null,
  deck    int[] not null,
  player  int[] not null,
  dealer  int[] not null,
  done    boolean not null default false
);
alter table public.casino_bj enable row level security;
revoke all on public.casino_bj from authenticated, anon;

create or replace function public.bj_total(h int[]) returns int
language plpgsql immutable as $$
declare t int := 0; aces int := 0; c int; v int;
begin
  foreach c in array h loop v := c % 13 + 1; if v = 1 then aces := aces + 1; t := t + 11; elsif v >= 10 then t := t + 10; else t := t + v; end if; end loop;
  while t > 21 and aces > 0 loop t := t - 10; aces := aces - 1; end loop;
  return t;
end $$;

create or replace function public.bj_view(g public.casino_bj, result text, win int, cash bigint) returns jsonb
language sql stable as $$
  select jsonb_build_object('bet', g.bet, 'player', g.player, 'ptotal', public.bj_total(g.player),
    'dealer', case when g.done then g.dealer else array[g.dealer[1]] end,
    'dtotal', case when g.done then public.bj_total(g.dealer) else public.bj_total(array[g.dealer[1]]) end,
    'done', g.done, 'result', result, 'win', win, 'cash', cash, 'canDouble', not g.done and array_length(g.player, 1) = 2) $$;

-- finishes the hand: dealer draws to 17, then pays out
create or replace function public.bj_finish(uid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare g public.casino_bj; p int; d int; res text; pay int := 0; w public.wallets;
begin
  select * into g from public.casino_bj where user_id = uid;
  p := public.bj_total(g.player);
  if p <= 21 then
    while public.bj_total(g.dealer) < 17 loop g.dealer := g.dealer || g.deck[1]; g.deck := g.deck[2:]; end loop;
  end if;
  d := public.bj_total(g.dealer);
  if p > 21 then res := 'bust';
  elsif p = 21 and array_length(g.player, 1) = 2 and not (d = 21 and array_length(g.dealer, 1) = 2) then res := 'blackjack'; pay := g.bet * 5 / 2;
  elsif d > 21 or p > d then res := 'win'; pay := g.bet * 2;
  elsif p = d then res := 'push'; pay := g.bet;
  else res := 'lose'; end if;
  g.done := true;
  update public.casino_bj set dealer = g.dealer, deck = g.deck, done = true where user_id = uid;
  if pay > 0 then update public.wallets set cash = cash + pay, updated_at = now() where user_id = uid; end if;
  select * into w from public.wallets where user_id = uid;
  return public.bj_view(g, res, pay, w.cash);
end $$;
revoke all on function public.bj_finish(uuid) from public, anon, authenticated;

create or replace function public.bj_start(bet integer) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d int[]; g public.casino_bj; w public.wallets;
begin
  if bet < 10 or bet > 5000 then raise exception 'bets are 10 to 5,000 CC'; end if;
  if exists (select 1 from public.casino_bj where user_id = auth.uid() and not done) then raise exception 'finish your current hand first'; end if;
  w := public.ww_take_cash(bet);
  select array_agg(c order by random()) into d from generate_series(0, 51) c;
  insert into public.casino_bj (user_id, bet, deck, player, dealer, done) values (auth.uid(), bet, d[5:], array[d[1], d[3]], array[d[2], d[4]], false)
  on conflict (user_id) do update set bet = excluded.bet, deck = excluded.deck, player = excluded.player, dealer = excluded.dealer, done = false
  returning * into g;
  if public.bj_total(g.player) = 21 then return public.bj_finish(auth.uid()); end if;
  return public.bj_view(g, null, 0, w.cash);
end $$;

create or replace function public.bj_act(act text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare g public.casino_bj; w public.wallets;
begin
  select * into g from public.casino_bj where user_id = auth.uid() and not done;
  if g is null then raise exception 'no hand in play'; end if;
  if act = 'double' then
    if array_length(g.player, 1) <> 2 then raise exception 'you can only double on your first two cards'; end if;
    w := public.ww_take_cash(g.bet);
    update public.casino_bj set bet = bet * 2, player = player || deck[1], deck = deck[2:] where user_id = auth.uid();
    return public.bj_finish(auth.uid());
  elsif act = 'hit' then
    update public.casino_bj set player = player || deck[1], deck = deck[2:] where user_id = auth.uid() returning * into g;
    if public.bj_total(g.player) >= 21 then return public.bj_finish(auth.uid()); end if;
    select * into w from public.wallets where user_id = auth.uid();
    return public.bj_view(g, null, 0, w.cash);
  elsif act = 'stand' then return public.bj_finish(auth.uid());
  elsif act = 'state' then select * into w from public.wallets where user_id = auth.uid(); return public.bj_view(g, null, 0, w.cash);
  else raise exception 'hit, stand or double'; end if;
end $$;

grant execute on function public.casino_plinko(integer, text), public.casino_roulette(integer, text), public.bj_start(integer), public.bj_act(text) to authenticated;

select 'casino ready' as ok;
