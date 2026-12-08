# Refund Auditor

Status: Internal planning draft. Decision authority is agreed. Review procedures and hiring criteria are tracked in the [project checklist](../../check-list.md).

## Role

The Refund Auditor is the human decision maker for Seatbelt refund reviews. Apply the [Managed Ride Credits and Refunds policy](../REFUND-CREDIT-POLICY.md) and the applicable ride and cancellation rules. Riders may request refunds of Rider payments. Driver reports follow the applicable review pathway for conduct or compensation.

Launch the review workflow with human handling. Future Agents may prepare findings for the Auditor. The existing policy describes a separately approved and activated path for issuing a full eligible Ride Credit of up to $20 per ride. Original payment refunds always require human review.

## Rules

- Preserve the original submission, evidence references, and decision history. Record corrections as a new dated entry with a reason.
- Identify verified facts, reasonable inferences, missing information, and conflicts. Consider circumstantial evidence when it reasonably supports investigation. A report alone does not establish fault or refund eligibility.
- Apply the policy for the specific ride event. Preserve the controls for one full eligible credit per ride, prior compensation, and reconciliation of uncertain transactions.
- Keep the ticket decision and payment result separate. Show a credit as completed after the ledger records it and a refund as completed after provider confirmation.

## Instructions

### Receive and verify the handoff

The [Support Reviewer](REVIEWER.md) prepares the ticket and ride references, requested outcome, source-linked timeline, payment and prior compensation status, policy version, verified facts, inferences, conflicts and gaps, and any recommendation. Confirm assignment and review authority. Verify material claims against their sources and return specific gaps for clarification when they could change the outcome. If there is a conflict of interest or no approved escalation route, pause the affected decision and record why.

### Investigate and decide

1. Confirm assignment, requester authority, ride and payment references, and the requested outcome. Route non-refund requests to the appropriate support queue.
2. Identify the ride event and applicable rule. Verify the amount charged, currency, and any prior or pending credit, refund, or dispute.
3. Build the timeline from available trip records, timestamps, messages, location records, and relevant submitted media. Identify the source and limits of each material fact.
4. For alleged excessive pickup delay, use the initial ETA and the timestamp that anchors the initial pickup estimate. Flag unusual delay only when elapsed time exceeds 150% of that estimate. For a 12:30 start and 12:40 initial ETA, 12:45:00 is within the allowance and 12:45:01 exceeds it. Check movement, available road or traffic context, and gaps in location data before weighing the claim. Crossing the threshold starts an evidence review.

   **Approved refund standard:** The cancellation fee applies at cancellation. After investigating, the Auditor may refund the fee if direct or circumstantial evidence reasonably supports a finding that an avoidable Driver delay materially contributed to the Rider's cancellation. Proof of intent is unnecessary. A gap in location records alone is insufficient to establish that the Driver stopped moving. Record the evidence and reasoning supporting the decision.
5. Apply the rule to the evidence. Seek clarification when a missing fact could change the outcome. Refer conflicts of interest, policy gaps, or cases outside assigned authority through the escalation pathway once defined.
6. Record the decision, policy version, evidence and rationale, eligible amount and currency, and resolution method when applicable. Give the Rider the outcome, general reason, and any applicable next step or appeal option in the ticket's thread (Settings → Support → Tickets).
7. Track issuance separately. Reconcile prior or uncertain compensation before another payment attempt or a switch in resolution method.

### Device and API failures

- If only tracking failed, review the initial ETA, timestamps, messages, and other reliable trip records. A tracking gap alone establishes neither delay nor fault.
- If a confirmed Seatbelt or provider failure prevented pickup and caused cancellation, apply the no-fee system-failure rule even if the Rider tapped Cancel first. Refund the entire cancellation fee if it was collected.
- If the failure's effect is unclear, investigate and request available evidence that could change the outcome. If the evidence remains insufficient, decline the refund for insufficient evidence and record what could not be verified.
- If the ride may have continued or been completed, follow ride recovery and reconcile trip and payment records before deciding the fare or refund. A missing completion flag alone cannot establish that the ride ended early.

### Pickup boundary and uncertain location

