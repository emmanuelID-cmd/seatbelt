'use client'

import AccountPage, { Feedback, SettingsGroup, SettingsInfo, SettingsToggle } from '@/components/AccountPage'
import type { AccountData } from '@/lib/accountTypes'
import { ResourceState, useAccount } from '../../_components'
import { usePreferences } from '../_preferences'

// Marketing choices are kept apart from service alerts so consent stays explicit (pending attorney review).
function Newsletter({ data }: { data: AccountData }) {
  const { preferences, set, busy, error, saved } = usePreferences(data)
  return <>
    <Feedback error={error} />
    <SettingsGroup title="By email">
      <SettingsToggle id="newsletter" title="Newsletter" description="Seatbelt news" checked={preferences.newsletter} disabled={busy} onChange={value => void set({ newsletter: value })} />
      <SettingsToggle id="updates" title="Product updates" description="New features and changes" checked={preferences.updates} disabled={busy} onChange={value => void set({ updates: value })} />
      <SettingsToggle id="promotions" title="Promotions" description="Offers and ride credits" checked={preferences.promotions} disabled={busy} onChange={value => void set({ promotions: value })} />
    </SettingsGroup>
    <SettingsGroup>
      <SettingsInfo title="By text" value="Not offered" description="Text offers will need your express written consent and aren't offered until texting is set up." />
    </SettingsGroup>
    <p className="settings-hint" role="status">{busy ? 'Saving…' : saved || 'All optional. Each switch saves when you tap it.'}</p>
  </>
}

export default function NewsletterPage() {
  const account = useAccount()
  return <AccountPage title="Newsletter and offers" back="/profile/settings/notifications"><ResourceState loading={account.loading} error={account.error} retry={account.refresh}>{account.data && <Newsletter key={account.data.profile.id} data={account.data} />}</ResourceState></AccountPage>
}
