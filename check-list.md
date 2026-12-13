# Seatbelt Project Checklist

Last reviewed: 2026-12-13. This is a living record of the project, including work before the phase system. Update entries as evidence and decisions change. Source records: [phase plan](docs/PHASE-PLAN.md), [decisions](docs/DECISIONS-AND-FOLLOW-UP.md), [full-platform handoff](docs/FULL-PLATFORM-HANDOFF.md), and [refund-credit policy](docs/REFUND-CREDIT-POLICY.md).

**Status key:** Completed = the specific described work or historical check was completed; Incomplete = started, implemented without full acceptance, blocked, or awaiting review; Not started = planned work with no recorded implementation. A completed implementation item does not imply the feature is deployed, provider-ready, legally approved, or fully tested. Older check results are historical and may need rerunning after changes.

## Current planning — 2026-11-15

- [x] **Completed —** Establish one provisional [Net New Build PRD](docs/PRD.md) from the existing project records. This is a documentation baseline, not fresh implementation or acceptance evidence.
- [x] **Completed — 2026-11-29 —** Owner approved [PRD Alternative Baseline v2](docs/PRD-alt-v2.md) as the current planning baseline. The original [PRD](docs/PRD.md) and [v1](docs/PRD-alt-v1.md) remain historical references. v2 records direction only; it does not authorize implementation or publication.
- [x] **Completed —** Added the [Stops and Waiting Time](docs/guidance/Stops-and-Waiting-Time.md) and [Driver baggage handling](docs/guidance/Driver-baggage-handling.md) user guides and linked the refund guide to the stops guide. Release behavior remains unverified.
- [ ] **Ongoing —** Reconcile each new planning input against existing requirements and implementation; update the current approved PRD and the matching checklist entry, adding distinct work only once. Keep completed, acceptance-pending, proposed, and deferred work separate.
- [ ] **Planning decision —** Confirm PRD priorities, named product owner, user-problem evidence, and numeric product success targets as requirements develop. No application implementation, Git publication, deployment, live migration, or BUDDY resumption is authorized by this planning pass.
- [ ] **Incomplete —** Hosted development restored on 2026-11-15 by removing the three ignored local Supabase overrides after a verified private backup. Hosted Auth and local landing returned HTTP 200. After owner replaced the browser key, public Auth settings HTTP 200 and service authentication succeeds. Account remains 503: zero-row requests return PGRST205 for required account tables; investigate schema/migration alignment under the existing migration acceptance item. No hosted data or migrations changed.
- [ ] **Planned —** Verify local development access and hot reload: supplied logs show `/landing` returning 200 but Next.js blocking `/_next/hmr` from `172.29.160.1`; `next.config.ts` has no `allowedDevOrigins`. Prefer `http://localhost:3000`; if network access is required, plan an explicit trusted-host allowlist and restart. Trace the separate DEP0205 warning only if it persists or affects behavior. No configuration change or runtime verification performed.

## Phase files

Each phase has its own folder under [docs/phase-plan/](docs/phase-plan/); the [phase plan](docs/PHASE-PLAN.md) lists them in order.

- [Phase 1 — Admin Security Baseline and Authority](docs/phase-plan/Phase-1-Admin-Security-Baseline/Phase-1-Admin-Security-Baseline.md): Complete
- [Phase 2 — Private Driver-Eligibility Review Portal](docs/phase-plan/Phase-2-Driver-Eligibility-Review-Portal/Phase-2-Driver-Eligibility-Review-Portal.md): In Progress
- [Phase 3 — Retention and Generic Notifications](docs/phase-plan/Phase-3-Retention-and-Notifications/Phase-3-Retention-and-Notifications.md): In Progress
- [Phase 4 — Administrator Analytics](docs/phase-plan/Phase-4-Administrator-Analytics/Phase-4-Administrator-Analytics.md), with [4A](docs/phase-plan/Phase-4-Administrator-Analytics/Phase-4A-Data-and-Admin-Dashboards.md): In Progress
- [Phase 5 — Full Product Build](docs/phase-plan/Phase-5-Full-Product-Build/Phase-5-Full-Product-Build.md), with 5A–5D: implemented locally, unverified
- [Phase 6 — Combined Verification and Release Handoff](docs/phase-plan/Phase-6-Verification-and-Release-Handoff/Phase-6-Verification-and-Release-Handoff.md): In Progress
- [Phase 7 — Admin Accounts and Linked Access](docs/phase-plan/Phase-7-Admin-Accounts/Phase-7-Admin-Accounts.md), with 7A–7D: Planned
- [Phase 8 — Test Accounts and Full Application Acceptance](docs/phase-plan/Phase-8-Full-App-Acceptance/Phase-8-Full-App-Acceptance.md), with 8A–8F: Planned

## Before the phase system

### Foundation, public pages, and accounts

