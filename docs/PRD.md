# Seatbelt

Product Requirements Document: Net New Build

**Build name:** Seatbelt
**Owner:** Seatbelt project owner; named product owner to be confirmed
**Date:** 2026-11-15
**Status:** Provisional planning baseline. New requirements and priorities require owner confirmation. This document does not authorize implementation.

# 1. PROBLEM

Riders and Drivers need to coordinate rides, agree on terms, and understand payment and eligibility status across the same journey. The existing Seatbelt records describe work intended to reduce fragmented coordination and uncertainty around agreements, account privacy, and resolution. These are product hypotheses derived from the repository, not validated user-research findings; the frequency, severity, and market size remain unverified.

## 1a. Opportunity

Provide a connected journey from account setup and ride discovery through agreement, payment, completion, and support. Existing implementation provides a starting point for acceptance and targeted improvements; it must be inspected before any requirement is assigned new build work.

### Market Opportunity

Market sizing and competitive evidence have not been supplied. No market claims are established by this planning baseline.

## 1b. Users & Needs

**Primary users:** Riders arranging transport and Drivers offering rides.
**Secondary users:** Authorized founding administrators handling eligibility review and support.

### Key User Needs

- As a Rider, I need to understand and accept ride terms because price and trip details affect my decision.
- As a Driver, I need to manage offers and eligibility because I must know when I may provide rides.
- As an account holder, I need private account controls and clear status because sensitive information and unresolved requests affect trust.
- As an authorized administrator, I need protected review and audit records because decisions must be accountable.

# 2. PROPOSED SOLUTION

Seatbelt is a web application connecting Rider and Driver accounts through ride discovery, offers, acceptance, and ride management. Users manage private account information and eligibility, agree to a ride, and follow its payment and completion status. Authorized administrators review eligibility and support requests through protected tools. The repository records substantial implementation, while broader acceptance, provider configuration, and release readiness remain pending.

## 2a. Value Proposition

Seatbelt helps Riders and Drivers coordinate an agreed ride and follow its status in one account-based journey. Its intended benefit is continuity between agreement, private account controls, payment status, and support; competitive differentiation and measured benefit remain unvalidated.

## 2b. Top 3 MVP Value Props

- **Vitamin:** Users can manage their account and see clear ride and payment status.
- **Painkiller:** Riders and Drivers can explicitly agree to ride terms before proceeding.
- **Steroid:** Users can follow the agreement through completion and private history with a connected support path.

## 2c. Goals & Non-Goals

### Goals

- G1: Enable Riders and Drivers to complete the agreed ride journey reliably.
- G2: Protect private account, eligibility, payment, and location information.
- G3: Make recovery and support understandable when a journey cannot complete.
- G4: Preserve traceable requirements and completion evidence without duplicating work.

### Non-Goals

- This planning pass does not implement application changes or activate integrations.
- This planning pass does not release, deploy, migrate databases, or modify Git branches or PRs.
- Existing deferred work remains recorded; this document does not remove it from the approved product scope or authorize its activation.

## 2d. Success Metrics

Numeric product targets are open decisions, not approved launch gates. Planning integrity has an explicit target from the current instruction.

| Goal | Signal | Metric | Target |
| --- | --- | --- | --- |
| G1 | Both roles complete an agreed ride | Successful end-to-end journeys / attempted eligible journeys | Open: owner to approve threshold, sample, and environment |
| G2 | Unauthorized access is denied | Denied unauthorized attempts / tested authorization cases | Open: owner to approve acceptance matrix and threshold |
| G3 | Users understand failure and next action | Successful recovery or correctly routed support / tested failures | Open: owner to approve threshold and recovery scenarios |
| G4 | Each planning input is captured once with status | Captured planning decisions / received decisions; duplicate checklist tasks | 100% captured; 0 duplicate tasks |

# 3. REQUIREMENTS

Priorities below are provisional planning recommendations: P0 = must ship, P1 = important, P2 = nice-to-have. Existing implementation is not a request to rebuild. Implementation status is taken from the linked checklist and has not been independently revalidated in this planning pass.

## User Journey 1: Account holder sets up and manages access

**Context:** Users need private account controls and eligibility status appropriate to their role.

### Sub-journey: Access and account management

- [P0] User can sign in, manage private account information, and understand account status.
- [P0] User can request account freeze or deletion and follow the available recovery path.

### Sub-journey: Driver eligibility

- [P0] User can submit required eligibility information, view safe review status, and understand renewal or restriction guidance.
- [P0] User can distinguish general identity verification from Driver License and vehicle eligibility.

