-- Discipleranium: user profiles and game progress
-- Syncs with the client-side GameState when user is authenticated

-- User profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Explorer',
  avatar text not null default 'Zap',
  color text not null default 'primary',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Game progress (stores the full game state JSON)
create table public.game_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  xp integer not null default 0,
  streak integer not null default 0,
  last_active date,
  updated_at timestamptz not null default now()
);

alter table public.game_progress enable row level security;

create policy "Users can read own progress"
  on public.game_progress for select
  using (auth.uid() = user_id);

create policy "Users can upsert own progress"
  on public.game_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.game_progress for update
  using (auth.uid() = user_id);

-- Account deletion requests
create table public.deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reason text,
  status text not null default 'pending' check (status in ('pending', 'completed', 'cancelled')),
  requested_at timestamptz not null default now(),
  completed_at timestamptz
);

alter table public.deletion_requests enable row level security;

create policy "Users can read own deletion requests"
  on public.deletion_requests for select
  using (auth.uid() = user_id);

create policy "Users can create own deletion requests"
  on public.deletion_requests for insert
  with check (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', 'Explorer'));

  insert into public.game_progress (user_id, state)
  values (new.id, '{}'::jsonb);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger game_progress_updated_at
  before update on public.game_progress
  for each row execute function public.set_updated_at();
