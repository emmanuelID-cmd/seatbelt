# Seatbelt

**Product Requirements Document: Alternative Baseline v2**
**Build name:** Seatbelt
**Owner:** Seatbelt project owner; named product owner to be confirmed
**Date:** 2026-11-29
**Status:** Owner-approved planning baseline. Records intended product direction only; it does not authorize implementation or publication.
**Baseline:** Consolidates [the original PRD](PRD.md), [v1](PRD-alt-v1.md), and later approvals for the whole-site mockup.
**Decision rule:** Explicit product decisions in this baseline record the intended direction where current local documents conflict. Existing legal/policy documents will be reconciled in a later review. This PRD is not legal advice or a substitute for user-facing terms.

# 1. PROBLEM

Riders can be unable to travel when available rides cost more than they can afford, making them late or forcing a longer route. Drivers depend on rides for income, while high ride prices may reduce the number of Riders willing or able to request rides and lower Driver earnings. Fixed or mileage-based pricing can leave both sides with limited room to find mutually acceptable terms.

The product hypothesis is that direct communication and Rider-proposed prices can give Riders more choice while giving Drivers more opportunities to accept work at a price they choose. The frequency and severity of these problems have not yet been validated with measured research.

## 1a. Opportunity

Connect discovery, price negotiation, agreement, pickup, ride completion, payment, and dispute review in one service. Show both parties the accepted terms and relevant status changes, and retain timestamped records to support fair review.

### Market Opportunity

Market sizing, competitive research, and measured demand have not been supplied. Do not present market claims as validated evidence.

## 1b. Users & Needs

**Primary users:** Riders and Drivers using the same Seatbelt account with switchable Rider and Driver sessions.
**Additional user:** Authorized Admins, who may also use enabled Rider or Driver sessions.

### Key User Needs

- As a Rider, I need to find nearby available Drivers and propose a price because standard pricing may be unaffordable.
- As a Rider, I need clear trip, payment, accommodation, and cancellation terms before acceptance because they affect my decision.
- As a Driver, I need to review trip details and negotiate the amount I expect to receive because I must decide whether a ride is worthwhile.
- As a Rider or Driver, I need clear ride status and a record of the agreement because I need to coordinate and understand what happened.
- As a user with an accommodation, I need to share only trip-relevant instructions because I need practical support without exposing unnecessary personal or medical information.
- As an Admin, I need protected analytics, eligibility, support, reports, security, and audit information because platform decisions must be accountable.

# 2. PROPOSED SOLUTION

Seatbelt connects Riders and Drivers through a shared feed, nearby-driver map, messages, and direct negotiation. A Rider describes a trip and suggests a price. The Driver may accept or return a different offer. The Rider may accept or negotiate again. Mutually accepted terms form the ride agreement. The service then guides both people through pickup, the ride, payment, completion, and any cancellation or dispute with visible statuses and timestamped records.

The product also supports standing Personal Driver agreements for previously completed routes, operational accommodation instructions, and administrative tools. It must preserve privacy, avoid implying medical qualifications, and distinguish system records from legal or fault determinations.

## 2a. Value Proposition

Seatbelt gives Riders and Drivers a direct way to negotiate a ride price and agree on the trip before it begins, with shared terms and a record of what happened.

## 2b. Top 3 MVP Value Props

- **Vitamin:** Riders and Drivers understand the current request, offer, agreement, and ride status in one place.
- **Painkiller:** Riders can propose a price when standard pricing is unaffordable, and Drivers can decide whether it works for them.
- **Steroid:** Both people can agree to terms and use a shared event history when a ride or payment needs review.

## 2c. Goals & Non-Goals

### Goals

- Make negotiation and acceptance understandable end to end.
- Give each user clear visibility into their session, ride status, cancellation consequence, and payment outcome.
- Limit Driver location visibility to availability and make system failure recoverable.
- Retain records for review without treating telemetry as infallible or removing lawful user rights.
- Support accommodations without exposing diagnoses or requiring ordinary Drivers to perform medical or hands-on care.

### Non-Goals

- Replacing emergency medical services or providing clinical care.
- Guaranteeing that a Driver accepts an offer, a ride is available, or a payment method will succeed later.
- Updating the original PRD or existing legal documents in this baseline-creation step.
- Treating a completed ride as automatically successful or immune from dispute/refund review.
- Waiving chargeback, legal, privacy, or other rights that cannot lawfully be waived.

## 2d. Success Metrics

These are proposed validation targets, not claims about current performance.