**Existing evidence:** check-list.md, foundation, Phases 1-3 and 5A. Implementation is recorded; manual acceptance, recovery, and concurrency issues remain open.

## User Journey 2: Rider and Driver agree to and complete a ride

**Context:** Agreement and ride state must remain consistent across both participants.

### Sub-journey: Discover and agree

- [P0] User can post or discover rides, communicate, offer terms, and explicitly accept an agreement.
- [P0] User can rely on accepted terms remaining protected from unilateral edits.
- [P0] User can choose whether to share coarse discovery location and stop sharing.

### Sub-journey: Manage and review

- [P0] User can follow start, completion, and cancellation status with appropriate payment boundaries.
- [P1] User can inspect private ride/travel history and submit permitted completed-ride reviews.

**Existing evidence:** check-list.md, Phases 5B and 5D. Implementation is recorded; lifecycle, privacy, concurrent-action, and navigation acceptance remain open.

## User Journey 3: Account holder pays and resolves billing issues

**Context:** Payment outcomes must reflect provider-confirmed events and support must distinguish compensation types.

### Sub-journey: Payment and billing management

- [P0] User can pay the accepted agreement amount and see provider-confirmed payment status.
- [P1] User can manage supported payment methods, subscription state, or Driver payout onboarding when configured.

### Sub-journey: Compensation and updates

- [P0] User can request human-reviewed compensation and distinguish request, processing, and completion states.
- [P1] User can receive a verified full eligible ride credit under the approved managed-credit policy once its pending workflow is implemented and approved for activation.
- [P1] User can manage notification preferences and view private updates with honest delivery states.

**Existing evidence:** check-list.md, Phase 5C; docs/REFUND-CREDIT-POLICY.md. Billing and notification implementation is recorded; managed-credit ledger/redemption is not implemented. Agent automation remains deferred; credits above $20 and original-payment refunds require human review.

## User Journey 4: Authorized administrator reviews protected work

**Context:** Eligibility and support decisions require verified authority and traceability.

### Sub-journey: Review and support

- [P0] Authorized administrator can review eligibility and support requests under the recorded AAL2 access boundary and retain an audit trail.
- [P1] Authorized administrator can view operational, financial, and trust/safety aggregates with data-coverage explanations.

**Existing evidence:** check-list.md, Phases 1-4A. Implementation is recorded; broader permission, accuracy, concurrency, and provider acceptance remain open.

## User Journey 5: User understands and recovers from interrupted journeys

**Context:** Each applicable journey needs usable states across supported devices and input methods.

### Sub-journey: Loading, empty, failure, and recovery states

- [P0] User can understand loading and empty results without mistaking them for completed actions.
- [P0] User can understand validation errors, permission denial, provider unavailability, and safe next actions without exposure of private data.
- [P0] User can operate applicable flows with keyboard access and understandable focus, labels, and status feedback.
- [P0] User can retry or resume supported interrupted actions without duplicate agreements, charges, or compensation.

**Existing evidence:** check-list.md, Phases 5A-6. Existing patterns and incomplete acceptance must be inspected before any corrective build is planned.

# 4. APPENDIX

## Planning maintenance contract

- Maintain this one PRD using the Net New Build template structure.
- After each new planning input, reconcile it with the existing checklist, decisions, and relevant implementation before assigning new work.
- Update an existing checklist item when it covers the same outcome; add a new item only for distinct work.
- Distinguish completed implementation, historical tests, pending acceptance, proposed changes, and deferred activation.
- Maintain documents as part of planning; present the full current plan when reporting the plan, without narrating each internal edit.
- Application implementation requires a later approved plan. This instruction does not authorize commits, pushes, branch changes, deployment, or live data changes.

## Sources and constraints

- [Project checklist](../check-list.md): authoritative work-status ledger for this planning pass.
- [Existing phase plan](PHASE-PLAN.md): historical implementation scope and phase evidence; not a second current PRD.
- [Decisions and follow-up](DECISIONS-AND-FOLLOW-UP.md): existing decisions to inspect when affected by new inputs.
- [Full-platform handoff](FULL-PLATFORM-HANDOFF.md): implementation and validation context.
- [Managed credit policy](REFUND-CREDIT-POLICY.md): approved compensation boundaries.
- BUDDY remains paused. Clean migration-chain validation is blocked by the missing legacy public.profiles baseline. No live migration is authorized.
- Confidential configuration remains private and untracked. Repository migration remains unapproved.

