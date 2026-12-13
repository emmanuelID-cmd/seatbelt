# Seatbelt Decisions and Follow-Up

## Security and Phased Delivery

Status: Approved / Implemented

- Phase tracking: `docs/PHASE-PLAN.md` is the committed source for Phase 1–4 implementation scope. No phase or sub-phase is committed until its planned work is complete, reviewed, and explicitly approved.
- Administrator authority: Administrator status is controlled only by the protected `admin_roles` database table. It is not stored in user-editable profile or user-metadata fields. The initial table contains the two approved founding administrators.
- Administrator MFA: Administrator-only operations must use a verified Supabase session and AAL2 multi-factor authentication. Phase 1 provides a required primary and backup TOTP authenticator-app enrollment path; each administrator should store the backup in a separate app or device where reasonably possible.
- Passkeys and SMS: Passkeys remain optional and deferred until a stable production WebAuthn relying-party configuration is approved. SMS MFA remains deferred until an SMS provider, cost limits, and abuse controls are approved. Email codes are not accepted as an AAL2 replacement.
- Private eligibility documents: The Phase 1 review-audit table is protected foundation only. No staff or administrator document-review workflow is enabled until Phase 2. Future review routes must require administrator authority and AAL2.
- Retention and notifications: The existing upload-draft deletion window remains in effect. Rejected-document retention, generic notifications, provider setup, and legal-hold handling remain Phase 3 work; no notification provider is selected in Phase 1.
- Attorney/privacy review: Before public release, counsel must review administrator access, MFA recovery, driver-document review, document retention/deletion, secure communications, and New York-specific eligibility rules.


## Recorded Conditions

- Operating name: Seatbelt by Kinoshi
- Website: https://useseatbelt.com
- Business address: To be added later
- Legal/privacy email: support@useseatbelt.com
- Agreements effective: Upon sign-up and acceptance
- Governing law: New York State; venue in New York City
- Retention: Purpose-based, generally with one additional year where justified
- Camera rules: Seatbelt-owned cameras operate whenever the vehicle is on or in Drive; personal vehicles record during passenger rides
- Audio: Driver discretion for personal cameras; always active for Seatbelt-owned cameras
- GPS: Live access for participating Rider and Driver; historical access restricted to authorized Seatbelt personnel
- Legal disclosures: Only when required by law or valid legal process
- Third parties: Stripe and external background-check providers; additional providers to be identified
- Attorney/privacy review: Required before publication

## Follow-Up

- Create third-party provider framework
- Add final company address
- Confirm camera/audio retention periods
- Identify hosting, authentication, maps, analytics, communications, and camera-storage providers
- Draft Terms of Service
- Draft Privacy Policy
- Add sign-up agreement checkbox

## Attorney Review Note — Authenticated Cameras

- Drivers may use side-cameras or other non-authenticated cameras only as supplemental devices.
- Supplemental cameras may not replace, disable, obscure, bypass, or substitute for the authenticated Seatbelt-connected camera.
- The authenticated camera is the required primary camera for applicable rides.
- Review whether suspension, termination, or other remedies for bypassing the authenticated camera comply with applicable law.
- Review disclosure, consent, audio-recording, privacy, retention, and evidence-use requirements.

## Approved Conditions 16–27

- Emergency response: Users contact local emergency services first; Seatbelt may suspend accounts, preserve records, contact affected users, and cooperate with lawful authorities.
- Security: Seatbelt uses reasonable administrative, technical, and organizational safeguards.
- Eligibility: Users must be 18+ and complete required identity verification.
- Verification storage: Store verification results and limited metadata; delete ID images unless retention is legally or operationally necessary.
- Appeals: Suspended or terminated users may request review through support@useseatbelt.com.
- Agreement priority: Privacy Policy controls privacy matters; Terms control other matters.
- Updates: Notices may be delivered through in-app Bell notifications, email, or opted-in text messages.
- No response to an update may result in restricted access, but is not affirmative consent where express consent is legally required.
- Payment disclosure: Price, fees, payment method, renewals, cancellation, refund rules, and receipts must be disclosed.
- Stripe: Seatbelt remains the primary contact for platform payment issues.
- Refund appeals: Users may provide additional records, including timestamps, GPS, messages, receipts, and supplemental camera footage.
- Refund decisions: Seatbelt provides the decision, general reason, and available appeal option.
- Attorney review: Terms, Privacy Policy, camera/audio rules, retention, identity verification, and third-party processing require legal/privacy review before publication.

## Stripe Configuration — Pending

- Do not generate or substitute a new Stripe key for the existing deployment.
- Obtain the correct Stripe test/production configuration from the original creator.
- A new key would connect the app to a different Stripe account.
- The original creator may provide the test key for local development or enter production secrets directly into Vercel.
- Never commit or share Stripe secret keys.

# FAQs

- Future FAQ-only guest access may be added; no guest accounts for authenticated features.


## Identity, Driver, and Vehicle Input Requirements

- Car Make, Car Model, and Year must use API-backed dropdowns instead of free-text fields.
- Research NHTSA vPIC and other vehicle-data APIs.
- Riders and Drivers must provide verified personal information.
NHTSA vPIC API
https://vpic.nhtsa.dot.gov/api/
- Required: legal full name, domicile address, country, city, state/province where applicable, ZIP/postal code, date of birth, and government ID/document verification.
- Phone number is optional.
- Driver photo must be a selfie or portrait/bust image; full-body images are not allowed.
- Drivers must select Camera: Yes or No.
- A selected Seatbelt camera must register with Seatbelt and become the authenticated primary camera.
- Non-authenticated side-cameras may supplement but may not replace the authenticated camera.
- Research Stripe Identity or another identity-verification API for ID capture, document checks, liveness, face matching, and prefilled fields.
- Do not build custom AI biometric verification until privacy, security, consent, retention, and legal review are complete.

## Approved — Sign-up and Driver Profile Input Bundle

- All users: legal name (1–32 characters, up to four name parts; allowed numbers, hyphens, apostrophes, and multiple spaces; must match verified ID), address, country, city, state/province where applicable, postal code, date of birth (18+), email, and required identity verification.
- Phone is optional; use a phone-friendly keypad on mobile/tablet.
- Email: standard validation; allow personal, work, school, and business addresses; block only addresses identified by maintained disposable-email detection.
- Password: 8–32 characters; require uppercase, lowercase, number, and one allowed symbol from !.@,#$%&*_-+; no spaces or other symbols.
- Every textbox uses the Universal Help Textbox helper.
- ID verification: government photo ID; store result and limited metadata; delete ID images after verification unless legally or operationally necessary. Provider and biometric/liveness review remain follow-up items.
- Drivers: vehicle make/model/year are required API-backed dropdowns; required selfie or portrait/bust photo; required camera Yes/No; Seatbelt-authenticated camera is primary and supplemental cameras cannot replace it.

## Multi-Currency — Follow-Up

- Initial launch is primarily domestic.
- Add multi-currency support for prices based on the user’s country.
- Define currency conversion, rounding, settlement, and displayed currency behavior before enabling international transactions.

## Post Trips — Price Range Clarification

- Rider sets a minimum and maximum price, from $1.00 to $999.99, inclusive.
- Both endpoints display exactly two decimal places and use the applicable country currency.
- Minimum must not exceed maximum.
- Drivers may respond with an amount within the Rider's range.
- Rider reviews Driver responses and chooses; the Platform does not automatically award the ride to the lowest response.
- A future Drivers' DOs and DON'Ts document should explain how considering the full range may create more opportunities.

## Critical — Supabase Price Schema Review

- Before implementing the Rider price range, inspect the existing Supabase schema and every application/API use of the current price field. Confirm whether it is stored as text, an integer, or a numeric type; do not assume.
- The current single-price design may need to change to separate minimum and maximum amounts, plus an ISO 4217 currency code.
- Prefer exact decimal storage, such as PostgreSQL `numeric(5,2)`, rather than floating point. The approved range is $1.00–$999.99; both endpoints must use two decimal places and minimum must not exceed maximum.
- Store numeric amounts without currency symbols; apply the currency symbol/formatting in the UI.
- Review and update affected Supabase tables, constraints, generated types, queries, API routes, validation, and any existing-data migration.
- Driver responses should store an exact amount and use the same currency as the Rider’s range unless a later product decision specifies otherwise.
- Do not apply a production schema migration until the current schema, existing data, and migration/backfill plan are reviewed.

## Reminder — Account Creation Confirmation Email

- During account creation, no confirmation email was sent.
- Review Supabase Auth email-confirmation settings and email delivery/SMTP configuration.
- Decide whether account creation should send a confirmation email, and test the full sign-up and confirmation flow.

## Ride Histpry - User and Driver Ride Logs and Dates

