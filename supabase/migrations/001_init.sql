-- Profiles
create table profiles (
  id uuid references auth.users primary key,
  plan text default 'free',
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Usage tracking
create table usage (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  tool text not null,
  country text not null default 'TR',
  created_at timestamptz default now()
);

alter table usage enable row level security;
create policy "Users can view own usage" on usage for select using (auth.uid() = user_id);
create policy "Users can insert own usage" on usage for insert with check (auth.uid() = user_id);

-- Deals
create table deals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  name text not null,
  sector text,
  product text,
  status text default 'active',
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table deals enable row level security;
create policy "Users can CRUD own deals" on deals using (auth.uid() = user_id);
