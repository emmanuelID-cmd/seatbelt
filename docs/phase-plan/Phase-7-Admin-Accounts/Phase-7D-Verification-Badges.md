# Phase 7D — Verification Badges

Status: In Progress — built 2026-12-13; deployed checks pending

Show who has been verified. The server already requires verification before
posting, offering or accepting; this sub-phase makes it visible.

## Checklist

- [x] **ID verified** checkmark for any account whose identity verification
      status is `verified`. Riders need it for general use.
- [x] **Driver verified** mark for Drivers who also pass the eligibility check
      (`seatbelt_driver_eligible`): verified identity, a verified unexpired
      Driver License, and approved, unexpired registration and insurance.
- [x] Show the badges on the profile, feed posts, the message header and
      offers.
- [x] Badges come from server data only and disappear when verification or
      eligibility lapses, for example when a document expires.
- [x] Update the guides that describe these screens.

## Built 2026-12-13

- `src/lib/verification.ts` computes badges: `identity_verifications.status
  = 'verified'` for ID verified, and `seatbelt_driver_eligible` for Driver
  verified (checked only for ID-verified accounts).
- `src/components/VerificationBadges.tsx` shows text labels with a check
  mark, so colour is never the only signal.
- Profile (`GET /api/account/badges`), feed posts (`poster_badges`), the
  message header and the Driver's offer card (`otherBadges`) show badges.
- Built by a sub-agent (newest Opus, medium reasoning, as requested) and
  reviewed by the coordinator.

## Acceptance criteria

- A verified Rider shows **ID verified** on their profile and posts.
- An eligible Driver shows **ID verified** and **Driver verified** on their
  profile, posts, message header and offers.
- An account whose identity is not verified shows neither badge.
- When a Driver's insurance expires, **Driver verified** disappears and
  **ID verified** stays.

## Boundaries

- No change to the verification rules themselves.
- Badge visuals follow the existing design tokens.
