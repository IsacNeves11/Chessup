-- Chess Up: schema inicial para autenticação e histórico individual.
-- Execute este arquivo uma única vez em Supabase > SQL Editor > New query.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'display_name', ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'Aluno'
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
revoke all on table public.profiles from anon, authenticated;
grant select, update on table public.profiles to authenticated;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  opponent_type text not null check (opponent_type in ('local', 'computer')),
  time_control text not null check (time_control in ('rapid', 'blitz', 'bullet')),
  result text not null check (result in ('white_win', 'black_win', 'draw')),
  termination text not null check (termination in ('checkmate', 'stalemate', 'timeout', 'draw')),
  pgn text not null default '',
  moves jsonb not null default '[]'::jsonb,
  move_count integer not null default 0 check (move_count >= 0),
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  started_at timestamptz,
  finished_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists games_user_finished_at_idx
  on public.games (user_id, finished_at desc);

alter table public.games enable row level security;
revoke all on table public.games from anon, authenticated;
grant select, insert, delete on table public.games to authenticated;

drop policy if exists "Users can view their own games" on public.games;
create policy "Users can view their own games"
  on public.games for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can save their own games" on public.games;
create policy "Users can save their own games"
  on public.games for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own games" on public.games;
create policy "Users can delete their own games"
  on public.games for delete
  to authenticated
  using ((select auth.uid()) = user_id);
