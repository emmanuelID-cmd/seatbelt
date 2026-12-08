'use client'
import { useEffect, useState } from 'react'
import AccountPage, { Feedback, SettingsAction, SettingsGroup, SettingsLink } from '@/components/AccountPage'
import { apiRequest } from '@/lib/apiClient'

type Notice = { id: string; title: string; body: string; category: string; created_at: string; read_at: string | null }
const when = (value: string) => new Date(value).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

// Each notice is one whole row; opening it marks it read. One Mark all as read replaces per-notice buttons.
export default function NotificationsPage() {
  const [newIds, setNewIds] = useState<Set<string>>(new Set())
  const [items, setItems] = useState<Notice[]>([]), [busy, setBusy] = useState(true), [marking, setMarking] = useState(false), [error, setError] = useState('')
  useEffect(() => {
    let live = true
    void apiRequest<{ items: Notice[] }>('/api/notifications').then(data => { if (live) { setItems(data.items); setNewIds(new Set(data.items.filter(item => !item.read_at).map(item => item.id))) } }).catch(e => { if (live) setError(e instanceof Error ? e.message : 'Notifications unavailable.') }).finally(() => { if (live) setBusy(false) })
    return () => { live = false }
  }, [])
  async function open(item: Notice) {
    if (item.read_at) return
    setItems(current => current.map(notice => notice.id === item.id ? { ...notice, read_at: new Date().toISOString() } : notice))
    try { await apiRequest('/api/notifications', { method: 'PATCH', body: JSON.stringify({ id: item.id }) }) }
    catch (e) { setItems(current => current.map(notice => notice.id === item.id ? { ...notice, read_at: null } : notice)); setError(e instanceof Error ? e.message : 'Notification unavailable.') }
  }
  async function markAll() {
    setMarking(true); setError('')
    try { await apiRequest('/api/notifications', { method: 'PATCH', body: JSON.stringify({ all: true }) }); setItems(current => current.map(notice => notice.read_at ? notice : { ...notice, read_at: new Date().toISOString() })) }
    catch (e) { setError(e instanceof Error ? e.message : 'Notifications unavailable.') } finally { setMarking(false) }
  }
  // Grouped by state at load, so an opened notice stays in place while it is read.
  const fresh = items.filter(item => newIds.has(item.id)), earlier = items.filter(item => !newIds.has(item.id))
  const unreadCount = items.filter(item => !item.read_at).length
  const row = (item: Notice) => <details key={item.id} className="settings-disclosure" onToggle={event => { if ((event.target as HTMLDetailsElement).open) void open(item) }}>
    <summary className="settings-link notice-row"><span className={`notice-dot${item.read_at ? ' read' : ''}`} aria-hidden="true" /><span className="settings-row-text"><strong>{item.title}</strong><small className="thread-preview">{item.body}</small></span><span className="settings-row-end"><span className="settings-value">{when(item.created_at)}</span><span className="settings-mark" aria-hidden="true">▾</span></span><span className="sr-only">{item.read_at ? 'Read' : 'Unread'}</span></summary>
    <div className="settings-disclosure-body"><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{item.body}</p></div>
  </details>
  return <AccountPage title="Notifications" back="/profile"><Feedback error={error} />
    {busy ? <p role="status" className="status-note"><span className="loading-indicator" />Loading…</p> : !error && items.length === 0 ? <p className="status-note">No notifications yet.</p> : <>
      {unreadCount > 0 && <SettingsGroup><SettingsAction title={marking ? 'Marking…' : 'Mark all as read'} value={`${unreadCount} unread`} disabled={marking} onClick={() => void markAll()} /></SettingsGroup>}
      {fresh.length > 0 && <section className="settings-group"><h2 className="settings-group-title">New</h2><div className="settings-list">{fresh.map(row)}</div></section>}
      {earlier.length > 0 && <section className="settings-group"><h2 className="settings-group-title">Earlier</h2><div className="settings-list">{earlier.map(row)}</div></section>}
    </>}
    <SettingsGroup><SettingsLink href="/profile/settings/notifications" title="Notification preferences" /></SettingsGroup>
  </AccountPage>
}
