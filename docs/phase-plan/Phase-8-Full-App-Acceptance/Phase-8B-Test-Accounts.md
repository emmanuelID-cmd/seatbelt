# Phase 8B — Test Accounts

Status: Planned

Create a Test Rider and a Test Driver whose verification passes without real
documents, with a removal script written first.

## Checklist

- [ ] ARCHIVIST: write and dry-run the removal script before creating
      anything. It deletes only the two test accounts and every row they
      created.
- [ ] Test Rider: confirmed `example.com` email, complete account details,
      active account, identity `verified`, Rider session.
- [ ] Test Driver: the same, plus Driver role, approved registration and
      insurance with future expiry dates, approved overall eligibility, and a
      verified, unexpired Driver License.
- [ ] Store the generated passwords only in git-ignored `.env.local`, as
      `TEST_RIDER_*` and `TEST_DRIVER_*`.
- [ ] Test Driver sets up payouts through **Payment methods and Driver
      payouts** with Stripe's test onboarding details.
- [ ] Keep the creation script in the session scratchpad. It is not
      committed, because it bypasses real verification.

## Acceptance criteria

- `seatbelt_driver_eligible` returns true for the Test Driver and false for
  the Test Rider.
- Both accounts sign in on the deployed site.
- The Test Driver switches to the Driver session without a missing
  requirement.
- The Test Driver's payout account shows transfers active.

## Boundaries

- No real identity documents or personal data are used.
