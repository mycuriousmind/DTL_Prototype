create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  tagline text not null default '',
  skills jsonb not null default '{}'::jsonb,
  target numeric(3,1) check (target between 6 and 10),
  work_style text check (work_style in ('Planner', 'Flexible', 'Last-minute')),
  chat text,
  weekly_hours smallint check (weekly_hours between 2 and 15),
  availability text[] not null default '{}',
  anonymous boolean not null default true,
  hide_schedule boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles: read own" on public.profiles;
create policy "Profiles: read own"
on public.profiles for select to authenticated
using ((select auth.uid()) = id);

drop policy if exists "Profiles: insert own" on public.profiles;
create policy "Profiles: insert own"
on public.profiles for insert to authenticated
with check ((select auth.uid()) = id);

drop policy if exists "Profiles: update own" on public.profiles;
create policy "Profiles: update own"
on public.profiles for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);
