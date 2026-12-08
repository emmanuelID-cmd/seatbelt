'use client'
import { useState } from 'react'
import Link from 'next/link'
import AccountPage, { Feedback, SettingsAction, SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import { ErrorSummary, FieldError, invalidProps, ResourceState, requestError, useResource } from '../_components'
import { apiRequest } from '@/lib/apiClient'
import { money, type Ride, type RideSession } from '@/lib/rides'

const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || ''
const statusLabel: Record<Ride['status'], string> = { accepted: 'Accepted', in_progress: 'In progress', completed: 'Completed', canceled: 'Canceled' }
const when = (value: string) => new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
const span = (from: string, to: string) => { const minutes = Math.max(0, Math.round((Date.parse(to) - Date.parse(from)) / 60000)); return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min` }

/** Reads [lng, lat] pairs or {lng|longitude, lat|latitude} objects from stored route data. */
function routePoints(value: unknown): [number, number][] {
  if (!Array.isArray(value)) return []
  const points = value.map(point => {
    if (Array.isArray(point) && point.length >= 2) return [Number(point[0]), Number(point[1])]
    if (point && typeof point === 'object') { const p = point as Record<string, unknown>; return [Number(p.lng ?? p.longitude), Number(p.lat ?? p.latitude)] }
    return [NaN, NaN]
  }).filter(([lng, lat]) => Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng) <= 180 && Math.abs(lat) <= 90) as [number, number][]
  const step = Math.max(1, Math.ceil(points.length / 60))
  return points.filter((_, index) => index % step === 0 || index === points.length - 1)
}

/** Opt-in static map: nothing is sent to Mapbox until the person asks to see it. */
function RideMap({ ride }: { ride: Ride }) {
  const [show, setShow] = useState(false)
  const points = routePoints(ride.route_coordinates)
  if (points.length < 2) return <div className="ride-map"><p className="muted">A route map isn&apos;t available for this ride. Seatbelt hasn&apos;t recorded its route.</p></div>
  if (!mapboxToken.startsWith('pk.')) return <div className="ride-map"><p className="muted">The route map is unavailable because Mapbox is not configured.</p></div>
  if (!show) return <div className="ride-map"><p className="muted">Showing the map sends this ride&apos;s route and your network address to Mapbox.</p><p><button type="button" className="secondary-button" onClick={() => setShow(true)}>Show route map</button></p></div>
  const round = ([lng, lat]: [number, number]) => `${lng.toFixed(5)},${lat.toFixed(5)}`
  const line = encodeURIComponent(JSON.stringify({ type: 'Feature', properties: { stroke: '#c8b86a', 'stroke-width': 4 }, geometry: { type: 'LineString', coordinates: points.map(([lng, lat]) => [Number(lng.toFixed(5)), Number(lat.toFixed(5))]) } }))
  const source = `https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/geojson(${line}),pin-s-a+c8b86a(${round(points[0])}),pin-s-b+c8b86a(${round(points[points.length - 1])})/auto/640x360?padding=40&access_token=${encodeURIComponent(mapboxToken)}`
  // eslint-disable-next-line @next/next/no-img-element -- a direct image keeps Mapbox attribution and avoids server caching of a route-derived image.
  return <div className="ride-map"><img src={source} alt="Map of this ride's route from pickup (A) to drop-off (B)" width={640} height={360} /></div>
}

function Timeline({ ride }: { ride: Ride }) {
  const steps: { label: string; at: string; note?: string }[] = [{ label: 'Ride accepted', at: ride.created_at }]
  if (ride.started_at) steps.push({ label: 'Departed from pickup', at: ride.started_at, note: `Waited ${span(ride.created_at, ride.started_at)} for pickup` })
  if (ride.completed_at) steps.push({ label: 'Arrived at drop-off', at: ride.completed_at, note: ride.started_at ? `En route ${span(ride.started_at, ride.completed_at)}` : undefined })
  if (ride.canceled_at) steps.push({ label: 'Ride canceled', at: ride.canceled_at })
  return <>
    <ol className="ride-timeline">{steps.map(step => <li key={step.label}><strong>{step.label}</strong><time dateTime={step.at}>{when(step.at)}</time>{step.note && <small className="muted">{step.note}</small>}</li>)}</ol>
    <p className="muted">Stops and intermittent waiting time aren&apos;t recorded yet.</p>
  </>
}

function RideDetail({ ride, role, refresh }: { ride: Ride; role: 'rider' | 'driver'; refresh: () => Promise<unknown> }) {
  const [confirmCancel, setConfirmCancel] = useState(false)
  const [busy, setBusy] = useState(false), [error, setError] = useState('')
  async function cancel() {
    setBusy(true); setError('')
    try { await apiRequest(`/api/rides/${ride.id}`, { method: 'PATCH', body: JSON.stringify({ action: 'cancel' }) }); await refresh() }
    catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  const other = role === 'driver' ? ride.rider_id : ride.driver_id
  return <div className="settings-disclosure-body">
    <RideMap ride={ride} />
    <Timeline ride={ride} />
    <SettingsGroup title="Payment">
      <SettingsInfo title="Ride price" value={money(ride.amount_cents, ride.currency_code)} />
      {ride.distance_meters !== null && <SettingsInfo title="Verified distance" value={`${(ride.distance_meters / 1000).toFixed(2)} km`} />}
    </SettingsGroup>
    <Feedback error={error} />
    <SettingsGroup title="This ride">
      <SettingsLink href={`/messages/${ride.trip_id}?with=${other}`} title="Open ride conversation" />
      {ride.status === 'accepted' && (confirmCancel ? <>
        <SettingsInfo title="Cancel this ride?" description="Cancellation rules in the Terms of Service apply." />
        <SettingsAction title={busy ? 'Canceling…' : 'Confirm cancellation'} danger disabled={busy} onClick={() => void cancel()} />
        <SettingsAction title="Keep ride" disabled={busy} onClick={() => setConfirmCancel(false)} />
      </> : <SettingsAction title="Cancel ride" danger onClick={() => setConfirmCancel(true)} />)}
      <SettingsLink href={`/profile/settings/support/new?type=order&issue=complaint&ride=${ride.id}&role=${role}`} title="File a complaint" description="Report a problem with this ride" />
      <SettingsLink href={`/profile/settings/support/new?type=order&issue=refund&ride=${ride.id}&role=${role}`} title="Request a refund" description="Dispute the charge for this ride" />
    </SettingsGroup>
    {ride.status === 'completed' && (ride.reviewed ? <p className="status-note">Your review was saved.</p> : <ReviewForm ride={ride} refresh={refresh} />)}
  </div>
}

type HistoryPage = { rides: Ride[]; session: RideSession; hasMore: boolean }

// One list of every ride, as Rider and as Driver, newest first; each ride is labelled with the role.
export function History() {
  const [recent, setRecent] = useState(true)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [query, setQuery] = useState('recent=true')
  const [page, setPage] = useState(0)
  const [attempted, setAttempted] = useState(false)
  const today = new Date().toISOString().slice(0, 10)
  const errors: Record<string, string> = {}
  if (attempted && !recent) {
    if (from > today) errors.from = 'Start date cannot be in the future.'
    if (to > today) errors.to = 'End date cannot be in the future.'
    if (from && to && from > to) errors.to = 'End date must be on or after start date.'
  }
  const rider = useResource<HistoryPage>(`/api/rides?role=rider&${query}&page=${page}`)
  const accountRole = rider.data?.session.accountRole
  const driverAccount = accountRole === 'driver' || accountRole === 'both'
  const driver = useResource<HistoryPage>(driverAccount ? `/api/rides?role=driver&${query}&page=${page}` : null)
  function filter(event: React.FormEvent) {
    event.preventDefault(); setAttempted(true)
    if (!recent && (from > today || to > today || (from && to && from > to))) return
    setPage(0); setQuery(recent ? 'recent=true' : `from=${from}&to=${to}`)
  }
  async function refresh() { await Promise.all([rider.refresh(), driverAccount ? driver.refresh() : null]) }
  const rides = [
    ...(rider.data?.rides || []).map(ride => ({ ride, role: 'rider' as const })),
    ...(driver.data?.rides || []).map(ride => ({ ride, role: 'driver' as const })),
  ].sort((a, b) => Date.parse(b.ride.created_at) - Date.parse(a.ride.created_at))
  const hasMore = Boolean(rider.data?.hasMore || driver.data?.hasMore)
  const loading = rider.loading || driver.loading
  const error = rider.error || driver.error
  return <AccountPage title="Ride history">
    <details className="settings-disclosure settings-list" style={{ marginBottom: 20 }}><summary className="settings-link"><span className="settings-row-text"><strong>Filter by date</strong><small>{recent ? 'Showing your most recent rides' : `${from || 'Any'} to ${to || 'today'}`}</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">▾</span></span></summary>
      <form className="settings-disclosure-body" onSubmit={filter} noValidate><ErrorSummary errors={errors} /><label className="form-field" style={{ flexDirection: 'row', alignItems: 'center' }}><input type="checkbox" checked={recent} onChange={e => setRecent(e.target.checked)} /> Most recent rides</label>
        {!recent && <div className="two-column">{[{ id: 'from', label: 'Start date', value: from, set: setFrom }, { id: 'to', label: 'End date', value: to, set: setTo }].map(field => <div className="form-field" key={field.id}><label htmlFor={field.id}>{field.label}</label><input id={field.id} type="date" max={today} value={field.value} onChange={e => field.set(e.target.value)} {...invalidProps(field.id, errors)} /><FieldError id={field.id} errors={errors} /></div>)}</div>}
        <p className="muted">Dates filter when rides were accepted (UTC).</p>
        <button className="primary-button">Apply dates</button>
      </form>
    </details>
    <ResourceState loading={loading} error={error} retry={refresh}>
      {rides.length === 0 && <p className="status-note">No rides found for these dates.</p>}
      {rides.length > 0 && <div className="settings-list" style={{ marginBottom: 20 }}>{rides.map(({ ride, role }) => <details className="settings-disclosure" key={`${role}-${ride.id}`}>
        <summary className="settings-link"><span className="settings-row-text"><strong>{ride.trip?.origin || 'Ride'}{ride.trip?.destination ? ` → ${ride.trip.destination}` : ''}</strong><small>{role === 'driver' ? 'As Driver' : 'As Rider'} · {when(ride.created_at)} · {statusLabel[ride.status]}</small></span><span className="settings-row-end"><span className="settings-value">{money(ride.amount_cents, ride.currency_code)}</span><span className="settings-mark" aria-hidden="true">▾</span></span></summary>
        <RideDetail ride={ride} role={role} refresh={refresh} />
      </details>)}</div>}
      <div className="button-row">{page > 0 && <button className="secondary-button" onClick={() => setPage(page - 1)}>Newer rides</button>}{hasMore && <button className="secondary-button" onClick={() => setPage(page + 1)}>Older rides</button>}</div>
    </ResourceState>
    <p className="muted">Distance appears when verified trip data is available. Completed rides can receive one optional review from each participant. Tips aren&apos;t available yet.</p>
    <p><Link href="/profile/settings/reviews">Reviews you received</Link></p>
  </AccountPage>
}
function ReviewForm({ ride, refresh }: { ride: Ride; refresh: () => Promise<unknown> }) {
  const [open, setOpen] = useState(false)
  const [rating, setRating] = useState('')
  const [comment, setComment] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const ratingId = `rating-${ride.id}`, commentId = `comment-${ride.id}`
  const errors: Record<string, string> = {}
  if (attempted && !/^[1-5]$/.test(rating)) errors[ratingId] = 'Choose a rating from 1 to 5.'
  if (attempted && Array.from(comment).length > 1000) errors[commentId] = 'Keep your comment within 1,000 characters.'
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setAttempted(true)
    if (!/^[1-5]$/.test(rating) || Array.from(comment).length > 1000) return
    setBusy(true); setError('')
    try { await apiRequest('/api/reviews', { method: 'POST', body: JSON.stringify({ ride_id: ride.id, rating: Number(rating), comment, anonymous }) }); await refresh() }
    catch (cause) { setError(requestError(cause)) } finally { setBusy(false) }
  }
  if (!open) return <SettingsGroup><SettingsAction title="Leave an optional review" onClick={() => setOpen(true)} /></SettingsGroup>
  return <form onSubmit={submit} noValidate><h3>Review the other participant</h3><p className="status-note">Only the reviewed account can see this review. Anonymous reviews hide your name; your wording may still identify you.</p><ErrorSummary errors={errors} /><Feedback error={error} /><div className="form-field"><label htmlFor={ratingId}>Rating</label><select id={ratingId} value={rating} onChange={e => setRating(e.target.value)} {...invalidProps(ratingId, errors)}><option value="">Choose a rating</option>{[1, 2, 3, 4, 5].map(value => <option key={value} value={value}>{value} / 5</option>)}</select><FieldError id={ratingId} errors={errors} /></div><div className="form-field"><label htmlFor={commentId}>Comment (optional, up to 1,000 characters)</label><textarea id={commentId} value={comment} onChange={e => setComment(e.target.value)} {...invalidProps(commentId, errors)} /><FieldError id={commentId} errors={errors} /></div><label><input type="checkbox" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} /> Hide my name</label><div className="button-row"><button className="primary-button" disabled={busy}>{busy ? 'Saving…' : 'Submit review'}</button><button type="button" className="secondary-button" disabled={busy} onClick={() => setOpen(false)}>Cancel</button></div></form>
}