| Goal | Signal | Initial target | Status |
|---|---|---:|---|
| Users understand negotiation | Unassisted task completion in usability sessions | At least 90% | Proposed target |
| Users understand cancellation impact | Correct fee and responsible party in scenario testing | At least 90% | Proposed target |
| Users recover from interruption | Recovery or clear next-step completion in simulated failures | At least 95% | Proposed target |
| Required ride events are recorded | Required timestamps present in defined test scenarios | 100% | Proposed target |
| Availability privacy is respected | Location hidden when offline, away, or busy in defined cases | 100% | Proposed target |

# 3. REQUIREMENTS

Priorities are planning labels, not build authorization. “Approved” means agreed in this planning conversation. “Open” marks remaining decisions or provider/legal dependencies.

## User Journey 1: User selects and manages an account session

### Sub-journey: Rider, Driver, and Admin access

- [P0] Rider and Driver sessions are available from the same account; users do not create separate Rider/Driver accounts at sign-up.
- [P0] Every new account can ride and drive and starts in the Rider session. Sign-up has no account-type or session choice; an optional **I also want to drive with Seatbelt** checkbox opens the vehicle details, which may be finished later in Driver setup. Driving requires an approved eligibility review; until it passes the member rides, and non-driving features stay available if it fails. After sign-in there is no session dialog: members continue in their last session.
- [P0] Users can switch Rider/Driver sessions from the profile when no active ride or drive is underway. Profile is the only place the session is chosen.
- [P0] Disable the session-switch control during an active ride/drive and explain that the user must finish or cancel the active ride before switching.
- [P0] An incompletely enrolled Driver may enter only a limited Driver view and cannot perform restricted Driver actions.
- [P0] Admin privileges are separately authorized. Each admin (later staff) has a separate Admin account linked to their regular Rider/Driver account; the Admin account signs in only through Admin sign-in with an authenticator code and opens on Analytics. The linked regular account shows the ADMIN stamp with a gold crown (STAFF with a silver crown for staff) beside the name, and admins have complimentary Gold. The two founders show the Diamond Imperial crown with an EXECUTIVE stamp; titles are never shown (updated 2026-12-13; see Phase 7).
- [P0] Admin tools include protected analytics, eligibility, user/subscription information, reviews, support tickets, reports, security events, and app-version history. Record privileged actions. Never expose passwords or session secrets.

## User Journey 2: Rider and Driver discover and negotiate a ride

### Sub-journey: Feed and Nearby map

- [P0] Home/House shows the ride feed. Rider entries show Driver ID, current location, destination direction, and ascending distance within 10 miles or metric equivalent. Driver entries show Rider ID, trip details, and suggested price.
- [P0] Only an ONLINE/available Driver appears with live location in the availability feed. OFFLINE, AWAY, and BUSY Drivers do not appear as available or expose live location there. An active passenger’s exact route/location is not shown on the public availability map.
- [P0] After 30 minutes without activity, set Driver status to AWAY to prevent availability pings when the Driver may not be present.
- [P0] Nearby shows actual Drivers on a map using dark-blue car icons. Zooming does not resize icons. Normal zoom covers about 2 miles and shows at most the 50 nearest eligible cars; zoom-in narrows range and visible count; zoom-out covers up to 10 miles and shows up to 250 cars.
- [P0] List eligible Drivers and their distance beneath Nearby. The Rider sees their own position or proximity circle. Selecting a Driver shows the route, driving distance, and ETA using the Rider's chosen location or allowed proximity area. Keep active passenger routes private. Drivers who share use their precise device location; a Rider chooses precise location or an approximate area of 25–200 feet (100 feet by default) with the Approximate switch and stepped slider on one line under the map. Driver markers are drawn on the device; the map provider receives only the map area.
- [P0] Show clear recovery actions for location denial, stale location, no nearby Drivers, address lookup failure, and API interruption.

### Sub-journey: Post, message, and negotiate

- [P0] A Rider can post origin, destination, requested time, trip details, and suggested price. Address fields resolve real-world locations via an address API and require confirmation before posting.
- [P0] A Rider can open a Driver message thread from a post. Messages can also start outside a post; users may link a post inside a thread.
- [P0] A conversation shows a status card, the latest offer as one card with **Accept** and **Counteroffer**, chat bubbles, and one composer with a Send control; Cancel and acceptance confirm in the page. Price labels read **Estimated price**. Every symbol control has hover/focus help identifying the action. (The earlier paper-airplane and dollar-sign control design is superseded by the approved Messages mockup, 2026-12-07.)
- [P0] Either party can send, counter, or accept the current incoming offer in chat. Acceptance locks the price and ends counteroffers. Show **Offer accepted**. The Rider selects or sets up payment, reviews fare, pickup, destination and time, then chooses **Confirm ride**. Show **Ride confirmed** and, when the Driver is en route, **Your driver is on the way**.
- [P0] In this planning context, Offer, Negotiation, and Price are equivalent; Acceptance, Agreement, and Contract are equivalent. Use consistent product labels.
- [P0] Before agreement, Rider can use Change Location to edit departure, arrival, and time. After acceptance, pre-ride terms are locked while Driver is en route. During an in-progress ride, changes require mutual agreement and a new route version.
- [P0] Messages support standard emoji reactions and an expanded picker for custom options. Messages has a top-level plus action for opening an offer side thread using the same agreement interaction.
- [P1] Preserve bottom navigation. Every page has one pinned Seatbelt banner (logo, SEATBELT, bell and settings gear at the same elevation) and one back-arrow rule: on wide screens 1.5rem from the brand, on phones under the banner; no back arrow on Landing and the five tab pages. About sits in Settings › Seatbelt in the app and in the website header and footer.

