'use client'

import { useState } from 'react'
import AccountPage, { Feedback, SegmentedControl, SettingsAction, SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import { apiRequest } from '@/lib/apiClient'
import { requestError, ResourceState } from '../_components'
import { billingDate, BillingLoading, useBilling, useHostedBilling } from '../payment/_billing'
import { PlanCard, plans } from './_plans'

export default function SubscriptionSettings() {
  const { data, loading, error, refresh } = useBilling()
  const hosted = useHostedBilling()
  const [months, setMonths] = useState(1)
  const [cycle, setCycle] = useState<'month' | 'year'>('month')
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [message, setMessage] = useState('')
  const [confirmCancel, setConfirmCancel] = useState(false)
  const hasSubscription = Boolean(data && !['none', 'not_configured', 'complimentary', 'canceled', 'incomplete_expired'].includes(data.status))
  // Administrators have complimentary Gold: no checkout, pause or cancel controls are offered.
  const complimentary = data?.complimentary === 'admin'
  async function change(action: 'cancel' | 'freeze' | 'resume') {
    if (busy || hosted.busy) return
    setBusy(true); setActionError(''); setMessage('')
    try {
      await apiRequest('/api/billing/subscription', { method: 'POST', body: JSON.stringify({ action, months }) })
      setConfirmCancel(false)
      setMessage(action === 'cancel' ? 'Stripe confirmed cancellation at the end of the current billing period.' : action === 'freeze' ? 'Stripe confirmed the pause in collection.' : 'Stripe confirmed collection has resumed on your existing billing schedule.')
      await refresh()
    } catch (cause) { setActionError(requestError(cause)) }
    finally { setBusy(false) }
  }
  const disabled = busy || hosted.busy || loading
  return <AccountPage title="Subscription & billing">
    {loading && <BillingLoading />}
    <ResourceState loading={false} error={error} retry={refresh}>
      {data && <>
        {complimentary && <SettingsGroup title="Current plan">
          <SettingsInfo title="Complimentary access: Administrator" description="Gold benefits are included with your administrator role. You are never billed." value="Gold" />
          {hasSubscription && <SettingsAction title="Billing portal" description={data.portalConfigured ? 'Review or cancel an earlier paid subscription' : 'Not configured yet'} external disabled={disabled || !data.portalConfigured} onClick={() => void hosted.open('/api/billing/portal')} />}
        </SettingsGroup>}
        {complimentary ? null : !data.configured ? <p className="status-note">Subscriptions are not configured yet. No paid plan can be started here.</p> : <>
          <p className="status-note">{data.mode === 'test' ? 'Test billing — no live subscription charges.' : 'Live billing — subscriptions renew with real charges.'}</p>
          <SettingsGroup title="Current plan">
            <SettingsInfo title={data.tier || 'No plan'} description={hasSubscription ? `${data.cancelAtPeriodEnd ? 'Ends' : 'Renews'} ${billingDate(data.renewalAt)}${data.startedAt ? ` · Started ${billingDate(data.startedAt)}` : ''}` : undefined} value={data.status.replaceAll('_', ' ')} />
            {hasSubscription && <SettingsAction title="Billing portal" description={data.portalConfigured ? 'Invoices and payment method' : 'Not configured yet'} external disabled={disabled || !data.portalConfigured} onClick={() => void hosted.open('/api/billing/portal')} />}
          </SettingsGroup>
          {data.collectionPaused && <p className="status-note">Collection is paused. {data.frozenUntil ? `Scheduled to resume ${billingDate(data.frozenUntil)}.` : data.accountState === 'frozen' ? `Your account freeze is scheduled through ${billingDate(data.accountFrozenUntil)}. Collection resumes only after account reactivation succeeds.` : 'No automatic billing resume date is set.'}</p>}
          {hasSubscription && data.accountState !== 'active' && <SettingsGroup><SettingsLink href="/profile/settings/account" title="Reactivate your account" description="Required before changing collection" /></SettingsGroup>}
          {hasSubscription && ['active', 'trialing'].includes(data.status) && !data.cancelAtPeriodEnd && <SettingsGroup title="Pause">
            {data.collectionPaused ? <SettingsAction title="Resume collection" disabled={disabled || data.accountState !== 'active'} onClick={() => void change('resume')} /> : <>
              <div className="settings-link info"><label className="settings-row-text" htmlFor="freeze-months"><strong>Pause collection for</strong><small>New invoices during the pause are voided. Outstanding invoices must be resolved first.</small></label><select id="freeze-months" value={months} disabled={disabled} style={{ width: 'auto' }} onChange={event => setMonths(Number(event.target.value))}>{[1, 2, 3, 4, 5, 6].map(value => <option key={value} value={value}>{value} {value === 1 ? 'month' : 'months'}</option>)}</select></div>
              <SettingsAction title={`Pause for ${months} ${months === 1 ? 'month' : 'months'}`} disabled={disabled || data.accountState !== 'active'} onClick={() => void change('freeze')} />
            </>}
          </SettingsGroup>}
          {hasSubscription && !data.cancelAtPeriodEnd && <SettingsGroup>
            {confirmCancel ? <>
              <SettingsInfo title="Cancel renewal at the end of this billing period?" description="This does not refund prior payments." />
              <SettingsAction title="Confirm cancellation" danger disabled={disabled} onClick={() => void change('cancel')} />
              <SettingsAction title="Keep subscription" disabled={disabled} onClick={() => setConfirmCancel(false)} />
            </> : <SettingsAction title="Cancel renewal" description={`Your plan stays active until ${billingDate(data.renewalAt)}`} danger disabled={disabled} onClick={() => setConfirmCancel(true)} />}
          </SettingsGroup>}
        </>}
        <SegmentedControl label="Plans" name="billing-cycle" value={cycle} onChange={setCycle} disabled={disabled}
          options={[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} />
        <div className="plan-list">{plans.map(plan => {
          const current = complimentary ? plan.tier === 'GOLD' : hasSubscription ? data.tier?.toUpperCase() === plan.tier : plan.tier === 'BRONZE'
          const price = data.prices.find(item => item.tier.toUpperCase() === plan.tier && item.interval === cycle)
          const canChoose = !complimentary && data.configured && !hasSubscription && Boolean(price) && data.accountState === 'active'
          const name = `${plan.tier[0]}${plan.tier.slice(1).toLowerCase()}`
          const action = current ? null : complimentary ? <p className="muted">Not needed with complimentary Gold access.</p> : plan.tier === 'BRONZE' ? <p className="muted">Included when no paid plan is active.</p>
            : <button type="button" className={plan.tier === 'GOLD' ? 'primary-button' : 'secondary-button'} disabled={!canChoose || disabled} onClick={() => price && void hosted.open('/api/billing/checkout', { tier: price.tier, interval: cycle })}>{canChoose ? `Choose ${name} ${cycle === 'year' ? 'yearly' : 'monthly'}` : 'Not available yet'}</button>
          return <PlanCard key={plan.tier} plan={plan} current={current} action={action} cycle={cycle} />
        })}</div>
        <p className="settings-hint" style={{ marginTop: -8 }}>{complimentary ? 'Draft plan details. Administrators have complimentary Gold access and no checkout is needed.' : <>Draft plan details. Stripe checkout shows the final recurring price and terms before you subscribe.{data.accountState !== 'active' ? ' Reactivate your account before starting a subscription.' : ''}</>}</p>
        <Feedback error={actionError || hosted.error} success={message} />
        {(busy || hosted.busy) && <BillingLoading />}
        <SettingsGroup>
          <SettingsAction title="Refresh provider status" description="A checkout return is not proof of payment" disabled={disabled} onClick={() => void refresh()} />
          <SettingsLink href="/profile/settings/payment" title="Payment methods and Driver payouts" />
        </SettingsGroup>
      </>}
    </ResourceState>
  </AccountPage>
}
