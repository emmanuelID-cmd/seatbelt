'use client'

import { useState, useSyncExternalStore } from 'react'
import { useParams, useRouter } from 'next/navigation'
import AccountPage, { Feedback } from '@/components/AccountPage'
import { apiRequest } from '@/lib/apiClient'
import { ErrorSummary, FieldError, clearValidField, invalidProps, requestError, type FieldErrors } from '../../../_components'
import { isSupportCategory, supportCategories, type SupportCategory } from '../../_categories'

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const noSubscribe = () => () => undefined

export default function NewSupportRequestPage() {
  const raw = String(useParams<{ category: string }>().category || '')
  const category = isSupportCategory(raw) ? raw : 'general'
  // A ride reference (from Ride history) is read from the URL without a Suspense boundary.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => '')
  const candidate = new URLSearchParams(search).get('ride')
  const ride = candidate && uuid.test(candidate) ? candidate : null
  return <RequestForm key={ride || 'none'} category={category} ride={ride} />
}

function RequestForm({ category, ride }: { category: SupportCategory; ride: string | null }) {
  const router = useRouter()
  const [subject, setSubject] = useState(() => ride ? (category === 'payment' ? 'Refund request' : 'Complaint') + ' for ride ' + ride.slice(0, 8) : ''), [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({}), [error, setError] = useState(''), [success, setSuccess] = useState(''), [busy, setBusy] = useState(false)
  async function submit() {
    setError(''); setSuccess('')
    const next: FieldErrors = {}
    if (!subject.trim() || subject.trim().length > 120) next.subject = 'Enter a subject from 1 to 120 characters.'
    if (!message.trim() || message.trim().length > 2000) next.message = 'Enter a message from 1 to 2,000 characters.'
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    try {
      const body = ride ? `${message.trim()}\n\nRide reference: ${ride}` : message.trim()
      const result = await apiRequest<{ id: string }>('/api/support', { method: 'POST', body: JSON.stringify({ category, subject: subject.trim(), message: body }) })
      setSubject(''); setMessage(''); setSuccess(`Your request was saved. Reference: ${result.id}.`)
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  return <AccountPage title={supportCategories[category].title} back="/profile/settings/support">
    <form className="panel" noValidate onSubmit={event => { event.preventDefault(); void submit() }}>
      <ErrorSummary errors={errors} /><Feedback error={error} success={success} />
      <p>Include the ride or payment reference, relevant dates and the outcome you are requesting. Do not send passwords, full card numbers or identity-document images.</p>
      <fieldset disabled={busy} style={{ border: 0, padding: 0 }}><legend className="muted">Required fields are marked *</legend>
        <label className="form-field" htmlFor="subject">Subject *<input id="subject" value={subject} required maxLength={120} {...invalidProps('subject', errors)} onChange={event => { setSubject(event.target.value); clearValidField(setErrors, 'subject', Boolean(event.target.value.trim()) && event.target.value.trim().length <= 120) }} /></label><FieldError id="subject" errors={errors} />
        <label className="form-field" htmlFor="message">What happened *<textarea id="message" value={message} required rows={7} maxLength={2000} {...invalidProps('message', errors)} onChange={event => { setMessage(event.target.value); clearValidField(setErrors, 'message', Boolean(event.target.value.trim()) && event.target.value.trim().length <= 2000) }} /></label><FieldError id="message" errors={errors} />
        <p className="muted">Subject: up to 120 characters. Message: up to 2,000 characters. Attachments are unavailable.</p>
      </fieldset>
      <button className="primary-button" disabled={busy}>{busy ? 'Sending…' : 'Send request'}</button>
      {success && <button type="button" className="secondary-button" onClick={() => router.push('/profile/settings/support')}>See your requests</button>}
    </form>
  </AccountPage>
}
