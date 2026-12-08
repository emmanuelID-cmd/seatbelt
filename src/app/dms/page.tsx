'use client'
import { useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import AccountPage, { SettingsInfo } from '@/components/AccountPage'
import HeaderBell from '@/components/HeaderBell'
import { ResourceState, useResource } from '@/app/profile/settings/_components'

type Thread = { id: string; trip_id: string; other_id: string; other_name: string; content: string; created_at: string; trip: { origin: string | null; destination: string | null } | null }
const noSubscribe = () => () => undefined
const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]?.toUpperCase()).join('') || '?'
const ago = (value: string) => { const minutes = Math.round((Date.now() - Date.parse(value)) / 60000); return minutes < 60 ? `${Math.max(1, minutes)}m` : minutes < 1440 ? `${Math.round(minutes / 60)}h` : new Date(value).toLocaleDateString([], { month: 'short', day: 'numeric' }) }

export default function DMsPage() {
  const [page, setPage] = useState(0)
  // ?post=<tripId> (from Feed > My posts > View conversations) shows only that post's conversations.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => '')
  const post = new URLSearchParams(search).get('post')
  const [showAll, setShowAll] = useState(false)
  const filter = post && !showAll ? post : null
  const resource = useResource<{ conversations: Thread[]; hasMore: boolean }>(`/api/rides/conversations?page=${page}${filter ? `&trip=${encodeURIComponent(filter)}` : ''}`)
  const threads = (resource.data?.conversations || []).filter(thread => !filter || thread.trip_id === filter)
  const filteredRoute = filter && threads[0]?.trip ? `${threads[0].trip.origin || 'Your post'}${threads[0].trip.destination ? ` → ${threads[0].trip.destination}` : ''}` : 'Your post'
  return <AccountPage title="Messages" showBack={false} action={<HeaderBell />}><ResourceState {...resource} retry={resource.refresh}>
    {filter && <div className="filter-chip"><span><strong>{filteredRoute}</strong><small>{threads.length} conversation{threads.length === 1 ? '' : 's'} about this post</small></span><button type="button" aria-label="Show all conversations" onClick={() => { setShowAll(true); window.history.replaceState(null, '', '/dms') }}>✕</button></div>}
    {threads.length === 0 ? <div className="settings-list"><SettingsInfo title={filter ? 'No conversations about this post yet' : 'No conversations yet'} description={filter ? 'Offers and messages appear here.' : 'Open a post in the Feed to send a message.'} /></div>
      : <div className="settings-list" style={{ marginBottom: 20 }}>{threads.map(thread => <Link className="settings-link thread-row" key={`${thread.trip_id}:${thread.other_id}`} href={`/messages/${thread.trip_id}?with=${thread.other_id}`}>
        <span className="thread-initials" aria-hidden="true">{initials(thread.other_name)}</span>
        <span className="settings-row-text"><strong>{thread.other_name}</strong><small>{thread.trip?.origin || 'Driver availability'}{thread.trip?.destination ? ` → ${thread.trip.destination}` : ''}</small><small className="thread-preview">{thread.content}</small></span>
        <span className="settings-row-end"><span className="settings-value">{ago(thread.created_at)}</span><span className="settings-mark" aria-hidden="true">›</span></span>
      </Link>)}</div>}
    <p className="settings-hint">Each conversation is private to its two participants.</p>
    <div className="button-row">{page > 0 && <button className="secondary-button" onClick={() => setPage(page - 1)}>Newer messages</button>}{resource.data?.hasMore && <button className="secondary-button" onClick={() => setPage(page + 1)}>Older messages</button>}</div>
  </ResourceState></AccountPage>
}