Replace Frequent Commutes: Do not expose recurring routes, days, or times as a driver-discovery/profile feature because they can reveal a user’s travel routine. Replace the feature with private Ride History visible to the account holder. Define separately any limited administrative access needed for disputes. Do not remove or alter the existing database table until its code/schema dependencies have been reviewed.

# Wager and Price Terminology and Schema Recovery

Wager field label: Display “Wager Price” in the UI while preserving the existing schema field name if it is wager.

## Completed Agreement - Renegotiation During Accepted Trip

Trip-post editing: Before a completed Driver–Rider contract agreement, a user may edit their own post using the same fields and validation as when creating it, while preserving the Rider/Driver distinctions. After the agreement is completed, changes require a new negotiation or cancellation; cancellation details will be defined in the cancellation policy.

## Ride offer and confirmation flow:

Rider provides an estimated Wager Price window of $1.00–$999.00, displayed to two decimal places. This is an estimate for the Rider, not a binding offer or limit on the Driver. A Driver may offer below or above the Rider’s estimate, subject to the platform-wide $1.00–$999.00 limits. The Rider accepts the Driver’s offer, and that acceptance confirms the ride; the Driver does not separately confirm the Rider’s acceptance. Do not prompt the Rider to enter a new price during confirmation. Review and replace the current reversed confirmation flow.

## Input Validation and Field Help

Status: Approved

- Requirement: Login/signup, password reset, and direct-message fields use the Universal Help Textbox pattern with accessible `?` controls.
- Requirement: Legal full name is required, limited to 1–32 accepted characters, and accepts letters, numbers, spaces, hyphens, and apostrophes.
- Requirement: New and reset passwords use 8–32 characters; require uppercase, lowercase, a number, and one allowed symbol from `!.@,#$%&*_-+`; spaces and other symbols are blocked.
- Requirement: Direct messages are required to send and limited to 140 characters, including emoji.
- Implementation note: Client-side validation and input blocking are implemented. Database-level enforcement for custom password rules remains deferred pending Supabase Auth design and migration review.
- Affected files: `src/components/FieldHelp.tsx`, `src/lib/inputValidation.ts`, `src/app/login/page.tsx`, `src/app/reset-password/page.tsx`, `src/app/messages/[tripId]/page.tsx`.
## Required Form Validation Feedback

Status: Approved

- Requirement: On an attempted submission or a required next-step action, forms must show an accessible error summary at the top of the current input area; do not rely only on a disabled primary action.
- Requirement: Every missing or invalid required field must receive a red visual highlight and a clear field-specific error. Correcting a field clears only that field's error and highlight.
- Requirement: A field with a specified format, range, or allowed file type must state the valid input requirement in its error. Client-side feedback must be paired with server-side validation before data is changed.
- Requirement: Where a text-entry field already has a helper icon, invalid state may emphasize that helper in red. Do not add helpers to date/time, file, checkbox, radio, select, number, or other self-explanatory native controls without a separate approved requirement.
- Implementation note: `error-message-finder` is the reusable Codex skill for this pattern. Driver Eligibility is the first implemented application of the standard; applying it to all existing forms remains future work.
## Code Health and Release Severity

Status: Follow-Up

The current lint report contains 16 errors and 7 warnings. These issues are concentrated in older application files and do not block the current Phase 1 administrator-security build.

### Imminent - Address Before Payment Deployment

- Resolved configuration note: the current local production build succeeds with the required server-only environment variables present. Continue to verify matching Stripe environment variables in Vercel before enabling payment changes.
- Do not commit, expose, or place the Stripe server key in a `NEXT_PUBLIC_` variable.

### Major - Address Before Public Feature Release

- Replace explicit `any` types in the DMs, Nearby, and Profile pages with defined data types.
- Refactor React effects in DMs and Nearby so effect dependencies and function lifecycles are stable. Current lint reports functions being referenced before declaration and missing effect dependencies; these can lead to stale data or repeated loading behavior.
- Correct the Nearby page's direct `window.location` mutation and review its GPS initialization flow before releasing the map/location feature.

### Minor - Batch During Cleanup

- Escape quotation marks and apostrophes reported in About, Landing, and Post pages.
- Remove unused variables reported in DMs, PaymentModal, Messages, Nearby, and related pages.

### Deferral Guidance

- Minor issues may be deferred without stopping the current UI work.
- Major issues should be resolved before the affected feature is publicly released.
- Stripe configuration is an immediate deployment prerequisite for payment functionality.

## Mode-Aware Feed Visibility, Settings, and Universal Navigation

Status: Approved

- Add a Driver/Rider account mode setting.
- Users may support both roles and switch their active mode from the Profile Settings gear icon.
- Rider mode displays Driver trip posts.
- Driver mode displays Rider ride requests.
- The active mode controls Feed visibility and posting behavior.
- Add a date picker and time picker to trip creation.
- Retain the ASAP option; ASAP uses the current date and time.
- Price range controls must increase in $1.00 increments.
- Keep back arrows on secondary pages; use the previous URL or a safe parent page when no prior route is available.
- Main application tabs (Feed, Nearby, Post, Messages, and Profile) have no back arrow because the shared bottom navigation moves between them.
- Keep bottom navigation visible on standard application pages.
- Hide bottom navigation inside account Settings and informational/legal pages, including Privacy Policy, Terms of Service, FAQs, DOs and DON'Ts, General Information, Data Usage, and future equivalent pages.
- Create a reusable Universal Navigation skill covering secondary-page back navigation, main-tab exceptions, persistent navigation, and mode-aware Feed visibility.
## Driver Identity and Vehicle Expiration Safeguards

Status: Approved — Deferred Until Stripe Verification and Profile Are Live

- Requirement: Keep any verified Driver License expiration in the separate Driver License verification record so Driver mode can be blocked when the license expires. Do not place ID documents, ID numbers, or SSNs in Profile Account details.
- Requirement: When an identity document is within one year of expiration, show a non-obstructing yellow notice above the Driver avatar that recommends renewal and links to the official DMV location/renewal search page; do not assume a state.
- Requirement: When one month or less remains, replace the notice with a clear, non-obstructing red warning that directs the Driver to the same official DMV search page.
- Requirement: Require Drivers to maintain applicable license, vehicle registration, and other mandatory Driver documentation and expiration dates. Determine the document set and renewal cadence by the Driver's actual jurisdiction and vehicle type; do not assume a monthly or yearly schedule.
- Requirement: Expiration notices remain visible until updated documentation is recorded and verified in the system.
- Requirement: Disable Driver-mode availability when required identity or vehicle documentation has expired, until compliant updated documentation is verified. Rider access should remain subject to the future account-policy design.
- Affected files: Future Stripe Identity integration, Driver Profile, document/vehicle schema, notification delivery, and mode-access controls.
- Attorney/privacy review: Required before implementation because this feature processes government-identity, driver's-license, vehicle-registration, suspension, and retention data.
- Open questions: Define the verification provider's document coverage, lawful retention period, jurisdiction-specific requirements, appeal process, staff clearance model, and exact DMV destination service.
## Secure Password Change

Status: Approved — Deferred Until Signed-In Password Change Is Built

- Requirement: Enable Supabase Auth Secure password change when Seatbelt adds an authenticated Account → Privacy & Security → Change Password screen.
- Implementation note: Require recent authentication before a signed-in password change. This does not alter the existing Forgot Password email-reset flow.
- Affected files: Future account-security settings UI and Supabase Auth configuration.
## Stripe Identity Verification and Data Minimization

Status: Approved / Attorney Review

- Requirement: Government-issued identity verification for Riders and Drivers must be performed through Stripe Identity, not through a Seatbelt file-upload field. Riders must verify before posting or accepting ride arrangements.
- Affected files: `src/app/verify-identity/page.tsx`, `src/app/api/identity/session/route.ts`, `src/app/api/stripe/webhook/route.ts`, `supabase/migrations/20260919074244_driver_identity_verification.sql`.
- Implementation note: Seatbelt retains only the Stripe Verification Session ID, verification status, error status, and relevant timestamps. It does not retain ID images, ID numbers, raw date of birth, or raw address data.
- Implementation note: Identity document choices may include a Driver License, government ID card, or passport where Stripe supports them. The Driver License is a separate Driver Eligibility check and must be verified, unexpired, and have a confirmed expiration date before Driver mode is enabled.
- Implementation note: A U.S. ID-number check, which may involve an SSN, is available only from the Driver Eligibility flow for U.S. Driver accounts and is entered directly with Stripe. Seatbelt never collects or stores the SSN in Account details.
- Attorney/privacy review: Update the Privacy Policy and Terms of Service before public release to describe Stripe Identity as a processor, the verification purpose, retention/deletion process, user rights, and any applicable biometric or identity-verification disclosures.
- Open questions: Confirm the required document types, whether selfie/liveness verification is required, retention duration for verification metadata, and any jurisdiction-specific notices before enabling production verification.

