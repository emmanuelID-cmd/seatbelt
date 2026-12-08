'use client'

import { useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import AccountPage, { Feedback } from '@/components/AccountPage'
import { apiRequest } from '@/lib/apiClient'
import { orderIssues, reasonsFor, requestTypes, SAFETY_REASONS, standardMessage, UNRECOGNIZED_CHARGE, type OrderIssue, type RequestType } from '@/lib/supportReasons'
import { ErrorSummary, FieldError, clearValidField, invalidProps, requestError, useAccount, useResource, type FieldErrors } from '../../_components'
import { orderOf, ticketNumber, type Ticket } from '../_tickets'

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const noSubscribe = () => () => undefined
const LIMITS = { subject: 100, details: 1800, order: 60 }

/** Characters used / characters allowed, at the bottom right of a field. */
function Count({ value, max }: { value: string; max: number }) {
  return <small className={`char-count${value.length > max ? ' over' : ''}`} aria-live="polite">{value.length}/{max.toLocaleString()}</small>
}

// One New request form at every entry point: Support, Ride history and Privacy prefill it with
// ?type=, ?issue=, ?ride= and ?order=.
export default function NewRequestPage() {
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => '')
  const params = new URLSearchParams(search)
  const type = (Object.hasOwn(requestTypes, params.get('type') || '') ? params.get('type') : 'order') as RequestType
  const issue = (Object.hasOwn(orderIssues, params.get('issue') || '') ? params.get('issue') : 'refund') as OrderIssue
  const ride = uuid.test(params.get('ride') || '') ? params.get('ride') : null
  const order = (params.get('order') || (ride ? `Ride ${ride.slice(0, 8)}` : '')).slice(0, LIMITS.order)
  const account = useAccount()
  const role: 'rider' | 'driver' = params.get('role') === 'driver' || (!params.get('role') && account.data?.profile.last_session_mode === 'driver') ? 'driver' : 'rider'
  return <RequestForm key={search + role} initialType={type} initialIssue={issue} ride={ride} initialOrder={order} role={role} />
}

