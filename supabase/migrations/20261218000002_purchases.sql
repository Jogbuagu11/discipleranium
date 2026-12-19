create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  product text not null default 'full_access',
  stripe_session_id text,
  amount integer,
  currency text default 'usd',
  created_at timestamptz default now(),
  unique (user_id, product)
);

alter table public.purchases enable row level security;

create policy "Users can read own purchases"
  on public.purchases for select
  using (auth.uid() = user_id);
