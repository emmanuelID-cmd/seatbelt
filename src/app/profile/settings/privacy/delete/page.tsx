'use client'

import { useState } from 'react'
import AccountPage, { Feedback, SettingsGroup, SettingsLink } from '@/components/AccountPage'
import { apiRequest } from '@/lib/apiClient'
import { ErrorSummary, FieldError, ResourceState, clearValidField, invalidProps, requestError, useAccount, type FieldErrors } from '../../_components'

// Deletion has its own page so it is a deliberate step, not a button among other privacy controls.
export default function DeleteAccountPage() {
  const account = useAccount()
  const [confirmation, setConfirmation] = useState(''), [busy, setBusy] = useState(false)
  const [error, setError] = useState(''), [success, setSuccess] = useState(''), [errors, setErrors] = useState<FieldErrors>({})
  async function requestDeletion() {
    setError(''); setSuccess('')
    if (confirmation !== 'DELETE') { setErrors({ confirmation: 'Type DELETE exactly to confirm your request.' }); return }
    setErrors({}); setBusy(true)
    try {
      const result = await apiRequest<{ message: string }>('/api/account', { method: 'POST', body: JSON.stringify({ action: 'request_deletion', confirmation }) })
      setSuccess(result.message); setConfirmation(''); await account.refresh()
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  return <AccountPage title="Request account deletion" back="/profile/settings/privacy"><Feedback error={error} success={success} /><ResourceState loading={account.loading} error={account.error} retry={account.refresh}>{account.data && <>
    <p>A deletion request stops location sharing and awaits review and required retention checks. It does not immediately erase your data or cancel billing.</p>
    <SettingsGroup title="Before you continue">
      <SettingsLink href="/profile/settings/subscription" title="Manage subscription" description="Cancel billing separately before requesting deletion" />
      <SettingsLink href="/profile/settings/account" title="Freeze account instead" description="Pause your account and billing for up to six months" />
    </SettingsGroup>
    {account.data.preferences.account_state === 'deletion_requested' ? <p className="status-note" role="status">Your deletion request is recorded. Contact privacy support to check its progress.</p>
      : <form className="panel" noValidate onSubmit={event => { event.preventDefault(); void requestDeletion() }}><ErrorSummary errors={errors} />
        <label className="form-field" htmlFor="confirmation">Type DELETE to confirm<input id="confirmation" value={confirmation} autoComplete="off" disabled={busy} {...invalidProps('confirmation', errors)} onChange={event => { setConfirmation(event.target.value); clearValidField(setErrors, 'confirmation', event.target.value === 'DELETE') }} /></label><FieldError id="confirmation" errors={errors} />
        <button className="danger-button" disabled={busy}>{busy ? 'Processing…' : 'Request deletion'}</button>
      </form>}
  </>}</ResourceState></AccountPage>
}
