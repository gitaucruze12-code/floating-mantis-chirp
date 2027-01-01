-- ADVENTRA database: reviews and requests from visitors.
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

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  ref bigint generated always as identity (start with 1001) unique, -- shown to visitors as ADV-1001
  created_at timestamptz not null default now(),
  type text not null check (type ~ '^[a-z-]{2,30}$'), -- kinds are listed in src/data/requestTypes.ts
  about_path text check (length(about_path) <= 200), -- the listing it is about, if any
  about_name text check (length(about_name) <= 120),
  name text not null check (length(trim(name)) between 1 and 80),
  phone text check (length(phone) <= 40),
  email text check (length(email) <= 160),
  reply_by text not null check (reply_by in ('Phone call', 'WhatsApp', 'Email')),
  answers jsonb not null default '{}' check (jsonb_typeof(answers) = 'object' and length(answers::text) <= 8000),
  status text not null default 'new' check (status in ('new', 'contacted', 'in_progress', 'won', 'lost')),
  follow_up_on date,
  first_reply_at timestamptz, -- when it first left "new"
  closed_at timestamptz,
  check (coalesce(phone, '') <> '' or coalesce(email, '') <> '')
);
-- Booking forms don't ask how to reply.
alter table public.requests drop constraint if exists requests_reply_by_check;
alter table public.requests add constraint requests_reply_by_check check (reply_by in ('Phone call', 'WhatsApp', 'Email', 'Any'));
create index if not exists requests_newest on public.requests (created_at desc);

create table if not exists public.request_notes (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests (id) on delete cascade,
  created_at timestamptz not null default now(),
  body text not null check (length(trim(body)) between 1 and 2000)
);
create index if not exists request_notes_request on public.request_notes (request_id, created_at);

-- Moves anything from the first version of this database, then removes the old table.
do $$
begin
  if to_regclass('public.enquiries') is not null then
    insert into public.requests (created_at, type, name, phone, email, reply_by, answers, status)
    select created_at, 'question', left(coalesce(nullif(trim(answers ->> 'Name'), ''), nullif(trim(answers ->> 'Manager'), ''), 'Unknown'), 80),
      left(coalesce(nullif(answers ->> 'Phone', ''), 'Not given'), 40), left(answers ->> 'Email', 160), 'Phone call',
      answers, case when done then 'contacted' else 'new' end
    from public.enquiries order by created_at;
    drop table public.enquiries;
  end if;
end $$;

create or replace function public.track_request() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.status is distinct from old.status then
    if new.status <> 'new' then new.first_reply_at := coalesce(old.first_reply_at, now()); end if;
    new.closed_at := case when new.status in ('won', 'lost') then now() end;
  end if;
  return new;
end $$;
drop trigger if exists track_request on public.requests;
create trigger track_request before update on public.requests for each row execute function public.track_request();

-- The only way for a visitor to send a request. It returns the reference number and nothing else.
create or replace function public.send_request(
  p_type text, p_name text, p_phone text, p_email text, p_reply_by text, p_answers jsonb,
  p_about_path text default null, p_about_name text default null
) returns text
language plpgsql security definer set search_path = '' as $$
declare new_ref bigint;
begin
  -- Slows down anyone trying to flood the inbox.
  if (select count(*) from public.requests where created_at > now() - interval '1 minute') >= 20
    or (select count(*) from public.requests where created_at > now() - interval '1 hour'
        and (phone = nullif(trim(p_phone), '') or email = nullif(trim(p_email), ''))) >= 10 then
    raise exception 'Too many requests' using errcode = 'P0001';
  end if;
  insert into public.requests (type, name, phone, email, reply_by, answers, about_path, about_name)
  values (p_type, trim(p_name), nullif(trim(p_phone), ''), nullif(trim(p_email), ''), p_reply_by, coalesce(p_answers, '{}'), p_about_path, p_about_name)
  returning ref into new_ref;
  return 'ADV-' || new_ref;
end $$;

