-- Pre-launch mode: one site-wide switch, a secret preview code, and a "tell me when you open" list.

create table if not exists site_settings (
  id int primary key default 1 check (id = 1),
  prelaunch boolean not null default false,
  preview_code text not null default substr(md5(random()::text), 1, 10),
  updated_at timestamptz not null default now()
);
insert into site_settings (id) values (1) on conflict (id) do nothing;
alter table site_settings enable row level security;
-- No policies: only the server (service role) reads or writes it.

create table if not exists launch_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now(),
  notified_at timestamptz
);
create unique index if not exists launch_signups_email_idx on launch_signups (lower(email));
alter table launch_signups enable row level security;
