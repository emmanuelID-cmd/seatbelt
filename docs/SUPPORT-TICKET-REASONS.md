# Support tickets and ride request reasons

Status: Approved design. Implemented on `feature/ui-ux-build` (2026-12-07). Interim limits: search filters the member's own tickets in the browser (up to 100) rather than through an API; Inbox notices reflect each ticket's current status because status history is not yet stored; replies after submission, Action needed, Appeal received and the "Email me routine ticket updates" preference are not built yet.

## Ticket views and entry points

- **Settings → Support → Tickets** has three tabs. **Inbox** shows replies and requests for information. **Outbox** shows the user's submissions and replies. **Status** shows one row per ticket with its current state, last update, and next action. Users start any request here through the New request form.
- **Profile → Settings → Ride History → Order #** shows **Request: Cancel · Refund · Complaint** below the ride details, with actions available according to ride status. Pass the Order number into the form. Show **View refund request** if a case already exists. A ride that has ended offers Refund or Complaint.
- Use Settings or Ride History for scheduled ride cancellation. For an active ride, the Cancel control in the Feed or ride conversation is preferred. Support and Ride History provide a path if that control is inaccessible.
- Reuse the Support page shell and align search, filters, lists, and empty states across tabs. Use the same New request form and confirmation layout at every entry point, following the consistency-page skill.

## New request form

Every entry point opens one **New request** form; request types and reasons are dropdowns, not separate pages. Choices inside a form use dropdowns; lists of pages and settings stay whole rows.

- **Request type** (required): Order issue, General question, Request / Feature suggestion, Feedback, App or technical problem, Payout issue (Drivers), Account, eligibility or refund appeal, Privacy or data request.
- **Issue** (Order issue only, required): Refund, Complaint, Cancel, Lost item.
- **Reason** (Order issue only, required): the shared list for that issue below, filtered by role for Cancel and Lost item, with Other available.
- **Order #** (Order issue only): required, except for "I don't recognize this charge." Ride History passes the order in.
- **Subject** (always required, up to 100 characters) and **Details** (always required, up to 1,800 characters). Each text field shows characters used / characters allowed at its bottom right.
- **Standard message:** once Issue and Reason are chosen, Details fills with a standard message built from the Issue, Reason and Order #. The member accepts it or edits it; after an edit, changing the Issue, Reason or Order # never overwrites the member's text.

