-- ADVENTRA database: reviews and enquiries from visitors.
-- Run it in Supabase under SQL Editor. It is safe to run again.
-- Replace OWNER_EMAIL with the email of the user you created under Authentication > Users.

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  subject text not null check (subject ~ '^/[a-z0-9]' and length(subject) <= 200), -- page the review is about
  place text not null check (length(trim(place)) between 1 and 120),
  name text not null check (length(trim(name)) between 1 and 60),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (length(trim(body)) between 10 and 1500),
  status text not null default 'pending' check (status in ('pending', 'approved'))
);
create index if not exists reviews_approved on public.reviews (subject, created_at desc) where status = 'approved';

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form text not null check (length(form) between 1 and 160),
  answers jsonb not null check (jsonb_typeof(answers) = 'object' and length(answers::text) <= 8000),
  done boolean not null default false
);

-- Nobody can touch a table until a rule below allows it.
alter table public.admins enable row level security;
alter table public.reviews enable row level security;
alter table public.enquiries enable row level security;
revoke all on public.admins, public.reviews, public.enquiries from anon, authenticated;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Visitors can read approved reviews and send new ones. They can't choose the status or the date.
grant select on public.reviews to anon;
grant insert (subject, place, name, rating, body) on public.reviews to anon;
grant insert (form, answers) on public.enquiries to anon;
grant select, update, delete on public.reviews, public.enquiries to authenticated;

drop policy if exists "Visitors read approved reviews" on public.reviews;
create policy "Visitors read approved reviews" on public.reviews for select to anon using (status = 'approved');
drop policy if exists "Visitors send reviews" on public.reviews;
create policy "Visitors send reviews" on public.reviews for insert to anon with check (status = 'pending');
drop policy if exists "Visitors send enquiries" on public.enquiries;
create policy "Visitors send enquiries" on public.enquiries for insert to anon with check (true);
drop policy if exists "Owner manages reviews" on public.reviews;
create policy "Owner manages reviews" on public.reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Owner manages enquiries" on public.enquiries;
create policy "Owner manages enquiries" on public.enquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Makes you the owner.
do $$
begin
  insert into public.admins (user_id)
  select id from auth.users where lower(email) = lower('OWNER_EMAIL')
  on conflict do nothing;
  if not exists (select 1 from public.admins a join auth.users u on u.id = a.user_id where lower(u.email) = lower('OWNER_EMAIL')) then
    raise exception 'No user has the email OWNER_EMAIL yet. Create it under Authentication > Users, then run this again.';
  end if;
end $$;