## Rider Identity and Separate Driver License Gate

Status: Approved / Implemented locally / Provider and legal review pending

- Requirement: Offer general Stripe-hosted identity verification to Riders as well as Drivers. Riders must complete it before creating Rider trip posts or accepting rides.
- Requirement: Keep the verified Driver License and its confirmed expiration date separate from general identity verification; Driver mode and offers remain blocked if the license is missing, expired, or its expiration cannot be confirmed.
- Requirement: SSNs belong only in the optional U.S. Driver Eligibility ID-number check hosted by Stripe. Never place SSNs in Profile Account details, Seatbelt forms, logs, or ordinary account exports.
- Open questions: Confirm Stripe Identity availability, restricted results-key permissions, supported documents by jurisdiction, legal basis and notice/consent wording before production activation.
## Driver Eligibility Documents and Approval

Status: Approved — Implemented Private Upload Workflow / Attorney Review

- Requirement: Stripe Identity is limited to personal identity verification. For Driver eligibility, configure the Identity flow to require a driver-license document where supported; do not treat identity verification alone as proof of an active license, driving record, vehicle registration, insurance coverage, or jurisdictional eligibility.
- Requirement: Vehicle registration, proof of insurance, and any jurisdiction-specific driver documents must use a separate Driver Eligibility workflow with secure collection, expiration tracking, and internal statuses of Pending, Approved, Rejected, and Expired.
- Requirement: Do not rely solely on manually typed expiration dates. Before public Driver availability, eligibility documents must be reviewed or verified through an appropriate provider and the Driver must be blocked from Driver mode while required approval is missing or expired. Rider access remains available.
- Implementation note: Do not add vehicle-registration or insurance fields to ordinary signup. Keep vehicle make/model/year in signup and build the gated eligibility workflow separately.
- Requirement: Initial Driver Eligibility rules apply to New York. Required document content must be valid for the Driver’s actual New York vehicle and insurance circumstances; do not treat a file extension as proof of validity.
- Requirement: A Driver may create an account and complete permitted setup activities, but may not receive or accept payment offers, appear as an available Driver, or appear on the GPS locator until identity and Driver Eligibility requirements are approved. GPS visibility enforcement is deferred until Mapbox integration is active.
- Requirement: Staff/admin review roles and clearance rules are deferred to the future Admin and Staff Supabase design. Until that design exists, no staff document-review workflow is authorized for implementation.
- Sequencing decision: Build the private Driver Eligibility document-upload and user-status workflow before the Admin/Staff reviewer-role system. Uploaded eligibility documents remain pending and inaccessible to staff until the future reviewer roles and clearance controls are implemented; connect the two workflows at that later stage.
- Attorney/privacy review: Required before implementation to establish document scope, collection method, access controls, retention/deletion, jurisdiction-specific insurance and transportation-network requirements, appeals, and staff-review authority.
- Requirement: Incomplete Driver Eligibility uploads are tracked as private drafts and scheduled for deletion within 72 hours. Submitted documents remain private while awaiting the future authorized review workflow.
- Implementation note: Vercel Hobby permits the protected Production Cron route to run once daily. Drafts become eligible after 48 hours so the next scheduled run can remove them within the 72-hour window. The job processes up to 1,000 expired drafts and 1,000 reviewed rows within a bounded 180-second cleanup budget; if backlog remains it reports a failed maintenance run. Monitor backlog and confirm capacity before public release. `CRON_SECRET` must remain server-only. Cron is not invoked for Preview deployments.
- Open questions: Confirm New York-specific required insurance coverage, registration/inspection requirements, background and motor-vehicle-record provider, document-review workflow, technical upload limits, and whether a specialized verification provider can validate each requirement.
## Phase 2 — Private Driver Eligibility Review Portal

Status: Approved — In Progress

- Requirement: The two approved founding administrators may review private Driver Eligibility documents only after verified sign-in and AAL2 MFA.
- Implementation note: Review actions are `approved`, `rejected`, or `needs_update`; safe reason codes are stored separately from document contents.
- Implementation note: Document previews use private signed URLs valid for 10 minutes and are never made public.
- Implementation note: If Stripe reports that a stored Verification Session no longer exists, Seatbelt clears the stale reference and starts a fresh session; raw provider errors are not shown to the user.
- Requirement: Drivers receive only safe signed-in status guidance; document details are not sent through ordinary email.
- Staff accounts, automated DMV verification, external document providers, analytics, and notification delivery remain deferred.
- Sequencing decision: Phase 2 connects the private Driver Eligibility upload workflow to the approved founding-administrator review workflow. Staff review, role expansion, and clearance delegation remain deferred.
- Attorney/privacy review: Required before public release because this workflow processes registration, insurance, identity, access-control, and retention data.

## Phase 3 — Retention and Generic Notifications

Status: Approved — In Progress

- Requirement: Incomplete Driver Eligibility drafts remain subject to the existing 72-hour deletion lifecycle. Reviewed registration and insurance documents receive a configurable 30-day deletion deadline, unless a legal hold is active.
- Requirement: Review outcomes queue generic email notices only. Messages must not reveal document type, rejection reason, expiration, attachment, or privileged link; detailed status remains available only after signed-in access.
- Implementation note: Seatbelt uses Resend for transactional delivery through server-only RESEND_API_KEY and RESEND_FROM_EMAIL configuration. APP_URL may provide a standard signed-in Seatbelt link.
- Implementation note: Notification delivery retries are bounded and cannot block a review decision. Delivery-event records retain only operational status and generic failure state.
- Affected files: admin review API, protected cron routes, Vercel configuration, safe environment template, the Phase 3 migration, and applicable policy records.
- Attorney/privacy review: Required before public release to confirm the final document-retention period, legal-hold process, Resend processor disclosure, and New York-specific obligations.
- Open questions: Define legal-hold ownership and release process, final post-decision retention duration, and production sender-domain ownership before public launch.

## Full Platform Builder Integration — 2026-10-11

Status: Approved scope / Implemented locally / Unverified

- Requirement: Preserve the approved full-platform scope, private onboarding, account-state and Driver-eligibility boundaries, and honest provider-unavailable states. Defer the combined verification pass until implementation is finished. The original build approval did not include staging, commits, pushes or live schema changes; the user later authorized a reviewed feature-branch commit and push. No live schema changes are authorized.
- Affected files: Account/notification/support APIs and migrations; administrator analytics/support; profile/settings/guidance; ride agreements/history/reviews; billing/provider reconciliation; protected location; shared navigation/footer; environment template and policy drafts. Exact current ranges are recorded in `docs/FULL-PLATFORM-LINE-REFERENCE.md`.
- Implementation note: Account settings, account lifecycle audits and support notifications now commit transactionally. Freeze/resume holds billing locks through account finalization; failed resume finalization attempts to restore an indefinite collection pause. Deletion remains a reviewed request, cannot be undone through ordinary resume, and never automatically erases data. Safe existing-ride completion/cancellation and private history remain available after a freeze.
- Implementation note: Legal names move into private account records; discoverable profile names are initials. Signup/returning-account onboarding, driver-mode activation, offers, payments and location use account/eligibility checks. Review APIs omit anonymous reviewer identifiers. Administrator support content access and responses are audited behind founding-admin authority and AAL2.
- Implementation note: One daily protected maintenance cron retains the existing draft/retention cleanup, processes due reactivation and renewal reminders, and delivers only generic emails using claimed queues. Cleanup processes up to 1,000 expired drafts and 1,000 reviewed rows within a bounded 180-second budget and reports a remaining backlog as a failed run. Claims allow at most five attempts and ten messages per source per invocation. Reactivation is limited to twenty candidates with a sixty-second admission budget; failures leave recoverable states. Provider outages, daily scheduling jitter and backlog can delay processing, so monitor queue health before relying on the 72-hour draft window.
- Implementation note: Finance reports actual provider-confirmed gross ride volume, refunds and account spending by currency. Platform/subscription revenue, operating-cost instrumentation, automated incident coverage and external fraud monitoring remain unavailable until their reliable sources exist.
- Open questions: Verify target migration history before deployment; configure Stripe products/Connect/webhooks/portal, Resend sender, Mapbox public token, Supabase secure-password change and Auth SMTP. Validate provider timed-to-indefinite pause behavior, cron Fluid Compute duration/backlog limits, privacy/legal retention ownership and public-release notices. Cameras, background checks, passkeys/SMS, marketing distribution, international settlement and route/distance recording still require separate real provider/legal prerequisites. Existing confidential working documents and recovery copies remain preserved; no secure archival destination or restore test was chosen.
- Implementation status: The combined local lint, TypeScript, build, schema lint and focused account/tab smoke pass completed; SECURITY and REVIEWER rounds are complete. The clean migration chain is blocked by the missing legacy `public.profiles` baseline, and broad lifecycle/provider checks remain pending.
- Next step: The implementation handoff and exact changed-line report are in `docs/FULL-PLATFORM-HANDOFF.md` and `docs/FULL-PLATFORM-LINE-REFERENCE.md`. Verify the authoritative migration baseline and cleanup capacity before deployment. BUDDY is conditional on the user's later request. The user explicitly authorized the current reviewed feature-branch commit and push; no deployment or merge is authorized.