### Sub-journey: Personal Driver standing agreements

- [P1] After completing a prior ride together, Rider and Driver may mutually establish a standing agreement for repeated trips.
- [P1] A-to-B and B-to-A are separate saved agreements and may have different prices.
- [P1] Agreement changes create a version history. A changed price or term becomes active only when both parties accept the new version; retain prior versions and ride records.
- [P1] A Rider may assign a route to multiple Personal Drivers and select among responses. When one accepts the request, notify the others that another Driver was selected for that request.
- [P1] A Personal Driver request may alert a Driver who is OFFLINE, AWAY, BUSY, or on another ride. It is a request, not automatic dispatch. Every ride still requires Driver acceptance.
- [P1] Saved terms apply only to matching departure and arrival locations. A different route needs a separate agreement or ordinary negotiation.
- [Open] Define agreement expiration, pickup tolerance, scheduled requests, alert order, and priority notification. Suggested other-driver alert: “The Rider has accepted another Driver for this request. You can keep this Rider as a Personal Driver for future requests.” Suggested priority opt-in: “Would you like earlier notifications for this Rider’s future requests?”

## User Journey 3: Rider and Driver carry out an accepted ride

### Sub-journey: Ride states and event record

- [P0] Distinguish negotiation, accepted/agreed, Driver en route, arrived/waiting, in progress, completed, and cancelled. Record the request initiator separately.
- [P0] `ride_request` values include `agreed`, `rider_cancelled`, `driver_cancelled`, `failed_location`, and `payment_failure`. The cancellation values identify who requested cancellation.
- [P0] Rider No-Show is a cancellation reason/status after the applicable wait/geofence rule; retain the actual initiator in `ride_request`.
- [P0] `ride_completion = TRUE` means marked fulfilled, not successful or undisputed. A user may report premature completion or a material mismatch in distance/destination.
- [P0] Record server timestamps and relevant location/route events for acceptance, en-route start, arrival, wait start, ride start, route versions, completion, cancellation, payment, and recovery. Records support review but are not automatically conclusive.
- [P0] Both users see the pickup wait counter. This shows the 10-minute Driver-cancellation eligibility and gives the Rider elapsed-time context to approach, communicate, cancel, or report delay.
- [P0] Pickup geofence is 580 feet (176.784 meters), inclusive; display both units or a locale-appropriate equivalent.
- [P0] Driver arrival ends the en-route cancellation schedule and starts pickup rules.

### Sub-journey: Accommodations and assistance

- [P0] Use profile status `no_accommodation_required` or `accommodation_active`, with user-selected operational qualifiers. Do not show a diagnosis or medical history when a trip instruction is sufficient.
- [P0] Accommodation instructions apply to Riders and Drivers and disclose only trip-relevant information.
- [P0] Driver must review visible instructions before accepting. A refusal based on an already-disclosed accommodation before `ride_completion = in-progress` carries no Rider cancellation fee; claims remain reviewable.
- [P0] Ordinary Drivers may voluntarily provide agreed non-medical help that requires no lifting, clinical judgment, or physical care: verbal directions, opening a door, helping locate an entrance, carrying light personal items if safe/agreed, adjusting safe vehicle comfort settings, or calling emergency services.
- [P0] Drivers may offer standard baggage help as a courtesy. Riders can assist with heavy or awkward items when safe. Offer **Help loading and unloading bags** as a trip instruction so the Driver can review the items and confirm safe assistance before accepting. Apply the disclosed-accommodation cancellation rule if the Driver declines after accepting and before ride start. See the [Driver baggage handling guide](guidance/Driver-baggage-handling.md).
- [P0] Drivers are not required or represented as qualified for medical care, transfers/lifting, restraint, medication, or hands-on care. Ask permission before physical contact and decline unsafe/unreasonable assistance.
- [P0] A serious new in-ride assistance need is treated as a possible emergency: stop safely and contact emergency services when appropriate. A non-emergency comfort or route request may be discussed and mutually accepted; route changes use the version/pro-rata rule below.
- [P0] Without an exact-destination accommodation instruction, completion within 50 feet may count as reaching the destination, subject to dispute. With an active instruction requiring the exact destination, Driver must reach it; completion within 50 feet may be reported for review.

