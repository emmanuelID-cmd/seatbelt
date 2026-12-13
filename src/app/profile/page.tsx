'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import AccountPage, { Feedback, SegmentedControl, SettingsGroup, SettingsLink } from '@/components/AccountPage'
import Icon from '@/components/Icons'
import { MemberBadge, RoleStamp, type MemberTier } from '@/components/MemberBadge'
import { VerificationBadges } from '@/components/VerificationBadges'
import { supabase } from '@/lib/supabase'
import { apiRequest } from '@/lib/apiClient'
import type { AccountData, AccountPreferences } from '@/lib/accountTypes'
import { DocumentNotices, ErrorSummary, FieldError, ResourceState, requestError, useAccount, type FieldErrors } from './settings/_components'
import { useBilling } from './settings/payment/_billing'

const presenceColors: Record<AccountPreferences['presence_status'], string> = { online: '#6dba6d', away: '#e8bc59', busy: '#f87171', offline: '#aaa' }
const presenceOptions = (Object.keys(presenceColors) as AccountPreferences['presence_status'][]).map(value => ({ value, label: value[0].toUpperCase() + value.slice(1), dot: presenceColors[value] }))

function fileError(value: File | null) {
  if (!value) return 'Choose a portrait to upload.'
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(value.type)) return 'Choose a JPEG, PNG or WebP portrait.'
  if (!value.size || value.size > 4 * 1024 * 1024) return 'Portrait must be between 1 byte and 4 MB.'
  return ''
}

const paidTiers: MemberTier[] = ['SILVER', 'GOLD']
/** People without an active paid plan are Bronze, the free plan. Admins and staff show no default Bronze crest. */
function useMemberTier(): { tier: MemberTier; paid: boolean } {
  const billing = useBilling()
  const tier = billing.data?.tier?.toUpperCase() as MemberTier | undefined
  const paid = Boolean(tier && paidTiers.includes(tier) && ['active', 'trialing'].includes(billing.data?.status || ''))
  return { tier: paid && tier ? tier : 'BRONZE', paid }
}
/** The role stamp comes from the server: a regular account linked to an Admin (later Staff) account shows it. */
function useStaffRole(): 'executive' | 'admin' | 'staff' | null {
  const [role, setRole] = useState<'executive' | 'admin' | 'staff' | null>(null)
  useEffect(() => {
    let active = true
    void apiRequest<{ stamp: 'executive' | 'admin' | 'staff' | null }>('/api/account/role').then(data => { if (active) setRole(data.stamp) }).catch(() => undefined)
    return () => { active = false }
  }, [])
  return role
}

/** Server-verified ID and Driver badges for the signed-in account (Phase 7D). */
function useOwnBadges() {
  const [badges, setBadges] = useState<{ idVerified: boolean; driverVerified: boolean } | null>(null)
  useEffect(() => {
    let active = true
    void apiRequest<{ idVerified: boolean; driverVerified: boolean }>('/api/account/badges').then(data => { if (active) setBadges(data) }).catch(() => undefined)
    return () => { active = false }
  }, [])
  return badges
}

function SessionSwitch({ data }: { data: AccountData }) {
  const router = useRouter()
  const profile = data.profile
  const current = profile.is_driver && profile.last_session_mode === 'driver' ? 'driver' : 'rider'
  const [pending, setPending] = useState<'rider' | 'driver' | null>(null)
  const [saving, setSaving] = useState(false), [error, setError] = useState('')
  // Switching applies on tap; Driver mode still runs the server eligibility check.
  async function switchMode(mode: 'rider' | 'driver') {
    if (saving || mode === current) return
    setError('')
    if (mode === 'driver' && !profile.is_driver) { setError('Driver mode is not enabled for this account.'); return }
    setPending(mode); setSaving(true)
    try {
      if (mode === 'driver') {
        const result = await apiRequest<{ activated?: boolean }>('/api/driver-eligibility', { method: 'POST', body: JSON.stringify({ action: 'activate_driver_mode' }) })
        router.push(result.activated ? '/feed' : '/driver-eligibility')
      } else {
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user || user.id !== profile.id) throw new Error('Sign in again to change session mode.')
        const { error: updateError } = await supabase.from('profiles').update({ last_session_mode: 'rider' }).eq('id', user.id)
        if (updateError) throw new Error('Session mode could not be saved. Please try again.')
        router.push('/feed')
      }
    } catch (cause) { setError(requestError(cause)); setPending(null) }
    finally { setSaving(false) }
  }
  return <>
    <Feedback error={error} />
    <SegmentedControl label="Using Seatbelt as" name="session-mode" value={pending ?? current} disabled={saving} onChange={mode => void switchMode(mode)} options={[{ value: 'rider', label: 'Rider' }, { value: 'driver', label: profile.is_driver ? 'Driver' : 'Driver (not enabled)', disabled: !profile.is_driver }]} />
    <p className="settings-hint" role="status">{saving ? 'Switching…' : 'Tap to switch. You return to this session the next time you sign in.'}</p>
  </>
}