## Open questions

- Confirm the named product owner, intended launch audience, and validated user problem before making external product claims.
- Confirm product success thresholds, measurement windows, and acceptance environments.
- Confirm requirement priorities as new planning inputs refine the existing product baseline.
- Provider activation, legal review, and existing acceptance blockers retain their checklist status; no new completion claim is made here.
## Local development readiness — 2026-11-15

The supplied dev-server log reports ready status, a root redirect, and successful /landing responses. The confirmed development issue is a blocked /_next/hmr request originating from 172.29.160.1; next.config.ts contains no allowedDevOrigins. Installed Next.js documentation confirms that localhost is allowed by default and additional trusted hostnames require explicit configuration.

Plan: first verify access through http://localhost:3000. If network-host access is required, propose allowedDevOrigins containing only the trusted hostname 172.29.160.1, restart the dev server, and verify both page access and hot reload. Do not introduce a broad wildcard. The DEP0205 module.register warning has no identified caller in the supplied log; trace it separately if needed. This is development readiness work, not a new product feature or a confirmed explanation for any unreported blank-page symptom.

## Local Supabase recovery — 2026-11-15

Development configuration in .env.development.local points to http://127.0.0.1:54321. Both /auth/v1/health and /rest/v1/ were unreachable during read-only checks; Docker could not connect to its Linux engine pipe. This establishes a local backend availability failure consistent with the reported Failed to fetch error. The exact browser request has not been captured, and startup health after Docker recovery remains unverified.

Plan: start Docker Desktop, verify its Linux engine, inspect existing Supabase containers and volumes, then recover the existing local stack using the documented CLI workflow. Verify Auth and REST health and safe synthetic sign-in before accepting recovery. Restart Next.js if configuration or embedded public values change. Preserve existing data and recovery files; do not reset the database, replay the incomplete migration chain, switch development to hosted data, or upgrade the CLI as part of this diagnosis. The existing checklist recovery item tracks this work; no duplicate task is added.

## Backend selection clarification — 2026-11-15

The owner recalls using hosted Supabase. Treat hosted development as the intended direction to verify, rather than assuming the local test stack must be restored. Existing records distinguish hosted data from isolated migration testing; neither environment file is Git-tracked, so Git cannot establish when or why the local override was introduced. File timestamps alone do not establish authorship or purpose.

Revised plan: verify hosted project identity and non-mutating endpoint health, then review a minimal reversible change to the ignored development override so the intended hosted configuration takes effect. Confirm that public URL and key and server credentials refer to the same intended project without exposing values. Restart Next.js and check connectivity before authorizing any account or data mutation. Keep local recovery as a separate pending testing task; Docker is not a prerequisite for hosted development. No configuration change is authorized or performed by this clarification.

## Hosted development switch — 2026-11-15

Owner authorized carrying out the hosted switch. Removed only the three Supabase overrides from the ignored .env.development.local; preserved a byte-identical private backup under .git/codex-recovery/20261115-hosted-supabase. Development now inherits hosted settings from .env.local. The running local landing page returned HTTP 200 and hosted Auth health returned HTTP 200 using the public key. The public JWT project reference matches the configured hosted project.

Corrected credential verification: REST with the server secret in both apikey and Authorization returned HTTP 200. The hosted public browser key returned HTTP 401 with Invalid API key, despite a matching JWT project reference. The earlier server-secret failure came from an incomplete probe without Authorization and is superseded. Browser Supabase access requires a valid hosted public/publishable key configured securely before recovery can be accepted. No secret values were printed, no hosted data was queried or changed, and no migration or Docker operation ran. Browser end-to-end acceptance remains pending. Local-stack recovery remains a separate testing task.

## Hosted account 503 diagnosis — 2026-11-15

After the owner replaced the browser key, hosted Auth settings returned HTTP 200. The service credential also authenticates. Zero-row SDK requests returned HTTP 404 / PGRST205 for account_details, account_preferences, notification_preferences, driver_license_verifications, and driver_eligibility_identity_checks: the hosted Data API cannot find these tables in its schema cache. This does not alone prove physical absence rather than schema-cache/exposure mismatch.

The GET account route calls ensureAccount, which upserts the first three tables before loading account data; any failure becomes generic HTTP 503 in routeError. The first three tables are defined in supabase/migrations/20261010034001_full_platform_accounts_notifications.sql. This is consistent with the reported account failure and supersedes the browser-key blocker as the current diagnosis. No account endpoint was invoked with user authorization and no user rows were read or modified by these diagnostics.

