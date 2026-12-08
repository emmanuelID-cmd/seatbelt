'use client'

import AccountPage, { SettingsAction, SettingsDisclosure, SettingsGroup, SettingsLink } from '@/components/AccountPage'
import { ResourceState, useResource } from '../_components'
import { supportCategories } from './_categories'

export type Ticket = { id: string; category: string; subject: string; message: string; status: string; response: string | null; created_at: string; updated_at: string }

export default function SupportPage() {
  const requests = useResource<{ tickets: Ticket[] }>('/api/support')
  return <AccountPage title="Support">
    <p className="status-note">In an emergency, call 911 or local emergency services first. This inbox is not an emergency service.</p>
    <SettingsGroup title="Start a request">
      {Object.entries(supportCategories).map(([key, category]) => <SettingsLink key={key} href={`/profile/settings/support/new/${key}`} title={category.title} description={category.description} />)}
    </SettingsGroup>
    <ResourceState loading={requests.loading} error={requests.error} retry={requests.refresh}>{requests.data && <SettingsGroup title="Your requests">
      {requests.data.tickets.map(ticket => <SettingsDisclosure key={ticket.id} title={ticket.subject} description={`Sent ${new Date(ticket.created_at).toLocaleDateString()}`} value={ticket.status.replaceAll('_', ' ')}>
        <p className="muted" style={{ overflowWrap: 'anywhere' }}>Reference: {ticket.id}</p>
        <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{ticket.message}</p>
        {ticket.response ? <><h3>Response</h3><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{ticket.response}</p></> : <p className="muted">No response recorded yet.</p>}
      </SettingsDisclosure>)}
      {!requests.data.tickets.length && <div className="settings-link info"><span className="settings-row-text"><strong>No requests yet</strong></span></div>}
      <SettingsAction title="Refresh requests" disabled={requests.loading} onClick={() => void requests.refresh()} />
    </SettingsGroup>}</ResourceState>
    <p className="settings-hint" style={{ marginTop: -12 }}>Sending a request records it; it does not automatically approve a refund or change a decision.</p>
  </AccountPage>
}
