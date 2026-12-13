# Phase 8E — Full Ride

Status: Planned

Take one agreement all the way through payment, an in-progress ride and
completion.

## Checklist

- [ ] The Test Rider accepts the $Y offer.
- [ ] The Test Rider pays $Y with test card `4242 4242 4242 4242`.
- [ ] The Test Driver starts the ride.
- [ ] During the ride, check the Driver's hands-free rule on the Messages
      screen.
- [ ] The Test Driver completes the ride.
- [ ] Both accounts open the ride in Ride history, and the Rider leaves a
      review.

## Acceptance criteria

- On acceptance, the post leaves the feed and both accounts see an accepted
  ride.
- The payment shows `succeeded`. Stripe shows the payment with a transfer to
  the Test Driver's connected account. No real money moves.
- Both accounts see "in progress", then "completed".
- Ride history shows the ride with its price. The map shows when route data
  exists.
- Cancel is unavailable once payment is reserved.

## Boundaries

- Refunds and Ride Credit are tested separately.
