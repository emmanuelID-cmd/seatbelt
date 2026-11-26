# Managed Ride Credits and Refunds

For allocation of an approved refund and adjustments to Driver earnings, see [Refund Funding and Driver Earnings](REFUND-FUNDING-AND-DRIVER-EARNINGS.md).

Updated: 2026-10-14.

Status: Approved product policy / Ride Credit at sign-up required for launch, implementation pending / Agent automation deferred / Attorney review required.

Provide a Ride Credit refund balance when a user creates a Seatbelt account, for both Riders and Drivers. Users receive eligible credits without taking an activation step. Ride Credit pays toward eligible rides. This balance is separate from Driver Earnings and any future Wallet Balance.

This policy defines the approved Ride Credit workflow. It does not mean a credit balance, issuance service, redemption flow, or automated refund agent is currently available. Requests continue through Seatbelt support with human review. Existing provider-confirmed refund reporting is separate from Ride Credit issuance.

## Resolution choices

- A Rider may accept an eligible Seatbelt Ride Credit or request a refund to the original payment method. A Ride Credit is recorded separately from money returned through the payment provider.
- Original-payment refunds always require human review, regardless of amount. Credits exceeding $20 for one ride also require human review and may be issued only for the full approved eligible amount in one transaction.
- During the current deferred-agent period, every credit and monetary refund requires human review. No agent is authorized to approve or issue either resolution.

### Mixed card and Ride Credit payments

Offer the Rider a refund destination before processing. By default, refund the original card first, up to its remaining refundable amount, and restore the rest from the Ride Credit used. The Rider may choose to restore Ride Credit first, up to the remaining restorable amount, with any remainder refunded to the original card. If the existing policy allows the Rider to elect Ride Credit instead of an original-payment refund, offer that choice as well.

For a $24 ride paid with $9 on a card and $15 in Ride Credit, a $12 refund defaults to $9 back to the card and $3 restored as Ride Credit. If the Rider chooses Ride Credit first, restore $12 in Ride Credit. A card refund cannot exceed the eligible amount originally paid by card after prior refunds.

Record the selected allocation in one resolution linked to the ride and check prior refunds and credits before processing. Applying a single approved refund across its original funding sources does not authorize duplicate awards or threshold splitting.

### Failed original-payment refunds

Use Ride Credit as the fallback when the payment provider confirms that an approved original-payment refund failed. Reconcile the failed refund, other compensation, and any payment dispute before posting only the approved amount still owed. Keep pending or uncertain refunds open for reconciliation. Apply the existing human review and duplicate-compensation controls.

Ride Credit has no expiration. It can be used toward eligible Seatbelt rides and cannot be withdrawn to a bank account, transferred to a payment card, or cashed out. Preserve applicable refund and payment dispute rights.

## Complaints and refund eligibility

A complaint about conduct, vehicle condition, hygiene, safety, or accommodations does not by itself qualify for a refund. Deny a refund request based solely on the complaint and route the concern for review. If the facts also establish eligibility under an existing ride, accommodation, cancellation, or billing rule, apply that rule separately. Investigate conduct before deciding whether a conduct score adjustment or suspension is warranted.

## One ride, one credit

- Each eligible ride may receive at most one completed credit transaction, linked to that ride and its original payment record.
- The credit must equal the full amount the Rider is entitled to receive under the reviewed eligibility decision. The eligible amount may differ from the total fare; it must not be reduced to an arbitrary partial award.
- Partial credit awards, split credits, and duplicate credits for the same ride are not permitted. A request above $20 must not be divided into smaller transactions to fit the future automation threshold.
- Multiple rides are assessed independently, each with its own eligibility decision and transaction record. A previously credited or refunded amount must be considered before another resolution is approved so that the same loss is not compensated twice. Switching resolution methods requires human reconciliation of the prior credit or refund.

## One refund case per Ride Order

Once Seatbelt accepts a refund request for a Ride Order, close the new-request option for that order. Apply the same order lookup to requests received through the app or by email. Direct repeat requests to the existing case and block a second refund from being processed. The Rider can track the original request and use the applicable appeal path after the decision. This rule applies while Agent automation is deferred.

An external bank dispute is a separate process and is not a second Seatbelt refund request. Reconcile any overlapping compensation under the applicable payment dispute rules.