-- Nobody can touch a table until a rule below allows it.
alter table public.admins enable row level security;
alter table public.reviews enable row level security;
alter table public.requests enable row level security;
alter table public.request_notes enable row level security;
revoke all on public.admins, public.reviews, public.requests, public.request_notes from anon, authenticated;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Visitors can read approved reviews and send new ones. They can't choose the status or the date.
grant select on public.reviews to anon;
grant insert (subject, place, name, rating, body) on public.reviews to anon;
revoke all on function public.send_request(text, text, text, text, text, jsonb, text, text) from public;
grant execute on function public.send_request(text, text, text, text, text, jsonb, text, text) to anon, authenticated;
revoke all on function public.track_request() from public, anon, authenticated;
grant select, update, delete on public.reviews to authenticated;
grant select, delete, update (status, follow_up_on) on public.requests to authenticated;
grant select, insert, delete on public.request_notes to authenticated;

drop policy if exists "Visitors read approved reviews" on public.reviews;
create policy "Visitors read approved reviews" on public.reviews for select to anon using (status = 'approved');
drop policy if exists "Visitors send reviews" on public.reviews;
create policy "Visitors send reviews" on public.reviews for insert to anon with check (status = 'pending');
drop policy if exists "Owner manages reviews" on public.reviews;
create policy "Owner manages reviews" on public.reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Owner manages requests" on public.requests;
create policy "Owner manages requests" on public.requests for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Owner manages notes" on public.request_notes;
create policy "Owner manages notes" on public.request_notes for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Calendar and staff permissions. ------------------------------------------------

-- The owner can do everything. Staff can only do what is listed for them.
alter table public.admins add column if not exists role text not null default 'owner' check (role in ('owner', 'staff'));
alter table public.admins add column if not exists permissions text[] not null default '{}';

create or replace function public.has_permission(p text) returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = auth.uid() and (role = 'owner' or p = any (permissions))) $$;

create or replace function public.my_access() returns jsonb
language sql stable security definer set search_path = ''
as $$ select jsonb_build_object('role', role, 'permissions', to_jsonb(permissions)) from public.admins where user_id = auth.uid() $$;

create or replace function public.list_team() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.admins where user_id = auth.uid() and role = 'owner') then
    raise exception 'Only the owner can see the team' using errcode = '42501';
  end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('user_id', a.user_id, 'email', u.email, 'role', a.role, 'permissions', to_jsonb(a.permissions)) order by a.role, u.email), '[]')
    from public.admins a join auth.users u on u.id = a.user_id);
end $$;

-- Gives an existing user staff access, or changes it. The user is created under Authentication > Users.
create or replace function public.save_staff(p_email text, p_permissions text[]) returns boolean
language plpgsql security definer set search_path = '' as $$
declare target uuid;
begin
  if not exists (select 1 from public.admins where user_id = auth.uid() and role = 'owner') then
    raise exception 'Only the owner can change the team' using errcode = '42501';
  end if;
  select id into target from auth.users where lower(email) = lower(trim(p_email));
  if target is null then return false; end if;
  insert into public.admins (user_id, role, permissions) values (target, 'staff', p_permissions)
  on conflict (user_id) do update set permissions = excluded.permissions where public.admins.role = 'staff';
  return true;
end $$;

create or replace function public.remove_staff(p_user uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.admins where user_id = auth.uid() and role = 'owner') then
    raise exception 'Only the owner can change the team' using errcode = '42501';
  end if;
  delete from public.admins where user_id = p_user and role = 'staff';
  return found;
end $$;

revoke all on function public.has_permission(text), public.my_access(), public.list_team(), public.save_staff(text, text[]), public.remove_staff(uuid) from public, anon;
grant execute on function public.has_permission(text), public.my_access(), public.list_team(), public.save_staff(text, text[]), public.remove_staff(uuid) to authenticated;

-- Dates a home is taken. "end_date" is the day the guest leaves, so it is free again.
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  property_id text not null check (length(property_id) between 1 and 80),
  start_date date not null,
  end_date date not null,
  note text check (length(note) <= 500), -- only the team sees this
  check (end_date > start_date)
);
create index if not exists bookings_home on public.bookings (property_id, start_date);

