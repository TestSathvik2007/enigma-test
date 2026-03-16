-- 1. Create the base profiles table (linked to auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  name text,
  usn text,
  department text,
  year text,
  skills text[],
  github text,
  linkedin text,
  reputation_score integer default 0,
  is_admin boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- 2. Create the achievements table
create table public.achievements (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  category text not null,
  image_url text,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.achievements enable row level security;

-- 3. Create the projects table
create table public.projects (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  tech_stack text[],
  github_link text,
  demo_link text,
  stars integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.projects enable row level security;

-- 4. Create the opportunities table (Admins only manage this)
create table public.opportunities (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text not null,
  deadline timestamp with time zone not null,
  link text,
  created_by uuid references public.profiles(id) on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.opportunities enable row level security;

-- 5. Create the teams (Project/Hackathon Builder)
create table public.teams (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  required_roles text[],
  required_skills text[],
  team_size integer not null,
  deadline timestamp with time zone,
  status text default 'open' check (status in ('open', 'closed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.teams enable row level security;

-- Set up RLS Policies

-- PROFILES
-- Anyone can view profiles
create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

-- Users can insert their own profile
create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

-- Users can update own profile
create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);


-- ACHIEVEMENTS
-- Approved achievements are viewable by everyone
create policy "Approved achievements are viewable by everyone." on achievements
  for select using (status = 'approved');

-- Users can view all their own achievements (including pending/rejected)
create policy "Users can view their own achievements." on achievements
  for select using (auth.uid() = user_id);

-- Admins can view all achievements
create policy "Admins can view all achievements." on achievements
  for select using (
    exists (select 1 from profiles where id = auth.uid() and is_admin = true)
  );

-- Users can insert their own achievements
create policy "Users can insert their own achievements." on achievements
  for insert with check (auth.uid() = user_id);

-- Admins can update any achievement (for approval)
create policy "Admins can update any achievement." on achievements
  for update using (
    exists (select 1 from profiles where id = auth.uid() and is_admin = true)
  );


-- PROJECTS
-- Projects are viewable by everyone
create policy "Projects are viewable by everyone." on projects
  for select using (true);

-- Users can insert their own projects
create policy "Users can insert their own projects." on projects
  for insert with check (auth.uid() = user_id);

-- Users can update their own projects
create policy "Users can update their own projects." on projects
  for update using (auth.uid() = user_id);

-- Users can delete their own projects
create policy "Users can delete their own projects." on projects
  for delete using (auth.uid() = user_id);


-- OPPORTUNITIES
-- Opportunities are viewable by everyone
create policy "Opportunities are viewable by everyone." on opportunities
  for select using (true);

-- Admins can insert opportunities
create policy "Admins can insert opportunities." on opportunities
  for insert with check (
    exists (select 1 from profiles where id = auth.uid() and is_admin = true)
  );

-- Admins can update opportunities
create policy "Admins can update opportunities." on opportunities
  for update using (
    exists (select 1 from profiles where id = auth.uid() and is_admin = true)
  );

-- Admins can delete opportunities
create policy "Admins can delete opportunities." on opportunities
  for delete using (
    exists (select 1 from profiles where id = auth.uid() and is_admin = true)
  );


-- TRIGGER FOR NEW USERS
-- Create a trigger to automatically create a profile entry when a new user signs up
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