## Managed Ride Credits and Refund Status — 2026-10-14

Status: Approved policy / Credit workflow pending implementation and activation / Agent automation deferred / Attorney review required

- Requirement: Offer a Rider the choice of an eligible Ride Credit or a request for an original-payment refund. Allow at most one completed credit per eligible ride, for the full approved eligible amount; no arbitrary partial awards, split credits, duplicate credits or threshold splitting.
- Requirement: Credits over $20 per ride and every original-payment refund require human review. While agent automation is deferred, all issuance is human-reviewed; the $20-or-less automated-credit threshold is a future boundary, not current authorization.
- Requirement: Verify the requesting Rider, ride/payment identifiers, eligibility, authorized amount/currency and prior credits/refunds before issuance. Enforce one credit per ride atomically and idempotently; keep a unique linked transaction and approval audit trail. Reconcile uncertain transactions and prior compensation before retrying or switching resolution methods.
- Requirement: Distinguish submitted, under-review, approved, processing, credited/refunded, declined and failed/reconciliation-required outcomes. Request submission or approval is not proof of issuance. Preserve the general-reason and appeal process and non-waivable payment rights.
- Requirement: Review cumulative account activity and flag unusual patterns across rides; no cumulative dollar limit, time window or automatic denial threshold is set by this approval.
- Affected files: `docs/REFUND-CREDIT-POLICY.md`, both Terms Markdown copies, `docs/PHASE-PLAN.md` and `docs/FULL-PLATFORM-HANDOFF.md`.
- Implementation note: Existing support requests and provider-confirmed refund reporting do not implement a Ride Credit ledger, balance, redemption or issuance workflow. Those remain pending; this update does not issue compensation, change application behavior, apply a migration or activate an agent.
- Open questions: Define eligible-amount rules, authorized reviewer permissions, funding/accounting, credit use/expiry/transfer terms, cumulative review settings, provider/dispute reconciliation and audit retention before activation. Attorney/payment review remains required.

## Refund Policy Lifecycle and Ticket Review — 2026-11-20

Status: Approved product rules / refund-review operations deferred / attorney and privacy review required before public policy use

### Approved product rules

- Requirement: No ride fare is charged before `ride_completion = in-progress`, including for a Personal Driver agreement. Saving a payment method is not a ride charge.
- Requirement: If a ride is cancelled before it enters progress, calculate and charge only the applicable cancellation fee once. Do not capture the full ride fare and then refund the difference. Cancellation-fee treatment follows the approved cancellation rules; it is distinct from a fare refund.
- Requirement: A Rider is the only party who can receive a refund of a Rider-paid ride fare. Drivers do not pay ride fares and are not refund recipients. Drivers may submit reports about Rider conduct, delay, or events; any resulting warning, account review, or eligible Driver payment is handled separately from Rider fare refunds.
- Requirement: Preserve the existing approved Ride Credit and refund safeguards in `docs/REFUND-CREDIT-POLICY.md`, including one credit per eligible ride, full approved eligible amount, duplicate-compensation controls, human review, transaction records, and non-waivable payment rights. This decision-log entry does not replace or weaken that policy.
- Requirement: Refund reports may include video/audio evidence, in-app or other text messages, trip records, timestamps, and other verifiable evidence. If direct evidence is missing, Seatbelt may investigate and consider circumstantial evidence when it reasonably supports the report. A report alone does not establish entitlement or fault.

### Deferred operational decisions

- Deferred: Design the refund/support ticket service using the account types and backend-style separation described for the CDIT Pursuit project, then map them to Seatbelt. Define intake, assignment, access permissions, evidence handling, audit history, decision states, and notifications before implementation.
- Deferred: Define the auditor role and when it is introduced as Seatbelt hires; specify independence, access scope, escalation authority, and audit obligations.
- Deferred: Define the appeal chain, including whether a Rider can appeal a Tier 1 decision to Tier 2, what qualifies for escalation, who can decide at each tier, and whether further levels exist.
- Deferred: Define evidence standards and decision criteria for circumstantial evidence, including what supports opening an investigation versus approving a refund, issuing an account warning, or finding a policy violation.
- Deferred: Complete refund eligibility criteria by lifecycle scenario: excessive Driver delay after Rider cancellation, arrival/geofence cancellation, premature or disputed completion, in-ride early termination, route-change pro-rating, and system/API failure after a potentially completed trip.
- Deferred: Define reviewer response targets, appeal submission window, evidence retention/access rules, and how a refund decision maps to original-payment refund versus Ride Credit, while preserving the existing approved credit/refund policy.

- Affected files: `docs/DECISIONS-AND-FOLLOW-UP.md`; later reconciliation of `docs/REFUND-CREDIT-POLICY.md`, `docs/Terms-of-Service.md`, `docs/Privacy-Policy.md`, and ticketing design documents.
- Implementation note: This entry records product decisions and deferred design work only. It does not change payment behavior, issue a refund or credit, create a ticketing system, or publish a legal policy. Provider capabilities and payment timing for the one-time cancellation-fee charge must be confirmed before implementation.
- Attorney/privacy review: Required before publishing rules that address payment disputes/refunds, location/timestamps, audio/video evidence, evidence retention, auditor access, or account enforcement.

## Ticket Workflow, Auditor Authority, and Searchable Resources — 2026-11-21

Status: Approved planning direction / detailed role instructions and workflow states remain open

### Approved planning direction

- Requirement: Users can open **Settings → My Tickets** to submit a support ticket and view only their own tickets, user-visible updates, current status, and actions needed from them.
- Requirement: Ticket categories include **General Question**, **Request / Feature Suggestion**, **Feedback**, and ride/refund issue reporting. Link a ticket to ride or payment records only where relevant and authorized.
- Requirement: The Auditor makes the final refund-review decision, except where an existing approved refund-credit rule expressly authorizes an Agent outcome. Agent involvement alone grants no decision or payment authority.
- Requirement: Agents are not assigned one per ticket category. A coordinator routes only the analysis tasks needed for the case. Agent output is a traceable handoff with policy version, evidence references, verified facts, inferences, unknowns, conflicts, and the requested human decision. Preserve earlier versions and do not silently overwrite findings.
- Requirement: Keep ticket status, Agent workflow/run status, ride status, and payment/refund transaction status distinct. User-facing status must not imply that a refund has been paid before the provider confirms it.
- Requirement: Create and maintain policy, employee-role, and help documents as Markdown. Role documents start with the basis, rules, and instructions, and end with the job description, experience, and education requirements.
- Requirement: Provide a user-searchable resource area for approved user-facing policies, rules, instructions, FAQs, and selected authoritative external sources. A public overview may explain how support tickets are handled without revealing proprietary or security-sensitive operations.
- Requirement: Restrict internal role documents, work instructions, private case evidence, internal notes, Agent prompts, fraud signals, security controls, and internal decision thresholds from the public resource search.
- Requirement: The CDIT ActionRelay PRD, README, AGENTS instructions, and architecture diagram are reference material for ticket ownership, bounded handoffs, version history, and recovery only. Do not import their six-agent count, account permissions, prototype rules, or data into Seatbelt without a separate decision.
- Requirement: Preserve the current `docs/REFUND-CREDIT-POLICY.md` permissions. It presently authorizes no Agent to approve or issue credits or monetary refunds; the possible future automation threshold remains deferred and requires separate approval and activation.

### Deferred design work

- Deferred: Define user-visible ticket statuses, internal assignment/queues, role-specific access, response targets, evidence-request and reply behavior, and appeal handling.
- Deferred: Define the Refund Auditor’s step-by-step review instructions, evidence criteria, decision record, escalation boundaries, and job description, experience, and education requirements before creating the role’s Markdown document.
- Deferred: Decide which minimal Agent tasks are needed for refund cases, when each is invoked, what evidence it can access, what it must return, and when it must stop and hand off.
- Deferred: Define resource ownership, approval/versioning, search scope, accessible public summaries, and which external official pages are linked or indexed.
- Affected files: `docs/DECISIONS-AND-FOLLOW-UP.md` and `docs/PRD-alt-v1.md`; later role and resource documents will be Markdown. Do not modify the original `docs/PRD.md` or existing refund-credit permissions as part of this planning entry.
- Implementation note: Planning only. No ticket system, resource search, Agent, employee role document, policy permission, or application behavior was implemented or activated.
- Privacy/security review: Before public release, confirm access separation between the Rider/Driver’s own ticket view, Auditor work areas, internal documents, and publicly searchable resources.

