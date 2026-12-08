'use client'

import { useState } from 'react'
import Link from 'next/link'
import AccountPage, { Feedback, SettingsAction, SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import type { AccountData, AccountDetails } from '@/lib/accountTypes'
import { apiRequest } from '@/lib/apiClient'
import { formatUsPhoneDisplay, formatUsPhoneInput } from '@/lib/phone'
import { ErrorSummary, FieldError, ResourceState, clearValidField, invalidProps, requestError, useAccount, type FieldErrors } from '../_components'

type EditableDetails = Omit<AccountDetails, 'user_id' | 'avatar_path'>
type DetailKey = keyof EditableDetails
const fields: { key: DetailKey; label: string; limit: number; required?: boolean; type?: string; autoComplete?: string }[] = [
  { key: 'legal_name', label: 'Legal name', limit: 32, required: true, autoComplete: 'name' },
  { key: 'address_line1', label: 'Address line 1', limit: 200, required: true, autoComplete: 'address-line1' },
  { key: 'address_line2', label: 'Address line 2', limit: 200, autoComplete: 'address-line2' },
  { key: 'city', label: 'City', limit: 100, required: true, autoComplete: 'address-level2' },
  { key: 'region', label: 'State / region', limit: 100, autoComplete: 'address-level1' },
  { key: 'postal_code', label: 'Postal code', limit: 20, required: true, autoComplete: 'postal-code' },
  { key: 'country', label: 'Country code', limit: 2, required: true, autoComplete: 'country' },
  { key: 'date_of_birth', label: 'Date of birth', limit: 10, required: true, type: 'date', autoComplete: 'bday' },
  { key: 'gender', label: 'Gender', limit: 64 },
  { key: 'phone', label: 'Phone number', limit: 14, type: 'tel', autoComplete: 'tel' },
  { key: 'social_handle', label: 'Social handle', limit: 100 },
]
const addressFieldKeys: DetailKey[] = ['address_line1', 'address_line2', 'city', 'region', 'postal_code', 'country']

function validateDetails(value: EditableDetails): FieldErrors {
  const errors: FieldErrors = {}
  for (const field of fields) {
    if (field.required && !value[field.key].trim()) errors[field.key] = `${field.label} is required.`
    else if (value[field.key].length > field.limit) errors[field.key] = `${field.label} must be at most ${field.limit} characters.`
  }
  if (value.legal_name && (!/^[\p{L}\p{M}\p{N}' -]{1,32}$/u.test(value.legal_name) || value.legal_name.trim().split(/\s+/).length > 4)) errors.legal_name = 'Legal name allows up to four name parts and 32 letters, numbers, spaces, apostrophes or hyphens.'
  if (value.country && !/^[A-Z]{2}$/.test(value.country)) errors.country = 'Enter a two-letter country code, such as US.'
  if (value.country === 'US') {
    if (!value.region.trim()) errors.region = 'State is required for a US address.'
    if (!/^\d{5}(-\d{4})?$/.test(value.postal_code)) errors.postal_code = 'Enter a five-digit ZIP code or ZIP+4.'
  }
  if (value.date_of_birth) {
    const dob = new Date(`${value.date_of_birth}T00:00:00Z`), adult = new Date()
    adult.setUTCFullYear(adult.getUTCFullYear() - 18)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value.date_of_birth) || !Number.isFinite(dob.getTime()) || dob.toISOString().slice(0, 10) !== value.date_of_birth || dob > adult || dob.getUTCFullYear() < 1900) errors.date_of_birth = 'Enter a valid birth date from 1900 onward. You must be at least 18.'
  }
  if (value.phone && !/^\(\d{3}\)-\d{3}-\d{4}$/.test(value.phone)) errors.phone = 'Enter a 10-digit U.S. phone number formatted as (XXX)-XXX-XXXX.'
  return errors
}


const statusText = (value: string | null | undefined) => (value || 'not_started').replaceAll('_', ' ')
const helpText: Partial<Record<DetailKey, string>> = {
  legal_name: 'Up to four name parts and 32 characters.',
  gender: 'Optional. Enter how you describe your gender; this stays private to your account.',
  phone: 'Use a 10-digit U.S. number. We format it as (XXX)-XXX-XXXX.',
  country: 'Use a two-letter country code, such as US.',
}

function AccountForm({ data, refresh }: { data: AccountData; refresh: () => Promise<AccountData | null> }) {
  const [details, setDetails] = useState<EditableDetails>(() => ({ legal_name: data.details.legal_name, address_line1: data.details.address_line1, address_line2: data.details.address_line2, city: data.details.city, region: data.details.region, postal_code: data.details.postal_code, country: data.details.country, date_of_birth: data.details.date_of_birth, phone: data.details.phone, social_handle: data.details.social_handle, gender: data.details.gender || '' }))
  const [draft, setDraft] = useState<EditableDetails>(details)
  const [editing, setEditing] = useState<DetailKey | 'address' | null>(null)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [error, setError] = useState(''), [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false), [months, setMonths] = useState(1)
  const [confirmFreeze, setConfirmFreeze] = useState(false), [saved, setSaved] = useState(false)
  const editKeys: DetailKey[] = editing === 'address' ? addressFieldKeys : editing ? [editing] : []
  const editFields = fields.filter(field => editKeys.includes(field.key))
  function open(target: DetailKey | 'address') { setDraft(details); setErrors({}); setError(''); setSuccess(''); setSaved(false); setEditing(target) }
  // Each row edits only its own detail; only those keys are sent.
  async function save() {
    setError(''); setSuccess('')
    const trimmed = Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.trim()])) as EditableDetails
    const all = validateDetails(trimmed)
    const next = Object.fromEntries(Object.entries(all).filter(([key]) => editKeys.includes(key as DetailKey)))
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    try {
      const submitted = Object.fromEntries(editKeys.map(key => [key, trimmed[key]])) as Partial<EditableDetails>
      await apiRequest('/api/account', { method: 'PATCH', body: JSON.stringify({ details: submitted }) })
      setDetails({ ...details, ...submitted }); setEditing(null); setSuccess('Saved.'); setSaved(true)
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  async function changeStatus(action: 'freeze' | 'resume') {
    setBusy(true); setError(''); setSuccess('')
    try {
      const result = await apiRequest<{ message: string }>('/api/account', { method: 'POST', body: JSON.stringify({ action, ...(action === 'freeze' ? { months } : {}) }) })
      setSuccess(result.message); setConfirmFreeze(false)
      await refresh()
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  const addressSummary = [details.address_line1, details.address_line2, [details.city, details.region, details.postal_code].filter(Boolean).join(' '), details.country].filter(Boolean).join(', ')
  const rows: { key: DetailKey | 'address'; title: string; value: string }[] = [
    { key: 'legal_name', title: 'Legal name', value: details.legal_name },
    { key: 'date_of_birth', title: 'Date of birth', value: details.date_of_birth },
    { key: 'gender', title: 'Gender', value: details.gender },
    { key: 'phone', title: 'Phone', value: formatUsPhoneDisplay(details.phone) },
    { key: 'address', title: 'Address', value: addressSummary },
    { key: 'social_handle', title: 'Social handle', value: details.social_handle },
  ]
  const editingTitle = editing === 'address' ? 'Address' : rows.find(row => row.key === editing)?.title
  const state = data.preferences.account_state
  return <>
    {!editing && <Feedback error={error} success={success} />}
    {saved && !data.details.legal_name && <p><Link className="primary-button" href="/profile/settings">Continue — choose your session mode</Link></p>}
    <SettingsGroup title="Personal details">
      <SettingsInfo title="Email" description="Your sign-in email" value={data.email} />
      {rows.map(row => <SettingsAction key={row.key} title={row.title} value={row.value || 'Add'} disabled={busy} onClick={() => open(row.key)} />)}
    </SettingsGroup>
    {editing && <form className="panel" noValidate aria-label={`Edit ${editingTitle}`} onSubmit={event => { event.preventDefault(); void save() }}>
      <ErrorSummary errors={errors} /><Feedback error={error} />
      <h2>{editingTitle}</h2>
      <fieldset disabled={busy} style={{ border: 0, padding: 0 }}><legend className="muted">Required fields are marked *</legend>
        {editFields.map((field, index) => {
          const required = field.required || (field.key === 'region' && draft.country === 'US')
          return <div key={field.key}>
            <label className="form-field" htmlFor={field.key}>{field.label}{required ? ' *' : ''}
              <input id={field.key} type={field.type || 'text'} value={draft[field.key]} maxLength={field.limit} autoComplete={field.autoComplete} required={required} autoFocus={index === 0} {...invalidProps(field.key, errors)} onChange={event => {
                const value = field.key === 'country' ? event.target.value.toUpperCase() : field.key === 'phone' ? formatUsPhoneInput(event.target.value) : event.target.value
                const next = { ...draft, [field.key]: value }; setDraft(next)
                clearValidField(setErrors, field.key, !validateDetails(next)[field.key])
              }} />
            </label>
            {helpText[field.key] && <p className="muted">{helpText[field.key]}</p>}
            <FieldError id={field.key} errors={errors} />
          </div>
        })}
      </fieldset>
      <button className="primary-button" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
      <button type="button" className="secondary-button" disabled={busy} onClick={() => { setEditing(null); setErrors({}) }}>Cancel</button>
    </form>}
    <SettingsGroup title="Identity">
      <SettingsLink href="/profile/settings/account/identification" title="Identification" description="ID, Driver License and vehicle registration" value={statusText(data.identity?.status)} />
    </SettingsGroup>
    <SettingsGroup title="Account status">
      <SettingsInfo title="Status" value={statusText(state)} description={data.preferences.frozen_until ? `Frozen until ${new Date(data.preferences.frozen_until).toLocaleDateString()}` : undefined} />
    </SettingsGroup>
    <SettingsGroup title="Account controls">
      {state === 'active' && <SettingsAction title="Freeze account" description="Pause collection, stop location sharing and go offline" disabled={busy} onClick={() => setConfirmFreeze(value => !value)} />}
      {state === 'frozen' && <SettingsAction title={busy ? 'Resuming…' : 'Resume account and billing'} description="Resuming also resumes subscription collection" disabled={busy} onClick={() => void changeStatus('resume')} />}
      {state === 'deletion_requested' ? <SettingsInfo title="Deletion requested" description="Awaiting review. Contact privacy support for updates." /> : <SettingsLink href="/profile/settings/privacy/delete" title="Request account deletion" danger />}
    </SettingsGroup>
    {confirmFreeze && state === 'active' && <section className="panel" aria-label="Freeze account">
      <label className="form-field" htmlFor="freeze-months">Freeze duration<select id="freeze-months" value={months} disabled={busy} onChange={event => setMonths(Number(event.target.value))}>{[1, 2, 3, 4, 5, 6].map(value => <option key={value} value={value}>{value} {value === 1 ? 'month' : 'months'}</option>)}</select></label>
      <p>Freezing requests a pause in subscription collection, stops location sharing and sets your presence to offline.</p>
      <button className="primary-button" disabled={busy} onClick={() => void changeStatus('freeze')}>{busy ? 'Freezing…' : `Freeze for ${months} ${months === 1 ? 'month' : 'months'}`}</button>
      <button className="secondary-button" disabled={busy} onClick={() => setConfirmFreeze(false)}>Cancel</button>
    </section>}
  </>
}

export default function AccountSettingsPage() {
  const account = useAccount()
  return <AccountPage title="Account"><ResourceState loading={account.loading} error={account.error} retry={account.refresh}>{account.data && <AccountForm key={account.data.profile.id} data={account.data} refresh={account.refresh} />}</ResourceState></AccountPage>
}
