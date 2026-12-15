-- =====================================================================
-- DREX update 016: rarer Legendaries and Mythics, unique to each character.
--   Legendary: only skins 23 and 24 of each card (each character has its own 2)
--   Mythic:    only skin 8 of each card (each character has its own 1)
--   The old Arcana, Inferno and Eclipse skins become Epic (still animated).
--   Cases drop Legendaries and Mythics less often.
-- Paste into Supabase > SQL Editor and press Run. Safe to run again. Run 013, 014 and 015 first.
-- =====================================================================
update public.ww_skins s set
  rarity = x.rar,
  value  = case x.rar when 'common' then 100 when 'rare' then 350 when 'epic' then 1200 when 'legendary' then 6000 else 20000 end
from (select id, case
        when n in (1,3,9,10,17,18) then 'common'
        when n in (2,4,11,12,19,20,21) then 'rare'
        when n in (5,6,7,13,14,15,16,22) then 'epic'
        when n in (23,24) then 'legendary'
        else 'mythic' end as rar
      from (select id, (regexp_match(id, '-(\d+)$'))[1]::int as n from public.ww_skins where maker is null) q) x
where s.id = x.id;
-- the Eclipse Case only sells animated skins, so mark the new Legendaries and Mythics as animated
update public.ww_skins set fx = 'unique' where maker is null and (id ~ '-(23|24|8)$');

create or replace function public.ww_roll(case_id text) returns text
language plpgsql security definer set search_path = public as $$
declare r double precision := random() * 100; rar text;
begin
  if case_id = 'wolf' then rar := case when r < 52 then 'common' when r < 82 then 'rare' when r < 96.5 then 'epic' when r < 99.5 then 'legendary' else 'mythic' end;
  elsif case_id = 'moon' then rar := case when r < 28 then 'common' when r < 62 then 'rare' when r < 90 then 'epic' when r < 98.5 then 'legendary' else 'mythic' end;
  elsif case_id = 'alpha' then rar := case when r < 32 then 'rare' when r < 77 then 'epic' when r < 96 then 'legendary' else 'mythic' end;
  elsif case_id = 'eclipse' then
    rar := case when r < 40 then 'rare' when r < 82 then 'epic' when r < 97 then 'legendary' else 'mythic' end;
    return (select id from public.ww_skins where rarity = rar and fx is not null and maker is null order by random() limit 1);
  else raise exception 'no such case'; end if;
  return (select id from public.ww_skins where rarity = rar and maker is null order by random() limit 1);
end $$;
revoke execute on function public.ww_roll(text) from public, anon, authenticated;

select rarity, count(*) from public.ww_skins where maker is null group by rarity order by min(value);