## Cost Analysis

Status: Deferred planning estimate / provider configuration and production usage not finalized

All amounts below are USD published list prices checked on 2026-11-21. Prices can change and may exclude tax. They are planning references, not vendor quotes or a production budget. Actual charges depend on the selected plans, payment flow, traffic, retention, and negotiated terms.

### Current website baseline estimate

| Cost area | Published estimate | Assumptions and cost behavior |
| --- | ---: | --- |
| Web hosting — Vercel Pro | $20/month | Includes $20 of monthly usage credit; usage beyond the credit may add charges. The free Hobby plan is limited to personal, noncommercial use. Actual Seatbelt plan and usage are not verified here. |
| Database, authentication, and realtime — Supabase Pro | $25/month | Includes $10/month in compute credits, enough for one Micro compute instance. Additional projects/compute and usage beyond included quotas can raise the bill. |
| **Website baseline** | **About $45/month** | One Vercel Pro subscription plus one Supabase Pro organization/project at the included Micro level, before overages, taxes, custom add-ons, and any other provider. This is a floor for this example, not a forecast or a claim about current account billing. |

Vercel and Supabase usage can grow with active sessions, location-update frequency, realtime message fan-out, database reads/writes, media storage, and network egress. Vercel has spend-management controls; Supabase paid plans support spend caps. Set and verify limits before production traffic.

### Other known or usage-based cost estimates

| Cost area | Published estimate | Assumptions and cost behavior |
| --- | ---: | --- |
| Transactional email — Resend candidate | Free: 3,000 emails/month, 100/day; Pro: $20/month for 50,000/month, then $0.90 per additional 1,000 | Provider is not confirmed. Pro would make the illustrative Vercel + Supabase + Resend baseline about $65/month before variable usage and taxes. |
| Web maps — Mapbox candidate | First 50,000 map loads/month free; $5 per 1,000 in the next 50,000-load tier | A 100,000-load month is approximately $250 for map loads under the listed tier. Map loads are billable per map initialization; route and address requests are separate products. |
| Directions — Mapbox candidate | First 100,000 requests/month free; then $2 per 1,000 in the 100,001–500,000 tier | At 200,000 requests, the listed over-free-tier portion is approximately $200. Traffic-aware routes, matrix/map-matching calls, and geocoding may have separate quotas and prices. |
| Card processing — Stripe US domestic online card example | 2.9% + $0.30 per successful card transaction | Illustratively, a $24 charge costs about $1.00 to process; a $50 charge costs $1.75. International cards, currency conversion, payment method, account configuration, and custom pricing can change the amount. |
| Stripe Connect payouts — configuration-dependent | If Seatbelt controls connected-account pricing: $2 per monthly active connected account plus 0.25% + $0.25 per payout. If Stripe handles pricing for connected accounts, Stripe lists no additional platform account or payout-volume fees under that model. | These are different Connect models, not costs to add together. The current Seatbelt Stripe account and charge/payout architecture must be verified before budgeting. Instant or cross-border payouts can add fees. |
| Stripe card refunds and disputes | Standard pricing lists no fee to issue card refunds, but original processing, Connect, and currency-conversion fees are not returned. A received dispute is listed at $15; manually countering it is another $15, returned if won. | Applicable fees depend on the actual Stripe agreement and payment type. A refund does not necessarily prevent a later card dispute. |
| Apple Developer Program — future iOS distribution | $99/year | Separate from hosting and backend costs; enrollment and eligibility terms apply. |
| Google Play Console — future Android distribution | $25 one-time registration fee | Separate from hosting and backend costs. |
| Flutter SDK | $0 license fee | Flutter is free and open source. This does not include development labor, platform accounts, hosting, APIs, or third-party package services. |

### Volume illustration and presently unpriced items

- Location volume illustration: 100 online Drivers sending one location update every 10 seconds for four hours per day would generate about 4.32 million Driver location updates in a 30-day month, before delivering those updates to Riders. This is a request/data-volume illustration, not a dollar estimate; realtime fan-out and retention choices affect actual provider charges.
- Custom domain: Seatbelt already records `https://useseatbelt.com`; the registrar, renewal date, and current renewal price have not been verified, so no domain amount is included.
- SMS, identity verification, background checks, camera/audio or other media storage, advanced backups, observability, and analytics: provider, usage unit, retention, and/or account configuration are not settled. Obtain current provider pricing once scope and expected volume are known.
- Wallet Balance and Driver payouts: no cost estimate is approved. Confirm the permitted Stripe product and funds-flow design first; payment processing, connected-account, payout, dispute, and ledger requirements may each affect cost.
- Development and ongoing support labor, legal review, insurance, taxes, customer-support staffing, and business operations: no reliable figure can be stated without vendor quotes, staffing assumptions, and launch scope. These are excluded from the $45/month infrastructure example and may be material costs.

### Official price references checked 2026-11-21

