# Phase 7C — Role Stamps and Complimentary Access

Status: In Progress — all items built 2026-12-13; local acceptance pending

Show the role on the linked regular account in a way nobody can fake, and
give admins complimentary benefits without billing them.

## Checklist

- [x] The regular account shows the ADMIN stamp (mid-dark orange) whenever
      the server confirms an Admin link. The stamp comes from server data
      only, never from profile text or images.
- [x] Display names and profile photos cannot imitate the stamp: names that
      claim "Admin", "Staff", "Seatbelt" or "Support" are rejected, and the
      stamp is never drawn from user-supplied content.
- [x] Approved: a gold crown beside the ADMIN stamp in place of the paid plan
      crest. Staff (later): a silver crown beside the STAFF stamp (dark blue).
- [x] Approved: admins get complimentary Gold benefits. **Subscription &
      billing** reads "Complimentary access: Administrator" and shows no
      checkout, pause or cancel.
- [x] A notice beside the stamp and in the guides says Seatbelt staff never
      ask for passwords, sign-in or verification codes, or payment card
      details.
- [x] Record the stamp, crown and complimentary access decisions in
      `docs/DECISIONS-AND-FOLLOW-UP.md`.

## Built 2026-12-13

- Profile reads the stamp from `GET /api/account/role`, which is server data
  only.
- `validateFullName` in `src/lib/inputValidation.ts` refuses names that
  include Admin, Administrator, Staff, Seatbelt, Support or Moderator at
  sign-up. The server copy is the `check_reserved_profile_name` trigger
  (`20261213191000_reserved_profile_names.sql`, applied 2026-12-13), which runs
  before `protect_platform_profile_name`. The browser regex was also fixed: it
  had held control characters instead of word boundaries.
- `RoleStamp` shows a gold crown for admins and a silver crown for staff.
- `complimentaryAccess` and `effectiveTier` in `src/lib/billing.ts` give an
  admin's regular account Gold; `GET /api/billing` returns `complimentary`,
  Subscription shows "Complimentary access: Administrator", and
  `POST /api/billing/checkout` returns 409 for admins before any Stripe call.
- Finding: no code applies plan benefits yet (fare split, Personal Driver
  limits, ride points), so complimentary Gold is currently the label and the
  checkout block; benefits follow when plan perks are enforced.
- The Admin sign-in and Security pages carry the "staff will never ask"
  notice, and so do the guides.

## Acceptance criteria

- The owner's regular account shows the ADMIN stamp; a test account does not.
- A display name containing "Admin" or "Seatbelt Support" is refused with a
  clear message.
- If complimentary access is approved, the owner's Subscription page shows
  complimentary Gold, and no Stripe checkout can start for it.

## Boundaries

- Staff stamps, crowns and complimentary access wait for the Staff phase.
- Two business questions stay open for the Staff phase: whether staff who
  drive get Gold's 95% fare split, and whether complimentary Gold is a
  taxable employee benefit (accountant review).
