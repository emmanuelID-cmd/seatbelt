# Phase 8F — Whole-App Check

Status: Planned

Open every main page as each test account and as the Admin account, record
the results, then remove the test accounts.

## Checklist

- [ ] As each test account: Landing, Feed, Post, Messages, Nearby, Profile,
      every Settings page, Subscription (Monthly and Yearly), Support and
      Help, and the Terms and Privacy pages.
- [ ] As the Admin account: Admin home, Analytics, Driver Eligibility review,
      Support review and Administrator security.
- [ ] Check phone and desktop widths, keyboard use and the Back arrows.
- [ ] Record pass or fail for every Phase 8 item in its sub-phase file and in
      `check-list.md`.
- [ ] Run the removal script and confirm that no test rows remain.

## Acceptance criteria

- Every listed page loads without an error for each account.
- Every failure has an entry naming the page, the account and what happened.
- After removal, a lookup for the two test addresses finds no accounts and no
  related rows.

## Boundaries

- Fixes for failures need their own approval.
