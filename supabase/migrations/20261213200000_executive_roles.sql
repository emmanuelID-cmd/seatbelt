-- Phase 7E: the two founders hold an executive rank. Their regular accounts show
-- the Diamond Imperial crown and an EXECUTIVE stamp. Titles are kept for records
-- only and are never shown on profiles; they may change later.
create table public.executive_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 40),
  created_at timestamptz not null default now()
);

alter table public.executive_roles enable row level security;

revoke all on table public.executive_roles from anon, authenticated;

comment on table public.executive_roles is
  'Founders with the executive rank (Diamond crown). Title is a private record, not displayed. Service role only.';

insert into public.executive_roles (user_id, title)
values
  ('e9c47534-c168-49d6-bc57-a923d72f96af', 'COO/CCO'),
  ('90275f26-cfe4-4208-b9d1-152131753d45', 'CEO');
