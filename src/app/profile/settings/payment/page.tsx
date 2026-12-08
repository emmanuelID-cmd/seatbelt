'use client'

import AccountPage, { Feedback, SettingsAction, SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import { ResourceState } from '../_components'
import { BillingLoading, useBilling, useHostedBilling } from './_billing'

export default function PaymentSettings() {
  const { data, loading, error, refresh } = useBilling()
  const hosted = useHostedBilling()
  return <AccountPage title="Payment">
    {loading && <BillingLoading />}
    <ResourceState loading={false} error={error} retry={refresh}>
      {data && <>
        {!data.configured ? <p className="status-note">Billing is not configured yet. Payment setup is unavailable.</p> : <>
          <p className="status-note">{data.mode === 'test' ? 'Test mode — use Stripe test details. No live payments are enabled.' : 'Live billing — payments use real money.'}</p>
          {data.accountState !== 'active' && <p className="status-note">Reactivate your account before adding payment methods.</p>}
          <SettingsGroup title="Payment methods">
            {data.paymentMethods.map((method, i) => <SettingsAction key={`${method.type}-${method.last4}-${i}`} title={`${method.label} •••• ${method.last4}`} description={method.expires ? `Expires ${method.expires}` : undefined} disabled={hosted.busy || !data.portalConfigured} external onClick={() => void hosted.open('/api/billing/portal')} />)}
            {!data.paymentMethods.length && <SettingsInfo title="No saved payment methods" />}
            <SettingsAction title="Add a card" external disabled={hosted.busy || data.accountState !== 'active'} onClick={() => void hosted.open('/api/billing/payment-methods', { kind: 'card' })} />
            <SettingsAction title="Add a US bank account" description={data.bankConfigured ? undefined : 'Not configured yet'} external disabled={hosted.busy || !data.bankConfigured || data.accountState !== 'active'} onClick={() => void hosted.open('/api/billing/payment-methods', { kind: 'bank' })} />
            <SettingsAction title="Manage saved methods" description={data.portalConfigured ? undefined : 'Not configured yet'} external disabled={hosted.busy || !data.portalConfigured} onClick={() => void hosted.open('/api/billing/portal')} />
          </SettingsGroup>
        </>}
        {data.canSetUpPayouts && <SettingsGroup title="Driver payouts">
          <SettingsAction title={data.payoutsEnabled ? 'Review payout details' : 'Set up payouts'} description={!data.configured || !data.connectConfigured ? 'Driver payout onboarding is not configured yet' : data.payoutsEnabled ? 'Stripe confirms your payout account is ready' : 'Complete Stripe onboarding and Driver eligibility first'} value={data.payoutsEnabled ? 'Ready' : 'Not set up'} external disabled={hosted.busy || !data.configured || !data.connectConfigured || data.accountState !== 'active'} onClick={() => void hosted.open('/api/billing/connect')} />
          <SettingsLink href="/driver-eligibility" title="Review Driver eligibility" />
        </SettingsGroup>}
        <Feedback error={hosted.error} />
        {hosted.busy && <BillingLoading />}
        <SettingsGroup>
          <SettingsAction title="Refresh provider status" description="Returning from Stripe does not itself confirm setup" disabled={loading || hosted.busy} onClick={() => void refresh()} />
          <SettingsLink href="/profile/settings/subscription" title="Subscription & billing" />
        </SettingsGroup>
        <p className="settings-hint" style={{ marginTop: -12 }}>Card and bank details are entered and managed on Stripe. Seatbelt shows only masked details.</p>
      </>}
    </ResourceState>
  </AccountPage>
}
