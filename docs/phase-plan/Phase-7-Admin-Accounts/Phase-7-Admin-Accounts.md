# Phase 7 — Admin Accounts and Linked Access

Status: In Progress — coding approved and built 2026-12-13; deploy and live steps pending

Admins, and later Staff, each have two accounts linked together:

- **Admin account:** signs in only through the Admin sign-in page. It holds the
  admin details, the Admin dashboard, admin tools and admin security
  (authenticator codes). It is created by Seatbelt, never by public sign-up.
- **Regular account:** the person's normal Rider/Driver account. It signs in
  on Landing and looks like any other account, except that it shows the role
  stamp, because it is linked to an Admin account.

This phase builds the Admin account only. Staff accounts use the same link
later, in their own approved phase.

## Checklist

- [ ] Phase 7A: [Linked admin account](Phase-7A-Linked-Admin-Account.md)
- [ ] Phase 7B: [Admin sign-in and admin side](Phase-7B-Admin-Sign-In.md)
- [ ] Phase 7C: [Role stamps and complimentary access](Phase-7C-Role-Stamps-and-Access.md)
- [ ] Phase 7D: [Verification badges](Phase-7D-Verification-Badges.md)
- [ ] Phase 7E: [Executive rank and Diamond Imperial crown](Phase-7E-Executive-Rank.md)

## Order and dependencies

7A comes first, because 7B and 7C read the account link. 7B and 7C may then
run in parallel. 7D is independent and may run alongside 7A–7C.

## Decisions recorded 2026-12-13

- The Admin account uses a plus address of the owner's company email. No
  email is sent at creation: Seatbelt creates the account already confirmed,
  and it signs in with a password. Password resets still need the mailbox, so
  they work only once the company email is active again.
- Authenticators: the Admin account gets its own authenticators. The two
  authenticators already on the owner's regular account stay where they are.
- The ADMIN stamp shows wherever the server confirms the link. Display names
  and photos cannot imitate it, and a notice says Seatbelt staff never ask
  for passwords, codes or payment card details. See
  [Security initiative](../../guidance/Security-initiative.md).
- Proposed, to be confirmed at coding approval: the regular account of an
  admin shows a gold crown with the stamp and has complimentary Gold
  benefits, never billed. Staff get a silver crown and complimentary Gold
  only after the Staff phase approves it.

## Boundaries

- No Staff accounts, staff roles or staff permissions.
- No change to Rider/Driver sign-up.
- Regular sign-in never opens admin tools.
