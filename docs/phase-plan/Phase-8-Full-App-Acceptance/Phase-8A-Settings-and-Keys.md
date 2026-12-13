# Phase 8A — Settings and Keys

Status: Planned

Put every setting the test run needs in place. The owner copies secret
values; Claude checks names and environments only.

## Checklist

- [ ] Resend the Silver yearly test subscription's Stripe event so the saved
      plan reads Silver, then confirm the `billing_subscriptions` row.
- [ ] Turn on Stripe Connect in the test sandbox, if it is not already on.
- [ ] Add `STRIPE_CONNECT_ENABLED=true` to `.env.local` and to Vercel for all
      environments.
- [ ] Add `NEXT_PUBLIC_MAPBOX_TOKEN` to Vercel for all environments.
- [ ] Redeploy, and confirm the build log compiles fresh.

## Acceptance criteria

- The saved plan for the yearly test subscription reads `SILVER`.
- Vercel lists `STRIPE_CONNECT_ENABLED` and `NEXT_PUBLIC_MAPBOX_TOKEN` for
  Production, Preview and Development.
- The Nearby and Ride history maps load on the deployed site.

## Boundaries

- Resend email settings wait for the company email to be restored.
