import { NextRequest, NextResponse } from 'next/server'
import { BillingError, BillingInterval, BillingTier, billingBody, billingIntervals, billingResponse, billingTiers, billingUrl, billingUser, complimentaryAccess, currentSubscription, ensureBillingCustomer, getBillingStripe, requireActiveAccount, tierPrice, validPlanPrice, withBillingLock } from '@/lib/billing'
import { createServiceRoleClient } from '@/lib/supabaseServer'
export const runtime = 'nodejs'
export async function POST(request: NextRequest) {
  try {
    const user = await billingUser(request, true)
    const body = await billingBody(request)
    if (await complimentaryAccess(user.id)) throw new BillingError('Administrators have complimentary Gold access and are never billed. No subscription checkout is needed.', 409)
    if (typeof body.tier !== 'string' || !billingTiers.includes(body.tier as BillingTier)) throw new BillingError('Choose Bronze, Silver, or Gold.', 400)
    const tier = body.tier as BillingTier
    const interval = (body.interval ?? 'month') as BillingInterval
    if (!billingIntervals.includes(interval)) throw new BillingError('Choose monthly or yearly billing.', 400)
    const priceId = tierPrice(tier, interval)
    if (!priceId) throw new BillingError(`${interval === 'year' ? 'Yearly' : 'Monthly'} billing for this plan is not configured yet.`)
    const url = await withBillingLock(`user:${user.id}`, async () => {
      await requireActiveAccount(user.id)
      const stripe = getBillingStripe()
      const db = createServiceRoleClient()
      const customer = await ensureBillingCustomer(user.id)
      const sub = await currentSubscription(user.id)
      if (sub && !['canceled','incomplete_expired'].includes(sub.status)) throw new BillingError('You already have a subscription. Manage it before starting another.', 409)
      const price = await stripe.prices.retrieve(priceId)
      if (!validPlanPrice(price, interval)) {
        throw new BillingError(`This plan's ${interval === 'year' ? 'yearly' : 'monthly'} price is not configured for USD recurring billing.`)
      }
      const { data: existing, error: readError } = await db.from('billing_checkout_sessions').select('*').eq('user_id', user.id).maybeSingle()
      if (readError) throw readError
      if (existing?.session_id) {
        const session = await stripe.checkout.sessions.retrieve(existing.session_id, { expand: ['line_items'] })
        // Reuse an open checkout only for the same plan and billing cycle.
        const samePrice = session.line_items?.data[0]?.price?.id === priceId
        if (session.status === 'open' && existing.tier === tier && samePrice && session.url) return session.url
        if (session.status === 'complete') throw new BillingError('Your completed checkout is being synchronized. Refresh your subscription shortly.', 409)
        if (session.status === 'open') await stripe.checkout.sessions.expire(session.id)
        const { error } = await db.from('billing_checkout_sessions').delete().eq('user_id', user.id)
        if (error) throw error
      } else if (existing && Date.now() - Date.parse(existing.created_at) > 20 * 3600000) {
        throw new BillingError('An earlier checkout needs reconciliation. Please contact support.', 409)
      }
      let operation = existing && !existing.session_id ? existing : null
      if (operation && operation.tier !== tier) throw new BillingError('Retry your previous tier to finish the pending checkout.', 409)
      if (!operation) {
        const { data, error } = await db.from('billing_checkout_sessions').insert({ user_id: user.id, tier }).select('*').single()
        if (error) throw error
        operation = data
      }
      const session = await stripe.checkout.sessions.create({ mode: 'subscription', customer,
        line_items: [{ price: priceId, quantity: 1 }], payment_method_types: ['card'],
        subscription_data: { metadata: { seatbelt_user_id: user.id } },
        success_url: billingUrl('/profile/settings/subscription?returned=checkout'),
        cancel_url: billingUrl('/profile/settings/subscription?returned=canceled'),
      }, { idempotencyKey: `seatbelt:subscription-checkout:${operation!.operation_id}:${interval}` })
      const { error } = await db.from('billing_checkout_sessions').update({ session_id: session.id }).eq('user_id', user.id)
      if (error) throw error
      if (!session.url) throw new BillingError('Subscription checkout is temporarily unavailable.')
      return session.url
    })
    return NextResponse.json({ url })
  } catch (error) { return billingResponse(error) }
}
