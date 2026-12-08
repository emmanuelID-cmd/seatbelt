-- Nearby location precision (approved 2026-12-07; attorney and privacy review required before release).
-- Drivers who share now store their precise position instead of a 0.02-degree (about 1.4 mile) grid,
-- and searches use the position the Rider sends: precise, or offset on the device within the
-- Rider's chosen 25-200 ft radius. Distances are returned to two decimal places.

alter table public.location_presence drop constraint location_presence_coordinates;
alter table public.location_presence
  alter column latitude type numeric(9,6),
  alter column longitude type numeric(10,6);
alter table public.location_presence add constraint location_presence_coordinates check (
  (latitude is null and longitude is null) or
  (latitude is not null and longitude is not null and
   latitude between -90 and 90 and longitude between -180 and 180)
);

create or replace function public.change_location_presence(
  p_user_id uuid, p_action text, p_sharing_id uuid default null,
  p_latitude double precision default null, p_longitude double precision default null
)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  v_sharing_id uuid;
  v_expires_at timestamptz;
  v_preference boolean;
begin
  -- Serializes start/update/stop with account preference writes. Session IDs
  -- ensure delayed updates and old page cleanups cannot revive/stop a new share.
  select location_sharing into v_preference from public.account_preferences
    where user_id = p_user_id for update;

  if p_action = 'stop' then
    delete from public.location_presence where user_id = p_user_id
      and (p_sharing_id is null or sharing_id = p_sharing_id);
    if found or p_sharing_id is null or not exists (
      select 1 from public.location_presence where user_id = p_user_id
    ) then
      update public.account_preferences set location_sharing = false, updated_at = now() where user_id = p_user_id;
      if to_regclass('public.user_locations') is not null then
        update public.user_locations set is_active = false where user_id = p_user_id and is_active = true;
      end if;
    end if;
    return jsonb_build_object('stopped', true);
  end if;

  if p_action not in ('start', 'update') or p_action is null then
    return jsonb_build_object('error', 'Choose start, update, or stop.', 'status', 400);
  end if;
  if not public.location_driver_eligible(p_user_id) then
    delete from public.location_presence where user_id = p_user_id;
    update public.account_preferences set location_sharing = false, updated_at = now() where user_id = p_user_id;
    return jsonb_build_object('error', 'Sharing requires completed account setup, an active account in Driver mode, verified Stripe identity, and approved, unexpired registration and insurance.', 'status', 403);
  end if;

  if p_action = 'start' then
    update public.account_preferences set location_sharing = true, updated_at = now() where user_id = p_user_id;
    insert into public.location_presence (user_id) values (p_user_id)
    on conflict (user_id) do update set sharing_id = gen_random_uuid(),
      latitude = null, longitude = null, updated_at = now(), expires_at = now() + interval '2 minutes'
    returning sharing_id, expires_at into v_sharing_id, v_expires_at;
    return jsonb_build_object('sharingId', v_sharing_id, 'expiresAt', v_expires_at);
  end if;

  if v_preference is distinct from true then
    delete from public.location_presence where user_id = p_user_id;
    return jsonb_build_object('error', 'Location sharing is off. Start sharing again to opt in.', 'status', 409);
  end if;
  if p_latitude is null or p_longitude is null or not (p_latitude between -90 and 90)
    or not (p_longitude between -180 and 180) then
    return jsonb_build_object('error', 'A valid device location is required.', 'status', 400);
  end if;
  update public.location_presence set
    latitude = round(p_latitude::numeric, 6),
    longitude = round(p_longitude::numeric, 6),
    updated_at = now(), expires_at = now() + interval '2 minutes'
  where user_id = p_user_id and sharing_id = p_sharing_id and expires_at > now()
  returning expires_at into v_expires_at;
  if not found then
    return jsonb_build_object('error', 'Location sharing stopped or expired. Start sharing again.', 'status', 409);
  end if;
  return jsonb_build_object('expiresAt', v_expires_at);
end;
$$;

create or replace function public.discover_nearby_drivers(
  p_user_id uuid, p_latitude double precision, p_longitude double precision
)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  v_drivers jsonb;
begin
  if not public.platform_account_complete(p_user_id) or not exists (
    select 1 from public.account_preferences where user_id = p_user_id and account_state = 'active'
  ) then
    return jsonb_build_object('error', 'Complete account setup and use an active account to find nearby Drivers.', 'status', 403);
  end if;
  if p_latitude is null or p_longitude is null or not (p_latitude between -90 and 90)
    or not (p_longitude between -180 and 180) then
    return jsonb_build_object('error', 'A valid device location is required.', 'status', 400);
  end if;
  select coalesce(jsonb_agg(jsonb_build_object(
    'driverId', d.user_id, 'latitude', d.latitude, 'longitude', d.longitude,
    'miles', round(d.miles::numeric, 2), 'expiresAt', d.expires_at
  ) order by d.miles), '[]'::jsonb) into v_drivers
  from (
    select nearby.* from (
      select l.user_id, l.latitude, l.longitude, l.expires_at,
        3958.7613 * 2 * asin(sqrt(least(1.0, greatest(0.0,
          power(sin(radians(l.latitude::double precision - p_latitude) / 2), 2) +
          cos(radians(p_latitude)) * cos(radians(l.latitude::double precision)) *
          power(sin(radians(l.longitude::double precision - p_longitude) / 2), 2)
        )))) as miles
      from public.location_presence l
      join public.account_preferences a on a.user_id = l.user_id
      where l.user_id <> p_user_id and l.expires_at > now() and l.latitude is not null
        and a.location_sharing and public.location_driver_eligible(l.user_id)
        and l.latitude between p_latitude - 0.15 and p_latitude + 0.15
    ) nearby where nearby.miles <= 10 order by nearby.miles limit 50
  ) d;
  return jsonb_build_object('drivers', v_drivers, 'radiusMiles', 10);
end;
$$;
