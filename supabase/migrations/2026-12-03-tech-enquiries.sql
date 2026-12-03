-- Enquiries from the Potter's Tech page. Only the server (service role) reads or writes them.
create table if not exists tech_enquiries (
  id uuid primary key default gen_random_uuid(),
  service text not null check (service in ('website', 'booking', 'merch', 'several')),
  name text not null,
  email text not null,
  current_site text,
  message text,
  created_at timestamptz not null default now()
);
alter table tech_enquiries enable row level security;