Recovery plan: inspect hosted schema metadata and migration history read-only to distinguish missing migrations from exposure/cache configuration; compare the required migration chain and prerequisites, verify backup/restore readiness, and prepare the smallest reviewed reconciliation. Obtain explicit approval before applying hosted schema changes. Do not blindly push migrations or reset either database. Verify authenticated account access only after prerequisites are reconciled.

## Verified hosted migration gap — 2026-11-15

Read-only CLI migration list against the verified linked project confirmed 13 applied migrations through 20260923033952 and six unapplied repository migrations:

- 20261010034001_full_platform_accounts_notifications.sql
- 20261010034047_protected_location_presence.sql
- 20261010034050_full_platform_billing.sql
- 20261010034100_ride_agreements_history_reviews.sql
- 20261012204705_account_private_gender_and_identity_purposes.sql
- 20261012221500_atomic_driver_eligibility_review.sql

A pg_catalog metadata query found profiles but none of account_details, account_preferences, notification_preferences, driver_license_verifications, or driver_eligibility_identity_checks. Physical table absence is confirmed; a cache reload will not repair it. Connected plugin metadata access was denied, but the existing authenticated CLI supplied the evidence. No user records were read or altered.

Concrete reconciliation scope: review these six existing migrations in order against hosted schema and applied history; validate on an isolated restored schema before applying. Do not create duplicate account tables or mark migrations applied without execution. The first pending migration includes an account-details backfill and an UPDATE of existing profiles.full_name from avatar_initials (lines 306-309), plus changes to eligibility gates and notification behavior. Explicitly review these data transformations, backup/restore readiness, billing/ride dependencies, grants/RLS, and acceptance before seeking approval for the exact hosted migration batch. Hosted profiles exists; the missing legacy baseline remains a separate clean-replay blocker. No migration was applied in this investigation.

## Paused-project backup assessment — 2026-11-16

The user-supplied 2026-09-16 gzip archive passes a full gzip stream integrity check and decompresses to 264,398 bytes of plain PostgreSQL cluster SQL. It contains 82 auth.schema_migrations records, none matching the 19 current repository migration versions; the dump has no public application tables and no Seatbelt profiles table. It contains 5 Auth users, 5 identities, 5 MFA factor records, 5 storage bucket records, and 5 storage object records. This is a useful partial Supabase platform backup and historical Auth/Storage artifact, but not sufficient to restore the current Seatbelt app schema or run current migrations, which depend on public.profiles. Archive content alone cannot identify its source hosted project.

Do not restore directly into hosted or production: this is a cluster dump with platform-managed auth/storage schemas and existing user/security/storage records. Next safe validation is an isolated disposable Postgres/Supabase restore, followed by row-count and dependency inspection and provenance check. Preserve the original archive. Gzip integrity was validated; successful database restore was not. Do not disclose backup row contents.

## Project-reference investigation — 2026-11-16

The configured .env.local project ref is quyrmfngtjurszysygkw. The Supabase account connected to the agent lists a different organization, with a Seatbelt project sygkgikfilpxoowtnzbg marked INACTIVE and another unrelated project. The agent-connected account cannot enumerate the configured ref, and the management API returned 401 for project lookups; therefore account mismatch is confirmed, but whether the configured ref is the wrong historical Seatbelt database is not established. Local Supabase CLI linking and linked migration history target quyrmfngtjurszysygkw: 13 migrations through 20260923033952 are applied there, with six later local migrations pending. The Sep 16 paused-project dump contains only platform schemas (no public application tables), so it cannot identify the correct project or provide the missing public.profiles baseline. The current local chain has 19 migrations and does not create public.profiles; early migrations alter/reference this legacy table. Diagnosis: local code targets an incomplete backend; project-ref correctness remains unresolved. The required `profiles` schema likely came from dashboard/manual setup or an omitted legacy baseline, but that origin is an inference.

Next safe resolution: access the Supabase account that owns the configured ref and inspect the Seatbelt project URL/status and schema, or recover the earlier known-good local environment/config backup and compare its project ref. Do not change project ref, migrate, restore, or delete projects until the intended source project is identified. Keep keys private.

## Proposed legacy database recovery direction — 2026-11-16

