# Phase 7A — Linked Admin Account

Status: In Progress — built and live steps done 2026-12-13; owner authenticator enrollment and local sign-in test pending

Create a separate Admin account, link it to the owner's regular account, and
move admin authority to the Admin account.

## Checklist

- [x] ARCHIVIST: export the current `admin_roles` rows and the owner's
      authenticator status before any change, and write the rollback steps.
- [x] Migration: add an account-link table that records the Admin account,
      the regular account it belongs to, and the link type (`admin` now;
      `staff` is reserved for later). Row-level security is on, with no client
      access, matching `admin_roles`.
- [x] Create the Admin account through the service role, already confirmed,
      using a plus address of the owner's company email. Generate a password
      and store it only in git-ignored `.env.local`.
- [x] Move the `admin` role in `admin_roles` from the regular account to the
      Admin account, and record the link.
- [ ] The owner adds two authenticators on the Admin account. The regular
      account keeps its existing authenticators.
- [x] Record the migration and the decision in
      `docs/DECISIONS-AND-FOLLOW-UP.md`.

## Built 2026-12-13

- Migration `supabase/migrations/20261213190000_linked_admin_accounts.sql`
  creates `account_links` (`linked_user_id`, `primary_user_id`, `link_type`
  `admin` or `staff`), with row-level security on and no client access.
- `getAccountLinks` in `src/lib/supabaseServer.ts` and `GET /api/account/role`
  return `linkedAs` (this login is an Admin/Staff account) and `stamp` (this
  regular account shows a stamp). A founding admin not yet moved keeps the
  ADMIN stamp.
- The ARCHIVIST baseline found two `admin_roles` rows. The owner's account has
  two authenticators; the second founding admin has none and is not changed
  by this phase. The export is kept outside the repository.

## Live steps done 2026-12-13

- The migration was applied on its own with `supabase db query --linked -f`
  and recorded with `supabase migration repair`; `db push` was not used.
- The Admin account (`5fe02078…`) was created already confirmed, with a plus
  address of the owner's company email; its password is only in `.env.local`.
- `admin_roles` now holds the Admin account and the second founding admin;
  the owner's regular account is linked to the Admin account and shows the
  ADMIN stamp.
- Rollback script (dry run by default) is in the session scratchpad.
- Finding: `20261207120000_nearby_precise_driver_location.sql` was already
  recorded as applied on the hosted database before this phase.

## Deployment order (as planned)

1. Apply the migration to the hosted database. It only adds a table.
2. Deploy the code. Regular sign-in reads `account_links`, so the table must
   exist first.
3. Create the Admin account, move the owner's `admin` role to it, and record
   the link.
4. The owner signs in at `/admin/sign-in` and adds two authenticators.

## Acceptance criteria

- The Admin account signs in with its password and reaches AAL2 with its own
  authenticator.
- `requireAal2Admin` accepts the Admin account and refuses the regular
  account.
- A server lookup from the regular account finds its linked Admin account.
- The rollback steps restore the previous `admin_roles` row.

## Boundaries

- No Staff link is created; the `staff` type is reserved only.
- The regular account is not deleted or renamed.
