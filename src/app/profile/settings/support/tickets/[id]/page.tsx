'use client'

import { useParams } from 'next/navigation'
import AccountPage, { SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import { ResourceState, useResource } from '../../../_components'
import { nextAction, notices, orderOf, statusLabel, ticketNumber, when, type Ticket } from '../../_tickets'

// One thread per ticket: the original submission first, then Seatbelt's notices and reply in time order.
export default function TicketThreadPage() {
  const { id } = useParams<{ id: string }>()
  const resource = useResource<{ tickets: Ticket[] }>('/api/support')
  const ticket = resource.data?.tickets.find(item => item.id === id)
  const thread = ticket ? [
    { at: ticket.created_at, from: 'You', text: ticket.message, mine: true },
    ...notices(ticket).map(notice => ({ at: notice.at, from: 'Seatbelt Support', text: notice.text, mine: false })),
    ...(ticket.response ? [{ at: ticket.updated_at, from: 'Seatbelt Support', text: ticket.response, mine: false }] : []),
  ].sort((a, b) => Date.parse(a.at) - Date.parse(b.at)) : []
  return <AccountPage title={ticket ? `#${ticketNumber(ticket.id)}` : 'Ticket'} back="/profile/settings/support/tickets">
    <ResourceState loading={resource.loading} error={resource.error} retry={resource.refresh}>
      {!ticket ? <SettingsGroup><SettingsInfo title="Ticket not found" description="It may belong to another account." /><SettingsLink href="/profile/settings/support/tickets" title="Back to tickets" /></SettingsGroup> : <>
        <div className="thread-status"><span className="settings-row-text"><strong>{ticket.subject}</strong><small>{orderOf(ticket) ? `Order ${orderOf(ticket)} · ` : ''}{nextAction[ticket.status]}</small></span><span className="thread-badge">{statusLabel[ticket.status] || ticket.status}</span></div>
        <section className="chat" aria-label="Ticket conversation">{thread.map((item, index) => <div key={index} className={`bubble ${item.mine ? 'mine' : 'theirs'}`}><p><strong>{item.from}</strong></p><p>{item.text}</p><time dateTime={item.at}>{when(item.at)}</time></div>)}</section>
        <p className="settings-hint">Replies to a ticket aren’t available yet. To add information, start a new request and mention #{ticketNumber(ticket.id)}.</p>
      </>}
    </ResourceState>
  </AccountPage>
}