| Issue | Standard message |
| --- | --- |
| Refund | I'm requesting a review of the charge for Order {Order #}. Reason: {Reason} Please check the fare and let me know the outcome. |
| Refund — unrecognized charge | I don't recognize a Seatbelt charge on my payment method. Reason: {Reason} Please check whether it belongs to my account and let me know the outcome. |
| Complaint | I'm reporting a problem with Order {Order #}. Reason: {Reason}. Please review what happened on this ride. |
| Cancel | I need to cancel Order {Order #}. Reason: {Reason}. I couldn't use the Cancel control on the ride. |
| Lost item | I'm asking about a lost item from Order {Order #}. Reason: {Reason}. Please help arrange its return. |

Other request types start with empty Details. Without an Order #, "Order {Order #}" reads "my ride".

### Handled cases

- **Safety reasons** (unsafe driving, crash or injury; threats, harassment or unwanted contact; safety concern) show "If you're in danger, call 911 now" before submitting.
- **One refund case per order:** an open refund request for the same Order # is linked instead of opening a duplicate.
- **Missing refund or Ride Credit** is routed to the existing case for that order when there is one.
- **After a complaint,** the confirmation offers a linked refund request with the order filled in; the conduct and refund decisions stay separate.
- **Cancel** reminds the member that the Cancel control in the ride conversation is quickest and that cancellation terms apply.
- **A failed submission** keeps everything entered; the request limit shows its own message.

## Proposed ticket thread

- Keep one summary row per ticket in Status. The ticket number is a keyboard-accessible link to the full thread. Show the current status, last update, and any action needed. Allow the row to wrap on narrow screens.
- Use one thread across Inbox, Outbox, and Status. Put the original Outbox submission first, followed by the user's messages and Seatbelt's replies in chronological order, with sender and timestamp labels. Include only updates visible to the ticket owner. Return to the originating tab and preserve its filters.
- Use the same thread for general inquiries, requests or feature suggestions, feedback, and ride-related tickets. Show the Ride Order number and ride or payment details only when relevant.
- Adapt the grouped panel layout and clearly labeled controls of **ASSET-0001 — Action plan form panel** in the style of the selected asset. Use Seatbelt's existing design tokens and include only ticket details, message history, and actions relevant to that ticket. Keep the summary compact and stack groups on narrow screens.
- When replies are available, retain the draft if sending fails and show a retry action. Provide clear loading, unavailable, and empty states. Before implementation acceptance, check keyboard navigation, readable status labels, narrow-screen layout, and returns to each originating tab.

## Proposed ticket search and filters

- Place the same search and filter controls above the ticket panel in Inbox, Outbox, and Status. Keep the vertical gap between the controls and the ticket panel at or below 1.5rem. Wrap the controls on narrow screens.
- Provide filters for ticket creation date or date range, Ticket #, and Order #. Tickets without an Order # remain available through the other filters and search.
- Provide API-backed search as the user types. Match Ticket #, Order #, and names already visible to the signed-in user on their tickets. Search all tickets the signed-in user is authorized to view and show matches without a separate submit step. Enforce ticket ownership and field visibility on the server.
- Preserve the query and filters when opening a ticket and returning to the list. Show loading, no matches, and retry states. Keep the most recent query's results if responses arrive out of order.

## Ticket status updates and notices

Post an Inbox message for every user-visible status change on every ticket, including confirmation, reopening, and closure. Keep the update in the ticket thread. Explain what changed, whether the user needs to act, and what happens next. Show only statuses that apply to the case. Keep a decision distinct from confirmation that a payment or other action completed.

| Status | Inbox message |
| --- | --- |
| Submitted | We received ticket #{Ticket #}. We'll let you know when review begins. |
| Pending review | Ticket #{Ticket #} is waiting for review. We'll let you know when it moves to the next stage. |
| In progress | We're now reviewing ticket #{Ticket #}. We'll update you when the status changes or if we need anything from you. |
| Action needed | We need more information to continue reviewing ticket #{Ticket #}. Open the ticket to see what to send and any deadline that applies. |
| Decision recorded | We've made a decision on ticket #{Ticket #}. Open the ticket to see the outcome, the reason, and any next steps available to you. |
| Processing | We're carrying out the decision on ticket #{Ticket #}. We'll confirm the result when processing is complete. |
| Confirmed | We've confirmed the outcome of ticket #{Ticket #}. Open the ticket to see what was completed. |
| Reopened | We've reopened ticket #{Ticket #} because {brief reason}. Open the ticket to see what changed and whether you need to act. |
| Closed | Ticket #{Ticket #} is closed. You can still view the full conversation and final outcome. |
| Appeal received | We received your appeal for ticket #{Ticket #}. We'll notify you when the independent review is complete. |

Offer **Email me routine ticket updates** as a preference. Send routine Inbox updates by email when enabled. Send required notices that start a deadline or require action through their applicable delivery channel regardless of this preference. Use [proof of delivery](REFUND-FUNDING-AND-DRIVER-EARNINGS.md#proof-of-delivery-and-deadline-tracking) when a notice starts a policy clock.

Deliver critical safety and account security notices through the appropriate channel regardless of routine ticket email preferences. Use email as a supplement when immediate action is needed.

## Shared reason selection

Show one shared list per action across all entry points, filtered by role and ride status. Require a reason, with **Other** available. Show scheduling reasons first for scheduled rides and pickup reasons first once pickup is underway. Display applicable cancellation terms before confirmation. A reason records what the user reports. Seatbelt applies the applicable fee, refund, conduct, and no-show rules separately.

### Cancel

| Rider reasons | Driver reasons |
| --- | --- |
| My plans changed / I no longer need the ride | I'm no longer available |
| I need a different pickup time or location | Vehicle trouble or personal emergency |
| I selected the wrong ride or scheduled time | I can't reach the pickup location |
| The Driver is delayed or hasn't arrived | The Rider isn't at pickup |
| I can't reach the Driver or pickup location | I can't reach the Rider |
| The Driver or vehicle doesn't match the ride details | I can't provide an agreed accommodation |
| An agreed accommodation can't be provided | Safety concern |
| Safety concern | App or connection problem |
| App or connection problem | Other |
| Other | |

### Refund

- I was charged twice.
- I was charged more than the agreed fare.
- I was charged for a ride I didn't take.
- I don't recognize this charge. Accept through Support without an Order number and follow the [unrecognized charge policy](REFUND-CREDIT-POLICY.md#unrecognized-charge).
- I believe the cancellation fee was incorrect.
- I cancelled because the Driver was unusually late.
- A Seatbelt or service issue prevented pickup or interrupted the ride.
- The Driver ended the ride early or marked it complete at the wrong place.
- The partial fare or agreed route-change charge looks wrong.
- An agreed accommodation affected pickup or drop-off, and I believe the charge was incorrect.
- My refund or Ride Credit is missing or incorrect. Route to the existing case when available.
- Other fare or payment issue.

Follow the [refund policy](REFUND-CREDIT-POLICY.md) and its one-case-per-order rule.

### Complaint

- Unsafe driving, crash, or injury
- Threats, harassment, or unwanted contact
- Discrimination
- Rude or unprofessional conduct
- Vehicle cleanliness, smoke, or hygiene
- Vehicle condition or equipment issue
- Driver or vehicle didn't match the ride details
- Agreed accommodation was refused or ignored
- Pressure to change the fare, destination, or payment method outside the agreement
- Other complaint

Allow a private complaint without requiring a public rating. When the same incident also affects the fare, offer a linked refund request and reuse the incident information. Keep the conduct and refund decisions separate.

### Lost item

| Rider reasons | Driver reasons |
| --- | --- |
| I left an item in the vehicle | A Rider left an item in my vehicle |
| Other | Other |

Follow Terms of Service Section 13 (Personal Property and Lost-and-Found).