function ProfileDetails({ data, update }: { data: AccountData; update: (data: AccountData) => void }) {
  const { tier, paid } = useMemberTier()
  const staff = useStaffRole()
  const badges = useOwnBadges()
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [busy, setBusy] = useState<'presence' | 'portrait' | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const fileInput = useRef<HTMLInputElement>(null)
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview) }, [preview])
  // Presence saves as soon as a part of the switch is tapped.
  async function savePresence(next: AccountPreferences['presence_status']) {
    if (busy || next === data.preferences.presence_status) return
    setBusy('presence'); setError(''); setSuccess('')
    try {
      await apiRequest('/api/account', { method: 'PATCH', body: JSON.stringify({ preferences: { presence_status: next } }) })
      update({ ...data, preferences: { ...data.preferences, presence_status: next } })
      setSuccess('Presence saved.')
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(null) }
  }
  function choose(next: File | null) {
    setSuccess(''); setError('')
    const message = next ? fileError(next) : ''
    setErrors(message ? { portrait: message } : {})
    setFile(message ? null : next)
    setPreview(message || !next ? null : URL.createObjectURL(next))
  }
  function clearChoice() {
    setFile(null); setPreview(null); setErrors({})
    if (fileInput.current) fileInput.current.value = ''
  }
  async function upload() {
    const message = fileError(file)
    setErrors(message ? { portrait: message } : {})
    if (message || !file) return
    setBusy('portrait'); setError(''); setSuccess('')
    try {
      const form = new FormData(); form.append('file', file)
      const result = await apiRequest<{ avatarUrl: string }>('/api/account/avatar', { method: 'POST', body: form })
      update({ ...data, avatarUrl: result.avatarUrl }); clearChoice()
      setSuccess('Portrait updated.')
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(null) }
  }
  const shown = preview || data.avatarUrl
  return <>
    <DocumentNotices account={data} />
    <Feedback error={error} success={success} />
    <ErrorSummary errors={errors} />
    <section className="profile-card" aria-label="Your profile">
      <label className="profile-portrait" htmlFor="portrait" title="Change portrait">
        {shown ? <img src={shown} alt={preview ? 'New portrait preview' : 'Your portrait'} width={88} height={88} /> : <span className="profile-initials" aria-label="No portrait uploaded">{data.profile.avatar_initials || 'You'}</span>}
        <span className="profile-portrait-badge"><Icon name="camera" size={16} /></span>
        <span className="sr-only">Change portrait</span>
      </label>
      <input ref={fileInput} id="portrait" className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" disabled={Boolean(busy)} aria-invalid={Boolean(errors.portrait)} aria-describedby={errors.portrait ? 'portrait-error' : 'portrait-help'} onChange={event => choose(event.target.files?.[0] ?? null)} />
      <div className="profile-card-text"><div className="profile-name-row"><h2>{data.profile.full_name || 'Your profile'}</h2>{(!staff || (staff === 'staff' && paid)) && <MemberBadge tier={tier} />}{staff && <RoleStamp role={staff} />}</div>{badges && <VerificationBadges {...badges} />}<p>{data.email}</p></div>
    </section>
    <FieldError id="portrait" errors={errors} />
    {file && <div className="profile-preview-actions"><button type="button" className="primary-button" disabled={Boolean(busy)} onClick={() => void upload()}>{busy === 'portrait' ? 'Uploading…' : 'Use photo'}</button><button type="button" className="secondary-button" disabled={Boolean(busy)} onClick={clearChoice}>Cancel</button></div>}
    <p id="portrait-help" className="settings-hint" style={{ marginTop: 0 }}>Tap your photo to change it: a selfie or head-and-shoulders photo, not full body. JPEG, PNG or WebP, up to 4 MB.</p>
    <SessionSwitch data={data} />
    <SegmentedControl label="Presence" name="presence" value={data.preferences.presence_status} disabled={busy === 'presence'} onChange={value => void savePresence(value)} options={presenceOptions} />
    <p className="settings-hint" role="status">{busy === 'presence' ? 'Saving…' : 'Saves when you tap. Shown to people you ride with.'}</p>
    <SettingsGroup title="Your activity">
      <SettingsLink href="/profile/settings/ride-history" title="Ride history" description="Rides and travel records" />
      <SettingsLink href="/profile/settings/reviews" title="My reviews" description="Feedback you received" />
    </SettingsGroup>
  </>
}

export default function ProfilePage() {
  const account = useAccount()
  return <AccountPage title="Your profile" showBack={false}><ResourceState loading={account.loading} error={account.error} retry={account.refresh}>{account.data && <ProfileDetails key={account.data.profile.id} data={account.data} update={account.setData} />}</ResourceState></AccountPage>
}