Owner proposes treating the paused Seatbelt database as a candidate source, restoring its prior public schema if found, then applying current Seatbelt changes and repairing Auth if necessary. Assessment: the supplied Sep 16 backup contains platform Auth/Storage schemas, but no `public` schema tables and no `public.profiles`; its 82 `auth.schema_migrations` versions are Supabase Auth platform history and match none of this repo's 19 application migration versions. It cannot supply the legacy Seatbelt schema or prove a prior application Auth schema existed. The current app already uses Supabase-managed `auth.users` (no application-created auth schema migration exists); creating a parallel schema named auth is not a viable repair because code and foreign keys depend on Supabase `auth.users`, `auth.uid()`, and managed Auth services.

Viable route: identify/reactivate the actual paused Seatbelt project, obtain a provider-generated full database backup or inspect it read-only, verify whether its public profiles and related tables exist, and capture a fresh backup. If its legacy schema is intact, restore/copy schema and appropriate data to an isolated target first, adapt and validate migrations against it, then only after explicit approval consider an in-place or new-project migration. If the paused source also lacks public tables, recover the authoritative legacy `profiles` baseline from the prior project backup/source before synthesizing anything. Reconfigure Auth settings, API keys, storage files/settings, and other project-level integrations separately as required. Do not restore this partial Sep 16 cluster dump into a live project or create a replacement Auth schema.

## Owner direction: make the intended Seatbelt database match the checked-in app — 2026-11-16

The owner directs that the intended Seatbelt database be brought into alignment with the application so missing required objects exist, including a usable existing Supabase Auth integration. Treat this as the approved product direction. The application uses Supabase-managed `auth.users`, `auth.uid()`, and the Supabase Auth API; it does not define a replacement Auth schema. Do not create an application-owned parallel `auth` schema. Required public application objects include the legacy `public.profiles` baseline plus the 19-migration feature schema.

Execution is blocked on target identity and recovery evidence, not direction: `.env.local` and CLI target quyrmfngtjurszysygkw, while the connected account lists another inactive Seatbelt project sygkgikfilpxoowtnzbg. The supplied Sep 16 dump has no public tables and is not a full app restore point. Before touching hosted state, establish the intended project under its owner account, obtain/verify a current full backup or provider restore point, recover the authoritative profiles baseline, inspect existing schema and migration history, and rehearse the exact additive/compatible migration on an isolated restored copy. Then apply the reviewed migration to the verified intended target, configure only missing Supabase Auth settings/keys in project configuration, and verify signup/sign-in, auth.uid()-based RLS, and `/api/account`. Stop if target identity, baseline, or recoverability cannot be established; do not create profiles from guesswork or alter another project's data.

## Confirmed target and execution checkpoint — 2026-11-16

Owner explicitly confirmed `quyrmfngtjurszysygkw` as the intended Seatbelt project and authorized proceeding on that assumption. The installed Supabase CLI link targets that exact project; its remote history has 13 applied migrations through 20260923033952 and six checked-in migrations unapplied. `public.profiles` is missing, while current local migrations begin by altering/referencing it and no checked-in migration creates it. The Sep 16 backup contains no public schema and cannot provide the baseline.

Execution checkpoint: Supabase CLI v2.117.0 `db dump --linked --schema public` and `db diff --linked --schema public` both fail before connecting because the configured CLI path requires the unavailable Docker Desktop Linux engine. `pg_dump`, `psql`, and `pg_restore` are not installed. Supabase MCP project listing is connected to another account and denied project metadata/query access. No target-specific verified backup or authoritative profiles definition is available in the workspace. Therefore no safe migration has yet been prepared or applied. Smallest enabling step: start Docker Desktop, then create/verify a target-specific backup and run isolated restore/schema reconciliation. Continue on the owner-confirmed target; do not change its ref based on the unrelated MCP account listing.

## Hosted account recovery executed — 2026-11-16

This checkpoint supersedes the earlier execution blockers and corrects the claim that hosted `public.profiles` was missing. Fresh inspection of owner-confirmed `quyrmfngtjurszysygkw` found 11 legacy public tables and 27 profiles. Managed `auth.users` and `auth.uid()` already existed. Six unapplied application migrations caused the missing account tables.

After the owner authorized execution, refreshed logical public-schema and public-data exports in private Windows TEMP. Schema SHA-256 is `D3E4BD7333AA1F7F0B7F9089DF9102D03E61EF3BF1601557FC7C96D2EB4A7245`; data SHA-256 is `31D3D57B93826DA11E73863DA2D866BF94DAE2ECD43A01A3EAC919F4BD8EB570`. These are logical exports. Auth records and storage objects are outside these exports. Full platform recovery remains unverified.