- [x] **Completed —** Establish the Next.js application, landing page, About page, sign-in/sign-up, session persistence, and password-reset entry point. The history includes follow-up corrections to homepage and sign-in redirects.
- [x] **Completed —** Add initial profile editing, driver vehicle information, user branding, and required signup name.
- [x] **Completed —** Draft Terms and Privacy Policy pages, add signup agreement and a legal footer, and record initial legal/privacy decisions.
- [x] **Completed —** Add reusable field help, input controls, and client-side validation for the recorded login, password-reset, and messaging surfaces.
- [ ] **Incomplete —** Verify signup email confirmation and Auth SMTP behavior; finalize the business address and provider disclosures; obtain counsel review of Terms, Privacy, identity, camera/audio, retention, and dispute provisions.
- [ ] **Incomplete —** Apply required-field error summaries and field-specific feedback consistently across applicable forms; review database/Auth enforcement of custom password rules.
- [ ] **Not started —** Define and implement maintained disposable-email detection if still required; establish approved passkey and SMS MFA configurations separately.

### Rides, messaging, location, and payments

- [x] **Completed —** Add the initial Feed, ride posting, edit/delete controls, Rider requests, Driver offers, scheduling, price increments, and posting validation.
- [x] **Completed —** Add direct-message inbox and conversations, sender identification, and message-routing corrections.
- [x] **Completed —** Add initial Nearby/location, payment integration and modal, and role-aware signup/session navigation; later phases replace or harden portions of these flows.
- [x] **Completed —** Record the updated agreement model: Rider price window is an estimate; the Driver may offer within platform limits; Rider acceptance confirms the ride. Preserve completed-agreement terms against unilateral edits.
- [x] **Completed —** Record the privacy decision to replace public recurring-commute discovery with private Ride History while preserving the legacy table until dependencies are reviewed.
- [ ] **Incomplete —** Verify full Rider/Driver flows, messaging, negotiation, payment, location privacy, and accepted-ride lifecycle against current code and deployed configuration.
- [ ] **Not started —** Define and implement international currency conversion, rounding, settlement, and country-specific display beyond the initial domestic scope.

### Identity and Driver prerequisites

- [x] **Completed —** Add tracked session-mode migrations, Stripe identity flow, private eligibility-document onboarding, Driver-mode eligibility gates, and upload-cleanup safeguards.
- [x] **Completed —** Record private legal-name/address/date-of-birth requirements, optional phone, API-backed vehicle make/model/year, and the separation of identity verification from Driver License and vehicle eligibility.
- [ ] **Incomplete —** Verify identity-provider availability, legal basis, document options, expired-license renewal, Driver gating, and real provider results before activation. Keep raw identity documents and SSNs out of ordinary Account/Profile flows.
- [ ] **Not started —** Activate approved camera integrations, background checks, DMV/driving-record verification, and other external eligibility providers; each needs its own provider, configuration, privacy, and legal prerequisites.

## Phase 1 — Administrator security baseline

- [x] **Completed —** Establish server-controlled authority for the approved founding administrators and require verified sign-in plus AAL2 for administrator routes.
- [x] **Completed —** Implement primary and backup TOTP enrollment, protected review-audit foundation, and administrator security boundaries. The phase plan records administrator acceptance as verified.
- [ ] **Incomplete —** Review the interrupted BUDDY finding that the backup authenticator has no visible session-verification selection; reproduce and resolve any confirmed recovery gap before relying on it.
- [ ] **Not started —** Implement staff/analyst delegation, passkeys, or SMS MFA; these remain separate deferred authorization and provider decisions.

## Phase 2 — Private Driver Eligibility review

- [x] **Completed —** Implement AAL2-protected administrator review, private short-lived document previews, review actions/reasons, audit records, and safe Driver-facing status guidance.
- [x] **Completed —** Add service-only atomic eligibility decision/audit handling and stale Stripe session recovery in the local full-platform work.
- [ ] **Incomplete —** Complete manual AAL2 administrator and Driver acceptance tests, including approval, rejection, update requests, document replacement, expiry, and permission boundaries.
- [ ] **Incomplete —** Investigate BUDDY/SECURITY source findings that a review may not be bound to the viewed document version and concurrent document updates may overwrite another update. Runtime race behavior was not proven; independent verification and remediation review remain needed.
- [ ] **Incomplete —** Verify the reported eligibility date-only edit and Rider-mode-switch behavior. No correction has been recorded.

## Phase 3 — Retention and generic notifications

- [x] **Completed —** Add draft-upload cleanup, reviewed-document retention deadlines/backfill, legal-hold support, generic notification queueing, bounded retries, and the protected delivery/maintenance routes.
- [x] **Completed —** The phase plan records earlier Phase 3 migration/RLS metadata checks and linked security advisors. This historical record does not authorize another live migration.
- [ ] **Incomplete —** Configure and verify the Resend sender domain and credentials, Auth SMTP/secure-password settings, generic message content, retry/recovery, and end-to-end delivery.
- [ ] **Incomplete —** Verify daily cron runtime, backlog monitoring, 1,000-row processing limits, and the intended 72-hour draft window under realistic volume and outages.
- [ ] **Incomplete —** Obtain legal/privacy decisions for document retention, legal holds, sender/processor disclosures, and release.

## Phase 4 / 4A — Administrator analytics and support

- [x] **Completed —** Implement local AAL2-protected Operations, Finance, and Trust & Safety aggregates; date filters; account/lifecycle events; and audited support review.
- [ ] **Incomplete —** Test AAL1/AAL2 and unauthorized access, support review/audits, date filters, responsive layouts, aggregate accuracy, and instrumentation start/coverage.
- [ ] **Incomplete —** Validate provider-confirmed gross ride volume, refund, and spending coverage; do not describe gross payments as platform revenue.
- [ ] **Not started —** Instrument reliable platform/subscription revenue, operating costs, automated incident coverage, external fraud monitoring, and separate staff/analyst permissions.

