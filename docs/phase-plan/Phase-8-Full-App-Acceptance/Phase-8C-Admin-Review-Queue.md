# Phase 8C — Admin Review Queue

Status: Planned

Prove that a real Driver eligibility submission reaches the Admin queue and
that a review decision updates the Driver.

## Checklist

- [ ] The Test Rider opts in to driving and uploads **both** a registration
      and an insurance document (synthetic images).
- [ ] The owner signs in through the Admin sign-in and opens Driver
      Eligibility review.
- [ ] Approve one document and reject the other with a safe reason code,
      then approve the resubmission.

## Acceptance criteria

- After both uploads, the submission appears in the queue as pending. The
  queue lists only `pending`, `rejected` and `expired`.
- A rejection shows the Test Rider a safe reason, with no document details.
- After both approvals, the submission leaves the queue and the Test Rider's
  Driver status reads approved.

## Boundaries

- Approval does not make the Test Rider fully eligible without a verified
  Driver License; this test covers the queue and review only.
