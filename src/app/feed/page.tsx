'use client'
import Link from 'next/link'
import { useState } from 'react'
import AccountPage, { Feedback, SegmentedControl, SettingsAction, SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import { ResourceState, requestError, useResource } from '@/app/profile/settings/_components'
import { VerificationBadges } from '@/components/VerificationBadges'
import { apiRequest } from '@/lib/apiClient'
import type { Trip } from '@/lib/supabase'
import { money, type RideSession } from '@/lib/rides'
import type { Badges } from '@/lib/verification'

const route = (trip: Trip) => trip.origin ? `${trip.origin}${trip.destination ? ` → ${trip.destination}` : ''}` : 'Available now'
const when = (trip: Trip) => trip.departure_time ? new Date(trip.departure_time).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Now'
const seats = (trip: Trip) => `${trip.seats_available} seat${trip.seats_available === 1 ? '' : 's'}`
const estimate = (trip: Trip) => trip.price_min != null && trip.price_max != null ? `Estimated ${money(Number(trip.price_min) * 100, 'USD')}–${money(Number(trip.price_max) * 100, 'USD')}` : ''

// The page stays "Feed"; Browse | My posts switches only the list underneath.
export default function FeedPage() {
  const [view, setView] = useState<'browse' | 'mine'>('browse')
  const [open, setOpen] = useState<string | null>(null)
  const [confirmClose, setConfirmClose] = useState<string | null>(null)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const mine = view === 'mine'
  const resource = useResource<{ trips: (Trip & { poster_badges?: Badges })[]; session: RideSession }>(`/api/rides/posts?mine=${mine}`)
  async function close(id: string) {
    setBusy(id); setError('')
    try { await apiRequest(`/api/rides/posts/${id}`, { method: 'DELETE' }); setConfirmClose(null); setOpen(null); await resource.refresh() }
    catch (cause) { setError(requestError(cause)) } finally { setBusy('') }
  }
  const driverMode = resource.data?.session.mode === 'driver'
  return <AccountPage title="Feed" showBack={false}>
    <SegmentedControl label="Show" name="feed-view" value={view} onChange={next => { setView(next); setOpen(null); setConfirmClose(null) }} options={[{ value: 'browse', label: 'Browse' }, { value: 'mine', label: 'My posts' }]} />
    <Feedback error={error} />
    <ResourceState {...resource} retry={resource.refresh}>
      {resource.data?.trips.length === 0 && <SettingsGroup>
        <SettingsInfo title={mine ? 'You have no open posts' : driverMode ? 'No Rider requests right now' : 'No Driver posts right now'} />
        <SettingsLink href="/post" title={mine ? 'Post a ride' : 'Post your own'} />
      </SettingsGroup>}
      {!mine && !!resource.data?.trips.length && <SettingsGroup title={driverMode ? 'Rider requests' : 'Drivers posting'}>
        {/* Same whole-row link markup as SettingsLink, with the poster's server-verified badges beside the name. */}
        {resource.data.trips.map(trip => <Link key={trip.id} href={`/messages/${trip.id}`} className="settings-link"><span className="settings-row-text"><strong>{trip.poster_name || (trip.post_type === 'driver' ? 'Driver' : 'Rider')}</strong><VerificationBadges {...trip.poster_badges} /><small>{[route(trip), when(trip), seats(trip), estimate(trip)].filter(Boolean).join(' · ')}</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">›</span></span></Link>)}
      </SettingsGroup>}
      {mine && !!resource.data?.trips.length && <div className="settings-list" style={{ marginBottom: 20 }}>{resource.data.trips.map(trip => <details key={trip.id} className="settings-disclosure" open={open === trip.id} onToggle={event => { if ((event.target as HTMLDetailsElement).open) setOpen(trip.id); else if (open === trip.id) setOpen(null) }}>
        <summary className="settings-link"><span className="settings-row-text"><strong>{route(trip)}</strong><small>{[when(trip), seats(trip), estimate(trip)].filter(Boolean).join(' · ')}</small></span><span className="settings-row-end"><span className="settings-value">{trip.offer_count ? `${trip.offer_count} offer${trip.offer_count === 1 ? '' : 's'}` : 'Open'}</span><span className="settings-mark" aria-hidden="true">▾</span></span></summary>
        <div className="settings-disclosure-body"><SettingsGroup>
          <SettingsLink href={`/post?edit=${trip.id}`} title="Edit post" />
          <SettingsLink href={`/dms?post=${trip.id}`} title="View conversations" description={trip.offer_count ? `${trip.offer_count} offer${trip.offer_count === 1 ? '' : 's'} waiting` : 'Messages about this post'} />
          {confirmClose === trip.id ? <>
            <SettingsInfo title="Close this post?" description="Pending offers will no longer be available." />
            <SettingsAction title={busy === trip.id ? 'Closing…' : 'Close post'} danger disabled={busy === trip.id} onClick={() => void close(trip.id)} />
            <SettingsAction title="Keep post" disabled={busy === trip.id} onClick={() => setConfirmClose(null)} />
          </> : <SettingsAction title="Close post" danger onClick={() => setConfirmClose(trip.id)} />}
        </SettingsGroup></div>
      </details>)}</div>}
    </ResourceState>
  </AccountPage>
}
