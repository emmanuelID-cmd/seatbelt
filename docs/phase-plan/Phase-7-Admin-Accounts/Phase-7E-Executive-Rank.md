# Phase 7E — Executive Rank and Diamond Imperial Crown

Status: Built and approved locally 2026-12-13; deployed check pending

The two founders hold the executive rank. Their regular accounts show the
Diamond Imperial crown and a holographic EXECUTIVE stamp. Titles (CEO,
COO/CCO) are private records and are never shown on profiles, so a title
change needs no visual change.

## Checklist

- [x] Migration `20261213200000_executive_roles.sql`: `executive_roles`
      (`user_id`, private `title`), row-level security on, no client access,
      with the two founders' regular accounts.
- [x] Apply it to the hosted database on its own and record it with
      `supabase migration repair`.
- [x] `getAccountLinks` returns the `executive` stamp for a founder's regular
      account; it outranks admin and staff. Linked Admin logins never get it.
- [x] Executives keep complimentary Gold (they are administrators) and keep
      admin powers through their Admin account.
- [x] `RoleStamp` shows the Diamond Imperial crown (arches, orb and cross,
      faceted diamonds, holographic sweep, sparkles, shifting glow) with a
      holographic EXECUTIVE stamp. Reduced motion stops the movement.
- [x] Owner approved the crown and stamp locally (2026-12-13).

## Acceptance criteria

- The owner's regular account shows the Diamond Imperial crown and the
  EXECUTIVE stamp, not the gold crown or ADMIN stamp.
- The CEO's account resolves to the executive stamp from server data.
- No title text appears on any profile.
- An anonymous or signed-in client cannot read `executive_roles`.

## Boundaries

- The CEO's account (`90275f26…`) stays a founding admin directly; moving it
  to a separate linked Admin account happens when he wants admin tools.
- Staff accounts are unchanged and still planned.