- [Vercel pricing](https://vercel.com/pricing) and [Vercel Pro billing](https://vercel.com/docs/plans/pro-plan/billing)
- [Supabase pricing](https://supabase.com/pricing) and [Supabase compute pricing](https://supabase.com/docs/guides/platform/manage-your-usage/compute)
- [Mapbox pricing](https://www.mapbox.com/pricing)
- [Resend pricing](https://resend.com/pricing)
- [Stripe standard pricing](https://stripe.com/pricing) and [Stripe Connect pricing](https://stripe.com/connect/pricing)
- [Apple Developer Program](https://developer.apple.com/programs/)
- [Google Play Console registration](https://support.google.com/googleplay/android-developer/answer/6112435)
- [Flutter FAQ and license information](https://docs.flutter.dev/resources/faq)

### Deferred decisions and budgeting inputs

- Deferred: Confirm which Vercel, Supabase, Mapbox, email, SMS, identity, camera-storage, monitoring, and payment products are actually selected and which accounts Seatbelt already pays for.
- Deferred: Build a low/base/high monthly operating estimate using expected monthly active Riders and Drivers, rides, average ride price, location-update cadence and duration, realtime recipients, map loads, directions/geocoding requests, emails/SMS, media volume and retention, refunds, disputes, and payouts.
- Deferred: Set provider budgets, alerts, and usage caps where available; identify who monitors invoices and responds to unexpected growth.
- Deferred: Obtain written quotes for unpriced services and professional/legal/insurance costs before using this estimate as a launch budget.
- Affected file: `docs/DECISIONS-AND-FOLLOW-UP.md`; revisit the estimate in the applicable PRD and provider setup documentation after these assumptions are approved.
- Implementation note: This entry does not select or purchase a plan, configure a provider, change application code, or authorize spending.

## Pickup Boundary and Location Evidence

Status: Approved for refund planning / release verification pending

- The pickup cutoff is 580 feet (176.784 meters), inclusive. Compare measured distance in feet or meters. Truncate miles or kilometers downward for display.
- During a tracking outage, use the last reliable reading and estimated walking time as evidence alongside other available records. If Driver arrival is verified and the Rider's position remains uncertain, apply the lower fee for the actual cancellation initiator. See the [Refund Auditor guide](roles/REFUND-AUDITOR.md#pickup-boundary-and-uncertain-location).
- Reconciled in [PRD Alternative Baseline v2](PRD-alt-v2.md), which uses the 580-foot cutoff. The earlier 0.1-mile cutoff remains only in the historical PRD-alt-v1; no current cancellation document uses it.

## Drop-Off Confirmation and Completion Review

Status: Approved planning decision / implementation pending

- Arrival prompts the Driver to confirm that the Rider has exited. Set `ride_completion = TRUE` after the Driver confirms drop-off. Routine completion requires no separate Rider confirmation.
- If the Driver forgets to confirm, keep completion pending and remind the Driver. Unresolved cases go through trip record review and verification of the actual drop-off.
- Allow the Driver to record a Rider-requested early drop-off and confirm after the Rider exits. Preserve the full agreed fare for a Rider-requested early drop-off or verified fulfillment at the agreed destination.
- Require confirmation of drop-off at the agreed location when an exact drop-off accommodation applies. The ordinary 50-foot tolerance does not satisfy this requirement.
- A completed ride remains open to dispute. Apply the [Auditor's completion review procedure](roles/REFUND-AUDITOR.md#disputed-or-forgotten-ride-completion) when completion is premature, disputed, or missing.

## Justified Safety Stop During a Ride

Status: Approved refund rule

- If the Auditor finds that the Driver was justified in ending an in-progress ride for safety, the Driver receives the pro-rated fare for the portion actually driven. Refund any prepaid fare for the unused portion to the Rider. No cancellation fee applies.
- Decide whether the stop was justified separately from whether either party violated a conduct rule. See the [Refund Auditor guide](roles/REFUND-AUDITOR.md#justified-safety-stop-during-a-ride).

## Complaints and liability language for counsel review

- Approved product direction: Accept private complaints and honest ratings or reviews. Investigate conduct separately from refund eligibility and apply existing ride, accommodation, cancellation, or billing rules when supported.
- Counsel review before any Terms change: Draft a narrow limitation addressing independent acts outside Seatbelt's control, including malicious acts where a limitation is permissible. Preserve users' available legal remedies against Drivers or Seatbelt and their ability to report concerns and publish honest reviews. Preserve Seatbelt's responsibilities for its own conduct, vetting, safety response, and billing. A Driver's role in initiating an incident does not determine legal responsibility on its own.

## Deferred Agent responsibility for duplicate charges

- Approved refund rule: A charge first appearing or changing after the original filing window begins gets a fresh 72-hour window from proof of delivery of the new or changed charge notice. Use the same Ride Order and link it to the existing refund case when there is one. Seatbelt can start a correction for a verified duplicate without waiting for a Rider request.
- Deferred Agent task: After separate activation, check the Ride Order number and transaction history. Verify that two settled charges cover the same obligation. Rule out pending authorizations, valid separate charges, and refunds or payment disputes that already cover the excess. Send the verified amount and supporting records for human review.
- Original-payment refunds always require human review. An Agent may issue Ride Credit only after separate activation, when the Rider chooses it and the full eligible amount is $20.00 or less. Do not split a larger correction to fit the limit. Preserve the Driver's earned fare.

## Branding — Deferred Build Decision

- Mirror the existing Seatbelt logo horizontally. Use the mirrored logo both as the standalone symbol and in place of the initial “S” in the Seatbelt wordmark. The wordmark reads as the mirrored symbol followed by “eatbelt,” with the remaining letters in their normal orientation.
- Apply the updated symbol during the actual application build.

## Messaging Moderation — Approved Build Direction

- Apply Seatbelt server-side protections to a temporary copy of message text. Normalize confusable characters, spacing and punctuation for detection. Preserve the original text for delivery or draft editing. Keep explicit blocked-word lists out of application source.
- Use Google Cloud Natural Language moderateText within its free monthly allowance for launch profanity and toxicity checks. Use the free OpenAI Moderation endpoint for additional contextual checks such as harassment, threats, violence and graphic content. Meter Google usage against a launch ceiling to avoid paid overages and define draft-preserving behavior for quota exhaustion before launch. Defer Amazon Comprehend Toxicity Detection until post-launch for the web and apps. Treat provider scores as signals under Seatbelt policy.
- Apply the checks before delivery to typed messages, dictated messages, and audio-message transcripts. Keep a blocked draft editable and explain what to revise. Keep safety reporting available when a user needs to describe or quote abusive conduct.
- Verify masked and phonetic variations, legitimate names and addresses, unsupported languages, transcription failure, provider outages, and conflicting signals before launch. The current mockup uses sample local moderation rules. Live provider integration belongs in the actual build.

## Intermittent Stops and Waiting Charges

Status: Owner-approved 2026-12-04 / implementation and Terms reconciliation pending

- An intermittent (intermediate) stop is an agreed stop between pickup and the final drop-off. Show the ordered stops before confirmation, with the agreed fare and the maximum total, which is the agreed fare plus 100% of it for each agreed stop.
- Waiting at each stop is free through 5:00. Charges are a percentage of the agreed fare: 10% from 5:01, 15% from 6:01, 20% from 7:01, then 5 more percentage points per following minute, capped at 100% from 23:01. Each stop is timed and capped separately. Both parties see the same elapsed time and accrued charge.
- If the Driver cancels under the extended-stop rule, the ride portion is the greater of 50% of the agreed fare or the completed route percentage. The 50% minimum applies once per ride. Waiting charges already earned are added separately.
- If belongings remain in the vehicle, the Driver makes reasonable efforts to return or secure them and promptly tells the Rider where they are or who has them.
- User guidance: [Stops and Waiting Time](guidance/Stops-and-Waiting-Time.md). The [Terms](Terms-of-Service.md) describe intermittent stops without this numeric schedule; reconcile them during the v2 policy review.

## Website Footer and App Header/Footer Placement

Status: Website footer approved for the design mockup / native app placement deferred

- Website: every page shows one shared footer, in this order: Seatbelt (About, How it works, Mission and vision, Careers, Contact), Guides, Official resources, Partners and affiliates, and Legal. Terms of Service, Privacy Policy and Contact stay visible in the footer's bottom bar on every page. On phone-width browsers the groups collapse into tap-to-open sections; the bottom bar never collapses.
- Official resources link to verified third-party pages (Stripe verification and payouts, New York DMV IDs, registration and insurance, traffic safety, NYC TLC, and rights resources). They open in a new tab, and the footer states that Seatbelt is not affiliated with those organizations.
- A page that is not built yet keeps its own page and name and shows a large, centered Under construction notice with the Seatbelt logo. Careers, Partners and Affiliates use this until their content exists.
- Deferred app decision: the future iOS and Android apps show no website header or footer. Place their header and footer links (legal, guides, resources, contact, careers, partners) inside Settings. Decide the exact Settings layout during the app build.

## Driver Hands-Free Communication During Rides

Status: Approved requirement 2026-12-04 / Attorney and privacy review required / implementation pending

- Requirement (approved): While `ride_completion` = `in-progress`, Drivers may communicate only through Seatbelt voice-to-text, audio messages, and voice commands. Texting of any kind is against Seatbelt policy during a ride. A Driver who moves to another app to text, or otherwise tries to bypass the voice-only features, violates the Terms of Service.
- Proposed clarifications (confirm): the prohibition includes reading text messages; contacting emergency services is always permitted, stopping safely first when possible; violations follow the existing Section 17 enforcement range (warn, limit, suspend, terminate).
- Affected files: [Terms of Service](Terms-of-Service.md) Section 8 and Section 17, [Privacy Policy](Privacy-Policy.md) Sections 2, 3, and 5, the [Hands-free driving guide](guidance/Hands-free-driving.md), and the design mockup's hands-free guide.
- Attorney/privacy review: Required for the enforcement wording, the new app-session (foreground/background) records, voice audio and transcript processing by device or browser speech services, retention, and consistency with New York mobile-device and driving laws.
- Implementation note: Disable manual typing for Drivers while a ride is in progress. Record Seatbelt app background/return events, message timestamps, and input method only during in-progress rides. Never read other apps. The published copies in `public/legal/` are not updated until the documents' publishing relationship is established.
- Open questions: Should the rule also cover Driver travel to pickup and pickup waiting, which are also driving? What counts as a violation threshold (for example, background time during motion versus while stopped)? How should a background event caused by navigation or a phone call be treated? What first-violation outcome applies?

## Profile and Settings UI

Status: Approved 2026-12-07 / built on `feature/ui-ux-build` / data gaps open

- Requirement (approved): Every Settings option and list entry is one whole tappable row; there are no inner Open buttons. Settings is grouped (Account, Payments, Rides, Privacy, Help, Seatbelt, Administrator) in sentence case, with Sign out as the last row. Settings is a full page at every width and each option opens its own full page; there is no side-by-side flyout. The Rider | Driver session switch lives only on Profile, applies on tap, and still runs the Driver eligibility check; no other page shows a session choice.
- Requirement (approved): Voice and audio controls are never visible buttons. They are switches under Settings > Accessibility. Exception: Drivers during an in-progress ride keep voice controls with typing off (see Driver Hands-Free Communication During Rides).
- Requirement (approved): Notifications use per-channel switches (in-app, push, email, text) that save on tap; each switch covers both Rider and Driver messages. Payment and renewal reminders are account notices. Newsletter, product updates and promotions are on their own Newsletter and offers page, kept apart from service alerts. Profile uses a standard line settings gear and line tab-bar icons, and the tab "DMs" reads "Messages".
- Requirement (approved): Ride history is one list of every ride, as Rider and as Driver, each labelled with the role and showing verified distance when available; `/profile/settings/travel-history` redirects to it. Each ride opens in place with its map at the top, a timeline (accepted, departure, arrival, waiting and en-route times), the ride price, and actions to open the conversation, cancel an accepted ride, file a complaint, or request a refund. Identification shows vehicle Registration beside the Driver License.
- Requirement (approved): Profile shows a membership crest to the right of the name: Bronze (plainest), Silver, then Gold (most ornate, with wreath, crown and shine). People without an active paid plan are Bronze, except admins and staff, who show only their stamp unless they hold a paid plan. Staff stamps follow the crest: ADMIN in a mid-dark orange and STAFF in a dark blue.
- Requirement (approved): Subscription always shows the Bronze, Silver and Gold plans with their draft details, Gold most prominent and Silver second. A Monthly / Yearly switch picks the billing cycle; each paid plan has a monthly Stripe price (`STRIPE_PRICE_<TIER>`) and a yearly one (`STRIPE_PRICE_<TIER>_YEARLY`), and the server checks that each price bills on its stated cycle. Choosing a paid plan needs the Stripe price for the selected cycle; until then the button reads Not available yet.
- Deferred: A Diamond plan and crest, in a diamond colour with a glisten or holographic effect.
- Affected files: `src/components/AccountPage.tsx`, `src/components/Icons.tsx`, `src/components/MemberBadge.tsx`, `src/components/AppChrome.tsx`, `src/app/globals.css`, `src/app/profile/page.tsx`, and `src/app/profile/settings/` (menu and every child page, plus new `subscription/_plans.tsx`, `accessibility`, `notifications/newsletter`, `privacy/delete` and `support/new/[category]` routes).
- Attorney/privacy review: The marketing consent split (CAN-SPAM unsubscribe; express written consent before any marketing text under the TCPA). The opt-in ride map sends the ride route and network address to Mapbox only after the person asks for it.
- Implementation note: The Accessibility switches show "Not available yet" because no voice feature exists in the app. The Seatbelt group (About, Terms, Privacy Policy, Contact) shows only in installed-app display mode; the website footer carries those links.
- Open questions: Tips are not recorded anywhere, so Ride history cannot show a tip until tipping is built. Ride `route_coordinates` are never written, and stops or intermittent waits are not recorded, so the ride map and the full interval timeline appear once that data exists. Where Accessibility settings are stored (recommended: on the account) is decided when voice features are built. Official resources has no in-app page yet. No staff role exists (`admin_roles` allows only `admin`), so the STAFF stamp cannot appear until one is added. Yearly plan prices are shown as text; checkout supports one Stripe price per plan.

## Nearby Location Precision

Status: Approved 2026-12-07 / Attorney and privacy review required / built on `feature/ui-ux-build`, migration not yet applied

- Requirement (approved): A Driver who turns on Nearby sharing shares their precise device location, so Riders are not pushed outside the pickup boundary by rounding. A Rider chooses precise location or an approximate area: a circle set with a stepped slider from 25 to 200 feet (about 8 to 61 meters) in 25-foot steps, 100 feet (about 30 meters) by default, labelled in feet and meters. The approximate area stays well inside the 580-foot (176.784 m) pickup geofence.
- Requirement (approved): The control is one line under the Nearby map: a small Approximate switch on the left with the stepped radius slider always shown right next to it; the switch enables the slider (approximate area) or disables it (precise location). Find nearby Drivers refreshes the map. The optional Mapbox map receives only the map area; Driver markers are drawn on the device.
- Affected files: [Privacy Policy](Privacy-Policy.md) Section 4; `src/lib/location.ts`, `src/app/api/location/`, and `src/app/nearby/page.tsx` when built. The published `public/legal/` copy has no Nearby paragraph and is unchanged until its publishing relationship is established.
- Attorney/privacy review: Precise Driver location shown to signed-in members, the two-minute retention of the last shared position, and New York location-privacy requirements.
- Implementation note: Migration `20261207120000_nearby_precise_driver_location.sql` stores shared Driver positions to six decimals and returns distance to two decimals; the Rider's device picks a random point within the chosen radius before searching. The migration must be applied to each database before precise discovery works.
- Open questions: Should precise Driver location be visible to every signed-in member or only to Riders searching Nearby?

## Feed, Post, Messages and Notifications UI

Status: Approved 2026-12-07 / built on `feature/ui-ux-build`

- Requirement (approved): Feed keeps its title while a Browse | My posts switch changes the list. Every post is one whole row showing the poster as first name and last initial, the route, time, seats and the estimated price range. My posts open in place with Edit post, View conversations (filtered to that post, with its pending-offer count) and Close post with an in-page confirmation. Create post, My rides and Sign out are removed from Feed.
- Requirement (approved): Post a ride uses a Now | Schedule switch and puts the estimated price range and seats on one line, seats last. "Wager Price" reads "Estimated price" everywhere.
- Requirement (approved): Messages lists each conversation as one whole row. A conversation shows a status card, the latest offer as one card with Accept and Counteroffer, chat bubbles and a one-field composer; it refreshes every 15 seconds while open. Cancel and accept confirm in the page. While a ride is in progress, the Driver sees a no-typing notice instead of the composer (screen-level only; server enforcement is a follow-up).
- Requirement (approved): Notifications lists each notice as one whole row with an unread marker that opens in place and marks it read, plus one Mark all as read action. The tab pages show a header bell with an unread dot.
- Affected files: `src/app/feed`, `src/app/post`, `src/app/dms`, `src/app/messages/[tripId]`, `src/app/notifications`, `src/app/nearby`, `src/components/HeaderBell.tsx`, `src/components/AppChrome.tsx`, `src/app/api/rides/posts/route.ts` (poster names and offer counts) and `src/app/api/notifications/route.ts` (mark all as read).
- Open questions: Riders cannot send offers yet, so Counteroffer starts a message with a price. Address suggestions and a route preview on Post need a geocoding provider and a privacy review.

## Sign-up, Landing, Driver Setup, Admin and Help UI

Status: Approved 2026-12-07 / built on `feature/ui-ux-build` / Admin session deferred

- Requirement (approved): Sign-up has no account-type or session choice. Every new account can ride and drive and starts in the Rider session. An "I also want to drive with Seatbelt" checkbox reveals the vehicle details, with a short notice: driving needs an approved eligibility review, the account rides until it passes, and non-driving features stay available if it fails. Vehicle details may be left incomplete and finished in Driver setup; the Driver session remains reachable with limited access.
- Requirement (approved): Sign-in lives only on Landing, under a Get started | How it works switch: Get started shows the sign-in form with Sign up and Forgot password links below it. Sign up and Forgot password are two tabs of one account page (`/login`); under Forgot password, "Forgot the email you used?" covers the case where both are forgotten. After sign-in there is no session dialog: returning members continue in their last session and switch on Profile.
- Requirement (approved): Landing has one Sign in (the header keeps only the logo and About). How it works is a tab with the four steps, Join Seatbelt (opens the Sign up tab) and a Learn more about Seatbelt row to About; the mission, audiences and metrics live only on About, so each text exists in one place.
- Requirement (approved): About is the story only: a hub (`/about`) with Mission, founder and vision; How it works; Who it's for; and Metrics (the fare split by plan: Bronze 90/10, Silver 92.5/7.5, Gold 95/5, locked at ride confirmation, 0% commission on Driver cancellation compensation), then Policies and Join Seatbelt, using the mockup's wording.
- Requirement (approved): Phone and website differ by use. The app keeps members signed in until they sign out and has no website header or footer, so Settings carries the links: Contact under Help; Help and legal, About, Careers, Partners and Affiliates under Seatbelt (app only). The website carries About, Careers, Partners, Affiliates, Contact and the legal links in its footer. About uses the shared page shell. Careers, Partners and Affiliates are their own Under construction pages and are not linked from About; Contact shows the support email and 911 first.
- Requirement (approved): Help and legal (`/help`) gathers the guides (rendered from `docs/guidance`), Official resources (verified links, new tab, not-affiliated notice), Contact, and the Terms and Privacy Policy, which gain an "On this page" list of every section. The footer and Settings > Seatbelt link to it.
- Requirement (approved): Driver setup lists what is still needed as whole rows with their status; Admin opens on Analytics with the administrator tools below it.
- Deferred: An Admin and Staff session, separate from Rider and Driver, whose home is Analytics. Starting a session as Staff or Admin is decided later; the consistency-page pattern does not apply to it in the same way. Superseded in part 2026-12-13: admins get a separate, linked Admin account; see Admin Accounts, Role Stamps and Verification Badges below.
- Affected files: `src/app/login`, `src/app/forgot-password`, `src/app/landing`, `src/app/about`, `src/app/careers`, `src/app/partners`, `src/app/affiliates`, `src/app/contact`, `src/app/help`, `src/lib/guides.ts`, `src/components/PolicyDocument.tsx`, `src/components/UnderConstruction.tsx`, `src/components/SiteFooter.tsx`, `src/app/driver-eligibility`, `src/app/admin`.
- Open questions: Driver documents still upload on one Driver setup page (one page per document is a follow-up). Admin tool rows do not yet show waiting counts. The metrics (60–80% less than traditional rideshare, $0 surge pricing, 100% community owned) were carried over from the earlier website and must be verified before publication.

## Site Banner and Back Navigation

Status: Approved 2026-12-07 / built on `feature/ui-ux-build`

- Requirement (approved): Every page has one pinned banner on the website and on phones: the Seatbelt logo and the word SEATBELT on the left (home link), and on signed-in pages the notifications bell and the settings gear on the right, at the same elevation as the brand. Signed-out pages show only About on Landing.
- Requirement (approved): The back arrow follows one rule everywhere (consistency-page). On tablet and desktop it sits in the banner no more than 1.5rem from the brand, vertically centred on the logo and word, followed by the page title. On phones it sits under the banner with the title, in the same place on every page. Landing and the five tab pages (Feed, Nearby, Post, Messages, Profile) have no back arrow.
- Requirement (approved): Settings and every page, including Help, legal documents, guides, Contact, Under construction pages, the account page and Reset password, use the same page shell; the app shell no longer draws a separate back row, and pages no longer carry their own logo, bell or gear.
- Affected files: `src/components/AppChrome.tsx`, `src/components/AccountPage.tsx`, `src/components/BrandLogo.tsx`, `src/components/PolicyDocument.tsx`, `src/components/UnderConstruction.tsx`, `src/app/globals.css`, and the pages moved onto the shared shell.

## Support Request Form

Status: Approved 2026-12-07 / built on `feature/ui-ux-build`

- Requirement (approved): One New request form at every entry point with Request type, Issue and Reason dropdowns (a recorded exception to the whole-row rule: choices inside a form use dropdowns). Subject and Details are always required, and each text field shows characters used / allowed at its bottom right.
- Requirement (approved): For order issues, Details fills with a standard message the member accepts or edits; edits are never overwritten. Appeal and Privacy requests stay as request types, joined by App or technical problem, Payout issue and the Lost item order issue.
- Requirement (approved): Handled cases: 911 notice for safety reasons, one refund case per order, missing refunds routed to the existing case, a linked refund offer after a complaint, no Order # needed for an unrecognized charge, and kept input on a failed submission.
- Affected files: `src/lib/supportReasons.ts`, `src/app/profile/settings/support/`, Ride History and Privacy entry points, and [Support tickets and ride request reasons](SUPPORT-TICKET-REASONS.md).

## Terms of Service Review Items from the UI Build

Status: Attorney review required

- Terms Section 8 says Drivers communicate only through voice features that are not yet available; consider interim wording until they launch.
- The text-message update clause should say text updates apply once a provider is approved (Text is not set up yet).
- The Terms describe fees generally; consider stating the plan-based fare split (Bronze 10%, Silver 7.5%, Gold 5% Seatbelt commission, locked at ride confirmation, 0% on Driver cancellation compensation).

## Admin Accounts, Role Stamps and Verification Badges

Status: Approved 2026-12-13 / Phase 7 built ([Phase 7](phase-plan/Phase-7-Admin-Accounts/Phase-7-Admin-Accounts.md))

- Requirement (approved): Admins, and later Staff, have two linked accounts. The Admin account signs in only through a separate Admin sign-in with an authenticator code and holds the admin details, dashboard, tools and security. The regular Rider/Driver account signs in on Landing and works like any other account. Seatbelt creates Admin accounts; public sign-up never does. Staff accounts use the same link in a later phase.
- Requirement (approved): The regular account of an admin shows the ADMIN stamp whenever the server confirms the link. Display names and photos cannot imitate the stamp.
- Requirement (approved): Seatbelt states everywhere relevant that its staff never ask for passwords, sign-in or verification codes, or payment card details. The notice appears in the [Security initiative](guidance/Security-initiative.md) guide and in the guides that handle passwords, codes, payments or messages.
- Requirement (approved): Verification badges: ID verified for accounts with verified identity, required for general use, and Driver verified for Drivers who also pass Proof of Eligibility. They show on the profile, feed posts, the message header and offers, from server data only.
- Decision (2026-12-13): the Admin account uses a plus address of the owner's company email and is created already confirmed, so no email is sent. The Admin account gets its own authenticators; the regular account keeps its existing ones.
- Requirement (approved 2026-12-13): Admins show a gold crown beside the ADMIN stamp in place of the paid plan crest and receive complimentary Gold benefits that are never billed. **Subscription & billing** shows "Complimentary access: Administrator" with no checkout, pause or cancel. Staff: a silver crown beside the STAFF stamp and complimentary Gold are decided in the Staff phase.
- Requirement (approved 2026-12-13): Reserved names. A name that contains the whole word Admin, Administrator, Staff, Seatbelt, Support or Moderator (any letter case) is refused with "Names cannot include Admin, Staff, Seatbelt, Support or Moderator." The browser checks it at sign-up (`validateFullName` in `src/lib/inputValidation.ts`), and the server enforces it with the `check_reserved_profile_name` trigger on `public.profiles` (migration `20261213191000_reserved_profile_names.sql`), which tests the submitted name before it is replaced by initials. Existing names are not changed.
- Requirement (approved 2026-12-13): crowns rise in rank. Staff: a plain three-point silver crown. Admin: a five-point gold crown with pearls, a ruby and sapphires. Executives (the two founders: CEO, and COO/CCO): the Diamond Imperial crown with arches, orb and cross, faceted diamonds and a holographic shimmer, with a holographic EXECUTIVE stamp. Titles are private records and never shown on profiles, so they can change without a visual change. Built in Phase 7E; executives keep complimentary Gold and admin powers.
- Open questions: whether staff who drive get Gold's 95% fare split; whether complimentary Gold is a taxable employee benefit (accountant review). Password resets for the Admin account need the company mailbox, which is suspended (owner deferred).
- Attorney/privacy review: public display of role stamps and verification badges, and what the badge reveals about a person's verification status.
- Affected files (planned): `supabase/migrations` (account link), `src/app/admin/sign-in`, `src/components/AppChrome.tsx`, `src/app/profile/settings/_menu.tsx`, `src/app/profile/page.tsx`, `src/components/MemberBadge.tsx`, feed, message and offer components, and the guides.

## Driver Cameras and Vehicle Photos

Status: Approved 2026-12-13 / standalone build (not a phase) / being built

- Requirement (approved): In the Driver session, after Driver eligibility passes, Drivers can add vehicle photos: Front, Back, Driver side, Passenger side, Front interior, Rear interior, and Trunk and cargo space, up to 5 photos each. Photos are optional; Front and Back are recommended. JPEG, PNG or WebP, up to 10 MB each, in private storage.
- Requirement (approved): Riders see vehicle photos only on the Driver's offers and accepted rides; Seatbelt may review them for safety.
- Requirement (approved): Camera setup is available during Driver setup and any time later from the Driver Profile: Add a camera → the Driver signs an acknowledgement first (checkbox and typed name; owner correction 2026-12-13, so no one fills in details they cannot finish) → camera details (own or Seatbelt company-owned, name, mount position, audio, and serial number for Seatbelt cameras) → company approval → Assigned. Only admins approve connections and mark a camera as Seatbelt-owned.
- Requirement (approved): Seatbelt administrators can access footage from connected cameras for Rider and Driver safety, dispute resolution and legal compliance, consistent with Privacy Policy Section 5 and Terms of Service Section 10.
- Requirement (approved): The Driver Profile shows camera icons under the name: a plain camera for each own camera and a camera with a gold 1 for each Seatbelt camera, plus a "Your vehicle" group with Vehicle photos and Cameras (optional, recommended). Icons stay legible at phone, tablet and desktop sizes.
- Affected files (planned): new migrations (vehicle_photos, driver_cameras, a private storage bucket), `/api/driver/vehicle-photos`, `/api/driver/cameras`, an admin camera-request route and page, `/profile/vehicle-photos`, `/profile/cameras` pages, `src/app/profile/page.tsx`, `src/app/driver-eligibility/page.tsx`, and the guides.
- Attorney/privacy review: vehicle photos can show license plates and the vehicle interior; the signed camera acknowledgement and administrator footage access should be reviewed against Privacy Policy Section 5 and Terms Section 10.

## VERY IMPORTANT — External AGENTS.md Update

This is **not** a Seatbelt decision or follow-up. It records a major update required in the external instruction file: `C:\Users\Github\AGENTS\AGENTS.md`.

- Deferred external action: After Seatbelt is complete, create a dedicated private Codex Skills repository for stable cross-project skills and package them as a Codex plugin for remote/cloud distribution.
- External AGENTS.md direction: Keep experimental or personal skills in the local Codex skills directory; store project-specific team skills in that project's `.agents/skills` directory; use the private Skills repository/plugin for reusable cross-project skills such as the permanent Planner, Builder, and Reviewer agents.
- This notice must always remain the final section of this file.