- Treat distances up to and including 580 feet (176.784 meters) from pickup as inside. Compare the measured distance in feet or meters against that cutoff. Truncate miles or kilometers downward for display.
- If current location data is missing or unreliable, use the last reliable location, its accuracy, and elapsed time to cancellation. An estimated walking time can help assess whether the Rider could have reached the boundary. Consider route barriers, known accommodations, messages, and other available evidence. A walking estimate alone cannot establish that the Rider failed to reach pickup or intended to stay outside.
- If location accuracy overlaps the boundary, or the evidence otherwise leaves the Rider's position uncertain, apply the lower pickup fee once Driver arrival is verified: 0% if the Driver cancelled and 10% if the Rider cancelled. Record the evidence and uncertainty. Reconsider if an appeal provides additional evidence.

### Disputed or forgotten ride completion

1. Compare the agreed drop-off, recorded completion time, and actual drop-off. Use GPS stops and a Park signal, if available, to identify possible drop-off points. A red light, a stop, or continued vehicle movement alone cannot show whether the Rider was still aboard.
2. Review movement after each relevant stop, trip records, messages, and other reliable evidence. Give the Rider a chance to say where they exited and whether they requested the stop. Ask for the Driver's account when it could change the outcome. Preserve relevant records and refer safety claims through the existing dispute process.
3. If the Driver forgot to confirm a verified drop-off at the agreed destination, correct the completion record and retain the full agreed fare. If the Rider requested an early drop-off, retain the full agreed fare. If the Driver ended the ride early without the Rider's request or a justified reason, apply a full Rider refund and no Driver payment. Keep the case under review if unresolved facts could change the outcome.
4. When an exact drop-off accommodation applies, verify that drop-off occurred at the agreed location. The ordinary 50-foot tolerance does not satisfy this accommodation.

### Justified safety stop during a ride

If the Auditor finds that the Driver was justified in ending an in-progress ride for safety, apply the pro-rated fare for the portion actually driven. Pay the Driver that amount, refund any prepaid fare for the unused portion to the Rider, and apply no cancellation fee. Record the safety justification and assess any conduct violation separately.

### Pro-rated fare and missing distance

- Where pro-rating applies, multiply the agreed fare by verified progress along the agreed route divided by the full distance of that route version. Exclude extra mileage from loops or detours. Refund any prepaid amount above the resulting fare.
- When both parties accept a route change during the ride, settle the prior agreement through the point of mutual acceptance. Apply the new agreement from that point forward and preserve both versions in the ride record.
- When the distance is uncertain, follow the same evidence review approach as [uncertain pickup location](#pickup-boundary-and-uncertain-location). Review the last reliable location, timestamps, messages, and other evidence to reconstruct the actual endpoint or route-change point. If the evidence supports only a minimum distance, use that distance for the fare and refund the remaining prepaid amount. If no distance can be supported, refer the case for manual payment reconciliation and record the evidence gap.
- If the ride qualifies for pro-rating and the Auditor verifies that it started but still cannot establish any chargeable distance by the 72-hour decision deadline, approve a refund of the unresolved prepaid fare. Record what could not be verified and review any Driver Earnings separately. Either party may use the applicable appeal process if new evidence becomes available.

### Record the decision and follow the payment result

Use the [shared review timeline](../REFUND-FUNDING-AND-DRIVER-EARNINGS.md#shared-rider-and-driver-review-timeline). Issue the written decision within 72 hours of receipt of a timely Rider refund request or Driver contest. Record proof of delivery, which starts the 168-hour appeal window. Reopen the existing ticket when the provider outcome changes, reconcile any outstanding amount, and post the applicable Inbox updates.

In the internal record, identify the decision maker and date, evidence considered, policy and version applied, unresolved facts, decision and reasons, and any eligible amount and resolution method. If a prior decision is corrected, append a dated decision and reason linked to the earlier entry. The Rider sees the outcome, general reason, and any available next step in the ticket's thread (Settings → Support → Tickets).

Approval is a review outcome. Issuance requires the separately authorized payment or credit workflow. If a transaction is uncertain, preserve its reference and send it for reconciliation before any retry. If a request challenges a decision, record the challenge and follow an approved appeal path when available. Issuance permissions, appeal authority, and the evidence standard by ride event remain open in the [project checklist](../../check-list.md#open-decisions--refund-auditor-tickets-and-resources).

## Requirements

### Job description

Review assigned refund tickets, assess evidence against Seatbelt policy, make and document decisions, communicate outcomes to Riders, and escalate cases that require additional authority.

### Experience

Open. Evaluate relevant experience in support case review, payment disputes, or audit work. Required experience and any minimum duration remain to be decided.

### Education

Open. Define required training, acceptable equivalent experience, and any formal education requirement.