### Sub-journey: Route changes and completion

- [P0] Before a ride is in progress, accepted route and price are locked; Rider cannot unilaterally change them after Driver acceptance.
- [P0] During an in-progress ride, a route change requires both parties’ agreement. Preserve old terms and create `route_version = [n]` only after mutual acceptance.
- [P0] On an accepted in-progress route change, settle the pro-rata completed portion of the old route, refund the unused portion as applicable, and apply the new version to the remaining route.
- [P0] If Rider asks for an earlier drop-off and Driver agrees, the ride may be complete at the full agreed price unless a separate mutually accepted adjustment or dispute applies.
- [P0] If Driver unilaterally ends service early without a safety justification, use `ride_completion = FALSE`, pay Driver nothing, and refund Rider the entire fare. Safety/duress claims or an attempted unagreed destination change may be reviewed separately; allegations do not automatically determine fault.
- [P0] Arrival prompts confirmation after the Rider exits. Missing confirmation stays pending and triggers a reminder. Verify the actual drop-off on dispute. A justified safety stop uses verified-distance pro-rating without a cancellation fee. See the [Auditor guide](roles/REFUND-AUDITOR.md#disputed-or-forgotten-ride-completion).

## User Journey 4: Either party cancels or reports an issue

### Sub-journey: Approved cancellation rules

All cancellation fees, when applicable, are charged to the Rider. Drivers never pay cancellation fees. A Driver cancellation payment, if any, comes from that Rider fee; it is not an additional charge. A Driver’s separate legal dispute is not a ride cancellation fee.

#### A. Rider cancels while Driver is en route

- [P0] From Driver acceptance through five minutes (300 seconds), Rider cancellation has a full refund/no-fee outcome.
- [P0] After five minutes, Rider fee is 10% of the single accepted ride price plus 1 percentage point for each additional full minute.
- [P0] At minute 25, fee is 30%: 10% + (1% × 20). Beyond 25 minutes, it stays capped at 30%.
- [P0] Driver arrival ends this schedule; pickup arrival/wait rules take over.
- [P0] Before confirming cancellation, show the fee/refund calculated from the cancellation-confirmation event and require confirmation. Preserve the confirmed amount and timestamp.
- [P0] Rider may report excessive Driver delay or suspected refusal to proceed. Normal fee applies at cancellation; report does not automatically waive it. Timestamp, location, messages, and other evidence may support later human refund review. Exact criteria belong in the refund policy.

#### B. Driver cancels before arrival

- [P0] After agreement acceptance, if Driver cancels before arriving at pickup, Rider owes no fee and Driver receives no cancellation payment, regardless of elapsed en-route time.
- [P0] Record Driver as initiator. Do not label the event Rider No-Show or use Driver cancellation to prevent a Rider excessive-delay report.

#### C. Pickup arrival and geofence outcomes

- [P0] Supported arrival begins a visible 10-minute pickup wait. Driver becomes eligible to cancel at 10 minutes only if Rider is outside the 580-foot pickup boundary.
- [P0] Ten minutes creates eligibility, not automatic cancellation. If Driver does not cancel, Rider may continue trying to reach them; retain relevant events and elapsed time.
- [P0] If Rider cancels after arrival within the geofence, Rider pays a 10% fee to Driver.
- [P0] If Rider cancels after arrival outside the geofence, Rider pays a 25% fee to Driver.
- [P0] If Driver cancels while Rider is within the geofence, at any elapsed wait time, Driver receives no cancellation payment.
- [P0] If Driver cancels outside the geofence before 10 minutes, Rider owes no fee and Driver receives no payment.
- [P0] If Driver cancels outside the geofence after 10 minutes, Rider pays 10% and the same 10% is paid to Driver; there is no additional Driver payment.
- [P0] For Rider cancellation after arrival, calculate location at the confirmation tap, show the applicable 10%/25% fee, and require confirmation before cancellation.
- [P0] Driver may report an exceptionally long in-bound Rider delay with no apparent attempt to reach the vehicle. Timestamps support review and possible Rider warning; report does not create payment. Driver still receives no payment for cancellation inside the geofence.
- [P0] Rider excessive-Driver-delay and Driver excessive-Rider-delay reports are separate cases. Refund, warning, and appeal criteria belong in the refund/dispute policy and are not inferred from the fee table.

#### D. Cancellation during the ride

- [P0] If Rider ends the ride during drive time, Rider pays only the pro-rata completed portion of the agreed fare; no additional cancellation fee applies.
- [P0] If Driver ends early without accepted safety justification, Driver receives no payment and Rider receives a full refund; mark `ride_completion = FALSE` and allow evidence review.
- [P0] Safety/duress or Rider’s attempt to change destination without agreement may be reviewed separately and is not automatically proven.

#### E. Scheduled rides

- [P1] If an accepted scheduled ride is dismissed before Driver begins travel toward pickup, no cancellation payment is owed. No claim/defense arises solely from choosing not to proceed before travel begins. Payment is not taken before its agreed trigger.
- [Open] Define when a scheduled ride enters the en-route timer and how late schedule changes appear before Driver begins travel.

### Sub-journey: No-show, system failure, and recovery

- [P0] Rider No-Show may be assigned only under the applicable pickup wait/geofence rule. It is a cancellation reason/status; retain the actual request initiator.
- [P0] If required location/API confirmation is interrupted, wait 30 seconds per request and make up to three requests/attempts. After them, initiate recovery and enter a recoverable system-failure state.
- [P0] Recovery is automatic first for safe reconnection/retry. If user action is needed, prompt with the next step. Preserve events and do not assign fault solely due to system failure.
- [P0] If the parties may have completed a ride but the system did not record it, distinguish confirmed completion from unresolved system status. Give both parties a review path; do not infer refusal or deny payment solely because the completion flag is missing.
- [P0] If a location failure prevents matching a Driver, record `failed_location`; no cancellation fee applies. If a Driver had accepted, immediately notify them through available channels so they do not continue to pickup. Give Rider retry/support actions and show notification delivery status where possible.
- [P0] Record `payment_failure` when payment reconciliation fails completely and the request is cancelled for that reason.

## User Journey 5: Users pay, receive payment, or dispute a decision

### Sub-journey: Payment method and timing

- [P0] Rider may save a payment method. Saving/verifying is not a charge, capture, or guarantee of later payment.
- [P0] Confirmation requires payment-method setup without a fare charge or authorization hold. Successfully collect the fare at ride start before moving to in progress. Apply the payment recovery rules if collection fails.
- [P0] Before ride becomes in progress, attempt the final agreed payment. If payment cannot be fulfilled, do not begin the ride until resolved.
- [P0] Allow three additional reconciliation attempts after the initial failure (four attempts total), combining retries or payment-method changes.
- [P0] After attempts are exhausted, notify Driver and ask whether to allow one extra Rider attempt, YES/NO. Do not make an extra attempt without Driver approval.
- [P0] If payment remains unresolved, cancel as `payment_failure`; Rider owes a 10% cancellation fee. Start the 168-hour/seven-day recovery window at official cancellation for payment failure.
- [P0] If Rider later pays during recovery and Company already advanced Driver’s 10% compensation, recovered funds reimburse Company; do not pay Driver twice.
- [P0] If fee remains unrecovered after 168 hours, Seatbelt records a company-funded payment of 10% of the agreed fare in Driver Earnings. Rider may receive account points or suspension/termination under a reviewed enforcement policy with notice. Do not use an IP-only block; use account and verified identity controls subject to privacy/legal review.
- [P0] Send Driver a neutral notice that reconciliation failed, Rider has a recovery window, and the inconvenience is acknowledged without blame or threat.
- [P0] Distinguish requested, pending, processing, succeeded, failed, provider-confirmed, refunded, and credited outcomes as appropriate. UI success alone is not proof of settlement.
- [P1] Use Ride Credit for eligible Rider compensation, Driver Earnings for earned payouts, and Wallet Balance for future user funds with separately defined funding, spending, and withdrawal rules. Provider/accounting/legal design is required before activation.
- [Open] Card-funded Wallet Balance top-up and Stripe-supported custody/ledger approach require a future Stripe walkthrough and eligibility review. Do not describe unavailable wallet features as active.

### Sub-journey: Refund requests, disputes, and account actions

- [Approved planning direction] Provide Ride Credit at account creation for Riders and Drivers. See the [refund policy](REFUND-CREDIT-POLICY.md) for eligibility and reconciliation and the [shared review timeline](REFUND-FUNDING-AND-DRIVER-EARNINGS.md#shared-rider-and-driver-review-timeline) for filing windows, proof of delivery, appeals, and recovery.

- [P0] Rider and Driver can report an issue with trip, timestamp, location, message, or other relevant evidence. A report does not automatically determine fault, refund, warning, suspension, or payment.
- [P0] A Rider excessive-Driver-delay report may support a later refund even when the fee applied at cancellation; the review criteria are to be defined in the refund policy.
- [P0] A Driver excessive-Rider-delay report may support review and a possible warning when records show unusually long in-bound waiting with no apparent attempt to reach the vehicle. It does not override the no-payment rule inside the geofence.
- [P0] Review system-failure cases without automatically faulting either party. Do not infer that a ride did not occur solely from a missing completion flag.
- [P0] Keep refund, Ride Credit, and provider-payment outcomes distinct; do not promise processing time controlled by an external provider.
- [P0] Preserve lawful payment-dispute and chargeback rights. No telemetry clause or acknowledgement may purport to waive them.
- [Approved planning direction] An Auditor makes the final refund-review decision, except where an existing approved refund-credit rule expressly authorizes an Agent outcome. Agent involvement does not itself grant decision or payment authority.
- [Approved planning direction] Agents are not assigned one-per-ticket-category. A coordinator routes only the analysis tasks needed for the case. Agent findings are handed to the Auditor with the applicable policy version, evidence references, verified facts, inference, unknowns, conflicts, and requested decision; preserve prior versions and do not silently replace earlier findings.
- [Approved planning direction] Keep ticket status, Agent run/workflow status, and payment/refund transaction status as separate state records and explain them separately to users.
- [P0] Launch with human decisions. Future Agent issuance is bounded by the approved refund policy and requires separate activation.
- [Open] Define internal ticket assignment and queues. Use the approved ticket statuses, notices, and appeal rules.

## User Journey 6: User understands policies and controls

### Sub-journey: My Tickets and searchable resources

- [Approved planning direction] Use **Settings → Support → Tickets** with **Inbox**, **Outbox**, and **Status** tabs. Every entry point (Support, Ride History order actions, Privacy) opens one **New request** form with Request type, Issue and Reason dropdowns, a required Subject and Details with character counts, and a standard message for order issues that the member accepts or edits. Reuse the approved reason lists across entry points. See [Support tickets and ride request reasons](SUPPORT-TICKET-REASONS.md).

- [Approved planning direction] Request types include **Order issue** (Refund, Complaint, Cancel, Lost item), **General Question**, **Request / Feature Suggestion**, **Feedback**, **App or technical problem**, **Payout issue**, **Account, eligibility or refund appeal**, and **Privacy or data request**. A ticket may link to a ride or payment record where relevant; ticket state remains separate from ride state and payment/refund processing state.
- [Approved planning direction] Provide a searchable resource area for current user-facing policies, rules, instructions, FAQs, and selected authoritative external resources (such as official government or service-provider pages). Keep source, applicable version/date, and external URL visible so users can identify what guidance they are reading.
- [Approved planning direction] Explain the public-facing support workflow and ticket statuses in plain language without exposing proprietary agent prompts, internal staff notes, private case evidence, security controls, fraud signals, or internal decision thresholds.
- [Approved planning direction] Role and employee-workflow documents use Markdown. Each role document begins with its basis, rules, and instructions, and ends with the job description, experience, and education requirements. Internal role documents and work instructions are access-restricted; they are not automatically included in the public resource search.
- [Open] Define user-visible ticket statuses, whether users can add evidence/reply after submission, how appeals are filed, resource ownership/versioning, search scope, and which approved documents or external sites are indexed.

### Sub-journey: Privacy and notices

- [P0] Explain that live location supports matching and coordination; Driver availability location is shown only while ONLINE, and an active passenger’s exact route is private.
- [P0] Explain that timestamps, location, communications, and payment records may support operations, safety, support, and disputes, subject to approved access and retention rules.
- [P0] Show fees and possible refund consequences before confirming an action that can trigger them.
- [P0] Symbol controls provide hover and keyboard-focus labels.
- [P0] Do not expose diagnosis/sensitive accommodation details when an operational instruction is sufficient.
- [P0] Notifications use per-channel switches (In-app, Push, Email, Text) that save on tap and cover both Rider and Driver messages; channels without an approved provider show as not set up. Newsletter, product updates and promotions sit on a separate opt-in page; account, security and ride-safety notices are always sent.
- [P0] Voice and audio controls are switches under Settings › Accessibility, never on-screen buttons, except for Drivers during an in-progress ride, who keep voice controls and cannot type.

## Whole-site mockup requirements

- [P0] Offer Rider **Proximity** and **Precise GPS** independently from device or browser permission. Expanding the proximity area changes the location received by the Driver and used in shared routes and estimates. Only the Driver on the confirmed ride can see Rider location, subject to the Rider's settings. Treat the agreed pickup address separately. Add **Understanding your location settings** to the help guide plan.
- [P0] Compare measured feet or meters against the inclusive pickup boundary. Truncate miles or kilometers downward for display. If Driver arrival is verified and the Rider's position is uncertain, apply the lower fee for the actual cancellation initiator. See the [Auditor guide](roles/REFUND-AUDITOR.md#pickup-boundary-and-uncertain-location).
- [P0] Retain private account controls, freeze and deletion requests, separate identity and Driver eligibility, renewal guidance, and AAL2-protected Admin review with an audit trail from the [original PRD](PRD.md).
- [P0] Include keyboard access and loading, missing ID, no results, access denied, could not load, and temporarily unavailable states. Preserve valid inputs and provide safe recovery.
- [P0] Every list option and entry is one whole tappable row with no inner Open buttons. Choices inside a form use dropdowns (for example, the New request form).
- [P0] Sign-in lives on Landing under **Get started | How it works**; Sign up and Forgot password are tabs of one account page, with a forgotten-email contingency. About is a hub (Mission, founder and vision; How it works; Who it's for; Metrics). **Help and legal** gathers the guides, official resources, Contact, Terms and Privacy. In the app, Contact sits under Settings › Help and Careers, Partners and Affiliates under Settings › Seatbelt.
- [P0] The ride fare split depends on the Driver's plan: Bronze 90% Driver / 10% Seatbelt, Silver 92.5% / 7.5%, Gold 95% / 5%. Rates apply to settled fares, lock at ride confirmation, and take 0% commission on Driver cancellation compensation. Plans display lowest to highest in three columns.

| Screen group | Mockup coverage |
| --- | --- |
| Landing, account and Settings | Landing sign-in, Sign up and Forgot password, About hub, Help and legal, profile with Rider/Driver switch, membership crest, Driver limited setup, privacy, notifications and Accessibility |
| Feed and Nearby | Both role views, Driver map and list, Rider proximity, selected route and ETA, manual pickup |
| Post and Messages | Address and time selection, direct and ride threads, reactions, offers, counters and Rider confirmation |
| Ride and history | Scheduled and Personal Driver requests, pickup timer, start, route change, cancellation, drop-off confirmation, Ride Order and reviews |
| Payments | Payment setup, collection at start, failure recovery, Ride Credit, Driver Earnings and subscriptions |
| Support and Resources | Inbox, Outbox, Status, clickable ticket number, thread, date and ID filters, instant search, order actions and searchable guides |
| Admin | Protected access, eligibility, support, analytics, security and version history |

### Map readiness

Mapbox returned HTTP 200 for sample NYC and Long Island static maps and a sample route between them. Use fictional Driver and Rider positions in the mockup. Verify live markers, stop-sharing behavior, permission recovery, route and ETA rendering, and manual pickup in the build. The [current Nearby implementation](../src/app/nearby/page.tsx) shows an opt-in static map that each search refreshes, with Driver markers drawn on the device; precise Driver positions require migration `20261207120000_nearby_precise_driver_location.sql`.

Proposed styling: dark blue distance labels, dashed blue estimated route, solid deep teal confirmed ride route. Use labels and line styles alongside color. Confirm the scheduled pickup trigger and cutoff for live Rider sharing. A future Gold booking must keep the current ride private from the next Driver.

### Policy sources

- [Refund policy](REFUND-CREDIT-POLICY.md): Ride Credit at sign-up, failed refunds, human review, and one case per order.
- [Driver earnings and shared timeline](REFUND-FUNDING-AND-DRIVER-EARNINGS.md): filing windows, proof of delivery, appeals, and recovery.
- [Support ticket design](SUPPORT-TICKET-REASONS.md): tabs, thread, search, shared reasons and notices.
- [Decision log](DECISIONS-AND-FOLLOW-UP.md): approved pickup boundary, completion, safety stop, and late charge rules.

# 4. APPENDIX

## 4a. Approved planning decisions captured

- Price is negotiated between Rider and Driver, not derived from mileage, market rate, or a fixed platform rate.
- There is one accepted price before the ride is in progress. Accepted terms are locked while Driver is en route.
- `ride_completion = TRUE` means fulfilled, not successful or undisputed.
- Every cancellation fee is charged to Rider; Drivers never pay cancellation fees.
- En-route Rider schedule starts at acceptance: five minutes no fee, then 10% plus 1 point per additional minute, reaching/capped at 30% at 25 minutes; arrival ends it.
- Pickup wait is 10 minutes and geofence 580 feet inclusive; outcomes depend on initiator, Rider location, and elapsed time as specified above.
- System recovery uses 30 seconds, three requests/attempts, and then recovery/system-failure state.
- Accommodation status is operational and user-selected, not diagnostic.
- Keep Ride Credit, Wallet Balance, and Driver Earnings distinct. Wallet and payout mechanics remain subject to provider and accounting design.
- Product UI decisions approved 2026-12-07 (whole-row lists, the Seatbelt banner and back-arrow rule, sign-in on Landing, Rider-first sign-up, Profile-only session switch, Nearby precision, the support request form, and the fare split by plan) are recorded in the [decision log](DECISIONS-AND-FOLLOW-UP.md) and reflected in the journeys above.

## 4b. Conflicts reserved for later document-by-document review

This list identifies existing conflicts; it does not weaken the approved rules in this baseline.

1. **Terms:** Local `docs/Terms-of-Service.md` describes an older Wager Price/range flow, accepted terms lock, payment reservation, and support-led cancellation/refund review. Reconcile with negotiated acceptance, saved method/no pre-ride charge, payment reconciliation before ride start, and cancellation rules.
2. **Cancellation/refund:** Terms describe queue, wait, grace, drive, and intermittent-stop periods without the approved numeric schedule. The local `docs/REFUND-CREDIT-POLICY.md` governs credits/refunds but not the fee schedule, delay-report criteria, payment-failure recovery/Company credit, or pro-rata rules. Preserve its one-credit-per-ride controls while reconciling.
3. **Privacy:** `docs/Privacy-Policy.md` discusses GPS/timestamps but needs reconciliation with ONLINE-only availability, active-trip privacy, accommodation minimization, and event-data access/retention.
4. **User acknowledgments:** `docs/source-policy/md/Seatbelt_User_Acknowledgment_Agreements.md` contains absolute telemetry-precedence and chargeback/legal-action waivers and restrictive refund wording. These conflict with Terms preserving lawful payment dispute rights; do not carry forward without legal review.
5. **Published legal copies:** `public/legal/Privacy-Policy.md` and `public/legal/Terms-of-Service.md` differ from the corresponding `docs/` source files. Establish publishing/source relationship before synchronization.
6. **Original PRD:** Keep `docs/PRD.md` unchanged. The original and v1 remain historical references.

## 4c. Dependencies and review notes

- Address lookup, maps, live location, messaging, notifications, and ride-state updates depend on reliable APIs and explicit failure recovery.
- Payment setup, later charges, Ride Credit, Wallet Balance, Driver disbursement, fee recovery, refunds, and Company compensation need provider feasibility, accounting, and legal review. This PRD records intended behavior, not current Stripe capability or activation.
- GPS, accommodation, identity enforcement, retention, suspension, payments, refunds, liability, and cancellation terms require privacy/legal review before policy publication.
- Inspect current implementation before assigning build work or describing a requirement as live.

## 4d. Open questions for later planning

1. Personal Driver agreement expiry, pickup tolerance, scheduled requests, and priority alerts.
2. Gold membership: Gold Drivers may view multiple ride opportunities during an active ride; whether they may also negotiate or accept future work then remains undecided.
3. Verify Stripe reconciliation, audit retention, and release requirements.
4. Scheduled-ride transition into en-route state and any edit cutoff before Driver travel.
5. Wallet Balance funding and withdrawal, Ride Credit redemption, ledger design, and provider eligibility.
6. How to verify physical ride completion when API/system confirmation fails and how both parties are notified.
7. Final legal/privacy treatment for location, event records, accommodations, payment recovery, suspension, and compensation disclosures.
8. Verify live map updates, route rendering, and manual pickup in the build.

## 4e. Sources reviewed

- Local original PRD: `docs/PRD.md`.
- Local refund/credit policy: `docs/REFUND-CREDIT-POLICY.md`.
- Local Terms: `docs/Terms-of-Service.md`.
- Local Privacy Policy: `docs/Privacy-Policy.md`.
- Local User Acknowledgment: `docs/source-policy/md/Seatbelt_User_Acknowledgment_Agreements.md`.
- Local published legal copies: `public/legal/Terms-of-Service.md` and `public/legal/Privacy-Policy.md`.
- Product-owner decisions recorded in this planning conversation through 2026-11-29.
- External architecture reference: Project-JD-CDIT-MAO `docs/requirements/PRD-v4.md`, `README.md`, `AGENTS.md`, and `docs/architecture/actionrelay-architecture.svg`, reviewed for ticket ownership, role boundaries, versioned handoffs, and recovery patterns. This reference does not import CDIT's agent count, role permissions, prototype behaviors, or data into Seatbelt.

---

**Planning only.** This baseline does not authorize a product build, live payment configuration, publication of legal text, or modification of the original PRD or existing policy documents.