create or replace function public.check_booking() returns trigger
language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from public.bookings b where b.property_id = new.property_id and b.id <> new.id
      and b.start_date < new.end_date and new.start_date < b.end_date) then
    raise exception 'Those dates overlap another booking' using errcode = '23P01';
  end if;
  return new;
end $$;
drop trigger if exists check_booking on public.bookings;
create trigger check_booking before insert or update on public.bookings for each row execute function public.check_booking();
revoke all on function public.check_booking() from public, anon, authenticated;

alter table public.bookings enable row level security;
revoke all on public.bookings from anon, authenticated;
-- Visitors see which dates are taken, never the note.
grant select (property_id, start_date, end_date) on public.bookings to anon;
grant select, insert, delete on public.bookings to authenticated;
drop policy if exists "Visitors see taken dates" on public.bookings;
create policy "Visitors see taken dates" on public.bookings for select to anon using (end_date >= current_date);
drop policy if exists "Team manages bookings" on public.bookings;
create policy "Team manages bookings" on public.bookings for all to authenticated using (public.has_permission('calendar')) with check (public.has_permission('calendar'));

-- Each part of the inbox now needs its own permission. The team can also add reviews.
grant insert (subject, place, name, rating, body, status) on public.reviews to authenticated;
drop policy if exists "Owner manages reviews" on public.reviews;
create policy "Owner manages reviews" on public.reviews for all to authenticated using (public.has_permission('reviews')) with check (public.has_permission('reviews'));
drop policy if exists "Owner manages requests" on public.requests;
create policy "Owner manages requests" on public.requests for all to authenticated using (public.has_permission('requests')) with check (public.has_permission('requests'));
drop policy if exists "Owner manages notes" on public.request_notes;
create policy "Owner manages notes" on public.request_notes for all to authenticated using (public.has_permission('requests')) with check (public.has_permission('requests'));

-- A small picture of the reviewer, kept with the review.
alter table public.reviews add column if not exists photo text check (photo is null or (length(photo) <= 60000 and photo like 'data:image/jpeg;base64,%'));
grant insert (photo) on public.reviews to anon, authenticated;

-- Visitor counts. A visitor is a random number kept in their browser, with no name or address.
create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  visitor uuid not null,
  path text not null check (path ~ '^/' and length(path) <= 200)
);
create index if not exists page_views_newest on public.page_views (created_at desc);
alter table public.page_views enable row level security;
revoke all on public.page_views from anon, authenticated;

create or replace function public.track_view(p_visitor uuid, p_path text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  -- Slows down anyone trying to inflate the numbers or fill the database.
  if (select count(*) from public.page_views where created_at > now() - interval '1 minute') >= 600
    or (select count(*) from public.page_views where visitor = p_visitor and created_at > now() - interval '1 minute') >= 60 then
    return;
  end if;
  insert into public.page_views (visitor, path) values (p_visitor, p_path);
end $$;

-- Days are counted in Kenya time.
create or replace function public.visit_stats() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare today timestamptz := date_trunc('day', now() at time zone 'Africa/Nairobi') at time zone 'Africa/Nairobi';
begin
  if not public.has_permission('requests') then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  return (
    with recent as (select * from public.page_views where created_at >= today - interval '29 days')
    select jsonb_build_object(
      'online', (select count(distinct visitor) from recent where created_at > now() - interval '5 minutes'),
      'today', (select jsonb_build_object('visitors', count(distinct visitor), 'views', count(*)) from recent where created_at >= today),
      'week', (select jsonb_build_object('visitors', count(distinct visitor), 'views', count(*)) from recent where created_at >= today - interval '6 days'),
      'month', (select jsonb_build_object('visitors', count(distinct visitor), 'views', count(*)) from recent),
      'pages', (select coalesce(jsonb_agg(p order by p.views desc, p.path), '[]') from
        (select path, count(*) as views, count(distinct visitor) as visitors from recent group by path order by count(*) desc, path limit 10) p)
    )
  );
end $$;
revoke all on function public.track_view(uuid, text), public.visit_stats() from public, anon;
grant execute on function public.track_view(uuid, text) to anon, authenticated;
grant execute on function public.visit_stats() to authenticated;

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