## Phase 5A — Navigation, Profile, and Settings

- [x] **Completed —** Implement the shared app shell/footer, Settings gear, child Settings pages, main-tab back-arrow exceptions, and the project-local Universal Navigation skill.
- [x] **Completed —** Implement private account details, portrait controls, presence, security/password UI, notifications preferences, privacy/export, support, guidance, and account freeze/deletion requests locally.
- [x] **Completed —** Implement the personal-information grid, hidden empty optional fields, optional gender, U.S. phone formatting, and collapsed address editor in the local UI.
- [ ] **Incomplete —** Finish authenticated signup/returning-user, session selection, account save/reload, address, freeze/resume/deletion, profile image, session clearing, and responsive/keyboard acceptance tests.
- [ ] **Incomplete —** Reproduce and review BUDDY source findings concerning unsaved Account edits appearing in the grid, hidden address edits being omitted on save, a hidden post-save continuation, and the Profile settings icon. These were not fully reproduced after the local database stopped responding.
- [ ] **Incomplete —** Review public and account accessibility findings: labels, keyboard navigation/focus, mobile helper overflow, informational-page back/navigation, and contrast. Preserve the requested main-tab navigation behavior.

## Phase 5B — Rides, history, and reviews

- [x] **Completed —** Implement protected ride posts/offers, Rider acceptance, locked accepted terms, conversations, start/completion/cancellation, and payment-reservation boundaries locally.
- [x] **Completed —** Implement private Ride/Travel History, filters, recent-ten view, reviews, and recorded-distance display; no route or distance provider is fabricated.
- [ ] **Incomplete —** Test both user roles and all ride states, concurrent offers/acceptance/reservations, cancellations, messages, pagination, review permissions, and provider-failure/retry paths.
- [x] **Resolved on `feature/ui-ux-build`, 2026-12-07 —** BUDDY's finding (Travel History on an unfiltered endpoint; Reviews without an inbound link): Ride and Travel History are now one Ride history list of Rider and Driver rides, `/profile/settings/travel-history` redirects to it, and My reviews is linked from Settings and Profile.

## Phase 5C — Billing, communications, and refunds

- [x] **Completed —** Implement local accepted-ride payment creation/reservation, provider-event reconciliation, hosted payment-method/portal routes, Driver payout onboarding, subscriptions, private inbox, and preference-aware generic notifications.
- [ ] **Incomplete —** Configure and test Stripe test/live keys, billing URL, webhook secrets and ordering, products/prices, portal restrictions, Connect, payments, payouts, bank-method enablement, pause/resume compensation, and provider failure handling.
- [x] **Completed —** Record the approved Ride Credit policy and proposed request statuses in [the refund-credit policy](docs/REFUND-CREDIT-POLICY.md). The policy is committed locally; implementation remains pending.
- [ ] **Not started —** Implement the Ride Credit ledger, balance/redemption, one-credit-per-ride atomic/idempotent issuance, linked audit trail, rider-visible resolution statuses, and cumulative-activity review controls. The amount/window for a cumulative limit has not been approved.
- [ ] **Not started —** Activate refund-agent automation. A future separately approved agent may issue only a verified full eligible Ride Credit up to $20 per ride; credits above $20 and all original-payment refunds require human review. Until activation, compensation requests require human review.
- [ ] **Pending implementation and release review —** Provide non-expiring Ride Credit at sign-up, implement the approved refund and Driver recovery rules, verify Stripe and chargeback reconciliation, define audit retention, and complete attorney/payment review.

### Open decisions — Refund Auditor, tickets, and resources

Working draft: [Refund Auditor role and review guide](docs/roles/REFUND-AUDITOR.md).

