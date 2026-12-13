# Guidance follow-up

Internal planning record for workflows that need a decision, implementation, or verification before they can be covered in user help.

- Refund review: confirm the start timestamp and telemetry sources used for the approved excessive delay threshold of strictly more than 150% of the initial pickup estimate. Verify the confirmed system-failure refund pathway in the intended release.
- Support: Tickets (Inbox, Outbox, Status with search and filters, one thread per ticket), the New request form (Request type, Issue, Reason), status labels (Submitted, In progress, Decision recorded, Closed), the Appeal request type and Browse resources (Help and legal) are built. Still pending before instructions: replies after submission, evidence uploads and stored status history.
- Payments: confirm release behavior and published rules for cancellation fees, payment timing, Ride Credit, payout options, and subscriptions. Future Agent participation remains subject to the existing policy and separate activation.
- Rides: confirm availability of Personal Driver agreements, route changes, accommodations, before adding instructions to their matching topic guides. Discovery precision is built: Drivers who share use precise location; Riders choose precise or an approximate area of 25–200 ft (100 ft default), pending the migration and attorney review.
- Publication: verify provider-dependent workflows against the intended release and use the existing policy documents as the source for user-facing rules.
- Security (2026-12-13): verification badges (ID verified, Driver verified) and ADMIN/STAFF stamps are built; the deployed check is pending. The Security initiative guide and the screen guides now describe them. The Driver typing block during an in-progress ride is enforced by both the Messages screen and the message API (fixed 2026-12-13).
- Copy mismatches found while writing guides (2026-12-13): fixed the same day. The Profile switch hint now says you return to your last session at sign-in, and the Driver setup and Account links now open Profile, where the session switch is.
- Email: guides promise email only where code sends it (password reset, sign-up confirmation, password-change code). Notification email and reminders depend on Resend setup, which waits on the company email.
- Names (2026-12-13): sign-up refuses names with Admin, Staff, Seatbelt, Support or Moderator in the browser, and the `check_reserved_profile_name` trigger enforces the same rule on the server.
- Plan benefits (2026-12-13): no code applies plan benefits yet (fare split by plan, Personal Driver limits, ride points). Subscriptions and complimentary Gold change the plan label and billing only until those perks are built.
- Cameras and vehicle photos (2026-12-13): Cameras.md and Vehicle-photos.md describe approved features that are being built. Remove the "Being built" notes and confirm labels once the pages ship.
