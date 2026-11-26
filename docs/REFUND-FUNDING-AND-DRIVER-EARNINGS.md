# Refund Funding and Driver Earnings

Status: Approved allocation and recovery rules. Implementation, Stripe verification, and Driver agreement review remain pending.

Use the [Managed Ride Credits and Refunds policy](REFUND-CREDIT-POLICY.md) for eligibility, human review, and duplicate-compensation controls. Use this document to determine who covers an approved refund and whether the Driver's earnings for that ride change.

## Approved allocation rules

- A refund request starts a review. Adjust Driver earnings only after an authorized decision changes the amount owed for that ride or cancellation.
- When a decision lowers the fare or cancellation payment owed, reduce only the Driver earnings for that transaction that are no longer owed. Record the adjustment against the original transaction. For a $24 ride settled at $9, the Driver keeps $9 and the Rider gets back any amount paid above $9, subject to reconciliation of previous refunds.
- Seatbelt covers its billing corrections or goodwill refunds when the Driver's earned fare is unchanged.
- For a duplicate charge or overcharge, refund the verified excess and preserve the Driver's earned fare. Verify whether a pending entry is a temporary authorization or a second completed charge before issuing a refund.

## When the Driver already cashed out

Cash-out describes where the money is. This condition applies when the Driver has withdrawn earnings from the transaction before an approved adjustment. It can follow a completed ride with a fare correction, a ride cut short with a revised fare, or a cancellation appeal that reverses a paid fee. If the approved refund leaves Driver earnings intact, cash-out has no effect on who covers the refund.

Record the Rider's approved refund separately from any recovery of Driver earnings. For Stripe Connect destination charges or separate charges and transfers, Stripe debits Seatbelt's balance for the Rider refund. Recovery may require reversing a transfer and depends on the account and available balance. For direct charges, Stripe debits the connected account. Verify Seatbelt's charge type and applicable terms before adopting a recovery procedure. See [Stripe Connect refund funding](https://docs.stripe.com/connect/charges#refunds).

## Good-Faith Judgment for verified service

Use this exception when the Auditor verifies that the Driver transported the Rider on a ride that qualifies for pro-rating, but the available evidence cannot establish the correct pro-rated fare. Honor the Rider's approved refund. Seatbelt funds any separately approved Driver compensation without an additional Rider charge.

- The Auditor may approve a supported company-funded amount up to and including $30.00. Document the basis for the amount and deduct any earnings already paid for the same service before issuing additional compensation. The threshold limits approval authority.
- Send proposed compensation above $30.00 to the Independent Appeals Reviewer. Also send cases for independent review when transport is verified but the Auditor cannot support any dollar amount, regardless of the expected amount. Apply the existing appeal review procedure and 72-hour independent decision deadline. Keep the Rider refund separate from that review.
- If both reviewers verify transport and neither can independently establish the Driver's earnings, use the remaining fare after an established partial Rider refund as the Driver earnings amount. For example, on a $30.00 ride with an established $20.00 partial refund, the Driver earnings amount is $10.00.
- If neither reviewer can establish a partial refund or a chargeable amount, honor the Rider's full refund under the existing rule. Use the original agreed fare for the Driver's Good-Faith payment up to and including $30.00. An amount above $30.00 requires a separate independent determination and does not qualify for automatic full-fare compensation.
- Subtract any Driver Earnings already paid for the same ride from the amount determined above. Issue only the unpaid difference. Total Driver compensation for the ride cannot exceed the original agreed fare.
- If the earnings decision reduces the amount the Driver expected, send the Fair Deduction Receipt Notice and follow the existing contest and appeal windows.

## Fair Deduction Receipt Notice

Send a private written **Fair Deduction Receipt Notice** whenever a decision reduces expected Driver Earnings or a deduction is applied. Show the Ride Order number or transaction reference, the expected amount, the reduction or deduction, the amount payable or paid, and the reason with the applicable rule. Explain how to accept or contest the reduction and state the applicable contest deadline.

For a new earnings reduction, the Driver has 72 hours from proof of delivery to contest it. For a deduction implementing a previously decided recovery, identify the original decision and show the amount deducted and any remaining balance. Explain the applicable contest rights and deadline. A deduction under the same determination does not restart a closed contest window for that underlying decision.

Use this notice even if the reduced earnings have never been paid. A separate payout correction notice applies when Seatbelt seeks to recover a confirmed overpayment already paid to the Driver.

## Driver contest, follow-up appeal, and reconciliation