- [ ] Define evidence standards by ride event, including pickup delay, arrival and geofence outcomes, premature completion, early termination, route changes, and system failure. Set how missing, conflicting, or circumstantial evidence affects investigation, refunds, warnings, and findings.
- [ ] Define what location evidence is recorded for delay review, including sample frequency, accuracy, gaps, permitted access, and retention. Confirm the timestamp source that anchors the initial ETA calculation.
- [ ] Define Auditor assignment, access, independence, conflict handling, escalation, decision records, audit duties, staffing timing, experience, education, and training.
- [ ] Define ticket intake, category routing, assignment queues, user-visible statuses, response targets, notifications, and how users reply, add evidence, or request withdrawal.
- [x] Record the approved appeal grounds, deadlines, independent reviewer authority, and ticket status notices. See the [shared review timeline](docs/REFUND-FUNDING-AND-DRIVER-EARNINGS.md#shared-rider-and-driver-review-timeline) and [ticket notices](docs/SUPPORT-TICKET-REASONS.md#ticket-status-updates-and-notices).
- [ ] Define eligibility and resolution handling within the existing refund-credit policy, including when to request more information, who issues an approved resolution, and how failed or uncertain transactions are reconciled. Track the existing Phase 5C entries for payment and credit dependencies.
- [ ] Define future Agent tasks, triggers, evidence access, handoff contents, and stop conditions. Track automation approval separately in Phase 5C.
- [ ] Define ownership, approval, versioning, search coverage, public workflow summaries, and official external links for Resources. Verify privacy and access boundaries for ticket records, employee instructions, and public resources before release.

### Deferred — Department workflows and operational governance

- [ ] Define Seatbelt's initial role instructions and workflows directly as each role is needed. As departments form, use [Organizational Roles, Workflows, and Operational Governance](C:/Users/dejes/Downloads/roles_and_operational_governance.md) as an internal planning reference. Adapt its division of responsibilities to Seatbelt: department leads own daily procedures, HR or People Operations standardizes role descriptions, and operations leadership sets shared standards and coordinates handoffs across teams. Assign these responsibilities as staffing grows.

## Phase 5D — Location, identity, and integrations

- [x] **Completed —** Implement authenticated opt-in, coarse Driver discovery, stop/expiry flows, account/eligibility gates, and restricted legacy location access locally.
- [x] **Completed —** Implement local renewal guidance, expiry notices, and separate general identity, Driver License, and optional U.S. Driver ID-number verification paths.
- [ ] **Incomplete —** Test sharing permission/denial, stale location, expiration, stop, cross-account privacy, Driver eligibility, Mapbox configuration/disclosure, and provider-unavailable states.
- [ ] **Incomplete —** Verify the reported missing/expired Driver License renewal path and the vehicle-expiry-day mismatch between ride and discovery gates; SECURITY identified source-level concerns, not proven exploits.
- [ ] **Not started —** Activate cameras, background checks, passkeys/SMS, marketing distribution, and international settlement; do not present setup states as functioning integrations.

## Phase 6 — Combined verification, review, and release handoff

- [x] **Completed —** Historical local lint (zero errors, three warnings), TypeScript, production build, Supabase schema lint, focused synthetic account API checks, and main-tab HTTP/back-arrow smoke checks passed in the prior implementation pass.
- [x] **Completed —** Prior identity SECURITY rounds addressed the session-creation rate-limit finding; the earlier implementation and changed-line report received a read-only Reviewer approval. That approval predates the later interrupted BUDDY findings and refund-credit policy.
- [x] **Completed —** Started the requested conditional BUDDY audit, mapped 38 page routes and 37 API route files, and performed public/signed-out and anonymous API checks. This is partial coverage, not a completed audit.
- [ ] **Incomplete —** Resume BUDDY and consolidate every reachable control's result; complete local synthetic Rider/Driver and authorized deployed administrator/AAL2 testing, including responsive, keyboard, error, and recovery states. Do not test destructive operations against real users or production data.
- [ ] **Incomplete —** Investigate runtime observations from the interrupted audit: live Terms/Privacy and many newer routes returned 404; the feature preview required Vercel authentication; the local identity page raised an empty-Stripe-key error. Verify the current deployments and configuration before concluding these still occur.
- [ ] **Incomplete —** Restore/check the isolated local Supabase service. On 2026-11-15, development configuration points to http://127.0.0.1:54321; Auth and REST probes could not connect, and Docker Linux engine pipe was unavailable. Earlier synthetic signup also timed out. Plan: start Docker Desktop, inspect existing containers/volumes, recover the existing stack, and verify Auth/REST before restarting Next.js. Preserve local data; do not reset, replay migrations, or switch to hosted Supabase blindly.
- [ ] **Incomplete —** Recover the authoritative legacy `public.profiles` baseline and migration history, then validate the complete migration chain on a clean isolated database. The prior Supabase Preview check failed at the missing baseline. On 2026-11-15, hosted zero-row requests also returned PGRST205 for account_details, account_preferences, notification_preferences, driver_license_verifications, and driver_eligibility_identity_checks, consistent with /api/account 503. Read-only CLI comparison confirmed 13 applied migrations through 20260923033952 and six unapplied October migrations; pg_catalog confirms the five tables are physically absent. Review the exact six-migration batch, existing-profile name rewrite/backfill, dependencies, and backup/restore readiness before isolated validation and separately authorized hosted application. Cache reload alone cannot fix physical absence; no live migration is authorized. Project-reference check (2026-11-16): env/CLI target quyrmfngtjurszysygkw; connected agent account instead lists inactive Seatbelt sygkgikfilpxoowtnzbg and cannot inspect env ref. Whether ref is historically wrong is unresolved. Current migration chain lacks public.profiles; Sep 16 backup contains no public schema. Identify correct project or recover known-good config before any migration/restore.
- [ ] **Incomplete —** Complete owner/anonymous/AAL1/AAL2 authorization, RLS, lifecycle, concurrency, privacy, provider, upload, responsive, accessibility, and recovery checks; re-run SECURITY/REVIEWER as required after approved fixes.
- [ ] **Incomplete —** Inspect and resolve the previously reported dependency audit findings with compatibility review; do not run automatic or forced upgrades without inspection.
- [ ] **Incomplete —** Choose an approved secure archive for confidential working documents and verify backup integrity and isolated restore readiness before authorized deletion or deployment. Preserve `.git/codex-recovery/20261009-full-platform/`. User-provided 2026-09-16 paused-project backup passes gzip integrity but contains no public Seatbelt tables or `profiles`; 82 Auth platform migration identifiers do not match the 19 repository migrations. Preserve it and perform isolated restore validation before relying on it; it cannot alone recover the current Seatbelt schema.
- [ ] **Incomplete —** Complete legal/privacy review, provider activation, deployment planning, and final acceptance before declaring the project complete or publicly releasing the full-platform work.

## Phase 7 — Admin accounts and linked access

Coding approved and built 2026-12-13. Validation: `npx tsc --noEmit`, ESLint (0 errors), `node --test` (13 passed) and `next build` passed. Detailed checklists are in each sub-phase file.

- [ ] **Incomplete — code built 2026-12-13; live steps after deploy —** [7A: Linked admin account](docs/phase-plan/Phase-7-Admin-Accounts/Phase-7A-Linked-Admin-Account.md): a separate Admin account linked to the owner's regular account, with admin authority moved to it and its own authenticators.
- [ ] **Incomplete — built 2026-12-13; deployed checks pending —** [7B: Admin sign-in and admin side](docs/phase-plan/Phase-7-Admin-Accounts/Phase-7B-Admin-Sign-In.md): `/admin/sign-in` with an authenticator code; admin tools removed from regular Settings.
- [ ] **Incomplete — stamp and name rule built; crown and complimentary access await confirmation —** [7C: Role stamps and complimentary access](docs/phase-plan/Phase-7-Admin-Accounts/Phase-7C-Role-Stamps-and-Access.md): a server-verified ADMIN stamp on the linked regular account, anti-impersonation name rules, and the proposed crown and complimentary access.
- [ ] **Incomplete — built 2026-12-13; deployed checks pending —** [7D: Verification badges](docs/phase-plan/Phase-7-Admin-Accounts/Phase-7D-Verification-Badges.md): ID verified and Driver verified on profiles, posts, message headers and offers.

## Phase 8 — Test accounts and full application acceptance

Planned 2026-12-13; starts after Phase 7 is deployed.

- [ ] **Not started —** [8A: Settings and keys](docs/phase-plan/Phase-8-Full-App-Acceptance/Phase-8A-Settings-and-Keys.md): resend the yearly subscription event, Stripe Connect, `STRIPE_CONNECT_ENABLED` and the Mapbox token in Vercel.
- [ ] **Not started —** [8B: Test accounts](docs/phase-plan/Phase-8-Full-App-Acceptance/Phase-8B-Test-Accounts.md): a Test Rider and an eligible Test Driver, with the removal script written first.
- [ ] **Not started —** [8C: Admin review queue](docs/phase-plan/Phase-8-Full-App-Acceptance/Phase-8C-Admin-Review-Queue.md): a two-document submission reaches the queue, then is reviewed.
- [ ] **Not started —** [8D: Messaging and feed](docs/phase-plan/Phase-8-Full-App-Acceptance/Phase-8D-Messaging-and-Feed.md): posts, both feed views, messages, offers and the Counteroffer message.
- [ ] **Not started —** [8E: Full ride](docs/phase-plan/Phase-8-Full-App-Acceptance/Phase-8E-Full-Ride.md): acceptance, test payment, in-progress, completion and Ride history.
- [ ] **Not started —** [8F: Whole-app check](docs/phase-plan/Phase-8-Full-App-Acceptance/Phase-8F-Whole-App-Check.md): every page for each account, recorded results, then removal of the test accounts.

## Branch consolidation and next Git steps

- [x] **Completed —** Fetched and compared fork/origin branch tips. At the last check, all local branch histories were ancestors of `feature/full-platform-completion`; no two-sided divergence was found.
- [x] **Completed —** On 2026-11-14, reviewed and published the saved handoff, refund-policy and checklist commits to `emmanuelID-cmd/seatbelt`, followed by metadata-only review commit `fed79c0`. Scanned all eight outgoing files and passed `git diff --check`.
- [x] **Completed —** Retargeted PR #1 to `developer`, marked it ready, and integrated its exact head by fast-forward. GitHub verified PR #1 as MERGED at `fed79c0baafcb7da769b60c2b54d7fd234e8f006`. The historical Supabase Preview missing-`public.profiles` failure remains an acceptance issue.
- [x] **Completed —** Bootstrapped `developer` from verified `main` commit `449037263dc2009f47126c3f48175ffe17fc8477` and published the approved integration. Local and remote `main` remain at that baseline.
- [x] **Completed —** Verified every retired local/fork branch was an ancestor of the integration, fast-forwarded all eligible branches, then deleted six retired local branches and four retired fork branches. Created and published the new working lane `manny/seatbelt` from `developer`. The fork and local repository retain `main`, `developer` and `manny/seatbelt`. The separate original repository remains available through `origin`.
- [x] **Completed —** Preserved the pre-cleanup refs and complete Git history in `.git/codex-recovery/20261114-branch-consolidation/seatbelt-before-cleanup.bundle`; `git bundle verify` passed. Existing recovery files and private ignored working files are preserved locally. This Git bundle is local recovery evidence; confidential-data archival remains pending above.
- [x] **Completed —** Applied the solo-project handoff skill by preserving existing handoff files and recording current workflow evidence here. Future pushes require current baseline, diff, review and metadata-only summary checks.
- [x] **Completed — 2026-12-04 —** Designated `PROJECT-HANDOFF.md` as the solo-project handoff, created on the first authorized push. `TEAM-REFERENCE.md` is frozen history and is no longer updated.
- [ ] **Planned —** After `manny/seatbelt` is pushed and `developer` is fast-forwarded, create `feature/ui-ux-build` from the verified `developer` tip. Verify the local design mockup runs correctly before any edits on that branch, then translate it into the product UI.

## Maintenance rule

- [x] **Captured locally — Seatbelt-0001, 2026-11-16.** Owner approved the Rider Request Form capture and confirmed source-copy/reuse authority. Created `assets/library/projects/seatbelt/Seatbelt-0001-rider-request-form/` in the separate AGENTS repository with asset record, supplied preview, seven source/dependency files, implementation notes and hash manifest. Project catalog is linked once from the global catalog. Assets Control now supports project prefixes and independent numbering; existing global assets remain discoverable. Installed and repository skill bytes match, skill validation passes, relative links resolve, and source/preview hashes verify. GitHub publication and post-push Dropbox mirror remain pending explicit publication authorization and verification. Runtime post submission was outside capture.

- [x] **Implemented — reference bottom navigation, 2026-11-16.** Owner requested the original screenshot's navigation with About accessed through Settings. Reused original Git-history icons for Feed (🏠), Nearby (📍), Post (➕), DMs (💬), and Profile (👤). Restored equal full-width distribution by removing the 120px tab cap, compact icon/label spacing and subtle top border. Retained current readable labels, active gold state, semantic links, keyboard focus indication, and existing route visibility rules. Added safe-area footer clearance. Browser visual acceptance remains pending.

- [x] **Completed — session selector repair, 2026-11-16.** Reproduced signed-in dialog with both Rider and Driver choices but disabled Continue. `openSessionChoice` left `loading=true` after opening the dialog. Wrapped profile/account loading and both continuation branches in error handling with final loading cleanup, checked Rider updates return a matching profile, and placed errors inside the visible dialog. Chrome confirmed both choices select and Continue enables after reload. Synthetic Rider update passed. Synthetic Driver continuation returned expected 409 with Account-details guidance. Own-account, notifications, posts, support and location APIs returned 200. TypeScript and focused login ESLint passed.
- [ ] **In progress — requested all-button check, 2026-11-16.** Static TSX scan found 107 button elements across 31 app/component files, each with a direct click handler or an enclosing form submission. This establishes handler wiring only. Previous runtime checks cover public Sign in, Back, About and Join. Current session radios and enabled Continue were observed. Automatic approval review blocked Driver continuation on the owner's account because it can change persistent session state, so API checks used a disposable synthetic account. Chrome then blocked further browser automation while an extension popup was open. Remaining per-button runtime checks require closing that popup and continuing with synthetic data. Provider, payment, identity, account-deletion and administrator controls need their applicable test fixtures and authorization boundaries. The requested exhaustive runtime button check remains incomplete.

- [x] **Completed — local navigation recovery, 2026-11-16.** Reproduced inert landing buttons at `http://172.29.160.1:3000/landing`. Next.js development-origin protection returned 403 for JavaScript resource requests from that host. Added only `172.29.160.1` to `allowedDevOrigins` in `next.config.ts`, following the installed Next.js guide. After server config reload and browser reload, JavaScript resource probes returned 200 and an unlisted-origin probe remained 403. Chrome checks confirmed Sign in → Login, Back → Landing, About → About, and Join → Login. HTTP page success alone had not established working browser interaction.

- Update this file whenever a recorded item changes. Record evidence or links for completion, keep blocked and deferred work visible, and add newly approved work under the relevant phase without marking it complete before acceptance. Preserve historical results as dated evidence rather than assuming they still pass.

## Dated checkpoints (newest first)

### Phase 7 build and live database steps — 2026-12-13

- [x] Phase 7A–7D built by sub-agents with a shared ownership list: linked Admin account, Admin sign-in, ADMIN stamp with crown, complimentary Gold for admins, verification badges, and the server name rule.
- [x] Hosted database: `20261213190000_linked_admin_accounts.sql` and `20261213191000_reserved_profile_names.sql` applied one file at a time and recorded with `supabase migration repair`. The Admin account was created and the owner's admin role moved to it. A rollback script exists.
- [ ] Finding: `20261207120000_nearby_precise_driver_location.sql` was already recorded as applied on the hosted database, although earlier entries list it as pending with attorney review open. Confirm when it was applied and update the Nearby items.
- [x] Local acceptance (S4, scripted against `http://localhost:3000`): the Admin login gets `linkedAs: admin` and AAL1 step-up, and is refused admin APIs (403) until AAL2. A temporary non-admin account had no stamp, no badges, no complimentary access and no admin access, and was deleted afterwards. The server name rule refuses "Admin Person" at sign-up (Supabase shows a generic error there; the browser rule gives the clear message). Owner stamp and complimentary Gold were confirmed from data. `tsc`, ESLint (0 errors) and `node --test` (13 passed) pass.
- [x] The Admin password was replaced with letters, digits, `-` and `_`, because a `#` cut it short in `.env` loaders. A sign-in test passed.
- [x] Phase 7E: executive rank for the two founders, the Diamond Imperial crown and a holographic EXECUTIVE stamp (titles stay private). `executive_roles` applied to the hosted database on its own; both founders resolve to the executive stamp, and clients cannot read the table. Silver and Gold crowns were redesigned to rise in rank. See [7E](docs/phase-plan/Phase-7-Admin-Accounts/Phase-7E-Executive-Rank.md).
- [ ] Planned (approved 2026-12-13, standalone): Driver vehicle photos (7 angles, up to 5 each, optional with Front and Back recommended) and camera setup (signed acknowledgement first, then own or Seatbelt camera details, company approval, assigned; admin footage access). Previewed in the Seatbelt Mockup Finder; guides written as "being built". See the decision log, Driver Cameras and Vehicle Photos.
- [ ] Pending (owner, local browser): add two authenticators on the Admin account, sign in at `/admin/sign-in` with a code, and check the stamp, crown, badges, Settings without admin tools, and complimentary Gold on Subscription. Then commit and push; deploy follows, with post-deploy checks pending.

### Phase plan restructure and user guides — 2026-12-13

- [x] Every phase moved into its own named folder under `docs/phase-plan/`, with Phases 1–6 copied word for word. `docs/PHASE-PLAN.md` became the sequence index, and Phases 7 and 8 were drafted with sub-phase checklists.
- [x] All planned user guides now exist in `docs/guidance/` (26 total), including the new [Security initiative](docs/guidance/Security-initiative.md) guide. Guides that touch passwords, codes, payments or messages carry the "Seatbelt staff will never ask" notice.
- [x] Help and legal already lists every file in `docs/guidance`, and the footer links to Help, so no listing change was needed.
- [x] Fixed the copy mismatches found while writing the guides: the Profile switch hint, and the Driver setup and Account links that pointed at Settings instead of Profile.
- [x] The message API now refuses typed messages from a Driver who has any ride in progress (HTTP 409), matching the Messages screen and the hands-free rule. Validation: `npx tsc --noEmit`, focused ESLint (0 errors) and `node --test` (13 passed). Pending: confirm on the deployed site during Phase 8E.

### Yearly plans and Stripe sandbox move — 2026-12-13

- [x] Subscription has a Monthly / Yearly switch. Silver and Gold each have a monthly price (`STRIPE_PRICE_<TIER>`) and a yearly one (`STRIPE_PRICE_<TIER>_YEARLY`). The server accepts only active USD licensed prices that bill every one month or every one year, and checkout reuses an open session only when its price matches the chosen cycle.
- [x] Test billing moved to the Stripe sandbox that offers Identity permissions for restricted keys: products and prices, an active Customer Portal configuration, three webhook endpoints (billing, Identity, Connect) for `seatbelt-two.vercel.app`, and the restricted Identity results key. One stale `billing_accounts.customer_id` from the old sandbox was cleared after a backup.
- [x] Local keys, prices and the portal returned 200 from Stripe. Vercel variables were checked by name and environment, without reading values.
- [x] Validation: `npx tsc --noEmit`, focused ESLint, `node --test` (13 passed), `next build` and `git diff --check` passed.
- [ ] Pending: a Silver yearly test subscription was created from the local app before this push. The deployed webhook still had the monthly-only code and saved it with no plan. After this push deploys, resend that subscription's event from Stripe and confirm the plan reads Silver. Then test a monthly checkout, the billing portal and Driver identity verification on the deployed site.
- [ ] Pending: `NEXT_PUBLIC_MAPBOX_TOKEN`, `RESEND_API_KEY` and `RESEND_FROM_EMAIL` are not set in Vercel. Email sending also waits on the owner's suspended Google Workspace domain; that issue is deferred by the owner.

### Deployed preview check and main fast-forward — 2026-12-08

- [x] The Vercel preview of `10dab92` first shipped the old pre-UI stylesheet: the build log showed `Restored build cache from previous deployment` and a warm Turbopack compile. A redeploy without the build cache rendered correctly and the owner approved the deployed version.
- [x] `main` fast-forwarded to `10dab92` on the fork.
- [x] `next.config.ts` sets `experimental.turbopackFileSystemCacheForBuild: false` so Vercel never reuses Turbopack's compiled output; a clean `next build` produced the full stylesheet with no Turbopack build cache, and `npx tsc --noEmit` and ESLint passed.
- [ ] Pending: commit and push the config change, then confirm the next Vercel build log compiles fresh and the pages render correctly.

### UI/UX build — `feature/ui-ux-build`, 2026-12-07

- [x] Profile and Settings rebuilt on whole-row pages: grouped Settings, session switch on Profile only, Accessibility, Newsletter and offers, account deletion and support request pages, vehicle registration on Identification, combined Ride history with map opt-in, timeline, price and complaint, refund and cancel actions, membership crests and staff stamps, three-column plans.
- [x] Feed, Nearby, Post a ride, Messages and Notifications rebuilt: whole-row posts and conversations, poster names and offer counts, per-post conversation filter, one-line price and seats, chat bubbles with a 15-second refresh, Driver no-typing notice during a ride, mark-all-read, precise Driver location with a Rider proximity radius (migration `20261207120000_nearby_precise_driver_location.sql`).
- [x] Public site: sign-in on Landing (Get started | How it works), one Sign up / Forgot password page with a forgotten-email contingency, everyone signs up as a Rider with an optional Driver checkbox, About hub with four pages and the fare split by plan, Help and legal with guides and official resources, Contact and Under construction pages.
- [x] One pinned Seatbelt banner and one back-arrow rule on every page (1.5rem from the brand on wide screens, under the banner on phones); the session dialog after sign-in is removed (supersedes the 2026-11-16 session selector repair).
- [x] Validation: `npx tsc --noEmit`, ESLint (0 errors), lightningcss, `next build`, `node --test` (13 passed); public pages measured in Chrome at 390 px and 1280 px (one back arrow at identical coordinates, banner pinned, no horizontal scroll).
- [ ] Pending: apply the Nearby migration to each Supabase database; verify signed-in pages in a browser with a real account; attorney and privacy review of the Privacy Policy Section 4, newsletter consent and hands-free text; verify the marketing metrics before publication.
- [x] Support tickets follow the approved design: How can we help? hub, one New request form with Request type, Issue and Reason dropdowns, required Subject and Details with character counts, standard messages for order issues, handled safety, duplicate-refund and unrecognized-charge cases, Inbox, Outbox and Status with shared search and filters, and a thread per ticket (interim limits recorded in `docs/SUPPORT-TICKET-REASONS.md`).
- [ ] Pending follow-ups: ticket replies, stored status history and server-side ticket search; tipping, recorded routes and stop/wait intervals, voice features, payment sheet restyle, one upload page per Driver document, Admin tool counts, server enforcement of the Driver typing rule, Rider offers, Admin/Staff session (deferred), Diamond plan (deferred).

### Driver limited-access verification — 2026-11-26

- [x] Implemented shared requirement assessment, limited Driver setup with recovery links, and consistent login/Settings routing. Missing private Account details now return an inactive activation result with requirements instead of the former 409 dead end. Server verification and offer restrictions remain enforced.
- [x] Validation: 13 focused regression cases passed; TypeScript passed; focused ESLint had zero errors and one pre-existing login Hook warning. Running local API with a disposable hosted synthetic Driver returned activation 200 with activated=false and five actionable requirements, eligibility GET 200, and offer POST 409. Saved mode stayed Rider; the synthetic account was signed out and deleted. Node needed Windows system certificate trust; TLS verification stayed enabled.
- [ ] Pending: reproduce the owner-specific browser failure and verify responsive, keyboard, Back and session transitions. Browser automation could not start. Eligible Driver activation passed only with mocked server dependencies; separate eligible Driver/Rider request, offer, acceptance and Payment remain unverified. Sandbox checkout is missing NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY. The $10 payment / $3 refund reconciliation on the same ride, webhook 200, partially_refunded and refunded_cents=300 remain pending; no Stripe transaction or transfer recovery ran. No push.

### Owner-approved database alignment direction — 2026-11-16

- [x] **Completed within targeted recovery scope —** Applied the six existing migrations to owner-confirmed `quyrmfngtjurszysygkw` after schema recovery exports and isolated rehearsal. Existing managed Auth and `auth.uid()` work. Authenticated `/api/account` returned 200. See the execution checkpoint below for evidence and remaining broader acceptance/recovery work.
#### Execution checkpoint — 2026-11-16

- [x] **Completed — hosted account recovery, 2026-11-16.** Owner confirmed `quyrmfngtjurszysygkw` and authorized alignment. Fresh inspection found 11 legacy public tables, including `profiles`, with 27 profiles. The earlier statement that hosted `profiles` was absent was incorrect. Refreshed private public-schema/data SQL exports in Windows TEMP and recorded SHA-256 hashes. Restored the hosted public schema into the separate local `seatbelt_rehearsal_20261116` database with schema-only local Auth/Storage dependencies and synthetic data. All six pending migrations passed rehearsal, backfill and owner/cross-account RLS checks, then applied successfully to the hosted project. Remote history now has all 19 migrations, 33 public tables all with RLS, and 27 private account-details rows. Public names became initials under the existing migration, with legal names backfilled privately. Security advisor reported no issues. Local `/landing` returned 200, signed-out `/api/account` returned 401, and hosted synthetic sign-in plus authenticated local `/api/account` returned 200 with all required account payload sections. Temporary hosted account was signed out and removed.
- [ ] **Pending — migration replay and broader acceptance.** The repository still lacks the original legacy baseline for replay from an empty database. Rehearsal restored the confirmed hosted public schema rather than repairing that separate migration-chain issue. Local platform-schema restore encountered a cross-schema trigger ordering dependency, resolved after public restore, and a default-privilege ownership restriction after object/policy creation. Rehearsal and targeted RLS checks passed, but this was not a full platform/data restore test. Public exports exclude Auth records and storage objects, and protected platform recovery remains unverified. Existing-user browser acceptance and broader lifecycle/provider acceptance remain pending. This checkpoint supersedes earlier target/tooling/live-authorization blockers for the completed recovery.

### Candidate paused Seatbelt database recovery — 2026-11-16

- [ ] **Planned —** Identify and inspect the actual paused Seatbelt project and a full provider-generated backup for legacy `public.profiles` and related application schema. The supplied Sep 16 cluster dump contains no public tables, and its 82 Auth platform migration versions match none of the 19 repository migrations; it cannot restore the app schema. Use Supabase-managed `auth.users`; do not create a parallel `auth` schema. Preserve source, back up before any recovery, validate on an isolated target, and get explicit approval before live restore/migration.
