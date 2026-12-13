-- DREX arcade: everyone's best score per game, for the Games leaderboards.
create table if not exists public.arcade_scores (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  game       text not null check (char_length(game) between 1 and 20),
  best       integer not null check (best >= 0 and best < 10000000),
  updated_at timestamptz not null default now(),
  primary key (user_id, game)
);
create index if not exists arcade_scores_game_best on public.arcade_scores (game, best desc);
alter table public.arcade_scores enable row level security;

drop policy if exists "arcade read" on public.arcade_scores;
create policy "arcade read" on public.arcade_scores for select to authenticated using (true);

-- scores only go in through this function, which keeps each person's best and nothing else
create or replace function public.submit_score(g text, s integer)
returns integer language sql security definer set search_path = public as $$
  insert into public.arcade_scores (user_id, game, best)
  values (auth.uid(), g, s)
  on conflict (user_id, game) do update
    set best = greatest(public.arcade_scores.best, excluded.best),
        updated_at = case when excluded.best > public.arcade_scores.best then now() else public.arcade_scores.updated_at end
  returning best;
$$;
revoke all on function public.submit_score(text, integer) from public, anon;
grant execute on function public.submit_score(text, integer) to authenticated;
