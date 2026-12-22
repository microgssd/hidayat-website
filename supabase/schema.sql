-- Al Hidayat: run this once in your Supabase project (SQL Editor, New query, paste, Run). Running it again is safe.
-- Only your own server can read or change these tables, using the secret key. Visitors have no access at all.

create table if not exists public.users (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.users is 'accounts, membership and bought books';
alter table public.users enable row level security;
revoke all on public.users from anon, authenticated;
grant select, insert, update, delete on public.users to service_role;

create table if not exists public.emails (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.emails is 'finds an account by email';
alter table public.emails enable row level security;
revoke all on public.emails from anon, authenticated;
grant select, insert, update, delete on public.emails to service_role;

create table if not exists public.sessions (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.sessions is 'signed-in browsers and phones';
alter table public.sessions enable row level security;
revoke all on public.sessions from anon, authenticated;
grant select, insert, update, delete on public.sessions to service_role;

create table if not exists public.progress (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.progress is 'prayers, fasts, khatam, tasbih, bookmarks, stories read';
alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update, delete on public.progress to service_role;

create table if not exists public.prefs (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.prefs is 'city, prayer method, moon sighting, reciter';
alter table public.prefs enable row level security;
revoke all on public.prefs from anon, authenticated;
grant select, insert, update, delete on public.prefs to service_role;

create table if not exists public.kids (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.kids is 'children in the kids corner: nickname, age group, chosen habits';
alter table public.kids enable row level security;
revoke all on public.kids from anon, authenticated;
grant select, insert, update, delete on public.kids to service_role;

create table if not exists public.orders (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.orders is 'purchases and gifts';
alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;
grant select, insert, update, delete on public.orders to service_role;

create table if not exists public.voices (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.voices is 'recordings of the words of salah, added in Admin';
alter table public.voices enable row level security;
revoke all on public.voices from anon, authenticated;
grant select, insert, update, delete on public.voices to service_role;

create table if not exists public.usage (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.usage is 'daily counters';
alter table public.usage enable row level security;
revoke all on public.usage from anon, authenticated;
grant select, insert, update, delete on public.usage to service_role;

create table if not exists public.settings (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.settings is 'prices, links, notice, admin log';
alter table public.settings enable row level security;
revoke all on public.settings from anon, authenticated;
grant select, insert, update, delete on public.settings to service_role;

create table if not exists public.stories (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.stories is 'stories written or changed by the admin';
alter table public.stories enable row level security;
revoke all on public.stories from anon, authenticated;
grant select, insert, update, delete on public.stories to service_role;

create table if not exists public.handoff (id text primary key, doc jsonb not null, rev bigint not null default 1, created_at timestamptz not null default now());
comment on table public.handoff is 'one-time codes that open the website from the app';
alter table public.handoff enable row level security;
revoke all on public.handoff from anon, authenticated;
grant select, insert, update, delete on public.handoff to service_role;

create index if not exists sessions_user on public.sessions ((doc->>'user'));
create index if not exists orders_user on public.orders ((doc->>'user'));
