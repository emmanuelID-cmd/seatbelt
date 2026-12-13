'use client'

import { MemberBadge, type MemberTier } from '@/components/MemberBadge'

// Draft plan details from the approved design mockup, lowest to highest. Final prices and terms come from Stripe checkout.
// Diamond is deferred.
export const plans: { tier: MemberTier; price: string; yearly?: string; rider?: string; driver: string; both?: string }[] = [
  { tier: 'BRONZE', price: 'Free', rider: 'Standard access', driver: '90% of settled fares' },
  { tier: 'SILVER', price: '$12.50 / month', yearly: '$120 / year · save $30', rider: '3 Personal Drivers, requests ahead of Bronze and the Mileage Club', driver: 'Road Crew and 92.5% of settled fares' },
  { tier: 'GOLD', price: '$30 / month', yearly: '$300 / year · save $60', rider: '10 Personal Drivers and the highest request visibility', driver: 'First ride alerts, hands-free future requests and 95% of settled fares', both: '50% more ride points and priority support within the same urgency level' },
]

export function PlanCard({ plan, current, action, cycle = 'month' }: { plan: typeof plans[number]; current: boolean; action: React.ReactNode; cycle?: 'month' | 'year' }) {
  const yearlyFirst = cycle === 'year' && Boolean(plan.yearly)
  return <article className={`plan-card plan-${plan.tier.toLowerCase()}${current ? ' current' : ''}`} aria-label={`${plan.tier} plan`}>
    <header className="plan-head"><MemberBadge tier={plan.tier} />{current && <span className="plan-current">Your plan</span>}</header>
    <p className="plan-price">{yearlyFirst ? plan.yearly : plan.price}</p>
    {plan.yearly && <p className="plan-yearly">or {yearlyFirst ? plan.price : plan.yearly}</p>}
    <dl className="plan-benefits">
      {plan.rider && <><dt>Rider</dt><dd>{plan.rider}</dd></>}
      <dt>Driver</dt><dd>{plan.driver}</dd>
      {plan.both && <><dt>Both</dt><dd>{plan.both}</dd></>}
    </dl>
    {action}
  </article>
}
