-- Phase 7C: names cannot imitate Seatbelt roles. This is the server copy of
-- validateFullName in src/lib/inputValidation.ts; the real ADMIN/STAFF stamp
-- comes only from server data (account_links), never from profile text.
--
-- protect_platform_profile_name (20261010034001) moves the submitted name into
-- account_details.legal_name on INSERT and then replaces profiles.full_name with
-- the initials or 'Seatbelt member'. BEFORE triggers on the same event fire in
-- name order, so this trigger is named check_reserved_profile_name to run first
-- and test the name the person submitted, not the replacement value.
-- Existing rows are not changed or re-checked.
create function public.check_reserved_profile_name()
returns trigger language plpgsql security definer set search_path='' as $$
begin
  if new.full_name is null then
    return new;
  end if;
  if tg_op='UPDATE' and new.full_name is not distinct from old.full_name then
    return new;
  end if;
  if new.full_name ~* '\m(admin|administrator|staff|seatbelt|support|moderator)\M' then
    raise exception 'Names cannot include Admin, Staff, Seatbelt, Support or Moderator.'
      using errcode='check_violation';
  end if;
  return new;
end;
$$;
revoke all on function public.check_reserved_profile_name() from public,anon,authenticated;

create trigger check_reserved_profile_name before insert or update of full_name on public.profiles
  for each row execute function public.check_reserved_profile_name();