function RequestForm({ initialType, initialIssue, ride, initialOrder, role }: { initialType: RequestType; initialIssue: OrderIssue; ride: string | null; initialOrder: string; role: 'rider' | 'driver' }) {
  const existing = useResource<{ tickets: Ticket[] }>('/api/support')
  const [type, setType] = useState<RequestType>(initialType)
  const [issue, setIssue] = useState<OrderIssue>(initialIssue)
  const [reason, setReason] = useState('')
  const [order, setOrder] = useState(initialOrder)
  const [subject, setSubject] = useState('')
  // Standard message until the member edits it; edits are never overwritten.
  const [customDetails, setCustomDetails] = useState<string | null>(null)
  const [errors, setErrors] = useState<FieldErrors>({}), [error, setError] = useState(''), [busy, setBusy] = useState(false)
  const [sent, setSent] = useState<{ id: string; type: RequestType; issue: OrderIssue; order: string } | null>(null)
  const orderIssue = type === 'order'
  const reasons = orderIssue ? reasonsFor(issue, role) : []
  const details = customDetails ?? (orderIssue && reason ? standardMessage(issue, reason, order) : '')
  const orderRequired = orderIssue && reason !== UNRECOGNIZED_CHARGE
  const safety = orderIssue && SAFETY_REASONS.has(reason)
  // One refund case per order: link to an open case instead of opening a duplicate.
  const duplicate = orderIssue && issue === 'refund' && order.trim() ? existing.data?.tickets.find(ticket => ['open', 'in_review'].includes(ticket.status) && ticket.category === 'payment' && (orderOf(ticket) || '').toLowerCase() === order.trim().toLowerCase()) : undefined

  function validate(): FieldErrors {
    const next: FieldErrors = {}
    if (orderIssue && !reason) next.reason = 'Choose a reason from the list.'
    if (orderRequired && !order.trim()) next.order = 'Enter the Order # for this ride (up to 60 characters).'
    if (order.trim().length > LIMITS.order) next.order = 'Keep the Order # within 60 characters.'
    if (!subject.trim()) next.subject = 'Enter a subject (1–100 characters).'
    else if (subject.trim().length > LIMITS.subject) next.subject = 'Keep the subject within 100 characters.'
    if (!details.trim()) next.details = 'Enter the details (1–1,800 characters).'
    else if (details.trim().length > LIMITS.details) next.details = 'Keep the details within 1,800 characters.'
    if (duplicate) next.order = `You already have an open refund request for this order (#${ticketNumber(duplicate.id)}).`
    return next
  }
  function update(field: string, valid: boolean) { clearValidField(setErrors, field, valid) }
  async function submit() {
    setError('')
    const next = validate(); setErrors(next)
    if (Object.keys(next).length) return
    const label = orderIssue ? `${requestTypes.order.title} · ${orderIssues[issue].title}` : requestTypes[type].title
    const message = [details.trim(), orderIssue ? `Reason: ${reason}` : '', order.trim() ? `Order: ${order.trim()}` : '', ride ? `Ride reference: ${ride}` : ''].filter(Boolean).join('\n\n')
    setBusy(true)
    try {
      const result = await apiRequest<{ id: string }>('/api/support', { method: 'POST', body: JSON.stringify({ category: orderIssue ? orderIssues[issue].category : requestTypes[type].category, subject: `${label}: ${subject.trim()}`.slice(0, 120), message: message.slice(0, 2000) }) })
      setSent({ id: result.id, type, issue, order: order.trim() })
    } catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }

  if (sent) return <AccountPage title="Request sent" back="/profile/settings/support">
    <p className="success-message" role="status">Your request is saved. We’ll post updates in your Tickets inbox.</p>
    <p><Link className="primary-button" href={`/profile/settings/support/tickets/${sent.id}`}>Open ticket</Link><Link className="secondary-button" href="/profile/settings/support/tickets">View tickets</Link></p>
    {sent.type === 'order' && sent.issue === 'complaint' && <p className="status-note">Did this also affect the fare? <Link href={`/profile/settings/support/new?type=order&issue=refund${ride ? `&ride=${ride}` : ''}${sent.order ? `&order=${encodeURIComponent(sent.order)}` : ''}`}>Request a refund for this order</Link>. The complaint and the refund are decided separately.</p>}
  </AccountPage>

  return <AccountPage title="New request" back="/profile/settings/support">
    <form className="panel support-form" noValidate onSubmit={event => { event.preventDefault(); void submit() }}>
      <ErrorSummary errors={errors} /><Feedback error={error} />
      <label className="form-field" htmlFor="request-type">Request type *<select id="request-type" value={type} disabled={busy} onChange={event => { setType(event.target.value as RequestType); setReason(''); setCustomDetails(null); setErrors({}) }}>{Object.entries(requestTypes).map(([key, value]) => <option key={key} value={key}>{value.title}</option>)}</select></label>
      {orderIssue && <>
        <label className="form-field" htmlFor="issue">Issue *<select id="issue" value={issue} disabled={busy} onChange={event => { setIssue(event.target.value as OrderIssue); setReason(''); update('reason', false) }}>{Object.entries(orderIssues).map(([key, value]) => <option key={key} value={key}>{value.title}</option>)}</select></label>
        <label className="form-field" htmlFor="reason">Reason *{issue === 'cancel' || issue === 'lost' ? ` (as ${role === 'driver' ? 'Driver' : 'Rider'})` : ''}<select id="reason" value={reason} disabled={busy} {...invalidProps('reason', errors)} onChange={event => { setReason(event.target.value); update('reason', Boolean(event.target.value)) }}><option value="">Choose a reason</option>{reasons.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
        <FieldError id="reason" errors={errors} />
        {safety && <p className="form-error-summary" role="alert"><strong>If you’re in danger, call 911 now.</strong> Then send this report so Seatbelt can review it.</p>}
        {issue === 'cancel' && <p className="settings-hint">For an active ride, the Cancel control in the ride conversation is quickest. Applicable cancellation terms apply.</p>}
        <div className="form-field counted"><label htmlFor="order">Order #{orderRequired ? ' *' : ' (not needed for an unrecognized charge)'}</label><input id="order" value={order} placeholder="SB-1042" disabled={busy} {...invalidProps('order', errors)} onChange={event => { setOrder(event.target.value); update('order', (!orderRequired || Boolean(event.target.value.trim())) && event.target.value.trim().length <= LIMITS.order) }} /><Count value={order} max={LIMITS.order} /></div>
        <FieldError id="order" errors={errors} />
        {duplicate && <p className="status-note">An open refund request already covers this order. <Link href={`/profile/settings/support/tickets/${duplicate.id}`}>Open #{ticketNumber(duplicate.id)}</Link> to follow it.</p>}
      </>}
      <div className="form-field counted"><label htmlFor="subject">Subject *</label><input id="subject" value={subject} disabled={busy} {...invalidProps('subject', errors)} onChange={event => { setSubject(event.target.value); update('subject', Boolean(event.target.value.trim()) && event.target.value.trim().length <= LIMITS.subject) }} /><Count value={subject} max={LIMITS.subject} /></div>
      <FieldError id="subject" errors={errors} />
      <div className="form-field counted"><label htmlFor="details">Details *{orderIssue && reason && customDetails === null ? <span className="muted"> · standard message, edit or accept</span> : ''}</label><textarea id="details" rows={6} value={details} disabled={busy} {...invalidProps('details', errors)} onChange={event => { setCustomDetails(event.target.value); update('details', Boolean(event.target.value.trim()) && event.target.value.trim().length <= LIMITS.details) }} /><Count value={details} max={LIMITS.details} /></div>
      <FieldError id="details" errors={errors} />
      <p className="muted">Don’t include passwords, full card numbers or ID images. Attachments are unavailable.</p>
      <button className="primary-button" disabled={busy}>{busy ? 'Sending…' : 'Submit request'}</button>
    </form>
  </AccountPage>
}