The Refund Auditor owns reopened reconciliation when a late provider update, refund reversal, or bank dispute changes the recorded payment outcome. Reopen the existing case and reconcile what the Rider actually received against the approved amount. A temporary bank credit does not count as final payment. Hold any overlapping refund or Ride Credit until the outcome is verified, and settle only the approved amount still owed.

Use the [shared Rider and Driver review timeline](REFUND-FUNDING-AND-DRIVER-EARNINGS.md#shared-rider-and-driver-review-timeline) and post [ticket status updates](SUPPORT-TICKET-REASONS.md#ticket-status-updates-and-notices) for reopening, confirmation, closure, and other user-visible changes.

## Unrecognized charge

Accept **I don't recognize this charge** through Support even when the user has no Ride Order number. Ask for the amount, date, and available payment reference. The Auditor matches the payment and checks for unauthorized use of a Rider or Driver account, a billing error, or a legitimate charge. If a matching order already has a refund case, attach the report to it. If Seatbelt cannot match the charge, explain what could be verified and direct the user to their card issuer if they suspect unauthorized use.

## Verification and transaction safeguards

Before issuance, the managed workflow must verify the Rider's authority over the request, the ride ID, original payment, eligibility, approved amount and currency, chosen resolution, and previous credit/refund history. Client-supplied amounts or a checkout redirect are not proof of entitlement or completion.

The issuance operation must enforce the one-credit-per-ride rule atomically and use an idempotent transaction reference. Concurrent requests, retries, and duplicate submissions must return or reconcile the existing transaction rather than issue another credit. A processing or uncertain transaction must be reconciled before another attempt can complete.

Each completed Ride Credit requires a unique transaction record linked to the ride, Rider and original payment, with the approved amount/currency, decision and authorizing reviewer, timestamps, and processing outcome. Refund completion must reflect provider confirmation. Ride Credit completion must reflect a committed ledger entry; an approval or UI success message alone is insufficient.

## Planned request statuses

These are workflow requirements, not implemented application statuses:

- Submitted: request recorded; no entitlement or transaction is implied.
- Under review: eligibility, amount, resolution choice and previous transactions are being checked.
- Approved: a reviewer has authorized the full eligible amount and resolution; funds or credits have not necessarily been issued.
- Processing: issuance or provider confirmation is outstanding; duplicate completion is blocked.
- Credited / Refunded: the credit ledger has committed, or the provider has confirmed the original-payment refund, respectively. Keep the two outcomes distinct.
- Declined: provide a general reason and the available appeal path.
- Failed / Reconciliation required: explain that completion is unconfirmed and reconcile the existing transaction before retrying.

The Rider should be able to see the chosen resolution, approved amount, current status, and final transaction reference without seeing private reviewer notes or fraud signals. Existing support-request statuses do not establish that compensation was issued.

## Deferred automation threshold

If agent automation is separately approved and activated, it may issue only an eligible, approved Ride Credit whose full amount is no more than $20 for one ride. It must use the same verified issuance workflow; it may not bypass human review requirements or access controls.

| Ride | Full eligible amount | Current workflow | Future automation boundary |
| --- | --- | --- | --- |
| R-1001 | $4 | Human-reviewed credit | Within threshold |
| R-1002 | $8 | Human-reviewed credit | Within threshold |
| R-1003 | $12 | Human-reviewed credit | Within threshold |
| Boundary example | $20 | Human-reviewed credit | Within threshold |
| R-1004 | $25 | Human review; one full credit or reviewed original-payment refund | Human review required |

These are illustrative amounts, not real transactions. Original-payment refunds require human review in every row.

## Cumulative activity and open activation decisions

At launch, refer activity across different Ride Orders to the Refund Auditor when there is a specific inconsistency, such as conflicting evidence across cases. Evaluate each order on its own merits. The frequency or total value of requests alone does not justify denial or an account penalty. Keep repeat submissions for the same Ride Order in the existing case. Defer numeric thresholds.

Before activation, define eligibility and eligible-amount rules, authorized reviewer permissions, Ride Credit funding and accounting, redemption and balance rules, provider refund handling, dispute and chargeback reconciliation, and retention and access for audit records. Do not treat an absent setting as permission to issue compensation.

Attorney/payment review must confirm the final disclosures and treatment of mandatory refunds, credits, disputes and retention. This policy does not remove non-waivable refund, payment-dispute or chargeback rights. The implementation and acceptance tests remain pending; no credit transaction, payment refund, live migration or provider activation is authorized by this documentation update.