1. Send the Driver a private written notice with the transaction reference, original payout, proposed corrected earnings, difference, applicable rule, and a summary of the evidence. State the 72-hour contest deadline and explain that if no timely contest is submitted, Seatbelt will begin recovering the confirmed difference from future earnings after the deadline.
2. **Contest — 72 hours.** The Driver may respond to the Auditor's review with a signed or electronically acknowledged statement and supporting evidence. Keep the statement, submission timestamp, and the Auditor's reasoned response in the case record.
3. **Follow-up appeal — 168 hours.** If the contest identifies a valid basis for further review and a disputed adjustment remains, allow the Driver to pursue a follow-up appeal. Assign it to an [Independent Appeals Reviewer](roles/INDEPENDENT-APPEALS-REVIEWER.md). The original Auditor supplies the case record. The Appeals Reviewer signs the final internal determination with reasons.
4. Pause recovery during an applicable response window and while a timely contest or appeal is pending. If no contest is filed within 72 hours, recover the confirmed amount from future earnings after that window closes. If a timely contest is filed, recover only the amount upheld after the review process is complete and any applicable appeal window closes. Itemize each deduction against the original transaction, show the remaining balance, and cap total recovery at the confirmed overpayment. Driver sign-off attests to their own statement. Record the Auditor's approval and the reconciliation separately.
5. Reconcile the original payout, the final amount owed, the Rider refund, any amount already recovered, and any remaining balance. Link each entry to the original transaction and decision. Record the reconciliation owner, sign-off, date, and processing outcome.

### Shared Rider and Driver review timeline

| Stage | Deadline and trigger |
| --- | --- |
| Rider contest | The refund request itself is the contest. The Rider has 72 hours starting when the Ride Order number is attached to the order and the ride has a recorded outcome, such as completed, cancelled, or under review after the ride ends. The Order number identifies the record the Rider is disputing. |
| Driver contest | The Driver has 72 hours from confirmed delivery of the Fair Deduction Receipt Notice for a new earnings reduction or the payout correction notice for an overpayment recovery decision. |
| Auditor decision | The Auditor has 72 hours from receipt of a timely contest to issue the written decision. |
| Follow-up appeal | The affected party has 168 hours from delivery of the written contest decision to file an eligible appeal. |
| Independent appeal decision | The Independent Appeals Reviewer has 72 hours from receipt of a timely eligible appeal to issue the written determination. |
| Driver recovery | Seatbelt has a separate 168-hour recovery window once a Driver overpayment is eligible for collection. An appeal denial starts this window only if a recoverable balance remains. |

### Proof of delivery and deadline tracking

Use proof of delivery as Seatbelt's standard for deadlines tied to mailed or electronic notices and decisions. Start the applicable window at the confirmed delivery timestamp. Use the mail carrier's proof of delivery or the electronic system's delivery record. Record the document reference, recipient, delivery method, delivery timestamp, and resulting deadline. Show the deadline to the affected party.

A sent status alone is insufficient. Opening, reading, or manually acknowledging the notice is unnecessary. If delivery cannot be verified, follow up and keep the delivery-based window pending. For a contest or appeal submission, use the timestamp when Seatbelt receives it to start the reviewer's deadline. The Rider's initial filing window uses the Ride Order and recorded outcome trigger above. Driver recovery eligibility follows the applicable deadlines and final decision.

Refer extenuating cases to legal counsel for advice outside the standard timeline. Keep an approved Rider refund independent of Driver recovery.

## Recovery after the decision

The 168-hour recovery window is separate from the 168-hour appeal window. It begins when the confirmed adjustment becomes eligible for recovery under step 4. Attempt recovery during that window. Seatbelt funds the approved Rider refund independently of Driver recovery.

**Driver Earnings → Available for payout** is the user-facing label for earnings available before bank payout. Use **Driver Earnings balance** internally. Stripe Connect calls its corresponding balance a connected account balance when that setup holds the funds.

- **Available earnings and $50 or less owed.** Once eligible, apply available earnings automatically, up to the outstanding balance. Apply partial funds immediately. For example, if the Driver owes $20 and has $8 available, deduct $8 and carry forward $12.
- **More than $50 owed.** Offer full repayment or installments of 20%, 33%, or 50% of available Driver Earnings. Exactly $50 follows the automatic rule.
- **Earnings already paid to the Driver's bank.** Ask the Driver to send repayment. If repayment remains outstanding at expiry, offer the repayment options below from future ride earnings.

Recover only the confirmed outstanding amount. No interest, late fees, or installment fees apply.

If any amount remains unrecovered at the end of the recovery window, Seatbelt absorbs the shortfall at that time and records the outstanding balance. Recover only the remaining balance from future ride earnings as they become available. Finance reconciles each later deduction against the original transaction and reduces the balance to prevent duplicate recovery.

### Driver repayment choices

- **Full payment on the next ride.** Apply the next ride's available Driver Earnings up to the outstanding balance. If that ride earns less than the balance, carry the remainder to later rides.
- **Percentage installments.** The Driver chooses 20%, 33%, or 50% of available Driver Earnings on each future ride. Apply the selected rate until the balance is paid. Cap each deduction at the remaining balance.

Record the Driver's selection and show each deduction and the outstanding balance.

### Appeal screening and recovery checks

Accept a timely Rider or Driver appeal that identifies what they believe the Auditor missed or got wrong. The Independent Appeals Reviewer assesses the grounds, including overlooked evidence, errors in the calculation or policy application, and whether the Auditor applied the existing rule for missing or unverifiable evidence. The original Auditor provides the case record.

Check available Driver Earnings when recovery becomes eligible and again when eligible earnings become available during the initial 168-hour recovery window. Apply the approved balance and repayment rules above.

## Before activation

- Verify that the Stripe setup can support the approved recovery process and confirm what the Driver agreement authorizes before enabling deductions.
