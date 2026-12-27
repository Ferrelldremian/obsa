-- The World's Vault: one shared vault for every visitor of /vault/ (no account needed).
-- Safe to run more than once. It adds new tables and functions only and touches nothing else in DREX.
create table if not exists public.vault_rounds (
  id          integer primary key,
  total       bigint not null default 1000000,
  broken      bigint not null default 0,
  people      integer not null default 0,
  started_at  timestamptz not null default now(),
  opened_at   timestamptz,
  last_device uuid,
  last_name   text
);
insert into public.vault_rounds (id) values (1) on conflict do nothing;

create table if not exists public.vault_devices (
  id      uuid primary key,
  round   integer not null,
  n       bigint not null default 0,       -- locks broken in this round
  day     date not null default current_date,
  today   integer not null default 0,
  credit  real not null default 1200,
  seen    timestamptz not null default now()
);
create index if not exists vault_devices_seen on public.vault_devices (seen);

create table if not exists public.vault_countries (
  round integer not null, code text not null, n bigint not null default 0, primary key (round, code)
);

create table if not exists public.vault_nets (   -- limits per connection; h is a salted hash that changes every day
  h text primary key, today integer not null default 0, credit real not null default 3600, seen timestamptz not null default now()
);
create table if not exists public.vault_salt (one boolean primary key default true check (one), s text not null default gen_random_uuid()::text);
insert into public.vault_salt default values on conflict do nothing;

-- nobody reads or writes the tables directly; everything goes through the two functions below
alter table public.vault_rounds    enable row level security;
alter table public.vault_devices   enable row level security;
alter table public.vault_countries enable row level security;
alter table public.vault_nets      enable row level security;
alter table public.vault_salt      enable row level security;
revoke all on public.vault_rounds, public.vault_devices, public.vault_countries, public.vault_nets, public.vault_salt from anon, authenticated;

-- break k locks (k = 0 only looks). Returns the state of the vault.
create or replace function public.vault_tap(d uuid, k integer default 0, c text default null)
returns json language plpgsql security definer set search_path = public as $$
declare
  r vault_rounds; v vault_devices; w vault_nets; took integer := 0; ask integer := greatest(0, least(coalesce(k, 0), 1200));
  code text := case when c ~ '^[A-Z]{2}$' then c else 'XX' end; ip text; hh text; tired boolean := false;
begin
  if d is null then raise exception 'no device'; end if;
  if ask > 0 then
    ip := split_part(coalesce(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ''), ',', 1);
    select md5(ip || current_date::text || s) into hh from vault_salt;
    -- always lock in the same order: connection, device, round
    insert into vault_nets (h) values (hh) on conflict (h) do nothing;
    select * into w from vault_nets where h = hh for update;
    w.credit := least(3600, w.credit + extract(epoch from clock_timestamp() - w.seen) * 200);
    insert into vault_devices (id, round) values (d, 0) on conflict (id) do nothing;
    select * into v from vault_devices where id = d for update;
    v.credit := least(1200, v.credit + extract(epoch from clock_timestamp() - v.seen) * 60);
    if v.day <> current_date then v.day := current_date; v.today := 0; end if;
    select * into r from vault_rounds order by id desc limit 1 for update;
    if r.opened_at < now() - interval '48 hours' then
      insert into vault_rounds (id) values (r.id + 1) on conflict (id) do nothing;
      select * into r from vault_rounds order by id desc limit 1 for update;
    end if;
    if v.round <> r.id then v.round := r.id; v.n := 0; end if;
    took := greatest(0, least(ask, floor(v.credit)::int, floor(w.credit)::int, 20000 - v.today, 60000 - w.today));
    tired := took < ask;
    if r.opened_at is not null then took := 0; tired := false; end if;
    took := least(took, r.total - r.broken);
    if took > 0 then
      if v.n = 0 then r.people := r.people + 1; end if;
      r.broken := r.broken + took;
      if r.broken >= r.total then r.opened_at := now(); r.last_device := d; end if;
      update vault_rounds set broken = r.broken, people = r.people, opened_at = r.opened_at, last_device = r.last_device where id = r.id;
      insert into vault_countries (round, code, n) values (r.id, code, took)
        on conflict on constraint vault_countries_pkey do update set n = vault_countries.n + excluded.n;
    end if;
    v.n := v.n + took;
    update vault_devices set round = v.round, n = v.n, day = v.day, today = v.today + took, credit = v.credit - took, seen = clock_timestamp() where id = d;
    update vault_nets set credit = w.credit - took, today = w.today + took, seen = clock_timestamp() where h = hh;
    if random() < 0.002 then
      delete from vault_nets where seen < now() - interval '1 day';
      delete from vault_devices where seen < now() - interval '90 days';
    end if;
  else
    select * into r from vault_rounds order by id desc limit 1;
    select * into v from vault_devices where id = d and round = r.id;
  end if;
  return json_build_object('round', r.id, 'total', r.total, 'broken', r.broken, 'people', r.people, 'took', took, 'tired', tired,
    'you', coalesce(v.n, 0), 'opened', r.opened_at is not null, 'name', r.last_name, 'sign', r.last_device = d and r.last_name is null,
    'now', (select count(*) from vault_devices where seen > now() - interval '30 seconds'),
    'countries', (select coalesce(json_agg(json_build_array(x.code, x.n)), '[]'::json) from (select y.code, y.n from vault_countries y where y.round = r.id and y.code <> 'XX' order by y.n desc limit 8) x));
end $$;

-- whoever broke the last lock may sign the door once
create or replace function public.vault_sign(d uuid, name text)
returns text language plpgsql security definer set search_path = public as $$
declare nm text := trim(regexp_replace(coalesce(name, ''), '\s+', ' ', 'g')); flat text;
begin
  if nm !~ '^[A-Za-z0-9 ._-]{2,16}$' then return 'bad'; end if;
  flat := regexp_replace(translate(lower(nm), '013457', 'oieast'), '[^a-z]', '', 'g');
  if flat ~ '(fuck|shit|cunt|nigg|fag|bitch|whore|slut|rape|nazi|hitler|porn|penis|dick|cock|pussy|babi|puki|pantat|sial|bodoh|kontol|memek|lancau|cibai|kimak|sex)' then return 'bad'; end if;
  update vault_rounds set last_name = nm where last_device = d and last_name is null and opened_at is not null
    and id = (select max(id) from vault_rounds);
  return case when found then 'ok' else 'no' end;
end $$;

revoke all on function public.vault_tap(uuid, integer, text) from public;
revoke all on function public.vault_sign(uuid, text) from public;
grant execute on function public.vault_tap(uuid, integer, text) to anon, authenticated;
grant execute on function public.vault_sign(uuid, text) to anon, authenticated;

-- to remove a name from the door later:  update public.vault_rounds set last_name = 'Somebody' where id = 1;
