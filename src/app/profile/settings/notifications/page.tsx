'use client'

import AccountPage, { Feedback, SettingsGroup, SettingsInfo, SettingsLink, SettingsToggle } from '@/components/AccountPage'
import type { AccountData } from '@/lib/accountTypes'
import { ResourceState, useAccount } from '../_components'
import { usePreferences } from './_preferences'

// One set of switches covers both Rider and Driver messages; the session is chosen on Profile, not here.
function Preferences({ data }: { data: AccountData }) {
  const { preferences, set, busy, error, saved } = usePreferences(data)
  const inApp = preferences.rider_messages_in_app || preferences.driver_messages_in_app
  const email = preferences.rider_messages_email || preferences.driver_messages_email
  const optionalOn = [preferences.newsletter, preferences.updates, preferences.promotions].filter(Boolean).length
  return <>
    <Feedback error={error} />
    <SettingsGroup title="Ride and message alerts">
      <SettingsToggle id="in-app" title="In-app" description="The Bell inbox and banners in Seatbelt" checked={inApp} disabled={busy} onChange={value => void set({ rider_messages_in_app: value, driver_messages_in_app: value })} />
      <SettingsToggle id="push" title="Push" description="Not set up yet" checked={false} disabled onChange={() => undefined} />
      <SettingsToggle id="email" title="Email" description={data.email} checked={email} disabled={busy} onChange={value => void set({ rider_messages_email: value, driver_messages_email: value })} />
      <SettingsToggle id="sms" title="Text" description="Not set up yet" checked={false} disabled onChange={() => undefined} />
    </SettingsGroup>
    <SettingsGroup title="Account and payment">
      <SettingsToggle id="payment-reminders" title="Payment and renewal reminders" description="Before a charge or renewal" checked={preferences.payment_reminders} disabled={busy} onChange={value => void set({ payment_reminders: value })} />
    </SettingsGroup>
    <SettingsGroup title="Optional">
      <SettingsLink href="/profile/settings/notifications/newsletter" title="Newsletter and offers" description="Newsletter, product updates, promotions" value={`${optionalOn} on`} />
    </SettingsGroup>
    <SettingsGroup>
      <SettingsInfo title="Always sent" description="Account, security and ride-safety notices can't be turned off." />
      <SettingsLink href="/notifications" title="Notification inbox" description="Everything Seatbelt has sent you" />
    </SettingsGroup>
    <p className="settings-hint" role="status">{busy ? 'Saving…' : saved || 'Each switch saves when you tap it.'}</p>
  </>
}

export default function NotificationsSettingsPage() {
  const account = useAccount()
  return <AccountPage title="Notifications"><ResourceState loading={account.loading} error={account.error} retry={account.refresh}>{account.data && <Preferences key={account.data.profile.id} data={account.data} />}</ResourceState></AccountPage>
}
