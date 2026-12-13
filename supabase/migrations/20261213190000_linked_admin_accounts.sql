-- Phase 7A: an Admin (later Staff) account is a separate login linked to the
-- person's regular Rider/Driver account. The regular account shows the role
-- stamp; only the linked account holds administrator authority in admin_roles.
create table public.account_links (
  linked_user_id uuid primary key references auth.users(id) on delete cascade,
  primary_user_id uuid not null references auth.users(id) on delete cascade,
  link_type text not null check (link_type in ('admin', 'staff')),
  created_at timestamptz not null default now(),
  constraint account_links_distinct check (linked_user_id <> primary_user_id),
  constraint account_links_one_per_type unique (primary_user_id, link_type)
);

create index account_links_primary_idx on public.account_links (primary_user_id);

alter table public.account_links enable row level security;

revoke all on table public.account_links from anon, authenticated;

comment on table public.account_links is
  'Links an Admin or Staff login (linked_user_id) to its owner''s regular account (primary_user_id). Service role only.';
