-- =====================================================================
-- DREX update 019: admin can give and remove stickers and wild cards.
-- Paste into Supabase > SQL Editor and press Run. Safe to run again. Run 013-018 first.
-- =====================================================================
create or replace function public.admin_extras(target uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  return jsonb_build_object(
    'stickers', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'sticker', sticker) order by id desc) from public.ww_sticker_items where user_id = target), '[]'),
    'wilds', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'rarity', rarity, 'kind', kind, 'roles', roles, 'label', label) order by id desc) from public.ww_wilds where user_id = target), '[]'));
end $$;

create or replace function public.admin_give_sticker(target uuid, st text) returns bigint
language plpgsql security definer set search_path = public as $$
declare sid bigint;
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  insert into public.ww_sticker_items (user_id, sticker) values (target, st) returning id into sid;
  return sid;
end $$;

create or replace function public.admin_take_sticker(sid bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  delete from public.ww_sticker_items where id = sid;
end $$;

create or replace function public.admin_take_wild(wid bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_owner() then raise exception 'owner only'; end if;
  delete from public.ww_wilds where id = wid;
end $$;

grant execute on function public.admin_extras(uuid), public.admin_give_sticker(uuid, text), public.admin_take_sticker(bigint), public.admin_take_wild(bigint) to authenticated;
select 'admin extras ready' as ok;