Restored the hosted public schema into separate local database `seatbelt_rehearsal_20261116` using schema-only local Auth/Storage dependencies and synthetic data. Resolved the cross-schema signup-trigger restore ordering dependency by restoring public definitions before remaining platform triggers. A platform default-privilege ownership restriction remained after schema object/policy creation. All six exact pending migrations then passed in order. Synthetic checks confirmed private legal-name preservation, public initials, service writes, owner reads, cross-account isolation, and unavailable anonymous/private writes and browser account RPC access. This rehearsal establishes the tested migration behavior with synthetic data. A full platform/data restoration remains pending.

Applied the six reviewed migrations with linked `db push --skip-vault`. Hosted history now contains all 19 repository migrations. Verified 33 public tables with RLS enabled, 27 profiles, 27 private account-details rows, and zero unexpected public names after the migration's legal-name backfill and public-initials rewrite. Supabase security advisor returned no issues. Hosted sign-in with a temporary synthetic account succeeded and authenticated local `/api/account` returned 200 with profile, details, preferences, and notification settings. Signed-out `/api/account` returned 401 and `/landing` returned 200. Signed out and removed the temporary hosted account after verification.

Existing-user browser acceptance, broader lifecycle/provider acceptance, and clean replay of the missing original legacy baseline remain pending. The local rehearsal database remains available for focused follow-up. The Vector logging container was observed restarting while local Database, Auth, and Storage were healthy.

## Local browser interaction recovery — 2026-11-16

### Approved reusable project asset

Captured **Asset Seatbelt-0001: Rider Request Form** from the owner-selected `/post` form and screenshot under the AGENTS library's `projects/seatbelt/` catalog. Owner confirmed project ownership and source reuse authority. Record includes preview, provenance, behavior evidence, validation/API contracts, source/dependency excerpts and hash manifest. Assets Control supports independent project-prefixed numbering while retaining existing global labels. Capture integrity, links, skill validation and matching installed/repository skill bytes passed. GitHub publication and post-push Dropbox verification remain pending publication authorization. The asset records source behavior and the supplied appearance; runtime submission was outside capture.

The owner reported that all client-driven navigation buttons were inert while ordinary links worked. Reproduced Sign in failing to navigate in Chrome at `http://172.29.160.1:3000/landing`. Next.js development-origin protection returned 403 for JavaScript resources requested with that origin. The existing `next.config.ts` lacked `allowedDevOrigins`.

Added the observed hostname `172.29.160.1` to `allowedDevOrigins` using the installed Next.js documentation. Following automatic server config reload and browser reload, checked JavaScript resources returned 200. An unlisted-origin request remained blocked with 403. Verified Sign in, Back, About, and Join navigation through the existing Chrome tab. Earlier page HTTP 200 and authenticated API 200 checks covered server responses, while this check verifies the reported browser navigation behavior.

## Session selection and requested button coverage — 2026-11-16

### Owner-approved navigation appearance

Restore the original bottom navigation appearance using the supplied screenshot and historical implementation. The five destinations are Feed (🏠), Nearby (📍), Post (➕), DMs (💬), and Profile (👤). About is accessed through Settings. Tabs occupy equal shares of the full viewport width, with emoji above labels, a dark background, subtle top border, and gold active label. Preserve readable labels, keyboard focus, safe-area spacing, shared footer and existing route visibility rules. Implemented in the shared AppChrome and global styles. Browser visual acceptance remains pending.

The owner reported both session choices failing after sign-in and requested all-button verification. Reproduced the session dialog with Continue disabled because `openSessionChoice` set loading and omitted cleanup after opening the dialog. Updated `src/app/login/page.tsx` to clear loading in `finally`, handle account/profile and continuation failures, detect Rider writes without a matching profile, and show errors inside the session dialog. Both radio choices select and Continue enables in Chrome. Synthetic Rider session writes passed. Synthetic Driver continuation returned 409 with private Account-details guidance. Own-account, notifications, posts, support and location API probes returned 200. TypeScript and focused login ESLint passed.

A static TSX inventory found 107 button elements in 31 files, all with a direct click handler or enclosing form submission. Full runtime coverage remains pending. Automatic approval review blocked submitting Driver continuation on the owner's account because it could mutate persistent session state. Synthetic API checks supplied continuation evidence. A Chrome extension popup subsequently blocked browser automation, so neither a complete UI continuation check nor every button's runtime result is established. Resume the requested per-control checks after the popup closes using synthetic fixtures and each provider or privileged control's applicable boundary.
