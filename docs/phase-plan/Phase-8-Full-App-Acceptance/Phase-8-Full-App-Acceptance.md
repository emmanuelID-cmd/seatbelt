# Phase 8 — Test Accounts and Full Application Acceptance

Status: Planned — documents drafted 2026-12-13; starts after Phase 7 is deployed

Prove that the whole application works on the deployed site, using two
clearly labelled test accounts, then remove them.

## Checklist

- [ ] Phase 8A: [Settings and keys](Phase-8A-Settings-and-Keys.md)
- [ ] Phase 8B: [Test accounts](Phase-8B-Test-Accounts.md)
- [ ] Phase 8C: [Admin review queue](Phase-8C-Admin-Review-Queue.md)
- [ ] Phase 8D: [Messaging and feed](Phase-8D-Messaging-and-Feed.md)
- [ ] Phase 8E: [Full ride](Phase-8E-Full-Ride.md)
- [ ] Phase 8F: [Whole-app check](Phase-8F-Whole-App-Check.md)

## Order and dependencies

8A and 8B can run in parallel. 8C, 8D and 8E need both and run in order.
8F runs last and ends with removing the test accounts.

## Boundaries

- Testing happens on the deployed site, because Stripe sends webhooks there.
- Seatbelt has one Supabase database for every environment, so the test
  accounts live in the production database. They use `example.com` addresses
  and are removed at the end of 8F.
- No new features. A formal Rider counteroffer and instant (realtime)
  messages are out of scope; failures found here are recorded and fixed in a
  separately approved step.
