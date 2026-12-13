'use client'
import { Suspense, useEffect, useRef, useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import AccountPage, { Feedback, SettingsAction, SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import Icon from '@/components/Icons'
import { VerificationBadges } from '@/components/VerificationBadges'
import { ErrorSummary, FieldError, invalidProps, ResourceState, requestError, useResource } from '@/app/profile/settings/_components'
import PaymentModal from '@/app/components/PaymentModal'
import { apiRequest } from '@/lib/apiClient'
import { validateMessage } from '@/lib/inputValidation'
import { money, offerCents, type Conversation } from '@/lib/rides'
import type { Badges } from '@/lib/verification'

const statusLabel = { accepted: 'Accepted', in_progress: 'In progress', completed: 'Completed', canceled: 'Canceled' } as const
const time = (value: string) => new Date(value).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

export default function MessagesPage() { return <Suspense fallback={<p role="status">Loading…</p>}><ConversationPage /></Suspense> }
function ConversationPage() {
  const { tripId } = useParams<{ tripId: string }>()
  const other = useSearchParams().get('with')
  const [page, setPage] = useState(0)
  const resource = useResource<Conversation & { hasMore: boolean; otherBadges?: Badges }>(`/api/rides/conversations/${encodeURIComponent(tripId)}?page=${page}${other ? `&with=${encodeURIComponent(other)}` : ''}`)
  const [message, setMessage] = useState('')
  const [amount, setAmount] = useState('')
  const [attempted, setAttempted] = useState<'message' | 'offer' | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [pay, setPay] = useState(false)
  const [confirm, setConfirm] = useState<'accept' | 'cancel' | null>(null)
  const composer = useRef<HTMLTextAreaElement>(null)
  const { poll } = resource
  // Auto-refresh while the conversation is open and visible (replaces the Refresh button).
  useEffect(() => {
    const timer = window.setInterval(() => { if (document.visibilityState === 'visible' && page === 0) void poll() }, 15000)
    return () => window.clearInterval(timer)
  }, [poll, page])
  const messageError = validateMessage(message)
  const cents = offerCents(amount)
  const errors: Record<string, string> = attempted === 'message' && messageError ? { message: messageError } : attempted === 'offer' && cents === null ? { amount: 'Enter a price of $1.00–$999.00 with up to two decimal places.' } : {}
  async function perform(path: string, payload: object, method = 'POST', completed = 'Saved.') {
    setBusy(true); setError(''); setSuccess('')
    try { await apiRequest(path, { method, body: JSON.stringify(payload) }); setSuccess(completed); setConfirm(null); await resource.refresh(); return true }
    catch (cause) { setError(requestError(cause)); return false } finally { setBusy(false) }
  }
  async function send(event: React.FormEvent) {
    event.preventDefault(); setAttempted('message')
    if (messageError || !resource.data) return
    if (await perform(`/api/rides/conversations/${tripId}`, { other_id: resource.data.other.id, content: message }, 'POST', 'Message sent.')) { setMessage(''); setAttempted(null) }
  }
  async function offer(event: React.FormEvent) {
    event.preventDefault(); setAttempted('offer')
    if (cents === null || !resource.data) return
    if (await perform('/api/rides/offers', { trip_id: tripId, other_id: resource.data.other.id, amount_cents: cents }, 'POST', 'Offer sent. The Rider can accept it.')) { setAttempted(null); setAmount('') }
  }
  // Riders cannot send offers yet, so Counteroffer starts a message with a price.
  function counteroffer() { setMessage('Could you do $'); window.setTimeout(() => composer.current?.focus(), 0) }
  const data = resource.data
  const pending = data && !data.ride ? data.offers.find(item => item.status === 'pending') : undefined
  // Hands-free rule: no typing for the Driver while the ride is in progress (Terms of Service, Section 8).
  const driverDriving = Boolean(data?.isDriver && data.ride?.status === 'in_progress')
  const route = data ? `${data.trip.origin || 'Driver availability'}${data.trip.destination ? ` → ${data.trip.destination}` : ''}` : ''
  return <AccountPage title={data?.other.full_name || 'Conversation'} back="/dms"><Feedback error={error} success={success} /><ResourceState {...resource} retry={resource.refresh}>
    {data && <>
      {(data.otherBadges?.idVerified || data.otherBadges?.driverVerified) && <p className="verify-header"><span className="sr-only">{data.other.full_name || 'This person'}: </span><VerificationBadges {...data.otherBadges} /></p>}
      <div className="thread-status"><span className="settings-row-text"><strong>{route}</strong><small>{data.ride ? `Agreed ${money(data.ride.amount_cents, data.ride.currency_code)} · terms locked` : data.trip.is_active ? 'Negotiating' : 'This post is closed'}</small></span><span className={`thread-badge${data.ride && data.ride.status !== 'canceled' ? ' ok' : ''}`}>{data.ride ? statusLabel[data.ride.status] : data.trip.is_active ? 'Negotiating' : 'Closed'}</span></div>

      {!data.ride && pending && <div className="offer-card">
        <span className="offer-label">{data.isDriver ? 'Your offer' : 'Driver offer'}</span>
        <span className="offer-amount">{money(pending.amount_cents, pending.currency_code)}</span>
        {!data.isDriver && <VerificationBadges {...data.otherBadges} />}
        {!data.isDriver && data.trip.is_active && (confirm === 'accept' ? <div className="offer-confirm"><p>Accept {money(pending.amount_cents, pending.currency_code)} and confirm this ride? The price is then locked.</p><div className="offer-actions"><button className="primary-button" disabled={busy} onClick={() => void perform('/api/rides/accept', { trip_id: tripId, offer_id: pending.id }, 'POST', 'Ride confirmed. The agreed price is locked.')}>{busy ? 'Confirming…' : 'Confirm ride'}</button><button className="secondary-button" disabled={busy} onClick={() => setConfirm(null)}>Not yet</button></div></div>
          : <div className="offer-actions"><button className="primary-button" disabled={busy} onClick={() => setConfirm('accept')}>Accept {money(pending.amount_cents, pending.currency_code)}</button><button className="secondary-button" disabled={busy} onClick={counteroffer}>Counteroffer</button></div>)}
      </div>}
      {!data.ride && data.isDriver && data.trip.is_active && <form className="offer-form" onSubmit={offer} noValidate><ErrorSummary errors={attempted === 'offer' ? errors : {}} /><div className="form-field"><label htmlFor="amount">{pending ? 'Send a new offer (USD)' : 'Your offer (USD)'}</label><div className="offer-row"><input id="amount" inputMode="decimal" placeholder="$18.00" value={amount} onChange={e => setAmount(e.target.value)} {...invalidProps('amount', errors)} /><button className="primary-button" disabled={busy}>Send offer</button></div><small>$1.00–$999.00. Send a message first to establish this conversation.</small><FieldError id="amount" errors={errors} /></div></form>}

      {data.ride && <SettingsGroup>
        {data.isDriver && data.ride.status === 'accepted' && <SettingsAction title="Start ride" description="When the Rider is on board" disabled={busy} onClick={() => void perform(`/api/rides/${data.ride!.id}`, { action: 'start' }, 'PATCH', 'Ride started.')} />}
        {data.isDriver && data.ride.status === 'in_progress' && <SettingsAction title="Complete ride" description="Confirm the Rider was dropped off" disabled={busy} onClick={() => void perform(`/api/rides/${data.ride!.id}`, { action: 'complete' }, 'PATCH', 'Ride completed.')} />}
        {!data.isDriver && data.ride.status !== 'canceled' && <SettingsAction title="Payment" description="Confirm your card for this ride" disabled={busy} onClick={() => setPay(true)} />}
        <SettingsLink href="/profile/settings/ride-history" title="Ride history and review" />
        {data.ride.status === 'accepted' && (confirm === 'cancel' ? <>
          <SettingsInfo title="Cancel this accepted ride?" description="Cancellation rules in the Terms of Service apply." />
          <SettingsAction title={busy ? 'Canceling…' : 'Confirm cancellation'} danger disabled={busy} onClick={() => void perform(`/api/rides/${data.ride!.id}`, { action: 'cancel' }, 'PATCH', 'Ride canceled.')} />
          <SettingsAction title="Keep ride" disabled={busy} onClick={() => setConfirm(null)} />
        </> : <SettingsAction title="Cancel ride" danger disabled={busy} onClick={() => setConfirm('cancel')} />)}
      </SettingsGroup>}

      <section className="chat" aria-label="Messages">
        {data.hasMore && <button type="button" className="linklike chat-older" onClick={() => setPage(page + 1)}>Older messages</button>}
        {data.messages.length === 0 && <p className="muted chat-empty">No messages yet. Say hello to start.</p>}
        {[...data.messages].reverse().map(item => <div key={item.id} className={`bubble ${item.sender_id === data.userId ? 'mine' : 'theirs'}`}><p>{item.content}</p><time dateTime={item.created_at}>{time(item.created_at)}</time></div>)}
        {page > 0 && <button type="button" className="linklike chat-older" onClick={() => setPage(page - 1)}>Newer messages</button>}
      </section>

      {driverDriving ? <p className="status-note"><strong>Typing is off during the ride.</strong> Texting of any kind is against Seatbelt policy while driving. Voice replies are coming soon.</p>
        : <form className="composer" onSubmit={send} noValidate><ErrorSummary errors={attempted === 'message' ? errors : {}} />
          <div className="composer-row"><label htmlFor="message" className="sr-only">Message, up to 140 characters</label><textarea ref={composer} id="message" rows={1} placeholder="Message" value={message} onChange={e => setMessage(e.target.value)} {...invalidProps('message', errors)} /><button className="composer-send" disabled={busy} aria-label={busy ? 'Sending' : 'Send message'}><Icon name="send" /></button></div>
          <FieldError id="message" errors={errors} />
        </form>}
      {pay && data.ride && <PaymentModal rideId={data.ride.id} onCancel={() => setPay(false)} onSuccess={() => { setPay(false); setSuccess('Payment confirmed.'); void resource.refresh() }} />}
    </>}
  </ResourceState></AccountPage>
}
