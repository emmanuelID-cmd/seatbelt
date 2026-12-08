'use client'

import { useState } from 'react'
import AccountPage, { Feedback, SettingsAction, SettingsGroup, SettingsInfo, SettingsLink, SettingsToggle } from '@/components/AccountPage'
import { apiRequest } from '@/lib/apiClient'
import { ResourceState, requestError, useAccount } from '../_components'

export default function PrivacyPage() {
  const account = useAccount()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(''), [success, setSuccess] = useState('')
  // Sharing can be turned off here; turning it on happens on Nearby, where the device location is requested.
  async function stopSharing() {
    setBusy(true); setError(''); setSuccess('')
    try {
      await apiRequest('/api/location', { method: 'POST', body: JSON.stringify({ action: 'stop' }) })
      setSuccess('Location sharing stopped.'); await account.refresh()
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  async function download() {
    setBusy(true); setError(''); setSuccess('')
    try {
      const data = await apiRequest<unknown>('/api/account/export')
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
      const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'seatbelt-account-export.json'; document.body.appendChild(anchor); anchor.click(); anchor.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setSuccess('Your export is ready. Check your browser downloads.')
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  const sharing = Boolean(account.data?.preferences.location_sharing)
  return <AccountPage title="Privacy & data"><Feedback error={error} success={success} /><ResourceState loading={account.loading} error={account.error} retry={account.refresh}>{account.data && <>
    <SettingsGroup title="Location sharing">
      {sharing ? <SettingsToggle id="location-sharing" title="Share location while using Seatbelt" description="Used for pickup and nearby Drivers. Turn off to stop sharing now." checked disabled={busy} onChange={value => { if (!value) void stopSharing() }} />
        : <SettingsLink href="/nearby" title="Share location while using Seatbelt" description="Off. Turn it on from Nearby, where your device asks for permission." value="Off" />}
    </SettingsGroup>
    <p className="settings-hint" style={{ marginTop: -12 }}>A sharing preference alone does not mean your device is currently sending a location.</p>
    <SettingsGroup title="Your data">
      <SettingsAction title={busy ? 'Processing…' : 'Download account data'} description="Account details, preferences, and up to 1,000 recent rides and support requests as a JSON file" disabled={busy} onClick={() => void download()} />
      <SettingsLink href="/profile/settings/data-usage" title="How Seatbelt uses data" />
      <SettingsLink href="/profile/settings/support/new?type=privacy" title="Contact privacy support" description="Older records or other categories" />
    </SettingsGroup>
    <SettingsGroup>
      {account.data.preferences.account_state === 'deletion_requested' ? <SettingsInfo title="Deletion requested" description="Your request is recorded. Contact privacy support to check its progress." /> : <SettingsLink href="/profile/settings/privacy/delete" title="Request account deletion" danger />}
    </SettingsGroup>
  </>}</ResourceState></AccountPage>
}
