-- Emails every new request. Run after schema.sql, in Supabase under SQL Editor. Safe to run again.
-- Replace SCRIPT_URL with the web app address of supabase/email-script.gs, and SCRIPT_SECRET with its secret.

create extension if not exists pg_net;

create table if not exists public.email_settings (
  only_row boolean primary key default true check (only_row),
  url text not null,
  secret text not null
);
alter table public.email_settings enable row level security;
revoke all on public.email_settings from anon, authenticated;
insert into public.email_settings (url, secret) values ('SCRIPT_URL', 'SCRIPT_SECRET')
on conflict (only_row) do update set url = excluded.url, secret = excluded.secret;

create or replace function public.email_request() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform net.http_post(url := s.url, body := jsonb_build_object('secret', s.secret, 'request', to_jsonb(new)))
  from public.email_settings s;
  return new;
exception when others then
  -- A request is never lost because its email failed.
  raise warning 'Request email failed: %', sqlerrm;
  return new;
end $$;
revoke all on function public.email_request() from public, anon, authenticated;
drop trigger if exists email_request on public.requests;
create trigger email_request after insert on public.requests for each row execute function public.email_request();
