# Seatbelt Project Handoff

Designated completion handoff for this solo project. Append one dated entry
before each authorized push of completed work. `TEAM-REFERENCE.md` is frozen
history from the earlier collaboration build and is not updated.

## 2026-12-04 — Planning records, Driver access, and pre-push review

**Branch:** `manny/seatbelt`, pushed to `fork` from baseline `3ace0be`; then
`developer` fast-forwards to the same tip.

### Current state

- Approved planning baseline: [PRD Alternative Baseline v2](docs/PRD-alt-v2.md).
  The original PRD and v1 are historical references.
- Decision log, check-list, guidance inventory, and role guides reflect the
  approved refund, support, pickup boundary, intermittent stop, branding, and
  messaging moderation decisions.
- Driver limited-access eligibility flow is implemented with focused
  regression tests; browser verification remains pending.

### Completed

- Planning baselines (original PRD, v1, v2), checklist status, refund and
  support workflows, and Seatbelt role and governance guides.
- Trusted local development origin, full-width bottom navigation, login
  session-selection recovery, and the limited-access Driver eligibility flow.
- Stops and Waiting Time and Driver baggage handling guides; the
  owner-approved intermittent stop and waiting-charge rules are recorded in
  the decision log.
- Project AGENTS.md requires a pre-push documentation review and names this
  file as the designated handoff.
- Reworded the unpushed commit messages to remove team-era Collaboration
  sections; file contents are unchanged.

### Validation

- Pre-push documentation review covered AGENTS.md, README.md, PRD v2,
  check-list.md, docs/guidance/, docs/roles/, and affected documents.
- Relative links resolve; `git diff --check` passed for the full range.
- Driver flow: 13 focused regression cases, TypeScript, and focused ESLint
  passed earlier (see check-list.md); tests were not rerun for documentation
  commits.

### Unresolved or deferred

- Terms of Service still lack the numeric cancellation and intermittent-stop
  schedules; reconcile during the v2 policy review.
- Browser verification of the Driver flow, Stripe sandbox checkout, and
  refund reconciliation remain pending.
- Live messaging moderation providers and the mirrored-logo branding belong
  to the actual build.

### Resume point

- Create `feature/ui-ux-build` from the verified `developer` tip. Verify the
  local design mockup (untracked, excluded via `.git/info/exclude`) runs
  correctly before any edits, then translate it into the product UI using the
  ux-design-reference skill, the Universal Navigation skill, and the Next.js
  docs in `node_modules/next/dist/docs/`.

## 2026-12-07 — Product UI build: every page, banner and public site

**Branch:** `feature/ui-ux-build`, pushed to `fork` from baseline `06f0e08`;
then `developer` fast-forwards to the same tip. `main` is not touched.

### Current state

- Every product page is rebuilt from the approved Mockup Finder design on the
  live dark theme: whole-row lists, one pinned Seatbelt banner, one back-arrow
  rule, and the session switch on Profile only.
- Sign-in lives on Landing; sign-up and forgot password share one page; every
  new account starts as a Rider.
- Decision log and check-list record each approved rule, deferred item and
  pending verification.

### Completed

- Profile and Settings: grouped whole-row Settings, Accessibility,
  notifications with a separate newsletter page, vehicle registration,
  combined Ride history (map opt-in, timeline, price, complaint, refund,
  cancel), membership crests, staff stamps and three-column plans.
- Feed, Nearby, Post a ride, Messages and Notifications, including precise
  Driver location with a Rider proximity radius and its migration.
- Landing, sign-up and forgot password, About hub with the fare split by
  plan, Help and legal with guides and official resources, Contact, Under
  construction pages, Admin opening on Analytics, and the Driver setup
  checklist.
- Privacy Policy Section 4 describes precise Driver location and the Rider's
  approximate area.

### Validation

- `npx tsc --noEmit`, ESLint (0 errors), lightningcss, `next build` and
  `node --test` (13 passed).
- Public pages measured in Chrome at 390 px and 1280 px: one back arrow at
  identical coordinates, banner pinned, no horizontal scroll.
- Signed-in pages were not checked in a browser (no test account).

### Unresolved or deferred

- Apply `20261207120000_nearby_precise_driver_location.sql` to each Supabase
  database; attorney and privacy review of the Privacy Policy, newsletter
  consent and hands-free text; verify the marketing metrics.
- Follow-ups: tipping, recorded routes and waits, voice features, payment
  sheet restyle, per-document uploads, Admin counts, server-enforced Driver
  typing rule, Rider offers. Deferred: Admin/Staff session, Diamond plan.

### Resume point

- Verify signed-in pages with a real account on a restarted dev server, then
  apply the Nearby migration and plan the follow-ups above.

## 2026-12-08 — Support inbox, request form and documentation update

**Branch:** `feature/ui-ux-build`, pushed to `fork` from baseline `5a3505e`;
then `developer` and `manny/seatbelt` fast-forward to the same tip. `main`
waits for testing and approval of the deployed version.

### Current state

- Support follows the approved design: How can we help?, Tickets (Inbox,
  Outbox, Status with search and filters, one thread per ticket) and one New
  request form with dropdowns, required Subject and Details, character counts
  and standard messages.
- The PRD, guides and supporting documents describe the current product.

### Completed

- Support hub, Tickets and the New request form, including Lost item, App or
  technical problem and Payout issue types and the handled safety,
  duplicate-refund and unrecognized-charge cases.
- PRD v2, guides, guidance plans, the Refund Auditor guide and Terms
  corrections; superseded notes on historical records; FAQ and Nearby copy.

### Validation

- `npx tsc --noEmit`, ESLint (0 errors), lightningcss, `next build` and
  `node --test` (13 passed); `git diff --check` for the full range.
- Signed-in pages, including Support, were not checked in a browser.

### Unresolved or deferred

- Attorney review: Privacy Policy Section 4, newsletter consent, hands-free
  wording while voice is unavailable, text-update clause and the fare split.
- Apply the Nearby migration; ticket replies, stored status history and
  server-side ticket search remain follow-ups.

### Resume point

- Test the deployed version with a real account; once approved,
  fast-forward `main` to the tested tip.
